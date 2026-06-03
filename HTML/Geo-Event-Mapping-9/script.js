function findLocation() {

    const status = document.getElementById("status");
    const output = document.getElementById("output");

    status.innerText = "Locating... please wait";
    output.innerText = "";

    if (!navigator.geolocation) {
        status.innerText = "Geolocation not supported by your browser";
        return;
    }

    const options = {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0
    };

    navigator.geolocation.getCurrentPosition(
        success,
        error,
        options
    );

    function success(position) {
        const latitude = position.coords.latitude;
        const longitude = position.coords.longitude;

        status.innerText = "Location found ✔";

        output.innerHTML =
            "Latitude: " + latitude + "<br>" +
            "Longitude: " + longitude + "<br><br>" +
            "Nearest Event: Tech Meetup (2 km away)";
    }

    function error(err) {

        switch (err.code) {

            case err.PERMISSION_DENIED:
                status.innerText = "Permission denied ❌";
                break;

            case err.TIMEOUT:
                status.innerText = "Request timed out ⏱";
                break;

            case err.POSITION_UNAVAILABLE:
                status.innerText = "Location unavailable";
                break;

            default:
                status.innerText = "Unknown error occurred";
                break;
        }
    }
}