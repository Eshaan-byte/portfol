"use client";

import Image from "next/image";

interface CursorRevealProps {
  portrait: string;
  className?: string;
  imgClassName?: string;
}

const CursorReveal = ({ portrait, className = "", imgClassName = "" }: CursorRevealProps) => {
  return (
    <div className={`relative ${className}`}>
      <Image src={portrait} width={600} height={600} className={`w-full ${imgClassName}`} alt="" />
    </div>
  );
};

export default CursorReveal;
