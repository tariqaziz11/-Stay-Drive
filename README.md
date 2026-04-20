# Cloudflare Workers Full-Stack App Template

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/tariqaziz11/-Stay-Drive)

A production-ready full-stack application template built on Cloudflare Workers, featuring a React frontend with Tailwind CSS & shadcn/ui, Convex backend for real-time data and auth, file storage, and seamless deployment to Cloudflare's global edge network.

## Features

- **Edge-Optimized Frontend**: React 18 with Vite, React Router, and Hono routing on Cloudflare Workers.
- **Convex Backend**: Real-time queries/mutations, authentication (email/password with OTP verification, anonymous), and file storage.
- **Modern UI**: shadcn/ui components, Tailwind CSS with custom themes, dark mode, sidebar layout.
- **Authentication**: Secure email OTP flows for sign-up, sign-in, password reset, with anonymous access.
- **File Management**: Upload, list, download, and delete user files with Convex storage.
- **Developer Experience**: Hot reload, TypeScript end-to-end, Bun-powered workflows, error reporting.
- **Responsive Design**: Mobile-first, with floating animations, gradients, and glassmorphism effects.
- **Production-Ready**: CORS, logging, health checks, client error reporting, and atomic database operations.

## Tech Stack

- **Frontend**: React 18, Vite, React Router, Tailwind CSS, shadcn/ui, Lucide icons, Sonner toasts, Framer Motion.
- **Backend**: Convex (queries, mutations, auth, storage), Hono (API routing).
- **Deployment**: Cloudflare Workers, Wrangler.
- **Dev Tools**: Bun, TypeScript, ESLint, Convex CLI.
- **Libraries**: Zustand, Immer, TanStack Query, Zod validation.

## Quick Start

### Prerequisites

- [Bun](https://bun.sh/) installed (`curl -fsSL https://bun.sh/install | bash`).
- [Cloudflare account](https://dash.cloudflare.com/) with Workers enabled.
- [Convex account](https://dashboard.convex.dev/) (free tier available).
- Environment variables: Set `VITE_CONVEX_URL` (from Convex dashboard), `ANDROMO_SMTP_URL`, `ANDROMO_SMTP_API_KEY` (for email OTP).

### Installation

1. Clone the repository:
   ```
   git clone <your-repo-url>
   cd voya-rentals-6healry75wcafg96yp16h
   ```

2. Install dependencies:
   ```
   bun install
   ```

3. Deploy backend (Convex):
   ```
   bun run backend:deploy
   ```
   - Copy the generated `VITE_CONVEX_URL` from the Convex dashboard.
   - Add email SMTP env vars to Convex dashboard if needed.

4. Generate Worker types:
   ```
   bun run cf-typegen
   ```

### Development

1. Start the development server:
   ```
   bun dev
   ```
   - Frontend: http://localhost:3000 (or `$PORT`).
   - Backend: Convex dev server runs automatically.

2. Edit files in `src/`, `convex/`, `worker/userRoutes.ts`.
   - Frontend hot-reloads via Vite.
   - Backend syncs via `npx convex dev`.

3. Common workflows:
   ```
   bun run lint     # Lint code
   bun run preview  # Preview production build
   ```

### Usage Examples

- **API Routes**: Add to `worker/userRoutes.ts` (e.g., `/api/test`).
- **Convex Functions**: Add queries/mutations in `convex/` (e.g., `files.ts`).
- **File Upload**: Use `api.files.generateUploadUrl`, `api.files.saveFileMetadata`.
- **Auth**: Integrated `<SignInForm />` and `<SignOutButton />`.
- **UI Components**: Import shadcn/ui from `@/components/ui/*`.

Example file upload flow (React):
```tsx
const { data: url } = useMutation(api.files.generateUploadUrl);
const { data: files } = useQuery(api.files.listFiles);
```

## Deployment

1. Build and deploy backend:
   ```
   bun run backend:deploy
   ```

2. Build and deploy to Cloudflare Workers:
   ```
   bun run deploy
   ```
   - Requires `wrangler login` and binding `ASSETS` in `wrangler.jsonc`.
   - Custom domain: Update `wrangler.jsonc` and deploy.

3. Set production env vars in Cloudflare dashboard:
   - `VITE_CONVEX_URL`
   - SMTP vars for Convex (linked deployment).

For one-click deployment:

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/tariqaziz11/-Stay-Drive)

## Project Structure

```
├── convex/          # Backend: Schema, auth, files, queries/mutations
├── src/             # Frontend: React app, components, pages
├── worker/          # Cloudflare Workers: Hono API routes
├── shared/          # Shared types/utils
└── package.json     # Bun scripts, deps
```

## Contributing

1. Fork and clone.
2. Install deps: `bun install`.
3. Make changes, lint: `bun run lint`.
4. Test locally: `bun dev`.
5. Submit PR.

## License

MIT License. See [LICENSE](LICENSE) for details.

---

Built with ❤️ using Cloudflare Workers, Convex, and modern React patterns. Questions? Open an issue!