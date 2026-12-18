import { DocsShell } from "@/components/docs/shell"
import { CodeBlock } from "@/components/docs/code-block"
import { Kbd } from "@/components/docs/kbd"

const shortcuts: Array<[string, string[]]> = [
  ["Toggle overlay", ["⌘", "⇧", "E"]],
  ["Select", ["S"]],
  ["Draw", ["D"]],
  ["Lasso", ["L"]],
  ["Erase", ["E"]],
  ["Cancel", ["Esc"]],
]

export default function InstallPage() {
  return (
    <DocsShell>
      <h1>Install</h1>
      <p className="mt-3">Requires React 19. Works with Next.js, Vite, and Remix.</p>

      <h2>1. Add the package</h2>
      <CodeBlock code="npm install skema-core" />

      <h2>2. Configure</h2>
      <CodeBlock code="npx skema-core init" />
      <p>
        Detects your framework, turns off <code>StrictMode</code>, and sets <code>transpilePackages</code> for
        Next.js.
      </p>

      <h2>3. Render it</h2>
      <CodeBlock
        code={`import { Skema } from "skema-core"

{process.env.NODE_ENV === "development" && <Skema />}`}
      />

      <h2>4. Start the daemon</h2>
      <CodeBlock code="npx skema-core" />
      <p>
        Run it in a second terminal. It needs{" "}
        <a href="https://github.com/google-gemini/gemini-cli">Gemini CLI</a> or{" "}
        <a href="https://docs.anthropic.com/en/docs/claude-code">Claude Code</a> installed and signed in.
      </p>

      <h2>Shortcuts</h2>
      <div className="divide-y divide-border">
        {shortcuts.map(([label, keys]) => (
          <div key={label} className="flex items-center justify-between py-2">
            <span>{label}</span>
            <Kbd keys={keys} />
          </div>
        ))}
      </div>
    </DocsShell>
  )
}
