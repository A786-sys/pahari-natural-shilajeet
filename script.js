const WHATSAPP_NUMBER = "923172747757";

// Mobile Menu Toggle
const menuBtn = document.getElementById("menu-btn");
const mobileMenu = document.getElementById("mobile-menu");
if (menuBtn && mobileMenu) {
  menuBtn.addEventListener("click", () => {
    mobileMenu.classList.toggle("hidden");
  });
}

// Lab Certificate Modal
const labModal = document.getElementById("lab-modal");
const openLabBtn = document.getElementById("open-lab-modal");
const closeLabBtn = document.getElementById("close-lab-modal");

if (openLabBtn && labModal) {
  openLabBtn.addEventListener("click", () => labModal.classList.remove("hidden"));
}
if (closeLabBtn && labModal) {
  closeLabBtn.addEventListener("click", () => labModal.classList.add("hidden"));
}

// FAQ Accordion
document.querySelectorAll(".faq-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const answer = btn.nextElementSibling;
    const icon = btn.querySelector("i");
    answer.classList.toggle("hidden");
    icon.classList.toggle("rotate-180");
  });
});

// Select Package & Scroll to COD Form
function selectPackage(packageName) {
  const selectBox = document.getElementById("cust-package");
  const orderSection = document.getElementById("order-now");
  if (selectBox) {
    selectBox.value = packageName;
  }
  if (orderSection) {
    orderSection.scrollIntoView({ behavior: "smooth" });
  }
}

// COD Form Submit -> Pre-filled WhatsApp Order
const codForm = document.getElementById("cod-form");
if (codForm) {
  codForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("cust-name").value.trim();
    const phone = document.getElementById("cust-phone").value.trim();
    const pkg = document.getElementById("cust-package").value;
    const city = document.getElementById("cust-city").value.trim();
    const address = document.getElementById("cust-address").value.trim();

    const message =
      `*New COD Order — Pahari Natural Shilajeet*%0A%0A` +
      `*Name:* ${encodeURIComponent(name)}%0A` +
      `*Phone:* ${encodeURIComponent(phone)}%0A` +
      `*Package:* ${encodeURIComponent(pkg)}%0A` +
      `*City:* ${encodeURIComponent(city)}%0A` +
      `*Address:* ${encodeURIComponent(address)}%0A%0A` +
      `Please confirm my Cash on Delivery order.`;

    document.getElementById("order-success").classList.remove("hidden");
    window.open(`https://wa.me{WHATSAPP_NUMBER}?text=${message}`, "_blank");
  });
}