/** Amostra pública autoral; não importa aulas ou bancos de questões pagos. */
export const studyDemo = [
  { prompt: 'Complete: “Os candidatos ___ o conteúdo todos os dias.”', options: ["revisa", "revisam", "revisando"], answer: 1, explanation: '“Os candidatos” está no plural. O verbo concorda com o sujeito: “revisam”.' },
  { prompt: 'Em “Embora estivesse cansada, Ana continuou estudando”, “embora” indica:', options: ["Uma causa", "Uma conclusão", "Uma concessão"], answer: 2, explanation: '“Embora” apresenta uma concessão: Ana continuou estudando apesar do cansaço.' },
  { prompt: 'Em “Ele revisou o tema porque tinha dúvidas”, a segunda oração apresenta:', options: ["A causa da revisão", "Uma comparação", "A finalidade da revisão"], answer: 0, explanation: 'A oração introduzida por “porque” informa o motivo da revisão: ele tinha dúvidas.' },
] as const;

export function demoAnswerIsCorrect(questionIndex: number, answerIndex: number) {
  const question = studyDemo[questionIndex];
  return !!question && question.options[answerIndex] !== undefined && answerIndex === question.answer;
}