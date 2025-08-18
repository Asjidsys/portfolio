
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
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const [hasMounted, setHasMounted] = useState(false);

  useEffect(() => {
    setHasMounted(true);
  }, []);

  useEffect(() => {
    if (!hasMounted || !texts || texts.length === 0) return;

    const handleTyping = () => {
      const fullText = texts[textIndex.current];
      let newText = '';
      let nextTimeout = isDeleting.current ? deletingSpeed : typingSpeed;

      if (isDeleting.current) {
        // Deleting
        if (charIndex.current > 0) {
          charIndex.current -= 1;
          newText = fullText.substring(0, charIndex.current);
        } else {
          // Finished deleting
          isDeleting.current = false;
          textIndex.current = (textIndex.current + 1) % texts.length;
        }
      } else {
        // Typing
        if (charIndex.current < fullText.length) {
          charIndex.current += 1;
          newText = fullText.substring(0, charIndex.current);
        } else {
          // Finished typing, pause then start deleting
          isDeleting.current = true;
          newText = fullText;
          nextTimeout = pauseDuration;
        }
      }

      setCurrentText(newText);
      timeoutRef.current = setTimeout(handleTyping, nextTimeout);
    };

    // Start the animation
    if (timeoutRef.current === null) {
      timeoutRef.current = setTimeout(handleTyping, typingSpeed);
    }
    
    // Cleanup on unmount
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [hasMounted, texts, typingSpeed, deletingSpeed, pauseDuration]);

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
