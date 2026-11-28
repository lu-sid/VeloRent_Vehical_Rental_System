document.addEventListener("DOMContentLoaded", () => {
    const carId = document.body.dataset.carId;
    const car = cars.find(item => item.id === carId);

    if (!car) {
        document.querySelector("main").innerHTML = "<h2>Vehicle not found.</h2>";
        return;
    }

    document.title = `${car.name} | VeloRent`;

    document.getElementById("car-hero-image").src = car.image;
    document.getElementById("car-hero-image").alt = car.name;
    document.getElementById("car-category").textContent = car.category;
    document.getElementById("car-name").textContent = car.name;
    document.getElementById("car-description").textContent = car.description;
    document.getElementById("car-price").textContent = formatPrice(car.price);

    const specifications = [
        ["Model year", car.year],
        ["Engine", car.engine],
        ["Power", car.power],
        ["0–100 km/h", car.acceleration],
        ["Transmission", car.transmission],
        ["Fuel type", car.fuel],
        ["Seating", `${car.seats} passengers`],
        ["Category", car.category]
    ];

    document.getElementById("car-specifications").innerHTML =
        specifications.map(([label, value]) => `
            <div class="spec-item">
                <span>${label}</span>
                <strong>${value}</strong>
            </div>
        `).join("");

    document.getElementById("rent-car-button").href =
        `rentals.html?vehicle=${encodeURIComponent(car.name)}`;
});
