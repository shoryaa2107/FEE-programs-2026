const form = document.getElementById("registerForm");

form.addEventListener("submit", function(event){
    event.preventDefault();
});

const name = document.getElementById("name").value;
const email = document.getElementById("email").value;
const college = document.getElementById("college").value;
const branch = document.getElementById("branch").value;
const year = document.getElementById("year").value;
const phone = document.getElementById("phone").value;
const team = document.getElementById("team").value;
const members = document.getElementById("members").value;

if(name === "" || email === "" || college === "" || team === "" ){
    alert("Please fill all fields");
    return;
}

if(members > 4){
    alert("Maximum 4 members allowed");
    return;
}