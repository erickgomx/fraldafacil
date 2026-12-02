import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Criar Chá de Fraldas ou Revelação Grátis',
  description:
    'Cadastre-se grátis no Fralda Online e monte sua página de chá de fraldas, chá revelação ou chá rifa com recebimento via Pix em 2 minutos.',
  alternates: {
    canonical: '/cadastro',
  },
};

export default function CadastroLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
