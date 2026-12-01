// Task 1: Calculate area and perimeter of a rectangle
const boxLength = 22;
const boxWidth = 13;
const boxArea = boxLength * boxWidth;
const boxPerimeter = 2 * (boxLength + boxWidth);
console.log(`Rectangle (${boxLength}x${boxWidth}) -> Area: ${boxArea}, Perimeter: ${boxPerimeter}`);

// Task 2: Check whether a number is even using %
const targetNum = 76;
const evenCheck = targetNum % 2 === 0;
console.log(`Is ${targetNum} even?:`, evenCheck);

// Task 3: Convert temperature from Celsius to Fahrenheit
const degCelsius = 30;
const degFahrenheit = (degCelsius * 9) / 5 + 32;
console.log(`${degCelsius}°C = ${degFahrenheit}°F`);