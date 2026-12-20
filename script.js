// Sasto Khaja Koteshwor
// Reads data.json with fetch(), then builds the cards, search, filter, sort,
// summary, saved places and the "add a place" form.

// ---------- elements from the page ----------
const cardList = document.querySelector("#card-list");
const searchBox = document.querySelector("#search");
const typeFilter = document.querySelector("#type-filter");
const sortBy = document.querySelector("#sort-by");
const onlySaved = document.querySelector("#only-saved");
const message = document.querySelector("#message");
const summaryCount = document.querySelector("#summary-count");
const summaryAvg = document.querySelector("#summary-avg");
const summaryCheap = document.querySelector("#summary-cheap");

const form = document.querySelector("#place-form");
const formOk = document.querySelector("#form-ok");

// ---------- data we keep in memory ----------
let allPlaces = [];     // data.json + places the visitor added
let favourites = [];    // ids of saved places
let myPlaces = [];      // places added with the form

const CHEAP_LIMIT = 200; // rupees, used in the summary

// ---------- localStorage helpers ----------
const loadFromStorage = (key) => {
  try {
    return JSON.parse(localStorage.getItem(key) ?? "[]");
  } catch (error) {
    // if the saved text is broken, just start fresh
    return [];
  }
};

const saveToStorage = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.log("Could not save " + key, error);
  }
};

// ---------- loading data.json ----------
async function loadData() {
  try {
    const response = await fetch("data.json");
    if (!response.ok) {
      throw new Error("Server answered " + response.status);
    }
    const fileData = await response.json();

    myPlaces = loadFromStorage("myPlaces");
    favourites = loadFromStorage("favourites");
    allPlaces = [...fileData, ...myPlaces];

    fillTypeFilter();
    showPlaces();
  } catch (error) {
    console.log(error);
    message.textContent =
      "Sorry, the list of places could not be loaded. If you opened index.html by double click, use Live Server or the GitHub Pages link instead.";
  }
}

// put every type of place into the dropdown (only once each)
function fillTypeFilter() {
  const types = allPlaces
    .map((place) => place.type)
    .filter((type, index, list) => list.indexOf(type) === index);

  types.forEach((type) => {
    const alreadyThere = Array.from(typeFilter.options).some((opt) => opt.value === type);
    if (!alreadyThere) {
      const option = document.createElement("option");
      option.value = type;
      option.textContent = type;
      typeFilter.appendChild(option);
    }
  });
}

// ---------- search + filter + sort ----------
function getVisiblePlaces() {
  const text = searchBox.value.trim().toLowerCase();
  const chosenType = typeFilter.value;

  let list = allPlaces.filter((place) => {
    const { name, area, dish, type } = place;
    const matchesText =
      name.toLowerCase().includes(text) ||
      area.toLowerCase().includes(text) ||
      dish.toLowerCase().includes(text);
    const matchesType = chosenType === "all" || type === chosenType;
    return matchesText && matchesType;
  });

  if (onlySaved.checked) {
    list = list.filter((place) => favourites.includes(place.id));
  }

  // copy first so the original order is not changed
  if (sortBy.value === "low") {
    list = [...list].sort((a, b) => a.price_npr - b.price_npr);
  } else if (sortBy.value === "high") {
    list = [...list].sort((a, b) => b.price_npr - a.price_npr);
  }

  return list;
}

// ---------- showing things on the page ----------
function formatPrice(price) {
  return Number.isInteger(price) ? String(price) : price.toFixed(2);
}

function makeCard(place, highestPrice) {
  const { id, name, area, type, dish, price_npr, price_source, last_checked, note } = place;

  const card = document.createElement("article");
  card.className = "card";

  const title = document.createElement("h3");
  title.textContent = name;

  const where = document.createElement("p");
  where.className = "where";
  where.textContent = `Area: ${area}`;

  const tag = document.createElement("span");
  tag.className = "tag";
  tag.textContent = type;

  const price = document.createElement("p");
  price.className = "price";
  price.textContent = `Rs ${formatPrice(price_npr)}`;

  const dishLine = document.createElement("p");
  dishLine.className = "dish";
  dishLine.textContent = dish;

  // little bar: longer bar = more expensive
  const track = document.createElement("div");
  track.className = "bar-track";
  const bar = document.createElement("div");
  bar.className = "bar";
  bar.style.width = `${Math.round((price_npr / highestPrice) * 100)}%`;
  track.appendChild(bar);

  const noteLine = document.createElement("p");
  noteLine.className = "note";
  noteLine.textContent = note;

  const sourceLine = document.createElement("p");
  sourceLine.className = "source";
  sourceLine.textContent = `Source: ${price_source}. Checked ${last_checked}.`;

  const saveButton = document.createElement("button");
  saveButton.type = "button";
  saveButton.className = "btn save-btn";
  saveButton.dataset.id = id;

  const isSaved = favourites.includes(id);
  saveButton.textContent = isSaved ? "Saved" : "Save this place";
  saveButton.setAttribute("aria-pressed", isSaved);
  if (isSaved) {
    saveButton.classList.add("saved");
  }

  card.append(title, where, tag, price, dishLine, track, noteLine, sourceLine, saveButton);
  return card;
}

