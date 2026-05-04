import { SceneHero } from "./scenes/SceneHero";
import { SceneAbout } from "./scenes/SceneAbout";
import { SceneBooks } from "./scenes/SceneBooks";
import { SceneTestimonials } from "./scenes/SceneTestimonials";
import { SceneNewsletter } from "./scenes/SceneNewsletter";
import { SceneFooter } from "./scenes/SceneFooter";

export default function Home() {
  return (
    <main>
      <SceneHero />
      <SceneAbout />
      <SceneBooks />
      <SceneTestimonials />
      <SceneNewsletter />
      <SceneFooter />
    </main>
  );
}
