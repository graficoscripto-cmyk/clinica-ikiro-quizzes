window.QUIZ = {
  id: 'ciatica',
  titulo: 'Teste da dor que desce para a perna',
  selo: 'Teste rápido e gratuito',
  h1: 'A dor desce para a perna e o tratamento não resolveu? Veja o <em>grau de irritação</em> do nervo.',
  sub: 'São 14 perguntas rápidas. No final você vê o seu resultado e ganha um guia gratuito para quem passa o dia sentado ou dirigindo.',
  botao: 'Fazer o teste gratuito',
  tempo: 'Leva cerca de 2 minutos. Sem cadastro e sem custo.',
  rotuloGrau: 'Grau de irritação no trajeto da dor',
  analise: ['Lendo por onde a dor desce', 'Cruzando com o que você já tentou', 'Separando os primeiros cuidados'],
  experiencia: 'Você contou que já passou por um cuidado que não olhou o seu caso de perto. Isso é mais comum do que parece e não é culpa sua. Dor que desce para a perna pode ter causas diferentes, e um tratamento igual para todos costuma não acertar a sua. Por isso o primeiro passo na IKIRO é uma avaliação individual: conversa, exame físico e só depois a escolha da técnica, na intensidade que o seu corpo aceita.',
  presente: { titulo: 'Guia: sentar e dirigir com a dor que desce para a perna', texto: 'Ajustes de postura no banco e no carro, pausas que ajudam e os sinais que pedem atendimento médico na hora.' },
  graus: {
    leve: {
      nome: 'Irritação leve',
      texto: 'As respostas mostram sinais leves de irritação no trajeto da dor. Ela costuma ficar mais perto do glúteo e da coxa e aparece em algumas posições. É um bom momento para agir, antes que o desconforto se estenda e vire parte da rotina.',
      passos: ['Levante e ande por 2 a 3 minutos a cada hora sentado.', 'Evite ficar com a carteira no bolso de trás ao sentar.', 'Se a dor chegar à perna com frequência, agende uma avaliação.']
    },
    moderado: {
      nome: 'Irritação moderada',
      texto: 'As respostas indicam uma irritação moderada. A dor já desce com frequência e piora com o tempo sentado ou ao dirigir. É comum ter formigamento e a sensação de que nada mantém o alívio. Isso pede uma avaliação que descubra o que está pressionando ou sobrecarregando a região.',
      passos: ['Ajuste o banco para que os joelhos fiquem na altura do quadril ou um pouco abaixo.', 'Alterne períodos sentado e em pé, com pausas curtas para caminhar.', 'Agende uma avaliação individual nos próximos dias.']
    },
    alto: {
      nome: 'Irritação alta',
      texto: 'As respostas indicam uma irritação alta, com dor que desce bastante, sinais de formigamento ou de fraqueza e impacto forte na rotina. Isso não é motivo de pânico, mas pede atenção rápida e uma avaliação cuidadosa, sem forçar o corpo.',
      passos: ['Evite pegar peso e movimentos bruscos até ser avaliado.', 'Procure um pronto atendimento se a perna ficar fraca, se houver dormência na região íntima ou perda de controle da bexiga ou do intestino.', 'Agende uma avaliação individual o quanto antes.']
    }
  },
  blocos: [
    {
      titulo: 'Bloco 1 de 3 · Por onde a dor desce',
      qs: [
        { id: 'q1', sc: 1, t: 'Até onde a dor desce?', o: [['Só no glúteo', 1], ['Parte de trás da coxa', 2, 'A dor desce pela parte de trás da coxa'], ['Até a panturrilha', 2, 'A dor desce até a panturrilha'], ['Até o pé', 3, 'A dor desce até o pé']] },
        { id: 'q2', sc: 1, t: 'Você sente formigamento, dormência ou choque na perna?', o: [['Não', 0], ['Às vezes', 1], ['Com frequência', 2, 'Sente formigamento ou choque com frequência'], ['O tempo todo', 3, 'Sente formigamento ou dormência o tempo todo']] },
        { id: 'q3', t: 'Em que lado sente mais?', dica: 'Não muda a pontuação, ajuda a entender o seu caso.', o: [['Lado direito', 0], ['Lado esquerdo', 0], ['Os dois lados', 0]] },
        { id: 'q4', sc: 1, t: 'O que faz a dor piorar?', o: [['Ficar sentado', 2, 'Piora ao ficar sentado'], ['Dirigir', 2, 'Piora ao dirigir'], ['Tossir ou espirrar', 3, 'Piora ao tossir ou espirrar'], ['Levantar da cadeira', 2, 'Piora ao levantar da cadeira']] },
        { id: 'q5', sc: 1, t: 'Há quanto tempo a dor desce para a perna?', o: [['Menos de 2 semanas', 1], ['De 1 a 3 meses', 2, 'A dor dura de 1 a 3 meses'], ['Mais de 3 meses', 3, 'A dor dura mais de 3 meses'], ['Vai e volta há anos', 2, 'A dor vai e volta há anos']] }
      ],
      depois: { tipo: 'respiro', titulo: 'A dor que desce tem nome, mas causas diferentes.', texto: 'Ciática é a dor que segue o trajeto do nervo ciático. Cada caso tem a sua origem, e por isso a avaliação individual faz tanta diferença.' }
    },
    {
      titulo: 'Bloco 2 de 3 · O que você já tentou',
      qs: [
        { id: 'q6', tentou: 1, resumo: 'injeção ou remédio forte com alívio curto ou nenhum', t: 'Já tomou injeção ou medicação forte para a dor?', o: [['Sim, aliviou por pouco tempo', 0, 's'], ['Sim, e não resolveu', 0, 's'], ['Receitaram, mas não tomei', 0], ['Nunca tomei', 0]] },
        { id: 'q7', tentou: 1, resumo: 'fisioterapia em que saí sem atenção ao meu caso', t: 'Já fez fisioterapia e saiu sem atenção?', o: [['Sim, foi tudo corrido e sem olharem o meu caso', 0, 's'], ['Fiz e ajudou só um pouco', 0], ['Fiz e ajudou bastante', 0], ['Nunca fiz', 0]] },
        { id: 'q8', tentou: 1, resumo: 'tratamento forte demais ou fraco demais', t: 'Já sentiu que o tratamento foi forte demais ou fraco demais?', o: [['Forte demais, saí pior do que entrei', 0, 's'], ['Fraco demais, quase nada mudou', 0, 's'], ['Na medida certa', 0], ['Nunca fiz tratamento', 0]] },
        { id: 'q9', tentou: 1, resumo: 'sessão curta com aparelho e exercício sem resultado', t: 'Já fez sessão curta com aparelho de choque e exercícios que não resolveram?', o: [['Sim, e a dor continuou', 0, 's'], ['Fiz uma parte do tratamento', 0], ['Não', 0]] },
        { id: 'q10', tentou: 1, resumo: 'nenhuma avaliação completa do meu caso', t: 'Alguém já avaliou o seu caso do começo ao fim, com conversa e exame físico?', o: [['Nunca', 0, 's'], ['Uma vez, de forma rápida', 0, 's'], ['Sim, com calma', 0]] }
      ],
      depois: { tipo: 'sim', titulo: 'Quem já tentou de tudo merece ser ouvido.', texto: 'Quando o tratamento ignora o seu caso, é fácil ficar entre o que machuca e o que não muda nada. Falta ajustar ao seu corpo.' }
    },
    {
      titulo: 'Bloco 3 de 3 · O seu dia a dia',
      qs: [
        { id: 'q11', sc: 1, t: 'Quantas horas por dia você passa sentado ou dirigindo?', o: [['Menos de 2 horas', 0], ['De 2 a 4 horas', 1], ['De 4 a 8 horas', 2, 'Passa de 4 a 8 horas sentado ou dirigindo'], ['Mais de 8 horas', 3, 'Passa mais de 8 horas sentado ou dirigindo']] },
        { id: 'q12', sc: 1, t: 'Você consegue ficar em pé ou andar sem a dor descer?', o: [['Sim, sem problema', 0], ['Por alguns minutos', 1], ['A dor desce rápido', 2, 'A dor desce rápido ao andar ou ficar em pé'], ['Quase não consigo', 3, 'Quase não consegue ficar em pé ou andar']] },
        { id: 'q13', sc: 1, t: 'Como ficam as suas noites?', o: [['Durmo normalmente', 0], ['Sinto dor ao virar na cama', 1], ['Acordo com a perna dormente', 2, 'Acorda com a perna dormente'], ['A dor me acorda', 3, 'A dor acorda à noite']] },
        { id: 'q14', sc: 1, t: 'Você sente a perna ou o pé fracos?', o: [['Não', 0], ['Um pouco de cansaço', 1], ['A perna falseia às vezes', 2, 'A perna falseia às vezes'], ['Tenho dificuldade de levantar o pé', 3, 'Dificuldade de levantar o pé']] }
      ],
      depois: { tipo: 'sim', titulo: 'Quase lá. Falta pouco para o seu resultado.', texto: 'Com o que você contou, já dá para montar um retrato do seu caso e separar os primeiros cuidados.', botao: 'Continuar' }
    }
  ]
};
