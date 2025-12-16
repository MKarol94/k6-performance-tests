# 🚀 Testes de Performance com k6 – API Petstore

## 📌 Sobre o Projeto

Este projeto foi criado para colocar em prática os conhecimentos adquiridos sobre **testes de performance com k6**, utilizando a **Swagger Petstore API** como sistema simulado.

O foco é demonstrar o planejamento, a execução e a análise dos principais tipos de testes de performance, aplicando boas práticas da área.

---

## 🎯 Objetivos

- Avaliar o comportamento da API sob diferentes níveis de carga
- Medir tempos de resposta e percentis
- Identificar falhas e degradação de performance
- Validar estabilidade em execuções prolongadas

---

## 🧪 Tipos de Teste Executados

Todos os testes utilizam um **fluxo completo de CRUD**  
**POST → GET → PUT → DELETE**

- **Smoke Test:** validação básica com carga mínima  
- **Load Test:** estabilidade sob carga normal  
- **Stress Test:** comportamento sob aumento gradual de carga  
- **Spike Test:** reação a picos repentinos de acesso  
- **Soak Test:** estabilidade sob carga contínua por longo período  

---

## 📊 Métricas Monitoradas

- `http_req_duration`
- Média (`avg`)
- Percentis (`p90`, `p95`)
- Taxa de falhas (`http_req_failed`)
- Requisições e iterações

Os critérios de sucesso foram definidos por meio de **thresholds**.

---

## 🧰 Tecnologias Utilizadas

- k6
- JavaScript (ES6)
- Swagger Petstore API
- Git e GitHub

---

## 📂 Estrutura do Projeto

```bash
.
├── 1smoke.js
├── 2load.js
├── 3stress.js
├── 4spike.js
├── 5soak.js
└── README.md
