const API_KEY = "445a248e";

const container = document.getElementById("moviesContainer");
const message = document.getElementById("message");
const modal = document.getElementById("modal");
const modalBody = document.getElementById("modalBody");
const closeBtn = document.getElementById("closeBtn");

const form = document.getElementById("searchForm");

form.addEventListener("submit", (e) => {
    e.preventDefault();
    const input = document.getElementById("searchInput").value;
    fetchMovies(input);
});

fetchMovies("Avengers");

// FETCH MOVIES
async function fetchMovies(search) {
    container.innerHTML = "";
    message.textContent = "Loading...";

    try {
        const res = await fetch(
            `https://www.omdbapi.com/?s=${search}&apikey=${API_KEY}`
        );

        const data = await res.json();

        if (data.Response === "False") {
            message.textContent = data.Error;
            return;
        }

        message.textContent = "";
        displayMovies(data.Search);

    } catch (error) {
        message.textContent = "Something went wrong!";
    }
}

// DISPLAY MOVIES
function displayMovies(movies) {
    movies.forEach(movie => {

        const poster = movie.Poster !== "N/A"
            ? movie.Poster
            : "https://via.placeholder.com/300x450?text=No+Image";

        const div = document.createElement("div");
        div.classList.add("movie");

        div.innerHTML = `
                <img src="${poster}">
                    <h3>${movie.Title}</h3>
                    <p>${movie.Year}</p>
        `;

        div.addEventListener("click", () => {
            fetchMovieDetails(movie.imdbID);
        });

        container.appendChild(div);
    });
}

// MOVIE DETAILS (MODAL)
async function fetchMovieDetails(id) {
    modal.classList.remove("hidden");
    modalBody.innerHTML = "Loading...";

    try {
        const res = await fetch(
            `https://www.omdbapi.com/?i=${id}&apikey=${API_KEY}`
        );

        const data = await res.json();

        modalBody.innerHTML = `
    <img src="${data.Poster}" style="width:100%; border-radius: 10px;">
    <h2>${data.Title || "No title"}</h2>
    <p><strong>Year:</strong> ${data.Year || "N/A"}</p>
    <p><strong>Genre:</strong> ${data.Genre || "N/A"}</p>
    <p><strong>Plot:</strong> ${data.Plot || "No plot available"}</p>
  `;
    } catch (error) {
        modalBody.innerHTML = "Failed to load details.";
    }
}

// CLOSE MODAL
closeBtn.addEventListener("click", () => {
    modal.classList.add("hidden");
});

window.addEventListener("click", (e) => {
    if (e.target === modal) {
        modal.classList.add("hidden");
    }
});