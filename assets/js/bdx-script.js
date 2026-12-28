/* -------------------------------------------------------------------------- */
/*                             MOTION JS VARIABLE                             */
/* -------------------------------------------------------------------------- */
const { animate, stagger, delay, motionValue, tween, spring, scroll, inView } = Motion;

/* -------------------------------------------------------------------------- */
/*                           GLOBAL EASING VARIABLE                           */
/* -------------------------------------------------------------------------- */
const bdxEaseFast = [0.83, 0, 0.17, 1];
const bdxEaseSlice = [0.6, 0.01, 0.05, 0.95];
const bdxEaseReveal = [0.19, 1, 0.22, 1];

/* ========================================================================== */
/*                               GLOBAL VARIABLE                              */
/* ========================================================================== */
/* Detect large screen */
const isLargeScreen = window.matchMedia("(min-width: 992px)").matches;

/* Split text per line */
const BdxSplitLine = document.querySelector(".bdx_lines_animate") ? Splitting({ target: ".bdx_lines_animate", by: "lines" }) : [];
/**
 * SPATIAL TEXT SPLITTING
 * 'by: lines' calculates character positions to determine where
 * natural line breaks occur based on the current container width.
 */

// Array of lines, where each 'line' is an array of word elements
const lineGroups = BdxSplitLine.flatMap((res) => res.lines);

/* create wrapper for each line */
if (lineGroups.length) addWrapperLine(lineGroups);
/* -------------------------------------------------------------------------- */
/*                                HELPER SCRIPT                               */
/* -------------------------------------------------------------------------- */
/* For splitting line */
function addWrapperLine(arrayResult) {
    arrayResult.forEach((line) => {
        const lineWrapper = document.createElement("span");
        lineWrapper.classList.add("line-wrapper");
        Object.assign(lineWrapper.style, {
            display: "block",
            verticalAlign: "top",
            overflow: "hidden",
            willChange: "transform,opacity",
        });
        // Insert wrapper before the first word
        line[0].parentNode.insertBefore(lineWrapper, line[0]);

        // Move words and whitespace into the wrapper
        line.forEach((word) => {
            lineWrapper.appendChild(word);
            const next = lineWrapper.nextSibling;
            if (next?.classList?.contains("whitespace")) {
                lineWrapper.appendChild(next);
            }
        });
    });
}

/* ========================================================================== */
/*                             PRELOADER ANIMATION                            */
/* ========================================================================== */

/* LOADER FIRST VISIT */
function BdxPreloader() {
    //make always to top page
    window.scrollTo(0, 0);
    const loaderMinimal = document.querySelector(".bdx_preloader_minimal");
    const parent = document.querySelector(".bdx_preloader");
    const preloaderTitle = document.querySelector(".preloader_title");
    const preloaderText = document.querySelector(".preloader_text");
    const mainWrapper = document.querySelector(".main_wrapper");
    const imagesContainer = document.querySelector(".bdx_preloader_img");
    const images = document.querySelectorAll(".bdx_preloader_img img");
    const logo = document.querySelector(".logo");
    const menuLi = document.querySelectorAll(".bdx_nav >li");

    loaderMinimal.style.display = "none";
    images.forEach((image) => {
        image.style.width = "100%";
        image.style.height = "100%";
        image.style.clipPath = "inset(0 0 100% 0)";
    });
    const preloaderAnimation = [
        [
            preloaderTitle,
            { opacity: [0, 1], y: ["-6rem", 0] },
            {
                duration: 0.6,
                type: "spring",
                bounce: 0.3,
                stiffness: 130,
            },
        ],
        [
            preloaderText,

            { opacity: [0, 1], y: ["4rem", 0] },
            {
                at: 0.3,
                duration: 0.3,
                type: "spring",
                bounce: 0.3,
                stiffness: 200,
            },
        ],
        [
            images,
            { scale: [1.2, 1], clipPath: "inset(0 0 0 0)" },
            {
                at: "<",
                delay: stagger(0.5),
                duration: 0.2,
                type: "spring",
                bounce: 0.2,
                stiffness: 30,
            },
        ],

        [
            parent,
            {
                y: [0, "-100%"],
            },
            { duration: 0.6, ease: bdxEaseSlice },
        ],
        [
            mainWrapper,
            { y: ["90vh", "0"] },
            {
                at: "<",
                duration: 0.5,
                ease: bdxEaseReveal,
            },
        ],
        [logo, { opacity: [0, 1], y: [15, 0] }, { delay: 0.2, duration: 0.3, ease: bdxEaseReveal }],
        [menuLi, { opacity: [0, 1], y: [15, 0] }, { delay: stagger(0.05), ease: bdxEaseReveal }],
    ];
    const animation = animate(preloaderAnimation).finished.then(() => {
        parent.style.display = "none";
        parent.style.transform = "none";
        imagesContainer.style.transform = "none";
    });

    return animation;
}

