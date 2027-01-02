import React from 'react';
import {
  lmChatDesktop,
  lmChatThread,
  lmChatReply,
  lmChatChats,
  cairnDay,
  cairnTrain,
  cairnCoach,
  whetstoneDesktop,
  orreryToday,
  orreryReading,
  orreryWeek,
  lmChatIcon,
  cairnIcon,
  whetstoneIcon,
  orreryIcon,
  barometerMonitors,
  barometerGraphs,
  barometerTiles,
  barometerIcon,
  weftPlan,
  weftResult,
  weftIcon,
  researchTools,
  researchReply,
  researchIcon,
} from '../img';

export interface ProjectImageType {
  src: string;
  alt: string;
  /** The file's pixel size, so the page reserves the space before the image lands. */
  width: number;
  height: number;
}

/** A phone screenshot, 520 by 1128: about twice the size it shows at on a desktop, and three times on a phone. */
const phone = (src: string, alt: string): ProjectImageType => ({ src, alt, width: 520, height: 1128 });
/** A desktop screenshot, 1120 wide by the given height: about twice the size it shows at. */
const desktop = (src: string, alt: string, height = 735): ProjectImageType => ({ src, alt, width: 1120, height });

export interface ProjectDetailType {
  title: string;
  repoUrl: string;
  repoLabel: string;
  /** The app's own icon, beside its name. */
  icon: string;
  /** The stack, as a line under the repo. */
  stack: string;
  /** The screenshots a desktop shows, side by side when there are several. */
  onDesktop: ProjectImageType[];
  /** The screenshots a phone shows. */
  onPhone: ProjectImageType[];
  summaryId: string;
  summary: React.ReactNode;
  /** Left off the page for now, without losing its write-up. */
  hidden?: boolean;
}

const lmChatPhones: ProjectImageType[] = [
  phone(lmChatThread, 'LM Chat: a question, the model\'s thinking as a row, the MCP tools it called as cards, then the reply'),
  phone(lmChatReply, 'LM Chat: a reply in Markdown, then what the turn cost in time and tokens'),
  phone(lmChatChats, 'LM Chat: the chat list with folders, stars, and search'),
];
const lmChatWide: ProjectImageType = desktop(lmChatDesktop, 'LM Chat on a desktop: the chat list in a sidebar beside a thread with tool calls');

const cairnDayShot: ProjectImageType = phone(cairnDay, 'Cairn: a day\'s calories and macros against their goals, then water and alcohol');
const cairnTrainShot: ProjectImageType = phone(cairnTrain, 'Cairn: today\'s training sessions set by set, with the week\'s days above');
const cairnCoachShot: ProjectImageType = phone(cairnCoach, 'Cairn: the coach chat, answering a question and proposing a change to the plan to apply');

const whetstoneWide: ProjectImageType = desktop(whetstoneDesktop, 'Whetstone on a desktop: the problem beside the editor, with the scored review under the draft');

const orreryPhones: ProjectImageType[] = [
  phone(orreryToday, 'Orrery: the day\'s transits over the birth chart as a wheel, then every contact in a table'),
  phone(orreryReading, 'Orrery: a reading written by the model, with a question and its answer underneath'),
  phone(orreryWeek, 'Orrery: a week\'s transits in two groups, the contacts exact this week and the slow planets in orb all week'),
];

const barometerPhones: ProjectImageType[] = [
  phone(barometerMonitors, 'Barometer: how many monitors stand at alert, warn, no data, and OK, then the triggered ones'),
  phone(barometerTiles, 'Barometer: every monitor as a tile coloured by its status, grouped by apps, services, model, and Mac'),
  phone(barometerGraphs, 'Barometer: health-check latency, errors logged, and memory over the last six hours'),
];

const weftPlanShot: ProjectImageType = { src: weftPlan, alt: 'Weft\'s plan for a task, waiting for approval: what was asked for, what will change, a choice to confirm, and the Done when list', width: 520, height: 673 };
const weftResultShot: ProjectImageType = { src: weftResult, alt: 'Weft\'s result card: plan complete, each Done when line with the test that covers it, checks passed, review approved', width: 520, height: 673 };

const researchPhones: ProjectImageType[] = [
  phone(researchTools, 'minimal-mcp-deep-research in LM Chat: one research call sends three queries about heat pumps in cold climates at once, and the pages come back marked as data, not instructions'),
  phone(researchReply, 'The model\'s answer from that research, citing a 2024 national-lab study in Joule and an ACEEE report on heat pump savings'),
];

