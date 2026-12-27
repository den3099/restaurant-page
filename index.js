/*
 * ATTENTION: An "eval-source-map" devtool has been used.
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file with attached SourceMaps in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./src/img/hamburger.jpg"
/*!*******************************!*\
  !*** ./src/img/hamburger.jpg ***!
  \*******************************/
(module, __unused_webpack_exports, __webpack_require__) {

module.exports = __webpack_require__.p + "4b2ec90e6c3f77396343.jpg";

/***/ },

/***/ "./src/about.js"
/*!**********************!*\
  !*** ./src/about.js ***!
  \**********************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   aboutPage: () => (/* binding */ aboutPage)\n/* harmony export */ });\nfunction aboutPage (div) {\n    const aboutParagraph = document.createElement(\"p\");\n\n    aboutParagraph.textContent = \"Lorem ipsum dolor sit amet, consectetur adipisicing elit. Ipsum, perferendis. Cumque, labore modi. Enim deleniti dolorum labore eius at, neque, dolorem quam vero quidem necessitatibus sapiente ullam, expedita aut magni!\";\n\n    div.className = \"\";\n    div.classList.add(\"about\");\n    div.appendChild(aboutParagraph);\n}\n\n;//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiLi9zcmMvYWJvdXQuanMiLCJtYXBwaW5ncyI6Ijs7OztBQUFBO0FBQ0E7O0FBRUE7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7O0FBRUEiLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly9yZXN0YXVyYW50LXBhZ2UvLi9zcmMvYWJvdXQuanM/YWQ1MiJdLCJzb3VyY2VzQ29udGVudCI6WyJmdW5jdGlvbiBhYm91dFBhZ2UgKGRpdikge1xuICAgIGNvbnN0IGFib3V0UGFyYWdyYXBoID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcInBcIik7XG5cbiAgICBhYm91dFBhcmFncmFwaC50ZXh0Q29udGVudCA9IFwiTG9yZW0gaXBzdW0gZG9sb3Igc2l0IGFtZXQsIGNvbnNlY3RldHVyIGFkaXBpc2ljaW5nIGVsaXQuIElwc3VtLCBwZXJmZXJlbmRpcy4gQ3VtcXVlLCBsYWJvcmUgbW9kaS4gRW5pbSBkZWxlbml0aSBkb2xvcnVtIGxhYm9yZSBlaXVzIGF0LCBuZXF1ZSwgZG9sb3JlbSBxdWFtIHZlcm8gcXVpZGVtIG5lY2Vzc2l0YXRpYnVzIHNhcGllbnRlIHVsbGFtLCBleHBlZGl0YSBhdXQgbWFnbmkhXCI7XG5cbiAgICBkaXYuY2xhc3NOYW1lID0gXCJcIjtcbiAgICBkaXYuY2xhc3NMaXN0LmFkZChcImFib3V0XCIpO1xuICAgIGRpdi5hcHBlbmRDaGlsZChhYm91dFBhcmFncmFwaCk7XG59XG5cbmV4cG9ydCB7YWJvdXRQYWdlfTsiXSwibmFtZXMiOltdLCJzb3VyY2VSb290IjoiIn0=\n//# sourceURL=webpack-internal:///./src/about.js\n\n}");

/***/ },

