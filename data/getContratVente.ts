const ip_address = process.env.EXPO_PUBLIC_IP_ADDRESS;

export async function GetContratVenteByUserId(id: number) {

    if (!ip_address) {
        console.log("missing ip_address");
    }
    else {
        try {
            const url = `http://${ip_address}:3000/contratVentesOfUser/${id}`;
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

export async function GetContratVenteByNegociationAccId(id: number) {

    if (!ip_address) {
        console.log("missing ip_address");
    }
    else {
        try {
            const url = `http://${ip_address}:3000/contratVentes/${id}`;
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