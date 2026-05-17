
document.getElementById("form").onsubmit = function(e){
  e.preventDefault();

  let name = document.getElementById("name").value.trim();
  let email = document.getElementById("email").value.trim();
  let namePattern = /^[A-Za-z\s]+$/;
  let emailPattern = /^\S+@\S+\.\S+$/;

  if(!namePattern.test(name)){
    alert("Wrong Name! (letters only)");
    return;
  }

  if(!emailPattern.test(email)){
    alert("Wrong Email!");
    return;
  }

  alert("Success!");
}