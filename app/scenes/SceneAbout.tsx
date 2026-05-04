import { PageNumber } from "@/components/PageNumber";
import { SceneSlugLine } from "@/components/SceneSlugLine";
import { SceneHeading } from "@/components/SceneHeading";
import { BodyParagraph } from "@/components/BodyParagraph";
import { MarkerHighlight } from "@/components/MarkerHighlight";
import { MarginNote } from "@/components/MarginNote";
import { PolaroidPhoto } from "@/components/PolaroidPhoto";

export function SceneAbout() {
  return (
    <section
      aria-labelledby="about-heading"
      className="relative px-6 sm:px-16 lg:px-24 py-24 sm:py-32"
    >
      <PageNumber number={2} />

      <div className="relative mx-auto w-full max-w-[760px]">
        <SceneSlugLine text="פנים. אותו שולחן. כמה שנים אחר כך." />

        <SceneHeading
          text="אקספוזיציה"
          className="mb-10"
        />

        <div className="mb-10 lg:float-end lg:ms-8 lg:mb-4">
          <PolaroidPhoto caption="ירדן · 2:47 לפנות בוקר" />
        </div>

        <div className="relative">
          <BodyParagraph
            lines={[
              "ירדן יושב על המיטה ב-2:47 לפנות בוקר ומקליד.",
              "הוא כבר הספיק להתחתן, להתגרש, לאבד עבודה אחת",
              "חשובה ושתי מטריות.",
              <span key="break-1" className="block h-4" />,
              "הוא לא תמיד יודע מה הוא רוצה להגיד.",
              "אבל הוא יודע שאם לא יכתוב את זה — מישהו אחר",
              "יכתוב את זה גרוע יותר.",
              <span key="break-2" className="block h-4" />,
              <span key="line-marker">
                ככה התחילו{" "}
                <MarkerHighlight delay={400}>שלושת הספרים</MarkerHighlight>.
              </span>,
              "ככה ממשיך גם זה.",
            ]}
          />

          <MarginNote>
            זה לא ביוגרפיה. זה גם לא בדיוק לא-ביוגרפיה.
          </MarginNote>
        </div>
      </div>
    </section>
  );
}
