import { User } from "./User"
import { Propriete } from "./Propriete"
import { ContratVente } from "./ContratVente"

export type Negociation = {
    "id": number,
    "prixUser": number,
    "dateCreation": Date,
    "dateModification": Date,
    "negociateurId": number,
    "proprieteNegId": number,
    "contratVente": ContratVente[],
    "proprieteNeg": Propriete,
    "negociateur": User,
    "etatNeg": string

}