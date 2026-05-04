interface MarginNoteProps {
  children: React.ReactNode;
  position?: "after" | "inline";
}

export function MarginNote({ children, position = "after" }: MarginNoteProps) {
  if (position === "inline") {
    return (
      <p className="font-mono-script text-[14px] italic text-[var(--color-red-pen)] my-6">
        — {children}
      </p>
    );
  }

  return (
    <>
      {/* xl+: float into the side margin (end-side, outside content column) */}
      <aside
        className="hidden xl:block absolute top-2 end-[-180px] w-[160px] font-mono-script text-[14px] italic text-[var(--color-red-pen)] leading-snug"
      >
        <span className="block">— {children}</span>
      </aside>
      {/* below xl: render inline */}
      <p className="xl:hidden font-mono-script text-[14px] italic text-[var(--color-red-pen)] my-6">
        — {children}
      </p>
    </>
  );
}
