import React from "react";

function ExpenseTable({ expenses, handleDeleteExpenses }) {
  console.log("Expense table --->", expenses);
  return (
    <div className="expense-list">
      {expenses?.map((expense, index) => (
        <div key={index} className="expense-item">
          <button
            onClick={() => handleDeleteExpenses(expense._id)}
            className="delete-button"
          >
            X
          </button>
          <div className="expense-description">{expense.text}</div>
          <div className="expense-amount">{expense.amount}</div>
        </div>
      ))}
    </div>
  );
}

export default ExpenseTable;
