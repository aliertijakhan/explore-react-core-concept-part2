
import './App.css'
import Batsman from './Batsman'
import Counter from './Counter'


function App() {

  function handleClick() {
    alert('I am clicked.')
  }

  const handleClick3 = () => {
    alert('clicked 3')
  }

  const handleAdd5=(num)=>{
    const newNum=num+5;
    alert(newNum)
  }

  return (
    <>
      <h1>Vite + React</h1>
    
    <Batsman></Batsman>

      <Counter></Counter>



      <button onClick={handleClick}>CLick Me</button>

      <button
        onClick={function handleClick2() {
          alert('clicked 2')
        }}>
        CLick Me 2
      </button>

      <button onClick={handleClick3}>CLick Me 3</button>

      <button onClick={() => alert('clicked 4')}>CLick Me 4</button>

      <button onClick={()=>handleAdd5(10)}>CLick add 5</button>

    </>
  )
}

export default App
