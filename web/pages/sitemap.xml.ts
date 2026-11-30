import type { GetServerSideProps } from "next"

import { sanityClient } from "lib/sanity"

const BASE_URL = "https://www.oslovegetarfestival.no"

// Pages without their own Sanity document
const STATIC_PATHS = ["/", "/kart", "/gront-arrangement"]

const query = `*[
  _type in ["page", "event", "exhibitor", "news", "greenEvents", "greenEventsFoodProvider"]
  && defined(slug.current)
  && seo.hidden != true
  && !(slug.current in ["/gront-arrangement/forside", "/meny"]) // Redirected in next.config.js
].slug.current`

// Escape characters that aren't allowed in xml
const toUrl = (path: string) =>
  encodeURI(`${BASE_URL}${path}`).replace(/&/g, "&amp;").replace(/'/g, "&apos;")

export const getServerSideProps: GetServerSideProps = async ({ res }) => {
  const slugs: string[] = await sanityClient.fetch(query)
  const paths = Array.from(new Set([...STATIC_PATHS, ...slugs]))

  res.setHeader("Content-Type", "application/xml")
  res.setHeader(
    "Cache-Control",
    "public, s-maxage=86400, stale-while-revalidate",
  )
  res.write(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths.map((path) => `  <url><loc>${toUrl(path)}</loc></url>`).join("\n")}
</urlset>`)
  res.end()

  return { props: {} }
}

// The response is sent from getServerSideProps, so there is nothing to render
export default function Sitemap() {
  return null
}
