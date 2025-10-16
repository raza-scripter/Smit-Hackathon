import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { supabase } from './supabaseClient'

function App() {
  const [count, setCount] = useState(0)
  console.log(supabase);
  

  return (
    <>
      <h1 className='text-blue-500'>hello</h1>
    </>
  )
}

export default App


