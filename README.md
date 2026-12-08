# LC Visia Digital — Site Institucional estático (HTML, CSS e JavaScript)

## O que tem na pasta

```
index.html                                  Home
prestacao-de-servico-internacional/         Brasileiros no exterior (mesmo endereço de hoje)
blog/                                       Índice do blog (com filtro por categoria)
criacao-de-sites-para-home-care/            Sites para Home Care (6 sites modelo + pacotes)
seo-para-dentistas/                         \
site-responsivo-para-empresas/               |
toda-empresa-precisa-de-um-site/             |  7 artigos, com os mesmos endereços
como-conseguir-mais-avaliacoes-no-google/    |  que já existem no site atual
landing-page-para-negocios-locais/           |
google-maps-para-empresas/                   |
empresa-nao-aparece-no-google-maps/         /
404.html                                    Página de erro
style.css  internacional.css  homecare.css  script.js     CSS e JavaScript separados
sitemap.xml  robots.txt                     SEO
_redirects  _headers                        Cloudflare Pages
vercel.json                                 Vercel
assets/                                     Logo, ícones, fotos da equipe, imagens do blog, og-image.png
```

## Publicar na Cloudflare Pages (teste primeiro)

1. Painel da Cloudflare → **Workers & Pages** → **Create** → **Pages** → **Upload assets**.
2. Dê um nome ao projeto (ex.: `lcvisiadigital`) e envie **a pasta inteira** (ou o .zip).
3. Abra o endereço `*.pages.dev` e confira home, blog e página internacional.

## Publicar na Vercel (teste)

A Vercel não aceita arrastar pasta pelo painel. Duas opções: subir a pasta para um repositório no GitHub e importar na Vercel (**Framework Preset: Other**, sem build), ou rodar `npx vercel` dentro da pasta. O `vercel.json` já traz redirecionamentos e cabeçalhos.

## Passar o domínio da HostGator para a Cloudflare

**Antes de tudo, cuidado com o e-mail.** Se o `contato@lcvisiadigital.com.br` está hospedado na HostGator, os registros de e-mail (MX, SPF, DKIM) precisam ser copiados para a Cloudflare, senão o e-mail para de funcionar.

1. Na Cloudflare: **Add a site** → `lcvisiadigital.com.br` → plano Free. Ela tenta importar os registros DNS atuais. **Confira um a um**, principalmente MX e TXT.
2. No projeto do Pages: **Custom domains** → adicione `lcvisiadigital.com.br` e `www.lcvisiadigital.com.br`.
3. Redirecione o `www` para o domínio sem `www` (Cloudflare → **Rules → Redirect Rules**, 301). Na Vercel isso já está no `vercel.json`.
4. No **Registro.br** → seu domínio → **Alterar servidores DNS** → coloque os dois nameservers que a Cloudflare indicou.
5. A propagação leva de minutos a algumas horas. Só cancele ou desligue a HostGator depois que o site novo e o e-mail estiverem funcionando.

**Atenção:** quando o DNS apontar para a Cloudflare, o WordPress da HostGator sai do ar. O blog novo já está neste pacote, com os mesmos endereços.

## Depois de publicar (Google)

1. **Google Search Console** → adicione `https://lcvisiadigital.com.br` → **Sitemaps** → envie `sitemap.xml`.
2. Em **Inspeção de URL**, peça a indexação de: home, `/prestacao-de-servico-internacional/` e `/blog/`.
3. Mantenha o **Perfil da Empresa** do Google com o mesmo nome, telefone e site (`https://lcvisiadigital.com.br`).
4. Se usava Site Kit/Analytics no WordPress, o código de acompanhamento precisa ser adicionado de novo no `<head>`.

## O que mudou em relação ao site anterior

- **Avaliação Gratuita saiu.** Todos os botões agora dizem **Solicitar Avaliação** e abrem o WhatsApp com uma mensagem pronta. A página `/avaliacao-gratuita/` foi removida e redireciona para a home (301). O formulário dessa página foi junto; se quiser, ele volta como seção.
- **Página internacional redesenhada**: mesmo visual da home, sem o relógio de fuso horário, com seções por país, tipos de negócio, FAQ e dados estruturados.
- **SEO**: título e descrição em todas as páginas, canonical, Open Graph, Schema.org (organização, serviço, FAQ, artigos, breadcrumbs), `sitemap.xml`, `robots.txt`, imagem de compartilhamento.
- **Blog**: 7 artigos com os mesmos endereços, categorias e datas. Os textos são novos, escritos para este pacote.
- **Correções de texto na home**: "Conteúdo & Para Google Empresa" virou "Conteúdo & Posts para o Google Empresa", e um parêntese sobrando foi removido.
- **Página Home Care** incluída, sem "diagnóstico gratuito": o botão final é Solicitar Avaliação.
- **Novas seções na home**: "Brasileiros no exterior" e "Últimos artigos".

## Pendências e pontos para você confirmar

- **Página de Home Care**: recriada a partir dos prints que você enviou (não veio o arquivo original), então confira textos e preços. Os 6 sites modelo abrem em `*.evocequemfaz.com`. **Atenção:** os próprios sites modelo ainda dizem "avaliação gratuita" / "sem compromisso" (Bem Cuidado, Acolher Care, Acolher Bem); isso precisa ser trocado na origem deles.
- **Números de marketing**: mantive "0 letras miúdas", que já estava no site anterior. Tirei "24h de primeira resposta" e "5+ países atendidos".
- **Preço no blog**: o artigo de landing page cita a landing page avulsa por R$ 497. Se mudar o preço na home, mude lá também.
- **Imagem repetida**: as duas imagens "landing-page-para-negocios-locais" enviadas eram idênticas, então uso uma só.

## Google Analytics e LGPD

- O Google Analytics 4 (`G-84VEXQNQ3C`) está configurado em `script.js` e **só carrega depois que a pessoa clica em Aceitar** no aviso de privacidade. Se recusar, nenhum cookie de medição é instalado.
- A página `/politica-de-privacidade/` foi criada (link no rodapé, junto com "Cookies" para mudar a escolha). Leia o texto e ajuste se necessário; não inclui CNPJ, adicione se quiser.
- No Analytics, o aviso "coleta de dados não está ativa" some depois que o site novo estiver no ar e alguém aceitar os cookies. Teste com a aba anônima, clicando em Aceitar, e veja em **Relatórios → Tempo real**.
