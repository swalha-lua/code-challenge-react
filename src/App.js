import React from "react";
import  { useState, useEffect } from "react";
import data from "./data/transactions.json"
import   "./TransactionList";



function App () {
  
  const [transactions ,setTransactions] = useState([]);
  const [formData, setFormData] = useState({
    date:"",
    description:"",
    category:"",
    amaount:""
  });

  useEffect(() => {
    setTransactions(data.transactions);
  }, []);
  console.log("transactions state:", transactions);

  const handleChange = (e) => {
    setFormData({
      formData,
      [e.target.name]: e.target.value
    });
};

const handleAdd = (e) => {
  e.preventDefault();
  const newTransaction = {
    formData,
    id: transactions.length + 1,
    amount: parseFloat(formData.amount)
  };
  setTransactions([transactions, newTransaction]);
  setFormData({date:"", description:"", category:"", amount:""});
};

const handleDelete = (id) => {
  const updated = transactions.filter((tx) => tx.id !== id);
  setTransactions(updated);
};

return (
  <div className="App">
    <h1>Transaction Tracker</h1>
    


    <form onSubmit={handleAdd}>
      <input name="date" value={formData.date} onChange={handleChange} placeholder="Date"/>
      <input name="description" value={formData.description} onChange={handleChange} placeholder="Description"/>
      <input name="category" value={formData.category} onChange={handleChange} placeholder="Category"/>
      <input name="amount" value={formData.amount} onChange={handleChange} placeholder="Amount"/>
      <button type="submit">Add</button>
    </form>

    <ul>
      { transactions.map((tx) => (
        <li key={tx.id}>
          {tx.date} | {tx.description} | {tx.category} | {tx.amount}
          <button onClick={() => handleDelete(tx.id)}>Delete</button>
        </li>
      ))}
    </ul>
  </div>
)

}
export default App;
