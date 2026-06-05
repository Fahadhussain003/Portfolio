import { useEffect, useState } from "react";

const phrases = [
  "Build reliable software with quality-first testing.",
  "Automate releases with confidence.",
  "Validate ERP workflows before they break.",
];

function TypeWriter() {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [characterIndex, setCharacterIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentPhrase = phrases[phraseIndex];
    const isComplete = characterIndex === currentPhrase.length;
    const isEmpty = characterIndex === 0;

    const timeout = window.setTimeout(
      () => {
        if (!isDeleting && isComplete) {
          setIsDeleting(true);
          return;
        }

        if (isDeleting && isEmpty) {
          setIsDeleting(false);
          setPhraseIndex((current) => (current + 1) % phrases.length);
          return;
        }

        setCharacterIndex((current) => current + (isDeleting ? -1 : 1));
      },
      isComplete && !isDeleting ? 1300 : isDeleting ? 35 : 65
    );

    return () => window.clearTimeout(timeout);
  }, [characterIndex, isDeleting, phraseIndex]);

  return (
    <h1 className="mt-8 min-h-[144px] bg-gradient-to-r from-[#2F81F7] via-[#38BDF8] to-[#1D4ED8] bg-clip-text text-4xl font-black tracking-tight text-transparent drop-shadow-[0_8px_24px_rgba(47,129,247,0.24)] lg:min-h-[120px] lg:text-5xl">
      {phrases[phraseIndex].slice(0, characterIndex)}
      <span className="ml-1 inline-block animate-pulse text-[#2F81F7]">|</span>
    </h1>
  );
}

export default TypeWriter;
