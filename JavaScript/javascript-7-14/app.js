
// EVENT DATA
let eventList = [
    { id: 1, name: "Music Night Live", category: "Music", date: "2026-06-10", seats: 5 },
    { id: 2, name: "Art Workshop", category: "Workshop", date: "2026-06-01", seats: 3 },
    { id: 3, name: "Tech Meetup", category: "Technology", date: "2026-07-01", seats: 10 },
    { id: 4, name: "Photography Walk", category: "Workshop", date: "2026-06-15", seats: 8 }
];

// DOM ELEMENTS
const page1 = document.querySelector("#page1");
const page2 = document.querySelector("#page2");

const form = document.querySelector("#registerForm");
const messageBox = document.querySelector("#formMessage");
const goToBtn = document.querySelector("#goToEventsBtn");

const container = document.querySelector("#eventsContainer");
const searchBox = document.querySelector("#searchBox");
const categoryFilter = document.querySelector("#categoryFilter");
const detailsText = document.querySelector("#detailsText");

let selectedEvent = null;

// -----------------------------
// REGISTER FORM
// -----------------------------

form.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = form.elements["username"].value;
    const email = form.elements["email"].value;

    if (!name || !email.includes("@")) {
        messageBox.textContent = "Invalid details";
        return;
    }

    messageBox.textContent = "Registered successfully!";
    goToBtn.style.display = "block";
});

// -----------------------------
// NAVIGATION BUTTON
// -----------------------------

goToBtn.addEventListener("click", () => {
    page1.classList.remove("active");
    page2.classList.add("active");

    renderEvents(eventList);
});

// -----------------------------
// RENDER EVENTS
// -----------------------------

function renderEvents(list) {
    container.innerHTML = "";

    list.forEach(event => {
        const card = document.createElement("div");
        card.className = "event-card";

        card.innerHTML = `
            <h3>${event.name}</h3>
            <p>${event.category}</p>
            <p>Date: ${event.date}</p>
            <p>Seats: ${event.seats}</p>

            <button class="view-btn" onclick="viewEvent(${event.id})">View</button>
            <button class="reg-btn" onclick="register(${event.id})">Register</button>
        `;

        container.appendChild(card);
    });
}

// -----------------------------
// VIEW DETAILS
// -----------------------------

function viewEvent(id) {
    selectedEvent = eventList.find(e => e.id === id);

    detailsText.innerHTML = `
        <strong>${selectedEvent.name}</strong><br>
        Category: ${selectedEvent.category}<br>
        Date: ${selectedEvent.date}<br>
        Seats: ${selectedEvent.seats}
    `;
}

// -----------------------------
// REGISTER EVENT
// -----------------------------

function register(id) {
    const event = eventList.find(e => e.id === id);

    if (event.seats <= 0) {
        alert("Sold Out");
        return;
    }

    event.seats--;

    renderEvents(eventList);

    if (selectedEvent?.id === id) {
        viewEvent(id);
    }
}

// -----------------------------
// FILTER
// -----------------------------

categoryFilter.addEventListener("change", () => {
    const value = categoryFilter.value;

    const filtered = value === "All"
        ? eventList
        : eventList.filter(e => e.category === value);

    renderEvents(filtered);
});

// -----------------------------
// SEARCH
// -----------------------------

searchBox.addEventListener("input", () => {
    const text = searchBox.value.toLowerCase();

    const filtered = eventList.filter(e =>
        e.name.toLowerCase().includes(text)
    );

    renderEvents(filtered);
});