import * as React from "react";
import { cn } from "@/lib/utils";

export const Input = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(
  ({ className, ...props }, ref) => (
    <input
      ref={ref}
      className={cn(
        "h-12 w-full rounded-[8px] border border-ink/10 bg-white/55 px-4 text-sm text-ink outline-none backdrop-blur-xl transition placeholder:text-ink/40 focus:border-champagne focus:ring-4 focus:ring-champagne/20 dark:border-white/15 dark:bg-white/10 dark:text-porcelain dark:placeholder:text-white/40",
        className
      )}
      {...props}
    />
  )
);
Input.displayName = "Input";

export const Textarea = React.forwardRef<HTMLTextAreaElement, React.TextareaHTMLAttributes<HTMLTextAreaElement>>(
  ({ className, ...props }, ref) => (
    <textarea
      ref={ref}
      className={cn(
        "min-h-28 w-full resize-y rounded-[8px] border border-ink/10 bg-white/55 px-4 py-3 text-sm text-ink outline-none backdrop-blur-xl transition placeholder:text-ink/40 focus:border-champagne focus:ring-4 focus:ring-champagne/20 dark:border-white/15 dark:bg-white/10 dark:text-porcelain dark:placeholder:text-white/40",
        className
      )}
      {...props}
    />
  )
);
Textarea.displayName = "Textarea";
