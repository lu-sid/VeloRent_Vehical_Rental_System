const cars = [
    {
        id: "porsche-911",
        name: "Porsche 911 Carrera",
        brand: "Porsche",
        category: "Sports Coupe",
        price: 18500,
        image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1600&q=85",
        year: 2025,
        seats: 2,
        transmission: "Automatic",
        fuel: "Petrol",
        engine: "3.0L Twin-Turbo Flat-6",
        power: "388 HP",
        acceleration: "4.1 seconds",
        description: "An icon of automotive engineering. The Porsche 911 Carrera combines timeless design, precision handling and exhilarating performance into one unforgettable driving experience."
    },
    {
        id: "mercedes-amg",
        name: "Mercedes-AMG GT",
        brand: "Mercedes-Benz",
        category: "Luxury Sports",
        price: 22000,
        image: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=1600&q=85",
        year: 2025,
        seats: 2,
        transmission: "Automatic",
        fuel: "Petrol",
        engine: "4.0L V8 Biturbo",
        power: "577 HP",
        acceleration: "3.2 seconds",
        description: "A striking grand tourer with unmistakable AMG character. Experience handcrafted luxury, a commanding V8 soundtrack and extraordinary road presence."
    },
    {
        id: "bmw-m4",
        name: "BMW M4 Competition",
        brand: "BMW",
        category: "Performance Coupe",
        price: 16000,
        image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1600&q=85",
        year: 2025,
        seats: 4,
        transmission: "Automatic",
        fuel: "Petrol",
        engine: "3.0L Twin-Turbo Inline-6",
        power: "503 HP",
        acceleration: "3.8 seconds",
        description: "Precision meets attitude. The M4 Competition delivers motorsport-inspired engineering, aggressive styling and an engaging driving experience."
    },
    {
        id: "range-rover",
        name: "Range Rover Sport",
        brand: "Land Rover",
        category: "Luxury SUV",
        price: 19000,
        image: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=1600&q=85",
        year: 2025,
        seats: 5,
        transmission: "Automatic",
        fuel: "Petrol",
        engine: "3.0L Inline-6",
        power: "395 HP",
        acceleration: "5.7 seconds",
        description: "A sophisticated expression of modern luxury. The Range Rover Sport brings together refined interiors, effortless comfort and confident capability."
    },
    {
        id: "audi-r8",
        name: "Audi R8 V10",
        brand: "Audi",
        category: "Supercar",
        price: 28000,
        image: "https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?auto=format&fit=crop&w=1600&q=85",
        year: 2024,
        seats: 2,
        transmission: "Automatic",
        fuel: "Petrol",
        engine: "5.2L Naturally Aspirated V10",
        power: "602 HP",
        acceleration: "3.1 seconds",
        description: "A naturally aspirated V10 masterpiece. The Audi R8 offers dramatic performance, unmistakable styling and an experience built around pure driving excitement."
    },
    {
        id: "mustang-gt",
        name: "Ford Mustang GT",
        brand: "Ford",
        category: "Muscle Car",
        price: 12500,
        image: "https://images.unsplash.com/photo-1584345604476-8ec5e12e42dd?auto=format&fit=crop&w=1600&q=85",
        year: 2025,
        seats: 4,
        transmission: "Automatic",
        fuel: "Petrol",
        engine: "5.0L V8",
        power: "486 HP",
        acceleration: "4.2 seconds",
        description: "An American classic with unmistakable character. The Mustang GT pairs muscular V8 performance with a bold silhouette and an unmistakable presence."
    },
    {
        id: "jaguar-ftype",
        name: "Jaguar F-Type",
        brand: "Jaguar",
        category: "Luxury Sports Coupe",
        price: 17500,
        image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1600&q=85",
        year: 2024,
        seats: 2,
        transmission: "Automatic",
        fuel: "Petrol",
        engine: "5.0L Supercharged V8",
        power: "444 HP",
        acceleration: "4.4 seconds",
        description: "British elegance with a sporting soul. The Jaguar F-Type blends sculpted design, a beautifully appointed cabin and thrilling performance."
    },
    {
        id: "lamborghini-huracan",
        name: "Lamborghini Huracán",
        brand: "Lamborghini",
        category: "Supercar",
        price: 45000,
        image: "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=1600&q=85",
        year: 2024,
        seats: 2,
        transmission: "Automatic",
        fuel: "Petrol",
        engine: "5.2L Naturally Aspirated V10",
        power: "631 HP",
        acceleration: "2.9 seconds",
        description: "Uncompromising Italian performance. The Huracán is an extraordinary supercar with dramatic proportions, a powerful V10 and an unforgettable presence."
    }
];

function formatPrice(price) {
    return "₹" + price.toLocaleString("en-IN");
}

function renderFleet() {
    const fleet = document.getElementById("velorent-fleet");
    if (!fleet) return;

    fleet.innerHTML = cars.map(car => `
        <a class="fleet-card" href="car-${car.id}.html">
            <div class="fleet-image">
                <img src="${car.image}" alt="${car.name}" loading="lazy">
                <span class="fleet-category">${car.category}</span>
            </div>
            <div class="fleet-info">
                <span class="fleet-brand">${car.brand} · ${car.year}</span>
                <h3>${car.name}</h3>
                <div class="fleet-bottom">
                    <span class="fleet-price">${formatPrice(car.price)} <small>/ day</small></span>
                    <span class="fleet-arrow">↗</span>
                </div>
            </div>
        </a>
    `).join("");
}

document.addEventListener("DOMContentLoaded", renderFleet);
