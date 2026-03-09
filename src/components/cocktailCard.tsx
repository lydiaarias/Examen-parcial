import Link from "next/link";
import type { Drink } from "@/types";

type Props = {
  drink: Drink;
};

export const ChardCocktail = ({ drink }: Props) => {


    return (
        <div className="mainContainer">
            <div className="bebidasContainer">
            <h2>    </h2>
            <h2>{drink.strDrink}</h2>
            <Link href={`/${drink.idDrink}`}>
                <img
          src={drink.strDrinkThumb ?? ""}
          alt={drink.strDrink}
          
          width={100}
          height={100}
        />
        </Link>
                
            </div>
        </div>
    )
}