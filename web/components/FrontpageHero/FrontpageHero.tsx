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

        {/* Mobile replaces the hero image with text */}
        <p className={styles.heroTagline}>
          <span>Back</span>
          <span>to</span>
          <span>the</span>
          <span>roots</span>
        </p>
      </Section>

      {/* Desktop only: mobile matches no source and gets an empty placeholder, so nothing is downloaded */}
      <div className={styles.heroImage}>
        <picture>
          <source
            media="(min-width: 750px)"
            type="image/avif"
            srcSet="/frontpage-hero-2027.avif"
          />
          <source
            media="(min-width: 750px)"
            type="image/webp"
            srcSet="/frontpage-hero-2027.webp"
          />
          <img
            src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7"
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
