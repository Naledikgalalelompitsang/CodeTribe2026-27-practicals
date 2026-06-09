// while loop


let number = [12,5,8,21,14,3,10]
let i = 0;
while (i< number.length){
    if (number[i]% 2 === 0){
        console.log(number[i])
    }
    i++;
}


// for loop 

for (let i =1; i <= 10; i++){
    if (i === 3|| i===6){
        continue;
    }
    console.log (i);
}

// nested loop

let numbers =[5,3,1,7,6,10,2,9,0,8,4];
for (let i = 0; i<numbers.length; i++){
    for(let j =0; j< numbers.length -1; j++){
        if(numbers[j]> numbers[j+1]){
            let temp = numbers[j];
            numbers[j]= numbers[j+1];
            numbers[j+1]=temp;
        }
    }
} 
console.log(numbers);