function showPlaces() {
  const visible = getVisiblePlaces();

  // the biggest price in the whole list, so bars stay the same size when filtering
  const highestPrice = allPlaces.reduce((max, p) => (p.price_npr > max ? p.price_npr : max), 1);

  cardList.textContent = "";
  message.textContent = "";

  if (visible.length === 0) {
    message.textContent = onlySaved.checked
      ? "You have not saved any place that matches. Press 'Save this place' on a card."
      : "No place matches your search. Try a shorter word or choose All types.";
  }

  visible.forEach((place) => {
    cardList.appendChild(makeCard(place, highestPrice));
  });

  updateSummary(visible);
}

// summary panel, worked out with reduce from whatever is on screen now
function updateSummary(visible) {
  if (visible.length === 0) {
    summaryCount.textContent = "Showing 0 places.";
    summaryAvg.textContent = "";
    summaryCheap.textContent = "";
    return;
  }

  const total = visible.reduce((sum, place) => sum + place.price_npr, 0);
  const average = total / visible.length;
  const cheapest = visible.reduce((low, place) => (place.price_npr < low.price_npr ? place : low), visible[0]);
  const cheapCount = visible.filter((place) => place.price_npr < CHEAP_LIMIT).length;

  summaryCount.textContent = `Showing ${visible.length} of ${allPlaces.length} places. ${cheapCount} of them cost under Rs ${CHEAP_LIMIT}.`;
  summaryAvg.textContent = `Average price: Rs ${average.toFixed(0)}`;
  summaryCheap.textContent = `Cheapest: ${cheapest.name} (${cheapest.dish}, Rs ${formatPrice(cheapest.price_npr)})`;
}

// ---------- saving places (one listener on the whole list) ----------
cardList.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) {
    return; // clicked somewhere else on the card
  }

  const id = Number(button.dataset.id);

  if (favourites.includes(id)) {
    favourites = favourites.filter((savedId) => savedId !== id);
  } else {
    favourites = [...favourites, id];
  }

  saveToStorage("favourites", favourites);
  showPlaces();
});

// ---------- search, filter, sort events ----------
searchBox.addEventListener("input", showPlaces);
typeFilter.addEventListener("change", showPlaces);
sortBy.addEventListener("change", showPlaces);
onlySaved.addEventListener("change", showPlaces);

// ---------- the "add a place" form ----------
function validateForm(name, area, type, dish, priceText) {
  const errors = {};

  if (name.trim().length < 2) {
    errors.name = "Write the name of the place (at least 2 letters).";
  } else if (allPlaces.find((p) => p.name.toLowerCase() === name.trim().toLowerCase())) {
    errors.name = "This place is already in the list.";
  }

  if (area.trim() === "") {
    errors.area = "Write the area, for example Koteshwor.";
  }

  if (type === "") {
    errors.type = "Choose the type of place.";
  }

  if (dish.trim() === "") {
    errors.dish = "Write which dish the price is for.";
  }

  // input.value is always text, so check empty first and then convert
  if (priceText.trim() === "") {
    errors.price = "Write the price in rupees.";
  } else {
    const price = Number(priceText);
    if (Number.isNaN(price) || price < 1 || price > 5000) {
      errors.price = "Price must be a number between 1 and 5000.";
    }
  }

  return errors;
}

function clearErrors() {
  document.querySelectorAll(".error").forEach((el) => {
    el.textContent = "";
  });
  formOk.textContent = "";
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  clearErrors();

  const name = document.querySelector("#f-name").value;
  const area = document.querySelector("#f-area").value;
  const type = document.querySelector("#f-type").value;
  const dish = document.querySelector("#f-dish").value;
  const priceText = document.querySelector("#f-price").value;

  const errors = validateForm(name, area, type, dish, priceText);

  if (Object.keys(errors).length > 0) {
    // show each message next to its own field
    Object.keys(errors).forEach((field) => {
      document.querySelector(`#err-${field}`).textContent = errors[field];
    });
    return;
  }

  const newPlace = {
    id: Date.now(),
    name: name.trim(),
    area: area.trim(),
    type,
    dish: dish.trim(),
    price_npr: Number(priceText),
    price_source: "Added by a visitor",
    last_checked: new Date().toISOString().slice(0, 10),
    note: "Added with the form on this page."
  };

  myPlaces = [...myPlaces, newPlace];
  saveToStorage("myPlaces", myPlaces);
  allPlaces = [...allPlaces, newPlace];

  fillTypeFilter();
  showPlaces();
  form.reset();
  formOk.textContent = `${newPlace.name} was added to the list.`;
});

// go
loadData();
