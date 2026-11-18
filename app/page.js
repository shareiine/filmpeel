// this it the home page
import MoodPicker from "@/components/moodpicker";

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
    </main>
  );
}