/* LOADER NOT FIRST VISIT */
function BdxLoaderMinimal() {
    const loaderOriginal = document.querySelector(".bdx_preloader");
    const loaderMinimal = document.querySelector(".bdx_preloader_minimal");
    const loaderText = loaderMinimal.querySelector(".preloader_title");
    const loaderBar = loaderMinimal.querySelectorAll(".bar");
    const mainWrapper = document.querySelector(".main_wrapper");
    const logo = document.querySelector(".logo");
    const menuLi = document.querySelectorAll(".bdx_nav >li");
    const loaderAnimation = [
        [loaderMinimal, { y: ["0%", "-100%"] }, { duration: 0.6, ease: bdxEaseSlice,delay:0.3, }],
        [
            mainWrapper,
            { y: ["90vh", "0"] },
            {
                at: "<",
                duration: 0.5,
                ease: bdxEaseReveal,
            },
        ],
        [logo, { opacity: [0, 1], y: [15, 0] }, { delay: 0.2, duration: 0.3, ease: bdxEaseReveal }],
        [menuLi, { opacity: [0, 1], y: [15, 0] }, { delay: stagger(0.05), ease: bdxEaseReveal }],
    ];
    loaderOriginal.style.display = "none";
    const animation = animate(loaderAnimation).finished.then(() => {
        loaderMinimal.style.display = "none";
    });

    return animation;
}

