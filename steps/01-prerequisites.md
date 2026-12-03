# Pré-requisitos

Antes do workshop, prepare sua máquina com as ferramentas abaixo. Instale na ordem em que aparecem, porque a skill do Amplify (último item da lista de ferramentas da AWS) é instalada dentro do assistente de IA que você já tiver na máquina.

Neste workshop **não é necessário instalar Docker**. Todo o build e o banco de dados rodam na nuvem, na sua conta AWS.

## Conta AWS (free tier)

Crie sua conta AWS com a nova experiência de sign up através [desse link](https://signin.aws.amazon.com/signup?request_type=builderId&trk=4c2f66ff-5d75-4a07-aa36-eb6219a429db&sc_channel=el).

Crie sua conta utilizando um email ou use uma das opções de login social (Google, Github, Apple ou Amazon). Ao criar uma conta com um email nunca antes usado na AWS, você estará automaticamente dentro do Free Tier e ganhará 100 dólares em créditos para usar em até 6 meses. Você pode ganhar até mais 100 dólares em créditos ao completar atividades na sua conta.

Tudo o que faremos no workshop cabe no plano gratuito do AWS Amplify. Falaremos mais sobre custos no passo de cleanup.

## Assistente de IA

Use o assistente de IA de sua preferência. Se ainda não tiver um, recomendamos o Kiro CLI, que você pode baixar e instalar com [esse link](https://kiro.dev/?trk=4c2f66ff-5d75-4a07-aa36-eb6219a429db&sc_channel=el).

## AWS CLI (versão mais recente)

A CLI da AWS é a ferramenta de linha de comando que usaremos para criar, deployar e gerenciar nosso app. Os comandos do Amplify (`aws amplifygen3`) e do Agent Toolkit (`aws agent-toolkit`) já vêm dentro dela, então não é preciso instalar mais nada além da própria CLI.

Siga as [instruções de instalação para o seu sistema operacional](https://docs.aws.amazon.com/cli/latest/userguide/getting-started-install.html).

**Já tem a AWS CLI instalada?** Atualize para a versão mais recente seguindo as mesmas instruções, na seção de atualização. Versões antigas não têm os comandos do Amplify que usaremos.

Para verificar a instalação, rode os comandos abaixo no terminal:

```bash
aws --version
aws amplifygen3 help
```

O segundo comando deve mostrar uma lista de comandos que inclui `create` e `deploy`. Se aparecer um erro dizendo que o comando não existe, sua CLI está desatualizada.

## Node.js 22.12+ e npm 10+

Nosso jogo é um app Next.js, que precisa de Node.js para rodar. Baixe a versão LTS em [nodejs.org](https://nodejs.org/) e verifique as versões com:

```bash
node --version
npm --version
```

## Skill do Amplify no seu assistente de IA

A skill do Amplify ensina seu assistente de IA a usar os comandos certos do AWS Amplify. Sem ela, o assistente pode confundir com versões antigas do Amplify e sugerir comandos que não existem mais.

Com o assistente de IA já instalado, rode no terminal:

```bash
aws agent-toolkit add-skill --skill-name aws-amplify
```

O comando detecta os assistentes de IA instalados na sua máquina e instala a skill em todos eles. Para conferir se deu certo, rode:

```bash
aws agent-toolkit list-installed-skills
```

**Não se esqueça de reiniciar o assistente de IA depois da instalação**, para que ele carregue a skill.

## Git e conta no GitHub

Vamos fazer um fork do repositório do jogo, então você vai precisar de:

- Git instalado na sua máquina. Verifique com `git --version`, ou instale pelo [site oficial](https://git-scm.com/downloads)
- Uma conta no [GitHub](https://github.com/), logada no navegador

## Navegador

Use o navegador de sua preferência para jogar, ver suas alterações e acessar o console da AWS.
