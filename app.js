// Change this to your Render URL when you deploy
var API_URL = "https://contact-form-backend-90ly.onrender.com"

function submitForm() {

  var name    = document.getElementById("name").value
  var email   = document.getElementById("email").value
  var message = document.getElementById("message").value

  // fetch() sends a request to your backend
  fetch(API_URL + "/submit", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name: name, email: email, message: message })
  })
  .then(function(response) {
    return response.json()
  })
  .then(function(data) {
    if (data.error) {
      document.getElementById("result").innerText = "Error: " + data.error
    } else {
      document.getElementById("result").innerText = "Sent! Thanks " + name
    }
  })

}
