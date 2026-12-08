const API_BASE_URL = "http://localhost:5000/api";

const PRICES = {
        "Basic Wash (Quick Rinse & Exterior Clean)": 199,
        "Gold Wash (Interior + Exterior + Vacuum)": 399,
        "Platinum Detail (Full Detailing + Protection)": 999,
      };

      const VEHICLE_MULTIPLIER = {
        Sedan: 1.0,
        SUV: 1.0,
        Luxury: 1.5,
      };

      function formatINR(amount) {
        const rounded = Math.round(amount);
        try {
          return new Intl.NumberFormat("en-IN", {
            style: "currency",
            currency: "INR",
            maximumFractionDigits: 0,
          }).format(rounded);
        } catch {
          return "₹" + rounded.toString();
        }
      }

      function getSelectedVehicle() {
        const el = document.querySelector('input[name="vehicleType"]:checked');
        return el ? el.value : "Sedan";
      }

      function getSelectedPlan() {
        const el = document.getElementById("plan");
        return el.value;
      }

      function calculateTotal() {
        const plan = getSelectedPlan();
        const vehicle = getSelectedVehicle();
        const base = PRICES[plan] ?? 999;
        const mult = VEHICLE_MULTIPLIER[vehicle] ?? 1.0;
        return base * mult;
      }

      function updateTotalUI() {
        document.getElementById("estimatedTotal").textContent = formatINR(calculateTotal());
      }

      function showToast(message) {
        const el = document.getElementById("wmrToast");
        document.getElementById("wmrToastBody").textContent = message;
        const t = bootstrap.Toast.getOrCreateInstance(el, { delay: 2600 });
        t.show();
      }

      function setMinDateToday() {
        const dateInput = document.getElementById("date");
        const today = new Date();
        const yyyy = today.getFullYear();
        const mm = String(today.getMonth() + 1).padStart(2, "0");
        const dd = String(today.getDate()).padStart(2, "0");
        dateInput.min = `${yyyy}-${mm}-${dd}`;
      }

function saveBooking(booking) {
        const key = "washmyride_bookings";
        const raw = localStorage.getItem(key);
        const arr = raw ? JSON.parse(raw) : [];
        arr.unshift(booking);
        localStorage.setItem(key, JSON.stringify(arr));
}

async function createBookingOnServer(payload) {
  const response = await fetch(`${API_BASE_URL}/bookings/add`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  const result = await response.json();
  if (!response.ok) {
    throw new Error(result.message || "Failed to create booking");
  }

  return result;
}

      function initVehicleCards() {
        const cards = Array.from(document.querySelectorAll(".vehicle-choice"));
        for (const card of cards) {
          card.addEventListener("click", () => {
            const input = card.querySelector("input");
            if (input) input.checked = true;
            for (const c of cards) c.classList.remove("is-active");
            card.classList.add("is-active");
            updateTotalUI();
          });
        }

        const radios = Array.from(document.querySelectorAll('input[name="vehicleType"]'));
        for (const r of radios) {
          r.addEventListener("change", () => {
            for (const c of cards) c.classList.remove("is-active");
            const active = cards.find((c) => c.dataset.vehicle === r.value);
            if (active) active.classList.add("is-active");
            updateTotalUI();
          });
        }
      }

      function initPlanListener() {
        document.getElementById("plan").addEventListener("change", updateTotalUI);
      }

      function initForm() {
        const form = document.getElementById("bookingForm");

        form.addEventListener("submit", async (e) => {
          e.preventDefault();
          e.stopPropagation();

          if (!form.checkValidity()) {
            form.classList.add("was-validated");
            showToast("Please fill all required fields.");
            return;
          }

          const booking = {
            id: "BKG-" + Date.now().toString(36).toUpperCase(),
            createdAt: new Date().toISOString(),
            fullName: document.getElementById("fullName").value.trim(),
            email: document.getElementById("email").value.trim().toLowerCase(),
            phone: document.getElementById("phone").value.trim(),
            vehicleType: getSelectedVehicle(),
            serviceCenter: document.getElementById("serviceCenter").value,
            plan: getSelectedPlan(),
            date: document.getElementById("date").value,
            timeSlot: document.getElementById("timeSlot").value,
            total: Math.round(calculateTotal()),
            currency: "INR",
            status: "Confirmed",
          };

          const bookingPayload = {
            name: booking.fullName,
            email: booking.email,
            service: booking.plan,
            date: booking.date,
            time: booking.timeSlot,
          };

          try {
            await createBookingOnServer(bookingPayload);
            saveBooking(booking);
            showToast(`Booking confirmed. Total: ${formatINR(booking.total)}`);
          } catch (error) {
            showToast(error.message || "Could not connect to backend.");
            return;
          }

          form.reset();
          form.classList.remove("was-validated");

          document.querySelector('input[name="vehicleType"][value="Sedan"]').checked = true;
          for (const c of document.querySelectorAll(".vehicle-choice")) c.classList.remove("is-active");
          const sedanCard = document.querySelector('.vehicle-choice[data-vehicle="Sedan"]');
          if (sedanCard) sedanCard.classList.add("is-active");

          document.getElementById("plan").value = "Basic Wash (Quick Rinse & Exterior Clean)";
          document.getElementById("serviceCenter").value = "URBAN AUTO CARE";
          document.getElementById("timeSlot").value = "";
          setMinDateToday();
          updateTotalUI();
        });
      }

      setMinDateToday();
      initVehicleCards();
      initPlanListener();
      initForm();
      updateTotalUI();