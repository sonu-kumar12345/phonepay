// =============================
// PayEase - script.js
// =============================

document.addEventListener("DOMContentLoaded", () => {

    console.log("PayEase Loaded");

    // -----------------------------
    // Add Money Button
    // -----------------------------
    const addMoneyBtn = document.querySelector(".balance-card button");

    let balance = 25450;

    addMoneyBtn.addEventListener("click", () => {

        const amount = prompt("Enter amount to add:");

        if (amount === null) return;

        const value = parseFloat(amount);

        if (isNaN(value) || value <= 0) {
            alert("Please enter a valid amount.");
            return;
        }

        balance += value;

        updateBalance();

        addTransaction("Money Added", value, "credit");

        alert("₹" + value.toFixed(2) + " added successfully!");
    });

    // -----------------------------
    // Update Balance
    // -----------------------------
    function updateBalance() {

        document.querySelector(".balance-card h1").textContent =
            "₹" + balance.toLocaleString("en-IN", {
                minimumFractionDigits: 2
            });
    }

    // -----------------------------
    // Add Transaction
    // -----------------------------
    function addTransaction(title, amount, type) {

        const container = document.querySelector(".transactions");

        const card = document.createElement("div");

        card.className = "transaction";

        card.innerHTML = `
            <div>
                <h3>${title}</h3>
                <small>Just now</small>
            </div>

            <span class="${type}">
                ${type === "credit" ? "+" : "-"} ₹${amount}
            </span>
        `;

        container.appendChild(card);
    }

    // -----------------------------
    // Service Buttons
    // -----------------------------
    const services = document.querySelectorAll(".service");

    services.forEach(service => {

        service.addEventListener("click", () => {

            const text = service.innerText.trim();

            switch (text) {

                case "Scan QR":
                    alert("QR Scanner Coming Soon");
                    break;

                case "Send":
                    sendMoney();
                    break;

                case "Bank":
                    alert("Bank Transfer Module");
                    break;

                case "Recharge":
                    alert("Recharge Module");
                    break;

                case "Electricity":
                    alert("Electricity Bill Payment");
                    break;

                case "Gas":
                    alert("Gas Bill Payment");
                    break;

                case "DTH":
                    alert("DTH Recharge");
                    break;

                case "Cards":
                    alert("Your Saved Cards");
                    break;

                default:
                    alert(text);
            }

        });

    });

    // -----------------------------
    // Send Money
    // -----------------------------
    function sendMoney() {

        const person = prompt("Enter Receiver Name:");

        if (!person) return;

        const amount = prompt("Enter Amount:");

        if (!amount) return;

        const value = parseFloat(amount);

        if (isNaN(value) || value <= 0) {

            alert("Invalid Amount");

            return;
        }

        if (value > balance) {

            alert("Insufficient Balance");

            return;
        }

        balance -= value;

        updateBalance();

        addTransaction(person, value, "debit");

        alert("₹" + value + " Sent to " + person);

    }

    // -----------------------------
    // Bottom Navigation
    // -----------------------------
    const navItems = document.querySelectorAll(".bottom-nav a");

    navItems.forEach(item => {

        item.addEventListener("click", function (e) {

            e.preventDefault();

            navItems.forEach(i => i.classList.remove("active"));

            this.classList.add("active");

            alert(this.innerText + " Page");

        });

    });

    // -----------------------------
    // Profile Picture
    // -----------------------------
    const profile = document.querySelector(".profile img");

    profile.addEventListener("click", () => {

        alert("Profile Page");

    });

    // -----------------------------
    // Animate Balance
    // -----------------------------
    updateBalance();

});