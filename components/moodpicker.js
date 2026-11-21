/*
    this script is a react component that allows users to select a mood.
*/

// use client - indicates that this component should be rendered on the client side

"use client";

// list of moods
const moods = [
    "Random",
    "Cry-worthy",
    "Cosy",
    "Unhinged",
    "Mind-bending"
];

// MoodPicker component that allows users to select a mood
export default function MoodPicker({ selectedMood, onMoodSelect }) {
    return (
        <div className="p-3 mx-auto grid max-w-3xl grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
            {/* turns array into buttons that can be clicked */}
            {moods.map((mood) => (
                <button
                    key={mood}
                    onClick={() => onMoodSelect(mood)}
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