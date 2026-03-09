"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { getDrinkById } from "../lib/api/cocktail"; 
import { Drink } from "@/types";
import "./style.css";

export default function CocktailDetail() {
  const { id } = useParams<{ id: string }>();
  const [drink, setDrink] = useState<Drink | null>(null);

  useEffect(() => {
    getDrinkById(id).then(setDrink);
  }, [id]);

  if (!drink) return <div>Error, no se encontró</div>;

  return (
    <div>
      <Link href="/">← Volver</Link>

      <div className="container">
        <h1>{drink.strDrink}</h1>
        <img
          src={drink.strDrinkThumb}
          alt={drink.strDrink}
          width="200"
          height="200"
        />
        <p>
          <strong>Categoría: </strong> {drink.strCategory}
        </p>
        <p>
          <strong>IBA: </strong> {drink.strIBA}
        </p>
        <p>
          <strong>Alcohol: </strong> {drink.strAlcoholic}
        </p>
        <p>
          <strong>Vaso: </strong> {drink.strGlass}
        </p>
        <p>
          <strong>Tags :</strong> {drink.strTags}
        </p>

        <p>
          <strong>Instrucciones: </strong> {drink.strInstructions}
        </p>

        <h2>Ingredientes</h2>
    
        {drink.strIngredient1 && <p>{drink.strIngredient1}</p>}
        {drink.strIngredient2 && <p>{drink.strIngredient2}</p>}
        {drink.strIngredient3 && <p>{drink.strIngredient3}</p>}
        {drink.strIngredient4 && <p>{drink.strIngredient4}</p>}
        {drink.strIngredient5 && <p>{drink.strIngredient5}</p>}
        {drink.strIngredient6 && <p>{drink.strIngredient6}</p>}
        {drink.strIngredient7 && <p>{drink.strIngredient7}</p>}
        {drink.strIngredient8 && <p>{drink.strIngredient8}</p>}
        {drink.strIngredient9 && <p>{drink.strIngredient9}</p>}
        {drink.strIngredient10 && <p>{drink.strIngredient10}</p>}
        {drink.strIngredient11 && <p>{drink.strIngredient11}</p>}
        {drink.strIngredient12 && <p>{drink.strIngredient12}</p>}
        {drink.strIngredient13 && <p>{drink.strIngredient13}</p>}
        {drink.strIngredient14 && <p>{drink.strIngredient14}</p>}
        {drink.strIngredient15 && <p>{ drink.strIngredient15 }</p>}
      </div>
    </div>
  );
}
