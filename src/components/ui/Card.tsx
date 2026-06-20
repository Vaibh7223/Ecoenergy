import React from "react";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
  isGlass?: boolean;
}

export const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ children, className = "", isGlass = false, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={`
          rounded-2xl p-6 transition-smooth
          ${
            isGlass
              ? "glass border border-white/20"
              : "bg-white border border-slate-200 shadow-md hover:shadow-lg"
          }
          ${className}
        `}
        {...props}
      >
        {children}
      </div>
    );
  }
);

Card.displayName = "Card";
