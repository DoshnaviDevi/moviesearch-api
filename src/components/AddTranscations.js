import React,{useState} from 'react'

export const AddTranscations = () => {
    const[text, setText] = useState('');
    const[amount, setAmount] = useState(0);
  return (
    <>
      <h3>Add new Transaction</h3>
      <form>
        <div className="form-control">
            <label for="text">Text</label>
            <input type="text" value={text} onChange={(e)=>setText(e.target.value)} id="text" placeholder="Enter text....."/>        
        </div>
        <div className="form-control">
            <label for="amount">
                Amount<br/>
                (negative - expense,positive - income)</label>
            <input type="number" id="amount" placeholder="Enter amount...."/>
        </div>
      </form>
    </>
  )
}
export default AddTranscations