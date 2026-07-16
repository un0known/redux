import { useDispatch, useSelector } from 'react-redux'
import { decrement, increment, incrementByNum } from './redux/features/counterSlice'
import { useState } from 'react'

const App = () => {

  const dispatch = useDispatch()
  const count = useSelector((state) => state.counter.value)
  const [num, setNum]= useState(1)
  // console.log("dkhfls");
  

  return (
    <div>
      <h1>{count}</h1>
      <button onClick={() => {
        dispatch(increment())
      }}>Increment</button>
      <button onClick={() => { 
        dispatch(decrement())
      }}>Decrement</button>


      <input value={num} type="number" onChange={(e)=> {
        setNum(e.target.value)
        console.log(e.target.value)}} />
      
      <button
      onClick={()=>{
        dispatch(incrementByNum(Number(num)))
      }}>increment by number</button>
    </div>
  )
}

export default App