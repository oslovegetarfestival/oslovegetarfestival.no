import { Flex, Section, Block } from "components/Layout"

import styles from "./SponsorBlock.module.scss"
import { SanityImageWrap } from "components/SanityImageWrap"

type Props = {
  data: {
    title: string
    sponsors: []
  }
}

export const SponsorBlock = ({ data }: Props) => {
  return (
    <Section centerContent width="full" verticalPadding="xlarge">
      <Section width="large" noPadding="sides">
        {data?.title && (
          <Block bottom="7">
            <h2>{data?.title}</h2>
          </Block>
        )}

        <Flex justify="center" align="center" gap="small" wrap>
          {data?.sponsors?.map(
            ({
              title,
              image,
              url = "#",
              _key,
            }: {
              title?: string
              image: {
                altText?: string
                asset: {
                  _ref: string
                }
              }
              url: string
              _key: string
            }) => (
              <a href={url} key={_key} className={styles.imageWrap}>
                <SanityImageWrap
                  image={{ ...image, altText: image?.altText || title }}
                  isRoundCorners={false}
                  width={300}
                  fill="contain"
                />
              </a>
            ),
          )}
        </Flex>
      </Section>
    </Section>
  )
}
