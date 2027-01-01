import { createFileRoute, Link } from "@tanstack/react-router";
import {
  BookOpen,
  Timer,
  ListChecks,
  Calculator,
  Brain,
  CalendarDays,
  Target,
  BarChart3,
  GraduationCap,
  ShieldCheck,
  ArrowRight,
} from "lucide-react";
import { SiteLayout, Card } from "@/components/SiteLayout";
import { StudyDemo } from "@/components/StudyDemo";
import { subjects } from "@/lib/catalog";
import { GUARD_SLUG } from "@/lib/municipal-guard";
import { TRIAL_DAYS } from "@/lib/plan-rules";
import { STRIPE_PLANS } from "@/lib/stripe-plans";
import heroImg from "@/assets/hero-estudos.png";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Sabe Mais — Plataforma brasileira de estudos" },
      {
        name: "description",
        content:
          "Estude para a escola, faculdade e Guarda Municipal de Balneário Camboriú. Experimente três questões sem cadastro e comece com 4 dias grátis.",
      },
      { property: "og:title", content: "Sabe Mais — Aprenda mais. Entenda melhor. Vá mais longe." },
      {
        property: "og:description",
        content: "Escola, faculdade e concurso de Guarda Municipal de BC. Questões de demonstração sem cadastro e 4 dias grátis para novas contas.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const tools = [
  { icon: BookOpen, emoji: "📚", title: "Resumos", desc: "Resumos simples e organizados de diferentes matérias.", to: "/materias" },
  { icon: Timer, emoji: "⏱️", title: "Pomodoro", desc: "Organize períodos de estudo e descanso.", to: "/ferramentas" },
  { icon: ListChecks, emoji: "✅", title: "Lista de tarefas", desc: "Crie, conclua e exclua tarefas. Fica salvo no navegador.", to: "/ferramentas" },
  { icon: Calculator, emoji: "🧮", title: "Calculadora", desc: "Calculadora matemática funcional.", to: "/ferramentas" },
  { icon: Brain, emoji: "🧠", title: "Quiz", desc: "Perguntas com pontuação por matéria e dificuldade.", to: "/quiz" },
  { icon: CalendarDays, emoji: "📅", title: "Cronograma", desc: "Monte seu cronograma semanal de estudos.", to: "/ferramentas" },
  { icon: Target, emoji: "🎯", title: "Desafio do dia", desc: "Uma pergunta nova para resolver todo dia.", to: "/desafios" },
  { icon: BarChart3, emoji: "📊", title: "Meu progresso", desc: "Acompanhe suas estatísticas de estudo.", to: "/progresso" },
  { icon: GraduationCap, emoji: "🎓", title: "Faculdade", desc: "Explore cursos e trilhas educacionais em diferentes áreas.", to: "/faculdade" },
] as const;

