const expenses = [];
const totalAmount = document.getElementById("totalAmount")
const expenseName = document.getElementById("expenseName");
const expenseAmount = document.getElementById("expenseAmount")
const expenseContainer = document.getElementById("expenses")
const addButton = document.getElementById("addExpense");
const editModal = document.getElementById("editModal");
const editName = document.getElementById("editName");
const editAmount = document.getElementById("editAmount");
const cancelEdit = document.getElementById("cancelEdit");
const saveEdit = document.getElementById("saveEdit");

function renderExpenses(){
    let expenseHTML = "";
    let total = 0;

    for (let i = 0; i < expenses.length; i++) {

    expenseHTML += `
        <div class="expense-item">
        <span>${expenses[i].name}</span>
        <span class ="expense-amount"> 
           ${expenses[i].amount} FCFA
        </span>
        <button onclick="editExpense(${i})">✏️</button>
        <button onclick="deleteExpense(${i})">🗑️</button>
        </div>
    
    `;
       total += expenses[i].amount;
    }
    expenseContainer.innerHTML = expenseHTML;
    totalAmount.textContent = total;

}
 const savedExpenses = localStorage.getItem("expenses");
  if(savedExpenses){
     expenses.push(...JSON.parse(savedExpenses));
     renderExpenses();


 }

addButton.addEventListener("click", function(){

    if(expenseName.value === "" || expenseAmount.value === 0|| expenseAmount.value<0){
    expenseContainer.innerHTML = "<p> Please enter valid expense name and amount.</p>";
    return;
 }
    const expense ={
        name: expenseName.value,
        amount: Number(expenseAmount.value)

    }

    expenseName.value = "";
    expenseAmount.value = "";

    expenses.push(expense);

    localStorage.setItem("expenses", JSON.stringify(expenses));

    renderExpenses();

    

});


function deleteExpense(index){

    expenses.splice(index,1);

    localStorage.setItem("expenses", JSON.stringify(expenses));

    renderExpenses();

}

let editingIndex = null;

function editExpense(index){
    editingIndex = index;
    
    editName.value = expenses[index].name;
    editAmount.value = expenses[index].amount;

    editModal.style.display="flex";
    
}

saveEdit.addEventListener("click", function(){
    const newName = editName.value.trim();
    const newAmount = Number(editAmount.value);

    if(newName === "" || newAmount <= 0){
        alert("please enter a valid name and amount.");
        return;
    }
    expenses[editingIndex].name = newName;
    expenses[editingIndex].amount = newAmount;

    localStorage.setItem("expenses", JSON.stringify(expenses));
    editModal.style.display = "none";

    renderExpenses();
});

cancelEdit.addEventListener("click", function(){
    editModal.style.display = "none";
});

if ("serviceWorker" in navigator){
    window.addEventListener("load", function() {
        navigator.serviceWorker.register("./service-worker.js")
        .then(function(){
            console.log("Service Worker registered successfully!");
        })
        .catch(function(error){
            console.log("Service Worker registration failed:", error);

        });
        
    })
}