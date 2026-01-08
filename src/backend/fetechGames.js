export async function fetchAllGames() {
  const response = await fetch("https://admin.edulatte.in/api/games");
  const result = await response.json();
  // console.log("fetchData", result.data);
  return result.data;
}
