// Interactive filtering, booking pre-fill, WhatsApp handoff, and FAQ accordion

document.addEventListener("DOMContentLoaded", () => {
  const filterButtons = document.querySelectorAll(".tab-btn");
  const treatmentCards = document.querySelectorAll(".treatment-card");
  const treatmentSelect = document.getElementById("treatmentSelect");
  const bookButtons = document.querySelectorAll(".card-link[data-treatment]");
  const bookingForm = document.getElementById("bookingForm");
  const bookingFeedback = document.getElementById("bookingFeedback");
  const faqItems = document.querySelectorAll(".faq-item");

  // 1. Treatment category filter
  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const category = btn.dataset.filter;

      filterButtons.forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");

      treatmentCards.forEach((card) => {
        const matches = category === "all" || card.dataset.category === category;
        card.classList.toggle("hidden", !matches);
      });
    });
  });

  // 2. Card "Book Consultation ->" pre-selects treatment & scrolls to booking form
  bookButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const treatment = btn.dataset.treatment;
      if (treatmentSelect && treatment) {
        treatmentSelect.value = treatment;
      }
      const bookSection = document.getElementById("book");
      if (bookSection) {
        bookSection.scrollIntoView({ behavior: "smooth", block: "start" });
      }
      const nameInput = document.getElementById("patientName");
      if (nameInput) {
        setTimeout(() => nameInput.focus(), 350);
      }
    });
  });

  // 3. Appointment form -> WhatsApp message composer + instant confirmation
  if (bookingForm) {
    bookingForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const name = document.getElementById("patientName").value.trim();
      const phone = document.getElementById("patientPhone").value.trim();
      const treatment = treatmentSelect.value;
      const preferredTime = document.getElementById("preferredTime").value;
      const notes = document.getElementById("notes").value.trim();

      if (!name || !phone) {
        return;
      }

      const messageLines = [
        "Hello Belle' Skin Care & Laser Clinic,",
        `I would like to book an appointment with Dr. Vaishali Nahata.`,
        `Name: ${name}`,
        `Phone: ${phone}`,
        `Concern: ${treatment}`,
        `Preferred Slot: ${preferredTime}`,
      ];
      if (notes) {
        messageLines.push(`Note: ${notes}`);
      }

      const whatsappUrl = `https://wa.me/919146268240?text=${encodeURIComponent(
        messageLines.join("\n")
      )}`;

      if (bookingFeedback) {
        bookingFeedback.innerHTML = `
          <strong>Appointment message ready for ${escapeHtml(name)}.</strong><br />
          Concern: <em>${escapeHtml(treatment)}</em> (${escapeHtml(preferredTime)}).<br />
          <a href="${whatsappUrl}" target="_blank" rel="noopener noreferrer" style="text-decoration: underline; font-weight: 700;">
            Click here if WhatsApp did not open automatically &rarr;
          </a>
        `;
        bookingFeedback.classList.add("visible");
      }

      window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    });
  }

  // 4. FAQ accordion
  faqItems.forEach((item) => {
    const trigger = item.querySelector(".faq-trigger");
    if (!trigger) return;

    trigger.addEventListener("click", () => {
      const isOpen = item.classList.contains("open");
      faqItems.forEach((other) => {
        other.classList.remove("open");
        const otherTrigger = other.querySelector(".faq-trigger");
        if (otherTrigger) otherTrigger.setAttribute("aria-expanded", "false");
      });

      if (!isOpen) {
        item.classList.add("open");
        trigger.setAttribute("aria-expanded", "true");
      }
    });
  });
});

function escapeHtml(value) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
