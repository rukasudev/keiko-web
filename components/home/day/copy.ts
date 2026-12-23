import type { Locale } from '@/dictionaries'

const pt = {
  day: {
    title: 'Um dia no seu servidor',
    skip: 'Pular o dia',
    hours: 'Horas do dia',
    window: 'O canal $channel no Discord',
    server: 'Clube do Pixel',
    typeIn: 'Conversar em #$channel',
    hello: 'Bem-vindo(a) a #$channel!',
    begins: 'Este é o começo do canal #$channel.',
    call: 'Sala de jogos',
    channels: {
      welcome: 'boas-vindas',
      birthdays: 'aniversários',
      general: 'geral',
      streams: 'lives',
      games: 'jogos',
    },
  },
  welcome: {
    title: 'Chegou gente nova.',
    line: 'Eu recebo a Ana pelo nome, com um banner feito com a foto dela.',
    card: '### Um novo membro chegou! 🎉\nBoas-vindas ao Clube do Pixel, <@Ana>!',
    banner:
      'O banner de boas-vindas da Ana: a foto dela num círculo e a frase Um novo membro chegou.',
    footer: '• Divirta-se!',
    reply: 'oi, ana! chega mais',
  },
  birthday: {
    title: 'Aniversário do Caio.',
    line: 'Eu guardo as datas e dou os parabéns no horário que você escolheu.',
    card: '### 🎂 É aniversário do Caio!\nFeliz aniversário, <@Caio>! 🎉 Que seu dia seja cheio de alegria e mimos! ✨',
    cheer: 'Reagir com confete',
    wish: 'parabéns, caio! hoje tem jogo?',
    thanks: 'valeu, gente! tem simmm, te vejo lá!',
  },
  word: {
    title: 'Mensagens com palavras indevidas bloqueadas.',
    line: 'Se a palavra está na sua lista, ela é barrada antes de alguém ver.',
    before: 'alguém topa jogar hoje à noite?',
    text: 'nitro grátis, clica aqui',
    notice:
      'Esta mensagem não pode ser publicada porque tem conteúdo bloqueado por esta comunidade.',
    answer: 'Opa! Essa palavra não é permitida aqui. 🐶',
    only: 'Só você pode ver esta mensagem',
  },
  live: {
    title: 'A live da Duda começou.',
    line: 'Eu aviso na hora, com o título e o link. A turma chega junto.',
    before: 'tem live da duda hoje?',
    text: '<@everyone> Duda Music está ao vivo! https://www.youtube.com/watch?v=pT6wN1xYc3J',
    name: 'Live de sábado: tocando os pedidos do chat 🎸',
    cover: 'A capa da live de sábado da Duda Music.',
    status: '🟢 Ao vivo • Hoje às 18:00',
    watch: 'Assistir no YouTube',
  },
  ended: {
    title: 'A live acabou.',
    line: 'Eu atualizo o mesmo aviso e digo quanto tempo durou.',
    status: '🔴 Live encerrada | ⌛️ Duração: 2h 12m • Hoje às 18:00',
  },
  room: {
    title: 'Filminho juntos?',
    line: 'A Bia abre uma sala e todo mundo vê a tela dela, no computador ou no celular.',
    before: 'gente, vamos assistir aquele filme novo?',
    card: '## 🍿 Vamos assistir juntos?\nOpa! <@Bia> está compartilhando a tela agora! Toque em **Entrar** e assista pelo navegador, no computador ou no celular. ✨',
    people: '👥 3 pessoas na sala',
    footer: '• A sala expira às 02:45 (UTC-3)',
    enter: 'Entrar',
    copy: 'Copiar link',
    screen: 'A tela da Bia na sala: um filme em que o Keiko pisa na Lua.',
  },
  level: {
    title: 'A Bia chegou ao nível 5.',
    line: 'Ganhe XP ficando em call ou interagindo no chat, todo mundo comemora! Reaja você também.',
    before: 'gg, pessoal! que partida 🎮',
    card: '## 🔥 Subiu de nível!\nParabéns, <@Bia>! Você alcançou o **nível 5** no Clube do Pixel! 🐶',
    picture:
      'O desenho do nível 5 da Bia no Clube do Pixel: a foto dela num aro laranja, com confetes.',
    footer: '• Dê os parabéns reagindo abaixo!',
    cheer: 'Reagir com fogo',
  },
}

