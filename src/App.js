import React,{useState} from 'react';
//import Form from './component/Form';
import './App.css';
function App(){
     const [recipes, setRecipes] = useState([]);
     const [search,setSearch] = useState(""); 
     const APP_ID = "abc123";
     const APP_KEY = "xyz456";
     const getRecipes = async(e)=>{
      e.preventDefault();
      try{
        const response = await fetch(
  `https://cors-anywhere.herokuapp.com/https://api.edamam.com/search?q=${search}&app_id=${APP_ID}&app_key=${APP_KEY}`
);
      {/*const response = await fetch(
       // `https://api.edamam.com/search?q=${search}&app_id=${APP_ID}
        &app_key=${APP_KEY}`);*/}
      const data = await response.json();
      setRecipes(data.hits);
      console.log(data.hits)
      setSearch('');
      }
      catch(error){
        console.log("Error:",error);
      }
     }
      return(
      <div className="App">
        <header className="App-header">
          <h1 className="App-title">Recipe Search</h1>
        </header>
   {/*    <form style={{marginTop:"20px"}}>
        <input type="text" name="recipeName" placeholder="search for recipe...."/>
        <button type="submit">Search</button>*
       </form>*/}
       <form onSubmit={getRecipes} className="search-form">
        <input className="search-bar"
        type = "text"
        value={search}
        onChange={(e) =>setSearch(e.target.value)}
        placeholder="search for a recipe...."/>
        <button className="search-button" type="submit">Search</button>
         </form>
        <div className="recipes">
          {recipes.map(recipe=>(
            <div key={recipe.recipe.label}>
              <h3>{recipe.recipe.label}</h3>
              <img src={recipe.recipe.image} alt={recipe.recipe.label}/>
              </div>
          ))}
        </div>
       </div>
    );
  
  }
export default App;







































































































{/*import React from 'react';
import Header from './components/Header';
import Balance from './components/Balance';
import IncomeExpenses from './components/IncomeExpenses';
import TransactionList from './components/TransactionList';
import AddTranscations from './components/AddTranscations';

function App(){
  return (
  <div >
   {/* Hello world*/}
   {/* <Header />
    <div className="container">
      <Balance />
      <IncomeExpenses/>
      <TransactionList/>
      <AddTranscations/>
    </div>
  </div>
  );
}
export default App*/}