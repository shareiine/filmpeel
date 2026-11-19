// this it the home page
import MoodPicker from "@/components/moodpicker";
import MysteryCard from "@/components/mysterycard";

// test 3 films
const film1 = {
  id: 1,
  title: "The Great Adventure",
  year: 2023,
  genre: ["Action", "Adventure"],
  blurb: "A thrilling adventure of a lifetime.",
  runtime: 120,
  provider: ["Netflix", "Hulu"],
};

const film2 = {
  id: 2,
  title: "Romantic Getaway",
  year: 2022,
  genre: ["Romance", "Comedy"],
  blurb: "A heartwarming romantic comedy.",
  runtime: 95,
  provider: ["Amazon Prime", "Disney+"],
};

const film3 = {
  id: 3,
  title: "Mystery of the Lost City",
  year: 2021,
  genre: ["Mystery", "Thriller"],
  blurb: "An edge-of-your-seat mystery thriller.",
  runtime: 110,
  provider: ["HBO Max", "Apple TV+"],
};

const films = [film1, film2, film3];

export default function Home() {
  return (
    <main className="min-h-screen px-6 py-12 text-center">
      <h1 className="text-5xl font-bold">
        Film<span className="text-gold">Peel</span>
      </h1>
      <p className="mt-2 font-bold italic">Peel back your next watch.</p>

      <p className="mt-10 mb-4 font-bold text-purple">Set the mood (or not)</p>
      {/* call the MoodPicker component to render the mood selection buttons */}
      <MoodPicker />
      <p className="mt-10 mb-4 font-bold text-purple">Peel a Card</p>
      {/* call the MysteryCard component to render the mystery cards */}
      <div className="mx-auto grid w-full max-w-3xl grid-cols-1 justify-items-center gap-6 p-3 sm:grid-cols-2 md:grid-cols-3">
        {films.map((film) => (
            <MysteryCard key={film.id} film={film} />
        ))}
        </div>
    </main>
  );
}
