import homeLoad from "./home-load.js"
import menuLoad from "./menu-load.js"
import contactLoad from "./contact-load.js"
import { heroButton } from "./home-load.js"
export {contentContainer}
const contentContainer = document.getElementById("content")
homeLoad()
heroButton.addEventListener("click", () => switchTab(1))
const tabBtns = document.querySelectorAll("nav button")
tabBtns[0].classList.add("active-tab")
tabBtns.forEach((btn, index) => btn.addEventListener("click", () => switchTab(index)))

function switchTab(index) {
    clearDOM()
    tabBtns.forEach((btn) => btn.classList.remove("active-tab"))
    tabBtns[index].classList.add("active-tab")
    if (index == 0) homeLoad()
    if (index == 1) menuLoad()
    if (index == 2) contactLoad()
}
function clearDOM() {
    content.innerHTML = ""
}