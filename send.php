<?php
$conn = new mysqli("localhost", "root", "", "contactdb");

if ($conn->connect_error) {
  die("Database connection failed");
}

$name = $_POST['name'];
$email = $_POST['email'];
$message = $_POST['message'];

$sql = "INSERT INTO messages (name, email, message)
        VALUES ('$name', '$email', '$message')";

if ($conn->query($sql)) {
  echo "Message sent successfully ✔";
} else {
  echo "Failed to send message ❌";
}

$conn->close();
?>
