import './App.css';
import React from "react";
import  { useState, useEffect } from "react";
import data from './data/transactions.json'
import './TransactionList';


function App () {
  const [formData, setFormData] = useState([])
  const [transactions, setTransactions] = useState([]);
  const [date, setDate] = useState('')
  const [description, setDescription] = useState('')
  const [category, setCategory] = useState('')
  const [amount, setAmount] = useState('')

 // const [editTransactionId, setEditTransationId] = useState(null)
  

  

  useEffect(() => {
    fetch ("http://localhost:3000/transactions")
      .then(res => res.json())
      .then(data => setTransactions(data))
  },[])

  function handleSubmit (e){
  e.preventDefault();
  const newTransaction = {date, description, category, amount}


  }
   
  if (editingTransaction) {
    fetch (`http://localhost:3000/transactions/${editingTransaction}`,{
    method: 'PATCH',
    headers:{
      "Content-Type":"application/json"
    },
    body: JSON.stringify(newTransaction)
  })
  .then(res=>res.json())
  .then(updateTrasaction => {
    const updateTrasactions = transactions.map(b=>b.id === updateTrasaction.id ? updateTrasaction :b )

    setTransactions(updateTrasactions)
    setImmediate('')
    setDescription('')
    setCategory('')
    setAmount('')
  })
}
  else
  fetch("http://localhost:3000/transactions", {
    method: 'POST',
    headers:{
      "Content-Type":"application/json" 
    },
    body: JSON.stringify(newTransaction)
  })
  .then(res=>res.json())
  .then((data)=>{
    //spread operator
    setTransactions([...transactions, data])
  
  setDate('')
  setDescription('')
  setCategory('')
  setAmount('')
  })
}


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

function handleEdit(transaction) {
  setDate(transaction.date)
  setDescription(transaction.description)
  setCategory(transaction.category)
  setAmount(transaction.amount)
  setEditingTransactionId(transaction.id)
}


function handleEdit(transaction) {
  if (!transaction) {
    console.error("Edit called with undefined transaction");
    return;
  }

  setFormData({
    date: transaction.date,
    description: transaction.description,
    category: transaction.category,
    amount: transaction.amount,
  });

  setEditTransactionId(transaction.id);
}

function handleDelete(id) {
  fetch(`http://localhost:3000/transactions/${id}`, {
    method: 'DELETE'

  })
  .then(res=>res.json())
  .then(()=> {
    const updateTrasactions = transactions.filter(transaction => transaction.id !==id)
    setTransactions(updateTrasactions)
  })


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
};

export default App;
