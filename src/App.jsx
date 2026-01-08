import React from 'react'
import axios from 'axios'

export function App() {
  const fetchApi = async () =>{

      const response  =  await axios.get('https://dummyjson.com/products');
      console.log(response.data)
  }

  fetchApi()
  return (
    <div>
       <h2>hello</h2>
       <h3>bgdbchfnv</h3>
    </div>
  )
}