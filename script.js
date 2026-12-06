document.getElementById("registrationForm")
.addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let phone = document.getElementById("phone").value;
    let eventName = document.getElementById("event").value;

    if (name && email && phone && eventName) {

        document.getElementById("message").innerHTML =
        "Registration Successful! Welcome " + name;

    } else {

        document.getElementById("message").innerHTML =
        "Please fill all fields";

    }

});

