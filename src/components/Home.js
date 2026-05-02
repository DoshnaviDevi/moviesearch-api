import React,{useEffect,useState} from 'react';
import axios from "axios";
import {NavLink} from 'react-router-dom';
const Home =()=>{
    const[movieAllData,setMovieData] = useState([]);
    const[inputValue,setInputValue] = useState("");
   //const [inputValue,setInputValue] = useState("movie");
   const[searchKeyword,setSearchKeyword] = useState("movie");
   const[IsDataAvailable,setIsDataAvailable] = useState(true);
const getMovieData = async ()=>{
    try{
        //const data
    const {data} = await axios.get(`https://www.omdbapi.com/?&apikey=a7186ed2&s=${searchKeyword}`);

        //inputValue});
    
       // "https://www.omdbapi.com/?&apikey=a7186ed2&s=movie");
       if(data?.Response === "True"){
          setMovieData(data?.Search);
          setIsDataAvailable(true);
       }
       if(data?.Response === "False"){
      // console.log("data",data);
      setIsDataAvailable(false);
       }
   // setMovieData(data?.data?.Search);
   // console.log("data",data);
    }
    catch(err){
        console.log('error',err);
    }
   // console.log('movie.data',data);
};
useEffect(()=>{
    getMovieData();
},[searchKeyword]);
//},[inputValue]);
//},[]);
const handleInputChange = (e)=>{
    setInputValue(e.target.value);
};
const handleSearch = ()=>{
setSearchKeyword(inputValue);
};
console.log('input-value',inputValue);
//console.log(movieAllData);
    return(
    <>
      <div className="container-fluid">
        <div className="row px-4">
            <div className="col-6 d-flex flex-column gap-5">
       <div>
                <h1 className="heading-colors heading">Watch Here Your Favourite movie</h1>
                <p className="heading-color heading">Lorem ipsum dolor sit amet consectetur adipisicing elit. Nihil error repellendus nesciunt temporibus, inventore Lorem ipsum dolor sit amet consectetur adipisicing elit. Ipsum cumque doloribus repellat porro earum explicabo, neque excepturi officiis non nesciunt.
                </p>
                </div>
            </div>
            <div className="d-flex gap-2 mt-3 row-gap-4">
              
                <input type="text" className="input-field w-75  outline-0  border-0 rounded px-3"
                placeholder="search your favourite......"
                value={inputValue}
                onChange={handleInputChange}/>
                <button className="w-15  border-0 rounded search-button" onClick={ handleSearch}>Search</button>
           </div>
        </div>
<div className="row px-4 my-5 row-gap-4 gap-3 justufy-content-between">
        
       {/* movieAllData?.map((movie)=>{*/}
       { IsDataAvailable?movieAllData?.map((movie)=>{
            return(
                <div className="col-2" key={movie?.imdbID}>
<div className="card-bg text-overflow">
    <NavLink className={"text-decoration-none"} to={`/single/${movie?.imdbID}`}>
            <div>     
      {/*  <img src="https://m.media-amazon.com/images/M/MV5BNWE5MGI3MDctMmU5Ni00YzI2LWEzMTQtZGIyZDA5MzQzNDBhXkEyXkFqcGc@._V1_SX300.jpg" alt="movie-cart" className="movie-card"/>*/}
      <img src={movie?.Poster}/>
        </div>
        <div className="py-2">
        <div className ="movie-card p-2 pb-0 ">

        <p className= "text-light fs-6 text-center m-0 text-overflow px-2">
            {/*MovieTitle*/}
            {movie?.Title}</p>
        </div>
         </div>
        </NavLink>
        </div>
          </div>
        
            )
        }):<h1 className="fs-1 text-center text-violet">No Result found</h1>}
    
</div>
</div>
</>
        )
    }
export default Home;