async function enviarParaPython(tipoTransacao) {
    
    const inputDescricao = document.getElementById('desc-transacao');
    const inputValor = document.getElementById('valor-transacao');
    
    const descricao = inputDescricao.value.trim();
    const valor = parseFloat(inputValor.value);

    if (descricao === "" || isNaN(valor) || valor <= 0) {
        alert("Por favor, insira uma descrição e um valor válido.");
        return;
    }

    const pacoteDeDados = {
        tipo: tipoTransacao,
        descricao: descricao,
        valor: valor
    };

    try {
        const resposta = await fetch('http://127.0.0.1:5000/transacao', {
            method: 'POST', 
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(pacoteDeDados)
        });

        const resultado = await resposta.json();

        if (resultado.erro) {

            alert("Negado pelo Banco: " + resultado.erro);
        } else {
   
            document.getElementById('saldo-tela').innerText = resultado.novo_saldo;
            adicionarLinhaNaTela(descricao, valor, tipoTransacao);
            
            inputDescricao.value = "";
            inputValor.value = "";
        }

    } catch (erro) {
        alert("🔌 O Servidor Python ainda está desligado! Ligue o Back-end para fazer transações.");
    }
}

function adicionarLinhaNaTela(desc, valor, tipo) {
    const lista = document.getElementById('lista-transacoes');
    
    const sinal = tipo === 'saque' ? '-' : '';
    
    const novaLinha = document.createElement("div");
    novaLinha.className = "flex justify-between border-t border-gray-700 pt-4 mt-4";
    
    novaLinha.innerHTML = `
        <span class="text-gray-300">${desc}</span>
        <span class="${tipo === 'deposito' ? 'text-green-500' : 'text-red-500'}">
            ${sinal} R$ ${valor.toFixed(2)}
        </span>
    `;

    lista.prepend(novaLinha);
}