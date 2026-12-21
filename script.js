let calculation = '';

function calculate(value){
      if(value === '='){
             let numbers = calculation.split(/([+\-*/])/);
            if(
                  calculation = '' ||
                  calculation.startsWith('*') ||
                  calculation.startsWith('/') ||
                  calculation.endsWith('+') ||
                  calculation.endsWith('-') ||
                  calculation.endsWith('*') ||
                  calculation.endsWith('/') ||
                  calculation.endsWith('%') ||
                  calculation.includes('**') ||
                  calculation.includes('//') ||
                  calculation.includes('%%') ||
                  calculation.includes('..') 
            ){
                  return;
            }else{

                  while(numbers.includes('*') || numbers.includes('/')){
                        let operatorFound = false;
                        numbers.forEach((number, index) =>{
                              if(!operatorFound && (number === '*' || number === '/')){
                                    let firstNumber = Number(numbers[index - 1]);
                                    let secondNumber = Number(numbers[index + 1]);

                                    let result;
                                    if(number === '*'){
                                          result = firstNumber * secondNumber;
                                    }else if(number === '/'){
                                          if(secondNumber === 0){
                                                result = 'Invalid';
                                          }else{
                                                result = firstNumber / secondNumber;
                                          }
                                    }
                                    numbers.splice(index - 1, 3, String(result));
                                    operatorFound = true;
                              }
                        })
                  }
                  while(numbers[0] !== 'Invalid' && (numbers.includes('+') || numbers.includes('-'))){
                        let operatorFound = false;
                        numbers.forEach((number, index) =>{
                              if(!operatorFound && (number === '+' || number === '-')){
                                    let firstNumber = Number(numbers[index - 1]);
                                    let secondNumber = Number(numbers[index + 1]);

                                    let result;
                                    if(number === '+'){
                                          result = firstNumber + secondNumber;
                                    }else if(number === '-'){
                                          result = firstNumber - secondNumber;
                                    }
                                    numbers.splice(index - 1, 3, String(result));
                                    operatorFound = true;
                              }
                        })
                  }
                  calculation = numbers[0];
            }

      }else if(value === 'C'){
            calculation = '';
      }else if(value === '⌦'){
            calculation = calculation.slice(0, -1);
      }else if(value === '±'){
            if(calculation.startsWith('-')){
                  calculation = calculation.slice(1);
            }else if(calculation.startsWith('+')){
                  calculation = calculation.slice(1);
                  calculation = '-' + calculation;
            }else{
                  calculation = '-' + calculation;
            }
      }else{
            calculation += value;
      }
      document.querySelector('.input').value = calculation;

}

// Keyboard Support
document.addEventListener('keydown', (event)=>{
      if(event.key === '=' || event.key === 'Enter'){
            calculate('=');
      }else if(event.key === 'c' || event.key === 'C'){
            calculate('C');
      }else if(event.key === 'Backspace'){
            calculate('⌦');
      }else if(event.key === '.'){
            calculate('.');
      }else if(event.key === '*'){
            calculate('*');
      }else if(event.key === '/'){
            calculate('/');
      }else if(event.key === '-'){
            calculate('-');
      }else if(event.key === '+'){
            calculate('+');
      }else if(!isNaN(event.key)){
            calculate(event.key);
      }
})