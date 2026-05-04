import { PageNumber } from "@/components/PageNumber";
import { SceneSlugLine } from "@/components/SceneSlugLine";
import { SceneHeadingMarked } from "@/components/SceneHeadingMarked";
import { BodyParagraph } from "@/components/BodyParagraph";
import { MarginNote } from "@/components/MarginNote";
import { NewsletterForm } from "@/components/NewsletterForm";

export function SceneNewsletter() {
  return (
    <section
      aria-labelledby="newsletter-heading"
      className="relative px-6 sm:px-16 lg:px-24 py-24 sm:py-32"
    >
      <PageNumber number={5} />

      <div className="relative mx-auto w-full max-w-[760px]">
        <SceneSlugLine text="פנים. שולחן עבודה. עכשיו." />

        <SceneHeadingMarked
          id="newsletter-heading"
          pre="המערכה "
          marker="הבאה"
          className="mb-10"
        />

        <BodyParagraph
          className="mb-12"
          lines={[
            "לפני שספר חדש יוצא, הוא בדרך כלל יושב חצי שנה",
            "במגירה ומתבייש. אם תירשמו לרשימה — אשלח לכם",
            "פרק מתוך מה שאני כותב עכשיו. לפני העריכה.",
            "לפני התירוצים.",
          ]}
        />

        <div className="relative">
          <NewsletterForm />

          <MarginNote>
            אני מבטיח לא לשלוח שום דבר משעמם. רק דברים מביכים.
          </MarginNote>
        </div>
      </div>
    </section>
  );
}
