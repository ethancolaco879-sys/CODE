const params = new URLSearchParams(location.search);

let airportCode = localStorage.getItem("airportCode");

const hotelContainer =
document.querySelector(".hotels-container");

import {hotels} from '../../largefiles/searcharrays.js';

let matchingHotels = hotels.filter(hotel => hotel.destinationCode === airportCode);

for(let hotel of matchingHotels) {
    let div = document.createElement("div");
    hotelContainer.appendChild(div)



    //image display code
    let image = document.createElement("img");
    image.src = hotel.image;
    let imageContainer = document.createElement("div");
    imageContainer.appendChild(image)
        div.classList.add("hotel")
    div.appendChild(imageContainer)

      //hotel name code
    let hotelName = document.createElement("p");
    let name = hotel.name;
    hotelName.textContent = name;

    //features code
    const showFeaturesBtn = document.createElement("p")
    showFeaturesBtn.innerHTML = `Features <i class="fa-solid fa-angle-down"></i>`
    const invisibleBox = document.createElement("div");
    invisibleBox.classList.add("features-hider")
    showFeaturesBtn.addEventListener("click", function() {
        invisibleBox.classList.toggle("open")
        const fontawesomearrow = 
  showFeaturesBtn.querySelector(".fa-angle-down"); 
  fontawesomearrow.classList.toggle("rotate")
 })
    const features = document.createElement("ul");
    let amenities = hotel.amenities;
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
    <i class="fa-regular fa-star"></i>
    <i class="fa-regular fa-star"></i>
    <i class="fa-regular fa-star"></i>
    <i class="fa-regular fa-star"></i>
    <i class="fa-regular fa-star"></i>

    `
    let starElements = starsContainer.querySelectorAll(".fa-star");
    starElements.forEach((star, index) => {
        const filled = index < stars;
        star.classList.toggle("fa-regular", !filled)
        star.classList.toggle("fa-solid", filled)
        star.style.color = index < stars ? "gold": "grey";
    })

    //Price
    const hotelPrice = hotel.pricePerNight;
    let pricePerNightElement = document.createElement("p");
    pricePerNightElement.innerHTML = `£${hotelPrice}`;

    div.append(hotelName, starsContainer, showFeaturesBtn, invisibleBox, pricePerNightElement)

}
