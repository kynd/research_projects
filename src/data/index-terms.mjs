// Curated index terms captured from the article set. Feeds the in-prose term auto-linker
// (each linked term runs a semantic search on click). This site has no index pages.
//
// Each entry: { label, query?, aliases?, noLink?, group? }
//   label   — displayed text and default search query
//   query   — semantic-search string sent on click (defaults to label)
//   aliases — extra strings matched when auto-linking this term inside article prose
//             (label is always matched; add surnames and plural or variant forms here)
//   noLink  — if true, kept in the list but excluded from the in-prose
//             auto-linker (use for common words that would over-match)
//
// RULE: whenever you add or edit an article, capture any new period/event, person,
// or concept/keyword here so the in-prose links stay complete.

export const CHRONOLOGY = [
  { label: '1995 Chicago heat wave', query: 'the 1995 Chicago heat wave and why so many people died' },
  { label: '2003 European heat wave', query: 'the 2003 European heat wave and its death toll', aliases: ['summer of 2003'] },
  { label: '2022 UK heat wave', query: 'the July 2022 UK heat wave and 40°C record', aliases: ['19 July 2022'] },
  { label: '2025 Japan record heat', query: "Japan's record temperature of 41.8°C in 2025", aliases: ['Isesaki'] },
];

// group: 'Science & technology' | 'History & society'
export const ARTISTS = [
  { label: 'Peter Stott', group: 'Science & technology', query: 'Peter Stott and the first heat wave attribution study', aliases: ['Stott'] },
  { label: 'Myles Allen', group: 'Science & technology' },
  { label: 'Dáithí Stone', group: 'Science & technology' },
  { label: 'Eric Klinenberg', group: 'History & society', query: 'Eric Klinenberg and the social causes of heat wave deaths', aliases: ['Klinenberg'] },
  { label: 'Jennifer Vanos', group: 'Science & technology', query: 'heat and health research', aliases: ['Vanos'] },
];

export const KEYWORDS = [
  { label: 'Research goal', group: 'Research skills', query: 'setting a goal for a research project' },
  { label: 'Question map', group: 'Research skills', query: 'making and updating a map of research questions' },
  { label: 'Follow-up questions', group: 'Research skills', query: 'asking follow-up questions to go one step deeper' },
  { label: 'Trustworthy sources', group: 'Research skills', query: 'choosing reliable websites and sources for research' },
  { label: 'Summarizing in your own words', group: 'Research skills', query: 'summarizing sources in your own words instead of copying' },
  { label: 'Divide and conquer', group: 'Research skills', query: 'researching with others: dividing the work or working in parallel and merging findings', aliases: ['work in parallel'] },
  { label: 'Explaining to someone', group: 'Research skills', query: 'explaining what you learned to someone to test your understanding', aliases: ['explain it to someone'] },
  { label: 'Source notes', group: 'Research skills', query: 'keeping notes and a list of sources while you research' },
  { label: 'Heat wave', group: 'Weather & climate', query: 'what a heat wave is', aliases: ['heat waves', 'heatwave'] },
  { label: 'Heat dome', group: 'Weather & climate', query: 'heat domes and high pressure' },
  { label: 'High pressure', group: 'Weather & climate', query: 'high pressure systems and sinking air' },
  { label: 'Jet stream', group: 'Weather & climate', query: 'the jet stream and stuck weather patterns' },
  { label: 'Urban heat island', group: 'Weather & climate', query: 'why cities are hotter than the countryside' },
  { label: 'Climate change', group: 'Weather & climate', query: 'climate change and heat waves' },
  { label: 'Greenhouse gases', group: 'Weather & climate', query: 'greenhouse gases and global warming', aliases: ['greenhouse gas'] },
  { label: 'Attribution science', group: 'Weather & climate', query: 'attribution science: how much climate change caused an extreme weather event', aliases: ['attribution'] },
  { label: 'Heatstroke', group: 'Health & society', query: 'heatstroke, heat exhaustion, and staying safe', aliases: ['heat stroke', 'heat exhaustion'] },
  { label: 'Heat index (WBGT)', group: 'Health & society', query: 'the WBGT heat index', aliases: ['WBGT'] },
  { label: 'Mōshobi', group: 'Weather & climate', query: 'Japanese names for hot days: natsubi, manatsubi, mōshobi, kokushobi', aliases: ['mōshobi', 'kokushobi'] },
  { label: 'Drought', group: 'Health & society', query: 'droughts, crops, and wildfires during heat waves' },
  { label: 'Wildfire', group: 'Health & society', query: 'wildfires during heat waves', aliases: ['wildfires'] },
  { label: 'Meteorology', group: 'Fields & organizations', query: 'meteorologists and weather forecasting', aliases: ['meteorologists'] },
  { label: 'Climate science', group: 'Fields & organizations', query: 'climate scientists and long-term change', aliases: ['climate scientists'] },
  { label: 'Public health research', group: 'Fields & organizations', query: 'public health researchers and who is most at risk from heat', aliases: ['public health researchers', 'health researchers'] },
  { label: 'Sociology', group: 'Fields & organizations', query: 'sociologists and the social side of disasters', aliases: ['sociologist', 'sociologists'] },
  { label: 'NOAA', group: 'Fields & organizations', query: 'NOAA and SciJinks' },
  { label: 'Met Office', group: 'Fields & organizations', query: "the UK's Met Office" },
  { label: 'Japan Meteorological Agency', group: 'Fields & organizations', query: "Japan's weather agency and its names for hot days" },
];
