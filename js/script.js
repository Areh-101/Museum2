alert("SCRIPT IS LOADED");
document.addEventListener("DOMContentLoaded", () => {
  console.log("JS loaded and ready");

  // Highlight active nav link
  const navLinks = document.querySelectorAll("nav a, nav button");
  navLinks.forEach(link => {
    const currentPage = window.location.pathname.split("/").pop();
    const targetPage =
      link.getAttribute("onclick")?.match(/'(.+)'/)?.[1] ||
      link.getAttribute("href")?.split("/").pop() ||
      "";
    if (targetPage === currentPage) {
      link.classList.add("is-active");
    }
  });

  // Tab switching
  const archBtn = document.querySelector("#tab-arch");
  const anthBtn = document.querySelector("#tab-anth");
  const archSection = document.querySelector("#archeology");
  const anthSection = document.querySelector("#anthropology");

  function showSection(section) {
    console.log("Switching to section:", section);
    if (!archSection || !anthSection) return;
    const isArch = section === "archeology";
    archSection.style.display = isArch ? "block" : "none";
    anthSection.style.display = isArch ? "none" : "block";
    if (archBtn) archBtn.setAttribute("aria-selected", isArch);
    if (anthBtn) anthBtn.setAttribute("aria-selected", !isArch);
  }

  if (archBtn) archBtn.addEventListener("click", () => showSection("archeology"));
  if (anthBtn) anthBtn.addEventListener("click", () => showSection("anthropology"));

  // Expand/Collapse
  const toggleButtons = document.querySelectorAll(".toggle-meta");
  toggleButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      const targetId = btn.dataset.target;
      const metaBox = document.getElementById(targetId);
      if (!metaBox) return;
      const expanded = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", !expanded);
      metaBox.classList.toggle("is-hidden");
    });
  });

  // MODAL FUNCTIONALITY
  const modal = document.getElementById("modal");
  const modalBody = document.getElementById("modal-body");
  const closeModalBtn = document.querySelector(".close-modal");

  function openModal(targetId) {
    const content = document.getElementById(targetId);
    if (!content) return;
    modalBody.innerHTML = content.innerHTML;
    modal.style.display = "block";
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    modal.style.display = "none";
    document.body.style.overflow = "auto";
  }

  document.querySelectorAll(".open-modal").forEach(trigger => {
    trigger.addEventListener("click", () => {
      const target = trigger.dataset.modalTarget;
      openModal(target);
    });
  });

  closeModalBtn.addEventListener("click", closeModal);
  window.addEventListener("keydown", e => {
    if (e.key === "Escape") closeModal();
  });
});

// 🛒 Add to Cart Button Functionality
document.querySelectorAll(".add-to-cart").forEach(button => {
  button.addEventListener("click", event => {
    event.preventDefault(); // prevents accidental form submissions
    const productName = button.closest(".shop-item").querySelector("h3").textContent;
    alert(`🛍️ ${productName} added to your cart!`);
  });
});
