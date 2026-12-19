// file to post request to groq for blurbs

/* how it works:
1. send a POST request to groq with the movie title and year
2. groq returns a blurb for the movie
3. return the blurb to the caller
*/

// function to get a blurb for a movie
export async function getBlurb(title, year, genres) {
    // send the POST request to groq
    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
        method: "POST",
        // set the headers and body for the request
        headers: {
            "Authorization": `Bearer ${process.env.GROQ_API_KEY}`,
            "Content-Type": "application/json"
        },
        // convert body object to JSON string for the request
        body: JSON.stringify({
            model: "openai/gpt-oss-120b",
            // 0: deterministic, 1: random, 0.8: balanced
            temperature: 0.8,
            messages: [
                {
                    role: "system",
                    content: `Write a 1–2 sentence description of a movie to be shown before the title is revealed. Describe the plot without mentioning the movie's title, character names, or actor names. Do not reveal plot twists or endings. Make it catchy, witty, and intriguing while staying spoiler-free. Keep it under 160 characters. Do not use the word "movie" or "film" in the description. Do not use the movie's title or any close variation of it, even as a regular word within a sentence.`
                },
                {
                    role: "user",
                    content: `"${title}" (${year}), ${genres.join(", ")}`
                }
            ]
        })
    });

    // check if the response is ok
    if (!response.ok) {
        throw new Error(`Error fetching blurb: ${response.status}`);
    }

    // parse the response as JSON
    const data = await response.json();

    // return the blurb from the response, remove whitespace
    return data.choices[0].message.content.trim();
}