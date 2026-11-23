/*
    this script is a react component that creates the three mystery cards that users can click to reveal a random movie recommendation.
    Each card has a question mark on the cover, as well as genre, description, and when clicked, it reveals the movie's poster and where to stream.
    DETAILS TO DISPLAY: "?", Genre, Description
    Inside the cover: Movie title and poster and where to watch it (streaming service)
*/
"use client";

import { useState } from "react";
import styles from "./card.module.css";


// component (movie recommendation cards)
export default function MysteryCard( { film} ) {
    // define the state for whether the card is revealed or not
    const [isRevealed, setIsRevealed] = useState(false);

    return (
            <button
                onClick={() => setIsRevealed(true)}
                className={styles.card}
            >
                <CardCover film={film} isRevealed={isRevealed}/>
                <CardReveal film={film}/>
            </button>
    );
}

// function to display the movie title, poster, and where to watch it when the card is revealed
function CardReveal({ film }) {
    return (
        <div className={styles.reveal}>
            <h2 className={styles.movieTitle}>{film.title}</h2>
            <p className={styles.year}>{film.year}</p>
            <div className={styles.providers} aria-label="Watch on">
                {film.provider.map((provider) => (
                    <span className={styles.provider} key={provider}>
                        {provider}
                    </span>
                ))}
            </div>
        </div>
    );
}

// function to display the covered card with the question mark, genre, and description
function CardCover({ film, isRevealed }) {
    return (
        <div className={`${styles.cover} ${isRevealed ? styles.peeled : ""}`}>
            <span className={styles.questionMark}>?</span>
            <p className={styles.runtime}>{film.runtime} min</p>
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