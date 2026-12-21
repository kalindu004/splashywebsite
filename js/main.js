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

  const sizeChartButtons = document.querySelectorAll(".size-chart-btn");
  const sizeChartModal = document.getElementById("towelSizeChartModal");
  const sizeChartClose = document.getElementById("towelSizeChartClose");
  const sizeChartDialog = sizeChartModal ? sizeChartModal.querySelector(".size-chart-dialog") : null;
  let sizeChartOpener = null;

  if (sizeChartButtons.length && sizeChartModal && sizeChartClose && sizeChartDialog) {
    function getSizeChartFocusable() {
      return Array.from(
        sizeChartDialog.querySelectorAll(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        )
      ).filter((el) => !el.hasAttribute("disabled") && el.offsetParent !== null);
    }

    function openSizeChart(opener) {
      sizeChartOpener = opener;
      sizeChartModal.hidden = false;
      document.body.classList.add("modal-open");
      sizeChartClose.focus();
    }

    function closeSizeChart() {
      sizeChartModal.hidden = true;
      document.body.classList.remove("modal-open");
      if (sizeChartOpener) sizeChartOpener.focus();
    }

    sizeChartButtons.forEach((button) => {
      button.addEventListener("click", () => openSizeChart(button));
    });

    sizeChartClose.addEventListener("click", closeSizeChart);
    sizeChartModal.addEventListener("click", (event) => {
      if (event.target === sizeChartModal) closeSizeChart();
    });

    document.addEventListener("keydown", (event) => {
      if (sizeChartModal.hidden) return;

      if (event.key === "Escape") {
        event.preventDefault();
        closeSizeChart();
        return;
      }

      if (event.key !== "Tab") return;

      const focusable = getSizeChartFocusable();
      if (!focusable.length) {
        event.preventDefault();
        sizeChartDialog.focus();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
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
