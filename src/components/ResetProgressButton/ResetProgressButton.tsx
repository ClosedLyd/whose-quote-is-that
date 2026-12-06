import { Button } from "../Button";

import styles from "./ResetProgressButton.module.css";

interface ResetProgressButtonProps {
  onReset: () => void;
}

export const ResetProgressButton = ({ onReset }: ResetProgressButtonProps) => (
  <p className={styles.resetProgress}>
    <Button
      variant="secondary"
      onClick={() => {
        if (window.confirm("Reset your progress and start again from question 1?")) onReset();
      }}
    >
      Reset progress
    </Button>
  </p>
);
