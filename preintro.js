/* =====================================================
   MINAKSHI & RAHUL
   WEDDING KANKOTRI — PRE-INTRO CONTROLLER
   ===================================================== */

document.addEventListener("DOMContentLoaded", () => {

    const existingIntro = document.getElementById("intro-screen");

    if (!existingIntro) {
        console.error("Pre-intro: Existing intro screen not found.");
        return;
    }

    if (document.getElementById("preintro-screen")) {
        return;
    }

    /* KEEP EXISTING INTRO HIDDEN */

    document.body.classList.add("preintro-active");

    /* CREATE THE INVITATION SCENE */

    const preintro = document.createElement("section");

    preintro.id = "preintro-screen";
    preintro.className = "preintro-screen";

    preintro.setAttribute("aria-label", "Minakshi and Rahul wedding invitation");

    preintro.innerHTML = `

        <article class="preintro-card">

            <div class="preintro-card-inner">

                <!-- FRONT OF THE INVITATION -->

                <div class="preintro-card-face preintro-card-front">

                    <header class="preintro-card-heading">

                        <p class="preintro-mantra">
                            ॥ श्री गणेशाय नमः ॥
                        </p>

                        <p class="preintro-family-label">
                            मंगलमय शुभारंभ
                        </p>

                        <h1 class="preintro-wedding-title">
                            शुभ विवाह
                        </h1>

                        <div class="preintro-title-ornament">
                            ✦ ❖ ✦
                        </div>

                    </header>


                    <!-- BRIDE AND GROOM -->

                    <div class="preintro-couple-area">

                        <div class="preintro-bride">

                            <img
                                src="images/bride.png"
                                alt="Bride Minakshi">

                        </div>


                        <div class="preintro-groom">

                            <img
                                src="images/groom.png"
                                alt="Groom Rahul">

                        </div>


                        <div class="preintro-couple-names">

                            <h2>Minakshi & Rahul</h2>

                            <p>25 February 2027</p>

                        </div>

                    </div>

                </div>


                <!-- BACK OF THE INVITATION -->

                <div class="preintro-card-face preintro-card-back">

                    <div class="preintro-ganesha-content">

                        <img
                            src="images/ganesh.png"
                            alt="Lord Shree Ganesha">

                        <p>
                            ॥ श्री गणेशाय नमः ॥
                        </p>

                    </div>

                </div>

            </div>

        </article>


        <!-- SKIP CONTROL -->

        <button
            type="button"
            class="preintro-skip"
            id="preintro-skip">

            SKIP INTRO →

        </button>

    `;

    document.body.prepend(preintro);


    /* -------------------------------------
       ANIMATION CONTROL
    ------------------------------------- */

    let finished = false;
    const timers = [];

    function schedule(callback, delay) {

        const timer = window.setTimeout(() => {

            if (!finished) {
                callback();
            }

        }, delay);

        timers.push(timer);

    }


    /* -------------------------------------
       FINISH PRE-INTRO
    ------------------------------------- */

    function finishPreintro() {

        if (finished) return;

        finished = true;

        timers.forEach((timer) => {
            window.clearTimeout(timer);
        });

        preintro.classList.add("preintro-exit");

        window.setTimeout(() => {

            preintro.remove();

            document.body.classList.remove("preintro-active");

            console.log(
                "Pre-intro: Existing Ganesha scroll intro is now visible."
            );

        }, 1150);

    }


    /* -------------------------------------
       SKIP BUTTON
    ------------------------------------- */

    const skipButton = document.getElementById("preintro-skip");

    skipButton.addEventListener("click", finishPreintro);


    /* -------------------------------------
       CHECK IMAGE LOADING
    ------------------------------------- */

    preintro.querySelectorAll("img").forEach((image) => {

        image.addEventListener("error", () => {

            console.error(
                "Pre-intro image failed to load:",
                image.getAttribute("src")
            );

        });

    });


    /* -------------------------------------
       START SEQUENCE
    ------------------------------------- */

    console.log("Pre-intro: Starting wedding invitation animation.");

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reducedMotion) {

        schedule(finishPreintro, 1200);

        return;

    }


    /* 1. INVITATION CARD ENTERS FROM LEFT */

    schedule(() => {

        preintro.classList.add("card-arrived");

        console.log("Pre-intro: Invitation card arrived.");

    }, 350);


    /* 2. GROOM STARTS SLIDING TOWARDS BRIDE */

    schedule(() => {

        preintro.classList.add("groom-moving");

        console.log("Pre-intro: Groom is moving towards the bride.");

    }, 3100);


    /* 3. GROOM REACHES THE BRIDE */

    schedule(() => {

        preintro.classList.add("groom-arrived");

        console.log("Pre-intro: Bride and groom are together.");

    }, 5600);


    /* 4. ENTIRE INVITATION CARD FLIPS */

    schedule(() => {

        preintro.classList.add("card-flipping");

        console.log("Pre-intro: Invitation card is flipping.");

    }, 7200);


    /* 5. LORD SHREE GANESHA APPEARS */

    schedule(() => {

        preintro.classList.add("ganesha-revealed");

        console.log("Pre-intro: Lord Shree Ganesha revealed.");

    }, 9000);


    /* 6. HAND OVER TO EXISTING SCROLL INTRO */

    schedule(() => {

        finishPreintro();

    }, 12400);


    console.log("Pre-intro: Animation sequence scheduled.");

});
