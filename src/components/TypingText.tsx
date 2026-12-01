"use client";

import { useEffect, useState, type ReactNode } from "react";

const DEFAULT_TEXTS = ["Let's connect."];

export interface TypingTextProps {
  texts?: string[];
  typingSpeed?: number;
  deletingSpeed?: number;
  pauseDuration?: number;
  renderText?: (text: string) => ReactNode;
}

export default function TypingText({
  texts = DEFAULT_TEXTS,
  typingSpeed = 110,
  deletingSpeed = 55,
  pauseDuration = 1200,
  renderText,
}: TypingTextProps) {
  const [textIndex, setTextIndex] = useState(0);
  const [characterCount, setCharacterCount] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const currentText = texts[textIndex] ?? "";

  useEffect(() => {
    if (texts.length === 0) return;

    let timeoutId: ReturnType<typeof setTimeout>;

    if (!isDeleting && characterCount >= currentText.length) {
      timeoutId = setTimeout(() => setIsDeleting(true), pauseDuration);
    } else if (isDeleting && characterCount === 0) {
      timeoutId = setTimeout(() => {
        setIsDeleting(false);
        setTextIndex((index) => (index + 1) % texts.length);
      }, 0);
    } else {
      timeoutId = setTimeout(
        () =>
          setCharacterCount((count) => count + (isDeleting ? -1 : 1)),
        isDeleting ? deletingSpeed : typingSpeed,
      );
    }

    return () => clearTimeout(timeoutId);
  }, [
    characterCount,
    currentText,
    deletingSpeed,
    isDeleting,
    pauseDuration,
    texts,
    typingSpeed,
  ]);

  const visibleText = currentText.slice(0, characterCount);

  return (
    <span>
      {renderText ? renderText(visibleText) : visibleText}
      <span
        aria-hidden="true"
        className="typing-caret ml-[0.08em] inline-block h-[0.8em] w-[0.055em] translate-y-[0.08em] bg-current align-baseline"
      />
    </span>
  );
}
