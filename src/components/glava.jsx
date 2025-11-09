import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const [countries, setCountries] = useState([]);

  const [currentPage, setCurrentPage] = useState(1);

  const countriesPerPage = 12;

  const navigate = useNavigate();

  useEffect(() => {
    fetch(
      "https://restcountries.com/v3.1/all?fields=name,flags,population,region,capital"
    )
      .then((res) => res.json())
      .then((data) => setCountries(data));
  }, []);

  const lastIndex = currentPage * countriesPerPage;
  const firstIndex = lastIndex - countriesPerPage;
  const currentCountries = countries.slice(firstIndex, lastIndex);

  const totalPages =
    parseInt(countries.length / countriesPerPage) +
    (countries.length % countriesPerPage > 0 ? 1 : 0);

  const nextPage = () => {
    if (currentPage < totalPages) setCurrentPage((prev) => prev + 1);
  };

  const prevPage = () => {
    if (currentPage > 1) setCurrentPage((prev) => prev - 1);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-10">
      <h1 className="text-3xl font-bold text-center text-gray-800 mb-10">
        Davlatlar ro'yxati
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {currentCountries.map((country) => (
          // Card
          <div
            key={country.name.common}
            onClick={() => navigate(`/country/${country.name.common}`)}
            className="p-5 bg-gradient-to-br from-white to-slate-100 dark:from-gray-800 dark:to-gray-900 border border-gray-200 dark:border-gray-700 rounded-2xl cursor-pointer shadow-md hover:shadow-2xl hover:-translate-y-2 transition-all duration-500"
          >
            <img
              src={country.flags.png}
              alt={country.name.common}
              className="w-full h-44 object-cover rounded-xl mb-4 shadow-sm hover:scale-105 transition-transform duration-500"
            />
            <h2 className="font-bold text-lg text-gray-900 dark:text-white mb-3">
              {country.name.common}
            </h2>
            <p className="text-gray-700 dark:text-gray-300">
              Region: {country.region}
            </p>
            <p className="text-gray-700 dark:text-gray-300">
              Poytaxt: {country.capital?.[0]}
            </p>
            <p className="text-gray-700 dark:text-gray-300">
              Aholi: {country.population.toLocaleString()}
            </p>
            <p className="text-gray-700 dark:text-gray-300">
              Official: {country.name.official}
            </p>
          </div>
        ))}
      </div>

      <div className="flex justify-center items-center gap-4 mt-10">
        <button
          onClick={prevPage}
          disabled={currentPage === 1}
          className="px-5 py-2 cursor-pointer bg-gray-100 text-gray-700 font-medium rounded-lg hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed transition"
        >
          \---Back
        </button>

        <span className="text-gray-700 font-semibold">
          {currentPage} / {totalPages}
        </span>

        <button
          onClick={nextPage}
          disabled={currentPage === totalPages}
          className="px-5 py-2 bg-gray-100 cursor-pointer text-gray-700 font-medium rounded-lg hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed transition"
        >
          Next---\
        </button>
      </div>
    </div>
  );
}
// AI bor!// AI bor!// AI bor!// AI bor!// AI bor!// AI bor!// AI bor!// AI bor!// AI bor!// AI bor!// AI bor!// AI bor!// AI bor!// AI bor!// AI bor!// AI bor!// AI bor!// AI bor!// AI bor!// AI bor!// AI bor!// AI bor!
