// ---------------- REGISTER PAGE ----------------

// Load saved event preference
window.onload = function () {

    let savedEvent =
        localStorage.getItem("preferredEvent");

    if (savedEvent) {

        let dropdown =
            document.getElementById("eventType");

        if (dropdown) {

            dropdown.value = savedEvent;
        }
    }
};


// Registration Confirmation
function submitRegistration() {

    let name =
        document.getElementById("name").value;

    let event =
        document.getElementById("eventType").value;

    document.getElementById("result").value =
        "Successfully registered " +
        name +
        " for " +
        event;
}


// Save Preference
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


// Clear Storage
function clearPreferences() {

    localStorage.clear();

    sessionStorage.clear();

    document.getElementById("result").value =
        "Preferences Cleared";
}


// ---------------- FEEDBACK PAGE ----------------

// Validate Phone Number
function validatePhone() {

    let phone =
        document.getElementById("phone").value;

    if (phone.length !== 10 || isNaN(phone)) {

        document.getElementById("phoneMsg").innerText =
            "Enter valid 10-digit phone number";

    } else {

        document.getElementById("phoneMsg").innerText =
            "";
    }
}


// Display Event Fee
function showFee() {

    let fee =
        document.getElementById("eventSelect").value;

    if (fee) {

        document.getElementById("feeDisplay").innerText =
            "Event Fee: ₹" + fee;
    }
}


// Double Click Image Enlarge
function enlargeImage() {

    let image =
        document.getElementById("eventImage");

    if (image.style.transform === "scale(1.5)") {

        image.style.transform = "scale(1)";

    } else {

        image.style.transform = "scale(1.5)";
    }
}


// Character Counter
function countCharacters() {

    let text =
        document.getElementById("feedbackText").value;

    document.getElementById("charCount").innerText =
        text.length + " characters";
}


// Submit Feedback
function submitFeedback() {

    document.getElementById("feedbackMsg").innerText =
        "Feedback submitted successfully!";
}


// ---------------- MEDIA PAGE ----------------

// Video Ready Message
function videoReady() {

    document.getElementById("videoMsg").innerText =
        "Video ready to play";
}


// Submit Interest
function submitInterest() {

    document.getElementById("interestMsg").innerText =
        "Interest submitted successfully!";
}


// Before Unload Warning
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

// Find Location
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
                "Location Found Successfully";

            output.innerHTML =

                "Latitude: " +
                latitude +

                "<br><br>Longitude: " +
                longitude +

                "<br><br>Nearest Event: Tech Conference";
        },

        function (error) {

            switch (error.code) {

                case error.PERMISSION_DENIED:

                    status.innerText =
                        "Permission Denied";
                    break;

                case error.TIMEOUT:

                    status.innerText =
                        "Location Request Timed Out";
                    break;

                default:

                    status.innerText =
                        "Unable to Fetch Location";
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