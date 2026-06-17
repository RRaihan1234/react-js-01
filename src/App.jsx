import { useState, useEffect } from 'react'
import axios from 'axios'
import './App.css'

function App() {
  const [data, setData] = useState([])

  useEffect(()=>{
      let getData = async () => {
          let res = await axios.get('https://jsonplaceholder.typicode.com/posts');
          let data = await res.data;
          setData(data.slice(0,11))
      }
      getData()
  }, [])

  return (
    <div>
      {data.map((item)=>{
         return(
          <div className='a bg-green-500' key={item.id}>{item.id}</div>
         )
      })}
    </div>
  )
}

export default App
