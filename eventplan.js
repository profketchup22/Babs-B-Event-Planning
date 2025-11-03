// Babs-B-Event-Planning/eventplan.js

// task 1
// function takes name and role
// return "Name: X, Role: Y"

// task 2
// multiply attendees * costPerAttendee
// if attendees > 100, apply 10% discount
// return total

// task 3
// check if email contains "@" AND "."
// return true or false


// Task 1: Generate Attendee Badge
const generateBadge = (name, role) => {
    return `Name: ${name}, Role: ${role}`;
};

console.log(generateBadge("Babsy", "Human-being"));

// console outout : Name: Babsy, Role: Human-being


// task 2: Calculate Total Cost
const calculateCost = (numAttendees, costPerAttendee) => {
    let total = numAttendees * costPerAttendee;
    if (numAttendees > 100) {
        total = total * 0.9; // apply 10% discount
    }
    return total;
};

console.log(calculateCost(115, 15)); 

//console output : 1552.5


// task 3: Validate Email Address
const validateEmail = (email) => {
    return email.includes("@") && email.includes(".");
};

console.log(validateEmail("babsyforever5000@gaymail.com")); // true
console.log(validateEmail("babsyforever5000gaymailcom")); // false

/* 

Presentation notes

1. Used parameters to make our functions reusable
2  Used return statements so values can be used later
3. Followed single responsibility so functions are small and clean
4. Wrote test cases to verify correctness


*/