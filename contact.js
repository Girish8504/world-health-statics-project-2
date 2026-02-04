document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("contactForm");

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const message = document.getElementById("message").value;

    if (name === "" || email === "" || message === "") {
      alert("Please fill all fields.");
      return;
    }

    alert(
      "Message Sent Successfully!\n\n" +
      "Name: " + name + "\n" +
      "Email: " + email + "\n" +
      "Message: " + message
    );

    form.reset();
  });
});
