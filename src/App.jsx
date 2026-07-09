import React, { useState } from 'react'
import axios from "axios"

const App = () => {

  const [userData, setUserData] = useState ([]);

  const getData = async ()=>{
    const response = await axios.get("https://picsum.photos/v2/list?page=2&limit=15")

    setUserData(response.data);
    
  }


  let printUserData = "No User Available";

  if (userData.length>0){
    printUserData = userData.map(function(elem, idx){
      
  return (<div key={idx}>
       <a href={elem.url} target="_blank">
      <div className=" h-40 w-44 overflow-hidden bg-white rounded-xl">
        <img className="h-full w-full object-cover" src={elem.download_url} alt="" />
      </div>
      <h2 className="font-bold text-lg">{elem.author}</h2>
       </a>
  </div>
  );
    })
  }
  return (
    <div className="bg-black overflow-auto h-screen text-white">
      <button 
      onClick={getData}
       className="bg-green-600 mb-3 px-5 py-2 rounded text-white "
      >
      Get Data
      </button>


      <div className="flex flex-wrap gap-4">
       {printUserData}
      </div>
    </div>
  )
}

export default App