# Setup

Com tudo instalado, vamos conectar nossas ferramentas à sua conta AWS e preparar o código do jogo.

## Configurando as credenciais da sua conta AWS

Para que a CLI da AWS (e o seu assistente de IA, que usa a CLI) possa criar recursos na sua conta, precisamos fazer login. Abra o terminal e rode:

```bash
aws login
```

Uma página de login será aberta no navegador. Faça login na sua conta AWS e volte para o terminal quando a página disser que você pode fechá-la. O comando guarda credenciais temporárias na sua máquina e as renova automaticamente enquanto sua sessão estiver válida.

Para confirmar que deu certo, rode:

```bash
aws sts get-caller-identity
```

Você deve ver o ID da sua conta AWS (12 dígitos) e um ARN, que é o identificador de quem está logado. Se o comando der erro, rode `aws login` novamente.

### Confirmando sua Região

Na nova experiência AWS, cada projeto usa uma única Região, definida a partir do seu endereço. Nosso app precisa ser criado nessa Região.

1. Confira a Região do seu projeto em [AWS Settings](https://settings.aws.com/) > View all projects > Overview > Additional Info > Region
2. No terminal, confira qual Região a CLI está usando:

```bash
aws configure get region
```

3. Se o resultado estiver vazio ou for diferente da Região do seu projeto, configure com o comando abaixo, substituindo pelo código da sua Região (por exemplo, `sa-east-1`):

```bash
aws configure set region sa-east-1
```

## Fazendo fork do repositório

O fork cria uma cópia do repositório do jogo na sua própria conta do GitHub. É nela que você vai fazer suas personalizações.

1. Abra o repositório [snake-game-sample-for-aws-amplify-gen3](https://github.com/gi-armani/snake-game-sample-for-aws-amplify-gen3)
2. Clique em **Fork** no canto superior direito e depois em **Create fork**
3. Na página do seu fork, clique em **Code** e copie a URL HTTPS
4. No terminal, clone seu fork, entre na pasta e instale as dependências:

```bash
git clone https://github.com/<seu-usuario>/snake-game-sample-for-aws-amplify-gen3.git
cd snake-game-sample-for-aws-amplify-gen3
npm install
```

### Conhecendo o código

O jogo é um app Next.js que roda só no navegador. Os arquivos principais são:

| Arquivo | O que faz |
|---|---|
| `app/page.tsx` | Layout da página e título |
| `app/Game.tsx` | Onde vamos adicionar o painel de records. A função `handleGameOver(score)` é chamada toda vez que uma partida termina |
| `app/SnakeGame.tsx` | O jogo em si (desenho, movimento e controles) |
| `app/theme.ts` | Cores do jogo |
| `app/globals.css` | Estilos e fontes da página |

## Conectando seu assistente de IA

Abra o assistente de IA **dentro da pasta do repositório**. Assim ele consegue ler e alterar o código do jogo. No Kiro CLI, rode:

```bash
kiro-cli
```

Se for a primeira vez, você será perguntado se deseja fazer login. Selecione `yes` e faça login no navegador com Builder Id, Google ou Github. Ao ver a mensagem "You can close this page now", feche a aba e volte ao terminal.

Para verificar a conexão com sua conta AWS e a skill do Amplify, copie e cole o prompt abaixo:

> Confirme que tenho credenciais válidas da minha conta AWS, em qual Região a CLI está configurada e se a skill aws-amplify está disponível para você.

O assistente deve mostrar o ID da sua conta, a Região e confirmar que tem a skill. Se ele não encontrar a skill, feche a sessão (no Kiro, "Control + C" duas vezes), confira a instalação com `aws agent-toolkit list-installed-skills` e abra o assistente novamente.
