
let workouts = getWorkouts();
let editIndex = -1;

$(document).ready(function () {
    console.log("Workouts loaded:", workouts);
    displayWorkouts();

    $("#addBtn").click(addWorkout);
    $("#saveBtn").click(saveWorkout);
    $("#cancelBtn").click(function () {
        $("#editPanel").slideUp();
        editIndex = -1;
    });
    $("#closeDetails").click(function () {
        $("#detailsPanel").fadeOut();
    });
});


function displayWorkouts() {
    $("#workoutList").empty();

    if (workouts.length == 0) {
        $("#workoutList").html("<p class='empty'>No workouts logged yet. Add one!</p>");
    }

    for (let i = 0; i < workouts.length; i++) {
        let w = workouts[i];
        let card = "<div class='card' id='card" + i + "'>" +
        "<span class='tag'>" + w.muscleGroup + "</span>" +
        "<h3>" + w.exercise + "</h3>" +
        "<p>" + w.sets + " sets x " + w.reps + " reps @ " + w.weight + " lbs</p>" +
        "<div class='actions'>" +
    "<button onclick='viewWorkout(" + i + ")'>View</button>" +
    "<button onclick='editWorkout(" + i + ")'>Edit</button>" +
        "<button class='deleteBtn' onclick='deleteWorkout(" + i + ")'>Delete</button>" +
        "</div></div>";
        $("#workoutList").append(card);
    }

    $("#count").text(workouts.length);
}


function addWorkout() {
 let exercise = $("#exercise").val();
let muscleGroup = $("#muscleGroup").val();
 let sets = parseInt($("#sets").val());
let reps = parseInt($("#reps").val());
let weight = parseInt($("#weight").val());

    if (exercise == "" || isNaN(sets) || isNaN(reps) || isNaN(weight)) {
        $("#message").text("Please fill in every field.");
        return;
    }

    let newWorkout = {
        exercise: exercise,
        muscleGroup: muscleGroup,
        sets: sets,
        reps: reps,
        weight: weight
    };

    workouts.push(newWorkout);
    console.log("Added:", newWorkout);
    displayWorkouts();

    // new card fades in and is highlighted 


    let newCard = $("#card" + (workouts.length - 1));
    newCard.hide().fadeIn(800).addClass("highlight");
    setTimeout(function () {
        newCard.removeClass("highlight");
    }, 1500);

    $("#message").text("Workout added!");
    $("#exercise").val("");
    $("#sets").val("");
    $("#reps").val("");
    $("#weight").val("");      }

function viewWorkout(index) {
    let w = workouts[index];
    let volume = w.sets * w.reps * w.weight;

    let details = "<h3>" + w.exercise + "</h3>" +
        "<p><strong>Muscle Group:</strong> " + w.muscleGroup + "</p>" +
        "<p><strong>Sets:</strong> " + w.sets + "</p>" +
        "<p><strong>Reps:</strong> " + w.reps + "</p>" +
        "<p><strong>Weight:</strong> " + w.weight + " lbs</p>" +
        "<p><strong>Total Volume:</strong> " + volume + " lbs</p>";

    $("#details").html(details);
    $("#detailsPanel").fadeIn();
    console.log("Viewing:", w);      }


function editWorkout(index) {
    editIndex = index;
    let w = workouts[index];

    $("#editExercise").val(w.exercise);
    $("#editMuscleGroup").val(w.muscleGroup);
    $("#editSets").val(w.sets);
    $("#editReps").val(w.reps);
    $("#editWeight").val(w.weight);

    $("#editPanel").slideDown();
}
















function saveWorkout() {
    if (editIndex == -1) {
        return;
    }

    let sets = parseInt($("#editSets").val());
    let reps = parseInt($("#editReps").val());
    let weight = parseInt($("#editWeight").val());

    if ($("#editExercise").val() == "" || isNaN(sets) || isNaN(reps) || isNaN(weight)) {
        alert("Please fill in every field.");
        return;
    }

    let w = workouts[editIndex];
    w.exercise = $("#editExercise").val();
    w.muscleGroup = $("#editMuscleGroup").val();
    w.sets = sets;
    w.reps = reps;
    w.weight = weight;
    console.log("Updated:", w);

    displayWorkouts();
    viewWorkout(editIndex);
    $("#editPanel").slideUp();
    editIndex = -1;
}

// DELETE
function deleteWorkout(index) {
    console.log("Deleting:", workouts[index]);

    $("#card" + index).fadeOut(600, function () {
      workouts.splice(index, 1);
 displayWorkouts();
    $("#detailsPanel").hide();
     $("#editPanel").hide();
    editIndex = -1;
    $("#message").text("Workout deleted.");
    });
}