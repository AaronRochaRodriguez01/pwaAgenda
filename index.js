const bd = new Dexie("AgendaDB");
bd.version(1).stores({
    contactos: '++id,nombre,telefono,email'
});

const form = document.querySelector('#contactForm');
const nombre = document.querySelector('#nombre');
const telefono = document.querySelector('#telefono');
const email = document.querySelector('#correo');
const contactosList = document.querySelector('#newContacts');

//añadir contacto
form.onsubmit = async (event) =>{
    event.preventDefault();
    const nombreValue = nombre.value;
    const telefonoValue = telefono.value;
    const emailValue = email.value;

    await bd.contactos.add({nombre: nombreValue, telefono: telefonoValue, email: emailValue});
    await getContactos();
    form.reset();
}

//mostrar contactos
const getContactos = async () =>{
    const allContactos = await bd.contactos.toArray();
    //aqui se llena la tabla del html
    contactosList.innerHTML = allContactos
    .map(
        contacto => `<tr>
            <td>${contacto.nombre}</td>
            <td>${contacto.telefono}</td>
            <td>${contacto.email}</td>
            <td><button class="btn btn-danger btn-sm" onclick="deleteContacto(${contacto.id})">Eliminar</button></td>
        </tr>`
    ).join();

};
window.onload = getContactos;

//eliminar contacto
const deleteContacto = async (id) =>{
    await bd.contactos.delete(id);
    await getContactos();
}
    
