import { User } from '@/types/User';
import { Propriete } from "@/types/Propriete";

export interface Favoris {
  id: number;
  proprieteFavId: number;
  userFavId: number;
  proprieteFav: Propriete;
  userFav: User;
}