# Portfólio — Pedro Lisboa

Portfólio pessoal com trajetória, habilidades, projetos, conquistas e certificados.

## Tecnologias

- TanStack Start
- React
- TypeScript
- Tailwind CSS

## Rodar no computador

Instale o [Bun](https://bun.sh/) e, dentro da pasta do projeto, execute:

```sh
bun install
bun run dev
```

Abra o endereço local mostrado no terminal.

## Publicar na Vercel pelo GitHub

1. No Lovable, abra **Project Settings → Git** e conecte o GitHub. Isso cria um repositório privado com o código do portfólio.
2. Na [Vercel](https://vercel.com/), entre com o mesmo GitHub e clique em **Add New → Project**.
3. Selecione o repositório do portfólio e clique em **Import**.
4. Mantenha as configurações automáticas. Se a Vercel pedir os comandos, use **Install Command**: `bun install` e **Build Command**: `bun run build`. Não é necessário preencher uma pasta de saída.
5. Clique em **Deploy**.

O arquivo `vite.config.ts` detecta o ambiente da Vercel e gera automaticamente o formato de publicação esperado por ela. O preview e a publicação no Lovable continuam usando a configuração original.

Depois do primeiro deploy, novos commits enviados ao repositório conectado podem gerar novas publicações automáticas na Vercel.
