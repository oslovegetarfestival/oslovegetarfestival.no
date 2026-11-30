import type { NextPage } from "next"

import { sanityClient } from "lib/sanity"
import { getQueryFromSlug } from "lib/getQueryFromSlug"

import { PageLayout } from "components/PageLayout"

// Import these normally (not with next/dynamic), otherwise the page is blank
// on link clicks while the template downloads
import FrontPage from "PageComponents/FrontPage"
import GenericPage from "PageComponents/GenericPage"
import NewsMainPage from "PageComponents/NewsMainPage"
import NewsPage from "PageComponents/NewsPage"
import ExhibitorPage from "PageComponents/ExhibitorPage"
import ExhibitorMainPage from "PageComponents/ExhibitorMainPage"
import EventPage from "PageComponents/EventPage"
import EventMainPage from "PageComponents/EventMainPage"

type Props = {
  [key: string]: any
}

const Page: NextPage<Props> = ({ data = {} }) => {
  const { docType, pageData } = data

  return (
    <PageLayout>
      {/* We'll use custom page routing, rather than using Next.js built in /pages folder routing */}
      {/* This enables ut to all have our queries one place (bottom of this file) rather than in all the pages */}
      {/* It also makes it easier to share data with our PageLayout wrapper */}
      {docType === "frontPage" && <FrontPage page={pageData} />}
      {docType === "genericPage" && <GenericPage page={pageData} />}
      {docType === "newsMain" && <NewsMainPage page={pageData} />}
      {docType === "news" && <NewsPage page={pageData} />}
      {docType === "exhibitor" && <ExhibitorPage page={pageData} />}
      {docType === "exhibitorMain" && <ExhibitorMainPage page={pageData} />}
      {docType === "event" && <EventPage page={pageData} />}
      {docType === "eventMain" && <EventMainPage page={pageData} />}
    </PageLayout>
  )
}

export default Page

// Fetch and prebuild all pages
export async function getStaticPaths() {
  // Query every single page and path
  const query = `*[_type in ["page", "event", "exhibitor", "news"] && defined(slug.current)][].slug.current`
  const pageQueries = await sanityClient.fetch(query)

  // Add our index (front page)
  pageQueries.push("/")

  // Exclude pages that are handled by normal /pages routing
  const filteredPageQueries = pageQueries.filter(
    (slug: string) => slug !== "/program-2024" && slug !== "/kart",
  )

  // Split the slug strings to arrays (as required by Next.js)
  const paths = filteredPageQueries.map((slug: string) => ({
    params: { slug: slug.split("/").filter((p) => p) },
  }))

  return { paths, fallback: false }
}

// Fetch this particular page (based on slug)
export async function getStaticProps({ params }: Props) {
  // A helper function to work out what query we should run based on this slug
  const { query, queryParams, docType } = getQueryFromSlug(params.slug)

  // Get the initial data for this page, using the correct query
  const pageData = await sanityClient.fetch(query, queryParams)

  if (!pageData) {
    return { notFound: true }
  }

  return {
    props: {
      data: { docType, pageData },
    },
  }
}
