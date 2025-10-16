
import React, { useEffect, useState } from 'react'
import "./App.css"

function App(){
    var [data,setData] = useState([])
    async function fetchData(){
        var result = await fetch("https://fakestoreapi.com/products")
        var myresult = await result.json()
        setData(myresult)
        console.log(data);

    }

    // UseEffect isused to perform the sideeffects 
    // to handle the api calls 

    useEffect(()=>{
        fetchData()
    },[])



    return(
        <div id='main'>
            {
                data.map((item)=>{
                    return(
                        <div>
                            <h1>{item.title}</h1>
                            <h1>{item.price}</h1>
                            <img id='image' src={item.image} alt="" />
                        </div>
                    )
                })
            }

        </div>
    )
}

export default App