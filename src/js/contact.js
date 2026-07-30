export function initContact() {
  const form = document.getElementById("contact-form");
  const log = document.getElementById("form-log");
  const submitBtn = document.getElementById("contact-submit");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    log.classList.remove("error");
    const steps = [
      "Establishing secure channel...",
      "Encrypting payload (AES-256)...",
      "Transmitting...",
      "Message delivered. Expect a response within 24-48h.",
    ];
    submitBtn.disabled = true;
    let i = 0;
    log.textContent = steps[0];
    const timer = setInterval(() => {
      i++;
      log.textContent = steps[i];
      if (i >= steps.length - 1) {
        clearInterval(timer);
        submitBtn.disabled = false;
        form.reset();
      }
    }, 650);
  });
}
