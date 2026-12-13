(() => {
  const phone = "918525965507";
  const $ = (id) => document.getElementById(id);
  const studioForm = $("studioForm");
  const product = $("studioProduct");
  const size = $("studioSize");
  const fragrance = $("studioFragrance");
  const label = $("studioLabel");
  const intensity = $("studioIntensity");

  function syncPreview() {
    if (!$("previewProduct")) return;
    $("previewProduct").textContent = product.value;
    $("previewSize").textContent = size.value;
    $("previewScent").textContent = fragrance.value || "Choose a fragrance to begin";
    $("previewLabel").textContent = label.value.trim() || "Not specified";
    $("previewIntensity").textContent = intensity.value;
  }
  [product,size,fragrance,label,intensity].forEach(el => el.addEventListener("input",syncPreview));
  [product,size,fragrance,intensity].forEach(el => el.addEventListener("change",syncPreview));
  syncPreview();

  if (studioForm) studioForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!fragrance.value) {
      fragrance.focus();
      fragrance.reportValidity();
      return;
    }
    const message = [
      "Hello Kashmeer Fragrance, I would like to enquire about a customised fragrance requirement.",
      "",
      "Product: " + product.value,
      "Pack size: " + size.value,
      "Fragrance: " + fragrance.value,
      "Custom label: " + (label.value.trim() || "Not specified"),
      "Intensity preference: " + intensity.value,
      "",
      "Please share availability, formulation details and pricing. Thank you."
    ].join("\n");
    window.open("https://wa.me/" + phone + "?text=" + encodeURIComponent(message), "_blank", "noopener");
  });

  document.querySelectorAll(".catalogue-enquire").forEach(button => {
    button.addEventListener("click", () => {
      const message = "Hello Kashmeer Fragrance, I would like to enquire about " + button.dataset.product + ". Please share available fragrance options, pack sizes, availability and pricing.";
      window.open("https://wa.me/" + phone + "?text=" + encodeURIComponent(message), "_blank", "noopener");
    });
  });
})();