import React, { useEffect, useState } from 'react'
import axios from "axios"
import Card from './components/Card';

const App = () => {

  const [userData, setUserData] = useState ([]);

  const [index, setIndex] = useState(1);

  const getData = async ()=>{
    // replace the link within quotes with template literals
    const response = await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=28`)

    setUserData(response.data);
    
  }

  useEffect(function(){
    getData()
  }, [index]) 
  // why in above even getData is giving output ?

{/* 1) Using manual button to get the images */}

  // let printUserData = "No User Available";


  let printUserData = <h3 className="text-grey-400 text-xs absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-semibold">Loading...</h3>

  if (userData.length>0){
    printUserData = userData.map(function(elem, idx){
      
  return (<div key={idx}>
     < Card elem={elem}/>
  </div>
  );
    })
  }
  return (
    <div className="bg-black overflow-auto h-screen text-white">
      <h1 className="fixed bg-yellow-500 text-6xl">{index}</h1>

{/* 1) Using manual button to get the images */}
      {/* <button 
      onClick={getData}
       className="bg-green-600 mb-3 px-5 py-2 rounded text-white "
      >
      Get Data
      </button> */}


      <div className="flex flex-wrap gap-4">
       {printUserData}
      </div>



      <div className= "flex justify-center gap-6 items-center p-4">
        <button 
        style={{opacity:index == 1 ? 0.5 : 1}}
        className="bg-amber-400 text-black cursor-pointer active: scale-95 rounded px-4 py-2 font-semibold"
        onClick={()=>{

        //  setting that index doesn't go negative
          if(index>1){
          setIndex(index-1)
          setUserData([])
        }
          
        }}
        >
          Prev
        </button>
         <h4>Page {index}</h4>
        <button 
        className="bg-amber-400 text-black cursor-pointer active: scale-95 rounded px-4 py-2 font-semibold"
        onClick={()=>{
          setUserData([])
        //  index can be any positive number as there any be unlimited number of index pages
          setIndex(index+1)
        }}
        >
          Next
        </button>
      </div>
    </div>
  )
}

export default App