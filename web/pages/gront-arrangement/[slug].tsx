import type { NextPage } from "next"

import { sanityClient } from "lib/sanity"
import { useRouter } from "next/router"
import { Seo } from "components/Seo"
import { HeaderGreenEvents } from "components/HeaderGreenEvents"
import { Section } from "components/Layout"
import { SanityImageWrap } from "components/SanityImageWrap"
import { SanityBlockModule } from "components/SanityBlockModule"
import { FooterGreenEvents } from "components/FooterGreenEvents"

type Props = {
  [key: string]: any
}

const Page: NextPage<Props> = ({ page = {} }) => {
  const router = useRouter()

  return (
    <>
      <Seo page={page} customSiteName="Grønnere mat på arrangementer" />

      <a href="#main" className="skip-link">
        Hopp til innhold
      </a>

      <HeaderGreenEvents />

      <main
        id="main"
        tabIndex={-1}
        data-animate-in
        key={router.asPath}
        style={{ paddingBottom: "60px" }}
      >
        <Section verticalPadding="large" noPadding="top">
          <h1 className="page-title">{page?.title}</h1>
          <p className="lead">{page?.intro}</p>
        </Section>

        <Section width="medium">
          <SanityImageWrap
            image={page?.image}
            isFeaturedImage
            loading="eager"
          />
        </Section>

        {page?.contentBlocks?.map((module: any) => (
          <SanityBlockModule data={module} key={module._key} />
        ))}
      </main>

      <FooterGreenEvents />
    </>
  )
}

export default Page

// Find all green event pages - needed to build everything static
export const getStaticPaths = async () => {
  const queryAllPages = `*[_type == "greenEvents" && slug.current != '' && !(slug.current in ['/gront-arrangement/forside', '/gront-arrangement/mattilbydere'])] {'slug': slug.current}`
  const paths = (await sanityClient.fetch(queryAllPages)) || []
  return {
    // Sanity stores the full path, but the route param is only the last part
    paths: paths.map(({ slug }: { slug: string }) => ({
      params: { slug: slug.replace("/gront-arrangement/", "") },
    })),
    fallback: "blocking",
  }
}

// Get data for this particular page
export const getStaticProps = async ({ params }: Props) => {
  const query = `*[_type == 'greenEvents' && slug.current == $slug][0]`
  const queryParams = { slug: `/gront-arrangement/${params.slug}` }
  const result = await sanityClient.fetch(query, queryParams)

  if (!result) {
    return { notFound: true }
  }

  return {
    props: {
      page: result,
    },
  }
}
