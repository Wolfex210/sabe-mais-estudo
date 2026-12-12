import { createFileRoute, Navigate } from '@tanstack/react-router';
import { SiteLayout, PageHeader } from '@/components/SiteLayout';
import { useAuth } from '@/lib/auth';

export const Route = createFileRoute('/pagamento')({
  head: () => ({ meta: [
    { title: 'Cadastro gratuito — Sabe Mais' },
    { name: 'description', content: 'Crie sua conta gratuitamente no Sabe Mais e acesse seu painel de estudos.' },
    { property: 'og:title', content: 'Cadastro gratuito — Sabe Mais' },
    { property: 'og:description', content: 'Cadastre-se sem taxa de inscrição e organize seus estudos.' },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary' },
  ] }),
  component: CadastroGratuito,
});

function CadastroGratuito() {
  const { user, loading } = useAuth();
  if (loading) return <SiteLayout><PageHeader title="Verificando sua conta…" subtitle="Cadastro gratuito" /></SiteLayout>;
  return <Navigate to={user ? '/dashboard' : '/conta'} replace />;
}
