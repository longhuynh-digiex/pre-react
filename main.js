//fibonacci
const fibonacciGenerator = (position) => {
  if (!isFinite(position)) {
    console.log("Pls enter number");
    return;
  }
  const output = [];
  for (let i = 1; i <= position; i++) {
    if (i === 1) output.push(0);
    if (i === 2) output.push(1);

    if (i > 2) {
      output.push(output[i - 2] + output[i - 3]);
    }
  }
  console.log(`Fibonacci number ${position} is: ` + output[position - 1]);
};

//isPalindrome
const isPalindrome = (str) => {
  if (typeof str !== "string") {
    console.log("Pls enter string");
    return;
  }

  let reverseString = "";
  for (let i = str.length - 1; i >= 0; i--) {
    reverseString += str[i];
  }
  console.log(reverseString === str);
};

//Second largest
const secondLargest = (arr) => {
  if (arr.length < 2) {
    console.log("Pls enter more than 1 number");
    return;
  }
  if (arr.some((a) => !isFinite(a))) {
    return "Pls enter only number";
  }

  arr.sort((a, b) => a - b);

  const mySet = new Set();
  for (let i = 0; i < arr.length; i++) {
    mySet.add(arr[i]);
  }
  console.log([...mySet][1]);
};

const evaluateExpression = (str) => {
  const formattedStr = str.replaceAll(" ", "");
  const nums = [];
  const ops = [];
  let temp = "";

  const cal = () => {
    let b = nums.pop();
    let a = nums.pop();
    let op = ops.pop();

    switch (op) {
      case "+":
        nums.push(a + b);
        break;
      case "-":
        nums.push(a - b);
        break;
      case "*":
        nums.push(a * b);
        break;
      case "/":
        nums.push(a / b);
        break;
      default:
        break;
    }
  };
  for (let i = 0; i < formattedStr.length; i++) {
    if (formattedStr[i].match(/[0-9]/)) {
      temp = temp + formattedStr[i];
      console.log(temp);
      if (i === formattedStr.length - 1) {
        console.log({
          last: formattedStr[i],
        });
        nums.push(parseInt(temp));
      }
    } else {
      if (temp.match(/[0-9]/)) nums.push(parseInt(temp));
      temp = "";
    }
    if (["+", "-", "*", "/", "(", ")"].includes(formattedStr[i])) {
      ops.push(formattedStr[i]);
      if (formattedStr[i] === ")") {
        ops.pop();
        while (ops.length && ops[ops.length - 1] != "(") {
          cal();
        }
        ops.pop();
      }
    }
  }
  while (ops.length) {
    cal();
  }
  console.log(ops);

  console.log(nums);
  //   console.log(ops);

  //   return new Function('return ' + str)()
};

// fibonacciGenerator(5);
// isPalindrome("121");
// secondLargest([12, 3, 3, 2, 22, 2, 12312323,0]);
evaluateExpression("10 * (2 + 3) * (2)");

// console.log(eval("(1+2) * (3 +  5 )"));
