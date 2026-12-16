const promise1 = new Promise((resolve, reject) => {
    let success = true; // Change this to false to simulate a failure
    if (success) {
        resolve("Promise resolved successfully!");  
    } else {
        reject("Promise rejected!");  
    }       
});

promise1
    .then(results => {
        console.log(results);
    })
    .catch(error => {
        console.log(error);
    });

