// //Print numbers 1–3, each number repeated 5 times
// for(let i =1; i<=3; i++){
//     let row =""
//     for(let j =1; j <=4; j++){
//         row= row+"*";
//     }
//     console.log(row);
// }

// for(let i = 1; i <=4; i++){
//     let str=""
//     for(let j = 1; j<=4; j++){
//         str+=i
//     }
//     console.log(str)
// }

// for(let i = 1; i<=3; i++){
//     let str=""
//     for(let j = 1; j<=4; j++){
//         str+=j
//     }
//     console.log(str)
// }

// for(let i = 1; i<=3; i++){
//     let str=""
//     for(let j =4; j>=1; j--){
//         str+=j
//     }
//     console.log(str)
// }

// for(let i = 1; i<=4; i++){
//     let str=""
//     for(let j=1 ; j<=i; j++){
//         str+=j
//     }
//     console.log(str)
// }


// Q1 
// ****
// ****
// ****
// for(let i=1; i<=3; i++){
//     let str = ""
//     for(let j = 1; j<=4; j ++){
//         str+="*"
//     }
//     console.log(str)
// }

// Q2

// Print:

// #####
// #####
// #####
// #####

// for(let i = 1; i <=4; i++){
//     str = ""
//     for(let j =1; j<=5; j++){
//         str+="#"
//     }
//     console.log(str)
// }

// Q3

// Print:

// 1111
// 1111
// 1111

// for(let i = 1; i <=3; i++){
//     str = ""
//     for(let j =1; j<=4; j++){
//         str+="1 "
//     }
//     console.log(str)
// }

// Q4

// Print:

// 1234
// 1234
// 1234

// for(let i =1; i<=3; i++){
//     str=""
//     for(let j =1; j<=4; j++){
//         str+=j
//     }
//     console.log(str)
// }

// Q5

// Print:

// 4321
// 4321
// 4321

// for(let i =1; i<=3; i++){
//     str=""
//     for(let j =4; j>=1; j--){
//         str+=j
//     }
//     console.log(str)
// }

// Q6

// Print:

// ABCD
// ABCD
// ABCD

// for(let i = 1; i<=3; i++){
//     let str=""
//     for(let j =0; j<=3; j++){
//         str+=String.fromCharCode(65 + j); 
//     }
//     console.log(str)
// }


// Q7
// Print:
// AAAA
// BBBB
// CCCC
// DDDD

// for(let i = 0; i<=3; i++){
//     str=""
//     for(let j = 1; j<=4; j++){
//         str+=String.fromCharCode(65 + i)
//     }
//     console.log(str)
// }

// Q8

// Print coordinate pairs:

// (1,1)
// (1,2)
// (1,3)
// (2,1)
// (2,2)
// (2,3)
// (3,1)
// (3,2)
// (3,3)

// for(let i = 1; i<=3; i++ ){
//     for(j=1; j<=3; j++){
//         console.log("(" + i + "," + j + ")")
//     }
// }

// Q9

// Without printing anything, answer this:

// for(let i = 1; i <= 4; i++){
//     for(let j = 1; j <= 6; j++){
//         // ?
//     }
// }
// 6 iterations

// Q10

// Print:

// Row 1 : 1 2 3
// Row 2 : 1 2 3
// Row 3 : 1 2 3

// for(let i =1; i<=3; i++){
//     str=""
//     for(let j= 1; j<=3; j++){
//         str+=j
//     }
//     console.log("Row "+ i + ":" + str)
// }

// Bonus Question
// 2222
// 3333
// 4444
// 5555

// for(let i =2; i<=5; i++){
//     str=""
//     for(j=2; j<=5; j++){
//         str+=i
//     }
//     console.log(str)
// }






// Pattern printing
// Q1
// 1
// 12
// 123
// 1234
// 12345
// for(let i =1; i<=5; i++){
//     let str=""
//     for(j = 1; j<=i; j++){
//         str+=j
//     }
//     console.log(str)
// }


// Q2
// 5
// 54
// 543
// 5432
// 54321
// for(let i = 1; i<=5; i++){
//     let str = ""
//     for(let j = 5; j>=6-i; j--){
//         str +=j
//     }
//     console.log(str)
// }


// Q3
// 5
// 56
// 567
// 5678
// 56789
// for(let i = 5; i<=9; i++){
//     let str=""
//     for(j = 5; j<=i; j++){
//         str+=j
//     }
//     console.log(str)
// }

// Q4
// 9
// 98
// 987
// 9876
// 98765
// for(let i = 1; i<= 5; i++){
//     let str=""
//     for(let j = 9; j>=10-i ; j--){
//         str +=j
//     }
//     console.log(str)
// }



