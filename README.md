# Catalogo de Paises

Aplicacao web em Next.js que consome a REST Countries API e permite explorar
paises com filtros por nome, continente e idioma.

## Rodando localmente

1. Instale as dependencias:

```bash
npm install
```

2. Inicie o servidor de desenvolvimento:

```bash
npm run dev
```

3. Acesse [http://localhost:3000](http://localhost:3000).

## Decisoes tecnicas

- Next.js App Router com TypeScript para organizacao das rotas e tipagem.
- TailwindCSS para estilizacao rapida e responsiva.
- Dados consumidos da REST Countries API v3.1 com uso de `translations.por`
  quando disponivel.
- Filtros executados no client-side para busca instantanea.

## Deploy

- Link do deploy: N/A
