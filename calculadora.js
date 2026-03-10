const screen = document.querySelector(".screen");

const btns = document.querySelectorAll(".btn");
const operators = document.querySelectorAll(".operator");


btns.forEach(btn => {
    btn.addEventListener("click", function() {
        screen.value += btn.value;
    });
});

operators.forEach(operator => {
    operator.addEventListener("click", function() {
        switch(operator.value) {
            case "C":
                screen.value = "";
                break;
            case "=":
                try {  
                    screen.value = eval(screen.value);
                } catch (error) {
                    screen.value = "Error";
                }
                break;
        }
    });
});