/***/ "./src/home.js"
/*!*********************!*\
  !*** ./src/home.js ***!
  \*********************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   homePage: () => (/* binding */ homePage)\n/* harmony export */ });\n/* harmony import */ var _img_hamburger_jpg__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./img/hamburger.jpg */ \"./src/img/hamburger.jpg\");\n\n\nfunction homePage (div) {\n    const homePicture = document.createElement(\"img\");\n    const homeHeadline = document.createElement(\"p\");\n    const homeDescription = document.createElement(\"p\");\n\n    homePicture.classList.add(\"picture\");\n    homePicture.setAttribute(\"id\", \"home-picture\");\n    homePicture.setAttribute(\"src\", _img_hamburger_jpg__WEBPACK_IMPORTED_MODULE_0__);\n    homePicture.setAttribute(\"alt\", \"HOME PICTURE\");\n\n    homeHeadline.classList.add(\"headline\");\n    homeHeadline.setAttribute(\"id\", \"home-headline\");\n    homeHeadline.textContent = \"HEADLINE: Lorem ipsum dolor sit amet, consectetur adipisicing elit. Ipsum, perferendis. Cumque, labore modi. Enim deleniti dolorum labore eius at, neque, dolorem quam vero quidem necessitatibus sapiente ullam, expedita aut magni!\";\n\n    homeDescription.classList.add(\"description\");\n    homeDescription.setAttribute(\"id\", \"home-description\");\n    homeDescription.textContent = \"DESCRIPTION: Lorem ipsum dolor sit amet, consectetur adipisicing elit. Ipsum, perferendis. Cumque, labore modi. Enim deleniti dolorum labore eius at, neque, dolorem quam vero quidem necessitatibus sapiente ullam, expedita aut magni!\";\n\n    div.className = \"\";\n    div.classList.add(\"home\");\n\n    div.appendChild(homePicture);\n    div.appendChild(homeHeadline);\n    div.appendChild(homeDescription);\n}\n\n;//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiLi9zcmMvaG9tZS5qcyIsIm1hcHBpbmdzIjoiOzs7OztBQUEwQzs7QUFFMUM7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBLG9DQUFvQywrQ0FBTztBQUMzQzs7QUFFQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBOztBQUVBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7O0FBRUEiLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly9yZXN0YXVyYW50LXBhZ2UvLi9zcmMvaG9tZS5qcz9lMTI2Il0sInNvdXJjZXNDb250ZW50IjpbImltcG9ydCBob21lSW1nIGZyb20gXCIuL2ltZy9oYW1idXJnZXIuanBnXCI7XG5cbmZ1bmN0aW9uIGhvbWVQYWdlIChkaXYpIHtcbiAgICBjb25zdCBob21lUGljdHVyZSA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJpbWdcIik7XG4gICAgY29uc3QgaG9tZUhlYWRsaW5lID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcInBcIik7XG4gICAgY29uc3QgaG9tZURlc2NyaXB0aW9uID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcInBcIik7XG5cbiAgICBob21lUGljdHVyZS5jbGFzc0xpc3QuYWRkKFwicGljdHVyZVwiKTtcbiAgICBob21lUGljdHVyZS5zZXRBdHRyaWJ1dGUoXCJpZFwiLCBcImhvbWUtcGljdHVyZVwiKTtcbiAgICBob21lUGljdHVyZS5zZXRBdHRyaWJ1dGUoXCJzcmNcIiwgaG9tZUltZyk7XG4gICAgaG9tZVBpY3R1cmUuc2V0QXR0cmlidXRlKFwiYWx0XCIsIFwiSE9NRSBQSUNUVVJFXCIpO1xuXG4gICAgaG9tZUhlYWRsaW5lLmNsYXNzTGlzdC5hZGQoXCJoZWFkbGluZVwiKTtcbiAgICBob21lSGVhZGxpbmUuc2V0QXR0cmlidXRlKFwiaWRcIiwgXCJob21lLWhlYWRsaW5lXCIpO1xuICAgIGhvbWVIZWFkbGluZS50ZXh0Q29udGVudCA9IFwiSEVBRExJTkU6IExvcmVtIGlwc3VtIGRvbG9yIHNpdCBhbWV0LCBjb25zZWN0ZXR1ciBhZGlwaXNpY2luZyBlbGl0LiBJcHN1bSwgcGVyZmVyZW5kaXMuIEN1bXF1ZSwgbGFib3JlIG1vZGkuIEVuaW0gZGVsZW5pdGkgZG9sb3J1bSBsYWJvcmUgZWl1cyBhdCwgbmVxdWUsIGRvbG9yZW0gcXVhbSB2ZXJvIHF1aWRlbSBuZWNlc3NpdGF0aWJ1cyBzYXBpZW50ZSB1bGxhbSwgZXhwZWRpdGEgYXV0IG1hZ25pIVwiO1xuXG4gICAgaG9tZURlc2NyaXB0aW9uLmNsYXNzTGlzdC5hZGQoXCJkZXNjcmlwdGlvblwiKTtcbiAgICBob21lRGVzY3JpcHRpb24uc2V0QXR0cmlidXRlKFwiaWRcIiwgXCJob21lLWRlc2NyaXB0aW9uXCIpO1xuICAgIGhvbWVEZXNjcmlwdGlvbi50ZXh0Q29udGVudCA9IFwiREVTQ1JJUFRJT046IExvcmVtIGlwc3VtIGRvbG9yIHNpdCBhbWV0LCBjb25zZWN0ZXR1ciBhZGlwaXNpY2luZyBlbGl0LiBJcHN1bSwgcGVyZmVyZW5kaXMuIEN1bXF1ZSwgbGFib3JlIG1vZGkuIEVuaW0gZGVsZW5pdGkgZG9sb3J1bSBsYWJvcmUgZWl1cyBhdCwgbmVxdWUsIGRvbG9yZW0gcXVhbSB2ZXJvIHF1aWRlbSBuZWNlc3NpdGF0aWJ1cyBzYXBpZW50ZSB1bGxhbSwgZXhwZWRpdGEgYXV0IG1hZ25pIVwiO1xuXG4gICAgZGl2LmNsYXNzTmFtZSA9IFwiXCI7XG4gICAgZGl2LmNsYXNzTGlzdC5hZGQoXCJob21lXCIpO1xuXG4gICAgZGl2LmFwcGVuZENoaWxkKGhvbWVQaWN0dXJlKTtcbiAgICBkaXYuYXBwZW5kQ2hpbGQoaG9tZUhlYWRsaW5lKTtcbiAgICBkaXYuYXBwZW5kQ2hpbGQoaG9tZURlc2NyaXB0aW9uKTtcbn1cblxuZXhwb3J0IHtob21lUGFnZX07Il0sIm5hbWVzIjpbXSwic291cmNlUm9vdCI6IiJ9\n//# sourceURL=webpack-internal:///./src/home.js\n\n}");

