import type { NextPage } from "next"
import { EventJsonLd } from "next-seo"
import { urlForImage } from "lib/sanity"

import { Block, Section } from "components/Layout"
import { SanityBlockModule } from "components/SanityBlockModule"

import { fullYear, isOldEvent, weekDayAndStartEndTime } from "utils/date"
import { Seo } from "components/Seo"
import { SanityImageWrap } from "components/SanityImageWrap"
import Link from "next/link"
import { PageNavigation } from "components/PageNavigation"
import { Warning } from "components/Warning"

type Props = {
  [key: string]: any
}

const EventPage: NextPage<Props> = ({ page = {} }) => {
  const { currentEvent, allEvents } = page || {}

  // Find previous and next event
  const currentIndex = allEvents?.findIndex(
    (event: any) => event?._id === currentEvent?._id,
  )
  const nextEvent = allEvents?.[currentIndex + 1]
  const previousEvent = allEvents?.[currentIndex - 1]

  return (
    <>
      <Seo page={currentEvent} />

      <Section verticalPadding="large" noPadding="top">
        <Block top="4" bottom="4" center>
          <Link href="/program" className="center">
            ← Program
          </Link>
        </Block>

        {isOldEvent(currentEvent?.startDateTime) && (
          <Block top="4" bottom="4">
            <Warning>
              OBS! Du ser nå på et arrangement fra{" "}
              {fullYear(currentEvent.startDateTime)}.
            </Warning>
          </Block>
        )}

        <Block bottom="2">
          <p className="meta-details">
            <span>
              {weekDayAndStartEndTime({
                startDate: currentEvent?.startDateTime,
                endDate: currentEvent?.endDateTime,
                isPreliminary: currentEvent?.isPreliminaryTime,
              })}
            </span>
            {currentEvent?.location?.title && (
              <span>{currentEvent.location.title}</span>
            )}
          </p>
        </Block>

        <h1 className="page-title">{currentEvent?.title}</h1>
        <p className="lead">{currentEvent?.intro}</p>
      </Section>

      <Section width="medium">
        <SanityImageWrap
          image={currentEvent?.image}
          isFeaturedImage
          loading="eager"
        />
      </Section>

      {currentEvent?.contentBlocks?.map((module: any) => (
        <SanityBlockModule data={module} key={module._key} />
      ))}

      <PageNavigation previous={previousEvent} next={nextEvent} />

      <EventJsonLd
        name={currentEvent?.title}
        startDate={currentEvent?.startDateTime}
        endDate={currentEvent?.endDateTime}
        location={{
          name: "Kubaparken, Oslo",
          address: {
            streetAddress: "Maridalsveien 20",
            addressRegion: "Oslo",
            postalCode: "0178",
            addressCountry: "NO",
          },
        }}
        url={`https://www.oslovegetarfestival.no${currentEvent?.slug?.current}`}
        image={
          currentEvent?.image?.asset &&
          urlForImage(currentEvent.image).width(1200).fit("max").url()
        }
        description={currentEvent?.intro}
        organizer={{
          "@type": "Organization",
          name: "Oslo Vegetarfestival",
          url: "https://www.oslovegetarfestival.no",
        }}
        // Don't advertise tickets for past events
        offers={
          isOldEvent(currentEvent?.startDateTime)
            ? undefined
            : {
                url: "https://www.oslovegetarfestival.no/billett",
                availability: "https://schema.org/InStock",
              }
        }
        eventStatus="https://schema.org/EventScheduled"
      />
    </>
  )
}

export default EventPage
