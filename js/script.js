// ROHIT HOTEL website interactions and reusable page includes.
const HOTEL_WHATSAPP = "91XXXXXXXXXX";

async function loadInclude(targetId, filePath) {
  const target = document.getElementById(targetId);
  if (!target) return;
  try {
    const response = await fetch(filePath);
    if (!response.ok) throw new Error(`Could not load ${filePath}`);
    target.innerHTML = await response.text();
  } catch (error) {
    console.error(error);
  }
}

function initialiseSite() {
  const menu = document.getElementById("menu");
  const nav = document.getElementById("nav");
  menu?.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menu.setAttribute("aria-expanded", String(open));
  });
  nav?.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    nav.classList.remove("open");
    menu?.setAttribute("aria-expanded", "false");
  }));

  const checkin = document.getElementById("checkin");
  const checkout = document.getElementById("checkout");
  if (checkin && checkout) {
    const now = new Date();
    const today = new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
    checkin.min = today;
    checkout.min = today;
    checkin.addEventListener("change", () => {
      checkout.min = checkin.value;
      if (checkout.value && checkout.value <= checkin.value) checkout.value = "";
    });
  }

  document.getElementById("bookingForm")?.addEventListener("submit", event => {
    event.preventDefault();
    if (HOTEL_WHATSAPP.includes("X")) {
      alert("Please add the hotel's WhatsApp number in js/script.js first.");
      return;
    }
    const checkIn = checkin?.value;
    const checkOut = checkout?.value;
    if (!checkIn || !checkOut || checkOut <= checkIn) {
      alert("Please select valid check-in and check-out dates.");
      return;
    }
    const message = "Hello ROHIT HOTEL, I would like to enquire about a booking.\nRoom: " +
      document.getElementById("room").value + "\nCheck-in: " + checkIn +
      "\nCheck-out: " + checkOut + "\nGuests: " +
      document.getElementById("guests").value +
      "\nPlease share availability and final price.";
    window.open("https://wa.me/" + HOTEL_WHATSAPP + "?text=" + encodeURIComponent(message), "_blank", "noopener");
  });

  document.querySelectorAll("[data-room]").forEach(button => button.addEventListener("click", () => {
    document.getElementById("room").value = button.dataset.room;
    document.getElementById("booking").scrollIntoView({ behavior: "smooth" });
  }));
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
}

Promise.all([
  loadInclude("site-header", "includes/header.html"),
  loadInclude("site-footer", "includes/footer.html")
]).then(initialiseSite);
