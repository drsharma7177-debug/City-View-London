const foodButton = document.getElementById("foodButton");
const foodTip = document.getElementById("foodTip");

foodButton.addEventListener("click", function () {
    foodTip.textContent =
        "Visit Borough Market for a delicious street food experience!";
});
const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

contactForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const message = document.getElementById("message").value.trim();

    if (name.length < 2 || message.length < 10) {

        formMessage.textContent =
            "Please enter a valid name and a message of at least 10 characters.";

        formMessage.style.color = "red";

    } else {

        formMessage.textContent =
            "Thank you, " + name + "! Your enquiry has been validated successfully.";

        formMessage.style.color = "green";

        contactForm.reset();
    }
});
const menuButton = document.getElementById("menuButton");
const navigation = document.getElementById("navigation");

menuButton.addEventListener("click", function () {

    const isOpen = navigation.classList.toggle("active");

    menuButton.setAttribute("aria-expanded", isOpen);

});

const navLinks = navigation.querySelectorAll("a");

navLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        navigation.classList.remove("active");

        menuButton.setAttribute("aria-expanded", "false");

    });

});