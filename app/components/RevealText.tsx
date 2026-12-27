"use client";

type RevealTextProps = {
  text: string;
  delay?: number;
  className?: string;
};

export default function RevealText({ text, delay = 0, className = "" }: RevealTextProps) {
  const words = text.split(" ");

  return (
    <span className={`reveal-text ${className}`} aria-label={text}>
      {words.map((word, index) => (
        <span key={`${word}-${index}`} className="rv-wrap">
          <span
            className="rv-word"
            aria-hidden="true"
            style={{ animationDelay: `${delay + index * 0.08}s` }}
          >
            {word}
          </span>
          {index < words.length - 1 ? " " : null}
        </span>
      ))}
    </span>
  );
}