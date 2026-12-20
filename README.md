# Ministério Palavra da Vida

Site da igreja em **Rua Paranaíba, 419 — Operário, Rio das Ostras/RJ**. Perfil oficial informado: https://www.instagram.com/palavradavida.mpdv/.

## Estrutura

- Next.js App Router, React, Tailwind CSS, PostgreSQL e Drizzle ORM.
- Página pública: visita, comunidade, mensagens, agenda mensal, galeria, oração e inscrição em novidades.
- Área da equipe em `/admin`: visitas, pedidos de oração, agenda, mensagens e contatos inscritos.
- Os formulários salvam dados reais no PostgreSQL. Não há integração com envio automático de e-mail; a equipe pode acessar os contatos no painel.
- Os horários não foram presumidos. A equipe cadastra os encontros e links de mensagens pelo painel.
- Fotos ilustrativas identificadas na galeria. As imagens de cantora e amigas são do Pexels; a imagem de abertura e a Bíblia são ilustrativas geradas por IA. A marca vetorial foi inspirada na árvore do perfil; não é uma extração do logotipo oficial.

## Configuração

`DATABASE_URL` e `ADMIN_PASSWORD` são lidos do ambiente no servidor. Não há senha administrativa de fallback.

Contribuições PIX são opcionais. Para habilitar o QR Code, configure **os dados confirmados desta igreja**, nunca os de outro ministério:

- `CHURCH_PIX_KEY`: chave PIX oficial.
- `CHURCH_PIX_RECEIVER`: nome do recebedor que aparecerá no banco.

Sem ambos os valores, a página orienta o visitante a confirmar as informações no perfil oficial e não gera nenhum código de pagamento. Gerar QR Code não confirma ou processa pagamentos.

Os demais dados públicos ficam em `src/lib/church.ts`.

## Banco de dados

Após preparar o ambiente, execute `npx drizzle-kit push` para aplicar o schema. O script `node --experimental-strip-types scripts/correct-demo-data.mjs` remove somente os exemplos identificados da versão inicial que associava equivocadamente esta igreja a um ministério de Goiânia. Ele preserva os demais registros e pode ser executado novamente sem duplicar conteúdo.

## Verificação

1. `npx next typegen`
2. `npm exec tsc -- --noEmit --pretty false`
3. `npm run build`

Na plataforma, finalize com `build_and_start` para iniciar a prévia de produção e verificar `/api/health`.
