import { lazy } from "react";

const Home = lazy(() => import("../pages/Home/Home"));
const Movies = lazy(() => import("../pages/Movies/Movies"));
const MovieDetails = lazy(() => import("../pages/MovieDetails/MovieDetails"));
const Search = lazy(() => import("../pages/Search/Search"));
const Genres = lazy(() => import("../pages/Genres/Genres"));
const GenreMovies = lazy(() => import("../pages/GenreMovies/GenreMovies"));
const TVShows = lazy(() => import("../pages/TVShows/TVShows"));
const Upcoming = lazy(() => import("../pages/Upcoming/Upcoming"));
const TrailerWatch = lazy(() => import("../pages/TrailerWatch/TrailerWatch"));

export const appRoutes = [
  { path: "/", element: Home },
  { path: "/movie/:id", element: MovieDetails },
  { path: "/search", element: Search },
  { path: "/genres", element: Genres },
  { path: "/genres/:id", element: GenreMovies },
  { path: "/tv-shows", element: TVShows },
  { path: "/upcoming", element: Upcoming },
  { path: "/trailer/:id", element: TrailerWatch },
  { path: "/movies", element: Movies },
];
