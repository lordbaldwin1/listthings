import FormHeader from "./_components/form-header";
import LoginForm from "./_components/login-form";
import RegisterForm from "./_components/register-form";


export default function LoginPage() {
  return (
    <div className="flex min-h-svh w-full flex-col items-center justify-center">
      <div className="w-full max-w-3xl space-y-8"> 
        <div>
          <FormHeader title="Login" />
          <LoginForm />
        </div>

        <div className="border-t pt-8">
          <FormHeader title="Create Account" />
          <RegisterForm />
        </div>
      </div>
    </div>
  )
}