import { clsx } from "clsx";
import type { AnchorHTMLAttributes } from "react";

import styles from "./Link.module.css";

export const Link = ({ className, ...props }: AnchorHTMLAttributes<HTMLAnchorElement>) => (
  <a className={clsx(styles.link, className)} {...props} />
);
