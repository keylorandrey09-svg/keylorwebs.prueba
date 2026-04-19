// animación al hacer scroll
let sections = document.querySelectorAll("section");

window.addEventListener("scroll", function () {
    let trigger = window.innerHeight * 0.8;

    sections.forEach(section => {
        let top = section.getBoundingClientRect().top;

        if (top < trigger) {
            section.style.opacity = "1";
            section.style.transform = "translateY(0)";
        }
    });
});