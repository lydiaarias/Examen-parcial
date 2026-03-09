"use client";

import { useState } from "react";
import Link from "next/link";
import { searchDrinks, randomCocktail } from "./lib/api/cocktail";
import { Drink, DrinksResponse } from "@/types";
import DrinkCard from "@/components/drinkCard"; 
import { useRouter } from "next/navigation"; 
import { api } from "./lib/api/axios";


export default function Home() {
  const [text, setText] = useState("");
  const [drinks, setDrinks] = useState<Drink[]>([]);

  const router = useRouter();

  async function onSearch() {
    const res = await searchDrinks(text);
    setDrinks(res);
  };

  async function CocktailRandom () {
    const drink = await randomCocktail();
    router.push(`/${drink?.idDrink}`);
  };

  return (
    <div className="search-container">
      <h1>Buscar cocktail</h1>

      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
       />
        <button onClick={onSearch}>Buscar</button>
      <div style={{ display: 'center', gap: '20px', marginTop: '10px' }}>
        <button onClick={CocktailRandom} >
          Dime algo bonito
        </button>
      </div>
      
      <ul style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '20px', padding: 0, marginTop: '30px' }}>
        {drinks.map((d) => (
        <DrinkCard key={d.idDrink} drink={d} />
      ))}
      </ul>


    </div>
  );
}