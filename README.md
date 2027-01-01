<img width="606" height="1280" alt="IMG_20270101_084347_944" src="https://github.com/user-attachments/assets/a5bb24b5-34ee-4673-86ca-87451200a5d2" />
<img width="606" height="1280" alt="IMG_20270101_085652_638" src="https://github.com/user-attachments/assets/b4ddca9f-6f3e-4dd3-bacc-8be6e81f79c8" />
<img width="606" height="1280" alt="IMG_20270101_085652_734" src="https://github.com/user-attachments/assets/1b37d637-26f7-46cd-a905-2128899ee852" />
<img width="606" height="1280" alt="IMG_20270101_085652_603" src="https://github.com/user-attachments/assets/40cff124-532d-46a1-856a-c653045c4368" />
<img width="606" height="1280" alt="IMG_20270101_085652_168" src="https://github.com/user-attachments/assets/4bbcf80a-9eb9-47ce-b885-8d6b12f6b4db" />
<img width="606" height="1280" alt="IMG_20270101_085652_158" src="https://github.com/user-attachments/assets/297eac86-adfe-4e68-828b-73e403dffec1" />
<img width="606" height="1280" alt="IMG_20270101_085652_906" src="https://github.com/user-attachments/assets/b7fa6dee-a363-4e7a-8e34-a6891192b213" />
<img width="606" height="1280" alt="IMG_20270101_085652_297" src="https://github.com/user-attachments/assets/5673ff3b-650b-43ff-baa7-f32892e7e41c" />
<img width="606" height="1280" alt="IMG_20270101_085653_062" src="https://github.com/user-attachments/assets/671d5302-9981-4857-a8a4-2f00576d9b52" />
<img width="606" height="1280" alt="IMG_20270101_085652_647" src="https://github.com/user-attachments/assets/537362d9-3216-4edc-823f-85b2c970eb8d" />
<img width="720" height="1279" alt="IMG_20270101_085652_602" src="https://github.com/user-attachments/assets/863f7bdb-5c10-42dc-b588-ffe7b3cb1701" />
<img width="1280" height="720" alt="IMG_20270101_081202_415" src="https://github.com/user-attachments/assets/b7ac431b-30aa-415d-8156-0ed582413607" />

# Nascimento Bank — React Studio

Aplicação web responsiva e modular do **Nascimento Bank** (*Private & Digital*), criada por **Tatiane Grupo Nascimento Solutions** com **React**, **TypeScript** e **Vite**, e publicada em produção na **Vercel**.

🌐 **Acesse o projeto ao vivo:**  
https://nascimento-bank-react-studio-boxa.vercel.app/#emprestimos

---

## 📌 Sobre o projeto

O **nascimento-bank-react-studio** é a versão interativa e componentizada da landing page do banco digital **Nascimento Bank**. O projeto foi desenvolvido para unir identidade visual sofisticada (azul-marinho e dourado), performance *mobile-first* e recursos práticos de conversão, como simulação de crédito em tempo real e atendimento direto via WhatsApp.

Este repositório faz parte de uma entrega dupla que compara duas abordagens para o mesmo produto:
- **Versão Modular (`nascimento-bank-react-studio`):** aplicação em React, TypeScript e Vite hospedada na Vercel.
- **Versão Estática (`nascimento-bank-html`):** landing page leve em HTML5, CSS3 e JavaScript publicada no GitHub Pages.

---

## ✨ Principais funcionalidades

- **Landing page responsiva (*Mobile-First*):** adaptação fluida entre smartphone e desktop.
- **Simulador de crédito interativo (Tabela Price):** escolha de modalidade (*Pessoal, Consignado, Veículos ou Imóveis*), ajuste de valor, prazo e taxa mensal com resumo estimado da proposta.
- **Ecossistema financeiro PF & PJ:** seções dedicadas a conta digital gratuita, cartões sem anuidade, Pix 24/7, empréstimos, investimentos, seguros e câmbio.
- **Blindagem digital e FAQ:** apresentação das camadas de segurança (biometria, criptografia TLS/AES e monitoramento) e perguntas frequentes em acordeão.
- **Atendimento direto via WhatsApp:** botão flutuante integrado ao número `(11) 91052-6709`.
- **Modais de ação:** fluxos de abertura e acesso à conta.

---

## 🛠️ Tecnologias utilizadas

- **React**
- **TypeScript**
- **Vite**
- **Tailwind CSS**
- **Git & GitHub** (controle de versão)
- **Vercel** (deploy contínuo em produção)

---

## 📂 Estrutura do projeto

```text
nascimento-bank-react-studio/
├── src/
│   ├── assets/images/      # Imagens locais da aplicação
│   ├── components/         # Componentes modulares (Header, Hero, CreditSimulator, FaqSection, Footer, etc.)
│   ├── data/               # Dados estruturados (bankData.ts)
│   ├── utils/              # Funções utilitárias (bankUtils.ts)
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── index.html
├── metadata.json
├── package.json
├── tsconfig.json
├── vite.config.ts
├── .env.example
├── .gitignore
└── README.md
