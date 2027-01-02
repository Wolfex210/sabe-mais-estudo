<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Organize os roteiros de estudo por ano em `src/lib/curriculum.ts`, separados das questões gerais; isso mantém a seleção de ano independente dos quizzes existentes.
- Guarde o progresso autenticado por usuário no Lovable Cloud com políticas por conta; mantenha o conteúdo didático extensível separado de dados pessoais para adicionar aulas sem alterar autenticação.
- Use as lookup keys estáveis dos planos Stripe no checkout incorporado e resolva Price IDs no servidor; isso separa preços exibidos de identificadores de cobrança e mantém o Preview e a produção consistentes.
- Keep the college catalog in a separate typed module with course-scoped discipline IDs and reuse the lesson, quiz and progress engines; this prevents collisions with school curricula and keeps account data independent of educational content.
- Paid study content (subjects, lessons, quizzes, college courses) is served only by authenticated server functions that check the plan server-side; client code imports just public metadata and a separately authored demonstration bank, so paid content never ships in the browser bundle.
- Registration fee policy is separate from subscriptions: authenticated dashboard access does not require a registration payment while the fee is disabled; reject new registration Pix creation and retain verified historical orders without marking them paid.
- Keep the Pomodoro controller in the root provider and calculate time from absolute deadlines, so route changes and background timer throttling do not reset or slow sessions.
- Search entries carry stable section IDs and optional school-year parameters so search opens the exact authorized content; totals are computed before display pagination.
- Keep reinforcement datasets server-loaded through the existing study authorization and export worksheets from authorized responses, so downloadable content does not bypass plan checks.
- Store language preferences with account-scoped study progress and verify a paid subscription before saving through the language server function; navigation translations are static to avoid per-view AI charges.
- Keep interaction and answer audio in the root feedback provider, with browser-only audio initialization, a saved mute preference and reduced-motion support; this keeps feedback consistent across study screens without changing authorization or scoring.
- Keep visual accessibility preferences in the root provider and export offline study packs only from authorized study responses as self-contained files without personal data; never cache authenticated responses in the service worker.
- Resolve reading voices with a client-safe Portuguese female-voice ranking and sentence-based chunks; device voice availability must be disclosed rather than promising a specific voice on every browser.
- Keep fixed contest corpora in server-only modules and append their public entries after existing subjects; contests follow edital sections instead of school years, preserving existing entitlement positions and keeping paid payloads out of client bundles.
