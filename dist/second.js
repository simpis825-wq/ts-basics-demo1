"use strict";
const form1 = document.getElementById("form");
form1 === null || form1 === void 0 ? void 0 : form1.addEventListener("submit", (event) => {
    event.preventDefault();
    const username = document.getElementById("username").value;
    const email = document.getElementById("email").value;
    const contact = document.getElementById("contact").value;
    const address = document.getElementById("address").value;
    console.log("username: ", username);
    console.log("Email: ", email);
    console.log("Contact: ", contact);
    console.log("Address: ", address);
});
