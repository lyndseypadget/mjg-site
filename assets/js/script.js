/* -------------------------------------------------------------------------- */
/*                     SCRIPT AFTER PAGE FULLY LOAD                           */
/* -------------------------------------------------------------------------- */

console.log('getting here?')

/* run preloader first then run init script */
runLoader().then(() => {
    console.log('got here 1')
    BdxInitPageAfter();
});

/* ========================================================================== */
/*                              SMOOTH SCROLLING                              */
/* ========================================================================== */
// Initialize Lenis for smooth scrolling
const lenis = new Lenis({
    duration: 1.5, // How long the scroll animation lasts (seconds)
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Custom easing
    lerp: 0.1, // Increased slightly for responsiveness
    snap: false, // Enable snapping
});

// Update Lenis on each animation frame
function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
}
requestAnimationFrame(raf);

/* -------------------------------------------------------------------------- */
/*                          IMMEDIATE FUNCTION TO RUN                         */
/* -------------------------------------------------------------------------- */
BdxInitPageBefore();
