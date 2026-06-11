import './App.css'
import { useState } from 'react'
import { Users } from './Data/UsersData'
import 'bootstrap/dist/css/bootstrap.min.css';
import Ttable from './Components/Table';
function App() {
  const [search, setSearch] = useState('')
  const keys = ['first_name','last_name','email']
  const fetch = (data)=>{
     return data.filter((item)=> 
                              keys.some((key) => item[key].toLowerCase().includes(search)) 
      )
  }

  return (
    <>
      <div className="app">
        <input type="text" placeholder='search...' className='search' onChange={(e)=>{setSearch(e.target.value)}} />
        <Ttable data={fetch(Users)} />
      </div>
    </>
  )
}

export default App
