import { type ReactNode } from 'react';
import { Link } from '@tanstack/react-router';
import { useAuth } from '@/lib/auth';
import { SiteLayout, PageHeader } from './SiteLayout';
import { Button } from './ui/button';

export function RegistrationAccess({ children }: { children: ReactNode }) {
  const { user, loading } = useAuth();
  if (!loading && user) return children;
  return <SiteLayout><PageHeader title={loading ? 'Verificando acesso…' : 'Minha conta'} subtitle="Entre na sua conta para continuar." />
    {!loading && <div className="mx-auto max-w-lg px-4 py-10"><Button asChild className="w-full"><Link to="/conta">Entrar ou criar conta</Link></Button></div>}
  </SiteLayout>;
}