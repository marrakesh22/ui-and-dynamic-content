// Save references
const textField = document.getElementById("itemInput");
const addButton = document.getElementById("addItemBtn");
const list = document.getElementById("itemList");
const feedback = document.querySelector(".feedback");

// Function addItem
function addItem(){

let newItem = document.createElement("li");

if(textField.value !== ""){

newItem.textContent = textField.value;

list.appendChild(newItem);

feedback.textContent = "";

textField.value = "";

textField.focus();

}

else{

feedback.textContent = "Nothing entered!";

}

}

// Register function to button
addButton.addEventListener("click", addItem);