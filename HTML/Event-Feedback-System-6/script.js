// onblur - phone validation
function validatePhone() {
    let phone = document.getElementById("phone").value;
    let msg = document.getElementById("phoneMsg");

    if (phone.length !== 10 || isNaN(phone)) {
        msg.innerText = "Enter valid 10-digit number";
    } else {
        msg.innerText = "";
    }
}

// onchange - show event fee
function showFee() {
    let fee = document.getElementById("eventSelect").value;
    let display = document.getElementById("feeDisplay");

    if (fee) {
        display.innerText = "Event Fee: ₹" + fee;
    } else {
        display.innerText = "";
    }
}

// ondblclick - enlarge image
function enlargeImage() {
    let img = document.getElementById("eventImg");

    if (img.classList.contains("big-img")) {
        img.classList.remove("big-img");
    } else {
        img.classList.add("big-img");
    }
}

// key events - character count
function countChars() {
    let text = document.getElementById("feedback").value;
    document.getElementById("charCount").innerText =
        text.length + " characters";
}

// onclick - submit confirmation
function submitForm() {
    document.getElementById("confirmMsg").innerText =
        "Feedback submitted successfully!";
}