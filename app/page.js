/*
  register the selected mood and pass it to the moodpicker component

*/

"use client";
import { useState } from "react";
import MoodPicker from "@/components/moodpicker";
import MysteryCard from "@/components/mysterycard";

// test 3 films
const film1 = {
  id: 1,
  title: "The Great Adventure",
  year: 2023,
  mood: "Cosy",
  genre: ["Action", "Adventure"],
  blurb: "A thrilling adventure of a lifetime.",
  runtime: 120,
  provider: ["Netflix", "Hulu"],
};

const film2 = {
  id: 2,
  title: "Romantic Getaway",
  year: 2022,
  mood: "Cry-worthy",
  genre: ["Romance", "Comedy"],
  blurb: "A heartwarming romantic comedy.",
  runtime: 95,
  provider: ["Amazon Prime", "Disney+"],
};

const film3 = {
  id: 3,
  title: "Mystery of the Lost City",
  year: 2021,
  mood: "Unhinged",
  genre: ["Mystery", "Thriller"],
  blurb: "An edge-of-your-seat mystery thriller.",
  runtime: 110,
  provider: ["HBO Max", "Apple TV+"],
};

const films = [film1, film2, film3];

export default function Home() {
  // define the state for the selected mood (Random is the default choice)
  const [selectedMood, setSelectedMood] = useState("Random");

  // filter the films based on the selected mood (if not Random)
  const filteredFilms =
    selectedMood === "Random"
      ? films
      : films.filter((film) => film.mood === selectedMood);

  return (
    <main className="min-h-screen px-6 py-12 text-center">
      <h1 className="text-5xl font-bold">
        Film<span className="text-gold">Peel</span>
      </h1>
      <p className="mt-2 font-bold italic">Peel back your next watch.</p>

      <p className="mt-10 mb-4 font-bold text-lav">Set the mood (or not)</p>
      {/* call the MoodPicker component to render the mood selection buttons */}
      <MoodPicker selectedMood={selectedMood} onMoodSelect={setSelectedMood} />
      <p className="mt-10 mb-4 font-bold text-lav">Peel a Card</p>
      {/* call the MysteryCard component to render the mystery cards */}
      <div className="mx-auto grid w-full max-w-3xl grid-cols-1 justify-items-center gap-6 p-3 sm:grid-cols-2 md:grid-cols-3">
        {filteredFilms.map((film) => (
            <MysteryCard key={`${selectedMood}-${film.id}`} film={film} />
        ))}
        </div>
    </main>
  );
}
