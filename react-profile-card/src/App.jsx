import { useState } from 'react'
import { ProfileCard } from './ProfileCard'
import './App.css'

function App() {
  const [count, setCount] = useState(0); //初期値は0

  return (
    <>
    <ProfileCard count={count} setCount={setCount} />
    </>
  )
}

export default App