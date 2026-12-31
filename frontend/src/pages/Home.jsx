import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { API_URL, handleError, handleSuccess } from "../utils";
import { ToastContainer } from "react-toastify";
import ExpenseTable from "./ExpenseTable";
import ExpenseTrackerForm from "./ExpenseTrackerForm";
import ExpenseDetails from "./ExpenseDetails";

function Home() {
  const [loggedInUser, setLoggedInUser] = useState("");
  const [expenses, setExpenses] = useState([]);
  const [expenseAmount, setExpenseAmount] = useState(0);
  const [incomeAmount, setIncomeAmount] = useState(0);
  const navigate = useNavigate();
  useEffect(() => {
    setLoggedInUser(localStorage.getItem("loggedInUser"));
  }, []);

  useEffect(() => {
    const amounts = expenses.map((item) => item.amount);
    console.log(amounts);
    const income = amounts
      .filter((item) => item > 0)
      .reduce((acc, item) => (acc += item), 0);
    console.log("income:", income);
    const expense =
      amounts
        .filter((item) => item < 0)
        .reduce((acc, item) => (acc += item), 0) * -1;
    console.log("expense:", expense);
    setIncomeAmount(income);
    setExpenseAmount(expense);
  }, [expenses]);

  const handleLogout = (e) => {
    localStorage.removeItem("token");
    localStorage.removeItem("loggedInUser");
    handleSuccess("User logged out");
    setTimeout(() => {
      navigate("/login");
    }, 1000);
  };

  const fetchExpenses = async () => {
    try {
      const url = `${API_URL}/expenses`;
      const headers = {
        headers: {
          Authorization: localStorage.getItem("token"),
        },
      };
      const response = await fetch(url, headers);
      if (response.status === 403) {
        navigate("/login");
        return;
      }
      const result = await response.json();
      console.log(result.data);
      setExpenses(result.data);
    } catch (error) {
      handleError(error);
    }
  };

  const addExpenses = async (data) => {
    try {
      const url = `${API_URL}/expenses`;
      const headers = {
        method: "POST",
        body: JSON.stringify(data),
        headers: {
          Authorization: localStorage.getItem("token"),
          "Content-Type": "application/json",
        },
      };
      const response = await fetch(url, headers);
      if (response.status === 403) {
        navigate("/login");
        return;
      }
      const result = await response.json();
      console.log(result.data);
      setExpenses(result.data);
      handleSuccess(result.message);
    } catch (error) {
      handleError(error);
    }
  };

  useEffect(() => {
    fetchExpenses();
  }, []);

  const handleDeleteExpenses = async (expenseId) => {
    try {
      const url = `${API_URL}/expenses/${expenseId}`;
      const headers = {
        method: "DELETE",
        headers: {
          Authorization: localStorage.getItem("token"),
          "Content-Type": "application/json",
        },
      };
      const response = await fetch(url, headers);
      if (response.status === 403) {
        navigate("/login");
        return;
      }
      const result = await response.json();
      console.log(result.data);
      setExpenses(result.data);
      handleSuccess(result.message);
    } catch (error) {
      handleError(error);
    }
  };
  return (
    <div className="user-section">
      <div>
        <h1>Welcome , {loggedInUser}</h1>
        <button onClick={handleLogout}>Logout</button>
      </div>
      <ExpenseDetails
        incomeAmount={incomeAmount}
        expenseAmount={expenseAmount}
      />
      <ExpenseTrackerForm addExpenses={addExpenses} />
      <ExpenseTable
        expenses={expenses}
        handleDeleteExpenses={handleDeleteExpenses}
      />
      <ToastContainer />
    </div>
  );
}

export default Home;
