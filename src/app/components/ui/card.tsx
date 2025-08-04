// components/ui/card.tsx
import * as React from "react";
import { cn } from "../../../lib/utils";

const Card = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "rounded-xl border bg-card text-card-foreground shadow-md",
      "transition-shadow hover:shadow-lg", // subtle hover effect
      "p-4 sm:p-6", // responsive padding
      className
    )}
    {...props}
  />
));
Card.displayName = "Card";

const CardContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("pt-2 sm:pt-4", className)} // more breathing room on larger screens
    {...props}
  />
));
CardContent.displayName = "CardContent";

export { Card, CardContent };
