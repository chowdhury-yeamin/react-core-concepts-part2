import "./App.css";
import Batsman from "./Batsman";
import Counter  from "./Counter";

function App() {
  function handleClick() {
    alert("I am Clicked");
  }

  const handleClick3 = () => {
    alert("clicked 3");
  };

  const handleClick4 = (num) => {
    const newNum = num + 5;
    alert (newNum);
  };

  return (
    <>
      <h3>Vite + React</h3>
      <Batsman></Batsman>
      <Counter></Counter>


      <button onClick={handleClick}>Click Me</button>
      <button
        onClick={function handleClick2() {
          alert("Clicked 2");
        }}
      >
        Click Me 2{" "}
      </button>
      <button onClick={handleClick3}>Click Me 3 </button>
      <button onClick={()=> handleClick4(7)}>Click Me 4 </button>
    </>
  );
}

export default App;