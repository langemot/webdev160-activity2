function checkAge() {
    // Get the input value
    let ageInput = document.getElementById("ageInput").value;
    let resultDiv = document.getElementById("result");
    
    // Log to console for debugging
    console.log("Input value:", ageInput);
    
    // Check if input is empty
    if (ageInput === "") {
        resultDiv.textContent = "Please enter your age";
        resultDiv.className = "invalid";
        console.log("Error: Empty input");
        return;
    }
    
    // Convert to number
    let age = Number(ageInput);
    console.log("Converted to number:", age);
    
    // Check if input is not a number
    if (isNaN(age)) {
        resultDiv.textContent = "Invalid age - please enter a number";
        resultDiv.className = "invalid";
        console.log("Error: Not a number");
        return;
    }
    
    // Check if age is realistic (0-150)
    if (age < 0 || age > 150) {
        resultDiv.textContent = "Invalid age - please enter a realistic age (0-150)";
        resultDiv.className = "invalid";
        console.log("Error: Age out of realistic range");
        return;
    }
    
    // Check if adult or minor
    if (age >= 18) {
        resultDiv.textContent = `You are ${age} years old - You are an adult`;
        resultDiv.className = "adult";
        console.log("Result: Adult");
    } else {
        resultDiv.textContent = `You are ${age} years old - You are a minor`;
        resultDiv.className = "minor";
        console.log("Result: Minor");
    }
}