interface PolaroidPhotoProps {
  caption?: string;
  rotate?: number;
}

export function PolaroidPhoto({
  caption,
  rotate = -1.5,
}: PolaroidPhotoProps) {
  return (
    <div
      className="relative inline-block bg-white p-3 pb-10 select-none"
      style={{ transform: `rotate(${rotate}deg)` }}
    >
      {/* Tape across the top */}
      <div
        aria-hidden="true"
        className="absolute -top-2 inset-x-0 mx-auto h-4 w-16 bg-[var(--color-ink-faded)] opacity-50"
        style={{ transform: "rotate(-3deg)" }}
      />
      {/* Image placeholder */}
      <div
        aria-hidden="true"
        className="h-[260px] w-[210px] bg-[var(--color-paper-deep)]"
      >
        <div className="flex h-full w-full items-center justify-center font-mono-script text-[12px] text-[var(--color-ink-faded)]">
          [תמונה תוחלף]
        </div>
      </div>
      {caption && (
        <div className="mt-3 text-center font-mono-script text-[12px] text-[var(--color-ink-faded)]">
          {caption}
        </div>
      )}
    </div>
  );
}
