# 🐾 Clínica Veterinária Dr. Léo

Bem-vindo ao repositório do site oficial da **Clínica Veterinária Dr. Léo**. Este projeto é uma Landing Page moderna, responsiva e de alta performance, desenvolvida com as melhores práticas de **React**, **TypeScript** e **Design System**.

![Project Status](https://img.shields.io/badge/Status-Em%20Desenvolvimento-yellow) ![License](https://img.shields.io/badge/License-MIT-blue)

## 🚀 Sobre o Projeto

O objetivo deste projeto é fornecer uma presença digital premium para a clínica, permitindo que clientes:
- Conheçam os serviços e especialidades.
- Vejam a equipe de profissionais.
- Acessem artigos informativos no Blog.
- Entrem em contato rapidamente (WhatsApp, Telefone, Localização).
- Tenham acesso fácil a informações de plantão 24h.

A interface foi projetada com foco em **UI/UX**, utilizando componentes visuais modernos, glassmorphism, animações suaves e tipografia hierarquizada para transmitir confiança e profissionalismo.

## 🛠️ Tecnologias Utilizadas

Este projeto foi construído com uma stack moderna e robusta:

- **[React](https://react.dev/)**: Biblioteca para construção da interface.
- **[TypeScript](https://www.typescriptlang.org/)**: Superset JavaScript para tipagem estática e segurança.
- **[Vite](https://vitejs.dev/)**: Build tool ultrarrápida.
- **[Tailwind CSS](https://tailwindcss.com/)**: Framework CSS utility-first para estilização ágil.
- **[shadcn/ui](https://ui.shadcn.com/)**: Coleção de componentes reutilizáveis e acessíveis (baseados em Radix UI).
- **[Lucide React](https://lucide.dev/)**: Biblioteca de ícones leve e consistente.
- **[React Router](https://reactrouter.com/)**: Gerenciamento de rotas e navegação (SPA).
- **[React Query](https://tanstack.com/query/latest)**: Gerenciamento eficiente de estado assíncrono.

## ✨ Funcionalidades Principais

*   **Hero Section Imersiva**: Título impactante, badges de plantão animados e CTAs claros.
*   **Navegação Inteligente**: Menu responsivo (Mobile/Desktop) com scroll suave para âncoras e links para páginas internas.
*   **Design Premium**: Uso de sombras suaves, bordas arredondadas e paleta de cores harmoniosa.
*   **Blog Integrado**: Seção dedicada para artigos e dicas de saúde pet.
*   **Botões de Ação (CTA)**: Integração direta com WhatsApp e discagem telefônica.
*   **Responsividade Total**: Layout adaptável para Celulares, Tablets e Desktops.
*   **Correções de UX**:
    *   *Scroll To Top*: Navegação entre páginas sempre inicia no topo.
    *   *Smart Redirects*: Links internos funcionam perfeitamente mesmo vindo de outras rotas.

## 📦 Como Instalar e Rodar

Siga os passos abaixo para executar o projeto localmente:

### Pré-requisitos
*   [Node.js](https://nodejs.org/) (versão 18 ou superior recomendada)
*   Gerenciador de pacotes (`npm`, `yarn` ou `pnpm`)

### Passo a Passo

1.  **Clone o repositório**:
    ```bash
    git clone https://github.com/seu-usuario/clinica-vet-dr-leo.git
    cd clinica-vet-dr-leo
    ```

2.  **Instale as dependências**:
    ```bash
    npm install
    # ou
    yarn
    ```

3.  **Inicie o servidor de desenvolvimento**:
    ```bash
    npm run dev
    ```

4.  **Acesse no navegador**:
    O projeto estará rodando em `http://localhost:8080/` (ou a porta indicada no terminal).

## 📂 Estrutura do Projeto

```
src/
├── components/         # Componentes reutilizáveis (Header, Hero, Footer, UI...)
│   ├── ui/             # Componentes base do Shadcn/UI (Button, Card, etc.)
│   └── ...
├── pages/              # Páginas da aplicação (Index, Blog, NotFound)
├── lib/                # Utilitários e configurações (utils.ts)
├── App.tsx             # Configuração de rotas e providers globais
└── main.tsx            # Ponto de entrada da aplicação
```

## 🎨 Personalização

### Cores
As cores principais são definidas no arquivo `tailwind.config.ts` através de variáveis CSS. Você pode ajustar a paleta de cores (Primary, Urgent, Muted, etc.) para combinar com outra identidade visual facilmente.

### Conteúdo
Os textos e informações (Serviços, Equipe, Artigos) estão atualmente hardcoded nos componentes para facilitar a prototipagem. Para um sistema em produção, recomenda-se mover esses dados para um arquivo de constantes ou integrar com um CMS (Content Management System).

## 📄 Licença

Este projeto está sob a licença [MIT](LICENSE). Sinta-se à vontade para usar e modificar.

---
Desenvolvido com 💙 para o mundo pet.
