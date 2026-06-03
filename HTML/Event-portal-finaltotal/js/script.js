// ---------------- REGISTER PAGE ----------------

// Load saved event preference
window.onload = function () {

    let savedEvent = localStorage.getItem("preferredEvent");

    if (savedEvent) {

        let eventDropdown =
            document.getElementById("eventType");

        if (eventDropdown) {

            eventDropdown.value = savedEvent;
        }
    }
};

// Registration submit
function submitRegistration() {

    let name =
        document.getElementById("name").value;

    let eventType =
        document.getElementById("eventType").value;

    document.getElementById("result").value =
        "Successfully registered " +
        name +
        " for " +
        eventType +
        " event!";
}

// Save preference
function savePreference() {

    let selectedEvent =
        document.getElementById("eventType").value;

    localStorage.setItem(
        "preferredEvent",
        selectedEvent
    );

    sessionStorage.setItem(
        "sessionEvent",
        selectedEvent
    );
}

// Clear storage
function clearPreferences() {

    localStorage.clear();
    sessionStorage.clear();

    let dropdown =
        document.getElementById("eventType");

    if (dropdown) {

        dropdown.value = "";
    }

    let result =
        document.getElementById("result");

    if (result) {

        result.value =
            "Preferences cleared!";
    }
}

// ---------------- FEEDBACK PAGE ----------------

// Phone validation
function validatePhone() {

    let phone =
        document.getElementById("phone").value;

    if (phone.length !== 10 || isNaN(phone)) {

        document.getElementById("phoneMsg").innerText =
            "Enter valid 10-digit number";

    } else {

        document.getElementById("phoneMsg").innerText =
            "";
    }
}

// Display event fee
function showFee() {

    let fee =
        document.getElementById("eventSelect").value;

    if (fee) {

        document.getElementById("feeDisplay").innerText =
            "Event Fee: ₹" + fee;

    } else {

        document.getElementById("feeDisplay").innerText =
            "";
    }
}

// Image enlarge
function enlargeImage() {

    let image =
        document.getElementById("eventImage");

    image.classList.toggle("enlarged");
}

// Character count
function countCharacters() {

    let text =
        document.getElementById("feedbackText").value;

    document.getElementById("charCount").innerText =
        text.length + " characters";
}

// Feedback submit
function submitFeedback() {

    document.getElementById("feedbackMsg").innerText =
        "Feedback submitted successfully!";
}

// ---------------- MEDIA PAGE ----------------

// Video ready
function videoReady() {

    let videoMessage =
        document.getElementById("videoMsg");

    if (videoMessage) {

        videoMessage.innerText =
            "Video ready to play ✔";
    }
}

// Submit interest button
function submitInterest() {

    let message =
        document.getElementById("interestMsg");

    if (message) {

        message.innerText =
            "Interest submitted successfully!";
    }
}

// Before unload warning
let formStarted = false;

document.addEventListener("DOMContentLoaded", function () {

    let fields =
        document.querySelectorAll("input, textarea");

    fields.forEach(function (field) {

        field.addEventListener("input", function () {

            formStarted = true;
        });
    });
});

if (
    window.location.pathname.includes("media.html")
) {

    window.addEventListener("beforeunload", function (e) {

        if (formStarted) {

            e.preventDefault();
            e.returnValue = "";
        }
    });
}

// ---------------- LOCATION PAGE ----------------

// Geolocation
function findLocation() {

    let status =
        document.getElementById("locationStatus");

    let output =
        document.getElementById("locationOutput");

    status.innerText =
        "Finding location...";

    let options = {

        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0
    };

    navigator.geolocation.getCurrentPosition(

        function (position) {

            let latitude =
                position.coords.latitude;

            let longitude =
                position.coords.longitude;

            status.innerText =
                "Location found successfully ✔";

            output.innerHTML =
                "Latitude: " +
                latitude +
                "<br>Longitude: " +
                longitude +
                "<br><br>Nearest Event: Tech Meetup";
        },

        function (error) {

            switch (error.code) {

                case error.PERMISSION_DENIED:

                    status.innerText =
                        "Permission denied";
                    break;

                case error.TIMEOUT:

                    status.innerText =
                        "Request timed out";
                    break;

                default:

                    status.innerText =
                        "Unable to fetch location";
                    break;
            }
        },

        options
    );
}

// ---------------- DEBUGGING ----------------

console.log(
    "Community Event Portal Loaded Successfully"
);

let testValue = 100;

console.log(
    "Debug Value:",
    testValue
);

debugger;