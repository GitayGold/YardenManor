import { PageNumber } from "@/components/PageNumber";
import { SceneDivider } from "@/components/SceneDivider";

export function SceneFooter() {
  return (
    <footer className="relative px-6 sm:px-16 lg:px-24 py-24 sm:py-32">
      <PageNumber number={6} />

      <div className="mx-auto w-full max-w-[760px] text-center font-mono-script text-[var(--color-ink-faded)]">
        <SceneDivider label="FADE OUT" />

        <div className="mb-8 text-[14px]">
          ירדן מנור · <span dir="ltr">2026</span>
        </div>

        <nav
          aria-label="קישורים חברתיים"
          className="mb-12 text-[14px] flex justify-center flex-wrap gap-x-3 gap-y-2"
        >
          <a href="#" className="hover:text-[var(--color-ink)] hover:underline underline-offset-4">
            אינסטגרם
          </a>
          <span aria-hidden="true">·</span>
          <a href="#" className="hover:text-[var(--color-ink)] hover:underline underline-offset-4">
            פייסבוק
          </a>
          <span aria-hidden="true">·</span>
          <a href="#" className="hover:text-[var(--color-ink)] hover:underline underline-offset-4">
            ניוזלטר
          </a>
          <span aria-hidden="true">·</span>
          <a href="#" className="hover:text-[var(--color-ink)] hover:underline underline-offset-4">
            צרו קשר
          </a>
        </nav>

        <div className="text-[12px] italic">
          נכתב, עוצב, ונדחה כמה פעמים לפני שעלה לאוויר.
        </div>
      </div>
    </footer>
  );
}
