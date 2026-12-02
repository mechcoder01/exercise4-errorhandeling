// TODO: Create a function that validates user input
function validateUserInput(name, age){
    try{
        if(typeof name == ""){
            throw Error('Name must be a string');
        }
        if(isNaN(age) || age < 0){
            throw Error('Age must be a positive number');
        }
        console.log('Input is valid');
        
    }catch(error){
        
        console.log(error);
    }
}
validateUserInput("Bilqees" , 3);
validateUserInput("" , 3);

// TODO: Create a function that demonstrates multiple error types
function showErrorType(){
    try{
        if (type === 'type'){
            let num = 10;
            num.toUpperCase();
        } else if(type === 'range'){
            throw new RangeError('Value is out of allowed range');
        } else if ( type === 'reference'){
            console.log('notDeclaredYet');
        }
    }catch(e){
        
        console.log(e.name + ':'+ e.message);
    }
}
showErrorType('type');
showErrorType('reference');
showErrorType('range');


// TODO: Create a collection of helper functions for string manipulation

const stringHelpers = {
    toUpper(text){
        return text.toUpperCase();
    },
    toLower(text){
        return text.toLowerCase();
    },
    reverse(text){
        return text.split('').reverse().join('');
    }
};
console.log(stringHelpers.toLower('Hello Bilqees'));
console.log(stringHelpers.reverse('Hello Bilqees'));

    
    // TODO: Create helper functions for array operations
        function FirstItem(array){
            return array[0];
        }
        function LastItem(array){
            return array[array.length -1];
        }
        function sumNumbers(array){
            return array.length
        }
    let numbers =[ 1,2,3,4,5];
    console.log(FirstItem(numbers));
    console.log(LastItem(numbers));
    console.log(sumNumbers(numbers));

