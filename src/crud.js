import { getUsers, deleteUsers, updateUser } from "./api.js";

//Objeto iniciado como nulo
let editUser = null; 
//Formulario en html
const form = document.getElementById('form');
//Lista vacía en html para pintar usuarios
const userList = document.getElementById('user-list');

//render de usuarios
const renderUsers = async () => {
    //Vacía la lista para evitar duplicados cada vez que se llame a renderUsers()
    userList.innerHTML = ""; 

    //Obtener usuarios de la API
    const users = await getUsers();

    //Por cada usuario crear un elemento 'li' con los datos del usuario
    for (let user of users) {
        const element = document.createElement('li');
        //innerHTML para que detecte las etiquetas como html
        element.innerHTML = ` 
            <span>${user.name} (${user.email})</span>
            <button type="button" class="edit" data-id="${user.id}">Editar</button>
            <button type="button" class="delete" data-id="${user.id}">Eliminar</button>
        `;
        //añadimos cada elemento creado
        userList.appendChild(element);
    }
}


//Manejar el submit
//función para manejar cada vez que se hace submit en el formulario
const handleSubmit = async (e) => {
    e.preventDefault();

    //Capturamos los valores de los inputs y los almacenamos en variables
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;

    //Se llama a updateUser y se espera a que termine (await) antes de seguir la ejecución
    //Si editUser existe, es decir, si se ha inicializado previamente con datos de usuario
    //debido a que se ha pulsado el botón editar, entonces se envía el id sino se envía null
    await updateUser({ name, email, id: editUser ? editUser.id : null });

    //limpia el formulario
    form.reset();

    //limpia el objeto editUser para volver a asignarle valores al editar otro usuario
    //esto evita que envíe siempre los mismos datos
    editUser = null;

    //Vuelve a pintar los usuarios pero actualizados (await), espera a que termine para
    //seguir la ejecución
    await renderUsers();
};


//Manejar el edit
//Función que maneja el click en el botón editar
//recibe el id, name e email extraido del elemento creado
//a partir de los datos de la API
const handleEdit = async (id, name, email) => {

    //Ahora se inicializa el objeto editUser con los datos que recibe la función
    //Sintaxis normal: editUser = { id: id, name: name, email: email }
    editUser = { id, name, email };

    //Se rellenan los inputs para que el usuario pueda editar el contenido
    document.getElementById('name').value = name;
    document.getElementById('email').value = email;
};

//manejar el delete
//Función para manejar cuando se pulsa el botón de eliminar
const handleDelete = async (id) => {

    //Se llama a deleteUsers con el id recibido, para que elimine el usuario
    //con ese id
    await deleteUsers(id);

    //Vuelve a actualizar los usuarios
    await renderUsers();
}


//Agreagar eventos al html

form.addEventListener('submit', handleSubmit);

userList.addEventListener('click', (e) => {
    const target = e.target;

    if (target.classList.contains('edit')) {
        const id = target.getAttribute("data-id");

        const user = Array.from(target.parentNode.children)[0].innerText.split(
            " (",
        );

        const name = user[0];
        const email = user[1].replace(")", "");

        handleEdit(id, name, email);

    } else if (target.classList.contains('delete')) {
        const id = target.getAttribute("data-id");
        handleDelete(id);
    }
})

renderUsers();