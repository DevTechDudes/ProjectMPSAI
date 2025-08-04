// src/components/ui/button.tsx

import * as React from "react";
import { cn } from "../../../lib/utils";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center whitespace-nowrap rounded-lg",
          "bg-black text-white px-4 py-2 text-sm font-semibold shadow-sm",
          "hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-yellow-400",
          "disabled:opacity-50 disabled:pointer-events-none",
          "transition-colors duration-200 ease-in-out",
          className
        )}
        {...props}
      />
    );
  }
);

Button.displayName = "Button";

export { Button };
