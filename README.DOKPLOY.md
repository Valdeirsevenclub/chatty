# Chatty — Dokploy (deckard)

| Item | Valor |
|------|--------|
| Painel | https://ops.7club.com.br → **Chatty** |
| Frontend | https://chatty.7club.com.br (alias apps: chatty.apps.7club.com.br) |
| API | https://chatty-api.7club.com.br |
| Compose | `docker-compose.dokploy.yml` |
| Repo | `Valdeirsevenclub/chatty` (`main`) |
| Upstream | [PersonaliAI/chatty](https://github.com/PersonaliAI/chatty) |

## Pré-requisito (Supabase)

No deckard: self-host em `/tmp/supabase-chatty` → `https://chatty-sb.apps.7club.com.br` (rede `chatty-supabase_default`).

Chatty **exige** projeto Supabase (Auth + Postgres + Storage + Realtime):

1. Criar free em https://supabase.com
2. Rodar migrations em `backend/supabase/migrations/`
3. Colar no env do compose (Dokploy → Environment):

```
NEXT_PUBLIC_SUPABASE_URL=https://xxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=...
NEXT_PUBLIC_BACKEND_URL=https://chatty-api.7club.com.br
SUPABASE_URL=https://xxxx.supabase.co
SUPABASE_SECRET_KEY=...
SUPABASE_DB_HOST=db.xxxx.supabase.co
SUPABASE_DB_PASSWORD=...
FUNCTION_SECRET=...
BYOK_ENCRYPTION_KEY=...
GEMINI_API_KEY=...
CHATTY_AI_DISABLED=true
CHATTY_AI_DISABLED_MESSAGE=Recebemos sua mensagem. Um atendente humano vai responder em breve.
```

Com `CHATTY_AI_DISABLED=true` o widget/canais **não** chamam LLM — só gravam a mensagem e respondem com a handoff fixa.


Sem isso o stack sobe (`/health` ok), mas login/dados não fecham.
