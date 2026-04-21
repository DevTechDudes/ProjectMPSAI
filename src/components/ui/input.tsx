import * as React from "react";
import { cn } from "../../../lib/utils";

const Input = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(
  ({ className, type, ...props }, ref) => {
    return (
      <input
        type={type}
        ref={ref}
        className={cn(
          "block w-full rounded-md border border-input bg-background px-3 py-2 text-sm sm:text-base",
          "h-10 sm:h-11 ring-offset-background placeholder:text-muted-foreground",
          "focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
          "transition-colors duration-150 ease-in-out",
          className
        )}
        {...props}
      />
    );
  }
);

Input.displayName = "Input";

export { Input };
