function menuPage (div) {
    const menuList = document.createElement("ul");
    const menuItem1 = document.createElement("li");
    const menuItem2 = document.createElement("li");
    const menuItem3 = document.createElement("li");

    const itemName1 = document.createElement("p");
    const itemPrice1 = document.createElement("p");

    const itemName2 = document.createElement("p");
    const itemPrice2 = document.createElement("p");

    const itemName3 = document.createElement("p");
    const itemPrice3 = document.createElement("p");

    menuItem1.classList.add("menu-item");
    menuItem2.classList.add("menu-item");
    menuItem3.classList.add("menu-item");

    itemName1.classList.add("item");
    itemPrice1.classList.add("price");
    itemName1.textContent = "Hot Dog";
    itemPrice1.textContent = "$10";

    itemName2.classList.add("item");
    itemPrice2.classList.add("price");
    itemName2.textContent = "Hamburger";
    itemPrice2.textContent = "$15";

    itemName3.classList.add("item");
    itemPrice3.classList.add("price");
    itemName3.textContent = "Pizza";
    itemPrice3.textContent = "$20";

    menuItem1.appendChild(itemName1);
    menuItem1.appendChild(itemPrice1);
    
    menuItem2.appendChild(itemName2);
    menuItem2.appendChild(itemPrice2);

    menuItem3.appendChild(itemName3);
    menuItem3.appendChild(itemPrice3);

    menuList.appendChild(menuItem1);
    menuList.appendChild(menuItem2);
    menuList.appendChild(menuItem3);

    div.className = "";
    div.classList.add("menu");
    div.appendChild(menuList);
}

export {menuPage};