# Política de privacidade do Keiko

Última atualização: 22 de dezembro de 2026.

Esta política fala do Keiko, o bot de Discord, das salas de compartilhamento de tela em tela.keikobot.com e do site keikobot.com. Ela diz quais dados o Keiko usa, por quê, onde ficam, por quanto tempo e como você pede para ver ou apagar os seus.

## Resumo

- O Keiko guarda o que precisa para funcionar: as configurações do servidor, os aniversários, o XP e um histórico de uso.
- O Keiko não guarda o texto das conversas. Ele lê mensagens para funções como o bloqueio de links e descarta o texto em seguida. A exceção é o link bloqueado, que fica guardado por até 90 dias.
- O Keiko não vende dados, não mostra anúncios e não usa mensagens para treinar inteligência artificial.
- O Keiko não grava telas, nem o som das salas, nem o áudio das calls.
- Se o Keiko sai de um servidor, apagamos os dados dele depois de 400 dias. Só ficam totais que não identificam nenhum servidor nem pessoa.
- Alguns dados não têm prazo automático para sumir. A tabela mostra quais são, e você pode pedir para apagar os seus.
- Para pedir seus dados ou tirar uma dúvida: [contato@keikobot.com](mailto:contato@keikobot.com).

## Quem cuida dos seus dados

