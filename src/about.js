function aboutPage (div) {
    const aboutParagraph = document.createElement("p");

    aboutParagraph.textContent = "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Ipsum, perferendis. Cumque, labore modi. Enim deleniti dolorum labore eius at, neque, dolorem quam vero quidem necessitatibus sapiente ullam, expedita aut magni!";

    div.appendChild(aboutParagraph);
}

export {aboutPage};