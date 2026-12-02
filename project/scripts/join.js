const form = document.querySelector("#interest-form");
const confirmation = document.querySelector("#confirmation");
form.addEventListener("submit", event => {
  event.preventDefault();
  const name = form.elements.namedItem("name").value.trim();
  confirmation.textContent = `Thanks, ${name}! Your practice form is complete. No information was sent or saved.`;
  form.reset();
});

form.querySelector('button[type="submit"]').disabled = false;
