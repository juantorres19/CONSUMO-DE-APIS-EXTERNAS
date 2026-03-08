//EJERCICIO 1 
// let contenedor = document.querySelector(".contenedor");
// let boton = document.querySelector(".btn");

// boton.addEventListener("click", ()=>{
//     apiExterna();
// });

// async function apiExterna() {
//     let url = "https://jsonplaceholder.typicode.com/photos";
//     try {
//         let respuesta = await fetch(url);
//         let datos = await respuesta.json();
//         console.log(datos);
//         datos.slice(0, 5).forEach((p)=>{
//             contenedor.innerHTML += `
//             <div class="card" style="width: 18rem;">
//                 <img src="${p.thumbnailUrl}" class="card-img-top" alt="${p.title}">
//                 <div class="card-body">
//                     <p class="card-text">${p.id}</p>
//                     <p class="card-text">${p.url}</p>
//                 </div>
//             </div>
//             `;
//         });
//     } catch (error) {
//         console.error('Error al buscar la API:', error);
//         divContainer.innerHTML = "<p class='text-danger'>No se pudieron cargar las imágenes.</p>";
//     }
// };

//EJERCICIO 2
// let apiKey = '737c471fecb5cd81558e1af0a9f178b0'; 
// let btnBuscar = document.querySelector("#btnBuscar");
// let inputCiudad = document.querySelector("#Ciudad");
// let contenedorResultados = document.querySelector("#Container");

// btnBuscar.addEventListener('click', () => {
//   const ciudad = inputCiudad.value.trim();

//   if (ciudad === '') {
//     alert('Por favor ingresa una ciudad');
//     return;
//   }

//   fetch(`https://api.openweathermap.org/data/2.5/weather?q=${ciudad}&appid=${apiKey}&units=metric&lang=es`)
//     .then(response => {
//       if (!response.ok) throw new Error("Ciudad no encontrada");
//       return response.json();
//     })
//     .then(data => {
//       const { name, main, weather } = data;
//       contenedorResultados.classList.remove('hidden');
//       contenedorResultados.innerHTML = `
//         <h2>${name}</h2>
//         <p><strong>Temperatura:</strong> ${main.temp} °C</p>
//         <p><strong>Clima:</strong> ${weather[0].description}</p>
//         <img src="https://openweathermap.org/img/wn/${weather[0].icon}@2x.png" alt="icono clima"/>
//       `;
//     })
//     .catch(error => {
//       contenedorResultados.classList.remove('hidden');
//       contenedorResultados.innerHTML = `<p style="color:red;">❌ ${error.message}</p>`;
//     });
// });

//EJERCICIO 3
// let btnBuscar = document.querySelector("#btnBuscar");
// let pokemonInput = document.querySelector("#pokemonInput");
// let pokemonResult = document.querySelector("#pokemonResult");

// btnBuscar.addEventListener('click', () => {
//   const pokemon = pokemonInput.value.trim().toLowerCase();

//   if (pokemon === '') {
//     alert('Por favor ingresa el nombre o número de un Pokémon');
//     return;
//   }

//   fetch(`https://pokeapi.co/api/v2/pokemon/${pokemon}`)
//     .then(response => {
//       if (!response.ok) throw new Error("Pokémon no encontrado");
//       return response.json();
//     })
//     .then(data => {
//       const { name, sprites, types, id, height, weight } = data;
//       const typeList = types.map(t => t.type.name).join(', ');

//       pokemonResult.classList.remove('hidden');
//       pokemonResult.innerHTML = `
//         <h2>#${id} - ${name.charAt(0).toUpperCase() + name.slice(1)}</h2>
//         <img src="${sprites.front_default}" alt="${name}">
//         <p><strong>Tipo:</strong> ${typeList}</p>
//         <p><strong>Altura:</strong> ${height / 10} m</p>
//         <p><strong>Peso:</strong> ${weight / 10} kg</p>
//         <p><strong>Habilidades:</strong> ${data.abilities.map(a => a.ability.name).join(', ')}</p>
//         <p><strong>Movimientos:</strong> ${data.moves.slice(0, 5).map(m => m.move.name).join(', ')}</p>
//         <p><strong>Especie:</strong> ${data.species.name}</p>
//       `;
//     })
//     .catch(error => {
//       pokemonResult.classList.remove('hidden');
//       pokemonResult.innerHTML = `<p style="color:red;">❌ ${error.message}</p>`;
//     });
// });