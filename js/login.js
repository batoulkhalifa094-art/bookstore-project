var email = document.getElementById("email");
var password = document.getElementById("password");
var submitBtn = document.getElementById("submit-btn");

var emailStorage = localStorage.getItem("email");
var passwordStorage = localStorage.getItem("password");

submitBtn.addEventListener("click", function(event) {
    event.preventDefault();
  if (email.value.trim() === "" || password.value.trim() === "") {
    
    alert("All fields are required!");
  }else if (email.value !== emailStorage || password.value !== passwordStorage) {
    
    alert("Invalid email or password!");
  }else{
    setTimeout(()=>{
        location = "index.html";
    },1000)
  }
});