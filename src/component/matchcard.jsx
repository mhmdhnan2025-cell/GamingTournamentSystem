export default function MatchCard({ match }) {
  return (
    <div className="bg-white p-4 rounded-lg shadow flex justify-between items-center">
      <div>
        <p className="font-bold">Match #{match.id}</p>
        <p className="text-gray-500">
          {new Date(match.match_time).toLocaleString()}
        </p>
      </div>

      <span className="px-3 py-1 rounded-full text-sm bg-purple-100 text-purple-700">
        {match.status}
      </span>
    </div>
  );
}
