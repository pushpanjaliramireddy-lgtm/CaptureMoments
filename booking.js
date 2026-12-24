const photographerSelect = document.getElementById("photographerSelect");
const packageSelect = document.getElementById("packageSelect");
const bookingForm = document.getElementById("bookingForm");

if (photographerSelect) {
    photographerSelect.innerHTML += photographers.map(p =>
        `<option value="${p.id}">${p.name} - ${money(p.price)}</option>`
    ).join("");

    packageSelect.innerHTML += packages.map((p,i) =>
        `<option value="${i}">${p.name} - ${money(p.price)}</option>`
    ).join("");

    const params = new URLSearchParams(location.search);
    if (params.has("photographer")) {
        photographerSelect.value = params.get("photographer");
    }
    if (params.has("package")) {
        packageSelect.value = params.get("package");
    }
}

function updateAmount() {
    if (!photographerSelect) return;

    const p = photographers.find(x => x.id === Number(photographerSelect.value));
    const pack = packages[Number(packageSelect.value)];

    const amount = p && pack ? pack.price : 0;
    document.getElementById("bookingAmount").textContent = money(amount);
}

if (photographerSelect) {
    photographerSelect.addEventListener("change", updateAmount);
    packageSelect.addEventListener("change", updateAmount);
    updateAmount();
}

if (bookingForm) {
    bookingForm.addEventListener("submit", function(e) {
        e.preventDefault();

        const customer = currentCustomer();

        if (!customer) {
            alert("Please login before booking.");
            location.href = "login.html";
            return;
        }

        const name = document.getElementById("customerName").value.trim();
        const email = document.getElementById("customerEmail").value.trim();
        const phone = document.getElementById("customerPhone").value;
        const photographer = photographers.find(p =>
            p.id === Number(photographerSelect.value)
        );
        const pack = packages[Number(packageSelect.value)];

        if (!photographer || !pack) {
            alert("Please select photographer and package.");
            return;
        }

        const date = document.getElementById("bookingDate").value;

        if (date < new Date().toISOString().split("T")[0]) {
            alert("Please select a future date.");
            return;
        }

        let bookings = getData("bookings");

        // Prevent same photographer being booked at the same date and time
        const conflict = bookings.some(b =>
            b.photographerId === photographer.id &&
            b.date === date &&
            b.time === document.getElementById("bookingTime").value &&
            b.status !== "Cancelled"
        );

        if (conflict) {
            alert("This photographer is already booked at that date and time.");
            return;
        }

        const booking = {
            id: Date.now(),
            customerName: name,
            customerEmail: email,
            customerPhone: phone,
            photographerId: photographer.id,
            photographerName: photographer.name,
            event: document.getElementById("eventType").value,
            packageName: pack.name,
            date: date,
            time: document.getElementById("bookingTime").value,
            amount: pack.price,
            status: "Pending"
        };

        bookings.push(booking);
        saveData("bookings", bookings);

        localStorage.setItem("lastBooking", JSON.stringify(booking));

        location.href = "confirmation.html";
    });
}