import { useRouter } from "next/router"
import { Header } from "components/Header"
import { Footer } from "components/Footer"

// Pages written in English (the rest of the site is Norwegian)
const ENGLISH_PAGES = ["/english", "/english2025", "/become-a-vendor"]

type Props = {
  children: React.ReactNode
}

export const PageLayout = ({ children }: Props) => {
  const router = useRouter()

  //@ts-expect-error
  const isFrontpage = children?.[0]?.props?.page?._type === "frontPage"

  const path = router.asPath.split(/[?#]/)[0]

  return (
    <>
      <a href="#main" className="skip-link">
        Hopp til innhold
      </a>
      <Header isFrontpage={isFrontpage} />
      <main
        id="main"
        tabIndex={-1}
        data-animate-in
        key={router.asPath}
        lang={ENGLISH_PAGES.includes(path) ? "en" : undefined}
      >
        {children}
      </main>
      <Footer />
    </>
  )
}
