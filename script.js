let password = document.getElementById("password");
let toggleBtn = document.getElementById("toggleBtn");

toggleBtn.addEventListener("click", function(){
    if(password.type === "password"){
        password.type = "text";
        toggleBtn.textContent="🙈";
    }else{

        password.type = "password";
        toggleBtn.textContent = "👁️";
    }
});

