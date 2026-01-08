import { useEffect, useState } from "react";
import { fetchAllGames } from "../backend/FetechGames";
import FiltersPanel from "../componenets/FilterPanel";
import GamesList from "../componenets/GamesList";
import Loader from "../componenets/Loader";
import React from "react";
export default function GamesPage() {
  const [allgame, setAllgame] = useState([]);
  const [visible, setVisible] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const [searchText, setSearchText] = useState("");
  const [minimumScore, setMinimumScore] = useState("");
  const [sortBy, setSortBy] = useState("date");

  useEffect(() => {
    async function loadGames() {
      setIsLoading(true);
      const ApiGame = await fetchAllGames();
      setAllgame(ApiGame);
      setVisible(ApiGame);
      setIsLoading(false);
    }
    loadGames();
  }, []);

  useEffect(() => {
    let updatedGames = [...allgame];

    if (searchText) {
      updatedGames = updatedGames.filter((game) =>
        game.attributes.name.toLowerCase().includes(searchText.toLowerCase())
      );
    }

    if (minimumScore) {
      updatedGames = updatedGames.filter(
        (game) => Number(game.attributes.rating) >= Number(minimumScore)
      );
    }

    if (sortBy === "name") {
      updatedGames.sort((a, b) =>
        a.attributes.name.localeCompare(b.attributes.name)
      );
    }

    if (sortBy === "score") {
      updatedGames.sort((a, b) => b.attributes.rating - a.attributes.rating);
    }

    setVisible(updatedGames);
  }, [searchText, minimumScore, sortBy, allgame]);

  function resetFilters() {
    setSearchText("");
    setMinimumScore("");
    setSortBy("date");
    setVisible(allgame);
  }

  return (
    <main className="max-w-7xl mx-auto px-6 pb-10">
      <div className="grid grid-cols-1 lg:grid-cols-[300px_1fr] gap-8">
        <aside className="bg-[#0e1a2b] p-6 rounded-md h-fit">
          <FiltersPanel
            searchText={searchText}
            minimumScore={minimumScore}
            sortBy={sortBy}
            onSearchChange={setSearchText}
            onScoreChange={setMinimumScore}
            onSortChange={setSortBy}
            onClearFilters={resetFilters}
          />
        </aside>

        <section>
          {isLoading ? <Loader /> : <GamesList games={visible} />}
        </section>
      </div>
    </main>
  );
}
