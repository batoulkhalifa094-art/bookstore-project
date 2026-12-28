var Name = document.getElementById("name");
var email = document.getElementById("email");
var password = document.getElementById("password");
var confirmPassword = document.getElementById("confirm");
var submitBtn = document.getElementById("submit-btn");

submitBtn.addEventListener("click", function(event) {
  event.preventDefault(); // إيقاف إعادة تحميل الصفحة في جميع الحالات

  if (password.value !== confirmPassword.value) {
    alert("Passwords do not match!");
  } else if (password.value.length < 5) {
    alert("Password must be at least 5 characters long!");
  } else if (Name.value.trim() === "" || email.value.trim() === "" || password.value.trim() === "" || confirmPassword.value.trim() === "") {
    alert("All fields are required!");
  } else {
    localStorage.setItem("name", Name.value);
    localStorage.setItem("email", email.value);
    localStorage.setItem("password", password.value);

    setTimeout(() => {
      window.location.href = "login.html";
    }, 1000);
  }
});
