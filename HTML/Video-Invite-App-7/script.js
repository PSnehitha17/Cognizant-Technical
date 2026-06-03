let formTouched = false;

// oncanplay → video ready message
function videoReady() {
    document.getElementById("videoMsg").innerText =
        "Video ready to play ✔";
}

// detect user interaction (so we can warn before unload)
function markFormAsStarted() {
    formTouched = true;
}

// onbeforeunload warning
window.addEventListener("beforeunload", function (e) {
    if (formTouched) {
        e.preventDefault();
        e.returnValue = "You have unsaved changes. Are you sure you want to leave?";
    }
});