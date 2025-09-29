export const OPTIONS = [
  { value: "images", label: "Images" },
  { value: "rich-text", label: "Rich Text" },
  { value: "html", label: "HTML" },
  { value: "markdown", label: "Markdown" },
  { value: "highlight-strip", label: "Highlight Strip" },
  { value: "seasonal-highlight", label: "Seasonal Highlight" },
  { value: "menu", label: "Menu" },
];

const PLACE_OPTIONS = ['before', 'after']

export const PLACES = ['nav', 'slider', 'header', 'footer']

export const ALL_HOOKS = PLACES.sort().reduce((acc, _item) => {
  const item = _item.toLowerCase().split('');
  item[0] = item[0].toUpperCase();
  const capitalizedItem = item.join('');
  return acc.concat(PLACE_OPTIONS.map(place => `${place}${capitalizedItem}`))
}, [])
