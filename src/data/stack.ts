/**
 * The technology stack. The page draws it as five layers (Stack.astro) and names only the main
 * technologies of each; layer titles live in the i18n files (`stack.layers`). The full list goes
 * into the structured data (src/lib/seo.ts). Keep public/llms.txt in step with it.
 */
export type StackLayer = "frontend" | "backend" | "data" | "ai" | "cloud";

/** From the top sheet of the drawing to the bottom one. */
export const LAYERS: { id: StackLayer; items: string[] }[] = [
  { id: "frontend", items: ["TypeScript", "Vue", "Nuxt", "React", "Angular"] },
  { id: "backend", items: ["Node.js", "Python", "Spring Boot"] },
  { id: "data", items: ["PostgreSQL", "MongoDB", "Redis/Valkey"] },
  { id: "ai", items: ["Anthropic", "OpenAI", "Vertex AI", "PyTorch"] },
  { id: "cloud", items: ["Azure", "Google Cloud", "AWS", "Kubernetes", "Terraform"] }
];

/** Everything we work with. */
export const TECHNOLOGIES = [
  "TypeScript", "Vue", "Nuxt", "React", "Next.js", "Angular", "Astro", "Tailwind CSS", "Three.js",
  "Node.js", "Python", "Spring Boot", "Flask",
  "PostgreSQL", "MongoDB", "MySQL", "Redis/Valkey",
  "Google Cloud", "AWS", "Azure", "Cloudflare", "Firebase", "Supabase",
  "Docker", "Kubernetes", "Helm", "Argo CD", "Terraform", "GitHub Actions",
  "Playwright", "Datadog", "Grafana",
  "Anthropic", "OpenAI", "Vertex AI", "Langfuse",
  "TensorFlow", "PyTorch", "OpenCV", "FFmpeg"
];
