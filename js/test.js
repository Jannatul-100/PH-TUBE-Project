// const isVerified = true;

// // if(isVerified === true){
// //     console.log('verified')
// // }
// // else{
// //     console.log('Not verified')
// // }
// console.log(`${isVerified === true ? "verified" : "Not verified" }`);

function getTimeString(time){
    //get hour and rest sec
    const hour = parseInt(time / 3600);
    let remainingSec = time % 3600; 
    const minute = parseInt(remainingSec / 60);
    remainingSec = remainingSec % 60;
    return `${hour} hour ${minute} minute ${remainingSec} second ago`;
}
console.log(getTimeString(4320))


/**
 * 1. load and display data initially
 * 2. On click load and display data
 * 3. complex object accessing
 * 4.toggle active class functionality
 * 5. search functionality
 * 6. load and display single data
 * 7. display data in a modal
 * 8. load and display single category data
 * 9. conditional rendering: if array dont have any data
 * 10. conditional rendering: if a value empty
 * 11. conditional rendering: if a value length is zero
 */