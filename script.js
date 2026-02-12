const display = document.querySelector(".screen");
const buttons = document.querySelectorAll("button");          //returns an arr of buttons

buttons.forEach((item)=>{                                     //iterate through each item(button) one by one 

    item.onclick = () => {                                    //similar to for each loop on arr
        if(item.id=="clear" && display.innerText!="")
        {
            display.innerText = "";
        }
        else if(item.id=="backspace")
        {
            let string = display.innerText.toString();
            display.innerText = string.substr(0, string.length-1);
        }
        else  if(display.innerText != "" && item.id == "equal")
        {
            display.innerText = eval(display.innerText);
        }
        else if(display.innerText=="" && item.id=="equal")
        {
            display.innerText = "Please Enter Something to calculate";
            setTimeout(()=>(display.innerText=""), 2000);      //clears display after 2s
        }
        else
        {
            display.innerText += item.id;
        }
    }
})