import { useState, useEffect } from "react";
import Button from "./button";

export default function Card({commandToReset}) {
    const [count, setCount] = useState(0);

useEffect(
  () => {
    if (commandToReset === true) {
    setCount(0)
    }
    console.log('HELLO')
  },
  [commandToReset],
);

return(
    <div className="bg-amber-200 m-5  p-5 border-2 rounded-md">
        <Button text="Clicker Component" onClick={() => setCount(count+1)}/>
        <p>{count}</p>
    </div>
)

}