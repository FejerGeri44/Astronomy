class InfoCard extends HTMLElement {
  connectedCallback() {
    const title = this.getAttribute("data-title") || "Cím";
    const text = this.getAttribute("data-text") || "Leírás";
    const image = this.getAttribute("data-image") || "";
    const labels = this.getAttribute("data-labels")?.split(",") || [];

    const labelsHTML = labels
      .map((label) => `<span class="card-label">${label.trim()}</span>`)
      .join("");

    this.innerHTML = `
      <div class="card">
        <img src="${image}" alt="${title}" />
        <div class="card-content">
          <h3>${title}</h3>
          <p>${text}</p>
          <div class="card-labels">${labelsHTML}</div>
        </div>
      </div>
    `;
  }
}

customElements.define("info-card", InfoCard);