/* -------------------------------------------------------------------------- */
/*                  INTERCEPT INTERNAL LINKS FOR TRANSITION                   */
/* -------------------------------------------------------------------------- */
function initLinks() {
    document.querySelectorAll("a").forEach((link) => {
        const isInternal = link.hostname === window.location.hostname;

        if (!link.hasAttribute("target") && isInternal && !link.href.includes("#")) {
            link.addEventListener("click", (e) => {
                e.preventDefault();
                pageTransition(link.href);
            });
        }
    });
}
/* -------------------------------------------------------------------------- */
/*                     PAGE LEAVE (OUT TRANSITION EFFECT)                     */
/* -------------------------------------------------------------------------- */
function pageTransition(url) {
    const logo = document.querySelector(".logo");
    const menuLi = document.querySelectorAll(".bdx_nav >li");
    const pageTransition = document.querySelector(".bdx_page_transition");
    const leaveAnimation = [
        [logo, { opacity: [1, 0], y: [0, 10] }, { duration: 0.2, ease: bdxEaseFast }],
        [menuLi, { opacity: [1, 0], y: [0, 10] }, { ease: bdxEaseReveal }],
        [pageTransition, { opacity: [0, 1], y: ["100%", "0"] }, { ease: bdxEaseReveal }],
    ];
    animate(leaveAnimation).finished.then(() => {
        window.location.href = url;
    });
}
/* -------------------------------------------------------------------------- */
/*                      MAIN LOADER CONTROLLER FUNCTION                       */
/* -------------------------------------------------------------------------- */
async function runLoader() {
    console.log('got here 0')

    const hasLoaded = sessionStorage.getItem("hasLoaded");
    if (!hasLoaded) {
      sessionStorage.setItem("hasLoaded", "true");
      window.addEventListener("load", async () => {
        await BdxPreloader(); // first visit
      });
    } else {
      await BdxLoaderMinimal(); // subsequent visits
    }

}
/* -------------------------------------------------------------------------- */
/*                             MENU SCRIPT                                    */
/* -------------------------------------------------------------------------- */
function BdxMenu() {
    //The desktop menu script
    const dropdownItems = document.querySelectorAll(".bdx_nav .has_child");

    dropdownItems.forEach((item) => {
        // Find only the direct child menu of this specific item
        const menu = item.querySelector(":scope > .child_menu");
        if (!menu) return;

        let activeAnimation = null;

        // Handle Mouse Enter
        item.addEventListener("mouseenter", () => {
            if (activeAnimation) activeAnimation.stop();

            // Ensure it's interactable before animating
            menu.style.visibility = "visible";
            menu.style.pointerEvents = "auto";

            activeAnimation = animate(
                menu,
                {
                    opacity: [0, 1],
                    y: [10, 0], // Subtle upward slide-in
                },
                {
                    duration: 0.3,
                    ease: [0.16, 1, 0.3, 1], // Sleek out-quint cubic bezier
                },
            );
        });

        // Handle Mouse Leave
        item.addEventListener("mouseleave", () => {
            if (activeAnimation) activeAnimation.stop();
            activeAnimation = animate(
                menu,
                {
                    opacity: 0,
                    y: 10,
                },
                {
                    duration: 0.25,
                    ease: "ease-out",
                },
            );

            // Completely hide from screen readers and layout once animation finishes
            activeAnimation.finished.then(() => {
                if (menu.style.opacity == 0) {
                    menu.style.visibility = "hidden";
                    menu.style.pointerEvents = "none";
                }
            });
        });
    });

    //mobile menu script
    const desktopNav = document.querySelector(".bdx_nav");
    const mobileContainer = document.querySelector(".mobile_menu");
    const toggleBtn = document.querySelector(".mobile_menu_toggle");

    // Check if all elements exist before running the initialization code
    if (desktopNav && mobileContainer && toggleBtn) {
        const line1 = toggleBtn.querySelector(".line-1");
        const line2 = toggleBtn.querySelector(".line-2");

        // 1. Build & Clone the Architecture
        const mobileNav = desktopNav.cloneNode(true);
        mobileNav.classList.remove("bdx_nav", "gap-4");
        mobileNav.classList.add("mobile_menu_nav", "flex-column");

        mobileNav.removeAttribute("style");
        mobileNav.querySelectorAll("*").forEach((el) => el.removeAttribute("style"));
        mobileContainer.appendChild(mobileNav);

        // 2. Inject Submenu Indicators (+/- Buttons)
        const parentItems = mobileNav.querySelectorAll(".has_child");
        parentItems.forEach((li) => {
            const toggleBtnSub = document.createElement("button");
            toggleBtnSub.type = "button";
            toggleBtnSub.className = "dropdown-toggle-btn";

            const iconSpan = document.createElement("span");
            iconSpan.className = "toggle-icon";
            iconSpan.textContent = "+";

            toggleBtnSub.appendChild(iconSpan);
            li.querySelector(":scope > a").after(toggleBtnSub);

            // Submenu Click Action
            toggleBtnSub.addEventListener("click", (e) => {
                e.preventDefault();
                e.stopPropagation();
                toggleSubmenu(li, iconSpan);
            });
        });

        // 3. Global Menu Panel Toggle State Controller
        let isMenuOpen = false;

        toggleBtn.addEventListener("click", () => {
            isMenuOpen = !isMenuOpen;

            if (isMenuOpen) {
                // Open Main Container Panel
                mobileContainer.style.display = "block";
                animate(mobileContainer, { opacity: [0, 1], y: [10, 0] }, { duration: 0.6, ease: bdxEaseSlice });

                // Morph lines from "=" to "X"
                animate(line1, { y: 4, rotate: 45 }, { duration: 0.25, ease: bdxEaseSlice });
                animate(line2, { y: -5, rotate: -45 }, { duration: 0.25, ease: bdxEaseSlice });
            } else {
                // Close Main Container Panel
                animate(mobileContainer, { opacity: 0, y: 10 }, { duration: 0.6, ease: bdxEaseReveal }).finished.then(() => {
                    if (!isMenuOpen) {
                        mobileContainer.style.display = "none";
                        resetAllSubmenus(); // Reset state when menu finishes closing
                    }
                });

                // Morph lines back from "X" to "="
                animate(line1, { y: 0, rotate: 0 }, { duration: 0.25, ease: bdxEaseSlice });
                animate(line2, { y: 0, rotate: 0 }, { duration: 0.25, ease: bdxEaseSlice });
            }
        });

        // Helper: Deep Clean/Reset Active Lists on Menu Exit Close Action
        function resetAllSubmenus() {
            parentItems.forEach((li) => {
                li.classList.remove("is-open");

                const iconSpan = li.querySelector(".toggle-icon");
                if (iconSpan) iconSpan.textContent = "+";

                const targetMenu = li.querySelector(":scope > .child_menu");
                if (targetMenu) {
                    targetMenu.style.height = "0px";
                    targetMenu.style.opacity = "0";
                    targetMenu.style.visibility = "hidden";
                }
            });
        }
    }

    // Helper: Expand/Collapse Submenus (Safe outside the block since it contains its own returns)
    function toggleSubmenu(li, iconSpan) {
        const targetMenu = li.querySelector(":scope > .child_menu");
        if (!targetMenu) return;

        const isOpen = li.classList.contains("is-open");

        if (!isOpen) {
            li.classList.add("is-open");
            iconSpan.textContent = "−";
            targetMenu.style.height = "auto";
            targetMenu.style.visibility = "visible";
            const h = targetMenu.getBoundingClientRect().height;
            targetMenu.style.height = "0px";

            animate(
                targetMenu,
                { height: [`0px`, `${h}px`], opacity: [0, 1] },
                { duration: 0.35, easing: [0.25, 1, 0.5, 1] },
            ).finished.then(() => {
                if (li.classList.contains("is-open")) targetMenu.style.height = "auto";
            });
        } else {
            li.classList.remove("is-open");
            iconSpan.textContent = "+";
            const currentH = targetMenu.getBoundingClientRect().height;

            animate(
                targetMenu,
                { height: [`${currentH}px`, `0px`], opacity: [1, 0] },
                { duration: 0.25, easing: "ease-out" },
            ).finished.then(() => {
                if (!li.classList.contains("is-open")) targetMenu.style.visibility = "hidden";
            });
        }
    }
}
/* -------------------------------------------------------------------------- */
/*                       HEADER ANIMATION WHEN SCROLLING                      */
/* -------------------------------------------------------------------------- */
/**
 * Smart Sticky Header Animation
 * Controls header visibility based on scroll direction provided by Lenis.
 */
