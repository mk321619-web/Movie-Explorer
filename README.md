# Movie Search App

A React-based movie search application where users can view default movie cards on the home page and search for movies/shows dynamically using the TVMaze API.

## Features

- Show default movie cards on page load
- Search movies/shows by name
- Dynamic movie cards with:
  - Poster
  - Title
  - Year
  - Genre
- "No movies found" message for invalid searches
- Loading state while fetching data
- Dark and red themed UI
- Responsive movie card grid layout

## Tech Stack

- React
- JavaScript
- CSS
- TVMaze API

## How It Works

- When the app loads, it fetches default movies from the TVMaze API
- When the user searches for a movie/show, the movie list updates according to the search input
- If no results are found, the app displays a "No movies found" message

## API Used

TVMaze API:

```bash
https://api.tvmaze.com/search/shows?q=
```
