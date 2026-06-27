function validateForm(event) {
    
    event.preventDefault();


    var fullName = document.getElementById("fullName").value.trim();
    var email = document.getElementById("email").value.trim();
    var message = document.getElementById("message").value.trim();


    var nameError = document.getElementById("nameError");
    var emailError = document.getElementById("emailError");
    var messageError = document.getElementById("messageError");

 
    nameError.style.display = "none";
    emailError.style.display = "none";
    messageError.style.display = "none";

    var isValid = true;

    if (fullName === "") {
        nameError.style.display = "block";
        isValid = false;
    }

 
    if (email === "" || !email.includes("@") || !email.includes(".")) {
        emailError.style.display = "block";
        isValid = false;
    }


    if (message === "") {
        messageError.style.display = "block";
        isValid = false;
    }

    if (isValid) {
        alert("🎉 Success! Your guide request has been submitted successfully.");
        
  
        document.getElementById("contactForm").reset(); 
        
   
        window.location.href = "index.html"; 
    }

    return isValid;
}