// --- STEP 2: JavaScript Form Validation ---

// 1. Select the form elements
const contactForm = document.getElementById('contactForm');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const nameError = document.getElementById('nameError');
const emailError = document.getElementById('emailError');
const formStatus = document.getElementById('formStatus');

// 2. Listen for the 'submit' event
contactForm.addEventListener('submit', function(event) {
    event.preventDefault(); // Stop the page from refreshing

    let isValid = true;
    const nameValue = nameInput.value.trim();
    const emailValue = emailInput.value.trim();

    // Validate Name (Cannot be empty)
    if (nameValue === '') {
        nameError.style.display = 'block';
        isValid = false;
    } else {
        nameError.style.display = 'none';
    }

    // Validate Email (Regex check for format)
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (emailValue === '' || !emailRegex.test(emailValue)) {
        emailError.style.display = 'block';
        isValid = false;
    } else {
        emailError.style.display = 'none';
    }

    // If all checks pass
    if (isValid) {
        formStatus.textContent = 'Success! Your message has been sent.';
        formStatus.classList.add('show');
        contactForm.reset(); // Clear the form fields

        setTimeout(() => {
            formStatus.classList.remove('show');
            formStatus.textContent = '';
        }, 2500);
    }
});


// --- STEP 4: Dynamic To-Do List (DOM Manipulation) ---

// 1. Select To-Do elements
const taskInput = document.getElementById('taskInput');
const addTaskBtn = document.getElementById('addTaskBtn');
const taskList = document.getElementById('taskList');

// 2. Function to add a new task
function addTask() {
    const taskText = taskInput.value.trim();
    
    // Only proceed if the input is not empty
    if (taskText !== '') {
        // Create a new <li> element
        const li = document.createElement('li');
        li.textContent = taskText;
        
        // Create a delete button for this task
        const deleteBtn = document.createElement('button');
        deleteBtn.textContent = 'Delete';
        deleteBtn.className = 'delete-btn';
        
        // Add an event listener to the delete button
        deleteBtn.addEventListener('click', function() {
            taskList.removeChild(li); // Removes the <li> from the <ul>
        });
        
        // Append the delete button to the <li>
        li.appendChild(deleteBtn);
        
        // Append the completely built <li> to the <ul> on the page
        taskList.appendChild(li);
        
        // Clear the input field for the next task
        taskInput.value = '';
    }
}

// 3. Listen for clicks on the "Add Task" button
addTaskBtn.addEventListener('click', addTask);

// 4. Optional: Allow pressing "Enter" on the keyboard to add a task
taskInput.addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        addTask();
    }
});
