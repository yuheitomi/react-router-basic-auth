# React Router Basic Authentication Example

A complete example demonstrating how to implement Basic Authentication in a React Router v7 application with server-side rendering and Vercel deployment.

## Features

- 🔐 **Basic Authentication** - HTTP Basic Auth implementation
- 🚀 **Server-side rendering** - SSR with React Router v7
- ⚡️ **Hot Module Replacement** - Development HMR
- 📦 **Asset optimization** - Bundling and optimization
- 🔒 **TypeScript** - Full type safety
- 🎨 **TailwindCSS** - Utility-first styling
- 📖 [React Router docs](https://reactrouter.com/)

## How Basic Authentication Works

This application implements HTTP Basic Authentication using two key components:

### 1. Server Response Headers (`entry.server.tsx`)

```typescript
// Set WWW-Authenticate header for browser login prompt
response.headers.set(
  "WWW-Authenticate",
  "Basic realm='React Router Basic Auth Demo'",
);
```

This file handles the server-side response and sets the `WWW-Authenticate` header, which triggers the browser's native login prompt.

### 2. Request Validation (`routes/layout.tsx`)

```typescript
const isAuthorized = (request: Request) => {
  const header = request.headers.get("Authorization");
  if (!header) return false;

  const base64 = header.replace("Basic ", "");
  const [username, password] = Buffer.from(base64, "base64")
    .toString()
    .split(":");

  return username === "admin" && password === "password";
};

export async function loader({ request }: Route.LoaderArgs) {
  if (!isAuthorized(request)) {
    console.log("Unauthorized");
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }
}
```

The layout loader validates incoming requests by:
- Extracting the `Authorization` header
- Decoding the Base64 encoded credentials
- Validating username/password combination
- Returning 401 status for unauthorized requests

## Default Credentials

- **Username:** `admin`
- **Password:** `password`

## Getting Started

### Installation

Install dependencies:

```bash
npm install
```

### Development

Start the development server:

```bash
npm run dev
```

Your application will be available at `http://localhost:5173`.

## Building for Production

Create a production build:

```bash
npm run build
```

## Deployment

### Vercel Deployment

This application is configured for Vercel deployment using `@vercel/react-router`:

1. **Automatic Deployment**: Connect your GitHub repository to Vercel
2. **Build Settings**: The `entry.server.tsx` file handles server-side rendering for Vercel
3. **Authentication**: Basic Auth works out-of-the-box with Vercel's serverless functions

### Manual Deployment

Deploy the built application to any Node.js hosting platform:

```bash
npm run start
```

The built application structure:

```
├── build/
│   ├── client/    # Static assets
│   └── server/    # Server-side code (index.js)
├── package.json
└── [lock file]
```

## Project Structure

```
app/
├── entry.server.tsx      # Server entry point (Vercel)
├── root.tsx             # Root component
├── routes/
│   ├── layout.tsx       # Authentication validation
│   ├── home.tsx         # Public home page
│   └── admin/
│       └── page.tsx     # Protected admin page
└── welcome/             # Welcome component
```

## Security Notes

- **HTTPS Only**: Always use HTTPS in production to encrypt credentials in transit
- **Credential Management**: In a real application, store credentials securely (environment variables, database)
- **Rate Limiting**: Consider implementing rate limiting for authentication attempts
- **Session Management**: Basic Auth is stateless - consider JWT or sessions for more complex auth flows

## Customization

### Changing Credentials

Update the `isAuthorized` function in `app/routes/layout.tsx`:

```typescript
return username === "your-username" && password === "your-secure-password";
```

### Multiple Users

Extend the validation to support multiple users:

```typescript
const users = {
  admin: "admin-password",
  user: "user-password",
};

return users[username] === password;
```

### Protected Routes

The current implementation protects all routes under the layout. To create public routes:

1. Move the auth logic to specific route loaders
2. Create separate layouts for public and protected sections

## Thanks to

This implementation was inspired by the excellent article by Coji Mizoguchi:

**"[Remix on Vercel で無料で Basic 認証を全体にかける方法](https://zenn.dev/coji/articles/413cb473d80e4f)"**

The approach of using `entry.server.tsx` for setting the `WWW-Authenticate` header combined with loader-based validation in the layout component provided the foundation for this React Router v7 implementation.

---

Built with ❤️ using React Router.