// Q5
// 1
// 22
// 333
// 4444
// 55555
// for(let i = 1; i<=5; i++){
//     str=""
//     for(let j =1; j<=i; j++){
//         str+=i
//     }
//     console.log(str)
// }

// Q6
// 11
// 222
// 3333
// 44444
// 555555
// for(let i = 1; i <=5; i++){
//     str=""
//     for(let j = 1; j<=i+1; j++){
//         str +=i
//     }
//     console.log(str)
// }


// Q7
// 12
// 123
// 1234
// 12345
// 123456
// for(let i = 1; i<=5; i++){
//     str=""
//     for(let j = 1; j<=i+1; j++){
//         str+=j
//     }
//     console.log(str)
// }


// Q8
// 12345
// 1234
// 123
// 12
// 1
// for(let i = 1;  i<= 5; i++){
//     str=""
//     for(let j = 1; j<=6-i; j++){
//         str+=j
//     }
//     console.log(str)
// }

// Q9
// 54321
// 5432
// 543
// 54
// 5
// for(let i = 1; i<=5; i++){
//     str=""
//     for(let j = 5; j>=i; j--){
//         str+=j
//     }
//     console.log(str)
// }

// Q10
// 55555
// 4444
// 333
// 22
// 1
// for(let i = 5; i>=1; i--){
//     str=""
//     for(let j = 1; j<=i; j++){
//         str+=i
//     }
//     console.log(str)
// }


// Q11
// A
// AB
// ABC
// ABCD
// ABCDE
// for(let i = 0; i<=4; i++){
//     let str=""
//     for(let j = 0; j<=i; j++){
//         str +=String.fromCharCode(65 + j); 
//     }
//     console.log(str)
// }

// Q12
// E
// ED
// EDC
// EDCB
// EDCBA
// for(let i = 4; i >= 0; i--){
//     str=""
//     for(let j = 4;j>=i; j--){
//         str+=String.fromCharCode(65 + j);
//     }
//     console.log(str)
// }

// Q13
// AAAAA
// BBBB
// CCC
// DD
// E
// for(let i = 0; i<=4; i++){
//     let str=""
//     for(let j = 0; j<=4-i; j++){
//         str +=String.fromCharCode(65 + i); 
//     }
//     console.log(str)
// }


// Q14
// ABCDE
// ABCD
// ABC
// AB
// A
// for(let i = 0; i<=4; i++){
//     let str=""
//     for(let j = 0; j<=4-i; j++){
//         str += String.fromCharCode(65+j)
//     }
//     console.log(str)
// }


// Q15
// Z
// ZY
// ZYX
// ZYXW
// ZYXWV
// for(let i = 0; i<=4; i++){
//     let str=""
//     for(let j = 0; j<=i; j++){
//         str += String.fromCharCode(90 - j);
//     }
//     console.log(str)
// }

// Logical Building Questions
// Q1
// 1
// 21
// 321
// 4321
// 54321
// for(let i = 1; i <=5; i++){
//     let str=""
//     for(let j = i; j>=1; j--){
//         str+=j
//     }
//     console.log(str)
// }



// Q2
// 5
// 45
// 345
// 2345
// 12345
// for(let i = 5; i>=1; i--){
//     let str = ""
//     for(j = i ; j <=5; j++){
//         str+=j
//     }
//     console.log(str)
// }

// Q3
// 12345
// 2345
// 345
// 45
// 5
// for(let i = 1; i<=5; i++){
//     str=""
//     for(j = i; j<=5; j++){
//         str+=j
//     }
//     console.log(str)
// }

// Q4
// 1
// 23
// 456
// 78910
// 1112131415
let num = 1
for(i = num; i<=5; i++){
    str=""
    for(j=num; j<=15; j++){
        str+=i
    }
}
console.log(str)




// 2
// 23
// 234
// 2345
// 23456
// for(let i = 2; i<=6; i++){
//     let str=""
//     for(let j =2; j<=i; j++){
//         str +=j
//     }
//     console.log(str)
// }



// 12
// 123
// 1234
// 12345
// 123456
// for(let i = 1; i<=5; i++){
//     str=""
//     for(let j = 1; j<=i+1; j++){
//         str+=j
//     }
//     console.log(str)
// }


// 55
// 544
// 5433
// 54322
// 543211
// for(let i = 1; i<=5; i++){
//     let str = ""
//     for(let j = 5; j>=(6-i); j--){
//         str +=j
//         str1= str+j
//     }
//     console.log(str1)
// }


