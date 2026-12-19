// file to test the blurb generation function from ai.mjs
import { getBlurb } from "../lib/ai.mjs";

// test the getBlurb function
async function testGetBlurb() {
    const title = "Parasite";
    const year = 2019;
    const genres = ["Comedy", "Thriller"];

    try {
        const blurb = await getBlurb(title, year, genres);
        console.log(`Blurb for "${title}" (${year}): ${blurb}`);
    } catch (error) {
        console.error("Error fetching blurb:", error);
    }
}

// run the test
testGetBlurb();