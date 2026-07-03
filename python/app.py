from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

saldo_atual = 4560.39

@app.route('/transacao', methods=['POST'])
def processar_transacao():
    global saldo_atual
    
    dados = request.get_json()
    tipo = dados.get('tipo')
    valor = float(dados.get('valor', 0))
    
    if valor <= 0:
        return jsonify({"erro": "Valor inválido."}), 400

    if tipo == 'saque':
        if valor > saldo_atual:

            return jsonify({"erro": "Saldo insuficiente para este saque."}), 400
        saldo_atual -= valor
        
    elif tipo == 'deposito':
        saldo_atual += valor
        
    else:
        return jsonify({"erro": "Tipo de transação desconhecida."}), 400
        
    saldo_formatado = f"R$ {saldo_atual:,.2f}".replace(",", "X").replace(".", ",").replace("X", ".")
        
    return jsonify({"novo_saldo": saldo_formatado}), 200

if __name__ == '__main__':
    print("🏦 Servidor da Fintech ligado! Aguardando transações...")
    app.run(debug=True, port=5000)