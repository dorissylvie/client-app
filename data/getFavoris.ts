import { Propriete } from '@/types/Propriete';
const ip_address = process.env.EXPO_PUBLIC_IP_ADDRESS;

export async function GetFavoris() {

    if (!ip_address) {
        console.log("missing ip_address");
    }
    else {
        try {
            const url = `http://${ip_address}:3000/favoris`;
            console.log(url);
            const response = await fetch(url);
            const data = await response.json();
            return data;
        }
        catch (error) {
            console.log(error);
        }
    }

}

export async function GetFavorisById(id: number) {

    if (!ip_address) {
        console.log("missing ip_address");
    }
    else {
        try {
            const url = `http://${ip_address}:3000/favoris/${id}`;
            const response = await fetch(url);
            const data = await response.json();
            return data;
        }
        catch (error) {
            console.log(error);
        }
    }

}
//SUPPRESSION DE LA FAVORIS
export async function deleteFavoris(id: number) {
    if (!ip_address) {
        console.log("missing ip_address");
        return;
    }
    else{
        try {
            const url = `http://${ip_address}:3000/favoris/${id}`;
            const response = await fetch(url, {
                method: 'DELETE',
            });
    
            if (!response.ok) {
                throw new Error('Failed to delete the favorite');
            }
    
            const data = await response.json();
            return data;
        } catch (error) {
            console.error('Error deleting favorite:', error);
        }

    }

   
}

// AJOUT DE LA FAVORIS
export async function addFavoris(favoris: { proprieteFavId: number; userFavId: number; }) {
    if (!ip_address) {
        console.log("missing ip_address");
        return;
    }
    try {
        const url = `http://${ip_address}:3000/favoris`;
        const response = await fetch(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(favoris),
        });

        if (!response.ok) {
            throw new Error('Failed to add the favorite');
        }

        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Error adding favorite:', error);
    }
}



