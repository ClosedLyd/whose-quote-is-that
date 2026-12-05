import "./QuoteCard.css";

interface QuoteCardProps {
  text: string;
}

export const QuoteCard = ({ text }: QuoteCardProps) => (
  <blockquote className="quote-card">“{text}”</blockquote>
);
