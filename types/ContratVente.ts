import { Negociation } from "./Negociation"

export type ContratVente = {
    "id": number,
    "etatVente": string,
    "dateCreation": Date,
    "dateModification": Date,
    "negociationAccId": number,
    "negociationAcc": Negociation
}