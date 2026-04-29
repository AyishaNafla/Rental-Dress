
  // Attach submit event
  document.getElementById("form").addEventListener("submit", function (e) {
    e.preventDefault(); //  prevent page reload
    sendMail();
  });

  function sendMail() {
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();

    // Basic validation
    if (name === "" || email === "" || message === "") {
      alert("Please fill in all fields!");
      return;
    }

    // Email format validation
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      alert("Please enter a valid email address!");
      return;
    }

    let params = {
      name: name,
      email: email,
      message: message
    };

    emailjs.send('service_v1ncm2a', 'template_0xqk00c', params)
      .then(function (res) {
        alert("Email sent successfully!");
        document.getElementById('form').reset();
      })
      .catch(function (error) {
        console.error("Failed to send email:", error);
        alert("Failed to send email. Please try again later.");
      });
  }
