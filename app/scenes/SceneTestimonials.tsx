import { PageNumber } from "@/components/PageNumber";
import { SceneSlugLine } from "@/components/SceneSlugLine";
import { SceneHeadingMarked } from "@/components/SceneHeadingMarked";
import { DialogueBlock } from "@/components/DialogueBlock";

export function SceneTestimonials() {
  return (
    <section
      aria-labelledby="testimonials-heading"
      className="relative px-6 sm:px-16 lg:px-24 py-24 sm:py-32"
    >
      <PageNumber number={4} />

      <div className="relative mx-auto w-full max-w-[760px]">
        <SceneSlugLine text="החוצה. הקהל. אחרי הקריאה." />

        <SceneHeadingMarked
          id="testimonials-heading"
          marker="קולות"
          post=" מהשורה השלישית"
          className="mb-12"
        />

        <DialogueBlock
          character="קוראת, מודיעין"
          parenthetical="אחרי הספר השני, 2:14 לפנות בוקר"
          line="לא ידעתי אם לצחוק או להתקשר אליו לבדוק שהוא בסדר."
        />

        <DialogueBlock
          character="עיתונאית תרבות"
          parenthetical="ביקורת בעיתון, 2022"
          line="מנור כותב כאילו אף אחד לא קורא — וזאת בדיוק הסיבה שכולם צריכים."
        />

        <DialogueBlock
          character="קורא, חיפה"
          parenthetical="במייל ששלח ב-04:00"
          line="קראתי את הספר ב-7 שעות ברצף. לא יכולתי להפסיק. עכשיו אני עייף וכועס עליך."
        />
      </div>
    </section>
  );
}
