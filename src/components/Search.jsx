import { useEffect, useState } from "react";
import styles from './search.module.css';

const URL = "https://api.spoonacular.com/recipes/complexSearch";
const API_KEY = "672d762dad4c448b9c07419661a4c116";

export default function Search({foodData, setFoodData}){
    const [query, setQuery] = useState('pizza');

    useEffect(() => {
        async function fetchFood(){
            try {
                const res = await fetch(`${URL}?query=${query}&apiKey=${API_KEY}`);

                if(!res.ok){
                    console.log("API request failed!");
                    return;   
                }

                const data = await res.json();
                console.log(data.results);
                setFoodData(data.results);
            } catch (error) {
                console.log("Network error:", error);
            }          
        }

        const timer = setTimeout(() => {
            if(query.trim()){
                fetchFood();
            }
        }, 500);

        return () => clearTimeout(timer);
        
    }, [query])
    
    return (
        <div className={styles.searchContainer} >
            <input className={styles.input}
            value={query} 
            onChange={(e) => {setQuery(e.target.value)}} 
            type="text"  />
        </div>
    )
}