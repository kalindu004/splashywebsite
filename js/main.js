(function () {
  const avatar = document.getElementById("avatar");
  const modal = document.getElementById("qrModal");
  const close = document.getElementById("qrClose");
  if (avatar && modal && close) {
    function openModal() {
      modal.hidden = false;
      close.focus();
    }

    function closeModal() {
      modal.hidden = true;
      avatar.focus();
    }

    avatar.addEventListener("click", openModal);
    avatar.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openModal();
      }
    });

    close.addEventListener("click", closeModal);
    modal.addEventListener("click", (event) => {
      if (event.target === modal) closeModal();
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !modal.hidden) closeModal();
    });
  }

  const WHATSAPP_NUMBER = "94775490703";

  function orderHref(productLabel) {
    const message = "Hi, I'd like to order " + productLabel + ".";
    return "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(message);
  }

  function selectColor(card, button) {
    const image = card.querySelector(".product-image");
    const order = card.querySelector(".product-order");
    const buttons = card.querySelectorAll(".color-btn");
    if (!image || !order) return;

    buttons.forEach((item) => {
      item.setAttribute("aria-pressed", item === button ? "true" : "false");
    });

    image.src = button.dataset.src;
    image.alt = button.dataset.alt;
    order.href = orderHref(button.dataset.order);
  }

  document.querySelectorAll("[data-product-card]").forEach((card) => {
    const buttons = card.querySelectorAll(".color-btn");
    buttons.forEach((button) => {
      button.addEventListener("click", () => selectColor(card, button));
    });
  });
})();
