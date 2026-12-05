import type { AnchorHTMLAttributes } from "react";
import "./Link.css";

export const Link = ({ className, ...props }: AnchorHTMLAttributes<HTMLAnchorElement>) => (
  <a className={["link", className].filter(Boolean).join(" ")} {...props} />
);
