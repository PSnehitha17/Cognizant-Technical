// Load saved preference on page load
window.onload = function () {
    let savedEvent = localStorage.getItem("preferredEvent");

    if (savedEvent) {
        document.getElementById("eventType").value = savedEvent;

        document.getElementById("msg").innerText =
            "Loaded saved preference: " + savedEvent;
    }
};

// Save to localStorage + sessionStorage
function savePreference() {
    let event = document.getElementById("eventType").value;

    if (event === "") {
        document.getElementById("msg").innerText = "Please select an event!";
        return;
    }

    localStorage.setItem("preferredEvent", event);
    sessionStorage.setItem("sessionEvent", event);

    document.getElementById("msg").innerText =
        "Preference saved: " + event;
}

// Clear both storages
function clearPreference() {
    localStorage.clear();
    sessionStorage.clear();

    document.getElementById("eventType").value = "";
    document.getElementById("msg").innerText =
        "Preferences cleared!";
}