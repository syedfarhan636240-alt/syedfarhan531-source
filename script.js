document.addEventListener("DOMContentLoaded", () => {

    const cards = document.querySelectorAll(
        ".card, .project-card, .edu-card"
    );

    cards.forEach(card => {

        card.addEventListener("mouseenter", () => {
            card.style.boxShadow =
                "0 0 20px rgba(56,189,248,0.6)";
        });

        card.addEventListener("mouseleave", () => {
            card.style.boxShadow = "none";
        });

    });

});