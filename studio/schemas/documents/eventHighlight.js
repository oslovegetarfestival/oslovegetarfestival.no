export const eventHighlight = {
  name: "eventHighlight",
  title: "Arrangement: Fremhevet",
  type: "document",
  fields: [
    {
      name: "highlightedEvents",
      title: "Fremhev arrangementer på Program siden",
      type: "array",
      description:
        "Legg til arrangementer og sorter dem i ønsket rekkefølge ved å dra og slippe.",
      of: [
        {
          type: "reference",
          to: [{ type: "event" }],
          options: {
            filter: ({ document }) => {
              const selectedIds = (document.highlightedEvents || [])
                .map((item) => item._ref)
                .filter(Boolean);
              return {
                filter:
                  '!(_id in path("drafts.**")) && !(_id in $selectedIds)',
                params: { selectedIds },
              };
            },
          },
        },
      ],
    },
  ],
  preview: {
    prepare() {
      return { title: "Arrangement: Fremhevet" };
    },
  },
};
