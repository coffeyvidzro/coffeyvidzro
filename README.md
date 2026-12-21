# Coffey Vidzro

I'm a product engineer and founder of [Kegryn](https://github.com/kegryn/kegryn). My work focuses on product engineering, distributed systems, telecommunications, and AI infrastructure.

Kegryn is a carrier-grade runtime and zero-trust identity platform for deploying autonomous voice agents. It eliminates standing credentials by verifying live call state and minting ephemeral, single-task tokens on every tool invocation.

[Website](https://vidzro.com) · [About](https://vidzro.com/about) · [Writing](https://vidzro.com/writing) · [LinkedIn](https://www.linkedin.com/in/coffeyvidzro)

## Personal website

This repository contains the source code for [vidzro.com](https://vidzro.com).

## Development

This site uses Astro, TypeScript, MDX, Bun, and Cloudflare Workers.

```sh
bun install
bun run dev
```

To validate the project:

```sh
bun run check
bun run build
```

## Pages

- `/`: Introduction
- `/about`: Background
- `/now`: Current focus
- `/uses`: Tools and technologies
- `/writing`: Articles and notes

Articles are authored in `src/content/writing` and exposed through the writing index, RSS feed, and sitemap.

## License

MIT. See [LICENSE](LICENSE) for applicable copyright notices.
