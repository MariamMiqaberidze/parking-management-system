
// Parking settings

let totalSpaces = 20;
let cars = JSON.parse(localStorage.getItem("parkedCars")) || [];


// HTML elements

let carNumber = document.getElementById("carNumber");
let removeCarNumber = document.getElementById("removeCarNumber");

let addCarForm = document.getElementById("addCarForm");
let removeCarForm = document.getElementById("removeCarForm");

let totalSpacesElement = document.getElementById("totalSpaces");
let availableSpacesElement = document.getElementById("availableSpaces");
let occupiedSpacesElement = document.getElementById("occupiedSpaces");

let carsList = document.getElementById("carsList");
let carsCount = document.getElementById("carsCount");
let emptyMessage = document.getElementById("emptyMessage");
let message = document.getElementById("message");


// Save cars in localStorage

function saveCars() {
    localStorage.setItem("parkedCars", JSON.stringify(cars));
}


// Show message

function showMessage(text, type) {
    message.textContent = text;
    message.className = "message " + type;
}


// Update parking information

function updateParkingStatus() {

    let occupiedSpaces = cars.length;
    let availableSpaces = totalSpaces - occupiedSpaces;

    totalSpacesElement.textContent = totalSpaces;
    occupiedSpacesElement.textContent = occupiedSpaces;
    availableSpacesElement.textContent = availableSpaces;

    carsCount.textContent = cars.length + " Vehicles";

}


// Display parked cars

function displayCars() {

    carsList.innerHTML = "";

    if (cars.length === 0) {
        emptyMessage.style.display = "block";
    } else {
        emptyMessage.style.display = "none";
    }

    cars.forEach(function(car) {

        let li = document.createElement("li");

        let carLabel = document.createElement("div");
        carLabel.className = "car-label";

        let carIcon = document.createElement("span");
        carIcon.className = "car-icon";
        carIcon.textContent = "P";

        let carText = document.createElement("span");
        carText.textContent = car;

        let badge = document.createElement("span");
        badge.className = "parked-badge";
        badge.textContent = "Parked";

        carLabel.appendChild(carIcon);
        carLabel.appendChild(carText);

        li.appendChild(carLabel);
        li.appendChild(badge);

        carsList.appendChild(li);

    });

}


// Add a vehicle

addCarForm.addEventListener("submit", function(event) {

    event.preventDefault();

    let number = carNumber.value.trim().toUpperCase();

    if (number === "") {
        showMessage("Please enter a vehicle number!", "error");
    }

    else if (cars.includes(number)) {
        showMessage("This vehicle is already parked!", "error");
    }

    else if (cars.length >= totalSpaces) {
        showMessage("Parking is full!", "error");
    }

    else {

        cars.push(number);

        saveCars();

        updateParkingStatus();
        displayCars();

        carNumber.value = "";

        showMessage("Vehicle added successfully!", "success");

    }

});


// Remove a vehicle

removeCarForm.addEventListener("submit", function(event) {

    event.preventDefault();

    let number = removeCarNumber.value.trim().toUpperCase();

    if (number === "") {
        showMessage("Please enter a vehicle number!", "error");
    }

    else if (!cars.includes(number)) {
        showMessage("Vehicle not found!", "error");
    }

    else {

        cars = cars.filter(function(car) {
            return car !== number;
        });

        saveCars();

        updateParkingStatus();
        displayCars();

        removeCarNumber.value = "";

        showMessage("Vehicle removed successfully!", "success");

    }

});


// Initial page setup

updateParkingStatus();
displayCars();
