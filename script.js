const sidebar = document.getElementById("sidebar");
const menuButton = document.getElementById("menuButton");
const modalBackdrop = document.getElementById("modalBackdrop");
const toast = document.getElementById("toast");
let selectedMood = null;

menuButton.addEventListener("click", () => sidebar.classList.toggle("open"));

document.querySelectorAll(".nav-item[data-view]").forEach((item) => {
  item.addEventListener("click", (event) => {
    event.preventDefault();
    document.querySelectorAll(".nav-item").forEach((nav) => nav.classList.remove("active"));
    item.classList.add("active");
    sidebar.classList.remove("open");
    if (item.dataset.view !== "home") showToast(`${item.textContent.trim()} is ready for your next step`);
  });
});

document.querySelectorAll(".mood-option").forEach((option) => {
  option.addEventListener("click", () => {
    document.querySelectorAll(".mood-option").forEach((item) => {
      item.classList.remove("selected");
      item.setAttribute("aria-checked", "false");
    });
    option.classList.add("selected");
    option.setAttribute("aria-checked", "true");
    selectedMood = option.dataset.mood;
    document.getElementById("moodStatus").textContent = `Feeling ${selectedMood.toLowerCase()} today`;
    document.getElementById("saveMood").disabled = false;
  });
});

document.getElementById("saveMood").addEventListener("click", () => {
  if (!selectedMood) return;
  showToast(`Mood saved: ${selectedMood}`);
  document.getElementById("saveMood").textContent = "Saved";
  document.getElementById("saveMood").disabled = true;
});

function openModal() {
  modalBackdrop.hidden = false;
  document.getElementById("journalText").focus();
}

function closeModal() {
  modalBackdrop.hidden = true;
}

document.getElementById("checkInBtn").addEventListener("click", openModal);
document.getElementById("modalClose").addEventListener("click", closeModal);
document.getElementById("cancelModal").addEventListener("click", closeModal);
modalBackdrop.addEventListener("click", (event) => {
  if (event.target === modalBackdrop) closeModal();
});

document.getElementById("saveJournal").addEventListener("click", () => {
  const text = document.getElementById("journalText").value.trim();
  closeModal();
  document.getElementById("journalText").value = "";
  showToast(text ? "Check-in saved to your journal" : "Today’s check-in was saved");
});

document.getElementById("startExerciseBtn").addEventListener("click", () => showToast("Starting Thought Reframing"));
document.getElementById("continueBtn").addEventListener("click", () => showToast("Resuming Thought Reframing"));
document.getElementById("notifyBtn").addEventListener("click", () => showToast("You’re all caught up"));
document.getElementById("supportBtn").addEventListener("click", () => showToast("Support resources opened"));

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toast.classList.remove("show"), 2200);
}

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeModal();
});
