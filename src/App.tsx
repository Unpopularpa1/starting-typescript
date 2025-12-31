import './App.css'
import User from './components/Card';
import { ChaiCard } from './components/ChaiCard';
import ChaiLists from './components/ChaiLists';
import { Counter } from './components/Counter';
import { OrderForm } from './components/OrderForm';

import type { Chai } from './types';

const menu: Chai[] =  [
  { id: 1, name:' Milk Tea', price: 25},
  { id: 1, name:' Black Lemon Tea', price: 35},
  { id: 1, name:' Masala Ginger Tea', price: 45},
]


function App() {



  return (
    <>

    < ChaiCard name="Milk Tea" price= {25} />
    < Counter />

    < ChaiCard name="Black Tea" price= {20} />
    < Counter />

    < ChaiLists  items={menu} />


    <div>
      <OrderForm 
       onSubmit={(order) =>{
        console.log("Given order:", order.cups, "Cup" , order.name , "Tea.")
      }}/>
    </div>


      <User />

    </>
  )
}

export default App
