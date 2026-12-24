// CaptureMoments common data

const photographers = [
    {
        id: 1,
        name: "Rahul Photography",
        type: "Wedding Photographer",
        experience: "5 Years",
        price: 15000,
        image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=500"
    },
    {
        id: 2,
        name: "Priya Clicks",
        type: "Portrait Photographer",
        experience: "4 Years",
        price: 10000,
        image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=500"
    },
    {
        id: 3,
        name: "Kiran Studios",
        type: "Event Photographer",
        experience: "6 Years",
        price: 12000,
        image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=500"
    },
    {
        id: 4,
        name: "Sneha Photography",
        type: "Candid Photographer",
        experience: "3 Years",
        price: 8000,
        image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=500"
    }
];

const packages = [
    {name:"Basic Package", price:5000, duration:"3 Hours"},
    {name:"Standard Package", price:10000, duration:"6 Hours"},
    {name:"Premium Package", price:15000, duration:"Full Day"},
    {name:"Pre-Wedding", price:8000, duration:"Photoshoot"}
];

function getData(key) {
    return JSON.parse(localStorage.getItem(key) || "[]");
}

function saveData(key, data) {
    localStorage.setItem(key, JSON.stringify(data));
}

function currentCustomer() {
    return JSON.parse(localStorage.getItem("loggedCustomer") || "null");
}

function money(amount) {
    return "₹" + Number(amount).toLocaleString("en-IN");
}

// Home page display

const homePhotographers = document.getElementById("homePhotographers");

if (homePhotographers) {
    homePhotographers.innerHTML = photographers.map(p => `
        <div class="card">
            <img src="${p.image}" alt="${p.name}">
            <h3>${p.name}</h3>
            <p>${p.type}</p>
            <p>Experience: ${p.experience}</p>
            <p class="price">${money(p.price)}</p>
            <a class="btn" href="photographers.html">View Details</a>
        </div>
    `).join("");
}

const homePackages = document.getElementById("homePackages");

if (homePackages) {
    homePackages.innerHTML = packages.map(p => `
        <div class="package-card">
            <h3>${p.name}</h3>
            <p class="price">${money(p.price)}</p>
            <p>${p.duration}</p>
            <a class="btn" href="booking.html">Book Now</a>
        </div>
    `).join("");
}