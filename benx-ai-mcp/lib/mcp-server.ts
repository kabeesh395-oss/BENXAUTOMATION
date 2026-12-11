import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import { buildShortsTimeline, clamp, estimateRuntime } from "./blueprints";

const resultSchema = z.object({ result: z.string(), notes: z.array(z.string()) });
function result(text: string, notes: string[] = []) {
  const structuredContent = { result: text, notes };
  return {
    content: [{ type: "text" as const, text: JSON.stringify(structuredContent) }],
    structuredContent,
  };
}

export function createBenxMcpServer() {
  const server = new McpServer({ name: "BENX AI", version: "1.0.3" });

  server.registerTool("create_shorts_blueprint", {
    title: "Create a Shorts blueprint",
    description: "Build a timestamped production outline for a 15–180 second vertical video. Use it when a creator needs a structured hook, context, core value, payoff, and call to action. Returns segment timings and practical production notes; it does not write a complete script, render a video, upload content, or verify factual claims.",
    inputSchema: {
      topic: z.string().min(8).max(1200).describe("Video subject or idea to structure. Provide 8–1,200 characters."),
      audience: z.string().min(2).max(240).describe("Intended viewer group, including relevant knowledge level or interests (2–240 characters)."),
      objective: z.string().min(2).max(240).describe("Primary outcome for the video, such as explain, teach, entertain, or drive an action (2–240 characters)."),
      duration_seconds: z.number().int().min(15).max(180).describe("Target video duration in whole seconds; allowed range is 15–180."),
      tone: z.string().min(2).max(100).describe("Desired delivery style, such as energetic, educational, conversational, or documentary (2–100 characters)."),
      platform: z.enum(["youtube_shorts", "instagram_reels", "tiktok", "other"]).describe("Destination format: youtube_shorts, instagram_reels, tiktok, or other."),
    },
    outputSchema: resultSchema,
    annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false, destructiveHint: false },
  }, async ({ topic, audience, objective, duration_seconds, tone, platform }) => {
    const duration = clamp(duration_seconds, 15, 180);
    const timeline = buildShortsTimeline(duration, [
      { name: "Hook", share: .12, purpose: "Open with a specific curiosity gap or outcome." },
      { name: "Context", share: .16, purpose: "Establish why the viewer should care." },
      { name: "Core value", share: .46, purpose: "Deliver the key explanation, demonstration, or story." },
      { name: "Payoff", share: .16, purpose: "Resolve the opening promise with a concrete takeaway." },
      { name: "Call to action", share: .10, purpose: "Offer one relevant next step; avoid engagement bait." },
    ]);
    const lines = timeline.map((b) => `${b.start}-${b.end}s | ${b.name}: ${b.purpose}`).join("\n");
    return result(`SHORT-FORM BLUEPRINT\nPlatform: ${platform}\nTopic: ${topic}\nAudience: ${audience}\nObjective: ${objective}\nTone: ${tone}\nTarget duration: ${duration}s\n\nTIMELINE\n${lines}\n\nPRODUCTION NOTES\n- Write for spoken delivery; keep one idea per sentence.\n- Use on-screen text for names, numbers, and key phrases.\n- Plan a meaningful visual change every 2-4 seconds.\n- Verify factual claims and obtain rights for third-party assets before publishing.`, ["Timing is an editorial estimate.", "BENX AI does not render or upload the video."]);
  });

  server.registerTool("create_longform_blueprint", {
    title: "Create a long-form video blueprint",
    description: "Build a chapter-by-chapter outline for a 3–180 minute video. Use it when a creator needs a narrative structure, chapter timing, and a practical walkthrough plan. Returns chapter ranges and production guidance; it does not write the full narration, render or upload a video, or fact-check claims.",
    inputSchema: {
      topic: z.string().min(8).max(1200).describe("Video subject or idea to structure. Provide 8–1,200 characters."),
      audience: z.string().min(2).max(240).describe("Intended viewer group, including relevant knowledge level or interests (2–240 characters)."),
      target_minutes: z.number().min(3).max(180).describe("Target video runtime in minutes; allowed range is 3–180."),
      central_promise: z.string().min(4).max(500).describe("The specific value or outcome promised to the viewer (4–500 characters)."),
      tone: z.string().min(2).max(100).describe("Desired delivery style, such as energetic, educational, conversational, or documentary (2–100 characters)."),
    },
    outputSchema: resultSchema,
    annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false, destructiveHint: false },
  }, async ({ topic, audience, target_minutes, central_promise, tone }) => {
    const minutes = clamp(target_minutes, 3, 180);
    const chapters: [string, number, string][] = [
      ["Cold open", .04, "Show the outcome or strongest question."],
      ["Promise and context", .08, "State what viewers will learn and why it matters."],
      ["Foundations", .16, "Define terms and establish background."],
      ["Main section A", .22, "Explain the first major idea with an example."],
      ["Main section B", .22, "Develop the second idea and address trade-offs."],
      ["Practical walkthrough", .18, "Apply the ideas in a concrete sequence."],
      ["Summary and next step", .10, "Resolve the promise and summarize takeaways."],
    ];
    let cursor = 0;
    const lines = chapters.map(([name, share, purpose], index) => {
      const end = index === chapters.length - 1 ? minutes : Math.round((cursor + minutes * share) * 10) / 10;
      const line = `${cursor.toFixed(1)}-${end.toFixed(1)} min | ${name}: ${purpose}`;
      cursor = end;
      return line;
    }).join("\n");
    return result(`LONG-FORM BLUEPRINT\nTopic: ${topic}\nAudience: ${audience}\nCentral promise: ${central_promise}\nTone: ${tone}\nTarget runtime: ${minutes} minutes\n\nCHAPTERS\n${lines}\n\nPRODUCTION NOTES\n- Give each chapter one question it must answer.\n- Alternate explanation with examples, visuals, or demonstrations.\n- Fact-check claims and cite primary sources where appropriate.`, ["Chapter timings are planning estimates.", "BENX AI does not record, render, or upload videos."]);
  });

  server.registerTool("estimate_script_runtime", {
    title: "Estimate script runtime",
    description: "Estimate how long supplied narration will take to speak using its word count and a configurable words-per-minute rate. Use it when planning a recording, edit, or target runtime. Returns word count, estimated duration, and a recording window; it does not measure an audio recording or account precisely for pauses and editing.",
    inputSchema: { script: z.string().min(1).max(30000).describe("Complete spoken script text to estimate; 1–30,000 characters."), pace_wpm: z.number().min(80).max(240).default(145).describe("Estimated speaking speed in words per minute; allowed range is 80–240 and default is 145.") },
    outputSchema: resultSchema,
    annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false, destructiveHint: false },
  }, async ({ script, pace_wpm }) => {
    const estimate = estimateRuntime(script, pace_wpm);
    return result(`SCRIPT RUNTIME ESTIMATE\nWord count: ${estimate.words}\nSpeaking pace: ${pace_wpm} words/minute\nEstimated duration: ${estimate.minutes}m ${estimate.remainingSeconds}s\nSuggested recording window: ${Math.ceil(estimate.seconds * 1.12)} seconds including pauses.`, ["Actual runtime varies with pauses, delivery, language, and editing."]);
  });

  server.registerTool("build_publish_checklist", {
    title: "Build a publishing checklist",
    description: "Generate a pre-publication checklist tailored to YouTube, Shorts, Reels, TikTok, or another destination. Use it to review asset rights, sponsorship disclosures, AI-media notices, factual claims, accessibility, and publishing settings. Returns actionable checklist items based on the supplied yes/no flags; it does not upload content, grant rights, or certify legal or platform compliance.",
    inputSchema: {
      platform: z.enum(["youtube", "youtube_shorts", "instagram_reels", "tiktok", "other"]).describe("Publishing destination: youtube, youtube_shorts, instagram_reels, tiktok, or other."),
      has_third_party_assets: z.boolean().describe("Whether the content includes assets created or owned by someone else, such as music, footage, images, or fonts."),
      has_sponsorship: z.boolean().describe("Whether the content includes a paid sponsorship, brand deal, endorsement, or other material connection."),
      includes_ai_generated_media: z.boolean().describe("Whether the content contains AI-generated or materially AI-altered audio, images, or video."),
      has_claims_about_real_people_or_events: z.boolean().describe("Whether the content makes factual claims about identifiable real people or real-world events."),
    },
    outputSchema: resultSchema,
    annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false, destructiveHint: false },
  }, async ({ platform, has_third_party_assets, has_sponsorship, includes_ai_generated_media, has_claims_about_real_people_or_events }) => {
    const items = [
      "Review the final cut, captions, audio levels, crop, and opening frame.",
      "Confirm title, description, thumbnail, audience setting, and destination account.",
      "Check current platform rules and format/disclosure requirements.",
      "Confirm music, footage, images, fonts, and other assets are original or properly licensed.",
      "Check captions and on-screen text for spelling, readability, and accessibility.",
    ];
    if (has_third_party_assets) items.push("Record the source and license/permission for every third-party asset.");
    if (has_sponsorship) items.push("Review sponsorship terms and add required paid-promotion disclosures.");
    if (includes_ai_generated_media) items.push("Review current synthetic/altered-media disclosure rules.");
    if (has_claims_about_real_people_or_events) items.push("Verify claims against reliable primary sources; remove unsupported claims.");
    items.push("Preview the scheduled/public version and verify account, visibility, and publication time.");
    return result(`PRE-PUBLISH CHECKLIST — ${platform.toUpperCase()}\n${items.map((item, i) => `${i + 1}. [ ] ${item}`).join("\n")}\n\nNo upload has been performed.`, ["Operational guidance only; not legal advice or a compliance guarantee."]);
  });

  server.registerTool("create_multilingual_adaptation_brief", {
    title: "Create a multilingual adaptation brief",
    description: "Create a localization plan for adapting creator content between languages and target audiences. Use it before translating scripts, captions, descriptions, or stories to preserve meaning, terminology, tone, and cultural context. Returns adaptation rules and terms to preserve; it does not translate the source text or certify linguistic accuracy.",
    inputSchema: {
      source_language: z.string().min(2).max(80).describe("Language of the original content, preferably a language name or locale (2–80 characters)."),
      target_language: z.string().min(2).max(80).describe("Language to adapt the content into, preferably a language name or locale (2–80 characters)."),
      target_region_or_audience: z.string().min(2).max(160).describe("Target country, region, community, or audience whose cultural context should guide adaptation (2–160 characters)."),
      tone: z.string().min(2).max(100).describe("Desired voice and style for the adapted content (2–100 characters)."),
      content_type: z.enum(["short_video_script", "long_video_script", "caption", "description", "story"]).describe("Content format to localize: short_video_script, long_video_script, caption, description, or story."),
      preserve_terms: z.array(z.string().max(80)).max(30).describe("Optional list of up to 30 names, product terms, technical phrases, or spellings that must remain unchanged; each item is at most 80 characters."),
    },
    outputSchema: resultSchema,
    annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false, destructiveHint: false },
  }, async ({ source_language, target_language, target_region_or_audience, tone, content_type, preserve_terms }) => {
    const terms = preserve_terms.length ? preserve_terms.join(", ") : "No fixed terms supplied";
    return result(`LOCALIZATION BRIEF\nContent type: ${content_type}\nSource language: ${source_language}\nTarget language: ${target_language}\nTarget audience/region: ${target_region_or_audience}\nTone: ${tone}\nTerms to preserve: ${terms}\n\nADAPTATION RULES\n- Preserve original intent and factual meaning.\n- Adapt idioms, examples, units, and cultural references.\n- Prefer natural spoken phrasing over literal translation.\n- Keep product names and technical terms consistent.\n- Flag ambiguous claims rather than silently changing meaning.\n- Have a fluent speaker review high-impact content.`, ["This is a localization brief, not a translated output."]);
  });

  return server;
}
