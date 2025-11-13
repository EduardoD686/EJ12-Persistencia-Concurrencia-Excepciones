// componente mejorado

const productos = [
    { nombre: "taza", precio: 20, img: "https://mundo-potter.com/wp-content/uploads/2023/08/69977b9b-71a5-45d7-a91c-bceedfd38b62.jpeg" },
    { nombre: "taza", precio: 20, img: "https://mundo-potter.com/wp-content/uploads/2023/08/69977b9b-71a5-45d7-a91c-bceedfd38b62.jpeg" },
    { nombre: "taza", precio: 20, img: "https://mundo-potter.com/wp-content/uploads/2023/08/69977b9b-71a5-45d7-a91c-bceedfd38b62.jpeg" },
    { nombre: "taza", precio: 20, img: "https://mundo-potter.com/wp-content/uploads/2023/08/69977b9b-71a5-45d7-a91c-bceedfd38b62.jpeg" },
    { nombre: "taza", precio: 20, img: "https://mundo-potter.com/wp-content/uploads/2023/08/69977b9b-71a5-45d7-a91c-bceedfd38b62.jpeg" },
    { nombre: "taza", precio: 20, img: "https://mundo-potter.com/wp-content/uploads/2023/08/69977b9b-71a5-45d7-a91c-bceedfd38b62.jpeg" },
    { nombre: "taza", precio: 2000, img: "https://erikstore.com/63646-medium_default/juego-de-tazas-harry-potter-casas-hogwarts.jpg" }
];

const contenedor = document.getElementById("contenedor");

productos.forEach(prod => {
    const card = document.createElement("div");
    card.className = "card";
    
    card.innerHTML = `
        <img src="${prod.img}" alt="${prod.nombre}">
        <h3>${prod.nombre}</h3>
        <p>$${prod.precio}</p>
        <button>Agregar</button>
    `;

    contenedor.appendChild(card);
});