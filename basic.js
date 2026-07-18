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

console.log(lcmOfTwoNumber(12, 45))