function Index() {
  return (
    <SiteLayout>
      {/* Hero */}
      <section className="bg-gradient-hero">
        <div className="mx-auto grid w-full max-w-6xl items-center gap-10 px-4 py-16 md:grid-cols-2 md:py-24">
          <div>
            <span className="inline-flex rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-primary">
              Escola · Faculdade · Concurso
            </span>
            <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-foreground sm:text-6xl">
              Sabe Mais
            </h1>
            <p className="mt-3 text-xl font-semibold text-primary">
              Aprenda mais. Entenda melhor. Vá mais longe.
            </p>
            <p className="mt-4 max-w-lg text-base text-muted-foreground">
              Da matéria da escola à preparação para a Guarda Municipal de Balneário Camboriú:
              encontre o conteúdo, pratique com questões e transforme seus erros em revisão.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="."
                hash="amostra"
                className="rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-soft transition-transform hover:-translate-y-0.5"
              >
                Experimentar sem cadastro
              </Link>
              <Link
                to="/conta"
                className="rounded-xl border border-border bg-card px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-secondary"
              >
                Começar {TRIAL_DAYS} dias grátis
              </Link>
            </div>
            <p className="mt-4 text-sm text-muted-foreground">Cadastro gratuito · Sem cartão para testar · Planos com Pix</p>
            <p className="mt-2 text-sm text-muted-foreground">Planos a partir de {(STRIPE_PLANS.basico.amount / 100).toLocaleString("pt-BR", { style: "currency", currency: "BRL" })} por 30 dias. O concurso está incluído no Master após o teste.</p>
          </div>
          <img
            src={heroImg}
            alt="Estudante usando o Sabe Mais"
            width={1024}
            height={1024}
            className="mx-auto w-full max-w-md"
          />
        </div>
      </section>

      <section aria-labelledby="contest-heading" className="mx-auto w-full max-w-6xl px-4 pt-10">
        <Card className="grid gap-6 border-primary/30 bg-primary/5 md:grid-cols-[minmax(0,1fr)_auto] md:items-center">
          <div className="min-w-0">
            <span className="inline-flex items-center gap-2 text-sm font-semibold text-primary"><ShieldCheck className="h-5 w-5" /> Concurso já disponível</span>
            <h2 id="contest-heading" className="mt-2 text-2xl font-bold">Guarda Municipal de Balneário Camboriú</h2>
            <p className="mt-3 text-muted-foreground">Programa do edital organizado, 36 guias de estudo, 50 questões autorais comentadas, leis e orientações das etapas.</p>
            <p className="mt-2 text-sm text-muted-foreground">Material de apoio ao Edital 001/2026 da FURB, sem vínculo com a banca e sem garantia de aprovação. Consulte também as fontes oficiais.</p>
            <p className="mt-3 text-sm font-semibold text-foreground">Incluído nos {TRIAL_DAYS} dias grátis. Depois, acesso pelo Master: R$ 89,99 por 30 dias via Pix.</p>
          </div>
          <Link to="/materias/$slug" params={{ slug: GUARD_SLUG }} className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground">Ver matéria do concurso <ArrowRight className="h-4 w-4" /></Link>
        </Card>
      </section>

      <StudyDemo />

      <section aria-labelledby="plans-heading" className="border-y border-border bg-secondary/40">
        <div className="mx-auto w-full max-w-6xl px-4 py-12">
          <h2 id="plans-heading" className="text-3xl font-bold">Escolha seu próximo passo</h2>
          <p className="mt-3 text-muted-foreground">Novas contas têm {TRIAL_DAYS} dias grátis desde o cadastro. Depois, escolha um passe de 30 dias, sem renovação automática.</p>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {([
              { id: "basico", name: "Básico", desc: "Até 25 matérias e 25 trilhas de faculdade." },
              { id: "medio", name: "Médio", desc: "Até 60 matérias e 70 trilhas de faculdade." },
              { id: "master", name: "Master", desc: "Todo o catálogo, incluindo Guarda Municipal de BC." },
            ] as const).map(plan => <Card key={plan.id} className={plan.id === "master" ? "border-primary" : ""}>
              <h3 className="text-lg font-bold">{plan.name}</h3>
              <p className="mt-2 text-3xl font-bold text-primary">{(STRIPE_PLANS[plan.id].amount / 100).toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}<span className="text-sm font-normal text-muted-foreground"> / 30 dias</span></p>
              <p className="mt-3 text-sm text-muted-foreground">{plan.desc}</p>
              <Link to="/planos" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary">Conhecer plano {plan.name} <ArrowRight className="h-4 w-4" /></Link>
            </Card>)}
          </div>
        </div>
      </section>

      {/* Ferramentas */}
      <section className="mx-auto w-full max-w-6xl px-4 py-16">
        <h2 className="text-2xl font-bold text-foreground sm:text-3xl">Ferramentas de estudo</h2>
        <p className="mt-2 text-muted-foreground">Tudo funciona direto no navegador.</p>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {tools.map((t) => (
            <Link key={t.title} to={t.to}>
              <Card className="h-full">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-xl">
                  {t.emoji}
                </span>
                <h3 className="mt-4 font-semibold text-foreground">{t.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{t.desc}</p>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      {/* Matérias */}
      <section className="border-y border-border bg-secondary/40">
        <div className="mx-auto w-full max-w-6xl px-4 py-16">
          <h2 className="text-2xl font-bold text-foreground sm:text-3xl">Matérias</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {subjects.slice(0, 8).map((s) => (
              <Link key={s.slug} to="/materias/$slug" params={{ slug: s.slug }}>
                <Card className="flex h-full items-center gap-3 p-4">
                  <span className={`flex h-10 w-10 items-center justify-center rounded-xl ${s.color}`}>
                    {s.emoji}
                  </span>
                  <span className="font-semibold text-foreground">{s.name}</span>
                </Card>
              </Link>
            ))}
          </div>
          <Link to="/materias" className="mt-6 inline-flex items-center gap-2 font-semibold text-primary">Explorar todas as {subjects.length} matérias <ArrowRight className="h-4 w-4" /></Link>
        </div>
      </section>

      {/* Premium */}
      <section className="mx-auto w-full max-w-6xl px-4 py-16 text-center">
        <h2 className="text-2xl font-bold text-foreground sm:text-3xl">Sabe Mais Premium</h2>
        <p className="mx-auto mt-2 max-w-xl text-muted-foreground">
          Comece com {TRIAL_DAYS} dias grátis a partir da criação da conta. Depois, escolha o plano que combina com a sua rotina de estudos.
        </p>
        <Link
          to="/planos"
          className="mt-6 inline-block rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-soft transition-transform hover:-translate-y-0.5"
        >
          Ver planos
        </Link>
      </section>

      <section aria-labelledby="faq-heading" className="mx-auto w-full max-w-6xl px-4 pb-16">
        <h2 id="faq-heading" className="text-2xl font-bold">Antes de começar</h2>
        <div className="mt-5 space-y-3">
          {[
            { q: "Preciso pagar para criar minha conta?", a: `Não. O cadastro é gratuito e novas contas recebem ${TRIAL_DAYS} dias de teste desde a criação, sem informar cartão.` },
            { q: "Qual plano inclui o concurso da Guarda Municipal?", a: "Durante o teste grátis, a matéria está incluída. Após o teste, ela exige o Master. Básico e Médio não incluem esse concurso." },
            { q: "Como funciona o pagamento?", a: "Os planos são pagos por Pix e liberam 30 dias após a confirmação do pagamento. Não há renovação automática." },
            { q: "O Sabe Mais garante aprovação ou diploma universitário?", a: "Não. São materiais de apoio para estudar e praticar. As trilhas de faculdade não são graduação e não substituem uma instituição de ensino." },
          ].map(item => <details key={item.q} className="rounded-xl border border-border bg-card p-5"><summary className="cursor-pointer font-semibold">{item.q}</summary><p className="mt-3 text-sm text-muted-foreground">{item.a}</p></details>)}
        </div>
        <Link to="/ajuda" className="mt-5 inline-block text-sm font-semibold text-primary">Ainda tem dúvidas? Fale com o suporte</Link>
      </section>
    </SiteLayout>
  );
}