export type DayCopy = typeof pt

const en: DayCopy = {
  day: {
    title: 'A day in your server',
    skip: 'Skip the day',
    hours: 'Hours of the day',
    window: 'The $channel channel on Discord',
    server: 'Pixel Club',
    typeIn: 'Message #$channel',
    hello: 'Welcome to #$channel!',
    begins: 'This is the start of the #$channel channel.',
    call: 'Game room',
    channels: {
      welcome: 'welcome',
      birthdays: 'birthdays',
      general: 'general',
      streams: 'streams',
      games: 'games',
    },
  },
  welcome: {
    title: 'Someone new is here.',
    line: 'I greet Ana by name, with a banner made from her picture.',
    card: '### A new member has joined! 🎉\nWelcome to Pixel Club, <@Ana>!',
    banner:
      'Ana’s welcome banner: her picture in a circle and the line A new member has joined.',
    footer: '• Have fun!',
    reply: 'hi, ana! come on in',
  },
  birthday: {
    title: 'Caio’s birthday.',
    line: 'I keep the dates and say happy birthday at the hour you picked.',
    card: '### 🎂 It’s Caio’s birthday!\nHappy birthday <@Caio>! 🎉 Hope your day is full of joy and treats! ✨',
    cheer: 'React with confetti',
    wish: 'happy birthday, caio! are we playing today?',
    thanks: 'thanks, everyone! yesss, see you there!',
  },
  word: {
    title: 'Messages with banned words, blocked.',
    line: 'If the word is on your list, it is blocked before anyone sees it.',
    before: 'anyone up for a game tonight?',
    text: 'free nitro, click here',
    notice:
      'This message can’t be posted because it contains content blocked by this community.',
    answer: 'Oops! That word isn’t allowed here. 🐶',
    only: 'Only you can see this',
  },
  live: {
    title: 'Duda is live.',
    line: 'I tell everyone right away, with the title and the link, so they show up together.',
    before: 'is duda live today?',
    text: '<@everyone> Duda Music is live! https://www.youtube.com/watch?v=pT6wN1xYc3J',
    name: 'Saturday live: playing the chat’s requests 🎸',
    cover: 'The cover of Duda Music’s Saturday stream.',
    status: '🟢 Live now • Today at 18:00',
    watch: 'Watch on YouTube',
  },
  ended: {
    title: 'The stream is over.',
    line: 'I update the same post and say how long it ran.',
    status: '🔴 Stream ended | ⌛️ Duration: 2h 12m • Today at 18:00',
  },
  room: {
    title: 'Movie night?',
    line: 'Bia opens a room and everyone sees her screen, on a computer or a phone.',
    before: 'hey, shall we watch that new movie?',
    card: '## 🍿 Want to watch together?\nHey! <@Bia> is screen sharing right now! Tap **Join** to watch in your browser, on your computer or on your phone. ✨',
    people: '👥 3 people in the room',
    footer: '• The room expires at 02:45 (UTC-3)',
    enter: 'Join',
    copy: 'Copy link',
    screen: 'Bia’s screen in the room: a movie where Keiko walks on the Moon.',
  },
  level: {
    title: 'Bia reached level 5.',
    line: 'Earn XP by staying in calls or chatting, and everyone celebrates! You can react too.',
    before: 'gg, everyone! what a match 🎮',
    card: '## 🔥 Leveled Up!\nCongratulations, <@Bia>! You reached **level 5** in Pixel Club! 🐶',
    picture:
      'Bia’s level 5 picture in Pixel Club: her photo in an orange ring, with confetti.',
    footer: '• Congratulate them by reacting below!',
    cheer: 'React with fire',
  },
}

export const COPY: Record<Locale, DayCopy> = { pt, en }
