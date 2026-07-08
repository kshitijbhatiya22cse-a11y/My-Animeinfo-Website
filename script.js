//console.log(`Hello js`);

//alert(`how are you`)
// const poster = document.getElementById("poster");
// const title = document.getElementById("title");
// const rating = document.getElementById("rating");

const animeContainer = document.getElementById("animeContainer");
console.log(animeContainer);


const searchButton = document.getElementById("searchbtn");

//searchButton.addEventListener("click", function () {
   //console.log("Button Clicked!");
//);


const searchInput = document.getElementById("Searchfield");

searchButton.addEventListener("click", function () {
   // console.log(searchInput.value);
    searchAnime();
});


searchInput.addEventListener("keypress", function (event) {
    if (event.key === "Enter") {
        searchAnime();
    }
   
});
// if (data.data.length === 0) {
//     animeContainer.innerHTML = "<h2 color=Black >No anime found.</h2>";
//     return;
// }


async function searchAnime() {
    
    const animeName = searchInput.value;
 

    //console.log(animeName);

    const response = await fetch(
        `https://api.jikan.moe/v4/anime?q=${animeName}`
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
animeContainer.appendChild(card);

    });

    // title.textContent = anime.title;

    // rating.textContent = `⭐ ${anime.score}`;

    // poster.src = anime.images.jpg.image_url;





    // console.log(data);

    // console.log(data.data[0].title);
    // console.log(data.data[0].score);
    // console.log(data.data[0].synopsis);
    // console.log(data.data[0].year);
    // console.log(data.data[0].images.jpg.small_image_url);


}

// console.log("poster:", poster);
// console.log("title:", title);
// console.log("rating:", rating);




