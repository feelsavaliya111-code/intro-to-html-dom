function Validate(e : event) {
e.preventDefault();

   {
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;   
    let error = false;
    if (name === "") {
        document.getElementById("nameError").innerText = "Name is required.";
        error = true;
    }
    if (email === "") {
        document.getElementById("emailError").innerText = "Email is required.";
        error = true;
    }
    if (password === "") {
        document.getElementById("passwordError").innerText = "Password is required.";
        error = true;
    }
    if (!error) {
        alert("Form submitted successfully!");
    }

}
    
