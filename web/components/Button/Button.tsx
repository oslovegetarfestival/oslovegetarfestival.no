import classNames from "classnames"
import Link from "next/link"

import styles from "./Button.module.scss"

type Props = {
  size?: "small" | "medium" | "large"
  color?: "orange" | "green" | "white" | "celery" | "blueberry" | "pink" | "new-green"
  link?: string
  isArrow?: boolean
  type?: "button" | "submit"
  isOpenInNewWindow?: boolean
  onClick?: () => void
  children: React.ReactNode
  isWrap?: boolean
  isPressed?: boolean
  isExpanded?: boolean
}

export const Button = ({
  size = "medium",
  color = "blueberry",
  isArrow = true,
  link,
  type = "button",
  isOpenInNewWindow = false,
  children,
  onClick,
  isWrap,
  isPressed,
  isExpanded,
}: Props) => {
  const isInternalLink = link?.startsWith("/")

  const buttonClass = classNames(
    styles.button,
    size ? styles[`size--${size}`] : false,
    color ? styles[`color--${color}`] : false,
    isArrow ? styles[`button--arrow`] : false,
    !isInternalLink && isArrow ? styles[`button--arrow-external`] : false,
    isWrap ? styles[`button--wrap`] : false
  )

  // Link
  if (link) {
    if (isInternalLink) {
      // Internal link
      return (
        <Link href={link} onClick={onClick} className={buttonClass}>
          {children}
        </Link>
      )
    }

    // External link
    return (
      <a
        onClick={onClick}
        href={link}
        className={buttonClass}
        target={isOpenInNewWindow ? "_blank" : "_self"}
        rel={isOpenInNewWindow ? "noreferrer" : ""}
      >
        {children}
      </a>
    )
  }

  // Button
  return (
    <button
      onClick={onClick}
      className={buttonClass}
      type={type}
      aria-pressed={isPressed}
      aria-expanded={isExpanded}
    >
      {children}
    </button>
  )
}
