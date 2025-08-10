let task1 = new Promise(function(resolve, reject) {
    let done = true;  // Change to false to simulate failure
    if(done) {
        resolve("Task 1 completed");
    } else {
        reject("Task 1 failed");
    }
});

let task2 = new Promise(function(resolve, reject) {
    let done = true;  // Change to false to simulate failure
    if(done) {
        resolve("Task 2 completed");
    } else {
        reject("Task 2 failed");
    }
});

// Chain promises:
task1
    .then(function(result) {
        console.log(result);
        return task2;  // Proceed to next task
    })
    .then(function(result) {
        console.log(result);  // Runs if Task 2 is completed
    })
    .catch(function(error) {
        console.log(error);  // Runs if any task fails
    });