function BdxMenuAnimation() {
    const header = document.querySelector("header.navigation");
    if (!header) return;

    /**
     * LENIS SCROLL INTEGRATION
     * Listens to the global smooth scroll instance for optimized scroll data.
     */
    if (typeof lenis !== "undefined") {
        lenis.on("scroll", ({ scroll, direction }) => {
            /**
             * 1. TOP-ZONE SAFETY
             * Ensures the header is always visible when near the top of the page (first 50px).
             * This prevents the header from hiding prematurely before the user has actually "left" the top.
             */
            if (scroll < 50) {
                header.classList.remove("header-hidden");
                return;
            }

            /**
             * 2. DIRECTIONAL LOGIC
             * direction === 1  : User is scrolling DOWN (Hide for focus)
             * direction === -1 : User is scrolling UP (Show for navigation)
             */
            if (direction === 1) {
                header.classList.add("header-hidden");
            } else if (direction === -1) {
                header.classList.remove("header-hidden");
            }
        });
    }
}

/* -------------------------------------------------------------------------- */
/*                                  PARALLAX                                  */
/* -------------------------------------------------------------------------- */
/**
 * Parallax on Scroll
 * @param {Array} targets - Pass your scrollTargets variable here
 * example:
 * const BdxParaItem = [
 *       { element: ".testi_parallax", y: [0, 200] },    // Pixels
 *       { element: ".para_img", y: [0, "10%"] },        // Percentage
 *       { element: ".quote_para", y: ["-50%", "50%"] }  // Range Percentage
 *   ];
 *  BdxParallax(BdxParaItem);
 *  or in html
 * <div class="para_img" data-parallax-y='["0%", "-30%"]'></div>
 * <div class="para_img" data-parallax-y="300"></div>
 * this data-parallax will override the value in array
 */
