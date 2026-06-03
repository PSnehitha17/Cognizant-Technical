function calculate() {

    let a = 10;
    let b = 20;

    console.log("Debug Start");
    console.log("Value of a:", a);
    console.log("Value of b:", b);

    let result = a + b;

    console.log("Result:", result);

    document.getElementById("output").innerText =
        "Result is: " + result;

    
    debugger;

    let finalValue = result * 2;

    console.log("Final Value:", finalValue);
}