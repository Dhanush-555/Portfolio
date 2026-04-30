"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";

export function Typewriter({ texts, delay = 2000 }: { texts: string[], delay?: number }) {
  const [currentTextIndex, setCurrentTextIndex] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const handleTyping = () => {
      const fullText = texts[currentTextIndex];

      if (isDeleting) {
        setCurrentText(fullText.substring(0, currentText.length - 1));
      } else {
        setCurrentText(fullText.substring(0, currentText.length + 1));
      }

      let typeSpeed = isDeleting ? 50 : 100;

      if (!isDeleting && currentText === fullText) {
        typeSpeed = delay;
        setIsDeleting(true);
      } else if (isDeleting && currentText === "") {
        setIsDeleting(false);
        setCurrentTextIndex((prev) => (prev + 1) % texts.length);
        typeSpeed = 500;
      }

      return typeSpeed;
    };

    const timer = setTimeout(() => {
      const speed = handleTyping();
      // Schedule next tick via state update to trigger effect again
    }, isDeleting ? 50 : currentText === texts[currentTextIndex] ? delay : 100);

    return () => clearTimeout(timer);
  }, [currentText, isDeleting, currentTextIndex, texts, delay]);

  return (
    <span className="inline-block min-w-[20px]">
      {currentText}
      <motion.span
        animate={{ opacity: [1, 0] }}
        transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }}
        className="inline-block w-[3px] h-[1em] bg-primary ml-1 align-middle"
      />
    </span>
  );
}
