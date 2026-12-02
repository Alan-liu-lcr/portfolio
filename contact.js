const copyEmail = document.querySelector("#copy-email");
const emailAddress = document.querySelector("#contact-email");
const emailStatus = document.querySelector("#email-status");

if (navigator.clipboard?.writeText) {
  copyEmail.hidden = false;
  copyEmail.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(emailAddress.textContent);
      emailStatus.textContent = "Email address copied.";
    } catch {
      emailStatus.textContent = "Copy the email address shown above.";
    }
  });
}
