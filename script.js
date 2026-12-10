document.addEventListener("DOMContentLoaded", function () {
  // Update the copyright year automatically.
  const yearElement = document.getElementById("current-year");

  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }

  // Handle the Formspree contact form.
  const contactForm = document.querySelector(
    'form[action^="https://formspree.io/f/"]'
  );

  if (!contactForm) {
    return;
  }

  // Create an accessible message area.
  const statusMessage = document.createElement("p");
  statusMessage.className = "form-status";
  statusMessage.setAttribute("role", "status");
  statusMessage.setAttribute("aria-live", "polite");

  statusMessage.style.marginTop = "16px";
  statusMessage.style.fontSize = "0.95rem";
  statusMessage.style.lineHeight = "1.6";

  contactForm.appendChild(statusMessage);

  contactForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    if (!contactForm.reportValidity()) {
      return;
    }

    const submitButton = contactForm.querySelector(
      'button[type="submit"], input[type="submit"]'
    );

    const originalButtonText = submitButton
      ? submitButton.textContent || submitButton.value
      : "";

    if (submitButton) {
      submitButton.disabled = true;

      if (submitButton.tagName === "INPUT") {
        submitButton.value = "Sending...";
      } else {
        submitButton.textContent = "Sending...";
      }
    }

    statusMessage.textContent = "Sending your message...";
    statusMessage.style.color = "inherit";

    try {
      const response = await fetch(contactForm.action, {
        method: "POST",
        body: new FormData(contactForm),
        headers: {
          Accept: "application/json"
        }
      });

      if (response.ok) {
        contactForm.reset();

        statusMessage.textContent =
          "Thank you. Your message has been sent successfully.";

        statusMessage.style.color = "#287a45";
      } else {
        let errorMessage =
          "Your message could not be sent. Please try again or email directly.";

        try {
          const result = await response.json();

          if (result.errors && result.errors.length > 0) {
            errorMessage = result.errors
              .map(function (error) {
                return error.message;
              })
              .join(" ");
          }
        } catch (error) {
          // Keep the default error message.
        }

        statusMessage.textContent = errorMessage;
        statusMessage.style.color = "#b42318";
      }
    } catch (error) {
      statusMessage.textContent =
        "A connection problem occurred. Please try again or email er nawal67@gmail.com directly.";

      statusMessage.style.color = "#b42318";
    } finally {
      if (submitButton) {
        submitButton.disabled = false;

        if (submitButton.tagName === "INPUT") {
          submitButton.value = originalButtonText;
        } else {
          submitButton.textContent = originalButtonText;
        }
      }
    }
  });
});
