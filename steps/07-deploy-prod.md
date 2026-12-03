# Deploy no ambiente de produção

Testamos tudo no preview, então é hora de publicar a versão final do jogo.

## Fazendo o deploy

Copie e cole o prompt abaixo no seu assistente de IA:

> Faça o deploy do meu app no ambiente de produção do Amplify e me passe a URL.

A skill do Amplify orienta o assistente a **pedir sua confirmação antes de fazer deploy em produção**. Confirme quando ele pedir. O comando que ele vai rodar é:

```bash
aws amplifygen3 deploy --env production
```

Ao terminar, você verá a URL de produção, como `https://snake-seunome.amplify.app`. Se outro app já tiver esse nome, o Amplify adiciona um sufixo aleatório, então use a URL que aparecer no resultado do deploy.

## O que está acontecendo por baixo dos panos

O deploy em produção faz o mesmo que o de preview, com algumas diferenças importantes:

1. **Cria um backend separado para produção.** O ambiente `production` ganha seu próprio banco de dados e seus próprios usuários
2. **Aplica todas as migrations no banco de produção**, na ordem: primeiro a da tabela de records, depois a do dono do record
3. **Não copia dados.** Nenhum record nem usuário do preview vai para produção. O placar de produção começa vazio e os dados de teste ficam no preview

Esse isolamento é o que permite testar à vontade no preview sem bagunçar a versão que os jogadores de verdade usam.

## Criando seu usuário de produção

Como os usuários de produção são separados, você precisa criar sua conta novamente. Você pode fazer isso de duas formas:

- **Pelo próprio jogo**: abra a URL de produção e crie sua conta na tela de cadastro
- **Pela CLI**, trocando o email e o nome pelos seus:

```bash
aws amplifygen3 backend user create --env production --email seu-email@exemplo.com --name "Seu Nome"
```

## Jogando em produção

Abra a URL de produção no navegador, faça login e jogue! Compartilhe o link com as pessoas ao seu redor e dispute o topo do placar.

Você também pode ver os dois ambientes, cada um com seus deployments, no console do Amplify na sua conta AWS.