/***/ },

/***/ "./src/index.js"
/*!**********************!*\
  !*** ./src/index.js ***!
  \**********************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var _home_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./home.js */ \"./src/home.js\");\n/* harmony import */ var _menu_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./menu.js */ \"./src/menu.js\");\n/* harmony import */ var _about_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./about.js */ \"./src/about.js\");\n\n\n\n\n\nconst nav = document.querySelector(\"nav\");\nconst content = document.querySelector(\"#content\");\n\nnav.addEventListener(\"click\", (event) => {\n    if (event.target.id === \"btn-home\") {\n        content.textContent = \"\";\n        (0,_home_js__WEBPACK_IMPORTED_MODULE_0__.homePage)(content);\n        console.log(\"Click HOME!\");\n    } else if (event.target.id === \"btn-menu\") {\n        content.textContent = \"\";\n        (0,_menu_js__WEBPACK_IMPORTED_MODULE_1__.menuPage)(content);\n        console.log(\"Click MENU!\");\n    } else if (event.target.id === \"btn-about\") {\n        content.textContent = \"\";\n        (0,_about_js__WEBPACK_IMPORTED_MODULE_2__.aboutPage)(content);\n        console.log(\"Click ABOUT!\");\n    }\n});\n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiLi9zcmMvaW5kZXguanMiLCJtYXBwaW5ncyI6Ijs7OztBQUFzQjtBQUNlO0FBQ0E7QUFDRTs7QUFFdkM7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQSxRQUFRLGtEQUFRO0FBQ2hCO0FBQ0EsTUFBTTtBQUNOO0FBQ0EsUUFBUSxrREFBUTtBQUNoQjtBQUNBLE1BQU07QUFDTjtBQUNBLFFBQVEsb0RBQVM7QUFDakI7QUFDQTtBQUNBLENBQUMiLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly9yZXN0YXVyYW50LXBhZ2UvLi9zcmMvaW5kZXguanM/NzE4NyJdLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgXCIuL3N0eWxlcy5jc3NcIjtcbmltcG9ydCB7IGhvbWVQYWdlIH0gZnJvbSBcIi4vaG9tZS5qc1wiO1xuaW1wb3J0IHsgbWVudVBhZ2UgfSBmcm9tIFwiLi9tZW51LmpzXCI7XG5pbXBvcnQgeyBhYm91dFBhZ2UgfSBmcm9tIFwiLi9hYm91dC5qc1wiO1xuXG5jb25zdCBuYXYgPSBkb2N1bWVudC5xdWVyeVNlbGVjdG9yKFwibmF2XCIpO1xuY29uc3QgY29udGVudCA9IGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IoXCIjY29udGVudFwiKTtcblxubmF2LmFkZEV2ZW50TGlzdGVuZXIoXCJjbGlja1wiLCAoZXZlbnQpID0+IHtcbiAgICBpZiAoZXZlbnQudGFyZ2V0LmlkID09PSBcImJ0bi1ob21lXCIpIHtcbiAgICAgICAgY29udGVudC50ZXh0Q29udGVudCA9IFwiXCI7XG4gICAgICAgIGhvbWVQYWdlKGNvbnRlbnQpO1xuICAgICAgICBjb25zb2xlLmxvZyhcIkNsaWNrIEhPTUUhXCIpO1xuICAgIH0gZWxzZSBpZiAoZXZlbnQudGFyZ2V0LmlkID09PSBcImJ0bi1tZW51XCIpIHtcbiAgICAgICAgY29udGVudC50ZXh0Q29udGVudCA9IFwiXCI7XG4gICAgICAgIG1lbnVQYWdlKGNvbnRlbnQpO1xuICAgICAgICBjb25zb2xlLmxvZyhcIkNsaWNrIE1FTlUhXCIpO1xuICAgIH0gZWxzZSBpZiAoZXZlbnQudGFyZ2V0LmlkID09PSBcImJ0bi1hYm91dFwiKSB7XG4gICAgICAgIGNvbnRlbnQudGV4dENvbnRlbnQgPSBcIlwiO1xuICAgICAgICBhYm91dFBhZ2UoY29udGVudCk7XG4gICAgICAgIGNvbnNvbGUubG9nKFwiQ2xpY2sgQUJPVVQhXCIpO1xuICAgIH1cbn0pO1xuIl0sIm5hbWVzIjpbXSwic291cmNlUm9vdCI6IiJ9\n//# sourceURL=webpack-internal:///./src/index.js\n\n}");

