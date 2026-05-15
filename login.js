let loginForm = document.querySelector(".login_form");
let inputElement = document.querySelector("#first_name");

loginForm.addEventListener("submit", (e)=> {
  e.preventDefault();
  let userName = inputElement.value;
  console.log(userName);
  localStorage.setItem("userName", userName);
  window.location.href = "dashboard.html";
})