import { getStringParam } from "./helpers";
import { TVSeries, TVSeriesDetails } from "@/types";

const API_KEY = process.env.API_KEY;

const BASE_URL = "https://imdb236.p.rapidapi.com/api/imdb/";
const BASE_SEARCH_PARAMS = "search?type=tvSeries&averageRatingFrom=1&rows=31&sortField=numVotes&sortOrder=DESC";
const options = {
  method: "GET",
  headers: {
    "x-rapidapi-key": API_KEY || "",
    "x-rapidapi-host": "imdb236.p.rapidapi.com"
  }
};

export function fetchFromApi<T>(endpoint: string, isSingle: true): Promise<T>;
export function fetchFromApi<T>(endpoint: string, isSingle?: false): Promise<T[]>;

export async function fetchFromApi<T>(endpoint: string, isSingle: boolean = false): Promise<T | T[]> {
  const res = await fetch(`${BASE_URL}${endpoint}`, options);
  if (!res.ok) {
    throw new Error("Failed to fetch data");
  }

  const data = await res.json();

  return isSingle ? (data as T) : (data as T[]);
}

export const getShowDetails = (id: string) =>{
  return fetchFromApi<TVSeriesDetails>(id, true);
};

export async function fetchSearchData<T>(param: string): Promise<T[]> {
  const res = await fetch(`${BASE_URL}${BASE_SEARCH_PARAMS}&${param}`, options);
  const data = await res.json();

  return data.results;
}

export async function getShows<T>(fetchType: "top" | "popular" | "more", genres: string[] = []): Promise<T[]> {

  switch (fetchType) {
    case "top":
      return await fetchFromApi("top250-tv");

    case "popular":
      return await fetchFromApi("most-popular-tv");

    case "more":
      return await fetchSearchData(getStringParam(genres));

    default:
      return [];
  }
}

export async function getSliderShows(
  fetchType: "top" | "popular" | "more",
  genres: string[] = [],
  currentId = ""
) {
  const shows = (await getShows<TVSeries>(fetchType, genres)) ?? [];
  const filteredShows = fetchType === 'popular' ? shows.slice(20, 50) : shows
    .filter((el) => el.id !== currentId)
    .slice(0, 200);

  return filteredShows;
}
