interface ChaiCardProps{
    name: string,
    price: number,
    isSpecial?: boolean
}
export function ChaiCard({name, price, isSpecial = false }:ChaiCardProps){
    return(
    <>
        <h3>{name}: {isSpecial && <span>⭐</span>}  <span> Rs {price} </span> </h3>
           
    </>

    )
}