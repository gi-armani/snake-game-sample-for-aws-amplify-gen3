# Inicializar o app e fazer a primeira alteração

Neste passo vamos transformar o repositório em um app do AWS Amplify e deixar o jogo com a sua personalidade.

## O que é o AWS Amplify

**O AWS Amplify é um serviço para hospedar e publicar aplicações web**, que agora também oferece banco de dados e login de usuários no mesmo lugar. Você descreve como seu app é construído em um arquivo de configuração, roda um comando de deploy, e o Amplify cuida de fazer o build, publicar e servir a página com HTTPS e distribuição global.

Nesta nova versão do Amplify, tudo é feito por comandos simples da CLI, sem precisar configurar serviços, permissões ou templates de infraestrutura. Por isso ele combina tão bem com assistentes de IA: o assistente só precisa conhecer meia dúzia de comandos para levar seu app do código até a nuvem.

## Inicializando o app

Dentro da pasta do repositório, rode o comando abaixo, trocando `seunome` pelo seu nome ou apelido:

```bash
aws amplifygen3 local init --app snake-seunome
```

O comando só cria arquivos na sua máquina. **Nada é criado na AWS até o primeiro deploy**, que faremos no próximo passo. Usamos `--app` para dar um nome curto e único ao app, porque esse nome vira parte da URL pública do seu jogo. Sem ele, o Amplify usaria o nome da pasta.

O comando cria o arquivo `amplify.jsonc`. Abra o arquivo e repare no bloco `deploy`:

```jsonc
"deploy": {
  "install": "npm ci",
  "build": "npx @aws-amplifygen3/adapter-nextjs",
  "output_directory": ".amplify"
}
```

O Amplify detectou que nosso jogo é um app Next.js e já preencheu como instalar as dependências, como fazer o build e onde fica o resultado. Também aparecem os dois ambientes que todo app tem, `preview` e `production`, e um bloco `backend` comentado, que vamos ativar quando formos criar o painel de records.

## Personalizando o jogo com seu assistente de IA

Agora é hora de deixar o jogo com a sua cara! Peça ao seu assistente de IA para fazer uma alteração no código que combine com você: um tema, um personagem, cores, regras novas.

Como gosto muito de viagens, na minha demo vou pedir para o Kiro trocar a cobrinha por um avião que, ao invés de comer maçãs, coleta fotografias e vai anexando as fotos atrás de si, como se fossem o corpo da cobrinha. Esse é o prompt que vou usar:

> Quero personalizar o jogo da cobrinha com o tema de viagens. Troque a cobrinha por um avião e as maçãs por fotografias. Cada vez que o avião coleta uma fotografia, ela é anexada atrás dele, como o corpo da cobrinha que vai crescendo. Mantenha as regras do jogo e a estética atual de blocos coloridos. Não altere a função handleGameOver em app/Game.tsx, vamos usá-la nos próximos passos. Rode o jogo na minha máquina com aws amplifygen3 local run para eu revisar. Não faça deploy ainda.

Use esse prompt como base e **crie a sua própria personalização**! Algumas ideias:

- Mudar o tema do jogo para algo que você gosta: espaço, oceano, futebol, seu bicho de estimação
- Trocar as cores do jogo no arquivo `app/theme.ts`
- Aumentar a velocidade da cobrinha conforme ela cresce
- Adicionar obstáculos no tabuleiro
- Adicionar sons quando a cobrinha come ou bate

Repare que o prompt pede duas coisas além da personalização:

- **Não alterar a função `handleGameOver`.** Ela é o "gancho" que avisa quando uma partida termina e qual foi a pontuação. Vamos usá-la para salvar os records no banco de dados.
- **Não fazer deploy ainda.** Primeiro vamos revisar o resultado localmente.

## Vendo as alterações localmente

Para ver o jogo na sua máquina, o assistente vai rodar (ou você pode rodar em outro terminal):

```bash
aws amplifygen3 local run
```

Como nosso app ainda não tem backend, esse comando só inicia o servidor de desenvolvimento do Next.js. Abra [http://localhost:3000](http://localhost:3000) no navegador e jogue uma partida. O servidor recarrega a página automaticamente a cada alteração no código, então você pode continuar pedindo ajustes ao assistente e ver o resultado na hora.

Quando estiver satisfeito, pare o servidor com "Control + C".

## Salvando seu progresso

Faça commit das alterações no seu fork. O arquivo `amplify.jsonc` também deve ser commitado, porque ele guarda as configurações de build do seu app:

```bash
git add .
git commit -m "Personaliza o jogo e inicializa o app Amplify"
git push
```
