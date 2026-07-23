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

let arr = [8, 3, 12, 5, 10];
let found = false;
for(let num of arr){
    if(num===50){
        found = true;
        break;
    }
}
console.log(found);