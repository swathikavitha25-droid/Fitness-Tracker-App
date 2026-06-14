let totalCalories = 0;

function addWorkout() {

    let activity = document.getElementById("activity").value;
    let duration = document.getElementById("duration").value;
    let calories = document.getElementById("calories").value;

    if(activity === "" || duration === "" || calories === "") {
        alert("Please fill all fields");
        return;
    }

    let table = document.getElementById("workoutList");

    let row = table.insertRow();

    row.insertCell(0).innerHTML = activity;
    row.insertCell(1).innerHTML = duration + " mins";
    row.insertCell(2).innerHTML = calories;

    totalCalories += parseInt(calories);

    document.getElementById("totalCalories").innerHTML = totalCalories;

    // Clear input fields
    document.getElementById("activity").value = "";
    document.getElementById("duration").value = "";
    document.getElementById("calories").value = "";
}