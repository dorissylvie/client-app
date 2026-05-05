import { Negociation } from "./Negociation"
import { Favoris } from './Favoris'

export type User = {
    "id": number,
    "username": string,
    "password": string,
    "email": string,
    "contact": string,
    "adresse": string,
    "region": string,
    "negociation": Negociation[],
    "favoris": Favoris[],
}