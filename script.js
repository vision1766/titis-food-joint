// Titi's Joint WhatsApp ordering and automatic slideshow.
const whatsappNumber = "233504165771";

function sendOrder() {
  const food = document.getElementById("foodChoice").value;
  const quantity = Number(document.getElementById("quantity").value);
  const customer = document.getElementById("customer").value.trim();
  const note = document.getElementById("orderNote").value.trim();
  const fulfilment = document.getElementById("fulfilment").value;
  const location = document.getElementById("orderLocation").value.trim();

  if (!customer) {
    alert("Please enter your name.");
    document.getElementById("customer").focus();
    return;
  }

  if (!Number.isInteger(quantity) || quantity < 1) {
    alert("Please enter a quantity of at least 1.");
    document.getElementById("quantity").focus();
    return;
  }

  if (!fulfilment) {
    alert("Please choose pickup or delivery.");
    document.getElementById("fulfilment").focus();
    return;
  }

  if (fulfilment === "Delivery" && !location) {
    alert("Please enter your delivery location.");
    document.getElementById("orderLocation").focus();
    return;
  }

  const prices = {
    "Oil Rice and Egg": "GH₵15",
    "Oil Rice and Egg, Sausage": "GH₵20",
    "Oil Rice and Egg, Sausage, Conbeef, Sardine and Gizzard": "GH₵35–40",
    "Guy Guy Oil Rice": "GH₵50 and above"
  };

  // Use real newline characters so WhatsApp displays a clean, readable message.
  let message = "Hello Titi's Joint!\n\n";
  message += "I would like to place an order.\n\n";
  message += "Name: " + customer + "\n";
  message += "Meal: " + food + "\n";
  message += "Advertised price: " + (prices[food] || "Please confirm") + "\n";
  message += "Quantity: " + quantity + "\n";
  message += "Order type: " + fulfilment + "\n";

  if (location) {
    message += "Location: " + location + "\n";
  }

  if (note) {
    message += "Additional details: " + note + "\n";
  }

  message += "\nPlease confirm availability, delivery fee (if applicable) and the final total. Thank you.";

  const link = "https://wa.me/" + whatsappNumber + "?text=" + encodeURIComponent(message);
  window.open(link, "_blank", "noopener");
}

// Show the customer when a location is required.
const fulfilmentSelect = document.getElementById("fulfilment");
const locationInput = document.getElementById("orderLocation");
const locationHelp = document.getElementById("locationHelp");

function updateLocationRequirement() {
  const isDelivery = fulfilmentSelect.value === "Delivery";
  locationInput.required = isDelivery;
  locationInput.placeholder = isDelivery
    ? "Enter your delivery area, street or landmark"
    : "Enter your area or pickup instructions (optional)";
  locationHelp.textContent = isDelivery
    ? "Please provide your delivery area, street or a nearby landmark."
    : "For pickup, this field is optional. You can add any useful pickup instructions.";
}
fulfilmentSelect.addEventListener("change", updateLocationRequirement);
updateLocationRequirement();

document.querySelectorAll(".choose-food").forEach(button => {
  button.addEventListener("click", () => {
    document.getElementById("foodChoice").value = button.dataset.food;
    document.getElementById("order").scrollIntoView({ behavior: "smooth" });
  });
});

let currentSlide = 0;
const slides = document.querySelectorAll(".slide");

function showSlide(index) {
  if (!slides.length) return;
  slides.forEach(slide => slide.classList.remove("active"));
  currentSlide = (index + slides.length) % slides.length;
  slides[currentSlide].classList.add("active");
}
function changeSlide(direction) { showSlide(currentSlide + direction); }
if (slides.length > 1) setInterval(() => showSlide(currentSlide + 1), 3000);
