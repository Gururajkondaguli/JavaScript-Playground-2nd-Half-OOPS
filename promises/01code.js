// Create a new Promise
let orderFood = new Promise(function(resolve, reject) {
    let foodDelivered = true;  // Change this to false to test rejection

    if(foodDelivered) {
        resolve("Food delivered successfully!");  // Success
    } else {
        reject("Failed to deliver food.");  // Error
    }
});

// Using the promise
orderFood
    .then(function(message) {
        console.log(message);  // Runs if resolved
    })
    .catch(function(message) {
        console.log(message);  // Runs if rejected
    });
