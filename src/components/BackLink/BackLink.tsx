import { Link } from "../Link";

import styles from "./BackLink.module.css";

export const BackLink = () => (
  <nav className={styles.backLink}>
    <Link href="#/">← Back</Link>
  </nav>
);
