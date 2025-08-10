function fetchData(gk) {
    console.log("Fetching data...");
    setTimeout(() => {
        console.log("Data fetched!");
        gk(); // Callback function gets called here
    }, 1000);


    // setInterval(() => console.log("Hi gururaj"), 2000);
}

function processData() {
    console.log("Processing data...");
}

fetchData(processData);
