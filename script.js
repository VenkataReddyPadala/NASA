const API_KEY = "LCc8yC3V8qH2zpKDNlqx2G9jEKIw2kwPOhuNCX2a";
const URL = "https://api.nasa.gov/planetary/apod";
let history = JSON.parse(localStorage.getItem("searches")) || [];

document.addEventListener("DOMContentLoaded", getCurrentImageOfTheDay);
async function getCurrentImageOfTheDay() {
  addSearchToHistory();
  const currentDate = new Date().toISOString().split("T")[0];
  try {
    const response = await fetch(
      `${URL}?api_key=${API_KEY}&date=${currentDate}`
    );
    const data = await response.json();
    displayData(data);
  } catch (error) {
    console.error("Error fetching data", error);
  }
}
function displayData(data) {
  const imgSection = document.getElementById("current-image-container");
  imgSection.innerHTML = "";
  const isToday = new Date().toISOString().split("T")[0] == data.date;
  const output = `${
    isToday
      ? `<h1>NASA Picture of the Day</h1>`
      : `<h1>Picture on <span id="date">${data.date}</span></h1>`
  }
        <img src=${data.url} alt="Space image" id="space-image" />
        <h2 id="title">${data.title}</h2>
        <p id="description">${data.explanation}</p>`;
  imgSection.innerHTML = output;
}
const form = document.getElementById("search-form");
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const date = document.getElementById("search-input");
  if (!date.value) return;
  getImageOfTheDay(date.value);
});

async function getImageOfTheDay(date) {
  try {
    const response = await fetch(`${URL}?api_key=${API_KEY}&date=${date}`);
    const data = await response.json();
    displayData(data);
    if (!history.some((entry) => entry.date === date)) {
      saveSearch(date);
    }
  } catch (error) {
    console.error("Error fetching data", error);
  }
}

function saveSearch(date) {
  history.push({ date });
  localStorage.setItem("searches", JSON.stringify(history));
  addSearchToHistory();
}

function addSearchToHistory() {
  if (history.length === 0) return;
  const listContainer = document.getElementById("search-history");
  listContainer.innerHTML = "";
  let output = "";
  history.forEach((entry) => {
    output += `<li onclick=getImageOfTheDay('${entry.date}')>${entry.date}</li>`;
  });
  listContainer.innerHTML = output;
}
