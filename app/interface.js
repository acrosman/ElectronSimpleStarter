const form = document.getElementById("message-form");
const message = document.getElementById("message");
const response = document.getElementById("response");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  window.api.send("sample_message", {
    message_content: message.value,
  });
});

window.api.receive("sample_response", (data) => {
  response.textContent = data.message;
});
