import React from 'react';
import Header from './components/Header';
import Balance from './components/Balance';
import IncomeExpenses from './components/IncomeExpenses';
import TransactionList from './components/TransactionList';
import AddTranscations from './components/AddTranscations';

function App(){
  return (
  <div >
   {/* Hello world*/}
    <Header />
    <div className="container">
      <Balance />
      <IncomeExpenses/>
      <TransactionList/>
      <AddTranscations/>
    </div>
  </div>
  );
}
export default App;
 
