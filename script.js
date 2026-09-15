//console.log(`Hello js`);

//alert(`how are you`)
// const poster = document.getElementById("poster");
// const title = document.getElementById("title");
// const rating = document.getElementById("rating");

const animeContainer = document.getElementById("animeContainer");
console.log(animeContainer);

const suggestions = document.getElementById("suggestions");


const searchButton = document.getElementById("searchbtn");

const animeModal = document.getElementById("animeModal");
const modalContent = document.getElementById("modalContent");

const animeDetails = document.getElementById("animeDetails");

const closeModal = document.getElementById("closeModal");


const showFavorites = document.getElementById("showFavorites");
//searchButton.addEventListener("click", function () {
   //console.log("Button Clicked!");
//);
let favorites = localStorage.getItem("favorites");

if (favorites === null) {
    favorites = [];
} else {
    favorites = JSON.parse(favorites);
}

const searchInput = document.getElementById("Searchfield");

searchButton.addEventListener("click", function () {
   // console.log(searchInput.value);
    searchAnime();
});

searchInput.addEventListener("input", function () {
    

    if (searchInput.value.length < 4) {
        suggestions.innerHTML = "";
        return;}
         console.log(searchInput.value);
     searchSuggestions();
 });

searchInput.addEventListener("keypress", function (event) {
    if (event.key === "Enter") {
        searchAnime();
    }
   
});

showFavorites.addEventListener("click", function () {
    displayFavorites();
});

const alreadyFavorite = favorites.some(function(item) {
    return item.mal_id === anime.mal_id;
});

if (alreadyFavorite) {
    favoriteBtn.textContent = "❌ Remove from Favorites";
}

// if (data.data.length === 0) {
//     animeContainer.innerHTML = "<h2 color=Black >No anime found.</h2>";
//     return;
// }
closeModal.addEventListener("click", function () {
    animeModal.style.display = "none";
});

async function searchAnime() {
    
    const animeName = searchInput.value;
 

    //console.log(animeName);

    const response = await fetch(
      //  `https://api.jikan.moe/v4/anime?q=${anime.title}`
        `https://api.jikan.moe/v4/anime?q=naruto`
    );
   
    const data = await response.json();
  


    animeContainer.innerHTML = "";
   
   
    // const anime = data.data[0];
    data.data.forEach(function(anime) {
        const card = document.createElement("div");
        card.className = "animeCard";

        card.innerHTML = `
        <img src="${anime.images.jpg.image_url}" alt="${anime.title}">
        <h2>${anime.title}</h2>
        <p>⭐ ${anime.score ?? "N/A"}</p>
        `;

        card.addEventListener("click", function () {
            
            showAnimeDetails(anime.mal_id);
            //alert(anime.title);
           // console.log(anime)
//console.log(anime.mal_id);
        });
animeContainer.appendChild(card);

    });
}




    async function searchSuggestions() {
        const animeName = searchInput.value.trim();

        const details = await fetch(
            `https://api.jikan.moe/v4/anime?q=${encodeURIComponent(animeName)}`
        );
        
        const data = await response.json();

        suggestions.innerHTML = "";

        data.data.slice(0, 5).forEach(function(anime) {
            const sugg = document.createElement("div");
            sugg.className = "suggestion";
sugg.innerHTML = `<h2>${anime.title}</h2>`;
           suggestions.appendChild(sugg);

           sugg.addEventListener("click", function () {
            
            searchInput.value = anime.title;

        suggestions.innerHTML = "";

        searchAnime()

        });


    });
}
    
    // title.textContent = anime.title;

    // rating.textContent = `⭐ ${anime.score}`;

    // poster.src = anime.images.jpg.image_url;





    // console.log(data);

    // console.log(data.data[0].title);
    // console.log(data.data[0].score);
    // console.log(data.data[0].synopsis);
    // console.log(data.data[0].year);
    // console.log(data.data[0].images.jpg.small_image_url);




// console.log("poster:", poster);
// console.log("title:", title);
// console.log("rating:", rating);




async function showAnimeDetails(id) {
    
   
 

    //console.log(animeName);

    const response = await fetch(
        `https://api.jikan.moe/v4/anime/${id}`
    
    );
   
    const data = await response.json();
    console.log(data);
  
    const anime = data.data;

     
    animeDetails.innerHTML = `
    <img src="${anime.images.jpg.image_url}" alt="${anime.title}">

<h2>${anime.title}</h2>

<p>⭐ ${anime.score ?? "N/A"}</p>

<p>Episodes: ${anime.episodes ?? "N/A"}</p>

<p>Year: ${anime.year ?? "N/A"}</p>

<p>${anime.synopsis ?? "No synopsis available."}</p>
<button id="favoriteBtn">
    ❤️ Add to Favorites
</button>
`;

const favoriteBtn = document.getElementById("favoriteBtn");
favoriteBtn.addEventListener("click", function () {

    const alreadyFavorite = favorites.some(function(item) {
        return item.mal_id === anime.mal_id;
    });

    if (alreadyFavorite) {

        favorites = favorites.filter(function(item) {
            return item.mal_id !== anime.mal_id;
        });

        favoriteBtn.textContent = "❤️ Add to Favorites";

    } else {

        favorites.push(anime);

        favoriteBtn.textContent = "❌ Remove from Favorites";
    }

    localStorage.setItem("favorites", JSON.stringify(favorites));
});
animeModal.style.display = "block";

    animeContainer.innerHTML = "";

    // const anime = data.data[0];
    
            //alert(anime.title);

}
function displayFavorites() {
    animeContainer.innerHTML = "";

    favorites.forEach(function(anime) {
        const card = document.createElement("div");
        card.className = "animeCard";

        card.innerHTML = `
            <img src="${anime.images.jpg.image_url}" alt="${anime.title}">
            <h2>${anime.title}</h2>
            <p>⭐ ${anime.score ?? "N/A"}</p>
        `;

        card.addEventListener("click", function () {
            showAnimeDetails(anime.mal_id);
        });

        animeContainer.appendChild(card);
    });
}