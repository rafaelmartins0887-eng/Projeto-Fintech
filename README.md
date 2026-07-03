# Carteira Digital Fintech - Aplicação Full Stack

## Sobre o Projeto
Este projeto é um dashboard financeiro interativo que simula as operações de uma carteira digital (Fintech). A aplicação possui uma arquitetura Full Stack, dividida entre uma interface de usuário responsiva e uma API construída em Python para o processamento de regras de negócio.

O objetivo principal deste sistema é demonstrar a integração entre Front-end e Back-end, consumo de APIs via `fetch`, manipulação assíncrona do DOM e criação de servidores web locais com regras de segurança financeiras (como o bloqueio de saques sem saldo suficiente).

## Funcionalidades
* **Painel Dinâmico:** Interface *dark mode* inspirada em aplicativos reais de tecnologia financeira.
* **Processamento de Transações:** Registro de depósitos e saques em tempo real.
* **Regras de Negócio (Back-end):** O servidor Python valida todas as transações, impedindo valores negativos, zerados ou saques superiores ao saldo em conta.
* **Comunicação de Dados:** Troca de pacotes de informações no formato JSON entre o cliente e o servidor.

## Tecnologias Utilizadas
**Front-end:**
* HTML5 (Semântica)
* Tailwind CSS (Estilização via classes utilitárias)
* JavaScript (Lógica assíncrona, Fetch API e manipulação do DOM)

**Back-end:**
* Python (Lógica matemática e regras de negócio)
* Flask (Micro-framework para criação do servidor web/API)
* Flask-CORS (Liberação de rotas e segurança de comunicação)

## Como Executar o Projeto
1. Certifique-se de ter o Python instalado na sua máquina.
2. Faça o clone deste repositório.
3. Abra o terminal na pasta do projeto e instale as dependências:
   `pip install flask flask-cors`
4. Navegue até a pasta do Back-end e inicie o servidor:
   `cd python`
   `python app.py`
5. Com o servidor rodando, abra o arquivo `fintech.html` em qualquer navegador moderno para utilizar a aplicação.
