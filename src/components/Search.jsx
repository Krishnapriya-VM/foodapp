import { useEffect, useState } from "react"
const URL = "https://api.spoonacular.com/recipes/complexSearch";
const API_KEY = "672d762dad4c448b9c07419661a4c116";

export default function Search({foodData, setFoodData}){
    const [query, setQuery] = useState('pizza');

    useEffect(() => {
        async function fetchFood(){
            const res = await fetch(`${URL}?query=${query}&apiKey=${API_KEY}`);
            const data = await res.json();
            console.log(data.results);
            setFoodData(data.results);
        }
        fetchFood();
    }, [query])
    return (
        <div>
            <input 
            value={query} 
            onChange={(e) => {setQuery(e.target.value)}} 
            type="text"  />
        </div>
    )
}