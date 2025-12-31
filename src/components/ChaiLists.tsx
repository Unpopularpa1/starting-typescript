import type { Chai } from "../types"
import { ChaiCard } from "./ChaiCard"

interface ChaiListsProp{
    items: Chai[]
}

const ChaiLists = ( {items}:ChaiListsProp) => {
  return (
    <div> 
        {items.map((chai)=>
             <ChaiCard  
             key={chai.id}
             name={chai.name}
             price={chai.price}
             isSpecial={chai.price > 25}/>)}
    </div>
  )
}

export default ChaiLists
