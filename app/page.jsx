"use client";
import { useState } from "react";
import Card from"./component/card";
import Button from "./component/button";

export default function Home() {
    const [count, setCount] = useState(0);
    const [reset, setReset] = useState(false);

  function resetHandler() {
    setReset(true);
    setTimeout(() =>{
      setReset(false);
    }, 2000)
  }

  return (
    <main className="p-10 font-sans text-black min-h-screen bg-white">

<div className="flex justify-center gap-3">
<Button text="ADD" onClick={() => setCount(prev => prev + 1)}/>
<Button text="REMOVE" onClick={() => setCount(0)}/>
<Button text="RESET" onClick={() => resetHandler()}/>

</div>

<div id="cards-container" className="flex justify-center flex-wrap">
{[...Array(count).keys()].map((index) => (
  <Card key={index} commandToReset={reset}/>
))}
</div>
    </main>
  );
}