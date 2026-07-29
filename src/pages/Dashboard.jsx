import { useEffect, useState } from "react";
import api from "../api";

export default function Dashboard() {
  const [tournaments, setTournaments] = useState([]);

  useEffect(() => {
    api.get("/tournaments").then(res => setTournaments(res.data));
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-3xl font-bold mb-6">🏆 Tournament Dashboard</h1>

      <div className="grid md:grid-cols-3 gap-6">
        {tournaments.map(t => (
          <div
            key={t.id}
            className="bg-white p-6 rounded-xl shadow hover:scale-105 transition"
          >
            <h2 className="text-xl font-bold">{t.title}</h2>
            <p className="text-gray-600">{t.game_name}</p>

            <span className="inline-block mt-3 px-3 py-1 rounded-full text-sm bg-purple-100 text-purple-700">
              {t.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
