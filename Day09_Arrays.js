// Revision warm-up
// Before learning new concepts, let's revise what you already know.

// Q1. What will be the output?
// let arr = [10, 20, 30, 40];
// console.log(arr.length);
// console.log(arr[0]);
// console.log(arr[arr.length - 1]);
// output : 4
// 10
// 40


// Q2. What is the difference between these two?
// let a = [10, 20, 30];
// let b = "10,20,30";
// a is a array and b is string . 

// Q3. What will be the output?
// let arr = [5, 10, 15];
// arr.push(20);
// arr.pop();
// console.log(arr);
// Output : [5, 10, 15] 

// Q4. What is the difference between push() and unshift()?
// push add at the end of the array and unshift add the beggining of the array. 


// Guided coding – Find maximum and minimum 
let arr = [10, 25, 5, 40, 15];
let max = arr[0]
let min = arr[0];
for(let i = 0; i<arr.length; i++){
    if(arr[i]>max){
        max = arr[i]
    }
    if(arr[i]<min){
        min = arr[i]
    }
}
console.log(max)
console.log(min)



// Independent practice – Day 9
// After completing the guided task, try these in order.
// Q1. Find the sum of all array elements
// let arr = [10, 20, 30, 40, 50];
// Expected output: 150
// Hint: Start sum at zero and add every element.
let arr1 = [10,20,30,40,50]
let sum = 0;
for(let i = 0; i<arr1.length; i++){
    sum = sum + arr1[i]
}
console.log(sum)


// Q2. Count even and odd numbers
// let arr = [10, 15, 20, 25, 30, 35];
// Expected output:
// Even: 3
// Odd: 3
// Hint: Use % 2.
let arr2 = [10, 15, 20, 25, 30, 35];
evenCount = 0;
oddCount = 0
for(let i = 0; i < arr2.length; i++){
    if(arr2[i]%2===0){
       evenCount++
    }
    else{
       oddCount++
    }
}
console.log(evenCount)
console.log(oddCount)



// Q3. Find the second-largest distinct number
// let arr = [10, 30, 20, 50, 40];
// Expected output: 40
// Hint: Remember our Day 7 second-largest logic. Now apply it to an array.
let arr3 = [10,30,20,50,40];
let largest = -Infinity
let second_largest = -Infinity
for(let i = 0; i< arr3.length; i++){
    if(arr3[i]>largest){
        second_largest = largest;
        largest = arr3[i];
    }
    else if(arr3[i]>second_largest && arr3[i]<largest){
        second_largest = arr3[i]
    }
}
console.log(largest)
console.log(second_largest)


// Q4. Find duplicate values
// let arr = [1, 2, 3, 2, 4, 3, 5];
// Expected output:
// 2
// 3
// Hint:
// - Use nested loops.
// - Compare the current element with other elements.
// - Avoid printing the same duplicate multiple times.
let arr4 = [1, 2, 2, 2, 3, 3, 4];
for(let i = 0 ; i<arr4.length; i++){
    let alreadychecked = false;
    let found = false
    for(let j = 0; j < i;  j++){
        if(arr4[i] === arr4[j]){
            // console.log(arr4[i])
            alreadychecked = true;
            break;
        }
    }
    for (let k = i + 1; k < arr4.length; k++) {

        if (arr4[i] === arr4[k]) {
            found = true;
            break;
        }
    }
    if(alreadychecked === false && found === true){
        console.log(arr4[i])
    }
}



// Q5. Reverse an array without using reverse()
// let arr = [1, 2, 3, 4, 5];
// Expected output:
// [5, 4, 3, 2, 1]
// Hint: You can use a new empty array and loop backwards.
let arr5 = [1,2,3,4,5]
let reverse = []
for(let i = arr5.length-1; i>=0 ; i--){
    reverse.push(arr5[i])
}
console.log(reverse)


// 9. Interview questions
// We'll answer these after the coding exercises.
// 1. What is an array in JavaScript?
// Arrays are the function which can declare so many values in single variable . 

// 2. What is the difference between slice() and splice()?
// slice() does not modify orginal array splice() can modify orginal array. 

// 3. What is the difference between push() and unshift()?
// push() add the element at the end of the array and unshift add element at the begining of the array . 

// 4. Why do we use i < arr.length?
// to iterate through the end of the array . 

// 5. Can an array store different data types?
// it can store diffrent datatypes . 

// 6. Are JavaScript arrays mutable?
// yess they are mutable . 




// 1. Why do we initialize alreadychecked and found inside the outer loop?
// because we have to check the value appeared before or does this value appeared again later . 

// 2. Why do we use break after finding a duplicate?
// to skip the further execution because that value has alreadychecked. 

// 3. What is the difference between j < i and k = i + 1 in your duplicate-finding solution?
// k = i + 1 means We start checking from the next index after the current element and j < i check only elements BEFORE the current index i. 