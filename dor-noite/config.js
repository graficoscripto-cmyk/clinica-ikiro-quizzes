window.QUIZ = {
  id: 'dor-noite',
  titulo: 'Teste da dor que atrapalha o sono',
  selo: 'Teste rápido e gratuito',
  h1: 'A dor piora à noite e o remédio já não resolve? Veja o <em>grau de impacto</em> no seu sono.',
  sub: 'São 14 perguntas rápidas. No final você vê o seu resultado e ganha um guia gratuito para as próximas noites.',
  botao: 'Fazer o teste gratuito',
  tempo: 'Leva cerca de 2 minutos. Sem cadastro e sem custo.',
  rotuloGrau: 'Grau de impacto da dor no sono',
  analise: ['Lendo como andam as suas noites', 'Cruzando com o que você já tentou', 'Separando os primeiros cuidados'],
  experiencia: 'Você contou que já passou por um cuidado que não olhou o seu caso de perto. Isso é mais comum do que parece e não é culpa sua. Remédio e relaxante podem aliviar a noite, mas não respondem de onde a dor vem. Por isso o primeiro passo na IKIRO é uma avaliação individual: conversa, exame físico e só depois a escolha da técnica, na intensidade que o seu corpo aceita.',
  presente: { titulo: 'Guia: noites melhores com dor nas costas e no pescoço', texto: 'Posições para deitar, ajustes simples no travesseiro e a rotina da última hora antes de dormir. E os sinais que pedem atendimento médico.' },
  graus: {
    leve: {
      nome: 'Impacto leve',
      texto: 'As respostas mostram um impacto leve da dor no seu sono. Em geral a dor ainda não manda na sua noite, mas aparece em algumas posições ou em dias de mais esforço. É um bom momento para entender a causa antes que ela vire rotina.',
      passos: ['Teste um travesseiro que mantenha o pescoço alinhado com o corpo.', 'Evite telas e esforço forte na última hora antes de deitar.', 'Se a dor aparecer mais de duas noites por semana, agende uma avaliação.']
    },
    moderado: {
      nome: 'Impacto moderado',
      texto: 'As respostas indicam um impacto moderado no sono. Você já demora a achar posição, acorda cansado e o dia seguinte paga a conta. Dormir mal deixa o corpo mais sensível à dor, e isso forma um ciclo que fica difícil de quebrar sozinho.',
      passos: ['Deite de lado com um travesseiro entre os joelhos para aliviar a lombar.', 'Calor local por 15 a 20 minutos antes de deitar pode ajudar a soltar a região.', 'Agende uma avaliação individual nos próximos dias.']
    },
    alto: {
      nome: 'Impacto alto',
      texto: 'As respostas indicam um impacto alto da dor no seu sono, com noites quebradas e dependência de remédio. Isso não quer dizer que seja algo grave, mas é um quadro que merece atenção e uma avaliação cuidadosa, em vez de seguir só com o relaxante.',
      passos: ['Converse com o seu médico sobre o uso frequente de remédio para dor.', 'Procure atendimento se a dor vier com febre, perda de peso sem motivo ou perda de força.', 'Agende uma avaliação individual o quanto antes.']
    }
  },
  blocos: [
    {
      titulo: 'Bloco 1 de 3 · A dor e as noites',
      qs: [
        { id: 'q1', sc: 1, t: 'Em que momento a dor mais incomoda?', o: [['Só durante o dia', 0], ['Quando eu me deito', 2, 'A dor aparece ao deitar'], ['Ao acordar', 2, 'A dor é pior ao acordar'], ['De madrugada, me acorda', 3, 'A dor acorda de madrugada']] },
        { id: 'q2', sc: 1, t: 'Quantas noites por semana a dor atrapalha o seu sono?', o: [['Nenhuma ou uma', 0], ['De 2 a 3 noites', 1], ['De 4 a 5 noites', 2, 'A dor atrapalha de 4 a 5 noites por semana'], ['Quase todas', 3, 'A dor atrapalha quase todas as noites']] },
        { id: 'q3', t: 'Onde a dor é mais forte?', dica: 'Não muda a pontuação, ajuda a entender o seu caso.', o: [['Lombar', 0], ['Pescoço e ombros', 0], ['Costas inteiras', 0], ['Muda de lugar', 0]] },
        { id: 'q4', sc: 1, t: 'Você consegue achar uma posição confortável para dormir?', o: [['Sim', 0], ['Demoro e viro muito', 1], ['Só com vários travesseiros', 2, 'Só dorme com vários travesseiros'], ['Nenhuma posição ajuda', 3, 'Nenhuma posição ajuda']] },
        { id: 'q5', sc: 1, t: 'Como você acorda?', o: [['Descansado', 0], ['Cansado', 1], ['Travado e dolorido', 2, 'Acorda travado e dolorido'], ['Pior do que quando deitei', 3, 'Acorda pior do que deitou']] }
      ],
      depois: { tipo: 'respiro', titulo: 'Noite ruim deixa a dor maior no dia seguinte.', texto: 'Quando o sono falha, o corpo fica mais sensível à dor. Cuidar da causa e da noite juntos é o caminho mais sensato.' }
    },
    {
      titulo: 'Bloco 2 de 3 · O que você já tentou',
      qs: [
        { id: 'q6', sc: 1, t: 'Com que frequência você toma remédio ou relaxante muscular para a dor?', o: [['Nunca', 0], ['De vez em quando', 1], ['Toda semana', 2, 'Usa remédio para a dor toda semana'], ['Quase toda noite', 3, 'Usa remédio para a dor quase toda noite']] },
        { id: 'q7', tentou: 1, resumo: 'remédio e relaxante que aliviam por pouco tempo', t: 'O relaxante resolve a dor?', o: [['Alivia só por pouco tempo', 0, 's'], ['Dá sono e a dor volta', 0, 's'], ['Resolve', 0], ['Não tomo', 0]] },
        { id: 'q8', tentou: 1, resumo: 'fisioterapia em que saí sem atenção ao meu caso', t: 'Já fez fisioterapia e saiu sem atenção?', o: [['Sim, foi tudo corrido e sem olharem o meu caso', 0, 's'], ['Fiz e ajudou só um pouco', 0], ['Fiz e ajudou bastante', 0], ['Nunca fiz', 0]] },
        { id: 'q9', tentou: 1, resumo: 'tratamento forte demais ou fraco demais', t: 'Já sentiu que o tratamento foi forte demais ou fraco demais?', o: [['Forte demais, saí pior do que entrei', 0, 's'], ['Fraco demais, quase nada mudou', 0, 's'], ['Na medida certa', 0], ['Nunca fiz tratamento', 0]] },
        { id: 'q10', tentou: 1, resumo: 'sessão curta com aparelho e exercício sem resultado', t: 'Já fez sessão curta com aparelho de choque e exercícios que não resolveram?', o: [['Sim, e a dor continuou', 0, 's'], ['Fiz uma parte do tratamento', 0], ['Não', 0]] }
      ],
      depois: { tipo: 'sim', titulo: 'Se o remédio só empurra a dor, falta olhar a causa.', texto: 'Aliviar a noite é importante. Mas sem uma avaliação individual, o tratamento tende a ser fraco demais ou forte demais para o seu corpo.' }
    },
    {
      titulo: 'Bloco 3 de 3 · O dia seguinte',
      qs: [
        { id: 'q11', sc: 1, t: 'Como fica a sua energia no dia seguinte a uma noite ruim?', o: [['Normal', 0], ['Fico cansado', 1], ['Fico irritado e sem foco', 2, 'Fica irritado e sem foco no dia seguinte'], ['Não tenho condição de trabalhar bem', 3, 'Não rende no trabalho depois de noite ruim']] },
        { id: 'q12', sc: 1, t: 'Como é a dor durante o dia?', o: [['Quase não sinto', 0], ['Leve, no fim do dia', 1], ['Moderada e constante', 2, 'Dor moderada e constante durante o dia'], ['Forte o dia todo', 3, 'Dor forte o dia todo']] },
        { id: 'q13', sc: 1, t: 'Há quanto tempo isso acontece?', o: [['Menos de 1 mês', 1], ['De 1 a 3 meses', 2, 'Isso dura de 1 a 3 meses'], ['De 3 a 12 meses', 3, 'Isso dura de 3 a 12 meses'], ['Mais de 1 ano', 3, 'Isso dura mais de 1 ano']] },
        { id: 'q14', sc: 1, t: 'A dor já fez você deixar de fazer algo de que gosta?', o: [['Não', 0], ['Um pouco', 1], ['Sim, deixei de fazer algumas coisas', 2, 'Deixou de fazer coisas de que gosta'], ['Sim, afeta quase tudo', 3, 'A dor afeta quase tudo']] }
      ],
      depois: { tipo: 'sim', titulo: 'Quase lá. Falta pouco para o seu resultado.', texto: 'Com o que você contou, já dá para montar um retrato do seu caso e separar os primeiros cuidados.', botao: 'Continuar' }
    }
  ]
};
