import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type {
  MovieDetails,
  MovieFilters,
  SearchMoviesResponse,
} from "../types/movie";

const API_KEY = import.meta.env.VITE_OMDB_API_KEY;

export const omdbApi = createApi({
  reducerPath: "omdbApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "https://omdbapi.com",
  }),
  endpoints: (builder) => ({
    searchMovies: builder.query<SearchMoviesResponse, MovieFilters>({
      query: ({ search, type, year, page }) => ({
        url: "",
        params: {
          apikey: API_KEY,
          s: search.trim() || "Marvel",
          ...(type && { type }),
          ...(year && { y: year }),
          page,
        },
      }),
    }),

    getMovieById: builder.query<MovieDetails, string>({
      query: (id) => ({
        url: "",
        params: {
          apikey: API_KEY,
          i: id,
          plot: "full",
        },
      }),
    }),
  }),
});

export const { useSearchMoviesQuery, useGetMovieByIdQuery } = omdbApi;
