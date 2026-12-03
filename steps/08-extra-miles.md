# Extra miles

Terminou o workshop e quer ir além? Aqui vão dois desafios para expandir seu jogo.

## 1. Um narrador de IA para suas partidas

Que tal um narrador que comenta sua partida a cada 5 segundos, como um locutor de futebol? Vamos conectar o jogo ao **Amazon Bedrock**, o serviço da AWS que dá acesso a modelos de IA generativa de várias empresas por uma única API.

### Como funciona

Dessa vez vamos usar duas formas de backend do Amplify que ainda não usamos:

- **Integração**: conecta um serviço da AWS ao seu app e entrega os dados de conexão como variáveis de ambiente, já com as permissões necessárias. A integração com o Bedrock define qual modelo de IA seu app pode chamar
- **Código de servidor no app**: uma rota do Next.js que roda no servidor, deployada junto com o site. É ela que chama o modelo de IA, porque essa chamada usa as permissões da sua conta AWS e nunca deve sair do navegador

O fluxo fica assim: a cada 5 segundos, o jogo envia o estado da partida (pontuação, tamanho, posição) para a rota do servidor, que pede ao modelo uma frase curta de narração e devolve para o jogo mostrar na tela.

### Construindo

Copie e cole o prompt abaixo:

> Quero adicionar um narrador ao jogo usando o Amazon Bedrock. Crie uma integração do Bedrock no Amplify com um modelo Amazon Nova disponível na Região do meu projeto, fixando esse modelo, e conecte ao ambiente de preview. Antes de criar a integração, faça uma chamada de teste ao modelo para confirmar que minha conta tem acesso. Depois crie uma rota de servidor no Next.js que recebe o estado da partida e devolve uma frase curta e divertida de narração em português. Enquanto o jogador estiver jogando, chame essa rota a cada 5 segundos e mostre a narração na tela. Só usuários logados podem usar o narrador: confira a sessão do usuário no servidor. Faça o deploy no ambiente de preview.

Repare em dois cuidados no prompt:

- **Fixar um modelo**: assim seu app só consegue chamar aquele modelo, e não qualquer modelo disponível na conta. Os modelos Amazon Nova são rápidos e baratos para frases curtas
- **Só usuários logados**: seu app é público. Se qualquer visitante pudesse chamar o narrador, alguém poderia gerar milhares de chamadas ao modelo, e cada chamada tem custo

### Custo

Diferente do Amplify, **o Bedrock cobra por uso**, de acordo com a quantidade de texto enviada e recebida pelo modelo. Uma partida com narração a cada 5 segundos custa frações de centavo, e na conta free tier esse valor é descontado dos seus créditos. Lembre de apagar a integração no cleanup.

## 2. Deploy automático a partir do GitHub

Até agora, fizemos cada deploy com um comando. Com o **deploy contínuo**, o Amplify faz o build e o deploy sozinho a cada push no seu repositório.

Seu fork já é um repositório na sua conta do GitHub, então você pode usá-lo. Se preferir um repositório que não esteja ligado ao repositório original, crie um repositório novo no GitHub e envie o código para ele:

```bash
git remote set-url origin https://github.com/<seu-usuario>/<novo-repositorio>.git
git push -u origin main
```

Antes de conectar, confira se `amplify.jsonc` e a pasta `migrations/` estão commitados e enviados para o GitHub. O build a partir do GitHub usa apenas o que está no repositório.

Copie e cole o prompt abaixo:

> Conecte meu app do Amplify ao repositório GitHub desta pasta para fazer deploy contínuo, usando a branch main como branch de produção. Me explique o que cada ambiente vai passar a deployar.

O assistente vai rodar um comando como:

```bash
aws amplifygen3 app edit --git . --git-branch main
```

Na primeira vez, o Amplify vai pedir para você autorizar o acesso à sua conta do GitHub. Siga os passos que aparecerem no terminal.

Depois de conectado:

- Um **push na branch `main`** faz deploy automático em **produção**. Cuidado: não há confirmação antes desse deploy
- Um **push em qualquer outra branch** faz deploy em **preview**. Cada branch ganha seu próprio banco de dados, vazio, com as migrations aplicadas

Para testar, crie uma branch, faça uma alteração pequena no jogo e envie:

```bash
git checkout -b minha-alteracao
git commit -am "Testa deploy automatico"
git push -u origin minha-alteracao
```

Acompanhe o deploy no console do Amplify ou peça ao assistente para listar os deployments do ambiente de preview.
