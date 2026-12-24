/* this script asks TMDB for data about a movie, including title, year, runtime, genre, poster, and where to stream it */

// base URL
const BASE_URL = "https://api.themoviedb.org/3";

// request helper function to fetch data from TMDB API
async function fetchFromTMDB(path) {
    const response = await fetch(BASE_URL + path, {
        headers: { Authorization: `Bearer ${process.env.TMDB_TOKEN}` },
    });
    if (!response.ok) {
        throw new Error(`Failed to fetch data from TMDB: ${response.status}`);
    }
    return response.json();
}

// function to get movie data from TMDB API
export async function getMovieData(movieId) {
    // fetch movie data from TMDB API
    const data = await fetchFromTMDB(`/movie/${movieId}`);

    // extract the relevant data from the response
    const title = data.title;
    const year = Number(data.release_date.split("-")[0]);
    const runtime = data.runtime;
    const genre = data.genres.map((g) => g.name);
    // get poster image if there is one, otherwise null
    const poster = data.poster_path ? `https://image.tmdb.org/t/p/w500${data.poster_path}` : null;

    return { title, year, runtime, genre, poster };
}

// function to get streaming providers for a movie from TMDB API (based on the NZ region)
export async function getStreamingProviders(movieId) {
    const data = await fetchFromTMDB(`/movie/${movieId}/watch/providers`);
    return data.results?.NZ?.flatrate?.map((provider) => provider.provider_name) || [];
}

// function to get the ids of genres from TMDB API
export async function getGenreIds() {
    // fetch genre data from TMDB API
    const data = await fetchFromTMDB("/genre/movie/list");
    // reduce the array of genres into an object with genre names as keys and ids as values
    return data.genres.reduce((acc, genre) => {
        acc[genre.name] = genre.id;
        return acc;
    }, {});
}

// function to discover genres using the genre ids from TMDB API
export async function discoverGenres(genreIds) {
    // fetch movies from TMDB API based on the genre ids
    // then, filter by rating (sort by popularity) and filter by vote average (minimum 7.0 and vote count of at least 200)
    const data = await fetchFromTMDB(`/discover/movie?with_genres=${genreIds.join(",")}&vote_average.gte=7.0&vote_count.gte=200`);
    return data.results;
}