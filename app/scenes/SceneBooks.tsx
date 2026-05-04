import { PageNumber } from "@/components/PageNumber";
import { SceneSlugLine } from "@/components/SceneSlugLine";
import { SceneHeadingMarked } from "@/components/SceneHeadingMarked";
import { MarkerHighlight } from "@/components/MarkerHighlight";
import { ActCard } from "@/components/ActCard";
import { SceneDivider } from "@/components/SceneDivider";

export function SceneBooks() {
  return (
    <section
      aria-labelledby="books-heading"
      className="relative px-6 sm:px-16 lg:px-24 py-24 sm:py-32"
    >
      <PageNumber number={3} />

      <div className="relative mx-auto w-full max-w-[760px]">
        <SceneSlugLine text="פנים. ספרייה ביתית. כל הספרים פתוחים." />

        <SceneHeadingMarked
          id="books-heading"
          pre="שלוש מערכות. "
          marker="שלושה ספרים."
          className="mb-6"
        />

        <p className="mb-20 font-hebrew text-[20px] leading-[1.5] text-[var(--color-ink-soft)]">
          כל אחד מהם פרק שלא ידעתי שאני חי בו.
        </p>

        <div className="space-y-0">
          <ActCard
            label="מערכה ראשונה"
            meta="2019 · 240 עמודים"
            title={
              <>
                <MarkerHighlight delay={300}>פנים.</MarkerHighlight> חיים. יום.
              </>
            }
            pitch="סיפורים מילדות שאני לא בטוח שזכרתי נכון, ומתבגרות שהייתי שמח לשכוח. הספר הראשון, ולכן הכי תמים — מה שאומר: הכי מביך."
            ctaLabel="קרא את הפתיח"
            marginNote="הספר הזה כתוב כמעט בלי עריכה. בכוונה."
          />

          <SceneDivider />

          <ActCard
            label="מערכה שנייה"
            meta="2021 · 296 עמודים"
            title={
              <>
                מערכה שנייה:{" "}
                <MarkerHighlight delay={300}>לאן זה הולך?</MarkerHighlight>
              </>
            }
            pitch="שנות העשרים והשלושים. דייטים שנגמרו במונית, עבודות שנגמרו במייל, וערב אחד באילת שעדיין לא יודע איך לסיים. אם המערכה הראשונה היתה הקדמה — זאת ההסתבכות."
            ctaLabel="קרא את הפתיח"
            marginNote="הספר שכל הקוראים מתקשרים אחריו ב-2 לפנות בוקר."
          />

          <SceneDivider />

          <ActCard
            label="מערכה שלישית"
            meta="2024 · 312 עמודים"
            title={
              <>
                קאט.{" "}
                <MarkerHighlight delay={300}>(אבל לא באמת)</MarkerHighlight>
              </>
            }
            pitch="על אובדן, על להמשיך כשאין תסריט, ועל הרגע שמבינים שאין סוף — יש רק עוד פרק. הספר הכי שקט שלי. אולי גם הכי מצחיק."
            ctaLabel="קרא את הפתיח"
            marginNote="זה הספר שהיה הכי קשה לסיים. גם לי."
          />
        </div>
      </div>
    </section>
  );
}
