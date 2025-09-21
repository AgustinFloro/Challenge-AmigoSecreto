let amigos = [];

function agregarAmigo() {
    let amigo = document.getElementById("amigo").value;

    if (amigo == "") {
        alert ("Por favor ingrese el nombre de un amigo.");
        return;
    } else {
        let amigo = document.getElementById("amigo").value;
        amigos.push(amigo);
        let listaAmigos = document.getElementById("listaAmigos");
        let li = document.createElement("li");
        li.textContent = amigo;
        listaAmigos.appendChild(li);
        document.getElementById("amigo").value = "";
    }
}

function sortearAmigo() {
    if (amigos.length > 0) {
            const indiceAleatorio = Math.floor(Math.random() * amigos.length);
            const amigoSorteado = amigos[indiceAleatorio];
            document.getElementById('listaAmigos').style.display = 'none';
            document.getElementById('resultado').textContent = `El amigo sorteado es: ${amigoSorteado}`;
        } else {
            alert('No hay amigos para sortear');
        }
}