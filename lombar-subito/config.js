window.QUIZ = {
  id: 'lombar-subito',
  titulo: 'Teste da dor lombar repentina',
  selo: 'Teste rápido e gratuito',
  h1: 'A lombar travou do nada? Descubra o <em>grau de sobrecarga</em> e o primeiro passo.',
  sub: 'São 14 perguntas rápidas. No final você vê o seu resultado e ganha um guia gratuito de primeiros cuidados.',
  botao: 'Fazer o teste gratuito',
  tempo: 'Leva cerca de 2 minutos. Sem cadastro e sem custo.',
  rotuloGrau: 'Grau de sobrecarga da lombar',
  analise: ['Lendo como a dor apareceu', 'Cruzando com o que você já tentou', 'Separando os primeiros cuidados'],
  experiencia: 'Você contou que já passou por um cuidado que não olhou o seu caso de perto. Isso é mais comum do que parece e não é culpa sua. Quando o tratamento segue o mesmo roteiro para todo mundo, o que muda de pessoa para pessoa fica de fora, e a dor volta. Por isso o primeiro passo na IKIRO é uma avaliação individual: conversa, exame físico e só depois a escolha da técnica, na intensidade que o seu corpo aceita.',
  presente: { titulo: 'Guia: os 3 primeiros dias com a lombar travada', texto: 'Um passo a passo curto do que fazer e do que evitar, e os sinais que pedem atendimento médico na hora.' },
  combo: { titulo: 'Técnicas que podem entrar no seu cuidado', itens: ['Liberação miofascial', 'Ventosaterapia', 'Acupuntura', 'Quiropraxia japonesa (Seitai)'], extra: 'A equipe define o que entra na sua sessão depois da avaliação.' },
  graus: {
    leve: {
      nome: 'Sobrecarga leve',
      texto: 'As respostas mostram sinais de uma sobrecarga leve na região lombar. É o tipo de quadro que costuma aparecer depois de um esforço, de uma noite mal dormida ou de muito tempo na mesma posição, e que em geral não limita a rotina por completo. Mesmo assim vale entender a causa, para ela não voltar.',
      passos: ['Mantenha-se em movimento leve, com caminhadas curtas ao longo do dia.', 'Evite ficar muito tempo parado na mesma posição.', 'Se a dor durar mais de uma semana ou voltar, agende uma avaliação.']
    },
    moderado: {
      nome: 'Sobrecarga moderada',
      texto: 'As respostas indicam uma sobrecarga moderada na lombar. A dor já pesa no trabalho ou no sono e tende a voltar quando o corpo faz o mesmo esforço. Nesse ponto, esperar passar sozinho costuma só adiar a resposta. O mais útil é uma avaliação que descubra o que está sobrecarregando a região.',
      passos: ['Alterne períodos curtos de repouso com movimento leve, sem ficar deitado o dia todo.', 'Calor local por 15 a 20 minutos pode aliviar a rigidez, se for confortável para você.', 'Agende uma avaliação individual nos próximos dias.']
    },
    alto: {
      nome: 'Sobrecarga alta',
      texto: 'As respostas indicam uma sobrecarga alta na região lombar, com dor intensa e impacto na rotina. Isso não quer dizer que seja algo grave, mas é um quadro que pede atenção rápida e uma avaliação cuidadosa, sem pressa de forçar o corpo nem de ficar aguentando.',
      passos: ['Evite pegar peso e movimentos bruscos até ser avaliado.', 'Procure um pronto atendimento se houver dormência na região íntima, perda de força nas pernas ou febre.', 'Agende uma avaliação individual o quanto antes.']
    }
  },
  blocos: [
    {
      titulo: 'Bloco 1 de 3 · Como a dor apareceu',
      qs: [
        { id: 'q1', sc: 1, t: 'Quando a dor começou?', o: [['Hoje ou ontem', 3, 'A dor começou hoje ou ontem'], ['Nos últimos dias', 2, 'A dor começou nos últimos dias'], ['Há algumas semanas', 1], ['Vai e volta há muito tempo', 1]] },
        { id: 'q2', sc: 1, t: 'O que estava acontecendo quando a lombar travou?', o: [['Me abaixei ou peguei peso', 2, 'Travou ao pegar peso ou se abaixar'], ['Levantei da cama ou da cadeira', 2, 'Travou ao levantar'], ['Nada de especial, apareceu do nada', 3, 'A dor apareceu do nada'], ['Foi depois de treino ou esforço', 1]] },
        { id: 'q3', sc: 1, t: 'Como é a dor?', o: [['Uma pontada que trava o movimento', 3, 'Pontada que trava o movimento'], ['Peso e ardência constantes', 2, 'Peso e ardência constantes'], ['Piora e melhora durante o dia', 1], ['Rigidez, principalmente ao acordar', 1]] },
        { id: 'q4', sc: 1, t: 'A dor desce para o glúteo ou para a perna?', o: [['Não, fica só na lombar', 0], ['Desce até o glúteo', 1], ['Desce até o joelho', 2, 'A dor desce até o joelho'], ['Chega ao pé, com formigamento', 3, 'A dor chega ao pé com formigamento']] },
        { id: 'q5', t: 'O que mais te preocupa agora?', dica: 'Não muda a pontuação, ajuda a entender o seu caso.', o: [['Ser algo grave, como hérnia ou nervo', 0], ['Não conseguir trabalhar', 0], ['Não saber o que fazer primeiro', 0], ['A dor voltar sempre', 0]] }
      ],
      depois: { tipo: 'respiro', titulo: 'Respire. Isso é mais comum do que parece.', texto: 'Na maior parte dos casos, a dor lombar repentina vem de sobrecarga dos músculos e das articulações, e não de algo grave. Mesmo assim, entender o seu caso é o melhor primeiro passo.' }
    },
    {
      titulo: 'Bloco 2 de 3 · O que você já tentou',
      qs: [
        { id: 'q6', t: 'O que você já fez para aliviar?', o: [['Remédio por conta própria', 0], ['Repouso total', 0], ['Fisioterapia ou massagem', 0], ['Ainda nada', 0]] },
        { id: 'q7', tentou: 1, resumo: 'fisioterapia em que saí sem atenção ao meu caso', t: 'Já fez fisioterapia e saiu sem atenção?', o: [['Sim, foi tudo corrido e sem olharem o meu caso', 0, 's'], ['Fiz e ajudou só um pouco', 0], ['Fiz e ajudou bastante', 0], ['Nunca fiz', 0]] },
        { id: 'q8', tentou: 1, resumo: 'tratamento forte demais ou fraco demais', t: 'Já sentiu que o tratamento foi forte demais ou fraco demais?', o: [['Forte demais, saí pior do que entrei', 0, 's'], ['Fraco demais, quase nada mudou', 0, 's'], ['Na medida certa', 0], ['Nunca fiz tratamento', 0]] },
        { id: 'q9', tentou: 1, resumo: 'sessão curta com aparelho e exercício sem resultado', t: 'Já fez sessão curta com aparelho de choque e exercícios que não resolveram?', o: [['Sim, e a dor continuou', 0, 's'], ['Fiz uma parte do tratamento', 0], ['Não', 0]] },
        { id: 'q10', tentou: 1, resumo: 'nenhuma avaliação completa do meu caso', t: 'Alguém já avaliou o seu caso do começo ao fim, com conversa e exame físico?', o: [['Nunca', 0, 's'], ['Uma vez, de forma rápida', 0, 's'], ['Sim, com calma', 0]] }
      ],
      depois: { tipo: 'sim', titulo: 'Se nada resolveu, o problema raramente é você.', texto: 'Tratamento sem avaliação individual costuma ser fraco demais para uns e forte demais para outros. Falta ajustar ao seu corpo.' }
    },
    {
      titulo: 'Bloco 3 de 3 · O seu dia a dia',
      qs: [
        { id: 'q11', sc: 1, t: 'Quanto a dor atrapalha o seu trabalho?', o: [['Quase nada', 0], ['Atrapalha um pouco', 1], ['Preciso parar várias vezes', 2, 'Precisa parar várias vezes no trabalho'], ['Não consigo trabalhar', 3, 'Não consegue trabalhar']] },
        { id: 'q12', sc: 1, t: 'Como ficam as suas noites?', o: [['Durmo normalmente', 0], ['Acordo uma vez', 1], ['Tenho dificuldade de virar na cama', 2, 'Dificuldade de virar na cama'], ['A dor me acorda toda noite', 3, 'A dor acorda toda noite']] },
        { id: 'q13', sc: 1, t: 'Quanto tempo passa sentado ou parado em pé por dia?', o: [['Menos de 2 horas', 0], ['De 2 a 4 horas', 1], ['De 4 a 8 horas', 2, 'Passa de 4 a 8 horas parado'], ['Mais de 8 horas', 3, 'Passa mais de 8 horas parado']] },
        { id: 'q14', sc: 1, t: 'Como você está se movimentando hoje?', o: [['Normalmente', 0], ['Com cuidado', 1], ['Curvado e com medo de me mexer', 2, 'Anda curvado e com medo de se mexer'], ['Quase não consigo andar', 3, 'Quase não consegue andar']] }
      ],
      depois: { tipo: 'sim', titulo: 'Quase lá. Falta pouco para o seu resultado.', texto: 'Com o que você contou, já dá para montar um retrato do seu caso e separar os primeiros cuidados.', botao: 'Continuar' }
    }
  ]
};
