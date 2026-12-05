
/* =========================================
   MINAKSHI & RAHUL
   WEDDING INVITATION — INTRO JAVASCRIPT
   ========================================= */

document.addEventListener("DOMContentLoaded", () => {

    const intro = document.getElementById("intro-screen");
    const main = document.getElementById("main-invitation");
    const paper = document.getElementById("scroll-paper");
    const handle = document.getElementById("pull-handle");
    const openButton = document.getElementById("open-invitation");
    const instruction = document.getElementById("pull-instruction");

    if (!intro || !main || !paper || !handle || !openButton) {
        console.error("Intro: Missing required HTML elements.");
        return;
    }

    let dragging = false;
    let scrollOpened = false;
    let invitationOpened = false;
    let startY = 0;
    let pullDistance = 0;
    let pointerId = null;
    let dragStartScrollTop = 0;
    let autoScrollTarget = 0;
    let scrollAnimationFrame = null;

    const MAX_PULL = 590;const PULL_LIMIT = 100;
/* CONTINUOUS SMOOTH AUTO-SCROLL */

function animateScroll() {

    const maxScroll = Math.max(
        0,
        intro.scrollHeight - intro.clientHeight
    );

    const target = Math.min(autoScrollTarget, maxScroll);
    const difference = target - intro.scrollTop;

    if (Math.abs(difference) < 0.5) {
        intro.scrollTop = target;
        scrollAnimationFrame = null;
        return;
    }

    intro.scrollTop += difference * 0.11;

    scrollAnimationFrame = requestAnimationFrame(animateScroll);
}

function keepPaperVisible(targetOverride = null) {

    if (targetOverride !== null) {
        autoScrollTarget = Math.max(autoScrollTarget, targetOverride);
    } else {
        autoScrollTarget = dragStartScrollTop + pullDistance * 0.95;
    }

    if (scrollAnimationFrame === null) {
        scrollAnimationFrame = requestAnimationFrame(animateScroll);
    }
}

    /* INITIAL STATE */

    main.style.display = "none";
    paper.classList.remove("is-open");

    intro.style.overscrollBehaviorY = "contain";
    intro.style.paddingBottom = "40px";
    intro.style.touchAction = "pan-y";

    handle.style.touchAction = "none";
    handle.style.webkitUserSelect = "none";
    handle.style.userSelect = "none";

    const background = intro.querySelector(".intro-background");

    if (background) {
        background.style.pointerEvents = "none";
    }

    openButton.style.pointerEvents = "auto";
    openButton.style.position = "relative";
    openButton.style.zIndex = "5";

    /* OPEN SCROLL */

    function openScroll() {

        if (scrollOpened || invitationOpened) return;

        scrollOpened = true;
        dragging = false;

        paper.style.height = "";
        paper.style.maxHeight = "";
        paper.style.opacity = "";
        paper.style.transition = "";

        paper.classList.add("is-open");
        const revealButton = () => {
            const buttonBottom = openButton.getBoundingClientRect().bottom;
            const screenBottom = intro.getBoundingClientRect().bottom - 24;

            if (buttonBottom > screenBottom) {
                keepPaperVisible(
                    intro.scrollTop + buttonBottom - screenBottom
                );
            }
        };

        paper.addEventListener("transitionend", (event) => {
            if (event.propertyName === "height") {
                requestAnimationFrame(revealButton);
            }
        });
        handle.setAttribute("aria-expanded", "true");
        handle.style.cursor = "default";

        if (instruction) {
            instruction.textContent = "Your invitation awaits";
        }

        console.log("Intro: Scroll opened.");
    }

    /* HANDLE POINTER START */

    handle.addEventListener("pointerdown", (event) => {

        if (scrollOpened || invitationOpened) return;

        dragging = true;
        pointerId = event.pointerId;
        startY = event.clientY;
        pullDistance = 0;
        dragStartScrollTop = intro.scrollTop;
        autoScrollTarget = dragStartScrollTop;

        handle.style.cursor = "grabbing";

        try {
            handle.setPointerCapture(event.pointerId);
        } catch (error) {
            console.warn("Pointer capture failed:", error);
        }

        event.preventDefault();
    });

    /* HANDLE MOVEMENT */

    handle.addEventListener("pointermove", (event) => {

        if (!dragging || event.pointerId !== pointerId) return;

        pullDistance = Math.max(
            0,
            Math.min(event.clientY - startY, MAX_PULL)
        );

        intro.style.paddingBottom = `${40 + pullDistance}px`;

        paper.style.transition = "none";
        paper.style.height = `${pullDistance}px`;
        paper.style.maxHeight = `${pullDistance}px`;
        paper.style.opacity = Math.min(
            pullDistance / PULL_LIMIT,
            1
        );

        keepPaperVisible();

        event.preventDefault();
    });

    /* HANDLE RELEASE */

    function finishDrag(event) {

        if (!dragging) return;
        if (event && event.pointerId !== pointerId) return;

        dragging = false;
        pointerId = null;

        handle.style.cursor = "grab";

        if (pullDistance >= PULL_LIMIT) {
            openScroll();
        } else {
            paper.style.height = "";
            paper.style.maxHeight = "";
            paper.style.opacity = "";
            paper.style.transition = "";
        }
    }

    handle.addEventListener("pointerup", finishDrag);
    handle.addEventListener("pointercancel", finishDrag);

    /* TAP FALLBACK */

    handle.addEventListener("click", () => {

        if (!scrollOpened) {
            openScroll();
        }
    });

    /* KEYBOARD ACCESSIBILITY */

    handle.addEventListener("keydown", (event) => {

        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            openScroll();
        }
    });

    /* OPEN MAIN INVITATION */

    openButton.addEventListener("click", (event) => {

        event.preventDefault();

        if (invitationOpened) return;

        console.log("Intro: Explore Invitation clicked.");

        invitationOpened = true;
        openButton.disabled = true;

        main.style.display = "block";
        main.style.opacity = "0";
        main.style.transition = "opacity 1s ease";

        intro.style.transition = "opacity 1s ease";

        requestAnimationFrame(() => {
            main.style.opacity = "1";
            intro.style.opacity = "0";
        });

        setTimeout(() => {

            intro.style.display = "none";

            document.body.style.overflow = "";

            window.scrollTo(0, 0);

            console.log("Intro: Main invitation opened.");

        }, 1000);

    });

    console.log("Intro: JavaScript initialized.");

});

