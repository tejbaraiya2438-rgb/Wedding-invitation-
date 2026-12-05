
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
       5. MAIN INVITATION INITIALIZATION
       ===================================================== */

    const mainInvitation = document.getElementById("main-invitation");

    if (!mainInvitation) {
        console.error("Main invitation element was not found.");
        return;
    }

    console.log("Minakshi & Rahul wedding invitation initialized.");
    console.log("Venue actions: Initialized successfully.");
});

