export default loadMenuPage
import { contentContainer } from "./index.js"
import coffeeImg from "./images/coffee.png"
import pastryImg from "./images/pastry.png"
import dessertImg from "./images/dessert.png"

const products = [
    // Coffee
    { name: "Latte", price: "$4.50", img: coffeeImg },
    { name: "Espresso", price: "$3.00", img: coffeeImg },
    { name: "Cappuccino", price: "$4.00", img: coffeeImg },

    // Pastry
    { name: "Croissant", price: "$2.50", img: pastryImg },
    { name: "Muffin", price: "$3.00", img: pastryImg },
    { name: "Cinnamon Roll", price: "$3.50", img: pastryImg },

    // Dessert
    { name: "Cheesecake", price: "$5.50", img: dessertImg },
    { name: "Brownie", price: "$4.00", img: dessertImg },
    { name: "Macaron", price: "$2.50", img: dessertImg },
];
function loadMenuPage() {
    const menuContainer = document.createElement("div")
    menuContainer.classList.add("menu-container")
    
    products.forEach((product, index) => {
        const card = document.createElement("div")
        const productName = document.createElement("p")
        productName.classList.add("product-name")
        const productPrice = document.createElement("p")
        productPrice.classList.add("product-price")
        const productImg = document.createElement("img")
        productImg.classList.add("product-image")
        card.classList.add("card")
        productName.textContent = product.name
        productPrice.textContent = product.price
        productImg.src = product.img

        card.append(productImg, productName, productPrice)
        menuContainer.append(card)

})
    
    contentContainer.appendChild(menuContainer)
}

