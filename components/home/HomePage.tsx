import { HomeHero } from "./HomeHero";
import { HomeSections } from "./HomeSections";
import styles from "./css/HomePage.module.css";

export function HomePage() {
  return (
    <main className={`${styles.homePage} min-h-screen overflow-hidden`}>
      <HomeHero />
      <HomeSections />
    </main>
  );
}
