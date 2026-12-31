# Calculadora de Taxas

Aplicação pra calcular taxas.

## Começando 

1. Crie um repositório a partir deste template usando **Use this template**.
2. Altere o nome e a descrição em `index.html` e `manifest.json`.
3. Personalize o conteúdo de `index.html`.
4. Implemente a funcionalidade do aplicativo em `app.js`.
5. Substitua `icon.svg` pelo ícone do projeto.
6. Em **Settings → Pages**, selecione **GitHub Actions** como fonte de publicação.

O workflow publica automaticamente cada atualização enviada à branch `main`.

## Estrutura

- `index.html`: estrutura semântica da aplicação.
- `app.js`: ponto de entrada do JavaScript e registro do service worker.
- `manifest.json`: metadados usados na instalação como PWA.
- `icon.svg`: ícone do aplicativo; os PNGs para instalação são gerados a partir dele no build.
- `package.json`: dependências e comando de build.
- `workbox-config.cjs`: estratégias e regras de cache do Workbox.
- `scripts/prepare-build.cjs`: prepara os arquivos estáticos e os ícones em `dist/`.
- `.github/workflows/deploy.yml`: build e publicação no GitHub Pages.
- `.github/workflows/validate.yml`: instalação e build em pull requests, sem publicar.

O diretório `dist/` e o arquivo `sw.js` são gerados durante o build; não precisam ser mantidos no repositório.

## Estilos

O template carrega o MVP.css diretamente do GitHub Pages:

`https://jerryl4b.github.io/mvp/mvp.css`

O atributo `color-mode="user"` permite que o tema claro/escuro acompanhe a preferência do sistema. Não é necessário criar um arquivo CSS local para começar.

O Workbox aplica `StaleWhileRevalidate` ao MVP.css: usa a cópia em cache imediatamente e verifica atualizações em segundo plano. Na primeira visita com conexão, o `app.js` busca o CSS novamente para que ele já fique disponível offline.

## Ícones

O build gera, a partir de `icon.svg`, os PNGs de 192 e 512 px (este também usado como *maskable*) e o `apple-touch-icon` usado no iOS. Use um SVG quadrado, com o fundo totalmente preenchido e sem cantos arredondados (o celular os arredonda), e mantenha o desenho principal dentro de um círculo central com 80% da largura, para que não seja cortado no Android.

## Build local

Requer Node.js 22 ou superior.

```sh
npm ci
npm run build
```

O comando gera a pasta `dist/`, pronta para publicação. O `package-lock.json` é versionado para fixar também as dependências transitivas. Use `npm install` apenas ao alterar dependências.

## Cache e funcionamento offline

O Workbox gera o Service Worker durante o build:

- **Precache:** armazena os arquivos estáticos do aplicativo durante a instalação/atualização.
- **Navegação:** usa `index.html` como fallback offline para rotas do aplicativo.
- **MVP.css:** usa `StaleWhileRevalidate` para atualizar o CSS externo sem bloquear a exibição da cópia armazenada.
- **Limpeza:** remove caches de precache obsoletos gerenciados pelo Workbox.

O identificador de cache é derivado de `GITHUB_REPOSITORY` durante a publicação, isolando os aplicativos mesmo quando compartilham o domínio `jerryl4b.github.io`. Em builds locais, usa o nome da pasta do projeto.

## Personalização do cache

Edite `workbox-config.cjs` para incluir recursos externos ou alterar estratégias. O Workbox oferece, entre outras, `CacheFirst`, `NetworkFirst` e `StaleWhileRevalidate`.

## Licença

Este template mantém a licença MIT do repositório.
