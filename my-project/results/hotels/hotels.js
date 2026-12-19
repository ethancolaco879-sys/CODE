const params = new URLSearchParams(location.search);

let airportCode = localStorage.getItem("airportCode");

const hotelContainer =
document.querySelector(".hotels-container");

import {hotels} from '../../largefiles/searcharrays.js';

const minPriceFilter =
document.querySelector(".min-price");

const maxPriceFilter =
document.querySelector(".max-price");

const priceRange =
document.querySelector(".price-range");




minPriceFilter.addEventListener("input", function() {
    if(Number(minPriceFilter.value) >= Number(maxPriceFilter.value)) {
        minPriceFilter.value = maxPriceFilter.value - 1
    }
    priceUpdate()
    showMatchingHotels()

})

maxPriceFilter.addEventListener("input", function() {
    if(Number(maxPriceFilter.value) <= Number(minPriceFilter.value)) {
        maxPriceFilter.valueAsNumber = minPriceFilter.valueAsNumber + 1
    }
    priceUpdate()
    showMatchingHotels()
})    

function priceUpdate() {
    priceRange.textContent = `£${minPriceFilter.value}-£${maxPriceFilter.value}`
}

let matchingHotels = hotels.filter(hotel => hotel.destinationCode === airportCode);
    showMatchingHotels()

function showMatchingHotels() {
    hotelContainer.innerHTML = "";

for(let hotel of matchingHotels) {
    let div = document.createElement("div");
    hotelContainer.appendChild(div)



    //image display code
    let image = document.createElement("img");
    image.src = hotel.image;
    let imageContainer = document.createElement("div");
    imageContainer.appendChild(image)
    image.classList.add("hotel-image")
    imageContainer.classList.add("hotel-image-container");
        div.classList.add("hotel")
    div.appendChild(imageContainer)

      //hotel name code
    let hotelName = document.createElement("p");
    let name = hotel.name;
    hotelName.textContent = name;
    hotelName.classList.add("hotel-name")

    //features code
    const showFeaturesBtn = document.createElement("p")
    showFeaturesBtn.innerHTML = `Features <i class="fa-solid fa-angle-down"></i>`
    const invisibleBox = document.createElement("div");
    invisibleBox.classList.add("features-hider")
    showFeaturesBtn.classList.add("show-features-btn")

    showFeaturesBtn.addEventListener("click", function() {
        invisibleBox.classList.toggle("open")
        const fontawesomearrow = 
  showFeaturesBtn.querySelector(".fa-angle-down"); 
  fontawesomearrow.classList.toggle("rotate")
 })
    const features = document.createElement("ul");
    let amenities = hotel.amenities;
    features.classList.add("hotel-features")
    amenities.forEach((feature) => {
        let li = document.createElement("li");
        li.textContent = feature;
        features.appendChild(li);
            li.classList.add("hotel-features")
                
    })
    invisibleBox.appendChild(features)

    //Stars code

    let stars = hotel.stars;
    let starsContainer = document.createElement("div");
    starsContainer.innerHTML = `
    <i class="fa-regular fa-star star-rating"></i>
    <i class="fa-regular fa-star  star-rating"></i>
    <i class="fa-regular fa-star star-rating"></i>
    <i class="fa-regular fa-star star-rating"></i>
    <i class="fa-regular fa-star star-rating"></i>

    `
    let starElements = starsContainer.querySelectorAll(".fa-star");
    starElements.forEach((star, index) => {
        const filled = index < stars;
        star.classList.toggle("fa-regular", !filled)
        star.classList.toggle("fa-solid", filled)
        star.style.color = index < stars ? "gold": "grey";
    })

    //board basis (meals)

    const board = hotel.boardBasis;
    const boardElement = document.createElement("p");
    boardElement.classList.add("board-basis");
    boardElement.textContent = board;


    //Price
    const hotelPrice = hotel.pricePerNight;
    let pricePerNightElement = document.createElement("p");
    pricePerNightElement.innerHTML = `£${hotelPrice}`;
    pricePerNightElement.classList.add("hotel-price")

    //Button
    const selectHotelBtn = document.createElement("button");
    selectHotelBtn.classList.add("select-hotel-btn");
    selectHotelBtn.textContent = "Select Hotel"

    div.append(hotelName, starsContainer, showFeaturesBtn, invisibleBox, boardElement, selectHotelBtn, pricePerNightElement)
    div.style.display = hotelPrice > maxPriceFilter.valueAsNumber || hotelPrice < minPriceFilter.valueAsNumber ? "none": "flex";

}
}