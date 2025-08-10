// function guru(callback)
// {
//     console.log("Fetching Data");
//     setTimeout(() =>
//     {
//         console.log("Data fetched!");
//         callback();
//     },5000)
// }
//
//
// function siddu(callbackgk)
// {
//     console.log("Processed Data guru");
//
//     setTimeout(() =>
//     {
//         console.log("Data fetched!888888");
//         callbackgk();
//
//
//     },3000)
// }
//
// function suvarna()
// {
//     console.log("Processed Data11111");
// }
//
// guru(siddu(suvarna()));



function shimlaa(callback8)
{
    console.log("hI Shimlaa");

    setTimeout( ()  =>
    {
        console.log("HI Shimlaa  processing Data");

        callback8();
    },5000)
}





console.log("--------------------------------------------------------");



function guru(callback) {
    console.log("Fetching Data");
    setTimeout(() => {
        console.log("Data fetched!");
        callback();
    }, 5000);
}

function siddu(callbackgk) {
    console.log("Processed Data guru");

    setTimeout(() => {
        console.log("Data fetched!888888");
        callbackgk();
    }, 10000);
}

function suvarna() {
    console.log("Processed Data11111");
}

guru(() => siddu(suvarna)); // passing suvarna as a callback to siddu






shimlaa(() => guru(() => siddu(suvarna)));


function kashmir()
{
    console.log("processing again");

    setTimeout( () => {
        console.log("processing again");
    },80000);
}

kashmir(()=>shimlaa(() => guru(() => siddu(suvarna))));




function gujarat()
{
    console.log("GUJARATH processing again");

    setTimeout( ()=>
    {
        console.log("GUJARATH processing again");
    },5000)
}




gujarat(()=>kashmir(()=>shimlaa(() => guru(() => siddu(suvarna)))));


