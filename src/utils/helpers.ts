const ratingColors = [
  { min: 4, max: 6, color: "#e04739" },
  { min: 6, max: 7, color: "#df990d" },
  { min: 7, max: 8, color: "#edc928" },
  { min: 8, max: 9, color: "#27ad60" },
  { min: 9, max: 11, color: "#1e623d" },
];

export function getRatingColor(rating: number) {
  const colorMatch = ratingColors.find(({ min, max }) => rating >= min && rating < max);

  return colorMatch ? colorMatch.color : "#543965";
}

const regionNames = new Intl.DisplayNames(['en'], { type: 'region' });

export function getCountryName(countryCode: string) {
  return regionNames.of(countryCode);
}

export function getStringParam(genres: string[]) {
  const stringGenres = genres.join("&genres[]=");
  console.log('&genres[]=' + stringGenres);

  return '&genres[]=' + stringGenres;
}

export function getYearString(startYear: number, endYear: number | null) {
  if (startYear === endYear) {
    return `${startYear}`;
  } else {
    return `${startYear} - ${endYear || "present"}`;
  }
}