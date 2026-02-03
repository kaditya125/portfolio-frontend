import React, { useState, useEffect } from 'react';
import ReactMarkdown from 'react-markdown';

interface Props {
  text: string;
  speed?: number;
}

const Typewriter: React.FC<Props> = ({ text, speed = 25 }) => {
  const [displayedText, setDisplayedText] = useState('');
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    let i = 0;
    setDisplayedText(''); 
    setIsDone(false);
    
    const timer = setInterval(() => {
      setDisplayedText(text.slice(0, i + 1));
      i++;
      if (i >= text.length) {
        clearInterval(timer);
        setIsDone(true);
      }
    }, speed);

    return () => clearInterval(timer);
  }, [text, speed]);

  return (
    <div className="relative">
      <div className="prose dark:prose-invert max-w-none 
        prose-headings:text-blue-600 dark:prose-headings:text-blue-400 
        prose-strong:text-black dark:prose-strong:text-white
        prose-p:leading-relaxed text-sm md:text-base transition-all">
        <ReactMarkdown>{displayedText}</ReactMarkdown>
      </div>
      
      {!isDone && (
        <span className="inline-block w-1.5 h-5 ml-1 bg-blue-500 animate-pulse align-middle" />
      )}
    </div>
  );
};

export default Typewriter;