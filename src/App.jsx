import { useDeferredValue, useEffect, useReducer, useState } from 'react';
import './App.css'
import axios from 'axios';
function App() {
  const [data,setData]=useState([]);
  const [index,setIndex]=useState(1)

  const Getdata=async ()=>{
    // console.log("data getted");
   const response = await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=11`)
    setData(response.data)
    // console.log(response.data);
    
  }
  
  useEffect(function(){
    Getdata()
  },[index])

  let printUser=<h2>Loading....</h2>;
 
  if(data.length>0){
    printUser=data.map(function(elem,idx){
      return <div key={idx} className="image-item">
        <a href={elem.url} target="_blank">
          <div>
        <img src={elem.download_url} alt={elem.author} />
      </div>
      <h2>{elem.author}</h2>
        </a>
      </div>
    })
  }

  return (
    <div className='bg-black min-h-screen p-4 text-white'>
    <div className="gallery">
    {printUser}
    </div>

    <div className="controls">
      <button onClick={()=>{
        if(index>1){
          setIndex(index-1)
          setData([])
        }
      }}>Prev
      </button>
      <h4>Page {index}</h4>
      <button onClick={()=>{
        setData([])
        setIndex(index+1)
      }}>Next</button>
    </div>

    </div>
  )
}

export default App
