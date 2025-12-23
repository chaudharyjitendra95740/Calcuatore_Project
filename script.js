let input = document.getElementById('input');
let buttons = document.querySelectorAll('button');
let inputValue = '';

let arr = Array.from(buttons);

arr.forEach(button => {
   button.addEventListener("click",(e) => {
      let buttonText = e.target.innerText;
      if(buttonText == 'AC'){
          inputValue = '';
          input.value = inputValue;
      }
      else if(buttonText == 'DEL'){
          inputValue = inputValue.slice(0,-1);
          input.value = inputValue;
      }
      else if(buttonText == '='){
          try{
            inputValue = eval(inputValue);
            input.value = inputValue;
          }
          catch{
            input.value = "Error";
          }

      }
      else{
          inputValue += buttonText;
          input.value = inputValue;
      }

   })
})