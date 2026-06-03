console.log("Welcome to the Community Portal");

window.onload = () => {

    console.log("Community Portal Loaded");

};

// EVENTS ARRAY

let events = [

    {
        id: 1,
        name: "Music Night Live",
        category: "Music",
        date: "2026-06-10",
        seats: 5,

        image:
        "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?q=80&w=1200&auto=format&fit=crop"
    },

    {
        id: 2,
        name: "Art Workshop",
        category: "Workshop",
        date: "2026-06-14",
        seats: 8,

        image:
        "https://images.unsplash.com/photo-1513364776144-60967b0f800f?q=80&w=1200&auto=format&fit=crop"
    },

    {
        id: 3,
        name: "Tech Meetup",
        category: "Technology",
        date: "2026-07-01",
        seats: 10,

        image:
        "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1200&auto=format&fit=crop"
    },

    {
        id: 4,
        name: "Photography Walk",
        category: "Workshop",
        date: "2026-06-22",
        seats: 6,

        image:
        "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?q=80&w=1200&auto=format&fit=crop"
    }

];

// DOM ELEMENTS

const eventsContainer =
    document.querySelector("#eventsContainer");

const searchBox =
    document.querySelector("#searchBox");

const categoryFilter =
    document.querySelector("#categoryFilter");

// RENDER EVENTS

function renderEvents(eventList) {

    if (!eventsContainer) return;

    eventsContainer.innerHTML = "";

    eventList.forEach((event) => {

        const card =
            document.createElement("div");

        card.className =
            "event-card";

        card.innerHTML = `

            <div
                class="event-image"
                style="background-image:url('${event.image}')"
            >
            </div>

            <div class="event-content">

                <h3>${event.name}</h3>

                <p>
                    <strong>Category:</strong>
                    ${event.category}
                </p>

                <p>
                    <strong>Date:</strong>
                    ${event.date}
                </p>

                <p>
                    <strong>Seats:</strong>
                    ${event.seats}
                </p>

                <div class="event-buttons">

                    <button
                        class="view-btn"
                        onclick="viewDetails(${event.id})"
                    >
                        View Details
                    </button>

                    <button
                        class="register-btn"
                        onclick="goRegister()"
                    >
                        Register
                    </button>

                </div>

            </div>

        `;

        eventsContainer.appendChild(card);

    });

}

// INITIAL RENDER

renderEvents(events);

// SEARCH EVENTS

if (searchBox) {

    searchBox.addEventListener("keyup", () => {

        const text =
            searchBox.value.toLowerCase();

        const filtered =
            events.filter((event) => {

                return event.name
                    .toLowerCase()
                    .includes(text);

            });

        renderEvents(filtered);

    });

}

// FILTER EVENTS

if (categoryFilter) {

    categoryFilter.addEventListener("change", () => {

        const selected =
            categoryFilter.value;

        if (selected === "All") {

            renderEvents(events);

            return;
        }

        const filtered =
            events.filter((event) => {

                return event.category === selected;

            });

        renderEvents(filtered);

    });

}

// VIEW DETAILS

function viewDetails(id) {

    localStorage.setItem(
        "selectedEvent",
        id
    );

    window.location.href =
        "details.html";

}

// GO REGISTER

function goRegister() {

    window.location.href =
        "register.html";

}

// DETAILS PAGE

const detailsName =
    document.querySelector("#detailsName");

const detailsCategory =
    document.querySelector("#detailsCategory");

const detailsDate =
    document.querySelector("#detailsDate");

const detailsSeats =
    document.querySelector("#detailsSeats");

const detailsImage =
    document.querySelector("#detailsImage");

// LOAD EVENT DETAILS

function loadEventDetails() {

    if (!detailsName) return;

    const selectedId =
        localStorage.getItem("selectedEvent");

    const selectedEvent =
        events.find((event) => {

            return event.id == selectedId;

        });

    if (!selectedEvent) return;

    detailsName.textContent =
        selectedEvent.name;

    detailsCategory.innerHTML =
        `<strong>Category:</strong>
        ${selectedEvent.category}`;

    detailsDate.innerHTML =
        `<strong>Date:</strong>
        ${selectedEvent.date}`;

    detailsSeats.innerHTML =
        `<strong>Available Seats:</strong>
        ${selectedEvent.seats}`;

    detailsImage.style.backgroundImage =
        `url('${selectedEvent.image}')`;

}

loadEventDetails();

// BACK BUTTON

function goBack() {

    window.location.href =
        "events.html";

}

// REGISTER PAGE

const registerForm =
    document.querySelector("#registerForm");

const eventSelect =
    document.querySelector("#eventSelect");

const formMessage =
    document.querySelector("#formMessage");

const loadingSpinner =
    document.querySelector("#loadingSpinner");

// LOAD EVENT OPTIONS

function loadEventOptions() {

    if (!eventSelect) return;

    events.forEach((event) => {

        const option =
            document.createElement("option");

        option.value =
            event.name;

        option.textContent =
            event.name;

        eventSelect.appendChild(option);

    });

}

loadEventOptions();

// FORM SUBMIT

if (registerForm) {

    registerForm.addEventListener(

        "submit",

        async function(event) {

            event.preventDefault();

            const username =
                registerForm.elements["username"].value;

            const email =
                registerForm.elements["email"].value;

            const selectedEvent =
                registerForm.elements["selectedEvent"].value;

            const nameError =
                document.querySelector("#nameError");

            const emailError =
                document.querySelector("#emailError");

            const eventError =
                document.querySelector("#eventError");

            nameError.textContent = "";
            emailError.textContent = "";
            eventError.textContent = "";

            let isValid = true;

            if (username.trim() === "") {

                nameError.textContent =
                    "Name is required";

                isValid = false;
            }

            if (!email.includes("@")) {

                emailError.textContent =
                    "Enter valid email";

                isValid = false;
            }

            if (selectedEvent === "") {

                eventError.textContent =
                    "Select event";

                isValid = false;
            }

            if (!isValid) return;

            loadingSpinner.classList.remove(
                "hidden"
            );

            formMessage.textContent = "";

            const userData = {

                username,
                email,
                selectedEvent

            };

            try {

                const response =
                    await fetch(

                    "https://jsonplaceholder.typicode.com/posts",

                    {
                        method: "POST",

                        headers: {
                            "Content-Type":
                            "application/json"
                        },

                        body:
                        JSON.stringify(userData)
                    }

                );

                setTimeout(() => {

                    loadingSpinner.classList.add(
                        "hidden"
                    );

                    if (response.ok) {

                        formMessage.textContent =
                            "Registration Successful";

                        formMessage.style.color =
                            "green";

                        registerForm.reset();

                    }

                    else {

                        formMessage.textContent =
                            "Registration Failed";

                        formMessage.style.color =
                            "red";
                    }

                }, 1500);

            }

            catch(error) {

                loadingSpinner.classList.add(
                    "hidden"
                );

                formMessage.textContent =
                    "Server Error";

                formMessage.style.color =
                    "red";

                console.log(error);

            }

        }

    );

}