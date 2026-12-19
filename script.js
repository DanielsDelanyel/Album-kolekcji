"use strict";

let stickers = ["M4A1 Sherman", "Churchil MK 4", "M3A5 Stuart", 
    "IS-2M", "Pz. Kpfg. VI Tiger", "TKS 20mm" ];

let rarity = ["Pospolity", "Niepospolity", "Rzadki",
     "Epicki", "Legendarny"];

let counter = 0;
let table = document.getElementById("album");
let btn = document.getElementById("draw-btn");

console.log(stickers[5]);

function drawSticker() {
    let index = Math.floor(Math.random() * stickers.length);
    return stickers[index];
}

function drawRarity() {
    let roll = Math.random();
    if (roll < 0.05) return "Legendarny";
    if (roll < 0.18) return "Epicki";
    if (roll < 0.30) return "Rzadki";
    if (roll < 0.60) return "Niepospolite";
    return "Pospolite";
}

function addToAlbum(){
    let sticker = drawSticker();
    let rar = drawRarity();
    counter = counter + 1;
    let row = table.insertRow();



    row.insertCell().textContent = counter;
    row.insertCell().textContent = sticker;
    row.insertCell().textContent = rar;
    row.classList.add(rarity);
}

btn.addEventListener("click", addToAlbum);