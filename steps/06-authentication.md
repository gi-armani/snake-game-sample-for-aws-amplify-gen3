# Conectar autenticação

Esse passo incrementa a feature do painel de records do jogo salvando o nome do usuário autenticado. Ao final dele, só jogadores logados poderão salvar pontuações, e cada record ficará ligado a uma conta.

## Conceitos-chave

### Autenticação e autorização

São dois conceitos parecidos, mas diferentes:

- **Autenticação** confere se o usuário é quem diz ser. É o cadastro e o login
- **Autorização** confere o que um usuário logado pode ler e alterar

No Amplify, a **autenticação** é feita pelo Auth do backend, que já veio ativado junto com o banco de dados no passo anterior. Cadastro e login com email e senha funcionam sem nenhuma configuração extra. A **autorização** continua sendo feita pelas regras do banco (grants e RLS) que já conhecemos.

### Como o banco sabe quem está logado

Depois do login, o SDK do Amplify envia um **token** do usuário em cada chamada à Data API. O token é como um crachá temporário: ele prova quem é o usuário, e o banco passa a rodar a chamada com o papel `authenticated`.

Dentro das regras do banco, a função `auth.uid()` devolve o ID do usuário logado. É com ela que vamos ligar cada record ao seu dono: o banco preenche o dono do record com o ID de quem está logado, e uma regra de RLS garante que ninguém consiga salvar um record em nome de outra pessoa.

### Por que o login protege melhor o placar

Hoje, qualquer pessoa consegue chamar a Data API e salvar um record com o nome que quiser. Isso acontece porque o jogo roda no navegador, e nenhum backend consegue garantir que uma pontuação enviada pelo navegador é verdadeira. O que o login muda é que cada record passa a estar ligado a uma conta real.

## Planejando a feature com seu assistente de IA

Copie e cole o prompt abaixo:

> Agora quero adicionar login ao jogo com email e senha usando o Auth do backend do Amplify. Só jogadores logados podem salvar pontuações, e o record deve usar o nome da conta do usuário. O placar continua público para todos. Me mostre um plano conciso e resumido de como implementar isso, incluindo as mudanças no banco de dados, as regras de acesso e as telas. Não crie nada ainda.

Um bom plano deve incluir:

- Uma **nova migration** (sem editar a anterior) adicionando o dono de cada record, preenchido com o ID do usuário logado
- Regras de acesso para que visitantes só leiam o placar e usuários logados só salvem records em seu próprio nome
- Telas de cadastro e login, e um botão para sair
- O nome da conta substituindo o nome digitado antes de jogar

## Integrando com o Auth

Copie e cole o prompt abaixo:

> Vamos implementar o plano começando pelo banco de dados. Crie uma nova migration, sem editar a anterior, que adiciona à tabela de records uma coluna com o dono do record, preenchida automaticamente com auth.uid(). Visitantes não podem mais salvar records, e usuários logados só podem salvar records em seu próprio nome. O placar continua público. Mantenha as configurações padrão de auth com email e senha. Não use Docker nem rode o backend localmente.

Abra a nova migration em `migrations/` e revise o SQL. Repare em:

- A coluna nova com `default auth.uid()`, que o banco preenche sozinho
- O `revoke`, que tira dos visitantes a permissão de inserir
- A nova `policy` com `auth.uid()`, que só deixa salvar records em seu próprio nome

## Registrando seu usuário

O Auth já está ativo no backend do ambiente de preview desde o passo anterior, então já podemos criar um usuário pela CLI. Rode o comando abaixo no terminal, trocando o email e o nome pelos seus:

```bash
aws amplifygen3 backend user create --env preview --email seu-email@exemplo.com --name "Seu Nome"
```

O comando vai pedir uma senha (de pelo menos 8 caracteres) sem mostrá-la na tela. O nome informado em `--name` é o que vai aparecer no placar.

Para conferir os usuários do ambiente de preview, rode:

```bash
aws amplifygen3 backend user list --env preview
```

## Criando a tela de login

Agora vamos criar as telas e conectar o nome do usuário ao placar. Copie e cole o prompt abaixo:

> Agora crie as telas de cadastro (com nome, email e senha) e de login usando o SDK do Amplify, e um botão para sair. Quando o jogador estiver logado, salve as pontuações com o nome da sua conta, sem pedir o nome antes de jogar. Quando não estiver logado, mostre uma mensagem convidando a entrar para salvar a pontuação. O placar continua visível para todos. Siga a estética atual do jogo.

## Vendo e testando as alterações em preview

Copie e cole o prompt abaixo:

> Faça o deploy no ambiente de preview e confirme que a nova migration foi aplicada.

Abra a URL de preview e teste os três casos:

1. **Sem login**: o placar aparece, mas o jogo não salva sua pontuação
2. **Logado com o usuário que você criou pela CLI**: as pontuações são salvas com o nome da sua conta
3. **Com um usuário novo**: crie uma conta pela tela de cadastro e veja o novo nome aparecer no placar

Os records anônimos que você salvou no passo anterior continuam no placar. Eles ficaram sem dono, porque foram criados antes do login existir.

## Salvando seu progresso

```bash
git add .
git commit -m "Adiciona login e salva records com o nome do usuario"
git push
```
