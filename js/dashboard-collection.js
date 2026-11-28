document.addEventListener("DOMContentLoaded", () => {

    const grid = document.querySelector(".car-grid");

    if (!grid || typeof cars === "undefined") return;

    grid.innerHTML = cars.map((car, index) => `
        <a class="car-card"
           href="car-${car.id}.html"
           aria-label="Explore ${car.name}">

            <div class="car-image">

                <img src="${car.image}"
                     alt="${car.name}"
                     loading="lazy">

                <span class="car-category">
                    ${car.category}
                </span>

                <span class="car-number">
                    ${String(index + 1).padStart(2, "0")}
                </span>

            </div>

            <div class="car-details">

                <span class="car-brand">
                    ${car.brand}
                </span>

                <h3>${car.name}</h3>

                <div class="car-specs">
                    <span>${car.transmission}</span>
                    <span>${car.seats} Seats</span>
                    <span>${car.fuel}</span>
                </div>

                <div class="car-card-bottom">

                    <div class="car-price">
                        ${formatPrice(car.price)}
                        <small>/ day</small>
                    </div>

                    <span class="car-arrow">
                        <i data-lucide="arrow-up-right"></i>
                    </span>

                </div>

            </div>

        </a>
    `).join("");

    if (window.lucide) {
        lucide.createIcons();
    }

});
