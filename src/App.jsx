import React, { useEffect } from 'react'
import axios from 'axios'

export function App() {
  const fetchApi = async () => {

    const response = await axios.get('https://dummyjson.com/products');
    console.log(response.data)
  }

  useEffect(() => {
    fetchApi()
  }, [])
  return (
    <div>
      <h3 style={{color: "green"}}>Learning React</h3>
    </div>
  )
}