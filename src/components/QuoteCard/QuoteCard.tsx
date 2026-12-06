import styles from "./QuoteCard.module.css";

interface QuoteCardProps {
  text: string;
}

export const QuoteCard = ({ text }: QuoteCardProps) => (
  <blockquote className={styles.quoteCard}>“{text}”</blockquote>
);
