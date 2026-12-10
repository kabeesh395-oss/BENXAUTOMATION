const tools = [
  ["create_shorts_blueprint", "Timed structure for YouTube Shorts, Reels, TikTok, and other short-form video."],
  ["create_longform_blueprint", "Chapter plan and production structure for longer videos."],
  ["estimate_script_runtime", "Spoken runtime estimate from script length and pace."],
  ["create_multilingual_adaptation_brief", "Localization guidance for a target language and audience."],
  ["build_publish_checklist", "Pre-publication checks for assets, disclosures, accessibility, and platform readiness."],
];

export default function Home() {
  return (
    <main className="shell">
      <nav className="nav"><a className="brand" href="/">BENX<span>AI</span></a><a className="nav-link" href="/llms.txt">For AI agents ↗</a></nav>
      <section className="hero">
        <p className="eyebrow">INDEPENDENT CREATOR TOOLKIT · MCP SERVER</p>
        <h1>Make every video<br/><em>intentional.</em></h1>
        <p className="intro">BENX AI gives AI assistants and creators practical tools to plan video content, estimate script timing, localize ideas, and check publishing readiness.</p>
        <div className="actions"><a className="primary" href="#tools">Explore tools <span>↓</span></a><a className="secondary" href="https://github.com/kabeesh395-oss/BENXAUTOMATION/tree/feat/benx-ai-standalone-mcp/benx-ai-mcp">Open source ↗</a></div>
        <div className="endpoint"><span className="pulse"/> MCP ENDPOINT <code>/api/mcp</code><span className="transport">STREAMABLE HTTP</span></div>
      </section>
      <section className="tools" id="tools">
        <div className="section-head"><p className="eyebrow">CAPABILITIES</p><h2>Five tools. One workflow.</h2></div>
        <div className="tool-grid">{tools.map(([name, description], i) => <article className="tool" key={name}><span className="tool-num">0{i + 1}</span><h3>{name}</h3><p>{description}</p><span className="tag">READ-ONLY · STATELESS</span></article>)}</div>
      </section>
      <section className="honesty"><p className="eyebrow">CLEAR BY DESIGN</p><h2>Planning, not pretend automation.</h2><p>This release does not render videos, connect social accounts, upload or publish content, save drafts, translate content itself, or independently verify factual claims and media rights. Outputs are planning aids; review them before use.</p></section>
      <footer><a className="brand" href="/">BENX<span>AI</span></a><p>Built for creators. Available to AI agents.</p><div><a href="/connect">Connect</a><a href="/privacy">Privacy</a><a href="/terms">Terms</a><a href="/support">Support</a><a href="/llms.txt">llms.txt</a></div></footer>
    </main>
  );
}
