const form = document.querySelector("#contact form");
const message = form.elements.namedItem("message");
const subject = form.elements.namedItem("subject");
const send = form.querySelector("button");
const feedback = form.querySelector('[role="status"]');

if (new URLSearchParams(location.search).get("topic") === "privacy") {
  subject.value = "Privacy or data deletion";
}

message.addEventListener("input", () => message.setCustomValidity(""));

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (send.disabled) return;

  if (!message.value.trim()) {
    message.setCustomValidity("Please write a message.");
    message.reportValidity();
    return;
  }

  const submission = new FormData(form);
  const controller = new AbortController();
  const deadline = setTimeout(() => controller.abort(), 20000);
  const fields = Array.from(form.elements).filter(field => !field.hidden && field.type !== "hidden");
  for (const field of fields) field.disabled = true;
  feedback.textContent = "Sending your message…";
  feedback.classList.remove("error");

  try {
    const response = await fetch(form.action, {
      method: "POST",
      headers: { Accept: "application/json" },
      body: submission,
      credentials: "omit",
      signal: controller.signal
    });
    // Formcarry can reject a submission even when the HTTP request succeeded.
    if (!response.ok || (await response.json()).status !== "success") {
      throw new Error("Submission not confirmed");
    }
    form.reset();
    feedback.textContent = "Thanks! We received your message.";
  } catch {
    feedback.classList.add("error");
    feedback.textContent = "We couldn’t confirm receipt. Your message is still here. Check your connection and try again.";
  } finally {
    clearTimeout(deadline);
    for (const field of fields) field.disabled = false;
  }
});
