function loadMessages() {
  fetch("fetch_messages.php")
    .then(res => res.text())
    .then(data => {
      document.getElementById("messageData").innerHTML = data;
    });
}

function deleteMessage(id) {
  if (confirm("Are you sure to delete this message?")) {
    fetch("delete_message.php?id=" + id)
      .then(res => res.text())
      .then(() => {
        loadMessages();
      });
  }
}

loadMessages();
