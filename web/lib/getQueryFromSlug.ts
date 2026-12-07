// Based on https://www.simeongriggs.dev/nextjs-sanity-slug-patterns

import {
  cardFragment,
  contentBlocksFragment,
  docFragment,
  imageFragment,
} from "./sanityFragments"

export const getQueryFromSlug = (slugArray = []) => {
  // Sanity queries
  const sanityQuery = {
    frontPage: `*[_id == "frontPage"][0] {
      ${docFragment},
      "promotedEvents": promotedEvents[]->{${cardFragment}},
      "promotedNews": promotedNews[]->{${cardFragment}},
      "promotedExhibitors": promotedExhibitors[]->{${cardFragment}}
    }`,
    genericPage: `*[_type == "page" && slug.current == $slug][0] { ${docFragment} }`,
    eventMain: `*[_type == "page" && slug.current == $slug][0] {
      ${docFragment},
      "items": *[_type == "event" && startDateTime > "2025-04-01"] | order(startDateTime) {
        ${cardFragment}, location->{title}
      },
      "highlightedEvents": *[_id == "eventHighlight"][0].highlightedEvents[]->{
        ${cardFragment}, location->{title}
      }
    }`,
    event: `*[_type == "event" && slug.current == $slug][0] {
      "currentEvent": {..., location->{title}, ${imageFragment}, ${contentBlocksFragment}},
      "allEvents": *[_type == "event"]{title, startDateTime, isPreliminaryTime, slug, _id} | order(startDateTime)
    }`,
    exhibitorMain: `*[_type == "page" && slug.current == $slug][0] {
      ${docFragment},
      "items": *[_type == "exhibitor"] | order(title) {
        ${cardFragment}, ...type->{"type": title}
      }
    }`,
    exhibitor: `*[_type == "exhibitor" && slug.current == $slug][0] {
      "currentExhibitor": {..., ${imageFragment}, ${contentBlocksFragment}},
      "allExhibitors": *[_type == "exhibitor"]{title, slug, _id} | order(title)
    }`,
    newsMain: `*[_type == "page" && slug.current == $slug][0] {
      ${docFragment},
      "items": *[_type == "news"] | order(_createdAt desc) { ${cardFragment} }
    }`,
    news: `*[_type == "news" && slug.current == $slug][0] { ${docFragment} }`,
  }

  // We have to re-combine the slug array to match our slug in Sanity.
  const queryParams = { slug: `/${slugArray.join("/")}` }

  // Front page
  if (slugArray.length === 0) {
    return {
      docType: "frontPage",
      queryParams,
      query: sanityQuery.frontPage,
    }
  }

  // Events
  if (slugArray[0] === "program") {
    // ex: /program
    if (slugArray.length === 1) {
      return {
        docType: "eventMain",
        queryParams,
        query: sanityQuery.eventMain,
      }
    }

    // ex: /program/kokkekurs-med-vegankollektivet
    if (slugArray.length === 2) {
      return {
        docType: "event",
        queryParams,
        query: sanityQuery.event,
      }
    }
  }

  // Exhibitors
  if (slugArray[0] === "utstillere") {
    // ex: /utstillere
    if (slugArray.length === 1) {
      return {
        docType: "exhibitorMain",
        queryParams,
        query: sanityQuery.exhibitorMain,
      }
    }

    // ex: /utstillere/oatly
    if (slugArray.length === 2) {
      return {
        docType: "exhibitor",
        queryParams,
        query: sanityQuery.exhibitor,
      }
    }
  }

  // News
  if (slugArray[0] === "aktuelt") {
    // ex: /aktuelt
    if (slugArray.length === 1) {
      return {
        docType: "newsMain",
        queryParams,
        query: sanityQuery.newsMain,
      }
    }

    // ex: /aktuelt/kongen-apner-festivalen
    if (slugArray.length === 2) {
      return {
        docType: "news",
        queryParams,
        query: sanityQuery.news,
      }
    }
  }

  // Generic page
  return {
    docType: "genericPage",
    queryParams,
    query: sanityQuery.genericPage,
  }
}
