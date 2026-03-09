import Link from "next/link";
import type { Drink } from "@/types";

type Props = {
  drink: Drink;
};

export default function DrinkCard({ drink }: Props) {
  return (
    <li>
      <Link href={`/${drink.idDrink}`}>
        <img
          src={drink.strDrinkThumb ?? ""}
          alt={drink.strDrink}
          width={80}
          height={80}
        />
        <p>{drink.strDrink}</p>
      </Link>
    </li>
  );
}
