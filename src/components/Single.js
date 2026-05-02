import React from 'react';
import axios from "axios";
import  {useEffect,useState} from "react";
import {useParams} from "react-router-dom";
const Single =()=>{
   // const params = useParams();
   const{id} = useParams();
  //  console.log("param",params);
    const[singleMovie,setSingleMovie] = useState("");
    const getSingleData =async ()=>{
      //  const{data}
    const data = await axios.get(`https://www.omdbapi.com/?&apikey=a7186ed2&i=${id}`);
    console.log('single-data',data);
    setSingleMovie(data?.data);
    };
    useEffect(()=>{
        getSingleData();
    },[id]);
    return(
        <div className="container-fluid">
            <div className="row px-5">
                <div className="col-6">
                   {/* <h1 className>this is single</h1>*/}
                   <div>
                  {/*  <img src={singleMovie?.Poster} alt="singleMovie.Title"/>*/}
                    <img src="https://m.media-amazon.com/images/M/MV5BNWE5MGI3MDctMmU5Ni00YzI2LWEzMTQtZGIyZDA5MzQzNDBhXkEyXkFqcGc@._V1_SX300jpg"  alt="img" className="single-poster"/>
                   </div>
                </div>
                < div className="flex flex-column gap-3">
                <h2 className="col-4">{singleMovie?.Actors}</h2>
            </div>
             < div className="flex flex-column gap-3">
                <p className="col-4 font-weight-normal">{singleMovie?.plot}</p>
            </div>
            <div className="">
                <p className="m-0 fs-5">Rating</p>
                <p className="m-0 font-size-14 text-yellow p-1 px-2 card-bg d-inline-block"><span><i >className="fa-solid fa-star"</i></span>{singleMovie?.imdbRating}</p>

            </div>
            <div>
        <p className="text-gray m-0 fs-5">Awards</p>
        <p className="m-0 font-size-12">{singleMovie?.Awards}</p>
        </div>
        </div>
        <div>
         <p className="mt-2">Awards</p>
                <p className="m-0 fs-5 ">Awards</p><p className="m-0">{singleMovie?.Awards}</p>
                </div>
                 <div>
         <p className="mt-2">Country</p>
                <p className="m-0 fs-5 ">Awards</p><p className="m-0">{singleMovie?.Country}</p>
                </div>
                <div>
                <p className="mt-2">Languague</p>
                <p className="m-0">{singleMovie?.Language}</p>
                </div>
                 <div>
                <p className="mt-2">Runtime</p>
                <p className="m-0">{singleMovie?.Runtime}</p>
                </div>
        </div>

    )

}
export default Single;