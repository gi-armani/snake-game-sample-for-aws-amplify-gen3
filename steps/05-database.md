# Conectar ao banco de dados

Esse passo inicia a criação do painel de records do jogo. Ao final dele, cada jogador vai informar um nome antes de jogar, a pontuação de cada partida será salva em um banco de dados na nuvem e o jogo vai mostrar os 10 melhores records.

## Conceitos-chave

Antes de pedir para a IA construir, vale entender o que vamos usar. Assim você consegue avaliar o que o assistente está fazendo e resolver problemas com mais facilidade.

### O backend do Amplify

**Backend é a parte do sistema que guarda os dados e aplica as regras de negócio**, fora do navegador de quem está usando o app. No nosso jogo, é onde os records vão morar, para que todo mundo veja o mesmo placar.

O Amplify oferece um backend gerenciado, que é ativado com uma única linha no `amplify.jsonc` (`"backend": {}`) e entrega três peças prontas:

- **Banco de dados**: um banco PostgreSQL, onde nossas tabelas vão ficar
- **Auth**: cadastro e login de usuários, que usaremos no próximo passo
- **Data API**: uma API gerada automaticamente a partir das nossas tabelas. Nosso jogo chama essa API direto do navegador para ler e gravar records, sem precisarmos escrever código de servidor

O Amplify também tem outras formas de backend, como **integrações** (para conectar outros serviços da AWS já existentes, como o Amazon Bedrock que usaremos no extra mile) e **funções AWS Lambda** (para tarefas agendadas ou longas). Para guardar e ler records, o backend gerenciado é o caminho mais simples.

### Migrations

**Migration é um arquivo SQL que cria ou altera as tabelas do banco de dados.** Os arquivos ficam na pasta `migrations/` do repositório, versionados junto com o código. A cada deploy, o Amplify aplica as migrations novas antes de fazer o build do site.

Uma regra importante: **uma migration que já foi aplicada não pode mais ser editada**. Para mudar uma tabela, criamos uma migration nova. Faremos isso no próximo passo.

### Quem pode ler e gravar: grants e RLS

A URL do backend e a chave que o jogo usa para chamar a Data API (a **publishable key**) ficam no código do site. **Qualquer pessoa que abrir seu jogo consegue ver as duas**, e isso é esperado: elas não são segredos.

O que protege os dados são as regras escritas no próprio banco:

- **Grants** definem quais operações cada tipo de usuário pode tentar fazer em uma tabela, como ler ou inserir
- **RLS (row-level security)** define quais linhas cada tipo de usuário pode ler ou alterar

Toda chamada à Data API roda como um de dois papéis: `anon`, para visitantes que não fizeram login, e `authenticated`, para usuários logados. Neste passo, todos os jogadores são visitantes.

## Planejando a feature com seu assistente de IA

Vamos começar pedindo um plano curto, sem implementar nada. Copie e cole o prompt abaixo:

> Quero criar um painel de records para o meu jogo usando o backend do Amplify. Antes de começar a jogar, o jogador informa um nome. Ao final de cada partida, a pontuação é salva no banco de dados com esse nome, e o jogo mostra os 10 melhores records. Por enquanto, não teremos login: qualquer visitante pode ler o placar e salvar sua pontuação. Me mostre um plano conciso e resumido de como implementar isso, incluindo a tabela, as regras de acesso e como o jogo vai se conectar ao backend. Não crie nada ainda.

Leia o plano e converse com o assistente sobre o que não ficou claro. Um bom plano deve incluir:

- Ativar o backend do app
- Uma migration criando a tabela de records, com permissões (grants) e regras de acesso (RLS)
- Limites para o tamanho do nome e para a pontuação
- Conexão do jogo com o backend usando o SDK do Amplify
- A tela do placar

## Criando o banco de dados e a migration

Copie e cole o prompt abaixo:

> Vamos implementar o plano começando pelo banco de dados. Adicione um backend ao app e crie uma migration com a tabela de records, com o nome do jogador (de 1 a 20 caracteres), a pontuação e a data. Visitantes podem ler todos os records e inserir apenas o nome e a pontuação. Inclua grants, RLS e limites de valores. Escreva o SQL antes de qualquer deploy. Não use Docker nem rode o backend localmente.

O assistente deve rodar estes comandos:

- `aws amplifygen3 local backend add`: ativa o bloco `backend` no `amplify.jsonc`, cria as pastas `migrations/` e `.secrets/` e instala o SDK do backend
- `aws amplifygen3 local migration create`: cria um arquivo de migration vazio na pasta `migrations/`, que o assistente preenche com o SQL

Abra o arquivo criado em `migrations/` e revise o SQL. Procure:

- `create table`: a criação da tabela e das colunas
- `check`: os limites de valores, que fazem o banco recusar nomes vazios ou pontuações absurdas
- `grant`: o que o papel `anon` pode fazer
- `enable row level security` e `create policy`: as regras de acesso por linha

## Conectando o jogo ao backend

Agora vamos conectar o código do jogo ao backend. Copie e cole o prompt abaixo:

> Agora conecte o jogo ao backend usando o SDK do Amplify, seguindo a documentação oficial. Exponha a URL do backend e a publishable key para o código do navegador no next.config.ts e crie um cliente do backend reutilizável.

O assistente deve alterar o `next.config.ts` e criar um arquivo como `lib/backend.ts`. A cada deploy, o Amplify entrega a URL do backend e a publishable key do ambiente para o app, e esse cliente usa as duas para chamar a Data API.

## Criando a tela do painel de records

Por fim, vamos criar a interface. Copie e cole o prompt abaixo:

> Agora crie o painel de records. Antes da primeira partida, peça para o jogador informar seu nome e lembre o nome para as próximas partidas. Use a função handleGameOver em app/Game.tsx para salvar a pontuação ao final de cada partida e mostre os 10 melhores records na seção leaderboard, atualizando a lista depois de salvar. Siga a estética atual do jogo.

## Vendo as alterações em preview

O backend roda na nuvem, então vamos testar direto no ambiente de preview. Copie e cole o prompt abaixo:

> Faça o deploy no ambiente de preview e confirme que a migration foi aplicada.

Dessa vez, o deploy também:

1. **Cria o backend** do ambiente de preview, com seu próprio banco de dados
2. **Aplica sua migration**, criando a tabela, antes de fazer o build do site

Para conferir as migrations aplicadas, rode `aws amplifygen3 migration list --env preview`.

Abra a URL de preview, informe seu nome, jogue algumas partidas e veja seus records aparecerem no painel. Peça para alguém do seu lado jogar também!

**Por que não testar no `localhost`?** O backend só aceita chamadas do navegador vindas das URLs do próprio app no Amplify. Rodar o backend na sua máquina exigiria Docker, que deixamos de fora deste workshop.

### Bônus: chamando a Data API direto

Lembra que a publishable key é pública? Vamos ver isso na prática e testar as regras do banco. Copie e cole o prompt abaixo:

> Me mostre como listar os 10 melhores records do ambiente de preview chamando a Data API com curl e a publishable key. Depois tente inserir um record com pontuação 999999 e me explique o resultado.

A leitura funciona, porque o placar é público. Já a inserção com pontuação absurda é recusada pelo próprio banco de dados, mesmo vindo de fora do jogo. É assim que as regras do banco protegem os dados, independente de quem está chamando.

## Salvando seu progresso

```bash
git add .
git commit -m "Adiciona painel de records com banco de dados"
git push
```

Não se preocupe com a pasta `.secrets/`: o Amplify já a colocou no `.gitignore`, e ela não deve ir para o repositório. Já a pasta `migrations/` deve ser commitada.
