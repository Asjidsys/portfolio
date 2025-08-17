
"use client";

import { useState, useEffect, useRef } from 'react';
import { cn } from '@/lib/utils';

interface TypingAnimationProps {
  texts: string[];
  typingSpeed?: number;
  deletingSpeed?: number;
  pauseDuration?: number;
  className?: string;
}

export function TypingAnimation({
  texts,
  typingSpeed = 100,
  deletingSpeed = 50,
  pauseDuration = 1500,
  className,
}: TypingAnimationProps) {
  const [currentText, setCurrentText] = useState('');
  const textIndex = useRef(0);
  const charIndex = useRef(0);
  const isDeleting = useRef(false);
  const [hasMounted, setHasMounted] = useState(false);

  useEffect(() => {
    setHasMounted(true);
  }, []);
  
  useEffect(() => {
    if (!hasMounted || !texts || texts.length === 0) return;

    const handleTyping = () => {
      const fullText = texts[textIndex.current];

      if (isDeleting.current) {
        // We are deleting
        charIndex.current -= 1;
        setCurrentText(fullText.substring(0, charIndex.current));
        
        if (charIndex.current === 0) {
          isDeleting.current = false;
          textIndex.current = (textIndex.current + 1) % texts.length;
        }
      } else {
        // We are typing
        charIndex.current += 1;
        setCurrentText(fullText.substring(0, charIndex.current));
        
        // When done typing, wait, then start deleting
        if (charIndex.current === fullText.length) {
          setTimeout(() => {
            isDeleting.current = true;
          }, pauseDuration);
        }
      }
    };

    const timer = setTimeout(handleTyping, isDeleting.current ? deletingSpeed : typingSpeed);

    return () => clearTimeout(timer);
  }, [currentText, hasMounted, texts, typingSpeed, deletingSpeed, pauseDuration]);

  // Render a non-breaking space as a placeholder to prevent layout shifts and hydration errors
  if (!hasMounted) {
    return <span className={cn("relative", className)}>{'\u00A0'}</span>;
  }

  return (
    <span className={cn("relative", className)}>
      {currentText || '\u00A0'}
      <span className="absolute right-[-2px] top-0 bottom-0 inline-block w-[2px] bg-primary animate-cursor-blink"></span>
    </span>
  );
}
