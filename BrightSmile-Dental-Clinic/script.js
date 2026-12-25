const CLINIC_WHATSAPP = "918983472076";

function getLocalDateString(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function formatAppointmentDate(dateString) {
  const [year, month, day] = dateString.split("-");
  return `${day}/${month}/${year}`;
}

function initialiseWebsite() {
  const form = document.getElementById("appointmentForm");
  const menuBtn = document.getElementById("menuBtn");
  const nav = document.getElementById("nav");
  const dateInput = document.getElementById("appointmentDate");
  const error = document.getElementById("formError");
  const submitButton = form?.querySelector("button[type='submit']");

  if (!form || !menuBtn || !nav || !dateInput || !error) return;

  document.getElementById("year").textContent = new Date().getFullYear();

  menuBtn.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    menuBtn.textContent = isOpen ? "✕" : "☰";
    menuBtn.setAttribute("aria-expanded", String(isOpen));
    menuBtn.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
  });

  nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuBtn.textContent = "☰";
    menuBtn.setAttribute("aria-expanded", "false");
    menuBtn.setAttribute("aria-label", "Open menu");
  }));

  const todayString = getLocalDateString();
  dateInput.min = todayString;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    error.textContent = "";

    const name = document.getElementById("patientName").value.trim();
    const mobile = document.getElementById("patientMobile").value.replace(/\s+/g, "");
    const date = dateInput.value;
    const treatment = document.getElementById("treatment").value;
    const extra = document.getElementById("extraMessage").value.trim();

    if (!name || !mobile || !date || !treatment) {
      error.textContent = "Please fill in all four required fields.";
      return;
    }
    if (!/^[6-9]\d{9}$/.test(mobile)) {
      error.textContent = "Please enter a valid 10-digit Indian mobile number.";
      return;
    }
    if (date < todayString) {
      error.textContent = "Please choose today or a future date.";
      return;
    }

    const message = [
      "Hello BrightSmile Dental Clinic!",
      "",
      "I would like to request an appointment.",
      "",
      `Patient Name: ${name}`,
      `Mobile Number: ${mobile}`,
      `Appointment Date: ${formatAppointmentDate(date)}`,
      `Treatment: ${treatment}`,
      extra ? `Additional Message: ${extra}` : "",
      "",
      "Please let me know the available appointment time."
    ].filter((line, index, lines) => line !== "" || (index > 0 && lines[index - 1] !== "")).join("\n");

    // Important: this must be a plain URL. Do not use Markdown link syntax here.
    const whatsappURL = `https://wa.me/${CLINIC_WHATSAPP}?text=${encodeURIComponent(message)}`;
    submitButton.disabled = true;
    submitButton.textContent = "Opening WhatsApp…";
    window.location.assign(whatsappURL);
  });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initialiseWebsite, { once: true });
} else {
  initialiseWebsite();
}
