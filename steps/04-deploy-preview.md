# Deploy no ambiente de preview

Com o jogo personalizado, vamos publicá-lo na nuvem pela primeira vez.

## Fazendo o deploy

Copie e cole o prompt abaixo no seu assistente de IA:

> Faça o deploy do meu app no ambiente de preview do Amplify e me passe a URL.

O assistente vai rodar o comando abaixo, que você também pode rodar diretamente no terminal:

```bash
aws amplifygen3 deploy
```

Sem a opção `--env`, o deploy sempre vai para o ambiente `preview`. O primeiro deploy leva alguns minutos. Ao terminar, você verá uma linha como esta:

```
Visit:    https://preview-ab12--snake-seunome.amplify.app/
```

Abra a URL no navegador e jogue! Mande o link para alguém do seu lado testar também, ele já é público na internet.

## O que está acontecendo por baixo dos panos

Esse único comando faz várias coisas:

1. **Cria o app na sua conta AWS.** O primeiro deploy cria o app com os dois ambientes, `preview` e `production`.
2. **Envia o código para a nuvem.** O Amplify envia os arquivos do seu projeto, sem a pasta `node_modules`.
3. **Faz o build na nuvem.** O Amplify segue o bloco `deploy` do `amplify.jsonc`: instala as dependências com `npm ci` e faz o build do Next.js com o adapter do Amplify.
4. **Publica o resultado.** Os arquivos estáticos (HTML, CSS, JavaScript, imagens) vão para uma **CDN**, uma rede de servidores espalhados pelo mundo que guardam cópias dos arquivos perto de quem acessa. A parte do app que precisa rodar no servidor vai para um **compute serverless**, que executa código sem que você precise gerenciar nenhum servidor.
5. **Gera as URLs.** O ambiente `preview` ganha uma URL e cada deploy ganha também sua própria URL.

### Ambientes e deployments

Dois conceitos importantes do Amplify:

- **Ambiente** é um destino isolado para o seu app, com sua própria URL, variáveis e, mais pra frente, seu próprio banco de dados. Usamos o `preview` para testar e o `production` para a versão final.
- **Deployment** é uma "foto" imutável do seu código publicada em um ambiente. Cada novo deploy cria um deployment novo, e é possível voltar para um deployment anterior em um passo se algo der errado.

Por isso vamos testar tudo no `preview` antes de publicar em `production`.

## Vendo seu app no console da AWS

Você também pode ver o app criado na sua conta:

1. Acesse sua conta AWS no navegador
2. Busque por "Amplify" na barra superior de pesquisa
3. Clique no app `snake-seunome` e explore os ambientes e os deployments

Ou peça ao assistente:

> Mostre os detalhes do meu app no Amplify e liste os deployments do ambiente de preview.

## E o custo?

Todo app começa no plano **Basic** do Amplify, que é gratuito e tem limites mensais de uso. Cada deploy usa um pouco do limite de compute do mês (os builds contam nesse limite), então não precisa se preocupar com alguns deploys durante o workshop. Falaremos mais sobre isso no passo de cleanup.
