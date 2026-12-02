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
    div.appendChild(hotelName)

    //features code
    const features = document.createElement("ul");
    let amenities = hotel.amenities;
    amenities.forEach((feature) => {
        let li = document.createElement("li");
        li.textContent = feature;
        features.appendChild(li);
    })
    div.appendChild(features)
}
