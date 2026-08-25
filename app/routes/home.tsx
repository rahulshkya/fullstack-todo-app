import type { Route } from "./+types/home";

// App is a JavaScript module without TypeScript declarations.
// @ts-expect-error App.jsx does not provide a declaration file.
import App from "../App.jsx";
export function meta({}: Route.MetaArgs) {
  return [
    { title: "New React Router App" },
    { name: "description", content: "Welcome to React Router!" },
  ];
}

export default function Home() {
  return <App />;
}