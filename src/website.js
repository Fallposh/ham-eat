const searchForm = document.getElementById("searchForm");
const searchBar = document.getElementById("searchBar");
const searchMessage = document.getElementById("searchMessage");
const searchSuggestions = document.getElementById("searchSuggestions");

const pages = [
  {name: "About Me", url: "./pages/about.html"},
  { name: "Music", url: "./pages/music.html" },
  { name: "The Ham Logs", url: "./pages/hamLogs.html"},
  { name: "PRPG ost", url: "./pages/musicPages/PRPGost.html" },
  { name: "Archives", url: "./pages/archive.html" }, 
  { name: "Games", url: "./pages/games.html" },
  { name: "Scratch Clicker", url: "./pages/games/scratch_clicker.html" },
  { name: "OG Scratch Clicker", url: "./pages/games/OGscratch.html" },
  { name: "Project PRPG", url: "./pages/games/PRPG.html" },
  { name: "Spot the Slop", url: "./pages/games/SpotTheSlop.html" },
  { name: "Play Project PRPG", url: "./pages/games/playPRPG.html" }
];

searchBar.addEventListener("input", function () {
  const query = searchBar.value.trim().toLowerCase();
  searchSuggestions.replaceChildren();

  if (query === "") {
    return;
  }
  const matches = pages.filter(function (page) {
    return page.name.toLowerCase().includes(query);
  });
  matches.forEach(function (page) {
    const item = document.createElement("li");
    const link = document.createElement("a");

    link.textContent = page.name;
    link.href = page.url;
    item.appendChild(link);
    searchSuggestions.appendChild(item);
  });
});

searchForm.addEventListener("submit", function (event) {
  event.preventDefault();
  const query = searchBar.value.trim().toLowerCase();
  const match = pages.find(function (page) {
    const name = page.name.toLowerCase();
    return name.includes(query) || query.includes(name);
  });
  if (match) {
    window.location.href = match.url;
  } 
  else {
    searchMessage.textContent = "No matching page found.";
  }
});