function BdxParallax(targets) {
    if (!targets || !Array.isArray(targets)) return;

    targets.forEach((target) => {
        const elements = document.querySelectorAll(target.element);
        if (!elements.length) return;

        elements.forEach((el) => {
            // 1. Get value from attribute
            const attrY = el.getAttribute("data-parallax-y");
            let yValue;

            if (attrY) {
                try {
                    // Try to parse if it's an array format like "[0, '20%']"
                    // We replace single quotes with double quotes for valid JSON parsing
                    yValue = JSON.parse(attrY.replace(/'/g, '"'));
                } catch (e) {
                    // If parsing fails, treat it as a single value (e.g., "20%" or "100")
                    yValue = [0, attrY];
                }
            } else {
                // 2. Fallback to the target object value
                yValue = target.y;
            }

            scroll(
                animate(
                    el,
                    { y: yValue },
                    {
                        times: [0, 0.5, 1],
                    },
                ),
                {
                    target: el.parentElement,
                    offset: ["start end", "end start"],
                },
            );
        });
    });
}
// =======================================================================
//                               STICKY WORK
// =======================================================================
function BdxWorkSticky() {
    const workContainers = document.querySelectorAll(".works_sticky_container");

    workContainers.forEach((container) => {
        const workItems = container.querySelectorAll(".works_item");

        workItems.forEach((item, index) => {
            // Cache DOM references (Batch Reads)
            const title = item.querySelector(".bdx_big_title");
            const words = title ? title.querySelectorAll(".line-wrapper .word") : [];
            const worksAva = item.querySelector(".works_ava img");
            const clientName = item.querySelector(".works_client_detail h3");
            const clientAuthor = item.querySelector(".works_client_detail p");
            const worksBorder = item.querySelector(".works_border");
            const worksCatList = item.querySelector(".works_cat_list");
            const catItems = worksCatList ? worksCatList.querySelectorAll("li") : [];
            const workyear = item.querySelector(".works_year");
            const inner = item.querySelector(".works_item_inner");
            const mediaFull = item.querySelector(".works_img_full"); // Targets both <video> and <img>

            // VIDEO PERFORMANCE BUFFER
            // Contextually plays/pauses if .works_img_full matches a video element tag
            if (mediaFull && mediaFull.tagName === "VIDEO") {
                inView(
                    item,
                    () => {
                        mediaFull.play().catch(() => {});
                        return () => mediaFull.pause();
                    },
                    { amount: 0.1 },
                );
            }
            if (!isLargeScreen) {
                return;
            } // Early exit immediately if screen is small





            /* -------------------------------------------------------------------------- */
            /* DECOUPLED SCROLL INTERSECTIONS                                             */
            /* -------------------------------------------------------------------------- */

            // A. CURRENT ITEM ENTRANCE: Scale up internal content panel via own tracking track
            if (inner) {
                scroll(animate(inner, { scale: [0.8, 1] }), { target: item, offset: ["start 0.9", "start start"] });
            }

            /* -------------------------------------------------------------------------- */
            /* B. EXIT ANIMATION (Handles standard items AND fixes the last item lag)     */
            /* -------------------------------------------------------------------------- */
            const nextItem = workItems[index + 1];

            if (nextItem) {
                // Standard items: track the next sibling rising up
                scroll(animate(item, { scale: [1, 0.7], rotate: [0, -2] }), {
                    target: nextItem,
                    offset: ["start 0.9", "start 0.15"],
                });

                if (mediaFull) {
                    scroll(animate(mediaFull, { opacity: [1, 0] }), {
                        target: nextItem,
                        offset: ["start 0.9", "start 0.15"],
                    });
                }
            } else {
                // LAST ITEM FIX: Track the parent container hitting its bottom boundary
                scroll(animate(item, { scale: [1, 0.7], rotate: [0, -2] }), {
                    target: container,
                    // Starts shrinking right before the container ends, finishes exactly at the exit
                    offset: ["end 1.2", "end start"],
                });

                if (mediaFull) {
                    scroll(animate(mediaFull, { opacity: [1, 0] }), {
                        target: container,
                        offset: ["end 1.2", "end start"],
                    });
                }
            }
        });
    });
}

/* -------------------------------------------------------------------------- */
/*                        SKILL HOVER VIDEO REVEAL                            */
/* -------------------------------------------------------------------------- */
/**
 * Skill Hover Video Reveal
 * Initializes hover-triggered video preview that follows the cursor.
 * Call from script.js: BdxSkillHover();
 */
function BdxSkillHover() {
    /* disable scroll on smaller screen */
    if (!isLargeScreen) return;

    const skillItems = document.querySelectorAll(".skill_item");
    if (!skillItems.length) return;

    const globalHover = document.querySelector(".bdx_hover_video_container");
    if (!globalHover) return;

    const outer = globalHover.querySelector(".bdx_hover_video_inner");
    let isVisible = false;
    let currentVideo = null;

    // 1. GENERATE THE VIDEO LIST AUTOMATICALLY ON PAGE LOAD
    const videoMap = new Map();

    skillItems.forEach((item) => {
        const src = item.getAttribute("data-video");

        const video = document.createElement("video");
        video.src = src;
        video.muted = true;
        video.loop = true;
        video.playsInline = true;
        video.setAttribute("autoplay", "true");

        outer.appendChild(video);
        videoMap.set(src, video);
    });

    // 2. ULTRA-SMOOTH MOUSE TRACKING
    window.addEventListener("mousemove", (e) => {
        const x = e.clientX - globalHover.offsetWidth / 2;
        const y = e.clientY - globalHover.offsetHeight / 2;
        animate(globalHover, { x: x, y: y }, { duration: 0.15, ease: bdxEaseReveal });
    });

    // 3. HANDLE HOVERS WITH DIRECT KEYFRAME ARRAYS
    skillItems.forEach((item, index) => {
        item.addEventListener("mouseenter", (e) => {
            const src = item.getAttribute("data-video");
            const nextVideo = videoMap.get(src);
            if (!nextVideo) return;

            // Force position alignment instantly on first reveal
            if (!isVisible) {
                const x = e.clientX - globalHover.offsetWidth / 2;
                const y = e.clientY - globalHover.offsetHeight / 2;
                animate(globalHover, { x: x, y: y }, { duration: 0 });
            }

            // First open (Container is hidden)
            if (!isVisible) {
                nextVideo.play().catch(() => {});

                animate(globalHover, { opacity: 1, scale: 1 }, { duration: 0.3, ease: bdxEaseReveal });

                currentVideo = nextVideo;
                isVisible = true;
                return;
            }

            //  Swapping between items while container is already open
            if (isVisible && currentVideo !== nextVideo) {
                nextVideo.play().catch(() => {});

                animate(outer, { y: index * -280 }, { duration: 0.6, ease: bdxEaseReveal }).finished.then(() => {
                    // Reset the old video silently underneath
                    if (currentVideo && currentVideo !== nextVideo) {
                        currentVideo.pause();
                    }
                    currentVideo = nextVideo;
                });
            }
        });
    });

    // HIDE EVERYTHING ON LEAVE
    document.querySelector(".skills_container").addEventListener("mouseleave", () => {
        animate(globalHover, { opacity: 0, scale: 0.8 }, { duration: 0.25, ease: bdxEaseReveal }).finished.then(() => {
            isVisible = false;
            videoMap.forEach((video) => video.pause());
        });
    });
}

/* -------------------------------------------------------------------------- */
/*                            ANIMATE TEXT PER LINE                           */
/* -------------------------------------------------------------------------- */
/**
 * Line-Based Typography Reveal
 * Groups text into lines using Splitting.js for a clean, block-style entrance.
 */
function BdxLineAnimated() {
    const lines = document.querySelectorAll(".bdx_lines_animate");

    lines.forEach((element) => {
        const currentLines = lineGroups.filter((line) => element.contains(line[0]));

        inView(
            element,
            () => {
                const startDelay = parseFloat(element.dataset.delay) || 0;

                animate([
                    [
                        currentLines,
                        { rotate: [-3, 0], y: ["100%", "0%"] },
                        {
                            duration: 0.6,
                            delay: stagger(0.1, {
                                startDelay,
                            }),
                            ease: bdxEaseFast,
                        },
                    ],
                ]);
            },
            {
                amount: 0.3,
            },
        );
    });
}

/* -------------------------------------------------------------------------- */
/*                     CLIP PATH & MARQUEE ANIMATION                          */
/* -------------------------------------------------------------------------- */
function BdxClipPathPara() {
    const parallax = document.querySelectorAll(".parallax");
    if (!parallax.length) return;

    parallax.forEach((element) => {
        scroll(animate(element, { clipPath: ["inset(0% 0% 0% 0% round 0%)", "inset(10% 25% 10% 25% round 4%)"] }), {
            target: element,
            offset: ["center center", "start end"],
        });
    });
}

// =======================================================================
//                           MARQUEE ANIMATION
// =======================================================================
function BdxMarquee() {
    const marqueeParent = document.querySelectorAll(".bdx_marquee_container");
    if (!marqueeParent.length) return;

    marqueeParent.forEach((element) => {
        const track = element.querySelector(".bdx_track");
        const marqueeContainer = element.querySelector(".bdx_marquee");

        if (marqueeContainer && track) {
            // 1. Measure the width of the single set of images BEFORE cloning
            // scrollWidth gets the full horizontal size even if it's overflowing the screen
            const scrollWidth = marqueeContainer.scrollWidth;

            // 2. Clone the container and append it to the track
            const clone = marqueeContainer.cloneNode(true);
            track.appendChild(clone);

            // 3. Get duration from data attribute or use default (30s)
            const duration = parseFloat(element.dataset.duration) || 30;

            // 4. Animate the track
            // We move exactly the width of the first container (-scrollWidth)
            // Once it reaches that point, it resets to 0 instantly for a seamless loop
            animate(
                track,
                { x: [0, -scrollWidth] },
                {
                    duration: duration,
                    ease: "linear",
                    repeat: Infinity,
                },
            );
        }
    });
}
/* -------------------------------------------------------------------------- */
/*                           ANIMATE ITEM IN VIEW                             */
/* -------------------------------------------------------------------------- */
function BdxInview() {
    const row = document.querySelectorAll(".row_animate");
    if (!row.length) return;

    row.forEach((element) => {
        element.style.overflow = "hidden";
        const item = element.querySelectorAll(".animate_col");

        item.forEach((item) => {
            item.style.transform = "translateY(100%)";
        });
        inView(
            element,
            () => {
                const startDelay = parseFloat(element.dataset.delay) || 0;
                const duration = parseFloat(element.dataset.duration) || 0.8;
                animate([
                    [
                        item,
                        { y: ["100%", "0%"] },
                        {
                            duration: duration,
                            delay: stagger(0.15, {
                                startDelay,
                            }),
                            ease: bdxEaseReveal,
                        },
                    ],
                ]);
            },
            {
                amount: 0.3,
            },
        );
    });
}

/* -------------------------------------------------------------------------- */
/*                         CHANGE CLASS BASED ON VIEW                         */
/* -------------------------------------------------------------------------- */
/**
 * BdxSwipeAnimation()
 *
 * Finds elements with [data-bdx-animation]
 * Adds `.bdx-inview` when they enter the viewport.
 *
 * Optional:
 * - data-delay (number in seconds, e.g. "0.3")
 * - data-duration (number in seconds, e.g. "0.8")
 *
 * Call after DOM is loaded:
 *   BdxSwipeAnimation();
 */

function BdxSwipeAnimation() {
    const elements = document.querySelectorAll("[data-bdx-animation]");
    if (!elements.length) return;

    elements.forEach((el) => {
        if (el.dataset.bdxInitialized) return;

        const animationType = el.dataset.bdxAnimation;
        if (!animationType) return; // ignore empty attribute

        el.dataset.bdxInitialized = "true";

        const delay = el.dataset.delay || 0;
        const duration = el.dataset.duration || 0.8;

        el.style.setProperty("--bdx-delay", `${delay}s`);
        el.style.setProperty("--bdx-duration", `${duration}s`);

        inView(
            el.parentElement || el,
            () => {
                el.classList.add("bdx-inview");
            },
            {
                amount: window.innerWidth <= 993 ? 0.1 : 0.2,
                once: true,
            },
        );
    });
}

/* -------------------------------------------------------------------------- */
/*                       STATS COUNTER ANIMATION                              */
/* -------------------------------------------------------------------------- */
function BdxStatsCounter() {
    const counters = document.querySelectorAll(".stats_counter");
    if (!counters.length) return;

    counters.forEach((counter) => {
        const target = parseFloat(counter.dataset.target);

        inView(
            counter,
            () => {
                if (counter.dataset.animated) return;
                counter.dataset.animated = "true";

                // Animate opacity + y using Motion
                animate(counter, { opacity: [0, 1], y: [30, 0] }, { duration: 0.6, ease: bdxEaseReveal });

                // Count up animation (plain number only)
                const count = motionValue(0);

                animate(count, target, {
                    duration: 2,
                    ease: bdxEaseReveal,
                    onUpdate: (latest) => {
                        counter.textContent = Number.isInteger(target) ? Math.round(latest).toLocaleString() : latest.toFixed(1);
                    },
                });
            },
            { amount: 0.3, once: true },
        );
    });
}

/* -------------------------------------------------------------------------- */
/*                              FOOTER PARALLAX                               */
/* -------------------------------------------------------------------------- */
function BdxFooterParallax() {
    const targets = document.querySelector(".footer");
    if (!targets) return;

    const title = targets.querySelector(".bdx_big_title");

    scroll(animate(targets, { y: [0, -400] }), {
        target: targets,
        offset: ["end end", "start end"],
    });
}

/* ========================================================================== */
/*                          CUSTOM CURSOR ANIMATION                              */
/* ========================================================================== */
function BdxCustomCursor() {
    /* disable scroll on smaller screen */
    if (!isLargeScreen) return;
    const cursor = document.querySelector(".bdx_cursor");
    if (!cursor) return;

    // Current and target positions for smooth following
    let currentX = window.innerWidth / 2;
    let currentY = window.innerHeight / 2;
    let targetX = currentX;
    let targetY = currentY;

    // Easing factor (lower = smoother/slower follow)
    const easing = 0.15;

    function animateCursor() {
        // Linear interpolation toward target position
        currentX += (targetX - currentX) * easing;
        currentY += (targetY - currentY) * easing;
        cursor.style.transform = `translate(-50%, -50%) translate(${currentX}px, ${currentY}px)`;
        requestAnimationFrame(animateCursor);
    }

    // Start animation loop
    animateCursor();

    // Update target position on pointer move
    window.addEventListener("pointermove", (e) => {
        cursor.style.display = "flex";
        targetX = e.clientX;
        targetY = e.clientY;
    });

    /* -------------------------------------------------------------------------- */
    /*                          MARQUEE TEXT ON HOVER                              */
    /* -------------------------------------------------------------------------- */
    const marqueeContainer = document.createElement("div");
    marqueeContainer.className = "bdx_cursor_marquee";
    marqueeContainer.innerHTML = `
        <span class="bdx_track_marquee">
            <span class="bdx_marquee_text"></span>
            <span class="bdx_marquee_text"></span>
            <span class="bdx_marquee_text"></span>
            <span class="bdx_marquee_text"></span>
        </span>
    `;
    document.body.appendChild(marqueeContainer);

    let currentText = "";
    let isHoveringDataHover = false;

    function updateMarqueePosition() {
        if (!isHoveringDataHover) return;

        const marqueeWidth = marqueeContainer.offsetWidth || 0;
        const cursorOffsetX = currentX + 15;
        const cursorOffsetY = currentY - 17;
        marqueeContainer.style.transform = `translate(${cursorOffsetX}px, ${cursorOffsetY}px)`;
    }

    // Track elements with data-hover attribute
    const dataHoverElements = document.querySelectorAll("[data-hover]");
    dataHoverElements.forEach((el) => {
        el.addEventListener("mouseenter", () => {
            isHoveringDataHover = true;
            currentText = el.getAttribute("data-hover") || "";
            // Duplicate text for seamless infinite loop
            marqueeContainer.querySelectorAll(".bdx_marquee_text").forEach((span) => {
                span.textContent = currentText;
            });
            marqueeContainer.classList.add("is-visible");
        });

        el.addEventListener("mouseleave", () => {
            isHoveringDataHover = false;
            marqueeContainer.classList.remove("is-visible");
        });
    });

    // Update marquee position on every frame while hovering
    function animateMarquee() {
        if (isHoveringDataHover) {
            updateMarqueePosition();
        }
        requestAnimationFrame(animateMarquee);
    }
    animateMarquee();
}

// =======================================================================
//                         AUTOPLAY VIDEO ON HOVER
// =======================================================================

function BdxAutoplayVideo() {
    const videos = document.querySelectorAll("video.works_img_grid");

    videos.forEach((video) => {
        video.addEventListener("mouseenter", () => {
            video.play();
        });

        video.addEventListener("mouseleave", () => {
            video.pause();
            video.currentTime = 0; // optional: reset to beginning
        });
    });
}
