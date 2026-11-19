/*
    this script is a react component that creates the three mystery cards that users can click to reveal a random movie recommendation.
    Each card has a question mark on the cover, as well as genre, description, and when clicked, it reveals the movie's poster and where to stream.
    DETAILS TO DISPLAY: "?", Genre, Description
    Inside the cover: Movie title and poster and where to watch it (streaming service)
*/
"use client";
import styles from "./card.module.css";


// component (movie recommendation cards)
export default function MysteryCard( { film} ) {
    return (
            <div
                key={film.id}
                className={styles.coveredCard}
            >
                <span className={styles.questionMark}>?</span>
                <span className={styles.runtime}>{film.runtime} min</span>
                <div className={styles.genres} aria-label="Genres">
                    {film.genre.map((genre) => (
                        <span className={styles.genre} key={genre}>
                            {genre}
                        </span>
                    ))}
                </div>
                <p className={styles.blurb}>{film.blurb}</p>
            </div>
    );
}