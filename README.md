# VG Currículos AI

Aplicação web para criar currículos profissionais compatíveis com sistemas ATS, gerar cartas de apresentação e treinar entrevistas com ajuda de inteligência artificial (Google Gemini).

> 📸 **Captura de tela:** _(adicione aqui uma imagem da tela principal, por exemplo `docs/tela-principal.png`)_

## O que o projeto faz

- **Gerador de currículos:** formulário para dados pessoais, resumo, experiências, formação, certificações e idiomas, com pré-visualização do currículo.
- **Modelos de currículo:** cinco estilos (executivo moderno, minimalista, ATS clássico, estratégico sênior e criativo/tech) e seis fontes para escolher.
- **Melhoria com IA:** o servidor chama a API do Gemini para melhorar o resumo e gerar a carta de apresentação. Sem chave de API, o servidor devolve uma versão local simplificada, então o app continua funcionando.
- **Auditoria ATS:** análise do currículo com pontos fortes e sugestões de melhoria.
- **Assistente de IA:** chat para tirar dúvidas sobre o currículo.
- **Treino de entrevista:** simulação de entrevista com perguntas, respostas e avaliação ao final (inclui feedback sobre a técnica STAR).
- **Perfis de demonstração:** modelos prontos para júnior e outros níveis, úteis para quem está começando.
- **Menu de acessibilidade** e **salvamento local** dos currículos no navegador (localStorage).

## Tecnologias

- React 19 e TypeScript
- Vite e Tailwind CSS 4
- Node.js com Express (servidor e rotas `/api`)
- Google Gemini (`@google/genai`)
- Bibliotecas de apoio: `motion` (animações) e `lucide-react` (ícones)

## Como rodar

Pré-requisito: [Node.js](https://nodejs.org/) instalado.

1. Clone o repositório:
   ```bash
   git clone https://github.com/viniciusgomesferreirasilva/VG-curr-culos-IA.git
   cd VG-curr-culos-IA
   ```
2. Instale as dependências:
   ```bash
   npm install
   ```
3. Crie o arquivo `.env` a partir do exemplo e coloque sua chave do Gemini (opcional: sem ela o app usa as respostas locais):
   ```bash
   cp .env.example .env
   # edite o .env e preencha GEMINI_API_KEY
   ```
4. Inicie o projeto:
   ```bash
   npm run dev
   ```
5. Abra http://localhost:3000 no navegador.

Outros comandos: `npm run build` (gera a versão de produção), `npm start` (roda a versão buildada) e `npm run lint` (verifica os tipos com TypeScript).

## Estrutura

```
server.ts          Servidor Express e rotas de IA (/api/...)
src/App.tsx        Tela principal e estado do currículo
src/components/    Formulário, pré-visualização, assistente, treino de entrevista...
src/data/          Perfis de demonstração
src/types.ts       Tipos do currículo
vila-parque/       Outro projeto (site estático) guardado neste mesmo repositório
```

## O que eu fiz

_(Preencha com suas palavras. Seja específico: quais telas, funções ou ajustes foram feitos por você. Exemplo: "Escrevi a validação do formulário de experiências" ou "Mudei as cores e o layout do cabeçalho".)_

- ...
- ...

## Onde usei IA

Este projeto foi começado no Google AI Studio e teve partes geradas ou revisadas com ferramentas de IA.

_(Complete com honestidade: o que a IA gerou, o que você alterou depois e o que você consegue explicar hoje. Exemplo: "A IA gerou a estrutura do servidor; eu estudei cada rota e entendi como o front-end envia os dados.")_

- ...
- ...

## O que aprendi

_(2 ou 3 aprendizados concretos. Exemplo: como o front-end conversa com o servidor, por que a chave da API fica no servidor e não no navegador, como o localStorage guarda dados.)_

- ...
- ...

## Próximos passos

- Adicionar testes automatizados para as funções principais.
- Incluir capturas de tela e um link de demonstração.
