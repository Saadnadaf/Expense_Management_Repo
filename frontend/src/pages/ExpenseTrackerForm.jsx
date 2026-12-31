import React, { useState } from "react";
import { handleError } from "../utils";

function ExpenseTrackerForm({ addExpenses }) {
  const [expenseInfo, setExpenseInfo] = useState({ text: "", amount: "" });

  const handleChange = (e) => {
    const { name, value } = e.target;
    console.log(name, value);
    const copyexpenseInfo = { ...expenseInfo };
    copyexpenseInfo[name] = value;
    setExpenseInfo(copyexpenseInfo);
  };

  const handleExpense = (e) => {
    e.preventDefault();
    console.log(expenseInfo);
    const { text, amount } = expenseInfo;
    if (!text || !amount) {
      handleError("All fields are required");
      return;
    }
    setTimeout(() => {
      setExpenseInfo({ text: "", amount: "" });
    }, 1000);
    addExpenses(expenseInfo);
  };
  return (
    <div className="expense-form">
      <h1>Expense Tracker</h1>
      <form onSubmit={handleExpense}>
        <div>
          <label htmlFor="text">Text</label>
          <input
            onChange={handleChange}
            type="text"
            name="text"
            placeholder="Enter your expense description..."
            value={expenseInfo.text}
          />
        </div>
        <div>
          <label htmlFor="amount">Amount</label>
          <input
            onChange={handleChange}
            type="number"
            name="amount"
            placeholder="Enter your Amount , Expense(-ve) Income(+ve)..."
            value={expenseInfo.amount}
          />
        </div>
        <button type="submit">Add expense</button>
      </form>
    </div>
  );
}

export default ExpenseTrackerForm;
