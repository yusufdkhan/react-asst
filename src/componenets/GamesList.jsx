import GameCard from "./GamesCard";
import React from "react";
export default function GamesList({ games }) {
  return (
    <div className="flex flex-col gap-6">
      {games.map((game) => (
        <GameCard key={game.id} game={game} />
      ))}
    </div>
  );
}
