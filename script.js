let textArea = document.getElementById("message");
let Count = document.getElementById("count");
let Progress = document.getElementById("progress");
let element = document.querySelector(".info");

textArea.addEventListener("input", function(){
        let length = textArea.value.length;
            Count.textContent = length;

            Progress.value = length;

            if(length > 180){
                element.textContent = "You are very close to the character limit!";
            }else if(length > 150){
                element.textContent = "Warning! You are reaching the limit.";
            }else{
                element.textContent = "You can type up to 200 characters."
            }

            if(length > 180){
                Count.classList.add("warning");
            }else{
                Count.classList.remove("warning");
            }
});



