// 🟢 Beginner (10 Problems)

// Write a function to reverse a string.
function reverseString(str){
    return str.split('').reverse().join('')
}




// Write a function to check if a string is a palindrome.
function reverseStr(str){
    let revStr = '';
    for(let i = str.length -1 ; i >= 0 ; i--){
        revStr += str[i];
    }
    return revStr;
}

 
// Write a function to find the factorial of a number.
function factorial(fact){
    let factNum = 1;
    for(let i = 1 ; i <= fact ; i ++){
        factNum *= i
    }
    return factNum
}

// Find the maximum number in an array.
let num = [23,43,54,99,54,34,23,12,12];

let largestnum = num[0];

for(let i = 0; i < num.length ;i ++){
    if(num[i] > largestnum){
        largestnum = num[i];
    }
}



// Count the number of vowels in a string.
function getNumOfVowels(str){
    str = str.toLowerCase();
    let vowles = "aeiou";
    let num = 0;
    for(let char of str){
        if(vowles.includes(char)){
            num++
        }
    }
    return num;
}


// Write a function to check if a number is prime.

// Find the sum of all elements in an array.

// Count the frequency of each character in a string.

// Generate the Fibonacci series up to n terms.

// 🟡 Intermediate (10 Problems)

// Remove duplicate elements from an array.

// Flatten a nested array into a single-level array.

// Sort an array in ascending order without using .sort().

// Find the first non-repeating character in a string.

// Merge two arrays and keep only unique elements.

// Implement a counter function using closure.

// Find the largest value in an object.

// Find the second largest number in an array.

// Reverse the words in a string (e.g., "Hello World" → "World Hello").

// Implement a function that performs a deep copy of an object.

// 🔴 Advanced (10 Problems)

// Implement a debounce function.

// Implement a throttle function.

// Implement a custom version of Promise.all.

// Implement an LRU Cache class.

// Write a function that fetches data from an API using async/await.

// Implement an Event Emitter class.

// Implement memoization for a function to improve performance.

// Implement a curry function.

// Write a deep comparison function to check if two objects are equal.

// Implement a Scheduler where at most N async tasks run concurrently.