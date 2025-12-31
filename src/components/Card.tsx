//using useFetch() ie Custom hook in this components

import { useFetch } from "../hooks/useFetch"

interface CardProp{
    id: number,
    name: string
}


 const User = ()=>{
    const {data, loading, error} = useFetch<CardProp[]>(
    "https://jsonplaceholder.typicode.com/users"
  );

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <ol type="I">
      {data?.map((user) => (
        <li key={user.id}>{user.name}</li>
      ))}
    </ol>
  );
};
export default User
 
