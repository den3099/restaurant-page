import homeImg from "./img/hamburger.jpg";

function homePage (div) {
    const homePicture = document.createElement("img");
    const homeHeadline = document.createElement("p");
    const homeDescription = document.createElement("p");

    homePicture.classList.add("picture");
    homePicture.setAttribute("id", "home-picture");
    homePicture.setAttribute("src", homeImg);
    homePicture.setAttribute("alt", "HOME PICTURE");

    homeHeadline.classList.add("headline");
    homeHeadline.setAttribute("id", "home-headline");
    homeHeadline.textContent = "HEADLINE: Lorem ipsum dolor sit amet, consectetur adipisicing elit. Ipsum, perferendis. Cumque, labore modi. Enim deleniti dolorum labore eius at, neque, dolorem quam vero quidem necessitatibus sapiente ullam, expedita aut magni!";

    homeDescription.classList.add("description");
    homeDescription.setAttribute("id", "home-description");
    homeDescription.textContent = "DESCRIPTION: Lorem ipsum dolor sit amet, consectetur adipisicing elit. Ipsum, perferendis. Cumque, labore modi. Enim deleniti dolorum labore eius at, neque, dolorem quam vero quidem necessitatibus sapiente ullam, expedita aut magni!";

    div.className = "";
    div.classList.add("home");

    div.appendChild(homePicture);
    div.appendChild(homeHeadline);
    div.appendChild(homeDescription);
}

export {homePage};