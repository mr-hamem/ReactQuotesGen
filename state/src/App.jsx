import { useEffect, useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";

function App() {
  let [random, setRandom] = useState(1);
  let [quote,setQuote] = useState(null);

  useEffect(() => {
    fetch('https://dummyjson.com/quotes')
    .then((res)=>res.json())
    .then((data)=> setQuote(data.quotes[random]))
  }, [random]);

  let genQuote = () => {
    let generatedValue = Math.floor(Math.random() * 30);
    setRandom(generatedValue);
  };
  return (
    <>
      <button onClick={genQuote}>Create Quotes </button>
      <p>{quote ? quote.quote : 'no data found!' }</p>
      <span>{quote?quote.author: ''}</span>
    </>
  );
}
export default App;
