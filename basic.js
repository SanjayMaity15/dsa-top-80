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

factors(23)
