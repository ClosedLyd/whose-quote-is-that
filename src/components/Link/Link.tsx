import { clsx } from "clsx";
import type { AnchorHTMLAttributes } from "react";

import "./Link.css";

export const Link = ({ className, ...props }: AnchorHTMLAttributes<HTMLAnchorElement>) => (
  <a className={clsx("link", className)} {...props} />
);
