import { useState } from "react";

export function Counter(){
    const [count, setCount ] = useState<number>(0);
    return(
        <>
         <p>Ordered:{count}</p>
          <button
             onClick={()=>setCount((count) =>count+1)}>
            Order one more
          </button>
        </>

    )

}