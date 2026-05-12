async function listarProdutos(){
    let LinkdoProduto = await fetch("https://fakeapi.net/products")
    let estoque= await LinkdoProduto.json()
    estoque.data.map((produto)=>{
        let tr =document.createElement("tr")
        tr.innerHTML +=`
        <td>${produto.title}</td>
        <td>${produto.price}</td>
        <td>${produto.description}</td>
        <td>${produto.category}</td>
        <td><img src="${produto.image}"></td>
        
        `
        let tbody = document.querySelector("tbody")

        
        tbody.appendChild(tr)
    })
}
listarProdutos() 