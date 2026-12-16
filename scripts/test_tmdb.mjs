// script to test tmdb.mjs (get film information)
import { getMovieData, getStreamingProviders } from "../lib/tmdb.mjs";

// test function to get movie data and streaming providers for a specific movie
async function testTMDB(movieId) {
    try {
        const movieData = await getMovieData(movieId);
        console.log("Movie Data:", movieData);

        const streamingProviders = await getStreamingProviders(movieId);
        console.log("Streaming Providers:", streamingProviders);
    } catch (error) {
        console.error("Error fetching data from TMDB:", error);
    }
}

// call the test function with a specific movie ID (e.g., 550 for Fight Club)
testTMDB(550);