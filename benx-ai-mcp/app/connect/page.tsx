import manifest from "../../server.json";

const endpoint = manifest.remotes[0].url;

export default function Connect() {
  return (
    <main className="shell" style={{ paddingTop: 56, paddingBottom: 100 }}>
      <nav className="nav"><a className="brand" href="/">BENX<span>AI</span></a><a className="nav-link" href="/">Home ↗</a></nav>
      <section className="hero" style={{ minHeight: "auto", paddingTop: 64, paddingBottom: 40 }}>
        <p className="eyebrow">CONNECT YOUR AI CLIENT</p>
        <h1>One endpoint.<br/><em>Five creator tools.</em></h1>
        <p className="intro">BENX AI is a public, stateless MCP server using Streamable HTTP. It does not require sign-in.</p>
        <div className="endpoint"><span className="pulse"/> MCP ENDPOINT <code>{endpoint}</code></div>
      </section>
      <section className="tools">
        <div className="section-head"><p className="eyebrow">SUPPORTED SETUP GUIDES</p><h2>Connect in a few steps.</h2></div>
        <div className="tool-grid">
          <article className="tool"><span className="tool-num">01</span><h3>Claude</h3><p>Open Customize → Connectors → Add custom connector. Name it BENX AI, paste the endpoint, and choose No sign-in.</p><a href="https://support.claude.com/en/articles/11175166-get-started-with-custom-connectors-using-remote-mcp">Official Claude instructions ↗</a></article>
          <article className="tool"><span className="tool-num">02</span><h3>VS Code / Copilot</h3><p>Run MCP: Add Server, choose HTTP, enter the endpoint, and save it to your user profile or workspace.</p><a href="https://code.visualstudio.com/docs/agent-customization/mcp-servers">Official VS Code instructions ↗</a></article>
          <article className="tool"><span className="tool-num">03</span><h3>ChatGPT / Codex</h3><p>The public Plugins Directory listing requires OpenAI review and publication. Until then, use a custom MCP connection where Developer Mode is available.</p><a href="https://developers.openai.com/plugins/deploy/submission">OpenAI submission guide ↗</a></article>
          <article className="tool"><span className="tool-num">04</span><h3>MCP Registry</h3><p>BENX AI is published as <code>io.github.kabeesh395-oss/benx-ai</code>, version {manifest.version}. Search that exact name in the official registry.</p><a href="https://registry.modelcontextprotocol.io/">Open Official MCP Registry ↗</a></article>
          <article className="tool"><span className="tool-num">05</span><h3>GitHub MCP Registry</h3><p>GitHub's own directory is curated separately. The onboarding request is prepared; GitHub must approve the listing.</p><a href="https://github.com/github/github-mcp-server/discussions/1257">GitHub onboarding discussion ↗</a></article>
        </div>
      </section>
      <section className="honesty"><p className="eyebrow">DATA & CAPABILITY</p><h2>Read-only planning tools.</h2><p>BENX AI does not store drafts or create accounts. It does not render videos, translate supplied content, connect social accounts, upload or publish content, or independently verify facts or media rights. Do not submit sensitive or confidential information.</p></section>
      <footer><a className="brand" href="/">BENX<span>AI</span></a><p>Built for creators. Available to MCP-compatible AI clients.</p><div><a href="/privacy">Privacy</a><a href="/terms">Terms</a><a href="/support">Support</a><a href="/llms.txt">llms.txt</a></div></footer>
    </main>
  );
}
