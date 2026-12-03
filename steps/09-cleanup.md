# Cleanup

Chegamos ao fim do workshop! Antes de ir embora, vamos entender os custos do que criamos e remover o que você não quiser manter.

## Considerações de custo

O AWS Amplify cobra por um **plano mensal fixo**, e todo app começa no plano **Basic**, que é gratuito. O plano Basic tem limites mensais de uso para builds, servidor, entrega de conteúdo e banco de dados. Quando um limite acaba, aquela parte do app pausa até o mês seguinte, em vez de gerar cobrança. **Você nunca é cobrado pelo Amplify no plano Basic.**

Alguns serviços conectados ao app são cobrados à parte, pelo preço do próprio serviço:

| O que | Cobra? | Na conta free tier |
|---|---|---|
| Amplify (hospedagem, banco de dados e login) | Não, no plano Basic | Gratuito |
| Amazon Bedrock (extra mile do narrador) | Sim, por uso | Descontado dos seus créditos |
| Amazon CloudWatch Logs (logs do app) | Só acima de 5 GB por mês | Gratuito para o uso do workshop |
| Amazon Route 53 (se você adicionar um domínio próprio) | Sim | O registro de domínio não pode ser pago com créditos |

Você pode acompanhar o uso do seu plano na [página de uso do Amplify](https://console.aws.amazon.com/amplifygen3/plan/usage), e o Amplify avisa quando o uso chega a 50%, 80% e 100% de cada limite.

Se quiser manter seu jogo no ar para mostrar para os amigos, pode manter: no plano Basic ele não gera custo. Só fique atento ao narrador de IA, se você fez o extra mile.

## Apagando o app

Se não quiser manter o app, copie e cole o prompt abaixo no seu assistente de IA:

> Liste meus apps do Amplify e as integrações da minha conta. Quero apagar o app do jogo e as integrações dele.

O assistente vai pedir sua confirmação antes de apagar. Os comandos que ele vai rodar são:

```bash
aws amplifygen3 app list
aws amplifygen3 app delete --app snake-seunome --yes
```

**Apagar o app é permanente.** O comando apaga os dois ambientes, todos os deployments e os bancos de dados de preview e produção, com todos os records e usuários. Não é possível recuperar os dados depois.

## Apagando a integração do Bedrock

Se você fez o extra mile do narrador, apague a integração. **O comando de apagar o app não apaga as integrações**, porque elas pertencem à sua conta e podem estar conectadas a outros apps:

```bash
aws amplifygen3 integration list
aws amplifygen3 integration delete --name <nome-da-integracao>
```

## Outros cleanups recomendados

- **Acesso do Amplify ao GitHub**: se você fez o extra mile de deploy automático, o Amplify continua autorizado na sua conta do GitHub. Para remover o acesso, acesse no GitHub **Settings > Applications** e revogue a autorização do AWS Amplify
- **Seu fork**: o fork é público. Apague o repositório nas configurações dele no GitHub se não quiser mantê-lo

### Credenciais e senhas

Como você usou sua própria máquina neste workshop, não é necessário remover credenciais. Elas ficam guardadas só no seu computador.

Se algum dia fizer um workshop como este em uma **máquina compartilhada**, lembre de remover suas credenciais ao final:

1. Rode `aws logout` para apagar as credenciais da AWS guardadas pelo `aws login`
2. Rode `kiro-cli logout` (ou faça logout do assistente de IA que usou)
3. Faça logout da sua conta AWS, do GitHub e de qualquer outra conta que tenha acessado no navegador
