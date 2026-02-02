// 1. Mouse Tracking Glow Effect
const glow = document.querySelector('.cursor-glow');

document.addEventListener('mousemove', (e) => {
    // Moves the glow element to cursor position
    glow.style.left = e.clientX + 'px';
    glow.style.top = e.clientY + 'px';
});

// 2. Initialize VanillaTilt (This activates the 3D card movement)
// We check if the library is loaded first to prevent errors
if (typeof VanillaTilt !== 'undefined') {
    VanillaTilt.init(document.querySelectorAll("[data-tilt]"), {
        max: 15,            // Max tilt rotation (degrees)
        speed: 400,         // Speed of the enter/exit transition
        glare: true,        // Adds a light glare effect
        "max-glare": 0.2,   // Opacity of the glare
        scale: 1.05         // Zoom slightly on hover
    });
} else {
    console.warn("VanillaTilt not loaded. 3D effects disabled.");
}

// 3. Smooth Scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});