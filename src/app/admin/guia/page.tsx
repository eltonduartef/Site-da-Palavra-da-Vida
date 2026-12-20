import type { Metadata } from "next";
import { ArrowLeft, Camera, ExternalLink, KeyRound, Palette, Rocket, Settings2, ShieldCheck, Users } from "lucide-react";
import { CHURCH } from "@/lib/church";

export const metadata: Metadata = { title: "Guia de edição | Área da equipe" };

const sections = [
  { id: "painel", label: "1. Painel" },
  { id: "dados", label: "2. Dados da igreja" },
  { id: "senha", label: "3. Senha admin" },
  { id: "imagens", label: "4. Fotos" },
  { id: "visual", label: "5. Visual" },
  { id: "pix", label: "6. PIX" },
  { id: "publicar", label: "7. Publicar" },
];

export default function GuidePage() {
  return (
    <div className="guide-page">
      <div className="container-wide">
        <a href="/admin" className="guide-back"><ArrowLeft size={14} /> Voltar ao painel</a>
        <p className="eyebrow"><span className="eyebrow-dot" />Área da equipe · {CHURCH.fullName}</p>
        <h1 className="heading" style={{ marginTop: 12, marginBottom: 12 }}>Como editar o site.</h1>
        <p className="body-copy" style={{ maxWidth: 620, marginBottom: 35 }}>Existem dois caminhos: o que muda todo dia você faz no painel; o que muda a identidade do site você ajusta em arquivos de configuração. Esta página não mostra a sua senha.</p>

        <div className="guide-grid">
          <aside className="guide-side" aria-label="Seções do guia">
            <strong>Neste guia</strong>
            {sections.map((section) => <a key={section.id} href={`#${section.id}`}>{section.label}</a>)}
          </aside>

          <div>
            <article className="guide-card" id="painel">
              <span className="guide-badge"><Users size={12} />Sem precisar mexer no código</span>
              <h2>1. O que você edita no painel</h2>
              <p>Acesse <a href="/admin" style={{ color: "#a78037", textDecoration: "underline" }}>/admin</a> e entre com a senha. As abas são:</p>
              <ul>
                <li><strong>Visitas:</strong> pessoas que clicaram em “Sou novo aqui”. Altere o status para <em>Novo interesse → Em contato → Visitou</em>.</li>
                <li><strong>Orações:</strong> pedidos enviados pelo site. Marque como orado/respondido ou exclua. Pedidos privados aparecem só aqui.</li>
                <li><strong>Agenda:</strong> cadastre evento com título, data, horário e categoria. Ele aparece no calendário do site na hora.</li>
                <li><strong>Mensagens:</strong> publique título, referência bíblica, pregador, duração e link do vídeo.</li>
                <li><strong>Inscritos:</strong> contatos do formulário de novidades; você pode copiar todos os e-mails de uma vez.</li>
              </ul>
              <p>Depois de salvar, recarregue a página pública. Os dados vêm do PostgreSQL, não ficam salvos apenas no navegador.</p>
              <p><strong>Horários fixos de culto:</strong> como não recebemos os horários oficiais, eles não foram inventados. Cadastre cada encontro na Agenda ou preencha a lista <code>SERVICES</code> em <code>src/lib/church.ts</code>.</p>
            </article>

            <article className="guide-card" id="dados">
              <span className="guide-badge"><Settings2 size={12} />Um arquivo central</span>
              <h2>2. Nome, endereço e redes sociais</h2>
              <p>Abra <code>src/lib/church.ts</code>. O objeto <code>CHURCH</code> concentra as informações usadas em várias seções. Edite entre as aspas e salve:</p>
              <ul>
                <li><code>name</code> e <code>fullName</code> — nome curto e completo exibidos no site.</li>
                <li><code>tagline</code> — frase que aparece na faixa escura do topo e no rodapé.</li>
                <li><code>address</code>, <code>district</code>, <code>city</code>, <code>cityName</code>, <code>state</code> e <code>cep</code> — endereço e localização.</li>
                <li><code>mapsQuery</code> — texto usado pelo Google Maps; mude se o endereço mudar.</li>
                <li><code>instagram</code>, <code>instagramHandle</code> e <code>reels</code> — links oficiais.</li>
                <li><code>phone</code> e <code>phoneRaw</code> — telefone visível e o mesmo número só com dígitos para o link <code>tel:</code>/WhatsApp.</li>
                <li><code>email</code> e <code>youtube</code> — aparecem no rodapé e nas mensagens <strong>somente se você preencher</strong>.</li>
              </ul>
              <p>Exemplo de preenchimento: <code>phoneRaw: "5521999998888"</code> e <code>phone: "(21) 99999-8888"</code>. Se deixar vazio, nada aparece — não exibimos contato de outra igreja.</p>
            </article>

            <article className="guide-card" id="senha">
              <span className="guide-badge"><KeyRound size={12} />Configuração segura</span>
              <h2>3. Senha do painel administrativo</h2>
              <p>A senha fica no arquivo <code>.env</code>, na linha:</p>
              <p><code>ADMIN_PASSWORD=escolha-uma-senha-forte</code></p>
              <ol>
                <li>Abra <code>.env</code> na raiz do projeto.</li>
                <li>Substitua o valor depois de <code>=</code> por uma senha sua. Não use a mesma de outros serviços.</li>
                <li>Salve e reinicie/publicação do site para a nova senha valer. Na plataforma, use o botão de iniciar prévia; localmente, reinicie o servidor.</li>
                <li>Entre em <a href="/admin" style={{ color: "#a78037", textDecoration: "underline" }}>/admin</a> com a nova senha.</li>
              </ol>
              <p>Se esquecer, repita o processo com outra senha. <strong>Não existe senha padrão de emergência</strong> — isso protege os dados das pessoas. Nunca compartilhe o conteúdo do <code>.env</code> publicamente.</p>
              <p style={{ display: "flex", alignItems: "center", gap: 8 }}><ShieldCheck size={15} /> Após entrar, a sessão fica em um cookie protegido por HttpOnly.</p>
            </article>

            <article className="guide-card" id="imagens">
              <span className="guide-badge"><Camera size={12} />Fotos próprias</span>
              <h2>4. Colocando suas imagens</h2>
              <p>As imagens ficam em <code>public/images/</code>. A forma mais simples de trocar: salve sua foto com o mesmo nome do arquivo atual, mantendo a extensão, e substitua. A página passa a mostrar a nova imagem após recarregar.</p>
              <ul>
                <li><code>worship-wide.webp</code> — foto grande da abertura. Prefira uma imagem horizontal, com o assunto à direita para o texto ficar legível à esquerda.</li>
                <li><code>community.webp</code> — cartão “Gente de verdade”.</li>
                <li><code>word.webp</code> — cartão “Raízes na Palavra”.</li>
                <li><code>singer.webp</code> — cartão “Mais que ouvir” e galeria.</li>
              </ul>
              <p>Se quiser usar outros nomes, coloque o arquivo em <code>public/images/</code> e troque o caminho nos arrays de <code>src/components/Gallery.tsx</code> e <code>src/components/Community.tsx</code> (e no <code>&lt;img&gt;</code> de <code>Hero.tsx</code>). Use JPG ou WebP, otimizados para a web — imagens muito grandes deixam o site lento.</p>
              <p>Use fotos que a igreja tenha direito de publicar. As atuais são ilustrativas e estão identificadas como tal na galeria.</p>
            </article>

            <article className="guide-card" id="visual">
              <span className="guide-badge"><Palette size={12} />Identidade visual</span>
              <h2>5. Cores, fontes e textos</h2>
              <p>Em <code>src/app/globals.css</code>, o bloco <code>@theme</code> define as cores (verde, dourado, creme) e as fontes. Alterar um valor ali muda o site inteiro — por exemplo, <code>--color-gold-500: #c9a65e;</code>.</p>
              <p>Os textos das seções estão nos componentes correspondentes em <code>src/components/</code>: <code>Hero.tsx</code>, <code>Community.tsx</code>, <code>Prayer.tsx</code>, <code>Donate.tsx</code> etc. A marca em forma de árvore fica em <code>Logo.tsx</code>; se receber o logotipo oficial em SVG, dá para trocar por ele.</p>
              <p>As fontes são carregadas em <code>src/app/layout.tsx</code> e o título/descrição que aparecem no Google também ficam lá.</p>
            </article>

            <article className="guide-card" id="pix">
              <span className="guide-badge"><ShieldCheck size={12} />Opcional e protegido</span>
              <h2>6. Contribuições via PIX</h2>
              <p>O QR Code só aparece se duas variáveis forem configuradas no <code>.env</code>:</p>
              <ul>
                <li><code>CHURCH_PIX_KEY</code> — chave PIX oficial da igreja.</li>
                <li><code>CHURCH_PIX_RECEIVER</code> — nome do recebedor que aparecerá no aplicativo bancário.</li>
              </ul>
              <p>Sem isso, o site mostra apenas um convite para confirmar as informações no Instagram oficial. Nunca use dados de outro ministério. Gerar o QR não processa pagamento: o comprovante vem do seu banco.</p>
            </article>

            <article className="guide-card" id="publicar">
              <span className="guide-badge"><Rocket size={12} />Depois de editar</span>
              <h2>7. Salvar, testar e publicar</h2>
              <ol>
                <li>Salve o arquivo alterado.</li>
                <li>Na plataforma, rode a prévia novamente para reconstruir o site. Localmente: <code>npm run build</code> e reinicie o servidor.</li>
                <li>Abra o site no celular e no computador; recarregue com força se a imagem antiga persistir (cache do navegador).</li>
                <li>Teste o formulário alterado e confira em <a href="/admin" style={{ color: "#a78037", textDecoration: "underline" }}>/admin</a> se o dado chegou.</li>
              </ol>
              <p>Se mexer no banco de dados, rode <code>npx drizzle-kit push</code> para aplicar mudanças de estrutura. Não precisa fazer isso para trocar textos, cores ou fotos.</p>
              <p style={{ display: "flex", alignItems: "center", gap: 8 }}><ExternalLink size={14} /> O resumo completo também está no arquivo <code>GUIA_DE_EDICAO.md</code> do projeto.</p>
            </article>
          </div>
        </div>
      </div>
    </div>
  );
}
