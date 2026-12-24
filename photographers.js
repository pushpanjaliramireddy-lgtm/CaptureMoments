// DISPLAY PHOTOGRAPHERS

const photographerList = document.getElementById("photographerList");

function displayPhotographers() {

    if (!photographerList) return;

    const search = document.getElementById("searchPhotographer")
        .value.toLowerCase();

    const category = document.getElementById("categoryFilter")
        .value.toLowerCase();

    const filtered = photographers.filter(p => {

        const nameMatch = p.name.toLowerCase().includes(search);

        const categoryMatch = category === "all" ||
            p.type.toLowerCase().includes(category);

        return nameMatch && categoryMatch;
    });

    document.getElementById("noPhotographer").textContent =
        filtered.length === 0 ? "No photographers found!" : "";

    photographerList.innerHTML = filtered.map(p => `
        <div class="card">

            <img src="${p.image}" alt="${p.name}">

            <h3>${p.name}</h3>

            <p>${p.type}</p>

            <p>Experience: ${p.experience}</p>

            <p class="price">${money(p.price)}</p>

            <a class="btn"
            href="photographer-details.html?id=${p.id}">
            View Details
            </a>

            <a class="btn"
            href="booking.html?photographer=${p.id}">
            Book Now
            </a>

        </div>
    `).join("");
}


// SEARCH EVENT

if (photographerList) {

    document.getElementById("searchPhotographer")
        .addEventListener("input", displayPhotographers);

    document.getElementById("categoryFilter")
        .addEventListener("change", displayPhotographers);

    displayPhotographers();
}


// PHOTOGRAPHER DETAILS PAGE

const detailsBox = document.getElementById("photographerDetails");

if (detailsBox) {

    const id = Number(
        new URLSearchParams(location.search).get("id")
    );

    const p = photographers.find(item => item.id === id);

    if (p) {

        detailsBox.innerHTML = `
            <div class="card">
                <img src="${p.image}" alt="${p.name}">
                <h2>${p.name}</h2>
                <p>Specialization: ${p.type}</p>
                <p>Experience: ${p.experience}</p>
                <p class="price">${money(p.price)}</p>
                <a class="btn"
                href="booking.html?photographer=${p.id}">
                Book This Photographer
                </a>
            </div>
        `;

    } else {

        detailsBox.textContent = "Photographer not found.";
    }
}