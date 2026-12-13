export type MovieType = "movie" | "series" | "episode";

export type OmdbResponseFlag = "True" | "False";

export interface BaseMovie {
  imdbID: string;
  Title: string;
  Year: string;
  Type: MovieType;
  Poster: string;
}

export interface MovieDetails extends BaseMovie {
  Rated: string;
  Released: string;
  Runtime: string;
  Genre: string;
  Director: string;
  Writer: string;
  Actors: string;
  Plot: string;
  Language: string;
  Country: string;
  Awards: string;
  imdbRating: string;
  BoxOffice?: string;
  Response: OmdbResponseFlag;
  Error?: string;
}

export interface SearchMoviesResponse {
  Search?: BaseMovie[];
  totalResults?: string;
  Response: OmdbResponseFlag;
  Error?: string;
}

export interface MovieFilters {
  search: string;
  type: "" | MovieType;
  year: string;
  page: number;
}
