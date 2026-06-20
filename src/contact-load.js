import { contentContainer } from "./index.js";
export default loadContactPage

function loadContactPage() {
const contactContainer = document.createElement("div")
contactContainer.classList.add("contact-container")

const contactHeader = document.createElement("h2")
contactHeader.classList.add("section-title")
contactHeader.textContent = "Contact us:"

const contactInfo = document.createElement("p")
contactInfo.classList.add("main-text")
contactInfo.innerHTML = `
    📧 Email: hello@threebeavers.com<br>
    📞 Phone: +1 (555) 555-5555<br>
    📍 Address: 123 Forest Lane, Beaver City, BC, Canada`;

contactContainer.append(contactHeader, contactInfo)
contentContainer.appendChild(contactContainer)
}