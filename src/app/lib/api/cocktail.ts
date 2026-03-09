import { Drink, DrinksResponse} from "@/types";
import { api } from "./axios"


export async function getDrinkById(id: string) {
  const response = await api.get<DrinksResponse>(`lookup.php?i=${id}`);
  return response.data.drinks?.[0] ?? null;
};

export async function searchDrinks(name: string) {
  const { data } = await api.get<DrinksResponse>(`search.php?s=${name}`);
  return data.drinks ?? [];
}

export async function randomCocktail() {
  const { data } = await api.get<DrinksResponse>(`random.php`);
  return data.drinks?.[0] ?? null;
}