const ip_address = process.env.EXPO_PUBLIC_IP_ADDRESS;

export async function GetUserByUsername(username: string) {

    if (!ip_address) {
        console.log("missing ip_address");
    }
    else {
        try {
            const url = `http://${ip_address}:3000/user/${username}`;
            console.log(url);
            const response = await fetch(url);
            const data = await response.json();
            console.log('getUser')
            console.log(response)
            console.log('getUser')
            return data;
        }
        catch (error) {
            console.log(error);
        }
    }

}

// export async function GetUserById(id: number) {

//     if (!ip_address) {
//         console.log("missing ip_address");
//     }
//     else {
//         try {
//             const url = `http://${ip_address}:3000/user/id/${id}`;
//             console.log(url);
//             const response = await fetch(url);
//             const data = await response.json();
//             console.log('getUser')
//             console.log(response)
//             console.log('getUser')
//             return data;
//         }
//         catch (error) {
//             console.log(error);
//         }
//     }

// }