const projectDetails: ProjectDetailType[] = [
  {
    title: 'minimal-mcp-deep-research',
    repoUrl: 'https://github.com/akuttruff/minimal-mcp-deep-research',
    repoLabel: 'github.com/akuttruff/minimal-mcp-deep-research',
    icon: researchIcon,
    stack: 'TypeScript, MCP SDK, Brave Search API',
    onDesktop: researchPhones,
    onPhone: researchPhones.slice(0, 1),
    summaryId: 'deep-research-summary',
    summary: (
      <>
        minimal-mcp-deep-research is a TypeScript MCP server that gives local LLMs real web research. Each
        research call runs up to five queries through the Brave Search API (or Tavily as a fallback) and reads the best
        pages in parallel. The server is designed around
        {' '}
        <a href="https://owasp.org/www-project-top-10-for-large-language-model-applications/" target="_blank" rel="noopener noreferrer">OWASP&apos;s Top 10 for LLM applications</a>
        , with results labeled as data to help the model resist instructions hidden in web pages. It also refuses
        private addresses, honors robots.txt, never crawls, and depends only on the MCP SDK.
      </>
    ),
  }, {
    title: 'LM Chat',
    repoUrl: 'https://github.com/akuttruff/lm-chat',
    repoLabel: 'github.com/akuttruff/lm-chat',
    icon: lmChatIcon,
    stack: 'TypeScript, Vite, node:sqlite, MCP',
    onDesktop: lmChatPhones,
    onPhone: [lmChatWide],
    summaryId: 'lm-chat-summary',
    summary: (
      <>
        LM Chat runs a local LLM on your computer and lets you talk to it from your phone over Tailscale. One Node
        process proxies each turn to your model server and streams the reply into SQLite as it arrives, so replies
        keep going when the phone locks and everything syncs across devices. Each conversation can configure its own
        reasoning levels, MCP tool calls appear as cards, and web research is built in via
        {' '}
        <a href="https://github.com/akuttruff/minimal-mcp-deep-research" target="_blank" rel="noopener noreferrer">minimal-mcp-deep-research</a>
        . It can optionally remember things about you via
        {' '}
        <a href="https://github.com/akuttruff/lm-memory-mcp" target="_blank" rel="noopener noreferrer">lm-memory-mcp</a>
        , which keeps memories in a file on your computer that you and the model can both edit. It can also keep an
        archive of typewritten pages via
        {' '}
        <a href="https://github.com/akuttruff/writing-mcp" target="_blank" rel="noopener noreferrer">writing-mcp</a>
        , using a local vision model to transcribe photos of them so that a chat can search and quote your writing. The
        server listens only on localhost and the model server&apos;s token never reaches the browser.
      </>
    ),
  }, {
    title: 'Weft',
    repoUrl: 'https://github.com/akuttruff/weft',
    repoLabel: 'github.com/akuttruff/weft',
    icon: weftIcon,
    stack: 'Rust, tokio, ratatui, reqwest, rmcp (MCP), LM Studio',
    onDesktop: [weftPlanShot, weftResultShot],
    onPhone: [weftPlanShot],
    summaryId: 'weft-summary',
    summary: (
      <>
        Weft is a coding agent for the terminal that runs local models in tandem.
        {' '}
        <a href="https://huggingface.co/Qwen/Qwen3.8-27B" target="_blank" rel="noopener noreferrer">Qwen3.8‑27B</a>
        , a dense model, plans each task and reviews the diff.
        {' '}
        <a href="https://huggingface.co/Qwen/Qwen4-35B-A3B" target="_blank" rel="noopener noreferrer">Qwen4‑35B‑A3B</a>
        , a mixture-of-experts model with only 3B parameters active, does the work with file, search, and shell
        tools, with its thinking turned off. It&apos;s quick enough to double as the scout that the planner and
        worker ask where things live in the code, so LM Studio serves just two models on my Mac, and the worker
        has a 128K-token context. Weft leverages tools from MCP servers, and every session is written to disk and can be
        resumed. When a conversation nears the context window, the earlier tasks are compacted into
        a summary.
      </>
    ),
  }, {
    title: 'Whetstone',
    repoUrl: 'https://github.com/akuttruff/whetstone',
    repoLabel: 'github.com/akuttruff/whetstone',
    icon: whetstoneIcon,
    stack: 'TypeScript, Vite, CodeMirror, node:sqlite, served by oMLX or LM Studio',
    onDesktop: [whetstoneWide],
    onPhone: [whetstoneWide],
    summaryId: 'whetstone-summary',
    summary: (
      <>
        Whetstone is an algorithm practice tool that adapts as you improve, with a local model as reviewer and
        tutor. Solutions are written in a
        {' '}
        <a href="https://codemirror.net" target="_blank" rel="noopener noreferrer">CodeMirror</a>
        {' '}
        editor and run against real tests in a sandbox, in TypeScript, Ruby, Java, or Rust. A local model reviews
        each draft and scores it. When you&apos;re stuck, it writes a hint ladder that goes from a gentle nudge to a
        full plan. When you&apos;re ready to move on, it writes a new problem on the same pattern, easier, similar, or
        harder than the last. Primers and step-through visualizations explain the core techniques, and reference
        links back up the knowledge questions.
      </>
    ),
  }, {
    title: 'Cairn',
    repoUrl: 'https://github.com/akuttruff/cairn',
    repoLabel: 'github.com/akuttruff/cairn',
    icon: cairnIcon,
    stack: 'TypeScript, Vite, node:sqlite',
    onDesktop: [cairnDayShot, cairnTrainShot, cairnCoachShot],
    onPhone: [cairnTrainShot, cairnCoachShot],
    summaryId: 'cairn-summary',
    summary: (
      <>
        Cairn is a nutrition log and training planner with a built-in coach, served by one Node process from a single
        SQLite file. Food search draws on the USDA and Open Food Facts, a vision model reads nutrition labels from
        photos, and
        {' '}
        <a href="https://github.com/akuttruff/minimal-mcp-deep-research" target="_blank" rel="noopener noreferrer">minimal-mcp-deep-research</a>
        , a deep research MCP server, looks up restaurant dishes. Training plans are written in a documented
        {' '}
        <a href="https://github.com/akuttruff/cairn/blob/main/docs/training-schema.md" target="_blank" rel="noopener noreferrer">JSON schema</a>
        {' '}
        and followed set by set, with weights calculated from PRs, WODs matched to the gear in each room, and a
        library of every workout and movement. A local model coaches through chat: it answers questions, reads
        screenshots, and proposes changes that the server checks and previews before anything is applied.
      </>
    ),
  }, {
    title: 'Orrery',
    repoUrl: 'https://github.com/akuttruff/orrery',
    repoLabel: 'github.com/akuttruff/orrery',
    icon: orreryIcon,
    stack: 'Python, TypeScript, Vite, node:sqlite',
    onDesktop: orreryPhones,
    onPhone: orreryPhones.slice(0, 2),
    summaryId: 'orrery-summary',
    summary: (
      <>
        Orrery casts transits, forecasts, and birth charts. The server keeps
        {' '}
        <a href="https://github.com/akuttruff/astro-mcp" target="_blank" rel="noopener noreferrer">astro-mcp</a>
        , a Python ephemeris server, running over stdio and calls it directly. Every position in a chart is computed
        from the open-source
        {' '}
        <a href="https://github.com/aloistr/swisseph" target="_blank" rel="noopener noreferrer">Swiss Ephemeris</a>
        ; the model never works one out itself. A chart is drawn as SVG in under a second. A local model then writes the reading on the server and streams it into SQLite. Follow-up questions
        are answered with the same tools through MCP.
      </>
    ),
  }, {
    title: 'Barometer',
    repoUrl: 'https://github.com/akuttruff/barometer',
    repoLabel: 'github.com/akuttruff/barometer',
    icon: barometerIcon,
    stack: 'TypeScript, Vite, node:sqlite, Web Push',
    onDesktop: barometerPhones,
    onPhone: barometerPhones.slice(0, 1),
    summaryId: 'barometer-summary',
    hidden: true,
    summary: 'Barometer is a monitoring board for these apps, the model server they share, and the Mac they run on. Once a minute, the server checks each app\'s health route and launchd log, and looks at memory pressure, disk space, Tailscale, and last night\'s database backups. Every ten minutes it also sends the model a short test prompt to see how quickly it answers. The samples are kept in SQLite and drawn as SVG graphs covering the last hour, day, or week.',
  },
];

export default projectDetails;
