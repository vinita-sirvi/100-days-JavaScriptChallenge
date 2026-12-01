// let arr = [8, 3, 12, 5, 10];
// sum = 0
// for(let i of arr){
//     sum+=i;
// }
// console.log("Total : " + sum)


// let arr = [8, 3, 12, 5, 10];
// let largest = arr[0];
// for(let num of arr){
//     if(num>largest){
//         largest = num;
//     }
// }
// console.log(largest)


// let arr = [8, 3, 12, 5, 10];
// let smallest = arr[0];
// for(let num of arr){
//     if(num<smallest){
//         smallest= num
//     }
// }
// console.log(smallest)

// let arr = [8, 3, 12, 5, 10];
// let largest = arr[0];
// let secondLargest;
// for(let num of arr){
//     if(num>largest){
//         secondLargest = largest;
//         largest = num
//     }else if(num>secondLargest && num!==largest){
//         secondLargest = num;
//     }
// }
// console.log(secondLargest)


// let arr = [8, 3, 12, 5, 10, 18, 20];
// let sum = 0;
// for(let num of arr){
//     if(num%2==0){
//         sum+=1
//     }
// }
// console.log("Even Count = " + sum)

// let arr = [8, 3, 12, 5, 10, 18, 20];
// let sum = 0;
// for(let num of arr){
//     if(num%2!=0){
//         sum+=num
//     }
// }
// console.log(sum)

// let arr = [8, 3, 12, 5, 10];
// let found = false;
// for(let num of arr){
//     if(num===50){
//         found = true;
//         break;
//     }
// }
// console.log(found);



// Q6. Remove duplicate element (Without set)
// let arr = [1,2,2,3,4,3,5,1];
// let unique = [];
// for(let i = 0; i<arr.length; i++){
//     let isDuplicate = false;
//     for(let j = 0; j<unique.length; j++){
//         if(arr[i] === unique[j]){
//             isDuplicate = true;
//             break;
//         }
//     }
//     if(!isDuplicate){
//         unique.push(arr[i]);
//     }
// }
// console.log(unique)



// Q7. Check if array is sorted. 
// let arr = [2, 7, 12, 17];
// for(let i = 1; i<arr.length; i++){
//     if(arr[i-1]>arr[i]){
//         console.log(false);
//     }
// }
// console.log(true);


// // Q8. Reverse only a part of an Array. 
// let arr = [1,2,3,4,5,6,7];
// let arr2 = [arr[0]];

// for(let i = arr.length - 2; i >= 1; i--){
//     arr2.push(arr[i]);
// }

// arr2.push(arr[arr.length - 1]);

// console.log(arr2);


// Q9. Rotate an array left by one position . 
// let arr = [1, 2, 3, 4, 5, 6];
// let n = arr.length;
//  for (let i = 0; i < 1; i++) {
//         // Left rotate the array by one position
//         let first = arr[0];
//         for (let j = 0; j < n - 1; j++) {
//             arr[j] = arr[j + 1];
//         }
//         arr[n - 1] = first;
//     }
// console.log(arr)


// Q10. Rotate an array right by one position . 
// let arr =[1,2,3,4,5,6];
// n = arr.length;
// for(let i = 0; i < 1 ; i++){
//     let last = arr[n-1];
//     for(let j = 0; j=n-1; j++){
//         arr[j] = arr[n-1];
//     }
// }


// Q10. Find the missing number
// let ravi = arr[0];
// for(let i = 0; i<arr.length; i++){
//     if(arr[i] != ravi){
//         console.log(ravi);
//         break;

//     }
//     ravi +=1
// };

// let arr = [1, 2, 3, 5, 6, 7];
// let n = arr.length+1;
// let expected =(n * (n + 1)) / 2;
// let actual = 0;
// let ravi = arr[0]
// for(let i = 0; i<arr.length; i++){
//     actual+=arr[i];
// }
// let missing = expected-actual;
// console.log(missing)

// Q11. Find the second smallest number in an array without sorting. 
// let arr = [12, 5, 8, 3, 15, 6];
// let smallest = Infinity;
// let SecondSmallest = Infinity;
// for (let i = 0; i<arr.length; i++){
//     if(arr[i]<smallest){
//         SecondSmallest = smallest;
//         smallest= arr[i];
//     }
//     else if(arr[i]<SecondSmallest && arr[i]>smallest){
//         SecondSmallest = arr[i];
//     }
// }
// console.log(SecondSmallest)

// Q12 — Find the second largest AND second smallest in ONE loop. 
// let arr = [12, 5, 8, 3, 15, 6];
// let largest = - Infinity;
// let secondLargest = - Infinity;
// let smallest = Infinity;
// let SecondSmallest = Infinity;
// for(let i = 0; i < arr.length; i++){
//     if(arr[i]<smallest || (arr[i]<secondSmallest && arr[i]>smallest)){
//         secondSmallest = smallest;
//         smallest= arr[i];
//         secondSmallest = arr[i];
//         // console.log(smallest)
//         // secondLargest = largest;
//         // largest = arr[i]
//         // console.log(largest)

//     }
//     else if(arr[i]>largest || (arr[i]>secondLargest && arr[i]<largest) ){
//         secondLargest = largest;
//         largest = arr[i];
//         secondLargest = arr[i]
//     }

// }
// console.log(secondLargest);
// console.log(secondSmallest)



// Q12 — Find the second largest AND second smallest in ONE loop. 
// let arr = [12, 5, 8, 3, 15, 6];
// let largest = - Infinity;
// let secondLargest = - Infinity;
// let smallest = Infinity;
// let SecondSmallest = Infinity;
// for(let i = 0; i < arr.length; i++){
//     if(arr[i]<smallest){
//         secondSmallest = smallest;
//         smallest= arr[i];
//     }
//     else if(arr[i]<secondSmallest && arr[i]>smallest){
//         secondSmallest = arr[i]
//     }
//     if(arr[i]>largest ){
//         secondLargest = largest;
//         largest = arr[i];
//     }
//     else if(arr[i]>secondLargest && arr[i]<largest){
//         secondLargest = arr[i]
//     }

// }
// console.log(largest);
// console.log(secondLargest);
// console.log(smallest);
// console.log(secondSmallest);


// Q13 — Find the frequency of a given number. 
// let arr = [2, 5, 2, 8, 2, 10, 5];
// let target = 2;
// let count = 0;
// for(let i = 0; i<arr.length; i++){
//     if(arr[i]===target){
//         count+=1;
//     }
// }
// console.log(count)

// Q14 — Find the frequency of EVERY element. 
// let arr = [2, 5, 2, 8, 2, 5];
// let arr2 =[]
// let count = 0;
// for(let i = 0; i<arr.length; i++){
//     let target = arr[i];
//     let count = 0;

//     for(let j = 0; j<arr.length; j++){
//         if(arr[j] == target){
//             count+=1;
//         }
//     }
//     console.log(target, "-", count)
// };


// Q15 — Find the first duplicate 
let arr = [4, 7, 2, 7, 9, 2, 5];
let target = arr[0];
for(let i = 1; i<arr.length; i++){
    if(target == arr[i]){
        
    }
}
