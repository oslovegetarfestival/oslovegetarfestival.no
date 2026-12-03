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
          <Button size="large" color="pink" link="/billett">
            Kjøp billett
          </Button>
        </Block>
      </Section>

      {/* Beside the text on desktop, below it on mobile */}
      <div className={styles.heroImage}>
        <picture>
          <source type="image/avif" srcSet="/frontpage-hero-2027.avif" />
          <img
            src="/frontpage-hero-2027.webp"
            alt="Back to the roots"
            width={840}
            height={1227}
            fetchPriority="high"
          />
        </picture>
      </div>
    </div>
  )
}
