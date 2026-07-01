
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getChapters } from "../api/gitaApi";

//const chapters = Array.from({ length: 18 }, (_, i) => i + 1);

export default function HomePage() {


  const [chapters, setChapters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function loadChapters() {
      try {
        const data = await getChapters();
        setChapters(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    loadChapters();
  }, []);

  if (loading) {
    return <div className="p-6">Loading chapters...</div>;
  }

  if (error) {
    return <div className="p-6 text-red-600">Error: {error}</div>;
  }


  return (
    <section className="relative bg-gradient-to-br from-yellow-100 via-orange-50 to-white min-h-screen px-6 py-12">
      <div className="max-w-4xl mx-auto text-center mb-12">
        <h1 className="text-4xl md:text-4xl font-bold text-gray-800 mb-6">
          Experience the Timeless Wisdom
          <br />
          of the <span className="text-orange-600">Bhagavad Gita</span>
        </h1>

        <p className="text-lg md:text-xl text-gray-600 leading-relaxed mb-8">
          The Bhagavad Gita is not just a scripture, it’s a companion. <br />
          A guiding light for every step, every challenge, every moment of your life.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#chapters"
            className="px-6 py-3 bg-orange-600 text-white rounded-2xl shadow-lg hover:bg-orange-700 transition"
          >
            Explore Chapters
          </a>
          <Link
          //SANITIZATION IS REQUIRED.
            to={`${process.env.PUBLIC_URL}chapter/1`}
            className="px-6 py-3 bg-white border border-orange-600 text-orange-600 rounded-2xl shadow hover:bg-orange-50 transition"
          >
            Read a Verse
          </Link>
        </div>
      </div>

      {/* Chapters Grid */}
      <div id="chapters" className="p-6">
        <h2 className="text-3xl font-bold mb-4 text-center text-gray-800">
           Bhagavad Gita Chapters 
        </h2>
        <ul className="grid grid-cols-2 md:grid-cols-3 gap-4 max-w-4xl mx-auto">
          {chapters.map((chapter) => (
            <li key={chapter.number}>
              <Link
                to={`chapter/${chapter.number}`}
                className="block bg-white hover:bg-blue-300 text-center p-4 rounded-xl shadow-md transition"
              >
                <div className="font-semibold">
                  Chapter {chapter.number}
                </div>

                <div className="text-sm text-gray-700 mt-1">
                  {chapter.name}
                </div>

                <div className="text-xs text-gray-500 mt-1">
                  {chapter.verseCount} verses
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
     </section>)}






