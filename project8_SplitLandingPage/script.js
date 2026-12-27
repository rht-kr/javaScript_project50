(() => {
  const VOTE_KEY = "split_landing_votes_v1";

  const CONSOLES = {
    ps5: {
      kicker: "SONY INTERACTIVE",
      title: "PlayStation 5",
      price: "₹54,990",
      btnClass: "btn btn--ps",
      specs: [
        "AMD Zen 2 8-core CPU @ 3.5 GHz",
        "10.28 TFLOPs RDNA 2 GPU (4K / 120Hz)",
        "Ultra-fast 825GB custom NVMe SSD (5.5 GB/s)",
        "DualSense wireless controller with adaptive triggers",
        "Tempest 3D AudioTech & Ray Tracing support",
      ],
    },
    xbox: {
      kicker: "MICROSOFT GAMING",
      title: "Xbox Series X",
      price: "₹55,990",
      btnClass: "btn btn--xbox",
      specs: [
        "AMD Zen 2 8-core CPU @ 3.8 GHz",
        "12 TFLOPs RDNA 2 GPU (True 4K / 120Hz)",
        "1TB custom NVMe SSD with Quick Resume",
        "Hardware-accelerated DirectX Raytracing",
        "Xbox Game Pass Ultimate library compatibility",
      ],
    },
  };

  const container = document.getElementById("container");
  const left = document.getElementById("split-left");
  const right = document.getElementById("split-right");
  const votesPs5El = document.getElementById("votes-ps5");
  const votesXboxEl = document.getElementById("votes-xbox");
  const modal = document.getElementById("spec-modal");
  const modalClose = document.getElementById("modal-close");
  const modalKicker = document.getElementById("modal-kicker");
  const modalTitle = document.getElementById("modal-title");
  const modalPrice = document.getElementById("modal-price");
  const modalSpecs = document.getElementById("modal-specs");
  const modalBuy = document.getElementById("modal-buy");
  const modalMsg = document.getElementById("modal-msg");

  let votes = loadVotes();

  function loadVotes() {
    try {
      const raw = localStorage.getItem(VOTE_KEY);
      if (raw) return JSON.parse(raw);
    } catch {
      // Ignore storage errors
    }
    return { ps5: 12, xbox: 10 };
  }

  function saveVotes() {
    try {
      localStorage.setItem(VOTE_KEY, JSON.stringify(votes));
    } catch {
      // Ignore storage errors
    }
  }

  function renderVotes() {
    votesPs5El.textContent = String(votes.ps5);
    votesXboxEl.textContent = String(votes.xbox);
  }

  left.addEventListener("mouseenter", () => container.classList.add("hover-left"));
  left.addEventListener("mouseleave", () => container.classList.remove("hover-left"));
  right.addEventListener("mouseenter", () => container.classList.add("hover-right"));
  right.addEventListener("mouseleave", () => container.classList.remove("hover-right"));

  function openModal(key) {
    const data = CONSOLES[key];
    if (!data) return;
    modalKicker.textContent = data.kicker;
    modalTitle.textContent = data.title;
    modalPrice.textContent = data.price;
    modalSpecs.innerHTML = data.specs.map((item) => `<li>${item}</li>`).join("");
    modalBuy.className = data.btnClass;
    modalBuy.textContent = `Reserve ${data.title} (Demo)`;
    modalMsg.hidden = true;
    modal.hidden = false;
  }

  document.querySelectorAll("[data-console]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      openModal(btn.dataset.console);
    });
  });

  document.querySelectorAll("[data-vote]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const key = btn.dataset.vote;
      votes[key] = (votes[key] || 0) + 1;
      saveVotes();
      renderVotes();
    });
  });

  modalBuy.addEventListener("click", () => {
    modalMsg.textContent = `✓ ${modalTitle.textContent} reserved in demo!`;
    modalMsg.hidden = false;
  });

  modalClose.addEventListener("click", () => {
    modal.hidden = true;
  });

  modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.hidden = true;
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.hidden) modal.hidden = true;
  });

  renderVotes();
})();
