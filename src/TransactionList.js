import { useState, useEffect } from "react";
import data from "./data/transactions.json"; // fix path if needed

function TransactionList() {
  const [transactions, setTransactions] = useState([]);

  useEffect(() => {
    setTransactions(data.transactions);
  }, []);

  return (
    <div>
      <h2>Transactions</h2>
      <ul>
        {Array.isArray(transactions) &&
          transactions.map((tx) => (
            <li key={tx.id}>
              {tx.date} | {tx.description} | {tx.category} | {tx.amount}
            </li>
          ))}
      </ul>
    </div>
  );
}

export default TransactionList;