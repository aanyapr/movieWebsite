.// console.log(document.getElementById("title"))
// console.log(document.querySelector("#title"))
// console.log(document.querySelectorAll(".container"))
const apiKey = "80257b30";
const movieName = document.getElementById("movieName");
const btn = document.getElementById("btn");
const container=document.querySelector()
async function getData(movieName) {
  const response = await fetch(
    `https://www.omdbapi.com/?s=${movieName}&apikey=${apiKey}`
  );
  const data = await response.json(); //coverts json format to javscript object
  const movie=movie.Search;
  console.log(movies);
  for(let i=0;i<movies.length ;i++){
  const card = document.createElement("div");
  const title = document.createElement("h1");
  title.textContent=movie[i].Title;
  card.appendChild(title);
  const year=document.createElement("p");
  year.textContent=movies[i].Year;
  card.appendChild(year);
  const poster=document.createElement("img");
  poster.src=movies[i].Poster;
  card.appendChild(poster);
const genre=document.createElement("p")
genre.textContent=movies[i].Type;
card.appendChild(genre);
container.appendChild(card);
  }
}
btn.addEventListener("click", () => {
  const movieName = document.getElementById("movieName").value;
  getData(movieName);
});
const movieData={
  Search[title,]
}