O Keiko é um projeto independente, feito no Brasil. O responsável pelos dados (o "controlador", na lei brasileira) é [@rukasudev](https://github.com/rukasudev). O canal para falar sobre dados é [contato@keikobot.com](mailto:contato@keikobot.com).

Quem administra um servidor escolhe quais funcionalidades ligar e o que o Keiko publica ali. O Discord tem a política dele, que vale para tudo o que você faz no Discord.

## Quais dados o Keiko guarda

"Quem cuida do Keiko" é quem desenvolve e opera o bot. "ID" é o número que o Discord dá a cada conta, servidor, canal ou cargo.

| Dado | Para quê | Onde fica | Por quanto tempo | Quem vê |
|---|---|---|---|---|
| **Servidor**: ID, nome, idioma, fuso horário, prefixo, cargos que podem configurar o Keiko, ID do dono, ID de quem adicionou o Keiko, datas de entrada e saída | Responder no idioma e no horário certos e dar suporte | Banco de dados do Keiko | Enquanto o Keiko estiver no servidor e por mais 400 dias depois que ele sai | Quem administra o servidor vê as configurações. Quem cuida do Keiko vê tudo |
| **Funcionalidades**: canais, cargos, textos, imagens, palavras e sites bloqueados, criadores seguidos, IDs das mensagens que o Keiko publicou e ID da última pessoa que salvou | Fazer cada funcionalidade agir como foi configurada | Banco de dados do Keiko. As palavras bloqueadas ficam também no AutoMod do Discord | Até alguém apagar a funcionalidade em `/configurar`. Se o Keiko sai, elas ficam pausadas e são apagadas depois de 400 dias | Quem administra o servidor e quem cuida do Keiko |
| **Aniversário**: seu ID, seu nome no servidor, dia e mês (nunca o ano) e a mensagem ou imagem escolhida para você | Dar os parabéns no dia | Banco de dados do Keiko | Até quem administra remover você da lista ou apagar a funcionalidade. Se você sair do servidor, seu aniversário continua na lista até alguém remover. Se o Keiko sair, some depois de 400 dias | O servidor, no dia. Quem administra e quem cuida do Keiko, sempre |
| **Níveis**: seu ID, XP, número de mensagens, tempo em call, dias e sequências de atividade e o texto que você escreveu no perfil | Calcular o nível, dar cargos e montar `/perfil` e `/ranking` | Banco de dados do Keiko | 365 dias depois da última atualização. Some antes se você sai do servidor, se o Keiko sai, ou se o XP é zerado ou a funcionalidade é apagada | Os membros do servidor. Em `/perfil` você esconde do perfil suas informações e sua posição |
| **Links bloqueados**: ID de quem enviou, canal, site, regra e os primeiros 100 caracteres do link | Mostrar a quem administra o que foi bloqueado | Banco de dados do Keiko | 90 dias, ou até a funcionalidade ser apagada | Quem administra o servidor e quem cuida do Keiko |
| **Uso recente**: telas abertas, botões usados, níveis alcançados, limpezas feitas, com o ID de quem fez. Quando um formulário recusa um valor, os primeiros 100 caracteres dele | Entender o que funciona e o que confunde | Banco de dados do Keiko | 90 dias | Quem administra vê parte disso nos históricos. Quem cuida do Keiko vê tudo |
| **Comandos e mudanças**: qual comando rodou ou qual configuração mudou, quando, em qual servidor, o ID de quem fez e o resultado | Mostrar o histórico de mudanças e corrigir problemas | Banco de dados do Keiko | 400 dias | Quem administra vê as mudanças do servidor. Quem cuida do Keiko vê tudo |
| **Contagens por servidor**: totais de uso e os IDs de quem já configurou o Keiko ali | Saber quais funcionalidades são úteis | Banco de dados do Keiko | Totais por mês: 400 dias depois da última atualização. Resumo do servidor: 365 dias depois que o Keiko sai | Quem cuida do Keiko |
| **Falhas e lentidões**: o que falhou, com os IDs do servidor e da pessoa, sem o texto da mensagem | Corrigir erros | Banco de dados do Keiko | 30 dias | Quem cuida do Keiko |
| **Registros técnicos (logs)**: o que o Keiko fez, com IDs de servidor, canal e pessoa, sem o texto das mensagens | Investigar problemas e abusos | Grafana Cloud e Cloudflare | 14 dias no Grafana Cloud e 90 dias na Cloudflare | Quem cuida do Keiko |
| **Avisos internos**: cartões com o comando usado, o ID de quem usou, o servidor e quem adicionou o Keiko | Acompanhar o bot no dia a dia | Canais privados no Discord | Sem prazo automático. Apagamos a pedido | Quem cuida do Keiko |
| **Relatos em `/reportar`**: o texto, o comando citado, seu ID, sua menção, sua foto de perfil e a imagem anexada | Ler o relato e responder para você | Canal privado no Discord e Notion | Sem prazo automático. Apagamos a pedido | Quem cuida do Keiko |
| **Imagens**: as que alguém envia ao configurar e as prévias de boas-vindas, que levam o nome e a foto de quem configura | Usar a imagem nas mensagens e mostrar a prévia | Canal privado no Discord | Sem prazo automático. Apagamos a pedido | Quem cuida do Keiko e quem vê a mensagem em que a imagem aparece |
| **Registro da sala de tela**: número da sala, servidor, canal, ID de quem abriu, horários, minutos compartilhados e o máximo de pessoas | Controlar os limites e mostrar suas salas | Banco de dados do Keiko | 90 dias depois da abertura | Quem abriu a sala e quem cuida do Keiko |
| **Sala de tela aberta**: nome, foto e ID de quem abriu, nome e ícone do servidor, assunto, IDs dos convidados, senha embaralhada (nunca o texto dela), nome e foto de quem entra, quem foi aprovado ou removido e os últimos 100 itens do chat | Fazer a sala funcionar | Cloudflare | O Keiko apaga tudo 1 hora depois que a sala termina | Quem está na sala. Quem só tem o link vê o nome de quem abriu, o servidor e o assunto |
| **Memória temporária**: cópias rápidas de configurações e contadores de limite com o seu ID | Responder rápido e evitar abuso | Memória rápida do Keiko | Os contadores com o seu ID duram até 24 horas | Quem cuida do Keiko |
| **Acesso ao api.keikobot.com** (link de convite, link de suporte): endereço IP, horário, página e navegador | Segurança e correção de falhas | Servidor do Keiko | 180 dias | Quem cuida do Keiko |
| **Cópias da versão anterior**: configurações, aniversários e registros que o Keiko já tinha antes da versão 1.0 | Voltar atrás se a atualização falhar | Banco de dados do Keiko | Até a limpeza da versão anterior. Apagamos a pedido | Quem cuida do Keiko |
| **Backup**: cópia diária do banco de dados, lacrada com criptografia | Recuperar o Keiko depois de um desastre | Cloudflare | 31 dias | Só quem tem a chave privada do Keiko |

O Keiko também guarda números e eventos sem o ID do servidor e sem o ID da pessoa, como quantos servidores já usaram o Keiko e quantas vezes cada funcionalidade foi ativada. Esses ficam sem prazo.

## O que o Keiko lê e não guarda

O Discord entrega ao Keiko as mensagens dos canais que ele pode ver. Ele usa o texto para:

- encontrar links em mensagens novas e editadas, quando o bloqueio de links está ligado;
- reconhecer comandos que começam com o prefixo do servidor;
- escolher o que apagar em `/moderação limpar`, quando alguém usa os filtros;
- traduzir uma mensagem, quando alguém pede em Traduzir Mensagem.

Depois disso, o texto é descartado. Para contar XP, o Keiko conta a mensagem e não lê o que está escrito.

O Keiko também sabe quem entra e sai do servidor (boas-vindas, cargos e XP), quem está em cada call (XP) e quem reage às mensagens de cargos.

## O que o Keiko não coleta

- O texto das conversas, fora o link bloqueado e o que você mesmo envia em `/reportar`.
- O ano do seu aniversário.
- Seu e-mail, seu telefone, sua senha do Discord ou a lista de servidores em que você está.
- Seu status ou o jogo que você está jogando.
- O áudio das calls, a imagem da tela ou o som das salas.
- Dados de pagamento. O Keiko não cobra nada hoje.
- Dados para anúncios. O bot, as salas e o site não têm rastreadores nem publicidade.

## Salas de compartilhamento de tela

A imagem e o som vão direto do navegador de quem compartilha para o navegador de quem assiste. O Keiko não recebe, não vê e não grava.

**Seu endereço IP.** Em uma conexão direta, quem compartilha e quem assiste podem descobrir o endereço IP um do outro. Quando a conexão direta não funciona, o vídeo passa por um servidor da Cloudflare. A Cloudflare vê o IP de todos para conectar vocês. Entre em salas de pessoas em quem você confia.

**Entrar com o Discord.** Se você escolhe esse botão, o Keiko recebe seu ID, seu nome e sua foto. Ele não recebe seu e-mail nem sua lista de servidores, e descarta a autorização logo depois. Se preferir, digite um nome, quando a sala permitir.

**No seu navegador.** A página guarda no seu aparelho o idioma, os sons e o volume, e o acesso à sala. Durante a entrada com o Discord ela usa um cookie que dura 10 minutos.

## O site

O keikobot.com usa um cookie, `userLang`, que guarda seu idioma por 1 ano. Não há cookies de anúncio nem de medição. A empresa que hospeda o site recebe seu endereço IP para entregar a página, como em qualquer site.

## Por que o Keiko pode usar esses dados

Pela lei brasileira (LGPD), o Keiko se apoia em:

- **prestar o serviço pedido**: configurar o servidor, publicar seu aniversário, traduzir a mensagem, abrir a sala, responder seu relato;
- **legítimo interesse**: manter o Keiko seguro, corrigir falhas, evitar abuso e entender o uso, com o mínimo de dados;
- **obrigação legal**, quando a lei mandar guardar ou entregar algo.

## Com quem os dados passam

O Keiko não vende dados e não os entrega a anunciantes. Ele usa estes serviços:

| Serviço | O que recebe |
|---|---|
| **Discord** | Tudo o que o Keiko publica, os canais privados de avisos, relatos e imagens, e a entrada com o Discord nas salas |
| **Cloudflare** | As salas de tela e os endereços IP de quem entra nelas, os logs e os backups lacrados |
| **Grafana Cloud** | Os logs, com IDs, e números de funcionamento, sem IDs |
| **Notion** | Os relatos de `/reportar` |
| **Google Tradutor** | O texto da mensagem que alguém pediu para traduzir, sem o ID de ninguém |
| **detectlanguage.com** | O mesmo texto, para descobrir o idioma, sem o ID de ninguém |
| **YouTube (Google), Twitch, Kick e StreamElements** | O nome ou o ID público do canal que o servidor segue. Nada sobre os membros |
| **reminders-api.com** | Um título fixo, o dia, o mês, o horário e o fuso do lembrete. Nada sobre a pessoa ou o servidor |
| **Hostinger** | Hospeda o servidor em que o Keiko roda |
| **MongoDB Atlas** | Hospeda o banco de dados |
| **Redis Cloud** | Hospeda a memória temporária |
| **AWS** | Só as chaves e configurações do próprio Keiko. Nenhum dado seu |
| **Vercel** | Hospeda o site keikobot.com |

Para avisar de vídeos e lives, o Keiko usa os Serviços de API do YouTube. A [política de privacidade do Google](https://policies.google.com/privacy) vale para eles. O Keiko não pede acesso à sua conta do YouTube.

Também podemos entregar dados quando uma lei ou uma ordem de autoridade obrigar.

## Dados fora do Brasil

Essas empresas atuam em vários países, então seus dados podem ser guardados ou tratados fora do Brasil. Usamos cada uma só para o que a tabela diz. Para saber mais sobre um serviço, escreva para [contato@keikobot.com](mailto:contato@keikobot.com).

## Quando o Keiko sai do servidor

- O XP de todos os membros é apagado na hora. Se o Keiko estava fora do ar quando saiu, some em até 365 dias.
- As funcionalidades são pausadas. As configurações e os aniversários ficam guardados por 400 dias, para tudo voltar como estava se alguém adicionar o Keiko de novo.
- Depois dos 400 dias, apagamos tudo isso em uma limpeza que roda toda noite. Pode levar alguns dias até chegar a vez de cada servidor.
- O resto some nos prazos da tabela.

Se você é dono ou administra o servidor e quer apagar tudo, escreva para [contato@keikobot.com](mailto:contato@keikobot.com) com o ID do servidor. Vale antes ou depois da saída.

## Seus direitos e como pedir

Você pode pedir para saber se temos dados seus, receber uma cópia, corrigir, apagar, levar para outro serviço, se opor a um uso e saber com quem compartilhamos.

**O que dá para fazer no Discord:**

- `/aniversário` muda seu aniversário. Para tirar da lista, peça a quem administra o servidor.
- `/perfil` muda ou apaga o texto sobre você e esconde do perfil suas informações e sua posição.
- Sair de um servidor apaga o seu XP nele.
- Quem administra apaga uma funcionalidade em `/configurar`, com as configurações dela. Junto vão os aniversários, o XP ou os links bloqueados, conforme a funcionalidade.

**Para o resto**, escreva para [contato@keikobot.com](mailto:contato@keikobot.com) com o seu ID do Discord e, se for sobre um servidor, o ID dele. Podemos pedir uma confirmação pela sua conta do Discord. Não pedimos documento e nunca pedimos senha. Respondemos em até 30 dias, ou antes quando a lei exige, sem custo.

Depois que apagamos, uma cópia ainda pode existir por até 31 dias nos backups e por até 90 dias nos logs. Ela some sozinha nesses prazos.

Se não gostar da resposta, você pode reclamar à Agência Nacional de Proteção de Dados (ANPD), em gov.br/anpd.

## Idade mínima

O Keiko é para quem pode ter conta no Discord: 13 anos ou mais, ou a idade mínima do seu país, se for maior. O Keiko não é feito para crianças e não pergunta a idade de ninguém.

Se você tem menos de 18 anos, leia esta política com quem cuida de você. O Keiko não monta perfil de ninguém para mostrar anúncios.

Se você é responsável por uma criança ou adolescente e quer ver ou apagar os dados dela, escreva para [contato@keikobot.com](mailto:contato@keikobot.com). Se soubermos que há dados de alguém abaixo da idade mínima, apagamos.

## Segurança

O acesso aos dados é restrito a quem cuida do Keiko. As conexões com o site, com a API e com as salas são criptografadas, os backups são lacrados com uma chave que o bot não tem, e a senha de uma sala é guardada embaralhada. Nenhum sistema é perfeito. Se um incidente puder causar risco ou dano relevante a você, avisamos você, a ANPD e o Discord nos prazos da lei.

## Mudanças nesta política

Quando algo importante mudar, avisamos no site e no servidor de suporte antes de valer. A data no topo mostra a última versão.

## Contato

[contato@keikobot.com](mailto:contato@keikobot.com). Para dúvidas de uso, `/suporte` leva ao servidor de suporte. Não mande dados pessoais em canais públicos.
