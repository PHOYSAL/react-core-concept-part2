import Counter from './Counter';
import './App.css'
import Bowler from './Bowler';

function App() {
  function handelClick(){
    alert("I am clicked");
  }
const submitBtn=()=>alert("submitted");
const numberBtn=(num)=>{
  let newNum=num+10;
  alert(newNum)
}
  return (
    <>
      <h4>Vite + React</h4>
      <button onClick={handelClick}>Click Me</button>
      <button onClick={submitBtn}>Submit</button>
      <button onMouseLeave={()=>numberBtn(5)}>Click</button>
      <Counter></Counter>
      <Bowler></Bowler>
    </>
  )
}

export default App
