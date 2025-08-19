let amigos = [];

function adicionarAmigo() {
    
    let input = document.getElementById("amigo");
    let inputName = input.value.trim(); 
    if (inputName) {
        amigos.push(inputName);
        atualizarListaAmigos(); 
    } else {
        alert("Nenhum amigo adicionado. Por favor, insira um nome!");
    }
    
    limparCampo();
}


function limparCampo() {
    document.getElementById("amigo").value = "";
}


function atualizarListaAmigos() {
    let lista = document.getElementById("listaAmigos"); 
    lista.innerHTML = ""; 
    amigos.forEach(function(amigo) { 
        let li = document.createElement("li"); 
        li.textContent = amigo; 
        lista.appendChild(li); 
    });
}


function sortearAmigo() {
    if (amigos.length < 2) { 
        alert("Adicione pelo menos 2 amigos para sortear.");
        return; 
    }

    let amigoSecreto = amigos[Math.floor(Math.random() * amigos.length)]; 
    
    
    
    let resultado = document.getElementById("resultado");
    resultado.innerHTML = `<li>O amigo secreto é: <strong>${amigoSecreto}</strong></li>`;
}