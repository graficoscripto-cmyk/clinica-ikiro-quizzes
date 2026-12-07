window.QUIZ = {
  id: 'reducao-medidas',
  titulo: 'Teste de redução de medidas',
  selo: 'Teste rápido e gratuito',
  h1: 'Já tentou reduzir medidas e não sentiu diferença? Veja o seu <em>nível de incômodo</em> e o primeiro passo.',
  sub: 'São 14 perguntas rápidas. No final você vê o seu resultado e ganha um guia gratuito de cuidados para o dia a dia.',
  botao: 'Fazer o teste gratuito',
  tempo: 'Leva cerca de 2 minutos. Sem cadastro e sem custo.',
  rotuloGrau: 'Nível de incômodo na região',
  analise: ['Lendo o que mais te incomoda', 'Cruzando com o que você já tentou', 'Separando os primeiros cuidados'],
  experiencia: 'Você contou que já passou por um atendimento que não entregou o que parecia prometer. Isso é mais comum do que parece e não é culpa sua. Quando a sessão fica presa a aparelhos ou segue o mesmo roteiro para todo mundo, a massagem manual perde espaço, e é nela que o terapeuta sente o seu corpo e trabalha a região por inteiro: frente, laterais e costas. Por isso o primeiro passo na IKIRO é uma avaliação individual: conversa, exame físico e só depois a escolha da técnica, na intensidade que o seu corpo aceita. Sem promessa de resultado ou de prazo: cada corpo responde de um jeito.',
  avisoExtra: 'Inchaço repentino, só em um lado, ou junto com dor, falta de ar ou febre pede avaliação médica na hora.',
  presente: { titulo: 'Guia: 5 cuidados para o dia a dia com inchaço e medidas', texto: 'Hábitos simples para o dia a dia, o que perguntar antes de fechar um protocolo e os sinais que pedem avaliação médica.' },
  combo: { titulo: 'Combinação sugerida para medidas', itens: ['Lipo HD manual', 'Drenagem linfática', 'Massagem modeladora', 'Ultrassom'], extra: 'A equipe define o que entra na sua sessão depois da avaliação.' },
  graus: {
    leve: {
      nome: 'Incômodo leve',
      texto: 'As respostas mostram um incômodo leve com a região. Em geral ele aparece em alguns dias ou em certas roupas e não pesa tanto na rotina. Mesmo assim vale conhecer o seu caso, para escolher uma técnica que faça sentido para você e não só seguir o que está na moda.',
      passos: ['Mantenha o corpo em movimento ao longo do dia, com pausas curtas se ficar muito tempo sentado.', 'Beba água ao longo do dia, sem esperar sentir sede.', 'Se o incômodo aumentar, agende uma avaliação individual.']
    },
    moderado: {
      nome: 'Incômodo moderado',
      texto: 'As respostas indicam um incômodo moderado. A região já pesa na autoestima ou no conforto e você sente que o que fez até agora ficou aquém. Nesse ponto, o mais útil é uma avaliação que olhe o corpo inteiro e defina a técnica e a intensidade, em vez de repetir o mesmo protocolo.',
      passos: ['Observe em que horas o inchaço ou o desconforto aumentam e anote por alguns dias.', 'Evite ficar muito tempo parado na mesma posição.', 'Agende uma avaliação individual nos próximos dias.']
    },
    alto: {
      nome: 'Incômodo alto',
      texto: 'As respostas indicam um incômodo alto, com impacto forte no conforto e na confiança com o seu corpo. Isso merece atenção e uma avaliação cuidadosa, sem pressa e sem promessas milagrosas. O primeiro passo é entender o seu caso por inteiro.',
      passos: ['Se o inchaço for repentino, em apenas um lado ou vier com dor, falta de ar ou febre, procure um pronto atendimento.', 'Desconfie de protocolos que prometem resultado rápido sem antes avaliar você.', 'Agende uma avaliação individual o quanto antes.']
    }
  },
  blocos: [
    {
      titulo: 'Bloco 1 de 3 · O que te incomoda',
      qs: [
        { id: 'q1', t: 'Qual região mais te incomoda hoje?', dica: 'Não muda a pontuação, ajuda a entender o seu caso.', o: [['Barriga e abdômen', 0], ['Cintura e laterais', 0], ['Coxas e culotes', 0], ['Braços ou costas', 0]] },
        { id: 'q2', sc: 1, t: 'Quanto isso incomoda você no dia a dia?', o: [['Quase nada', 0], ['Um pouco', 1], ['Bastante', 2, 'A região incomoda bastante no dia a dia'], ['Muito, evito certas roupas e situações', 3, 'Evita roupas e situações por causa da região']] },
        { id: 'q3', sc: 1, t: 'Você sente inchaço ao longo do dia?', o: [['Raramente', 0], ['No fim do dia', 1], ['A maior parte do dia', 2, 'Sente inchaço a maior parte do dia'], ['O dia todo, todos os dias', 3, 'Sente inchaço o dia todo']] },
        { id: 'q4', sc: 1, t: 'Com que frequência a barriga fica estufada, com gases ou desconforto?', o: [['Quase nunca', 0], ['Algumas vezes por semana', 1], ['Quase todo dia', 2, 'Sente a barriga estufada quase todo dia'], ['Todo dia, e incomoda', 3, 'Sente desconforto abdominal todo dia']] },
        { id: 'q5', sc: 1, t: 'Há quanto tempo você sente isso?', o: [['Menos de 3 meses', 1], ['De 3 a 12 meses', 2, 'Sente isso há de 3 a 12 meses'], ['Mais de 1 ano', 3, 'Sente isso há mais de 1 ano'], ['Desde sempre', 3, 'Sente isso há muito tempo']] }
      ],
      depois: { tipo: 'respiro', titulo: 'Muita gente passa por isso e se cobra sozinha.', texto: 'Medida, inchaço e retenção têm causas diferentes de pessoa para pessoa. Entender a sua é o melhor primeiro passo.' }
    },
    {
      titulo: 'Bloco 2 de 3 · O que você já tentou',
      qs: [
        { id: 'q6', t: 'O que você já fez para melhorar essa região?', o: [['Dieta ou reeducação alimentar', 0], ['Academia ou treino', 0], ['Clínica de estética', 0], ['Ainda nada', 0]] },
        { id: 'q7', tentou: 1, resumo: 'sessões de estética com muito tempo em aparelhos', t: 'Já foi a uma clínica de estética e saiu insatisfeito porque ficaram uns 50 minutos só em aparelhos?', o: [['Sim, aconteceu comigo', 0, 's'], ['Mais ou menos', 0], ['Não', 0]] },
        { id: 'q8', tentou: 1, resumo: 'protocolo cheio de promessas e aparelhos milagrosos, com massagem manual fraca', t: 'Já te venderam um protocolo cheio de promessas e aparelhos milagrosos, mas a massagem manual deixou a desejar?', o: [['Sim, aconteceu comigo', 0, 's'], ['Mais ou menos', 0], ['Não', 0]] },
        { id: 'q9', tentou: 1, resumo: 'massagem que trabalhou só a frente do abdômen, sem o contorno completo', t: 'Já fez massagem em clínica de estética em que a pessoa parecia sem empolgação com o seu resultado e mexeu só na frente do abdômen, sem trabalhar as laterais e as costas?', o: [['Sim, aconteceu comigo', 0, 's'], ['Mais ou menos', 0], ['Não', 0]] },
        { id: 'q10', tentou: 1, resumo: 'drenagem no abdômen sem efeito', t: 'Já fez drenagem no abdômen e não sentiu efeito nenhum, tudo ficou igual?', o: [['Sim, aconteceu comigo', 0, 's'], ['Senti um pouco, mas passou', 0], ['Não', 0]] }
      ],
      depois: { tipo: 'sim', titulo: 'Se nada mudou, o problema raramente é você.', texto: 'Atendimento sem avaliação individual e sem massagem manual completa costuma deixar a desejar. Falta ajustar ao seu corpo.' }
    },
    {
      titulo: 'Bloco 3 de 3 · O seu dia a dia',
      qs: [
        { id: 'q11', sc: 1, t: 'Quantas horas por dia você passa sentado ou parado em pé?', o: [['Menos de 2 horas', 0], ['De 2 a 4 horas', 1], ['De 4 a 8 horas', 2, 'Passa de 4 a 8 horas parado'], ['Mais de 8 horas', 3, 'Passa mais de 8 horas parado']] },
        { id: 'q12', sc: 1, t: 'Como ficam as suas pernas no fim do dia?', o: [['Leves', 0], ['Um pouco cansadas', 1], ['Pesadas e inchadas', 2, 'Pernas pesadas e inchadas no fim do dia'], ['Muito pesadas, marcam a meia', 3, 'Pernas muito pesadas, marcam a meia']] },
        { id: 'q13', sc: 1, t: 'Como você se sente com as suas roupas hoje?', o: [['Confortável', 0], ['Às vezes aperta', 1], ['Aperta com frequência', 2, 'Sente as roupas apertarem com frequência'], ['Evito várias roupas', 3, 'Evita várias roupas']] },
        { id: 'q14', sc: 1, t: 'Quanto isso pesa na sua autoestima?', o: [['Quase nada', 0], ['Um pouco', 1], ['Bastante', 2, 'Pesa bastante na autoestima'], ['Muito', 3, 'Pesa muito na autoestima']] }
      ],
      depois: { tipo: 'sim', titulo: 'Quase lá. Falta pouco para o seu resultado.', texto: 'Com o que você contou, já dá para montar um retrato do seu caso e separar os primeiros cuidados.', botao: 'Continuar' }
    }
  ]
};
