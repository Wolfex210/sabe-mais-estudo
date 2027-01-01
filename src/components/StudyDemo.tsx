import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/SiteLayout";
import { studyDemo, demoAnswerIsCorrect } from "@/lib/study-demo";

export function StudyDemo() {
  const [index, setIndex] = useState(0);
  const [chosen, setChosen] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const question = studyDemo[index];
  if (!question) return null;
  const correct = chosen !== null && demoAnswerIsCorrect(index, chosen);

  function choose(answer: number) {
    if (chosen !== null) return;
    setChosen(answer);
    if (demoAnswerIsCorrect(index, answer)) setScore(value => value + 1);
  }

  return <section id="amostra" aria-labelledby="demo-heading" className="mx-auto w-full max-w-6xl scroll-mt-24 px-4 py-12">
    <div className="grid items-start gap-8 md:grid-cols-2">
      <div>
        <span className="text-sm font-semibold uppercase tracking-wide text-primary">Experimente antes de criar conta</span>
        <h2 id="demo-heading" className="mt-2 text-3xl font-bold text-foreground">Uma resposta. Uma explicação. Um passo a mais.</h2>
        <p className="mt-4 text-muted-foreground">Resolva três questões de Língua Portuguesa e veja como aprender com cada resposta. Sem cadastro e sem pagamento.</p>
        <p className="mt-3 text-sm text-muted-foreground">Amostra autoral de demonstração, não são questões oficiais da FURB. O material completo continua exclusivo para contas com acesso autorizado.</p>
      </div>
      <Card>
        {finished ? <div>
          <h3 className="text-xl font-bold">Você concluiu a amostra!</h3>
          <p role="status" className="mt-3">Você acertou {score} de {studyDemo.length} questões. Continue praticando e revisando as explicações.</p>
          <Button asChild className="mt-5 w-full"><Link to="/conta">Continuar com 4 dias grátis</Link></Button>
          <Button variant="outline" className="mt-3 w-full" onClick={() => { setIndex(0); setChosen(null); setScore(0); setFinished(false); }}>Refazer amostra</Button>
        </div> : <div>
          <p className="text-sm font-semibold text-primary">Questão {index + 1} de {studyDemo.length} · Língua Portuguesa</p>
          <h3 className="mt-3 text-lg font-semibold">{question.prompt}</h3>
          <div className="mt-5 grid gap-3">
            {question.options.map((option, answer) => <Button key={option} variant={chosen === answer ? "default" : "outline"} aria-pressed={chosen === answer} disabled={chosen !== null} className="h-auto min-h-12 justify-start whitespace-normal text-left" onClick={() => choose(answer)}>{option}</Button>)}
          </div>
          {chosen !== null && <div className="mt-5 rounded-xl bg-secondary p-4">
            <p role="status" className="font-semibold">{correct ? "Resposta correta!" : "Vamos aprender com essa resposta."}</p>
            <p className="mt-2 text-sm">{question.explanation}</p>
            <Button className="mt-4 w-full" onClick={() => { if (index === studyDemo.length - 1) setFinished(true); else { setIndex(value => value + 1); setChosen(null); } }}>{index === studyDemo.length - 1 ? "Ver meu resultado" : "Próxima questão"}</Button>
          </div>}
        </div>}
      </Card>
    </div>
  </section>;
}