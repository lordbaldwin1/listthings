import { forwardRef, type InputHTMLAttributes } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
}

export const FormInput = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, name, id, className = "", ...props }, ref) => {
    return (
      <div className="flex flex-col gap-2 w-full">
        <label
          htmlFor={name}
          className="text-sm font-medium text-foreground/90 transition-colors"
        >
          {label}
        </label>

        <input
          {...props}
          ref={ref}
          name={name}
          id={id || name}
          className={`
            flex h-10 w-full rounded-md border bg-input px-3 py-2 text-sm 
            ring-offset-background file:border-0 file:bg-transparent 
            file:text-sm file:font-medium placeholder:text-muted-foreground 
            focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring 
            disabled:cursor-not-allowed disabled:opacity-50 transition-all
            ${
              error
                ? "border-destructive focus-visible:ring-destructive"
                : "border-border focus-visible:ring-ring"
            }
            ${className}
          `}
        />

        {error && (
          <p className="text-xs h-4 font-medium text-destructive animate-in fade-in slide-in-from-top-1">
            {error}
          </p>
        )}
      </div>
    );
  }
);

FormInput.displayName = "FormInput";