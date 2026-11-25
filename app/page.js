/*
  register the selected mood and pass it to the moodpicker component

*/

"use client";
import { useState } from "react";
import MoodPicker from "@/components/moodpicker";
import MysteryCard from "@/components/mysterycard";
import data from "@/data/test_films.json";

const films = data.films;

// function to pick three films from the filtered list depending on the selected mood
function pickThreeFilms(mood) {
  const filteredFilms =
    mood === "Random"
      // if the mood is Random, return all films
      ? films
      // if the mood is not Random, filter the films based on the selected mood
      : films.filter((film) => film.mood === mood);

  // make a copy of the filtered films to avoid mutating the original array
  const shuffledFilms = [...filteredFilms].sort(() => 0.5 - Math.random());
  // takes the first three films from the shuffled list and returns them
  return shuffledFilms.slice(0, 3);
}

export default function Home() {
  // define the state for the selected mood (Random is the default choice)
  const [selectedMood, setSelectedMood] = useState("Random");
  // define the state for the filtered films based on the selected mood
  const [filteredFilms, setFilteredFilms] = useState(films.slice(0, 3));
  // cards should be unpeeled when mood changes or if re-rolled
  const [rollCount, setRollCount] = useState(0);

  // update the filtered films whenever the selected mood changes
  const handleMoodSelect = (mood) => {
    // update the selected mood state
    setSelectedMood(mood);
    // update the filtered films based on the selected mood
    setFilteredFilms(pickThreeFilms(mood));
    // increment the roll count to trigger a re-render of the MysteryCard components
    setRollCount((count) => count + 1);
  };

  // function to handle the re-roll button click, which will re-roll the cards based on the current selected mood
  const handleReroll = () => {
    // update the filtered films based on the current selected mood
    setFilteredFilms(pickThreeFilms(selectedMood));
    // increment the roll count to trigger a re-render of the MysteryCard components
    setRollCount((count) => count + 1);
  };
  

  return (
    <main className="min-h-screen px-6 py-12 text-center">
      <h1 className="text-5xl font-bold">
        Film<span className="text-gold">Peel</span>
      </h1>
      <p className="mt-2 font-bold italic">Peel back your next watch.</p>

      <p className="mt-10 mb-4 font-bold text-lav">Set the mood (or not)</p>
      {/* call the MoodPicker component to render the mood selection buttons */}
      <MoodPicker selectedMood={selectedMood} onMoodSelect={handleMoodSelect} />
      <p className="mt-10 mb-4 font-bold text-lav">Peel a Card</p>
      {/* call the MysteryCard component to render the mystery cards */}
      <div className="mx-auto grid w-full max-w-3xl grid-cols-1 justify-items-center gap-6 p-3 sm:grid-cols-2 md:grid-cols-3">
        {filteredFilms.map((film) => (
            <MysteryCard key={`${rollCount}-${film.id}`} film={film} />
        ))}
      </div>
      {/* create a button to re-roll the cards */}
      <div className="mt-10">
        <p className="mt-10 mb-4 font-bold text-lav">Not Feeling These?</p>
        <button
          onClick={handleReroll}
          className="rounded-full border border-gold px-4 py-2 transition-colors duration-200 hover:bg-gold/25"
        >
          Roll Again
        </button>
      </div>
    </main>
  );
}
