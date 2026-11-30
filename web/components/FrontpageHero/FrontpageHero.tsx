import { Button } from "components/Button"
import { Block, Section } from "components/Layout"
import styles from "./FrontpageHero.module.scss"

export const FrontpageHero = () => {
  return (
    <div className={styles.wrap}>
      <Section
        width="large"
        verticalPadding="large"
        noPadding="top"
        className={styles.heroContent}
      >
        <div className={styles.logo}>
          <h1 className={styles.title}>
            <span>Oslo </span>
            <span>Vegetar</span>
            <span>festival</span>
          </h1>
          <Block top="5">
            <span className={styles.date}>Kubaparken</span>
            <span className={styles.date}>29.-30. mai 2027</span>
          </Block>
        </div>

        <Block top="7">
          <Button size="large" color="celery" link="/billett">
            Kjøp billett
          </Button>
        </Block>

        <div className={styles.heroTagline}>
          <div>Pure food.</div>
          <div>Pure energy.</div>
        </div>
      </Section>

      {/* Only the image matching the screen size is downloaded */}
      <div className={styles.heroImage}>
        <picture>
          <source
            media="(min-width: 750px)"
            srcSet="/frontpage-hero-2026.webp"
          />
          <img
            src="/frontpage-hero-mobile-2026.webp"
            alt="Pure food. Pure energy."
            fetchPriority="high"
          />
        </picture>
      </div>
    </div>
  )
}