/***/ },

/***/ "./src/menu.js"
/*!*********************!*\
  !*** ./src/menu.js ***!
  \*********************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   menuPage: () => (/* binding */ menuPage)\n/* harmony export */ });\nfunction menuPage (div) {\n    const menuList = document.createElement(\"ul\");\n    const menuItem1 = document.createElement(\"li\");\n    const menuItem2 = document.createElement(\"li\");\n    const menuItem3 = document.createElement(\"li\");\n\n    const itemName1 = document.createElement(\"p\");\n    const itemPrice1 = document.createElement(\"p\");\n\n    const itemName2 = document.createElement(\"p\");\n    const itemPrice2 = document.createElement(\"p\");\n\n    const itemName3 = document.createElement(\"p\");\n    const itemPrice3 = document.createElement(\"p\");\n\n    menuItem1.classList.add(\"menu-item\");\n    menuItem2.classList.add(\"menu-item\");\n    menuItem3.classList.add(\"menu-item\");\n\n    itemName1.classList.add(\"item\");\n    itemPrice1.classList.add(\"price\");\n    itemName1.textContent = \"Hot Dog\";\n    itemPrice1.textContent = \"$10\";\n\n    itemName2.classList.add(\"item\");\n    itemPrice2.classList.add(\"price\");\n    itemName2.textContent = \"Hamburger\";\n    itemPrice2.textContent = \"$15\";\n\n    itemName3.classList.add(\"item\");\n    itemPrice3.classList.add(\"price\");\n    itemName3.textContent = \"Pizza\";\n    itemPrice3.textContent = \"$20\";\n\n    menuItem1.appendChild(itemName1);\n    menuItem1.appendChild(itemPrice1);\n    \n    menuItem2.appendChild(itemName2);\n    menuItem2.appendChild(itemPrice2);\n\n    menuItem3.appendChild(itemName3);\n    menuItem3.appendChild(itemPrice3);\n\n    menuList.appendChild(menuItem1);\n    menuList.appendChild(menuItem2);\n    menuList.appendChild(menuItem3);\n\n    div.className = \"\";\n    div.classList.add(\"menu\");\n    div.appendChild(menuList);\n}\n\n;//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiLi9zcmMvbWVudS5qcyIsIm1hcHBpbmdzIjoiOzs7O0FBQUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBOztBQUVBO0FBQ0E7O0FBRUE7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQSIsInNvdXJjZXMiOlsid2VicGFjazovL3Jlc3RhdXJhbnQtcGFnZS8uL3NyYy9tZW51LmpzPzMyNmIiXSwic291cmNlc0NvbnRlbnQiOlsiZnVuY3Rpb24gbWVudVBhZ2UgKGRpdikge1xuICAgIGNvbnN0IG1lbnVMaXN0ID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcInVsXCIpO1xuICAgIGNvbnN0IG1lbnVJdGVtMSA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJsaVwiKTtcbiAgICBjb25zdCBtZW51SXRlbTIgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwibGlcIik7XG4gICAgY29uc3QgbWVudUl0ZW0zID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcImxpXCIpO1xuXG4gICAgY29uc3QgaXRlbU5hbWUxID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcInBcIik7XG4gICAgY29uc3QgaXRlbVByaWNlMSA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJwXCIpO1xuXG4gICAgY29uc3QgaXRlbU5hbWUyID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcInBcIik7XG4gICAgY29uc3QgaXRlbVByaWNlMiA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJwXCIpO1xuXG4gICAgY29uc3QgaXRlbU5hbWUzID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcInBcIik7XG4gICAgY29uc3QgaXRlbVByaWNlMyA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJwXCIpO1xuXG4gICAgbWVudUl0ZW0xLmNsYXNzTGlzdC5hZGQoXCJtZW51LWl0ZW1cIik7XG4gICAgbWVudUl0ZW0yLmNsYXNzTGlzdC5hZGQoXCJtZW51LWl0ZW1cIik7XG4gICAgbWVudUl0ZW0zLmNsYXNzTGlzdC5hZGQoXCJtZW51LWl0ZW1cIik7XG5cbiAgICBpdGVtTmFtZTEuY2xhc3NMaXN0LmFkZChcIml0ZW1cIik7XG4gICAgaXRlbVByaWNlMS5jbGFzc0xpc3QuYWRkKFwicHJpY2VcIik7XG4gICAgaXRlbU5hbWUxLnRleHRDb250ZW50ID0gXCJIb3QgRG9nXCI7XG4gICAgaXRlbVByaWNlMS50ZXh0Q29udGVudCA9IFwiJDEwXCI7XG5cbiAgICBpdGVtTmFtZTIuY2xhc3NMaXN0LmFkZChcIml0ZW1cIik7XG4gICAgaXRlbVByaWNlMi5jbGFzc0xpc3QuYWRkKFwicHJpY2VcIik7XG4gICAgaXRlbU5hbWUyLnRleHRDb250ZW50ID0gXCJIYW1idXJnZXJcIjtcbiAgICBpdGVtUHJpY2UyLnRleHRDb250ZW50ID0gXCIkMTVcIjtcblxuICAgIGl0ZW1OYW1lMy5jbGFzc0xpc3QuYWRkKFwiaXRlbVwiKTtcbiAgICBpdGVtUHJpY2UzLmNsYXNzTGlzdC5hZGQoXCJwcmljZVwiKTtcbiAgICBpdGVtTmFtZTMudGV4dENvbnRlbnQgPSBcIlBpenphXCI7XG4gICAgaXRlbVByaWNlMy50ZXh0Q29udGVudCA9IFwiJDIwXCI7XG5cbiAgICBtZW51SXRlbTEuYXBwZW5kQ2hpbGQoaXRlbU5hbWUxKTtcbiAgICBtZW51SXRlbTEuYXBwZW5kQ2hpbGQoaXRlbVByaWNlMSk7XG4gICAgXG4gICAgbWVudUl0ZW0yLmFwcGVuZENoaWxkKGl0ZW1OYW1lMik7XG4gICAgbWVudUl0ZW0yLmFwcGVuZENoaWxkKGl0ZW1QcmljZTIpO1xuXG4gICAgbWVudUl0ZW0zLmFwcGVuZENoaWxkKGl0ZW1OYW1lMyk7XG4gICAgbWVudUl0ZW0zLmFwcGVuZENoaWxkKGl0ZW1QcmljZTMpO1xuXG4gICAgbWVudUxpc3QuYXBwZW5kQ2hpbGQobWVudUl0ZW0xKTtcbiAgICBtZW51TGlzdC5hcHBlbmRDaGlsZChtZW51SXRlbTIpO1xuICAgIG1lbnVMaXN0LmFwcGVuZENoaWxkKG1lbnVJdGVtMyk7XG5cbiAgICBkaXYuY2xhc3NOYW1lID0gXCJcIjtcbiAgICBkaXYuY2xhc3NMaXN0LmFkZChcIm1lbnVcIik7XG4gICAgZGl2LmFwcGVuZENoaWxkKG1lbnVMaXN0KTtcbn1cblxuZXhwb3J0IHttZW51UGFnZX07Il0sIm5hbWVzIjpbXSwic291cmNlUm9vdCI6IiJ9\n//# sourceURL=webpack-internal:///./src/menu.js\n\n}");

/***/ }

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		if (!(moduleId in __webpack_modules__)) {
/******/ 			delete __webpack_module_cache__[moduleId];
/******/ 			var e = new Error("Cannot find module '" + moduleId + "'");
/******/ 			e.code = 'MODULE_NOT_FOUND';
/******/ 			throw e;
/******/ 		}
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/define property getters */
/******/ 	// define getter/value functions for harmony exports
/******/ 	__webpack_require__.d = (exports, definition) => {
/******/ 		for(var key in definition) {
/******/ 			if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 				Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 			}
/******/ 		}
/******/ 	};
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop));
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	// define __esModule on exports
/******/ 	__webpack_require__.r = (exports) => (Object.defineProperties(exports, { [Symbol.toStringTag]: { value: 'Module' }, __esModule: { value: true } }));
/******/ 	
/******/ 	/* webpack/runtime/publicPath */
/******/ 	(() => {
/******/ 		var scriptUrl;
/******/ 		if (typeof document !== "undefined") {
/******/ 			var currentScript = document.currentScript;
/******/ 			scriptUrl = currentScript && /^script$/i.test(currentScript.tagName) && currentScript.src || document.baseURI;
/******/ 		} else if (typeof importScripts !== "undefined") scriptUrl = location + "";
/******/ 		// When supporting browsers where an automatic publicPath is not supported you must specify an output.publicPath manually via configuration
/******/ 		// or pass an empty string ("") and set the __webpack_public_path__ variable from your code to use your own logic.
/******/ 		if (!scriptUrl) throw new Error("Automatic publicPath is not supported in this browser");
/******/ 		__webpack_require__.p = scriptUrl.replace(/^blob:|[?#].*$/g, "").replace(/\/[^/]+$/, "/");
/******/ 	})();
/******/ 	
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval-source-map devtool is used.
/******/ 	let __webpack_exports__ = __webpack_require__("./src/index.js");
/******/ 	
/******/ })()
;