import type { Metadata } from 'next';
import TermosClient from './TermosClient';

export const metadata: Metadata = {
  title: 'Termos de Uso e Condições Gerais',
  description:
    'Conheça os Termos de Uso e Condições Gerais da plataforma Fralda Online para organizadores e convidados.',
  alternates: {
    canonical: '/termos',
  },
};

export default function TermsPage() {
  return <TermosClient />;
}
