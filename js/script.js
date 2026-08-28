const expenses = [];
const totalAmount = document.getElementById("totalAmount")
const expenseName = document.getElementById("expenseName");
const expenseAmount = document.getElementById("expenseAmount")
const expenseContainer = document.getElementById("expenses")
const addButton = document.getElementById("addExpense");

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

function editExpense(index){
    const newName = prompt("Enter the new expense name:");
    const newAmount = Number(prompt("Enter the new amount:"));
    
    expenses[index].name = newName;
    expenses[index].amount = newAmount;

    localStorage.setItem("expenses", JSON.stringify(expenses));

    renderExpenses();
}