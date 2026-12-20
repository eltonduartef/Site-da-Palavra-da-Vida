# Guia de edição — Ministério Palavra da Vida

Este guia explica como alterar o site sem precisar entender programação. Sempre que mudar algo, salve o arquivo e gere a prévia novamente.

## Duas formas de editar

| O que você quer mudar | Onde fazer |
| --- | --- |
| Eventos, mensagens, orações, visitas, inscritos | Painel `/admin` — sem mexer em código |
| Nome, endereço, telefone, e-mail, Instagram, YouTube, frases | `src/lib/church.ts` |
| Fotos | `public/images/` e caminhos nos componentes |
| Cores, fontes e espaçamentos | `src/app/globals.css` |
| Título do site e dados para o Google | `src/app/layout.tsx` |
| Senha do painel e chave PIX | `.env` |

---

## 1. Senha do painel administrativo

1. Abra o arquivo `.env` na raiz do projeto.
2. Encontre ou crie a linha:

   ```env
   ADMIN_PASSWORD=sua-senha-forte-aqui
   ```

3. Troque o valor depois do `=` e salve.
4. Reinicie o servidor / gere a prévia again. A nova senha passa a valer imediatamente.
5. Acesse `/admin` e entre.

Se esquecer a senha: repita o passo 2 com um novo valor. Não há senha padrão de recuperação — isso é intencional para proteger os dados das pessoas. Não publique nem compartilhe o arquivo `.env`.

A sessão administrativa usa cookie `HttpOnly`, `SameSite=Lax` e `Secure` quando o site está em HTTPS.

## 2. Informações da igreja

Arquivo: `src/lib/church.ts`, objeto `CHURCH`.

| Campo | Onde aparece |
| --- | --- |
| `name`, `fullName` | Logo, rodapé, títulos, mapa |
| `tagline` | Faixa escura do topo e rodapé |
| `address`, `district`, `city`, `cityName`, `state`, `cep` | Abertura, seção “Venha estar com a gente”, rodapé |
| `mapsQuery` | Busca e incorporação do Google Maps |
| `instagram`, `instagramHandle`, `reels` | Links em todo o site |
| `phone`, `phoneRaw` | Rodapé e botão de WhatsApp (quando preenchidos) |
| `email` | Rodapé (quando preenchido) |
| `youtube` | Botões de mensagens e ícone do rodapé (quando preenchido) |

`phoneRaw` deve conter apenas números com o código do país, por exemplo `5521999998888`. O campo `phone` é a versão para exibição, como `(21) 99999-8888`. Os campos de contato que estiverem vazios não aparecem no site — nenhum dado de outra igreja é exibido.

Horários de culto: a lista `SERVICES` está vazia porque os horários oficiais não foram informados. Você pode cadastrar cada encontro na aba Agenda do painel ou preencher essa lista manualmente no mesmo arquivo.

## 3. Fotos

Diretório: `public/images/`.

- `worship-wide.webp` — foto de abertura. Prefira paisagem, assunto à direita, com espaço escuro à esquerda para o texto.
- `community.webp` — cartão “Gente de verdade”.
- `word.webp` — cartão “Raízes na Palavra”.
- `singer.webp` — cartão “Mais que ouvir” e galeria.

**Troca rápida:** salve sua imagem com o mesmo nome e extensão do arquivo que deseja substituir. O navegador pode mostrar a versão antiga por cache; use recarregamento forçado.

**Outros nomes:** coloque o arquivo em `public/images/` e atualize os caminhos nos arrays de `src/components/Gallery.tsx` e `src/components/Community.tsx`, ou no `<img>` de `src/components/Hero.tsx`. Use WebP ou JPG otimizados. Respeite os direitos de uso das imagens. As atuais são ilustrativas e estão sinalizadas como tal.

A marca vetorial da árvore fica em `src/components/Logo.tsx`. Se tiver o logotipo oficial em SVG, substitua o componente `TreeMark`.

## 4. Textos e aparência

- Textos das seções: `src/components/Hero.tsx`, `Community.tsx`, `Sermons.tsx`, `Agenda.tsx`, `Gallery.tsx`, `Prayer.tsx`, `Donate.tsx`, `Visit.tsx` e `Footer.tsx`.
- Cores e fontes: bloco `@theme` de `src/app/globals.css`. Exemplo: `--color-gold-500: #c9a65e;`.
- Fontes carregadas e metadados (título/descrição para buscadores): `src/app/layout.tsx`.

## 5. Conteúdo pelo painel

Acesse `/admin`:

- **Visitas** — formulário “Sou novo aqui”. Mude o status para *Em contato* ou *Visitou*.
- **Orações** — pedidos privados por padrão; marque como orado/respondido.
- **Agenda** — data `AAAA-MM-DD`, horário, categoria e descrição. O evento aparece no calendário público.
- **Mensagens** — título, referência, pregador, série, duração e URL do vídeo.
- **Inscritos** — e-mails do formulário de novidades; botão “Copiar e-mails”.

Nada disso exige alterar arquivos. Os dados ficam no PostgreSQL.

## 6. PIX (opcional)

No `.env`:

```env
CHURCH_PIX_KEY=chave-oficial-aqui
CHURCH_PIX_RECEIVER=NOME DO RECEBEDOR
```

Se qualquer uma faltar, o site não gera QR Code e orienta a pessoa a confirmar os dados no perfil oficial. Nunca informe chave de outro ministério. Gerar o código não processa pagamentos.

## 7. Publicar e testar

1. Salvar arquivo.
2. Rodar a prévia novamente (ou `npm run build` localmente e reiniciar).
3. Testar no celular e no computador, com recarregamento forçado se necessário.
4. Enviar um teste pelo formulário alterado e conferir no painel.

Se você alterou a estrutura do banco em `src/db/schema.ts`, rode `npx drizzle-kit push`. Para textos, cores e imagens isso não é necessário.

## Backup e privacidade

O banco é o que guarda visitas, orações, mensagens, eventos e inscritos. Faça backup regularmente se o site for usado em produção. Pedidos de oração são privados por padrão; apenas a equipe autenticada vê os registros completos. Não há envio automático de e-mail — a equipe consulta os contatos no painel.

## Validação técnica

```bash
npx next typegen
npm exec tsc -- --noEmit --pretty false
npm run build
```

Na plataforma, finalize com `build_and_start` para iniciar a prévia e verificar `/api/health`.
