/**
 * Data Catalog Project Starter Code - SEA Stage 2
 *
 * This file is where you should be doing most of your work. You should
 * also make changes to the HTML and CSS files, but we want you to prioritize
 * demonstrating your understanding of data structures, and you'll do that
 * with the JavaScript code you write in this file.
 *
 * The comments in this file are only to help you learn how the starter code
 * works. The instructions for the project are in the README. That said, here
 * are the three things you should do first to learn about the starter code:
 * - 1 - Change something small in index.html or style.css, then reload your
 *    browser and make sure you can see that change.
 * - 2 - On your browser, right click anywhere on the page and select
 *    "Inspect" to open the browser developer tools. Then, go to the "console"
 *    tab in the new window that opened up. This console is where you will see
 *    JavaScript errors and logs, which is extremely helpful for debugging.
 *    (These instructions assume you're using Chrome, opening developer tools
 *    may be different on other browsers. We suggest using Chrome.)
 * - 3 - Add another string to the titles array a few lines down. Reload your
 *    browser and observe what happens. You should see a fourth "card" appear
 *    with the string you added to the array, but a broken image.
 *
 */

/*
Each photo has 6 member variables
A title of the photo
The project that the photo is a part of
The location it was shot in
The file path to access the photo
The number of likes it has (arbitarily hard coded)
Whether or not the user has liked it
*/
class Photo{
  constructor(title, projectName, location, filePath, likes, liked){
    this.title = title;
    this.projectName = projectName;
    this.location = location;
    this.filePath = filePath;
    this.likes = likes;
    this.liked = false;
  }
}

//Array holds all photo objects
const photos = [
  new Photo("Spiderman!!!!", "Tao and Friends", "Los Angeles", "images/chris_spiderman.jpg", 79),
  new Photo("Matrix", "Tao and Friends", "San Francisco", "images/sabrina.jpg", 94),
  new Photo("Sunny", "Tao and Friends", "Los Angeles", "images/sunny.jpg", 87),
  new Photo("Le Tower", "Europe", "Paris", "images/effiel_tower.jpg", 73),
  new Photo("Sunrise Silhouette", "Europe", "Paris", "images/silhouette.jpg", 86),
  new Photo("Arch", "Europe", "Paris", "images/arch.jpg", 85),
  new Photo("LA", "Faceless", "Los Angeles", "images/la-hat.jpg", 45),
  new Photo("Dad?", "Faceless", "Los Angeles", "images/dad.jpg", 78),
  new Photo("No Hat", "Faceless", "Los Angeles", "images/towel-only.jpg", 56)
];

//setting variables up for later use
let descending = true;
let currentProject = "All";

//Holds all liked photos
const likedPhotos = [];

//Maps out each photo to the project it belongs
//Key = project, value = photos from project
const photosOfProjectMap = new Map();

// This function adds cards the page to display the data in the array
function showCards(projectName) {
  const cardContainer = document.getElementById("card-container");
  cardContainer.innerHTML = "";
  const templateCard = document.querySelector(".card");

  let photosToDisplay;

  //Either showcase all photos straight from the array, or the array of photos from a given project
  if(projectName == "All"){
    photosToDisplay = photos;
  }
  else{
    photosToDisplay = photosOfProjectMap.get(projectName);
  }

  for (const photo of photosToDisplay) {
    const nextCard = templateCard.cloneNode(true);
    editCardContent(nextCard, photo);
    cardContainer.appendChild(nextCard);
  }
}

function editCardContent(card, photo) {
  card.style.display = "block";

  const cardHeader = card.querySelector("h2");
  cardHeader.textContent = photo.title;

  const cardImage = card.querySelector("img");
  cardImage.src = photo.filePath;
  cardImage.alt = photo.title;

  //Add text to each card which shows where the photo was taken and how many likes it has
  card.querySelector(".location").textContent = "Shot in: " + photo.location;
  const likesElement = card.querySelector(".likes");
  likesElement.textContent = "Likes: " + photo.likes;
  
  //Include a like button which could be toggled on and off that changes the value of likes
  const likeButton = card.querySelector(".like-button");
  likeButton.classList.toggle("liked", photo.liked);
  likeButton.addEventListener("click", () => {
    if(photo.liked){
      photo.likes--;
      photo.liked = false;
      let index = likedPhotos.indexOf(photo);
      likedPhotos.splice(index, 1);
      alert(photo.title + " is now unliked... :(");
      updateLikedPhotoBox();
    }
    else{
      photo.likes += 1;
      photo.liked = true;
      likedPhotos.push(photo);
      alert(photo.title + " is now liked!");
      updateLikedPhotoBox();
    }
    likesElement.textContent = "Likes: " + photo.likes;
    likeButton.classList.toggle("liked", photo.liked);
  });

  // You can use console.log to help you debug!
  // View the output by right clicking on your website,
  // select "Inspect", then click on the "Console" tab
  console.log("new card:", photo.title, "- html: ", card);
}

// This calls the addCards() function when the page is first loaded
document.addEventListener("DOMContentLoaded", function () { buildProjectMap(); changeDisplayedProject("All");});

//Changes which project is displayed
function changeDisplayedProject(projectName){
  currentProject = projectName;
  showCards(currentProject);

  //Make the button all of the project names and make the button darker when it is pressed
  const buttons = document.querySelectorAll("button");
  buttons.forEach(button => button.classList.remove("active"));
  const activeButton = document.querySelector(
    `button[onclick="changeDisplayedProject('${projectName}')"]`
  );
  if (activeButton) {
    activeButton.classList.add("active");
  }
}

//Sort the photo by likes, switching between decreasing like order and increasing like order
function sortPhotosByLikes() {
  //sort
  photos.sort((a, b) => descending ? b.likes - a.likes : a.likes - b.likes);
  if(descending){
    alert("Now showing in decreasing likes order.");
  }
  else{
    alert("Now showing in increasing likes order.");
  }

  //flip direction
  descending = !descending;
  showCards(currentProject);
}

//updates liked photos box when a photo is liked or unliked.
function updateLikedPhotoBox(){
  let likedPhotoBox = document.querySelector(".liked-box");
  likedPhotoBox.innerHTML = "<h3 class='liked-box-title'>Liked Photos</h3>";
  for (let i = 0; i < likedPhotos.length; i++) {
    let currentLikedPhoto = likedPhotos[i];
    let photoNameDiv = document.createElement("div");
    photoNameDiv.textContent = currentLikedPhoto.title;
    photoNameDiv.style.padding = "8px";
    photoNameDiv.style.fontSize = "20px";
    photoNameDiv.style.color = "#333";
    photoNameDiv.style.borderBottom = "1px solid #ccc";
    photoNameDiv.style.fontFamily = "Verdana";
    likedPhotoBox.appendChild(photoNameDiv);
  }
}

//build a map that puts all photos to their corresponding project
//Key = project, value = photos from project
function buildProjectMap(){
  photosOfProjectMap.clear();
  for(const photo of photos){
    if(!photosOfProjectMap.has(photo.projectName)){
      photosOfProjectMap.set(photo.projectName, []);
    }
    photosOfProjectMap.get(photo.projectName).push(photo);
  }
}