console.log("Welcome to the Community Portal");

// ----------------------
// EVENT DATA
// ----------------------

let events = [
    { id: 1, name: "Music Night Live", category: "Music", date: "2026-06-10", seats: 5 },
    { id: 2, name: "Art & Craft Workshop", category: "Workshop", date: "2026-06-01", seats: 3 },
    { id: 3, name: "Tech Meetup AI Basics", category: "Technology", date: "2026-07-01", seats: 10 },
    { id: 4, name: "Photography Walk", category: "Workshop", date: "2026-06-15", seats: 8 },
    { id: 5, name: "Coding Bootcamp", category: "Technology", date: "2026-06-20", seats: 12 },
    { id: 6, name: "Classical Dance Evening", category: "Music", date: "2026-06-25", seats: 6 },
    { id: 7, name: "Startup Pitch Event", category: "Technology", date: "2026-06-30", seats: 15 },
    { id: 8, name: "Street Food Festival", category: "Music", date: "2026-06-18", seats: 20 }
];

// ----------------------
// DOM ELEMENTS
// ----------------------

const container = document.getElementById("eventContainer");
const filter = document.getElementById("categoryFilter");

// ----------------------
// LOAD CATEGORIES DYNAMICALLY
// ----------------------

function loadCategories() {
    const categories = ["all"];

    events.forEach(e => {
        if (!categories.includes(e.category)) {
            categories.push(e.category);
        }
    });

    filter.innerHTML = "";

    categories.forEach(cat => {
        const option = document.createElement("option");
        option.value = cat;
        option.textContent = cat === "all" ? "All Events" : cat;
        filter.appendChild(option);
    });
}

// ----------------------
// DISPLAY EVENTS
// ----------------------

function displayEvents(list) {
    container.innerHTML = "";

    list.forEach(event => {
        const card = document.createElement("div");
        card.className = "card";

        card.innerHTML = `
            <h3>${event.name}</h3>
            <p><b>Category:</b> ${event.category}</p>
            <p><b>Date:</b> ${event.date}</p>
            <p><b>Seats:</b> ${event.seats}</p>
            <button onclick="register(${event.id})">Register</button>
        `;

        container.appendChild(card);
    });
}

// ----------------------
// REGISTER FUNCTION
// ----------------------

function register(id) {
    const event = events.find(e => e.id === id);

    try {
        if (!event) throw new Error("Event not found");

        if (event.seats <= 0) {
            alert("No seats available");
            return;
        }

        event.seats--;
        alert(`Registered for ${event.name}`);

        applyFilter();

    } catch (err) {
        console.log(err.message);
    }
}

// ----------------------
// FILTER FUNCTION
// ----------------------

function applyFilter() {
    const value = filter.value;

    if (value === "all") {
        displayEvents(events);
    } else {
        const filtered = events.filter(e => e.category === value);
        displayEvents(filtered);
    }
}

// ----------------------
// EVENTS
// ----------------------

filter.addEventListener("change", applyFilter);

// ----------------------
// INIT
// ----------------------

loadCategories();
filter.value = "all";
displayEvents(events);