
document.addEventListener("DOMContentLoaded", function () {

    // =========================
    // AUTOMATIC COPYRIGHT YEAR
    // =========================

    const yearElement = document.getElementById("current-year");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }


    // =========================
    // SECTION FADE-IN ANIMATION
    // =========================

    const fadeSections = document.querySelectorAll(".fade-section");

    // Check browser support
    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver(
            function (entries, observer) {

                entries.forEach(function (entry) {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("visible");

                        // Stop observing after animation
                        observer.unobserve(entry.target);

                    }

                });

            },
            {
                threshold: 0.12
            }
        );

        fadeSections.forEach(function (section) {
            observer.observe(section);
        });

    } else {

        // Fallback for older browsers
        fadeSections.forEach(function (section) {
            section.classList.add("visible");
        });

    }


    // =========================
    // CONSOLE MESSAGE
    // =========================

    console.log("Jacob Deglin's portfolio loaded successfully!");

});
