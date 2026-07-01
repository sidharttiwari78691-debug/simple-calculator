const expression = document.getElementById("expression");
const result = document.getElementById("result");

const buttons = document.querySelectorAll("button");

let current = "";

function updateDisplay() {

    expression.textContent = current;

    if(current===""){
        result.textContent="0";
        return;
    }

    try{

        let value = eval(current);

        if(value!==undefined){
            result.textContent=value;
        }

    }
    catch{

        result.textContent="...";
    }

}

buttons.forEach(button=>{

    button.addEventListener("click",()=>{

        const value=button.textContent;

        switch(value){

            case "AC":

                current="";
                break;

            case "⌫":

                current=current.slice(0,-1);
                break;

            case "=":

                try{

                    current=eval(current).toString();

                }

                catch{

                    current="";
                    result.textContent="Error";

                }

                break;

            default:

                current+=value;

        }

        updateDisplay();

    });

});

document.addEventListener("keydown",(e)=>{

    const allowed="0123456789+-*/.%";

    if(allowed.includes(e.key)){

        current+=e.key;
        updateDisplay();

    }

    else if(e.key==="Enter"){

        e.preventDefault();

        try{

            current=eval(current).toString();

        }

        catch{

            current="";
            result.textContent="Error";

        }

        updateDisplay();

    }

    else if(e.key==="Backspace"){

        current=current.slice(0,-1);
        updateDisplay();

    }

    else if(e.key==="Escape"){

        current="";
        updateDisplay();

    }

});