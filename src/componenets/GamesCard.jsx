import React from "react";
export default function GameCard({ game }) {
  console.log(game.attributes.rating, "gg");
  const { name, rating, summary, firstReleaseDate } = game.attributes;

  return (
    <div className="flex bg-[#0e1a2b] rounded-md overflow-hidden relative">
      <div className="w-32 bg-black hidden sm:block" />

      <div className="flex-1 p-6 pr-16">
        <h3 className="text-white text-lg mb-1">{name}</h3>

        <p className="text-sm mb-2">Release Date: {firstReleaseDate}</p>

        <p className="text-sm text-[#c1d1e8] line-clamp-3">{summary}</p>
      </div>

      <div className="absolute top-1/2 right-6 -translate-y-1/2">
        <div className="bg-[#5692e8] text-white w-9 h-9 flex items-center justify-center rounded-full text-sm font-semibold">
          {Math.round(rating)}
        </div>
      </div>
    </div>
  );
}
