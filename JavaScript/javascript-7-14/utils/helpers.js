function filterByCategory(list, category) {
    if (category === "All") return list;
    return list.filter(event => event.category === category);
}

function searchEvents(list, text) {
    return list.filter(event =>
        event.name.toLowerCase().includes(text.toLowerCase())
    );
}

function validateForm(name, email) {
    return name && email.includes("@");
}