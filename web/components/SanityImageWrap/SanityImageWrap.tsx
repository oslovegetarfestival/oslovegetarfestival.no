import { SanityImage } from "sanity-image"
import classNames from "classnames"
import { sanityConfig } from "lib/sanity"

import styles from "./SanityImageWrap.module.scss"

type Props = {
  image: {
    altText?: string
    caption?: string
    size?: "tiny" | "small"
    asset: {
      _ref?: string
      _id?: string
      metadata?: {
        dimensions?: {
          width: number
          height: number
          aspectRatio: number
        }
      }
    }
    hotspot?: {
      x: number
      y: number
    }
    crop?: {
      bottom: number
      left: number
      right: number
      top: number
    }
  }
  width?: number
  height?: number
  isRoundCorners?: boolean
  isFeaturedImage?: boolean
  isHideCaption?: boolean
  fill?: "cover" | "contain"
  loading?: "eager" | "lazy"
  style?: object
}

export const SanityImageWrap = ({
  image,
  width = 1000,
  height,
  isRoundCorners = true,
  isFeaturedImage,
  isHideCaption,
  fill = "cover",
  loading = "lazy",
  style,
}: Props) => {
  const imageId = image?.asset?._ref || image?.asset?._id
  if (!imageId) return null

  if (isFeaturedImage) {
    width = 1000
    height = 600
  }

  if (image?.size === "tiny") {
    width = 450
  }

  if (image?.size === "small") {
    width = 700
  }

  const aspectRatio = image?.asset?.metadata?.dimensions?.aspectRatio
  if (!height && aspectRatio) {
    height = Math.round(width / aspectRatio)
  }

  const pictureClass = classNames(
    styles.picture,
    isFeaturedImage && styles["-round-corners"],
  )

  const imageClass = classNames(
    styles.image,
    isRoundCorners && styles["-round-corners"],
    isFeaturedImage && styles["-featured"],
  )

  const captionClass = classNames(
    isFeaturedImage ? styles["imageCredit"] : styles["figcaption"],
  )

  const hasCaption = !isHideCaption && image?.caption
  const Wrap = hasCaption ? "figure" : "picture"

  return (
    <Wrap className={pictureClass}>
      <SanityImage
        baseUrl={`https://cdn.sanity.io/images/${sanityConfig.projectId}/${sanityConfig.dataset}/`}
        id={imageId}
        crop={image?.crop}
        hotspot={image?.hotspot}
        loading={loading}
        width={width}
        height={height}
        mode={fill}
        className={imageClass}
        style={style}
        alt={image?.altText ?? ""}
        {...(loading === "eager" && { fetchPriority: "high" })}
      />
      {hasCaption && (
        <figcaption className={captionClass}>{image.caption}</figcaption>
      )}
    </Wrap>
  )
}
