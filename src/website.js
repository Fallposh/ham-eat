const searchForm = document.getElementById("searchForm");
const searchBar = document.getElementById("searchBar");
const searchMessage = document.getElementById("searchMessage");
const searchSuggestions = document.getElementById("searchSuggestions");

const pages = [
  {name: "About Me", url: "./pages/about.html"},
  { name: "What I'm working on", url: "./pages/currently.html" },
  { name: "Games", url: "./pages/games.html" },
  { name: "Scratch Clicker", url: "./pages/games/scratch_clicker.html"}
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

  const query = searchBar.value.toLowerCase();

  if (query.includes("about")) {
    window.location.href = "./pages/about.html";
  } 
  else if (query.includes("working")) {
    window.location.href = "./pages/currently.html";
  } 
  else if (query.includes("game")) {
    window.location.href = "./pages/games.html";
  } 
  else if (query.includes("Scratch Clicker")) {
    window.location.href = "./pages/games/scratch_clicker.html";
  }
  else {
    searchMessage.textContent = "No matching page found.";
  }
});