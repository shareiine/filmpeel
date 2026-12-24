// this generates lists of movies from TMDB
// call TMDB endpoint, sort by mood/genre and rating

// import the TMDB functions
import { getGenreIds, discoverGenres } from "../lib/tmdb.mjs";

// get the genre ids from TMDB
const genreIds = await getGenreIds();

// match the genre names to the moods for filtering
const moodToGenre = {
    "Cosy": [genreIds["Comedy"], genreIds["Family"], genreIds["Animation"]],
    "Cry-worthy": [genreIds["Drama"], genreIds["Romance"]],
    "Unhinged": [genreIds["Horror"], genreIds["Thriller"]],
    "Mind-bending": [genreIds["Science Fiction"], genreIds["Mystery"]],
};

for (const [mood, ids] of Object.entries(moodToGenre)) {
    console.log(`\n--- ${mood} ---`);
    const results = await discoverGenres(ids);
    results.slice(0, 25).forEach((f) =>
        console.log(`${f.id}\t${f.title} (${f.release_date?.slice(0, 4) || "?"})`)
    );
}