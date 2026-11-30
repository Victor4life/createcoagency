
"use client";

export default function ButtonText({
  text,
  className = "",
}: {
  text: string;
  className?: string;
}) {
  return (
    <span className={`relative inline-flex h-[1.25em] overflow-hidden leading-none ${className}`}>
      <span className="flex flex-col translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:-translate-y-[1.25em]">
        <span className="h-[1.25em] shrink-0">{text}</span>
        <span className="h-[1.25em] shrink-0">{text}</span>
      </span>
    </span>
  );
}
