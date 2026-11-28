
document.addEventListener("DOMContentLoaded", function () {

  // Booking form
  const booking = document.querySelector("#booking");
  const message = document.querySelector("#message");

  booking.addEventListener("submit", function (event) {
    event.preventDefault();

    message.textContent =
      "Nothing was sent and nothing was booked: this page cannot take bookings yet.";
  });

  // Price estimate
  const service = document.querySelector("#service");
  const repairs = document.querySelector("#repairs");
  const total = document.querySelector("#total");
  const estimateMessage = document.querySelector("#estimate-message");

  function showEstimate() {
    const countText = repairs.value.trim();
    const count = Number(countText);

    if (
      countText === "" ||
      !Number.isSafeInteger(count) ||
      count < 0
    ) {
      total.textContent = "—";
      estimateMessage.textContent =
        "Enter a whole number of repairs, starting at zero.";
      return;
    }

    const servicePrice = Number(service.value);
    const price = servicePrice + count * 5;

    total.textContent = "EUR " + price;
    estimateMessage.textContent = "";
  }

  service.addEventListener("change", showEstimate);
  repairs.addEventListener("input", showEstimate);

  showEstimate();

});

