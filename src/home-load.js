export default loadHomePage
import "./styles.css";
import homeImg from "./images/home-image.jpeg"
import { contentContainer } from "./index.js";
export const heroButton = document.createElement("button")

function loadHomePage() {
const heroContainer = document.createElement("div")
heroContainer.classList.add("hero-container")

const hoursContainer = document.createElement("div")
hoursContainer.classList.add("hours-container")

const locationContainer = document.createElement("div")
locationContainer.classList.add("location-container")

const homeImage = document.createElement("img")
homeImage.src = homeImg
homeImage.classList.add("home-img")

const homeHeader = document.createElement("h1")
homeHeader.classList.add("home-header")
homeHeader.textContent = "Three Beavers: Coffee & Bakery"

const homeDescription = document.createElement("p")
homeDescription.classList.add("home-desc")
homeDescription.textContent = "At Three Beavers, we serve freshly brewed coffee, flaky croissants, and homemade pastries — baked daily with care."


heroButton.classList.add("hero-btn")
heroButton.textContent = "View Menu"

const workingHours = document.createElement("p")
workingHours.innerHTML = `
Monday: 7am - 8pm<br>
Tuesday: 7am - 8pm<br>
Wednesday: 7am - 8pm<br>
Thursday: 7am - 10pm<br>
Friday: 7am - 10pm<br>
Saturday: 8am - 10pm<br>
Sunday: 8am - 8pm
`;
workingHours.classList.add("main-text")

const openHoursHeader = document.createElement("h2")
openHoursHeader.classList.add("section-title")
openHoursHeader.textContent = "We're open:"

const locationHeader = document.createElement("h2")
locationHeader.classList.add("section-title")
locationHeader.textContent = "Location:"

const locationText = document.createElement("p");
locationText.classList.add("main-text")
locationText.textContent = "📍 123 Beaver Street, Forest City";


heroContainer.append(homeImage, homeHeader, homeDescription, heroButton)
hoursContainer.append(openHoursHeader,workingHours)
locationContainer.append(locationHeader, locationText)
contentContainer.append(heroContainer, hoursContainer, locationContainer)

}