import type { Request, Response } from "express";
import {
  insertUser,
  selectUserByEmail,
  selectUserByID,
  updateUserCredentials,
} from "../../db/queries/users"
import { BadRequestError, UnauthorizedError } from "../../error.js";
import type { User } from "../../db/schema.js";
import {
  checkPasswordHash,
  getBearerToken,
  hashPassword,
  signJWT,
  makeRefreshToken,
  verifyJWT,
  SEVEN_DAYS_IN_MS,
} from "./auth";
import { config } from "../../config.js";
import { getUserByRefreshToken, revokeRefreshToken, saveRefreshToken } from "../../db/queries/refresh-tokens"
import z from "zod";

type UserResponse = Omit<User, "hashedPassword">;

export const CreateUserSchema = z.object({
  email: z.string().email("Invalid email address").trim(),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters.")
    .regex(/[A-Z]/, {
      message: "Password must contain at least one uppercase letter."
    })
    .regex(/[^a-zA-Z0-9]/, {
      message: "Password must contain at least one special character."
    }),
});

export const LoginUserSchema = z.object({
  email: z.string().email().trim(),
  password: z.string(),
});

export async function handlerUsersCreate(req: Request, res: Response) {
  const parsedBody = CreateUserSchema.safeParse(req.body);
  if (!parsedBody.success) {
    const errors = parsedBody.error.flatten().fieldErrors;
    return res.status(400).send({
      message: "Failed to create your account.",
      errors: errors,
    })
  }

  try {
    const { email, password } = parsedBody.data;
    const hashedPassword = await hashPassword(password);
    const user = await insertUser({
      email: email,
      hashedPassword: hashedPassword,
    });
    if (!user) {
      return res.status(409).send({ message: "A user with this email already exists." });
    }

    return res.status(201).send({ message: "User successfully created!" });
  } catch (e) {
    return res.status(500).send({ message: "An internal server error occurred." });
  }
}

export async function handlerLogin(req: Request, res: Response) {
  const parsedBody = LoginUserSchema.safeParse(req.body);
  if (!parsedBody.success) {
    return res.status(409).send({
      message: "You must enter both an email and password."
    });
  }
  const { email, password } = parsedBody.data;

  try {
    const user = await selectUserByEmail(email);
    if (!user) {
      return res.status(401).send({ message: "Incorrect email or password." });
    }

    if ((await checkPasswordHash(password, user.hashedPassword)) === false) {
      return res.status(401).send({ message: "Incorrect email or password." });
    }

    const token = signJWT(user.id, config.jwtSecret);
    const refreshToken = makeRefreshToken();
    const dbRefreshToken = await saveRefreshToken(user.id, refreshToken);
    if (!dbRefreshToken) {
      return res.status(401).send({ message: "Failed to save refresh token."});
    }

    res.cookie("refreshToken", refreshToken, {
      httpOnly: true,
      secure: config.environment === "production",
      sameSite: "strict",
      maxAge: SEVEN_DAYS_IN_MS,
    });
    res.cookie("accessToken", token, {
      httpOnly: true,
      secure: config.environment === "production",
      sameSite: "strict",
      maxAge: config.cookieDefaultDuration,
    })

    return res.status(201).send({ message: "User successfully logged in!" });
  } catch (e) {
    return res.status(500).send({ message: "An unknown error has occured, please try again later." })
  }
}

export async function handlerRefreshJWT(req: Request, res: Response) {
  const refreshToken = req.cookies.refreshToken;
  if (!refreshToken) {
    throw new BadRequestError("Your session has expired, please login again");
  }

  const result = await getUserByRefreshToken(refreshToken);
  if (!result?.user) {
    res.clearCookie("refreshToken");
    throw new UnauthorizedError("User not found");
  }

  const user = result.user;
  const newAccessToken = signJWT(user.id, config.jwtSecret, config.jwtDefaultDuration);
  res.set("Content-Type", "application/json");
  res.cookie("accessToken", newAccessToken, {
    httpOnly: true,
    secure: config.environment === "production",
    sameSite: "strict",
    maxAge: config.cookieDefaultDuration,
  });

  const body: UserResponse = {
    id: user.id,
    email: user.email,
    updatedAt: user.updatedAt,
    createdAt: user.createdAt,
  }
  res.status(200).send(body);
}

export async function handlerRevokeRefreshToken(req: Request, res: Response) {
  const refreshToken = req.cookies.refreshToken;
  if (!refreshToken) {
    throw new BadRequestError("No refresh token to revoke");
  }
  await revokeRefreshToken(refreshToken);

  res.clearCookie("refreshToken");

  res.clearCookie("accessToken")
  res.status(204).send();
}

export async function handlerUpdateCredentials(req: Request, res: Response) {
  type Parameters = {
    password: string,
    email: string,
  }
  const token = getBearerToken(req);
  if (!token) {
    throw new BadRequestError("Bearer token missing");
  }
  const userID = verifyJWT(token, config.jwtSecret);

  const params: Parameters = req.body;

  if (!params.email || !params.password) {
    throw new BadRequestError("Missing required fields");
  }
  const hashedPassword = await hashPassword(params.password);
  const updatedUser = await updateUserCredentials(userID, params.email, hashedPassword);
  if (!updatedUser) {
    throw new Error("Failed to update user");
  }

  const body: UserResponse = {
    id: updatedUser.id,
    email: updatedUser.email,
    updatedAt: updatedUser.updatedAt,
    createdAt: updatedUser.createdAt,
  }
  res.status(200).send(body);
}

export async function handlerGetUser(req: Request, res: Response) {
  const token = req.cookies.accessToken;
  const refreshToken = req.cookies.refreshToken;

  if (!token && !refreshToken) {
    res.status(200).json(null);
    return;
  }

  const userID = verifyJWT(token, config.jwtSecret);
  if (!userID) {
    throw new UnauthorizedError("Invalid JWT");
  }

  const user = await selectUserByID(userID);
  if (!user) {
    throw new Error("User does not exist");
  }

  const body: UserResponse = {
    id: userID,
    createdAt: user.createdAt,
    updatedAt: user.updatedAt,
    email: user.email,
  }
  res.status(200).send(body);
}