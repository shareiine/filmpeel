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