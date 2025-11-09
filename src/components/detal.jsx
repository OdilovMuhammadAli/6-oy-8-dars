import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

export default function Detail() {
  const { name } = useParams();
  const [country, setCountry] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetch(`https://restcountries.com/v3.1/name/${name}`)
      .then((res) => res.json())
      .then((data) => setCountry(data[0]));
  }, [name]);

  if (!country)
    return (
      <h2 className="text-center text-3xl font-semibold text-gray-700 mt-64 animate-pulse">
        Yuklanyapti . . .
      </h2>
    );

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-300 dark:from-gray-900 dark:to-gray-800 flex justify-center items-center p-10 relative">
      <button
        onClick={() => navigate("/")}
        className="absolute top-10 left-10 px-5 py-2.5 bg-gradient-to-r from-gray-200 to-gray-300 dark:from-gray-700 dark:to-gray-800 text-gray-800 dark:text-gray-100 rounded-xl font-medium shadow hover:from-gray-300 hover:to-gray-400 dark:hover:from-gray-600 dark:hover:to-gray-700 transition-all duration-300"
      >
        ← Comeback
      </button>

      <div className="bg-white/70 dark:bg-gray-900/70 backdrop-blur-md shadow-2xl rounded-3xl p-10 max-w-lg w-full text-center border border-gray-200 dark:border-gray-700">
        <img
          src={country.flags.png}
          alt={country.name.common}
          className="w-80 h-52 object-cover rounded-2xl mx-auto mb-6 border border-gray-300 dark:border-gray-600 shadow-md"
        />

        <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white mb-4 tracking-wide">
          {country.name.common}
        </h1>

        <div className="space-y-3 text-gray-700 dark:text-gray-300 text-lg">
          <p>
            <span className="font-semibold text-gray-900 dark:text-white">
              Rasmiy nomi:{" "}
            </span>
            {country.name.official}
          </p>
          <p>
            <span className="font-semibold text-gray-900 dark:text-white">
              Poytaxti:{" "}
            </span>
            {country.capital?.[0] || "—"}
          </p>
          <p>
            <span className="font-semibold text-gray-900 dark:text-white">
              Regioni:{" "}
            </span>
            {country.region}
          </p>
          <p>
            <span className="font-semibold text-gray-900 dark:text-white">
              Aholisi:{" "}
            </span>
            {country.population.toLocaleString()}
          </p>
        </div>
      </div>
    </div>
  );
}
// AI bor!// AI bor!// AI bor!// AI bor!// AI bor!// AI bor!// AI bor!// AI bor!// AI bor!// AI bor!// AI bor!// AI bor!// AI bor!// AI bor!
