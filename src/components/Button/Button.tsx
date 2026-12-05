import type { ButtonHTMLAttributes } from "react";
import "./Button.css";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary";
}

export const Button = ({ variant = "primary", className, ...props }: ButtonProps) => (
  <button
    type="button"
    className={["button", `button--${variant}`, className].filter(Boolean).join(" ")}
    {...props}
  />
);
