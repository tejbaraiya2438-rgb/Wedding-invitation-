
/* =========================================================
   MINAKSHI & RAHUL
   WEDDING INVITATION — MAIN JAVASCRIPT
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
    "use strict";

    /* =====================================================
       1. WEDDING COUNTDOWN
       ===================================================== */

    const weddingDate = new Date("2027-02-25T18:00:00+05:30");

    const daysElement = document.getElementById("days");
    const hoursElement = document.getElementById("hours");
    const minutesElement = document.getElementById("minutes");
    const secondsElement = document.getElementById("seconds");

    const countdownMessage = document.querySelector(".countdown-message");

    const countdownElements = [
        daysElement,
        hoursElement,
        minutesElement,
        secondsElement
    ];

    const countdownAvailable = countdownElements.every(
        element => element !== null
    );

    function updateCountdown() {
        if (!countdownAvailable) return;

        const remainingTime = weddingDate.getTime() - Date.now();

        if (remainingTime <= 0) {
            daysElement.textContent = "00";
            hoursElement.textContent = "00";
            minutesElement.textContent = "00";
            secondsElement.textContent = "00";

            if (countdownMessage) {
                countdownMessage.textContent =
                    "Today is the beautiful day! Celebrate with Minakshi & Rahul.";
            }

            return;
        }

        const totalSeconds = Math.floor(remainingTime / 1000);

        const days = Math.floor(totalSeconds / 86400);
        const hours = Math.floor((totalSeconds % 86400) / 3600);
        const minutes = Math.floor((totalSeconds % 3600) / 60);
        const seconds = totalSeconds % 60;

        daysElement.textContent = String(days).padStart(2, "0");
        hoursElement.textContent = String(hours).padStart(2, "0");
        minutesElement.textContent = String(minutes).padStart(2, "0");
        secondsElement.textContent = String(seconds).padStart(2, "0");
    }

    if (countdownAvailable) {
        updateCountdown();
        setInterval(updateCountdown, 1000);
        console.log("Countdown: Initialized successfully.");
    } else {
        console.warn("Countdown: Required elements are missing.");
    }


    /* =====================================================
       2. DYNAMIC STYLING
       ===================================================== */

    const dynamicStyles = document.createElement("style");

    dynamicStyles.textContent = `
        /* VENUE ACTIONS */

        .venue-actions {
            display: flex;
            flex-wrap: wrap;
            justify-content: center;
            gap: 10px;
            margin-top: 24px;
        }

        .venue-action-button {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            gap: 8px;
            min-height: 43px;
            padding: 11px 17px;
            border: 1px solid #bd9454;
            border-radius: 30px;
            font-family: inherit;
            font-size: 10px;
            font-weight: 600;
            letter-spacing: 1px;
            text-decoration: none;
            cursor: pointer;
            transition: all 0.25s ease;
        }

        .venue-copy-button {
            color: #76263d;
            background: #fffaf2;
        }

        .venue-directions-button {
            color: #fffaf2;
            background: #76263d;
        }

        .venue-action-button:hover {
            transform: translateY(-2px);
            box-shadow: 0 5px 14px #76263d20;
        }

        .venue-copy-button:hover {
            background: #f8e9df;
        }

        .venue-directions-button:hover {
            background: #541b30;
        }

        .venue-action-button:focus-visible {
            outline: 3px solid #bd9454;
            outline-offset: 3px;
        }

        @media (max-width: 380px) {
            .venue-actions {
                flex-direction: column;
                align-items: stretch;
            }

            .venue-action-button {
                width: 100%;
                box-sizing: border-box;
            }
        }

        /* CREATOR / INSTAGRAM SECTION */

        .creator-section {
            position: relative;
            width: min(100% - 30px, 440px);
            margin: 35px auto 5px;
            padding: 28px 18px 24px;
            box-sizing: border-box;
            text-align: center;
            border-top: 1px solid #bd945475;
            border-bottom: 1px solid #bd945440;
        }

        .creator-eyebrow {
            margin: 0 0 10px;
            color: #a17c53;
            font-family: inherit;
            font-size: 9px;
            font-weight: 600;
            letter-spacing: 2.5px;
            text-transform: uppercase;
        }

        .creator-heading {
            margin: 0 0 12px;
            color: #76263d;
            font-family: "Cormorant Garamond", Georgia, serif;
            font-size: clamp(25px, 6vw, 32px);
            font-weight: 600;
            line-height: 1.2;
        }

        .creator-description {
            max-width: 330px;
            margin: 0 auto 17px;
            color: #74534e;
            font-family: inherit;
            font-size: 12px;
            line-height: 1.8;
        }

        .creator-credit {
            margin: 0 0 15px;
            color: #9b795b;
            font-family: inherit;
            font-size: 10px;
            letter-spacing: 1px;
        }

        .creator-instagram-link {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            gap: 9px;
            padding: 12px 22px;
            border: 1px solid #bd9454;
            border-radius: 30px;
            background: linear-gradient(135deg, #fffaf2, #f8e9df);
            color: #76263d;
            font-family: inherit;
            font-size: 11px;
            font-weight: 600;
            letter-spacing: 0.7px;
            text-decoration: none;
            transition: all 0.3s ease;
        }

        .creator-instagram-link:hover {
            color: #fffaf2;
            background: #76263d;
            border-color: #76263d;
            transform: translateY(-2px);
            box-shadow: 0 6px 16px #76263d20;
        }

        .creator-instagram-link:focus-visible {
            outline: 3px solid #bd9454;
            outline-offset: 4px;
        }

        .creator-instagram-icon {
            font-size: 16px;
            line-height: 1;
        }

        .creator-tagline {
            margin: 15px 0 0;
            color: #a17c53;
            font-family: inherit;
            font-size: 9px;
            letter-spacing: 1px;
        }

        @media (max-width: 380px) {
            .creator-section {
                padding: 24px 12px 20px;
            }

            .creator-description {
                font-size: 11px;
            }
        }
    `;

    document.head.appendChild(dynamicStyles);


    /* =====================================================
       3. COPY ADDRESS FUNCTION
       ===================================================== */

    async function copyAddress(address, button) {
        try {
            if (navigator.clipboard && window.isSecureContext) {
                await navigator.clipboard.writeText(address);
            } else {
                const temporaryInput = document.createElement("textarea");

                temporaryInput.value = address;
                temporaryInput.style.position = "fixed";
                temporaryInput.style.opacity = "0";

                document.body.appendChild(temporaryInput);
                temporaryInput.select();

                const copied = document.execCommand("copy");

                temporaryInput.remove();

                if (!copied) {
                    throw new Error("Copy command failed.");
                }
            }

            button.textContent = "✓ Address Copied";

            setTimeout(() => {
                button.textContent = "▢ Copy Address";
            }, 2000);

        } catch (error) {
            console.error("Address copy failed:", error);

            button.textContent = "Copy Failed";

            setTimeout(() => {
                button.textContent = "▢ Copy Address";
            }, 2000);
        }
    }


    /* =====================================================
       4. ADD ACTIONS TO VENUE CARDS
       ===================================================== */

    const venueCards = document.querySelectorAll(".venue-card");

    const venueDetails = [
        {
            name: "Shyam Banquet Hall",
            address: "Shyam Banquet Hall, Nalasopara West",
            mapQuery: "Shyam Banquet Hall, Nalasopara West, Maharashtra, India"
        },
        {
            name: "Shantinath Vaibhav CHS",
            address: "Shantinath Vaibhav CHS, Hanuman Nagar",
            mapQuery: "Shantinath Vaibhav CHS, Hanuman Nagar, Nalasopara, Maharashtra, India"
        }
    ];

    venueCards.forEach((card, index) => {
        const venue = venueDetails[index];

        if (!venue) return;

        const venueAddress = card.querySelector(".venue-address");

        if (!venueAddress) return;

        const actions = document.createElement("div");
        actions.className = "venue-actions";

        /* COPY BUTTON */

        const copyButton = document.createElement("button");

        copyButton.type = "button";
        copyButton.className =
            "venue-action-button venue-copy-button";

        copyButton.textContent = "▢ Copy Address";

        copyButton.addEventListener("click", () => {
            copyAddress(venue.address, copyButton);
        });

        /* DIRECTIONS BUTTON */

        const directionsButton = document.createElement("a");

        directionsButton.className =
            "venue-action-button venue-directions-button";

        directionsButton.textContent = "↗ Get Directions";

        directionsButton.href =
            "https://www.google.com/maps/search/?api=1&query=" +
            encodeURIComponent(venue.mapQuery);

        directionsButton.target = "_blank";
        directionsButton.rel = "noopener noreferrer";

        actions.appendChild(copyButton);
        actions.appendChild(directionsButton);

        venueAddress.insertAdjacentElement("afterend", actions);
    });


    /* =====================================================
       5. INSTAGRAM CREATOR SECTION
       ===================================================== */

    const invitationFooter = document.querySelector(
        ".invitation-footer"
    );

    if (invitationFooter &&
        !invitationFooter.querySelector(".creator-section")) {

        const creatorSection = document.createElement("div");
        creatorSection.className = "creator-section";

        const eyebrow = document.createElement("p");
        eyebrow.className = "creator-eyebrow";
        eyebrow.textContent = "A Little Note From The Creator";

        const heading = document.createElement("h3");
        heading.className = "creator-heading";
        heading.textContent = "Want a Digital Invitation of Your Own?";

        const description = document.createElement("p");
        description.className = "creator-description";
        description.textContent =
            "Let's create something beautiful and memorable for your special occasion.";

        const credit = document.createElement("p");
        credit.className = "creator-credit";
        credit.textContent = "Designed & Developed by Mr Developer";

        const instagramLink = document.createElement("a");
        instagramLink.className = "creator-instagram-link";
        instagramLink.href =
            "https://www.instagram.com/mr_developer3102/";

        instagramLink.target = "_blank";
        instagramLink.rel = "noopener noreferrer";
        instagramLink.setAttribute(
            "aria-label",
            "Visit Mr Developer on Instagram"
        );

        const instagramIcon = document.createElement("span");
        instagramIcon.className = "creator-instagram-icon";
        instagramIcon.setAttribute("aria-hidden", "true");
        instagramIcon.textContent = "◎";

        const instagramText = document.createElement("span");
        instagramText.textContent = "@mr_developer3102";

        instagramLink.appendChild(instagramIcon);
        instagramLink.appendChild(instagramText);

        const tagline = document.createElement("p");
        tagline.className = "creator-tagline";
        tagline.textContent =
            "CUSTOM DIGITAL INVITATIONS • WEDDING WEBSITES";

        creatorSection.appendChild(eyebrow);
        creatorSection.appendChild(heading);
        creatorSection.appendChild(description);
        creatorSection.appendChild(credit);
        creatorSection.appendChild(instagramLink);
        creatorSection.appendChild(tagline);

        invitationFooter.appendChild(creatorSection);

        console.log("Creator section: Initialized successfully.");
    } else if (!invitationFooter) {
        console.warn(
            "Creator section: .invitation-footer was not found."
        );
    }


    /* =====================================================
       6. MAIN INVITATION INITIALIZATION
       ===================================================== */

    const mainInvitation = document.getElementById("main-invitation");

    if (!mainInvitation) {
        console.error("Main invitation element was not found.");
        return;
    }

    console.log("Minakshi & Rahul wedding invitation initialized.");
    console.log("Venue actions: Initialized successfully.");
});

