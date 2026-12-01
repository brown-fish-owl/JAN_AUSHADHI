const MEDICINES = [
  {
    name: "Metformin 500mg (10 Tabs)",
    category: "diabetes",
    branded: 42,
    pmbjk: 9,
    note: "Type-2 Diabetes Care",
  },
  {
    name: "Glimepiride 2mg (10 Tabs)",
    category: "diabetes",
    branded: 118,
    pmbjk: 15,
    note: "Blood Sugar Control",
  },
  {
    name: "Atorvastatin 10mg (10 Tabs)",
    category: "cardiac",
    branded: 145,
    pmbjk: 14,
    note: "Cholesterol & Heart",
  },
  {
    name: "Amlodipine 5mg (10 Tabs)",
    category: "cardiac",
    branded: 64,
    pmbjk: 8,
    note: "Blood Pressure Care",
  },
  {
    name: "Pantoprazole 40mg (10 Tabs)",
    category: "digestive",
    branded: 155,
    pmbjk: 16,
    note: "Acidity & Gastric",
  },
  {
    name: "Paracetamol 650mg (15 Tabs)",
    category: "pain",
    branded: 34,
    pmbjk: 10,
    note: "Fever & Pain Relief",
  },
  {
    name: "Amoxicillin 500mg (10 Caps)",
    category: "antibiotic",
    branded: 98,
    pmbjk: 24,
    note: "Bacterial Infections",
  },
];

const barsContainer = document.getElementById("bars-container");
const filterButtons = document.querySelectorAll(".filter-btn");
const kitCheckboxes = document.querySelectorAll(".kit-checkbox");

function renderMedicineBars(filter = "all") {
  const list =
    filter === "all"
      ? MEDICINES
      : MEDICINES.filter((item) => item.category === filter);

  const maxBranded = Math.max(...MEDICINES.map((m) => m.branded));

  barsContainer.innerHTML = list
    .map((item) => {
      const brandedPct = Math.round((item.branded / maxBranded) * 100);
      const pmbjkPct = Math.max(6, Math.round((item.pmbjk / maxBranded) * 100));
      const savePct = Math.round(
        ((item.branded - item.pmbjk) / item.branded) * 100
      );

      return `
        <div class="bar-row">
          <div class="bar-top">
            <div>
              <div class="bar-name">${item.name}</div>
              <div class="bar-meta">${item.note}</div>
            </div>
            <span class="save-tag">Save ${savePct}%</span>
          </div>
          <div class="track-group">
            <div class="track-line">
              <div class="track-bg">
                <div class="track-fill-branded" style="width: ${brandedPct}%"></div>
              </div>
              <span class="price-label">₹${item.branded}</span>
            </div>
            <div class="track-line">
              <div class="track-bg">
                <div class="track-fill-pmbjk" style="width: ${pmbjkPct}%"></div>
              </div>
              <span class="price-label pmbjk">₹${item.pmbjk}</span>
            </div>
          </div>
        </div>
      `;
    })
    .join("");
}

function updateFamilyEstimator() {
  let brandedTotal = 0;
  let pmbjkTotal = 0;

  kitCheckboxes.forEach((box) => {
    if (box.checked) {
      brandedTotal += Number(box.dataset.branded || 0);
      pmbjkTotal += Number(box.dataset.pmbjk || 0);
    }
  });

  const monthlySaved = Math.max(0, brandedTotal - pmbjkTotal);
  const yearlySaved = monthlySaved * 12;

  document.getElementById("est-branded").textContent = `₹${brandedTotal.toLocaleString("en-IN")}`;
  document.getElementById("est-pmbjk").textContent = `₹${pmbjkTotal.toLocaleString("en-IN")}`;
  document.getElementById("est-monthly-save").textContent = `₹${monthlySaved.toLocaleString("en-IN")}/mo`;
  document.getElementById("est-yearly-save").textContent = `₹${yearlySaved.toLocaleString("en-IN")}`;
}

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderMedicineBars(btn.dataset.filter);
  });
});

kitCheckboxes.forEach((box) => {
  box.addEventListener("change", updateFamilyEstimator);
});

const navToggle = document.getElementById("nav-toggle");
const navbar = document.getElementById("navbar");
if (navToggle && navbar) {
  navToggle.addEventListener("click", () => {
    navbar.classList.toggle("open");
  });
}

renderMedicineBars("all");
updateFamilyEstimator();
