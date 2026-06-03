document.getElementById("eventForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let name = document.getElementById("name").value;
    let eventType = document.getElementById("eventType").value;

    document.getElementById("result").value =
        "Registration successful for " + name + " in " + eventType + " event";
});