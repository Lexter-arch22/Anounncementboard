function postAnnouncement() {
  const input = document.getElementById("messageInput");
  const outputBox = document.getElementById("outputBox");

  const message = input.value;

  if (message.trim() !== "") {
    outputBox.innerText = message;
    input.value = "";
  }
}

document
  .getElementById("postButton")
  .addEventListener("click", postAnnouncement);

document
  .getElementById("messageInput")
  .addEventListener("keypress", function (event) {
    if (event.key === "Enter") {
      postAnnouncement();
    }
  });
