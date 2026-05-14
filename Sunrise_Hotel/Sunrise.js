document.addEventListener("DOMContentLoaded", () => {
  // FORM HANDLING
  const form = document.getElementById("bookingForm");
  if (form) {
    form.addEventListener("submit", (event) => {
      // HTML5 "required" validation happens first.
      const confirmed = confirm(
        "Are you sure you want to submit your reservation request?"
      );

      if (!confirmed) {
        // Stay on the page if the user cancels
        event.preventDefault();
        return;
      }

      // If confirmed, prevent default submission, show alert, then redirect
      event.preventDefault();
      alert("Thank you for choosing Sunrise Grand Resort!");
      window.location.href = "Thank_You.html";
    });
  }

  // EXTRA JS INTERACTIVITY: rotating tips
  const tipButton = document.getElementById("tipButton");
  const tipText = document.getElementById("tipText");

  if (tipButton && tipText) {
    const tips = [
      "Arrive a little before check-in to enjoy a quiet walk along the shore.",
      "Reserve sunrise-facing rooms early for the best ocean views.",
      "Ask our front desk about local seafood restaurants along the coast.",
      "Bring comfortable sandals for exploring the nearby boardwalk.",
      "Plan some time to simply sit by the water and unplug."
    ];
    let index = 0;

    tipButton.addEventListener("click", () => {
      tipText.textContent = tips[index];
      index = (index + 1) % tips.length;
    });
  }
});

