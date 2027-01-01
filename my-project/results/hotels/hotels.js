//Remove the comment tags when needed

/*const params = new URLSearchParams(location.search);*/

let airportCode = localStorage.getItem("airportCode");

const hotelContainer = document.querySelector(".hotels-container");

import { hotels } from "../../largefiles/searcharrays.js";

const minPriceFilter = document.querySelector(".min-price");

const maxPriceFilter = document.querySelector(".max-price");

const priceRange = document.querySelector(".price-range");

const priceRangeTrack = document.querySelector(".price-range-filter-container");

const starsContainer = document.querySelector(".stars-filter");

const filterStars = starsContainer.querySelectorAll(".filter-star");

let selectedStar = null;

let matchingHotels = hotels.filter(
  (hotel) => hotel.destinationCode === airportCode,
);

const allAmenities = matchingHotels.flatMap((allHotels) => allHotels.amenities);

const uniqueAmenities = [...new Set(allAmenities)];
function createLabel(amenity) {
  const label = document.createElement("label");
  label.htmlFor = amenity;
  label.textContent = amenity;
  return label;
}

for (let amenity of uniqueAmenities) {
  const container = document.querySelector(".features-filter__checkboxes");

  const checkboxContainer = document.createElement("div");

  const label = createLabel(amenity);
  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.id = amenity;
  checkboxContainer.append(label, checkbox);
  container.append(checkboxContainer);
  checkbox.value = amenity;
  checkbox.addEventListener("change", showMatchingHotels);
}



//amenities functions

filterStars.forEach((outerStar, outerIndex) => {
  //click styles
  outerStar.addEventListener("click", function () {
    /*Means already selected*/ if (selectedStar === outerIndex) {
      selectedStar = null;
      greyStars();
    } else {
      selectedStar = outerIndex;
      filterStars.forEach((innerStar, innerIndex) => {
        if (selectedStar !== null) {
          innerStar.style.color = innerIndex <= outerIndex ? "gold" : "grey";
        }
      });
    }

    showMatchingHotels();
  });
  //hover styles
  outerStar.addEventListener("mouseover", function () {
    if (selectedStar === null) {
      filterStars.forEach((innerStar, innerIndex) => {
        innerStar.style.color = innerIndex <= outerIndex ? "#FFF2B2" : "grey";
      });
    }
  });

  // mouseout logic

  outerStar.addEventListener("mouseout", function () {
    if (selectedStar === null) {
      greyStars();
    }
  });
});

function greyStars() {
  filterStars.forEach((innerStar) => {
    innerStar.style.color = "grey";
  });
}

priceUpdate();

minPriceFilter.addEventListener("input", function () {
  if (Number(minPriceFilter.value) >= Number(maxPriceFilter.value)) {
    minPriceFilter.value = maxPriceFilter.value - 1;
  }
  priceUpdate();
  showMatchingHotels();
});

maxPriceFilter.addEventListener("input", function () {
  if (Number(maxPriceFilter.value) <= Number(minPriceFilter.value)) {
    maxPriceFilter.valueAsNumber = minPriceFilter.valueAsNumber + 1;
  }
  priceUpdate();
  showMatchingHotels();
});

function priceUpdate() {
  const maxBlue = (maxPriceFilter.value / maxPriceFilter.max) * 100;
  const minBlue = (minPriceFilter.value / minPriceFilter.max) * 100;
  priceRange.textContent = `£${minPriceFilter.value}-£${maxPriceFilter.value}`;
  priceRangeTrack.style.background = `linear-gradient(to right, #cbd5e1 ${minBlue}%, #0284c7 ${minBlue}% ${maxBlue}%, #cbd5e1 ${maxBlue}%)`;
}

showMatchingHotels();

function showMatchingHotels() {
  const checkedAmenities = [
  ...document.querySelectorAll(".features-filter__checkboxes input:checked"),
].map((box) => box.value);

  hotelContainer.innerHTML = "";

  for (let hotel of matchingHotels) {
    let div = document.createElement("div");
    hotelContainer.appendChild(div);

    //image display code
    let image = document.createElement("img");
    image.src = hotel.image;
    let imageContainer = document.createElement("div");
    imageContainer.appendChild(image);
    image.classList.add("hotel-image");
    imageContainer.classList.add("hotel-image-container");
    div.classList.add("hotel");
    div.appendChild(imageContainer);

    //hotel name code
    let hotelName = document.createElement("p");
    let name = hotel.name;
    hotelName.textContent = name;
    hotelName.classList.add("hotel-name");

    //features code
    const showFeaturesBtn = document.createElement("p");
    showFeaturesBtn.innerHTML = `Features <i class="fa-solid fa-angle-down"></i>`;
    const invisibleBox = document.createElement("div");
    invisibleBox.classList.add("features-hider");
    showFeaturesBtn.classList.add("show-features-btn");

    showFeaturesBtn.addEventListener("click", function () {
      invisibleBox.classList.toggle("open");
      const fontawesomearrow = showFeaturesBtn.querySelector(".fa-angle-down");
      fontawesomearrow.classList.toggle("rotate");
    });
    const features = document.createElement("ul");
    let amenities = hotel.amenities;
    features.classList.add("hotel-features");
    amenities.forEach((feature) => {
      let li = document.createElement("li");
      li.textContent = feature;
      features.appendChild(li);
      li.classList.add("hotel-features");
    });
    invisibleBox.appendChild(features);

    //Stars code

    let stars = hotel.stars;
    let starsContainer = document.createElement("div");
    starsContainer.innerHTML = `
    <i class="fa-regular fa-star star-rating"></i>
    <i class="fa-regular fa-star  star-rating"></i>
    <i class="fa-regular fa-star star-rating"></i>
    <i class="fa-regular fa-star star-rating"></i>
    <i class="fa-regular fa-star star-rating"></i>

    `;
    let starElements = starsContainer.querySelectorAll(".fa-star");
    starElements.forEach((star, index) => {
      const filled = index < stars;
      star.classList.toggle("fa-regular", !filled);
      star.classList.toggle("fa-solid", filled);
      star.style.color = index < stars ? "gold" : "grey";
    });

    //board basis (meals)

    const board = hotel.boardBasis;
    const boardElement = document.createElement("p");
    boardElement.classList.add("board-basis");
    boardElement.textContent = board;

    //Price
    const hotelPrice = hotel.pricePerNight;
    let pricePerNightElement = document.createElement("p");
    pricePerNightElement.innerHTML = `£${hotelPrice}`;
    pricePerNightElement.classList.add("hotel-price");

    //Button
    const selectHotelBtn = document.createElement("button");
    selectHotelBtn.classList.add("select-hotel-btn");
    selectHotelBtn.textContent = "Select Hotel";

    div.append(
      hotelName,
      starsContainer,
      showFeaturesBtn,
      invisibleBox,
      boardElement,
      selectHotelBtn,
      pricePerNightElement,
    );

    div.style.display =
      hotelPrice > maxPriceFilter.valueAsNumber ||
      hotelPrice < minPriceFilter.valueAsNumber ||
      (selectedStar + 1 !== stars && selectedStar !== null) ||
      !checkedAmenities.every((amenity) => hotel.amenities.includes(amenity))
        ? "none"
        : "flex";
  }
}
