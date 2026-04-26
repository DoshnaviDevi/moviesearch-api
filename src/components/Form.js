import React from 'react';
//const Form= ()=>(
  const Form = props =>(  
<form onSubmit={props.getRecipe}>
    {/*<input type="text" name="recipeName"/>*/}
    <input type="text" name="recipeName"/>
    <button>Search</button>   
</form>
);
export default Form;