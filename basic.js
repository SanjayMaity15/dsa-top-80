// 1

function gcdOfTwoNumber(num1, num2) {
  let min = num1 > num2 ? num2 : num1;

  for (let i = min; i >= 1; i--) {
    if (num1 % i === 0 && num2 % i === 0) {
      return i;
    }
  }
}
// console.log(gcdOfTwoNumber(12, 18))

function gcd(a, b) {
  while (b !== 0) {
    let remiander = a % b;
    a = b;
    b = remiander;
  }

  return a;
}

// console.log(gcd(18, 48))

// 2

function lcmOfTwoNumber(num1, num2) {
    return (num1 * num2) / gcd(num1, num2)
}

// console.log(lcmOfTwoNumber(12, 45))


// 3

function checkPrime(n){
    if(n < 2){
        return false
    }

    for(let i = 2; i <= n / 2;i++){
        if(n % i === 0){
            return false
        }
    }

    return n
}

// console.log(checkPrime(4))

// 4 

for(let i = 45; i <= 345; i++){
    let ans = checkPrime(i)    
    if(ans){
        // console.log(ans)
    }
}


// 5 

function factors(n){
    for(let i = 1; i <= n; i++){
        if(n % i === 0){
            console.log(i)
        }
    }
}

// factors(23)


// 6

function coPrime(a, b){
    return gcd(a, b) === 1
}

// console.log(coPrime(8, 15))
// console.log(coPrime(12, 18))


// 7

function reverseANumber(n){
    let rev = 0;
    while(n !== 0){
        let rem = n % 10;
        rev = rev * 10 + rem;
        n = Math.floor(n / 10)
    }

    return rev
}

// console.log(reverseANumber(321))

// 8

function checkPalindrome(n){
    return reverseANumber(n) === n
}

// console.log(checkPalindrome(121))


// 9

function armstrongNumber(n){
    let temp = n;
    let total = 0
    while(n !== 0){
        let digit = n % 10;
        total += Math.pow(digit, 3)
        n = Math.floor(n / 10)
    }

    return temp === total
}

// console.log(armstrongNumber(153))

// 10

function factorial(n){
    let fact = 1;

    for(let i = 1; i <= n; i++){
        fact *= i
    }

    return fact
}

// console.log(factorial(6))


// 11

function fibonacciSeries(n){
    let a = 0;
    let b = 1;


    for(let i = 0; i < n; i++){
        console.log(a)
        let next = a + b;
        a = b;
        b = next;
    }
}

// fibonacciSeries(10)

// 12

function nthFibonacci(n){
    let a = 0;
    let b = 1;


    for(let i = 1; i < n; i++){
        
        let next = a + b;
        a = b;
        b = next;
    }

    return a
}

// console.log(nthFibonacci(10))

// 13

function sumofDigits(n){
   
    let total = 0
    while(n !== 0){
        let digit = n % 10;
        total += digit
        n = Math.floor(n / 10)
    }

    return total
}


// console.log(sumofDigits(123))

// 14
function sumofDigits(n){
   
    let total = 0
    while(n !== 0){
        let digit = n % 10;
        total += 1
        n = Math.floor(n / 10)
    }

    return total
}


console.log(sumofDigits(1234))

// console.log(sumofDigits(123))

