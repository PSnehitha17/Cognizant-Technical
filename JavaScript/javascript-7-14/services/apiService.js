function fetchEvents() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(eventsData);
        }, 1000);
    });
}

function postRegistration(userData) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (userData.email.includes("@")) {
                resolve("Success");
            } else {
                reject("Invalid email");
            }
        }, 1000);
    });
}