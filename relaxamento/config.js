window.QUIZ = {
  id: 'relaxamento',
  titulo: 'Teste de relaxamento',
  selo: 'Teste rápido e gratuito',
  h1: 'Você quer pausar e <em>cuidar de si</em>? Quer relaxamento mental e corporal, com experiência imersiva?',
  sub: 'São 14 perguntas rápidas. No final você vê o quanto está precisando de uma pausa, uma combinação sugerida e um guia gratuito.',
  botao: 'Fazer o teste gratuito',
  tempo: 'Leva cerca de 2 minutos. Sem cadastro e sem custo.',
  rotuloGrau: 'Sua necessidade de pausa',
  analise: ['Lendo como está a sua rotina', 'Juntando as suas preferências', 'Montando a sua pausa'],
  avisoExtra: 'Se o cansaço, a falta de sono, a ansiedade ou a tristeza forem intensos ou persistentes, procure um médico ou psicólogo. Se estiver pensando em se machucar, ligue 188 (CVV).',
  presente: { titulo: 'Guia: 5 pausas simples para o dia a dia', texto: 'Pequenos cuidados para desacelerar em casa e o que avisar à equipe antes de uma sessão com calor.' },
  combo: { titulo: 'Combinação sugerida para você', itens: ['Massagem relaxante', 'Escalda-pés', 'Massagem facial', 'Massagem capilar'], extra: 'Experiência: pedras quentes, velas quentes e chá quente no final. A equipe confirma o que entra na sua sessão.' },
  graus: {
    leve: {
      nome: 'Pausa de manutenção',
      texto: 'Pelas respostas, você está conseguindo se recuperar na maior parte do tempo. Uma pausa de vez em quando ajuda a manter esse equilíbrio e é um bom momento só seu.',
      passos: ['Reserve um momento curto do dia sem tela.', 'Mantenha um horário parecido para dormir.', 'Se quiser, agende uma pausa como presente para você.']
    },
    moderado: {
      nome: 'Pausa recomendada',
      texto: 'As respostas mostram que a rotina já está pesando: tensão no corpo, cabeça cheia ou pouco tempo para você. Vale colocar uma pausa de verdade na agenda.',
      passos: ['Faça pausas curtas para respirar devagar ao longo do dia.', 'Diminua telas na última hora antes de dormir.', 'Marque um horário só seu nas próximas semanas.']
    },
    alto: {
      nome: 'Pausa prioritária',
      texto: 'As respostas indicam muita sobrecarga e pouco descanso. Priorize parar um pouco. A massagem é um momento de cuidado e relaxamento e não substitui acompanhamento de saúde quando ele é necessário.',
      passos: ['Converse com um profissional de saúde se o cansaço ou a insônia persistirem.', 'Peça ajuda para dividir tarefas nesta semana.', 'Agende o seu momento de pausa o quanto antes.']
    }
  },
  blocos: [
    {
      titulo: 'Bloco 1 de 3 · Como você está',
      qs: [
        { id: 'q1', sc: 1, t: 'Com que frequência você chega ao fim do dia sem energia?', o: [['Quase nunca', 0], ['Algumas vezes', 1], ['Quase todo dia', 2, 'Termina o dia sem energia quase sempre'], ['Todos os dias', 3, 'Termina o dia sem energia todos os dias']] },
        { id: 'q2', sc: 1, t: 'Como está a sua cabeça ultimamente?', o: [['Tranquila', 0], ['Um pouco agitada', 1], ['Difícil de desligar', 2, 'Tem dificuldade de desligar a cabeça'], ['Sobrecarregada', 3, 'Sente a cabeça sobrecarregada']] },
        { id: 'q3', sc: 1, t: 'Onde o corpo mais avisa que está tenso?', o: [['Quase não sinto', 0], ['Um pouco nos ombros ou no pescoço', 1], ['Ombros, pescoço e costas', 2, 'Sente tensão em ombros, pescoço e costas'], ['No corpo todo', 3, 'Sente tensão no corpo todo']] },
        { id: 'q4', sc: 1, t: 'Como tem sido o seu sono?', o: [['Durmo bem', 0], ['Acordo uma vez ou outra', 1], ['Acordo cansado com frequência', 2, 'Acorda cansado com frequência'], ['Quase não descanso', 3, 'Quase não descansa dormindo']] },
        { id: 'q5', sc: 1, t: 'Quanto tempo você tirou só para você nos últimos 7 dias?', o: [['Várias horas', 0], ['Algum tempo', 1], ['Quase nada', 2, 'Quase não teve tempo para si'], ['Nenhum', 3, 'Não teve nenhum tempo para si']] },
        { id: 'q6', sc: 1, t: 'Você se sente irritado ou sem paciência?', o: [['Raramente', 0], ['Às vezes', 1], ['Com frequência', 2, 'Anda sem paciência com frequência'], ['Quase o tempo todo', 3, 'Anda sem paciência quase o tempo todo']] }
      ],
      depois: { tipo: 'respiro', titulo: 'Respire fundo uma vez antes de continuar.', texto: 'Agora vamos falar do que você gosta. Essas respostas não mudam o resultado, só montam a sua experiência.' }
    },
    {
      titulo: 'Bloco 2 de 3 · A sua experiência',
      qs: [
        { id: 'q7', pref: 'foco', t: 'Onde você mais quer sentir o cuidado?', o: [['Corpo todo', 0], ['Rosto', 0], ['Cabeça e couro cabeludo', 0], ['Pés', 0]] },
        { id: 'q8', pref: 'experiência', t: 'Qual experiência mais combina com você?', o: [['Pedras quentes', 0], ['Velas quentes', 0], ['Chá quente no final', 0], ['Quero as três', 0]] },
        { id: 'q9', pref: 'ambiente', t: 'O que mais te ajuda a desligar?', o: [['Silêncio', 0], ['Música suave', 0], ['Luz baixa', 0], ['Tanto faz', 0]] },
        { id: 'q10', pref: 'companhia', t: 'Esse momento seria para quem?', o: [['Só para mim', 0], ['Para mim e meu par', 0], ['Com alguém da família', 0], ['Quero dar de presente', 0]] }
      ],
      depois: { tipo: 'sim', titulo: 'Anotado. Faltam só 4 perguntas.', texto: 'Falta entender o seu ritmo no dia a dia.' }
    },
    {
      titulo: 'Bloco 3 de 3 · O seu dia a dia',
      qs: [
        { id: 'q11', sc: 1, t: 'Como é o seu ritmo na maior parte da semana?', o: [['Calmo', 0], ['Corrido em alguns dias', 1], ['Corrido quase todo dia', 2, 'Vive um ritmo corrido quase todo dia'], ['Sem pausa nenhuma', 3, 'Vive sem pausa nenhuma']] },
        { id: 'q12', sc: 1, t: 'Quantas horas por dia você passa no celular ou no computador?', o: [['Menos de 2 horas', 0], ['De 2 a 4 horas', 1], ['De 4 a 8 horas', 2, 'Passa de 4 a 8 horas em telas'], ['Mais de 8 horas', 3, 'Passa mais de 8 horas em telas']] },
        { id: 'q13', sc: 1, t: 'Dor de cabeça ou peso na testa aparecem?', o: [['Quase nunca', 0], ['De vez em quando', 1], ['Toda semana', 2, 'Sente peso ou dor de cabeça toda semana'], ['Quase todo dia', 3, 'Sente peso ou dor de cabeça quase todo dia']] },
        { id: 'q14', sc: 1, t: 'Quanto você sente que precisa parar um pouco?', o: [['Estou bem', 0], ['Um pouco', 1], ['Bastante', 2, 'Sente que precisa parar um pouco'], ['Preciso muito', 3, 'Sente que precisa muito de uma pausa']] }
      ],
      depois: { tipo: 'sim', titulo: 'Pronto. Sua pausa está quase montada.', texto: 'Com o que você contou, já dá para sugerir a sua combinação.', botao: 'Continuar' }
    }
  ]
};
