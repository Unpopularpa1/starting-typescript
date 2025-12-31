import React from "react";
import { useState } from "react"


interface OrderFormProp{
    onSubmit(order: { name: string , cups: number }): void
}


export const OrderForm = ({onSubmit}: OrderFormProp) => {
    const [ name, setName] = useState<string>('Milk');
    const [ cups, setCups] = useState<number>(0);
    

function handleSubmit(event: React.FormEvent<HTMLFormElement>){
    event.preventDefault()
    onSubmit ({ name, cups })
}


  return  <form onSubmit={handleSubmit}>
    <label> Chai name:</label>
    <input
    value={name}
    onChange={(event: React.ChangeEvent<HTMLInputElement>) =>
        setName(event.target.value)}
     />

    <label> Cups:</label>
    <input
    type="number"
    value={cups}
    onChange={(event: React.ChangeEvent<HTMLInputElement>) =>
        setCups(Number(event.target.value) || 0 )}
     />

     <button type="submit">Place Order</button>


    </form>
  
}


