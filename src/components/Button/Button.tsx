import { clsx } from "clsx";
import type { ButtonHTMLAttributes } from "react";

import "./Button.css";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary";
}

export const Button = ({ variant = "primary", className, ...props }: ButtonProps) => (
  <button type="button" className={clsx("button", `button--${variant}`, className)} {...props} />
);
