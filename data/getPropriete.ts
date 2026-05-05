const ip_address = process.env.EXPO_PUBLIC_IP_ADDRESS;

export async function GetProprietes() {

    if (!ip_address) {
        console.log("missing ip_address");
    }
    else {
        try {
            const url = `http://${ip_address}:3000/proprietes`;
            console.log(url);
            const response = await fetch(url);
            const data = await response.json();
            console.log(data);
            return data;
        }
        catch (error) {
            console.log(error);
        }
    }

}

export async function GetProprieteById(id: number) {

    if (!ip_address) {
        console.log("missing ip_address");
    }
    else {
        try {
            const url = `http://${ip_address}:3000/proprietes/${id}`;
            const response = await fetch(url);
            const data = await response.json();
            return data;
        }
        catch (error) {
            console.log(error);
        }
    }

}


// export const fetchProperties = async () => {
//     try {
//         const response = await fetch(`http://${ip_address}:3000/proprietes`);
//         if (!response.ok) throw new Error("Failed to fetch properties");
//         return (await response.json()) as Propriete[];
//     } catch (error) {
//         console.error("Erreur lors de la récupération des propriétés:", error);
//         throw error;
//     }
// };