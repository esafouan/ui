import React from "react";

const Accordion = ({
  title,
  children,
  className,
}: {
  title: string;
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    <details className={`accordion group mb-6 overflow-hidden rounded-lg border border-border bg-light shadow-sm ${className || ""}`.trim()}>
      <summary className="accordion-header flex w-full cursor-pointer items-center justify-between px-8 py-5 text-lg font-bold text-dark list-none [&::-webkit-details-marker]:hidden relative">
        <span className="pr-8">{title}</span>
        <svg
          className="absolute right-8 h-5 w-5 text-primary transition-transform duration-300 group-open:rotate-180"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth="2.5"
          stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </summary>
      <div className="px-8 pb-6 pt-2 text-text/90 text-lg leading-relaxed border-t border-border/50 mx-4 prose max-w-none prose-p:my-0 prose-a:text-primary">
        {children}
      </div>
    </details>
  );
};

export default Accordion;
