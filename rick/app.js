//API
//fetch feat,async e await


async function listarPersonagens(){
    let pseronagens = await fetch("https://rickandmortyapi.com/api/character")
    let pseronagensJson= await pseronagens.json()
    pseronagensJson.results.map((personagem)=>{
        let tr =document.createElement("tr")
        tr.innerHTML +=`
        <td>${personagem.name}</td>
        <td>${personagem.gender}</td>
        <td>${personagem.species}</td>
        <td><img src="${personagem.image}"</td>
        
        `
        let tbody = document.querySelector("tbody")
        tbody.appendChild(tr)
    })
}
listarPersonagens()

// function Arraydagente(){
//     let document.queryselector()
// }

