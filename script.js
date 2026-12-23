const activities = [
  {
    number: "01",
    category: "Pengembangan diri",
    title: "Seminar karier",
    description: "Dapatkan wawasan karier dan persiapan memasuki dunia kerja.",
    icon: "career",
  },
  {
    number: "02",
    category: "Akademik",
    title: "Workshop portofolio",
    description: "Susun karya dan portofolio melalui kegiatan praktik.",
    icon: "academic",
  },
  {
    number: "03",
    category: "Sosial",
    title: "Aksi bersih pesisir",
    description: "Ikut menjaga kebersihan lingkungan pesisir.",
    icon: "social",
  },
];

const iconMarkup = {
  career: `<svg viewBox="0 0 24 24" fill="none"><rect x="3.5" y="7" width="17" height="13" rx="2" stroke="currentColor" stroke-width="1.6"/><path d="M8 7V5.5A1.5 1.5 0 0 1 9.5 4h5A1.5 1.5 0 0 1 16 5.5V7M3.5 12h17M10 12v2h4v-2" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  academic: `<svg viewBox="0 0 24 24" fill="none"><rect x="5" y="3.5" width="14" height="17" rx="2" stroke="currentColor" stroke-width="1.6"/><path d="M8.5 8h7M8.5 12h7M8.5 16h4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>`,
  social: `<svg viewBox="0 0 24 24" fill="none"><path d="M3.5 7.5c2.2 0 2.2-2 4.4-2s2.2 2 4.4 2 2.2-2 4.4-2 2.2 2 3.8 2M3.5 12c2.2 0 2.2-2 4.4-2s2.2 2 4.4 2 2.2-2 4.4-2 2.2 2 3.8 2M3.5 16.5c2.2 0 2.2-2 4.4-2s2.2 2 4.4 2 2.2-2 4.4-2 2.2 2 3.8 2" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>`,
};

const eventGrid = document.querySelector("#eventGrid");
const resultsCount = document.querySelector("#resultsCount");
const searchInput = document.querySelector("#activitySearch");
const filterButtons = [...document.querySelectorAll("[data-filter]")];

let activeFilter = "Semua";

function renderActivities() {
  const query = searchInput.value.trim().toLocaleLowerCase("id-ID");
  const visibleActivities = activities.filter((activity) => {
    const matchesCategory = activeFilter === "Semua" || activity.category === activeFilter;
    const searchableText = `${activity.title} ${activity.category} ${activity.description}`.toLocaleLowerCase("id-ID");
    return matchesCategory && searchableText.includes(query);
  });

  resultsCount.textContent = `${visibleActivities.length} kegiatan`;

  if (visibleActivities.length === 0) {
    eventGrid.innerHTML = `<p class="empty-state">Kegiatan tidak ditemukan. Coba kata kunci atau kategori lain.</p>`;
    return;
  }

  eventGrid.innerHTML = visibleActivities.map((activity) => `
    <article class="event-card">
      <div class="event-card__head">
        <span>${activity.number}</span>
        <span class="event-card__symbol" aria-hidden="true">${iconMarkup[activity.icon]}</span>
      </div>
      <div class="event-card__body">
        <p class="event-card__category">${activity.category}</p>
        <h3>${activity.title}</h3>
        <p>${activity.description}</p>
      </div>
    </article>
  `).join("");
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;
    filterButtons.forEach((item) => {
      const selected = item === button;
      item.classList.toggle("is-active", selected);
      item.setAttribute("aria-pressed", String(selected));
    });
    renderActivities();
  });
});

searchInput.addEventListener("input", renderActivities);

const interestForm = document.querySelector("#interestForm");
const formFeedback = document.querySelector("#formFeedback");

interestForm.addEventListener("submit", (event) => {
  event.preventDefault();
  formFeedback.classList.remove("is-error");

  if (!interestForm.reportValidity()) {
    formFeedback.textContent = "Periksa kembali isian yang wajib diisi.";
    formFeedback.classList.add("is-error");
    return;
  }

  const formData = new FormData(interestForm);
  const visitorName = String(formData.get("name") || "").trim();
  formFeedback.textContent = `Terima kasih, ${visitorName}! Minatmu tercatat pada demo ini.`;
  interestForm.reset();
});

renderActivities();
