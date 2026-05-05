import { Favoris } from "./Favoris"
import { Notification } from "./Notification"
export type Propriete = {
    "id": number,
    "titre": string,
    "description": string,
    "prix": string,
    "localisation": string,
    "adresse": string,
    "nbPiece": number,
    "image": string,
    "dateCreation": Date,
    "dateModification": Date,
    "favorisee": Favoris[],
    "notifiee": Notification[],
}