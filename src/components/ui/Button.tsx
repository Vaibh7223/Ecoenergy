import React from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "danger";
  size?: "sm" | "md" | "lg";
  children: React.ReactNode;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = "primary", size = "md", className = "", ...props }, ref) => {
    const baseStyles =
      "font-medium rounded-lg transition-smooth focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2";

    const variants: Record<string, string> = {
      primary:
        "bg-green-500 text-white hover:bg-green-600 active:bg-green-700 focus-visible:outline-green-500",
      secondary:
        "bg-slate-100 text-slate-900 hover:bg-slate-200 active:bg-slate-300 focus-visible:outline-slate-500",
      ghost:
        "text-slate-600 hover:bg-slate-100 active:bg-slate-200 focus-visible:outline-slate-500",
      danger:
        "bg-red-500 text-white hover:bg-red-600 active:bg-red-700 focus-visible:outline-red-500",
    };

    const sizes: Record<string, string> = {
      sm: "px-3 py-1.5 text-sm",
      md: "px-4 py-2 text-base",
      lg: "px-6 py-3 text-lg",
    };

    return (
      <button
        ref={ref}
        className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
        {...props}
      />
    );
  }
);

Button.displayName = "Button";
