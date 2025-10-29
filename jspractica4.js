fetch("./data/heros.json")
  .then((response) => {
    return response.json();
  })
  .then((jsondata) => procesarJSON(jsondata))
  .catch((e) => {
    console.log(e);
  });

function procesarJSON(jsondata) {
  // Obtener la plantilla y su contenedor
  let plantilla = document.getElementById("plantilla");
  let contenedor = plantilla.parentNode;
  // Ocultar la plantilla original (pero mantenerla en el DOM para clonarla)
  plantilla.style.display = "none";
  const heroes = jsondata.data.results;

  // Procesar cada héroe
  heroes.forEach(heroe => {
    // Clonar la plantilla para este héroe
    let tarjeta = plantilla.cloneNode(true);
    
    // Asignar un ID único a la tarjeta y hacer visible la tarjeta
    tarjeta.setAttribute("id", "heroe_" + heroe.id);
    tarjeta.style.display = "block";
    
    // Configurar la imagen del héroe
    let imagen = tarjeta.getElementsByClassName("card-img-top")[0];
    imagen.setAttribute("src", `${heroe.thumbnail.path}.${heroe.thumbnail.extension}`);
    imagen.setAttribute("alt", heroe.name);
    
    // Configurar el título y descripción
    let titulo = tarjeta.getElementsByClassName("card-title")[0];
    titulo.textContent = heroe.name;
    
    let descripcion = tarjeta.getElementsByClassName("card-text")[0];
    descripcion.textContent = heroe.description || "No hay descripción disponible";
    
    // Configurar los elementos de la lista
    let listItems = tarjeta.getElementsByClassName("list-group-item");
    listItems[0].textContent = `Comics: ${heroe.comics.available}`;
    listItems[1].textContent = `Series: ${heroe.series.available}`;
    listItems[2].textContent = `Historias: ${heroe.stories.available}`;
    
    // Añadir la tarjeta al contenedor
    contenedor.appendChild(tarjeta);
  });

  /*

    Ahora crea un enlace al final del footer que permita descargar el HTML que has creado



  */
  const a = document.createElement("a");
  //cuidadiinn joorrlll, que estamos con un literal de cadena
  const archivo = new Blob(
    [
      `
      <!doctype html>
      <html lang="en">
      ` +
        document.head.outerHTML +
        `
    
    
    
    
      <!-- Todo lo que viene ahora lo has creado tu solit@ con javascript y jugando con el DOM
           y esto solo la punta del iceberg de todo lo que vas a crear!!!
           venga! vamos a por ello  -->
    
    
    
    
    
    
    
      ` +
        document.body.outerHTML +
        `
      </html>`,
    ],
    { type: "html" }
  );
}
