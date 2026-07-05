// Selecting Elements

const taskInput = document.getElementById("taskInput");
const priority = document.getElementById("priority");
const addTask = document.getElementById("addTask");

const todo = document.getElementById("todo");

const preview = document.getElementById("preview");

const charCount = document.getElementById("charCount");

const todoCount = document.getElementById("todoCount");
const progressCount = document.getElementById("progressCount");
const doneCount = document.getElementById("doneCount");


// Character Counter

taskInput.addEventListener("input", function(){

    let remaining = 60 - taskInput.value.length;

    charCount.textContent = remaining + " Characters Left";

});


// Priority Preview

priority.addEventListener("change", function(){

    preview.textContent = priority.value;

    preview.className = "badge";

    if(priority.value === "High"){

        preview.classList.add("high");

    }

    else if(priority.value === "Medium"){

        preview.classList.add("medium");

    }

    else{

        preview.classList.add("low");

    }

});


// Add Task

addTask.addEventListener("click", function(){

    let text = taskInput.value.trim();

    if(text === ""){

        alert("Please enter a task.");

        return;

    }

    // Create Card

    const card = document.createElement("div");

    card.classList.add("card");

    card.setAttribute("draggable","true");



    // Task Title

    const title = document.createElement("h3");

    title.textContent = text;



    // Badge

    const badge = document.createElement("span");

    badge.classList.add("badge");

    badge.textContent = priority.value;



    if(priority.value === "High"){

        badge.classList.add("high");

    }

    else if(priority.value === "Medium"){

        badge.classList.add("medium");

    }

    else{

        badge.classList.add("low");

    }



    // Add to card

    card.appendChild(title);

    card.appendChild(badge);



    // Add into To Do

    todo.appendChild(card);



    // Clear Input

    taskInput.value = "";

    charCount.textContent = "60 Characters Left";



    // Delete on Double Click

    card.addEventListener("dblclick", function(){

        card.remove();

        updateCounts();

    });



    updateCounts();

});



// Update Counts

function updateCounts(){

    todoCount.textContent =
    todo.querySelectorAll(".card").length;

    progressCount.textContent =
    document.getElementById("progress")
    .querySelectorAll(".card").length;

    doneCount.textContent =
    document.getElementById("done")
    .querySelectorAll(".card").length;

}