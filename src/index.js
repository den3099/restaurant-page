import { homePage } from "./home.js";
import { menuPage } from "./menu.js";
import { aboutPage } from "./about.js";

const nav = document.querySelector("nav");
const content = document.querySelector("#content");

nav.addEventListener("click", (event) => {
    if (event.target.id === "btn-home") {
        content.textContent = "";
        homePage(content);
        console.log("Click HOME!");
    } else if (event.target.id === "btn-menu") {
        content.textContent = "";
        menuPage(content);
        console.log("Click MENU!");
    } else if (event.target.id === "btn-about") {
        content.textContent = "";
        aboutPage(content);
        console.log("Click ABOUT!");
    }
});

const text1 = document.createElement("p");
text1.textContent = "RESTAURANT PAGE";
content.appendChild(text1);