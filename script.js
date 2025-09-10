document.getElementById("contactForm").addEventListener("submit", function(event) {

  event.preventDefault();

  const name = document.getElementById("name").value.trim();

  const email = document.getElementById("email").value.trim();

  const password = document.getElementById("password").value.trim();

  if (name === "" || email === "" || password === "") {

    alert("Please fill out all fields!");

    return;

  }

  if (!/^[^ ]+@[^ ]+\.[a-z]{2,3}$/.test(email)) {

    alert("Enter a valid email address!");

    return;

  }

  alert("Form submitted successfully!");

  document.getElementById("contactForm").reset();

});