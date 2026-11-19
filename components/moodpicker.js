/*
    this script is a react component that allows users to select a mood.
*/

// use client - indicates that this component should be rendered on the client side

"use client";
import React, { useState } from "react";

// list of moods
const moods = [
    "Random",
    "Cry-worthy",
    "Cosy",
    "Unhinged",
    "Mind-bending"
];

// MoodPicker component that allows users to select a mood
export default function MoodPicker({ onMoodSelect }) {
    // define the default selected mood state
    const [selectedMood, setSelectedMood] = useState("Random");

    return (
        <div className="flex flex-col items-center justify-center p-3 mx-auto grid max-w-3xl grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
            {/* turns array into buttons that can be clicked */}
            {moods.map((mood) => (
                <button
                    key={mood}
                    onClick={() => setSelectedMood(mood)}
                    className={`rounded-full border border-indigo px-4 py-2 m-1 transition-colors duration-200 ${
                        selectedMood === mood ? "bg-indigo text-white" : "hover:bg-lav/25"
                    }`}
                >
                    {mood}
                </button>
            ))}
        </div>

    );
}