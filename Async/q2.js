/*
Task 2: The "Multi-Step" Authentication
Goal: Practice "Chaining" or sequential awaits (One thing after another).
● The Scenario: A user logs in. You need to find the user first, then check their
subscription.
● The Functions:
1. getUser(username): Resolves with { name: "Rahul", type:
"Premium" } after 1.5s.
2. checkSubscription(user): Takes the user object. If type is "Premium",
resolve with "Access Granted to Netflix". Otherwise, reject with
"Please Subscribe".

● The Requirement: Create a "Consumer" function that calls getUser first, then passes
that result into checkSubscription.
*/
function getUser(username){
    resolve = new Promise((resolve, reject) => {
        if(username!=="Rahul"){
            reject("Username is required");
        }
        setTimeout(() => {
            resolve({ name: "Rahul", type: "Premium" });
        },1500);
    });
    return resolve;
}

function checkSubscription(user){
    if(user.type ==="premium" || user.type ==="Premium"){
        return Promise.resolve("Access Granted to Netflix");
    }
    else{
        return Promise.reject("Please Subscribe");
    }
}

async function Consumer(username) {
    try{
        const user = await getUser(username);
        const access = await checkSubscription(user);
        console.log(access);
    }
    catch(err){
        console.log(err);
    }
}

// Consumer("Rahul");
Consumer("Guest");