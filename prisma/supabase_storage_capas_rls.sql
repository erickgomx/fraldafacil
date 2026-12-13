-- ==============================================================================
-- SUPABASE STORAGE RLS POLICIES — BUCKET "capas" (Fralda Online)
-- ==============================================================================
-- Como executar:
-- 1. Acesse o painel do Supabase > SQL Editor > New query
-- 2. Cole todo este script e clique em "Run"
--
-- Arquitetura de segurança:
-- - Bucket com `public = true` permite leitura direta por URL conhecida
--   (`/storage/v1/object/public/capas/...`) para exibir a capa e cards OpenGraph.
-- - NÃO concedemos SELECT em `storage.objects` para `public`/`anon`, bloqueando
--   a API de listagem (`POST /storage/v1/object/list/capas`) e impedindo a
--   enumeração de `eventId`s e fotos de capa de outros usuários.
-- - Escrita, atualização e exclusão (INSERT/UPDATE/DELETE) restritas à role
--   `service_role` (usada exclusivamente pelo servidor Next.js autenticado),
--   bloqueando uploads anônimos diretos de terceiros no bucket.
-- ==============================================================================

INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'capas',
  'capas',
  true,
  3145728,
  ARRAY['image/jpeg', 'image/png', 'image/webp']
)
ON CONFLICT (id) DO UPDATE
SET
  public = true,
  file_size_limit = 3145728,
  allowed_mime_types = ARRAY['image/jpeg', 'image/png', 'image/webp'];

-- Remove política permissiva legada que permitia listar objetos do bucket
DROP POLICY IF EXISTS "Public read access for capas" ON storage.objects;

DROP POLICY IF EXISTS "Service role insert for capas" ON storage.objects;
CREATE POLICY "Service role insert for capas"
  ON storage.objects
  FOR INSERT
  TO service_role
  WITH CHECK (bucket_id = 'capas');

DROP POLICY IF EXISTS "Service role update for capas" ON storage.objects;
CREATE POLICY "Service role update for capas"
  ON storage.objects
  FOR UPDATE
  TO service_role
  USING (bucket_id = 'capas')
  WITH CHECK (bucket_id = 'capas');

DROP POLICY IF EXISTS "Service role delete for capas" ON storage.objects;
CREATE POLICY "Service role delete for capas"
  ON storage.objects
  FOR DELETE
  TO service_role
  USING (bucket_id = 'capas');
