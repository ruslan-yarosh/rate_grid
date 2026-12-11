export type TVSeries = {
  id: string,
  primaryTitle: string,
  startYear: number,
  endYear: number | null,
  averageRating: number,
  primaryImage: string,
  type: string,
}

export type TVSeriesDetails = {
  id: string,
  primaryTitle: string,
  description: string,
  primaryImage: string,
  startYear: number,
  endYear: number,
  averageRating: number,
  genres: string[],
  episodes: Episode[],
  cast: Cast[],
  countriesOfOrigin: string[],
  contentRating: string,
}

export type Cast = {
  fullName: string,
  characters: string[],
}

export type Episode = {
  id: string,
  seasonNumber: number,
  episodeNumber: number,
  averageRating: number,
  numVotes: number | null,
}