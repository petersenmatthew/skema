import Link from "next/link"
import { DocsShell } from "@/components/docs/shell"
import { CodeBlock } from "@/components/docs/code-block"
import { Kbd } from "@/components/docs/kbd"

export default function OverviewPage() {
  return (
    <DocsShell>
      <h1>Draw on your site. Your agent writes the code.</h1>
      <p className="mt-3">
        Skema is a drawing overlay for React apps in development. Select an element or sketch a change,
        add a note, and Gemini or Claude edits your code.
      </p>
      <CodeBlock code="npm install skema-core" />

      <h2>How it works</h2>
      <ol>
        <li>
          Press <Kbd keys={["⌘", "⇧", "E"]} /> to open the overlay.
        </li>
        <li>Click, lasso, or draw on the page.</li>
        <li>Add a note, like &ldquo;make this bigger.&rdquo;</li>
        <li>Your agent edits the code. Revert any change with one click.</li>
      </ol>

      <h2>Try it</h2>
      <p>
        Skema is running on this page. Press <Kbd keys={["⌘", "⇧", "E"]} /> and draw on anything. To apply
        changes, <Link href="/install">install it</Link> in your own project.
      </p>

      <h2>What your agent gets</h2>
      <ul>
        <li>A CSS selector and DOM path for each element</li>
        <li>Your drawing, described by a vision model</li>
        <li>Your note</li>
      </ul>
      <p className="mt-3">
        Pointing beats describing. &ldquo;The blue button in the sidebar&rdquo; becomes{" "}
        <code>aside &gt; button.primary</code>.
      </p>
    </DocsShell>
  )
}
