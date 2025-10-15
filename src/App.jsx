import React, { useState } from 'react'

const App = () => {
  const [count, setCount] = useState(1)
    const [step, setStep] = useState(1)

  let today = new Date()
  //get a shallow copy of todays' date
  let futureDate = new Date(today)
  futureDate.setDate(today.getDate() + count)
  console.log(today.getDate())

  const handleAddStep = () => {
    setStep(step => step + 1)
  }
  const handleMinusStep = () => {
    setStep(step => step - 1)
  }
  const handleAddcount = () => {
    setCount(count => count + step)
  }
  const handleMinusCount = () => {
    setCount(count => count - step)
  }
  
  return (
    
    <div>
      <p>
        <button onClick={handleAddStep}>+</button>
        Step:{step}
        <button onClick={handleMinusStep}>-</button>
      </p>

      <p>
        <button onClick={handleAddcount}>+</button>
        Count:{count}
        <button onClick={handleMinusCount}>-</button>
      </p>
      <h3> {count} daysfrom today is {futureDate.toLocaleDateString()}</h3>
    </div>
  )
}

export default App
