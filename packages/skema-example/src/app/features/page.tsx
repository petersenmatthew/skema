import { DocsShell } from "@/components/docs/shell"
import { CodeBlock } from "@/components/docs/code-block"

export default function FeaturesPage() {
  return (
    <DocsShell>
      <h1>Features</h1>

      <h2>Tools</h2>
      <ul>
        <li><strong>Select</strong>: click an element to target it.</li>
        <li><strong>Lasso</strong>: circle several elements at once.</li>
        <li><strong>Draw</strong>: sketch a new element or show where something should go.</li>
        <li><strong>Erase</strong>: remove marks. While drawing, scribble over a mark to delete it.</li>
      </ul>

      <h2>Revert</h2>
      <p>
        Skema snapshots your repo with git before each change. Revert any annotation without touching the
        others.
      </p>

      <h2>CLI mode</h2>
      <p>The default. Skema runs Gemini CLI or Claude Code and applies the edit right away.</p>
      <CodeBlock code="npx skema-core --provider claude" />

      <h2>MCP mode</h2>
      <p>
        Skema queues annotations for Cursor, Claude Desktop, or any MCP client. Switch to MCP in the settings
        panel, then add the server to your agent:
      </p>
      <CodeBlock
        code={`{
  "mcpServers": {
    "skema": { "command": "npx", "args": ["skema-mcp"] }
  }
}`}
      />
      <p>Then ask your agent to process the pending Skema annotations.</p>

      <h2>Daemon options</h2>
      <CodeBlock
        code={`npx skema-core --port 8080     # default 9999
npx skema-core --dir ./app     # project directory
npx skema-core --mcp           # run as an MCP server`}
      />
    </DocsShell>
  )
}
