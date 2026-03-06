function buscar() {
    const cep = document.getElementById('cepInput').value;
    const busca = document.getElementById('resultado');

    if (cep.length !== 8) {
        alert("O CEP deve conter 8 números.");
        return;
    }

    const url = `https://viacep.com.br/ws/${cep}/json/`;

    fetch(url)
        .then(res => res.json())
        .then(data => {
            if (data.erro) {
                busca.innerHTML = "<span style='color:red'>CEP não encontrado!</span>";
            } else {
                busca.innerHTML = `
                    <strong>CEP:</strong> ${data.cep} <br> 
                    <strong>Logradouro:</strong> ${data.logradouro} <br>
                    <strong>Bairro:</strong> ${data.bairro} <br>
                    <strong>Cidade:</strong> ${data.localidade} <br>
                    <strong>Estado:</strong> ${data.uf} 
                `;
            }
        })
        .catch(erro => {
            busca.innerHTML = "Erro na requisição.";
            console.log("Erro na requisição" + erro);
        });
}

function limpar() {
    document.getElementById('cepInput').value = "";
    document.getElementById('resultado').innerHTML = "";
}