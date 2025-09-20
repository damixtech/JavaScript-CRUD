const API_URL = "https://jsonplaceholder.typicode.com/users";

//getUsers
//Obtiene los usuarios
const getUsers = async () => {
    const response = await fetch(API_URL);
    return response.json();
}

//deleteUsers
//Elimina el usuario con el id recibido
const deleteUsers = async (id) => {
    const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE',
    });
    return response.json()
    
}

//updateUser

const updateUser = async (user) => {
    
    //Si user.id existe, es decir, si el usuario tiene id se está editando
    //entonces la url es la url/id. Si no tiene id es una creación y se llama
    //a la url base de la API
    const url = user.id ? `${API_URL}/${user.id}` : API_URL;
    
    //Aquí igual pero con los métodos
    const method = user.id ? "PUT" : "POST";
    
    const response = await fetch(url, {
        method:  method,
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(user),
    });
    
    return response.json();

}

//Se exportan las funciones para usarlas en el crud
export {
    getUsers,
    deleteUsers,
    updateUser,
};
