document.addEventListener("DOMContentLoaded", function () {

    // OWNER LOGIN
    const ownerForm = document.getElementById("ownerLoginForm");

    if (ownerForm) {

        ownerForm.addEventListener("submit", function (e) {
            e.preventDefault();

            const username =
                document.getElementById("ownerUsername").value.trim();

            const password =
                document.getElementById("ownerPassword").value;

            if (username === "admin" && password === "admin123") {

                sessionStorage.setItem("ownerLoggedIn", "true");

                window.location.href = "owner-dashboard.html";

            } else {

                document.getElementById("ownerMessage").textContent =
                    "Incorrect owner username or password.";
            }
        });
    }


    // OWNER DASHBOARD
    const dashboard = document.getElementById("ownerDashboard");

    if (dashboard) {

        if (sessionStorage.getItem("ownerLoggedIn") !== "true") {

            window.location.href = "owner-login.html";
            return;
        }

        displayDashboard();
    }

});


// DISPLAY OWNER DASHBOARD
function displayDashboard() {

    const customers = getData("customers") || [];
    const bookings = getData("bookings") || [];

    const totalCustomers = document.getElementById("totalCustomers");
    const totalPhotographers =
        document.getElementById("totalPhotographers");

    const totalBookings = document.getElementById("totalBookings");
    const totalAmount = document.getElementById("totalAmount");

    if (totalCustomers)
        totalCustomers.textContent = customers.length;

    if (totalPhotographers)
        totalPhotographers.textContent = photographers.length;

    if (totalBookings)
        totalBookings.textContent = bookings.length;

    const amount = bookings
        .filter(b => b.status !== "Cancelled")
        .reduce((sum, b) => sum + Number(b.amount || 0), 0);

    if (totalAmount)
        totalAmount.textContent = money(amount);


    // CUSTOMER DETAILS
    const customerList = document.getElementById("customerList");

    if (customerList) {

        customerList.innerHTML = customers.map(c => `
            <tr>
                <td>${safeText(c.name)}</td>
                <td>${safeText(c.email)}</td>
                <td>${safeText(c.phone)}</td>
            </tr>
        `).join("");
    }


    // ALL BOOKING DETAILS
    const bookingList =
        document.getElementById("ownerBookingList");

    if (bookingList) {

        bookingList.innerHTML = bookings.map(b => `

            <tr>
                <td>${safeText(b.id)}</td>

                <td>${safeText(b.customerName)}</td>

                <td>${safeText(b.customerPhone)}</td>

                <td>${safeText(b.photographerName)}</td>

                <td>${safeText(b.packageName)}</td>

                <td>${safeText(b.date)}</td>

                <td>${money(Number(b.amount || 0))}</td>

                <td>${safeText(b.status)}</td>

                <td>
                    <button
                        class="btn"
                        onclick="changeStatus('${String(b.id)}','Confirmed')">
                        Confirm
                    </button>

                    <button
                        class="btn dark"
                        onclick="changeStatus('${String(b.id)}','Cancelled')">
                        Cancel
                    </button>
                </td>

            </tr>

        `).join("");
    }
}


// CHANGE BOOKING STATUS
function changeStatus(id, status) {

    let bookings = getData("bookings") || [];

    let booking = bookings.find(
        b => String(b.id) === String(id)
    );

    if (booking) {

        booking.status = status;

        saveData("bookings", bookings);

        alert("Booking " + status + " successfully!");

        displayDashboard();

    } else {

        alert("Booking not found!");
    }
}


// SAFE TEXT DISPLAY
function safeText(value) {

    return String(value ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}


// OWNER LOGOUT
function ownerLogout() {

    sessionStorage.removeItem("ownerLoggedIn");

    window.location.href = "owner-login.html";
}