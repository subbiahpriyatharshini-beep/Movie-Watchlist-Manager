const API_KEY = "762a8711";

// Search movies from OMDb API
async function searchMovie() {
  const movie = document.getElementById("movieInput").value;
  const response = await fetch(`https://www.omdbapi.com/?s=${movie}&apikey=${API_KEY}`);
  const data = await response.json();

  let output = "";

  if (data.Search) {
    data.Search.forEach(item => {
      output += `
        <div class="movie-card">
          <img src="${item.Poster}" alt="poster">
          <div class="movie-info">
            <h2>${item.Title}</h2>
            <p>Year: ${item.Year}</p>
            <select class="tag">
              <option>Watch Later</option>
              <option>Favorite</option>
              <option>Completed</option>
            </select>
            <br>
            <button class="add-btn" onclick="saveMovie('${item.Title}')">
              Add to Watchlist
            </button>
          </div>
        </div>
      `;
    });
  } else {
    output = "<h3>No Movies Found</h3>";
  }

  document.getElementById("results").innerHTML = output;
}

// Save movie to localStorage
function saveMovie(title) {
  let watchlist = JSON.parse(localStorage.getItem("watchlist")) || [];

  if (watchlist.includes(title)) {
    alert("Movie already in watchlist!");
    return;
  }

  watchlist.push(title);
  localStorage.setItem("watchlist", JSON.stringify(watchlist));

  loadWatchlist();
}

// Load watchlist
function loadWatchlist() {
  let watchlist = JSON.parse(localStorage.getItem("watchlist")) || [];
  document.getElementById("count").textContent = watchlist.length;

  let output = "";
  watchlist.forEach((movie, index) => {
    output += `
      <li class="watchlist-item">
        <span>${movie}</span>
        <button onclick="removeMovie(${index})">Remove</button>
      </li>
    `;
  });

  document.getElementById("watchlist").innerHTML = output;
}

// Remove a single movie
function removeMovie(index) {
  let watchlist = JSON.parse(localStorage.getItem("watchlist")) || [];

  if (!confirm("Remove this movie?")) return;

  watchlist.splice(index, 1);
  localStorage.setItem("watchlist", JSON.stringify(watchlist));

  loadWatchlist();
}

// Clear entire watchlist
function clearWatchlist() {
  if (confirm("Are you sure you want to clear the watchlist?")) {
    localStorage.removeItem("watchlist");
    loadWatchlist();
  }
}

// Filter watchlist
function filterWatchlist() {
  let search = document.getElementById("searchWatchlist").value.toLowerCase();
  let items = document.querySelectorAll("#watchlist li");

  items.forEach(item => {
    item.style.display = item.textContent.toLowerCase().includes(search) ? "flex" : "none";
  });
}

// Initial load
loadWatchlist();

// Remove a movie by ID
app.delete("/movies/:id", async (req, res) => {
  try {
    await Movie.findByIdAndDelete(req.params.id);
    res.json({ message: "Movie removed successfully!" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
