import React, { useState, useEffect, useRef } from 'react';

interface TypewriterProps {
  words: string[];
  className?: string;
  typeSpeed?: number;
  deleteSpeed?: number;
  delayBetweenWords?: number;
}

export const Typewriter: React.FC<TypewriterProps> = ({
  words = ['Automatize.'],
  className = '',
  typeSpeed = 100,
  deleteSpeed = 50,
  delayBetweenWords = 2000,
}) => {
  const [displayText, setDisplayText] = useState('');
  const [wordIndex, setWordIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (words.length === 0) return;

    const currentWord = words[wordIndex] || words[0];
    
    const typeChar = () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }

      if (isDeleting) {
        if (charIndex > 0) {
          setDisplayText(currentWord.substring(0, charIndex - 1));
          setCharIndex(charIndex - 1);
          timeoutRef.current = setTimeout(typeChar, deleteSpeed);
        } else {
          setIsDeleting(false);
          setWordIndex((wordIndex + 1) % words.length);
          timeoutRef.current = setTimeout(typeChar, typeSpeed);
        }
      } else {
        if (charIndex < currentWord.length) {
          setDisplayText(currentWord.substring(0, charIndex + 1));
          setCharIndex(charIndex + 1);
          timeoutRef.current = setTimeout(typeChar, typeSpeed);
        } else {
          timeoutRef.current = setTimeout(() => {
            setIsDeleting(true);
            typeChar();
          }, delayBetweenWords);
        }
      }
    };

    timeoutRef.current = setTimeout(typeChar, typeSpeed);

    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [wordIndex, charIndex, isDeleting, words, typeSpeed, deleteSpeed, delayBetweenWords]);

  return (
    <span className={className}>
      {displayText}
      <span 
        style={{
          opacity: '1',
          animation: 'blink 1s infinite',
          marginLeft: '2px',
          display: 'inline-block'
        }}
      >
        |
      </span>
      <style>{`
        @keyframes blink {
          0%, 50% { opacity: 1; }
          51%, 100% { opacity: 0; }
        }
      `}</style>
    </span>
  );
};

export default Typewriter;