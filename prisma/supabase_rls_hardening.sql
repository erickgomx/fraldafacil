-- ==============================================================================
-- SUPABASE POSTGRESQL ROW LEVEL SECURITY (RLS) HARDENING SCRIPT
-- Standards: OWASP ASVS v4.0.3 Section V4 (Access Control Verification)
-- CIS PostgreSQL Benchmark
--
-- Objective:
-- Block ALL direct PostgREST / Supabase Data API access (via anon, authenticated
-- or PUBLIC roles), while maintaining full operational capability for Prisma ORM
-- (via postgres / service_role).
-- ==============================================================================

-- 1. Habilitar RLS em todas as tabelas da aplicação
ALTER TABLE "User" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "Event" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "GiftItem" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "PollVote" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "Order" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "GuestMessage" ENABLE ROW LEVEL SECURITY;

-- 2. Garantir que as roles 'service_role' e 'postgres' (utilizadas pelo Prisma no Next.js)
-- mantenham acesso total administrativo
GRANT ALL ON ALL TABLES IN SCHEMA public TO service_role;
GRANT ALL ON ALL SEQUENCES IN SCHEMA public TO service_role;
GRANT ALL ON ALL TABLES IN SCHEMA public TO postgres;
GRANT ALL ON ALL SEQUENCES IN SCHEMA public TO postgres;

-- 3. Bloqueio estrito das roles públicas/cliente ('anon', 'authenticated' e 'PUBLIC')
-- Todo acesso a dados da aplicação passa exclusivamente pelo backend Next.js via Prisma.
REVOKE ALL ON TABLE "User" FROM anon, authenticated, PUBLIC;
REVOKE ALL ON TABLE "Event" FROM anon, authenticated, PUBLIC;
REVOKE ALL ON TABLE "GiftItem" FROM anon, authenticated, PUBLIC;
REVOKE ALL ON TABLE "PollVote" FROM anon, authenticated, PUBLIC;
REVOKE ALL ON TABLE "Order" FROM anon, authenticated, PUBLIC;
REVOKE ALL ON TABLE "GuestMessage" FROM anon, authenticated, PUBLIC;

-- 4. Remover view e policies permissivas legadas para impedir enumeração global
-- de eventos privados, recados, votos e presentes via PostgREST
DROP VIEW IF EXISTS "public_events";
DROP POLICY IF EXISTS "Anon view active gift items" ON "GiftItem";
DROP POLICY IF EXISTS "Anon view guest messages" ON "GuestMessage";
DROP POLICY IF EXISTS "Anon view poll votes" ON "PollVote";
