let promise = new Promise((resolve, reject) => {
    resolve(100);
});

promise.then((data) => {
    console.log(data + 50);
});





let paymentPromise = new Promise((resolve, reject) => {
    let payment = false;

    if (payment) {
        resolve("Payment successful");
    } else {
        reject("Payment failed");
    }
});

paymentPromise
    .then((result) => {
        console.log(result);
    })
    .catch((error) => {
        console.log(error);
    });




let myPromise = new Promise((resolve, reject) => {
    reject("Server error");
});

myPromise
    .then((result) => {
        console.log("Success:", result);
    })
    .catch((error) => {
        console.log("Error:", error);
    })
    .finally(() => {
        console.log("Request completed");
    });




let promise1 = new Promise((resolve, reject) => {
    resolve("Hello");
});

promise1
    .then((result) => {
        console.log(result);
        return "JavaScript";
    })
    .then((result) => {
        console.log(result);
    })
    .finally(() => {
        console.log("Done");
    });



Promise.resolve(10)
    .then((result) => {
        return result * 2;
    })
    .then((result) => {
        return result + 5;
    })
    .then((result) => {
        console.log(result);
    });




async function calculate() {
    return 100;
}

let result = calculate();

console.log(result);





function getNumber() {
    return Promise.resolve(50);
}

async function calculate() {
    let num = await getNumber();

    console.log(num + 25);
}

calculate();






console.log("A");

async function test() {
    console.log("B");

    await Promise.resolve();

    console.log("C");
}

test();

console.log("D");








console.log("1");

setTimeout(() => {
    console.log("2");
}, 0);

Promise.resolve().then(() => {
    console.log("3");
});

console.log("4");












async function test() {
    try {
        let result = await Promise.reject("Something went wrong");

        console.log("Success");

    } catch (error) {
        console.log("Error:", error);
    }

    console.log("Function completed");
}

test();