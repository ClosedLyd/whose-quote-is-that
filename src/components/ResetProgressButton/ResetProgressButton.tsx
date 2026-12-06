import { Button } from "../Button";

import "./ResetProgressButton.css";

interface ResetProgressButtonProps {
  onReset: () => void;
}

export const ResetProgressButton = ({ onReset }: ResetProgressButtonProps) => (
  <p className="reset-progress">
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
