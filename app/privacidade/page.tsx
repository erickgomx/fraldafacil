import type { Metadata } from 'next';
import PrivacidadeClient from './PrivacidadeClient';

export const metadata: Metadata = {
  title: 'Política de Privacidade e LGPD',
  description:
    'Conheça nosso compromisso com a privacidade, transparência e segurança de dados pessoais em conformidade com a LGPD (Lei nº 13.709/2018).',
  alternates: {
    canonical: '/privacidade',
  },
};

export default function PrivacyPage() {
  return <PrivacidadeClient />;
}
