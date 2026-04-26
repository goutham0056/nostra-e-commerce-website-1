// ===== SLIDER =====
let images = ["./images/1.jpg", "./images/2.jpg", "./images/3.jpg"];
let index = 0;

function next() {
    index++;
    if (index >= images.length) index = 0;
    let slide = document.getElementById("slide");
    if (slide) slide.src = images[index];
}

function prev() {
    index--;
    if (index < 0) index = images.length - 1;
    let slide = document.getElementById("slide");
    if (slide) slide.src = images[index];
}

// AUTO SLIDE
setInterval(() => {
    next();
}, 4000);


// ===== SEARCH =====
function searchProduct() {
    let input = document.getElementById("search").value.toLowerCase();
    let cards = document.querySelectorAll(".card");

    cards.forEach(card => {
        let name = card.dataset.name || "";

        if (name.includes(input)) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }
    });
}


// ===== FILTER =====
function filter() {
    let checked = document.querySelectorAll("input[type=checkbox]:checked");
    let values = Array.from(checked).map(el => el.value);

    let cards = document.querySelectorAll(".card");

    cards.forEach(card => {
        let category = card.dataset.category || "";

        if (values.length === 0) {
            card.style.display = "block";
        } else {
            let match = values.some(val => category.includes(val));
            card.style.display = match ? "block" : "none";
        }
    });
}

function validateForm() {

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let message = document.getElementById("message").value.trim();
    let msg = document.getElementById("successMsg");

    if (name === "" || email === "" || message === "") {
        msg.style.color = "red";
        msg.innerText = "Please fill all fields";
        return false;
    }

    if (!email.includes("@") || !email.includes(".")) {
        msg.style.color = "red";
        msg.innerText = "Enter valid email";
        return false;
    }

    msg.style.color = "green";
    msg.innerText = "Message sent successfully ✅";

    return false;
}