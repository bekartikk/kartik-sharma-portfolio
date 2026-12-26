import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const ts = require("typescript");

const repoRoot = path.resolve(import.meta.dirname, "..");
const srcRoot = path.join(repoRoot, "src");
const moduleCache = new Map();

function resolveModule(specifier, fromFile) {
  let basePath;
  if (specifier.startsWith("@/")) {
    basePath = path.join(srcRoot, specifier.slice(2));
  } else if (specifier.startsWith(".")) {
    basePath = path.resolve(path.dirname(fromFile), specifier);
  } else {
    return null;
  }

  const candidates = [
    basePath,
    `${basePath}.ts`,
    `${basePath}.tsx`,
    path.join(basePath, "index.ts"),
  ];
  for (const candidate of candidates) {
    if (fs.existsSync(candidate) && fs.statSync(candidate).isFile()) {
      return candidate;
    }
  }
  throw new Error(`Unable to resolve module "${specifier}" from "${fromFile}"`);
}

function loadTsModule(filePath) {
  if (moduleCache.has(filePath)) {
    return moduleCache.get(filePath).exports;
  }

  const source = fs.readFileSync(filePath, "utf8");
  const { outputText } = ts.transpileModule(source, {
    fileName: filePath,
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2020,
      jsx: ts.JsxEmit.React,
      esModuleInterop: true,
    },
  });

  const mod = { exports: {} };
  moduleCache.set(filePath, mod);

  const localRequire = (specifier) => {
    if (
      specifier === "@react-three/fiber" ||
      specifier === "@react-three/drei" ||
      specifier === "three" ||
      specifier === "framer-motion"
    ) {
      return {
        Canvas: () => null,
        useFrame: () => {},
        Float: () => null,
        Sphere: () => null,
        MeshDistortMaterial: () => null,
        Points: () => null,
        PointMaterial: () => null,
        useReducedMotion: () => false,
      };
    }
    const resolved = resolveModule(specifier, filePath);
    if (!resolved) {
      return require(specifier);
    }
    return loadTsModule(resolved);
  };

  const wrapper = vm.runInThisContext(
    `(function(exports, require, module, __filename, __dirname) { ${outputText}\n})`,
    { filename: filePath }
  );
  wrapper(mod.exports, localRequire, mod, filePath, path.dirname(filePath));
  return mod.exports;
}

const { PortfolioEngine } = loadTsModule(path.join(srcRoot, "services/ai/PortfolioEngine.ts"));
const { CONTACT_DATA } = loadTsModule(path.join(srcRoot, "data/contact.ts"));

function emptyContext() {
  return {
    topic: null,
    entity: null,
    entityType: null,
    unrelatedTurns: 0,
    discussionStage: null,
    discussedStages: [],
  };
}

async function ask(engine, query, context) {
  let text = "";
  let nextContext = context;
  const tools = [];
  let suggestedOptions = [];

  await engine.sendMessage(
    [{ id: "1", role: "user", content: query, createdAt: Date.now() }],
    context,
    (chunk) => {
      text += chunk;
    },
    (updated) => {
      nextContext = updated;
    },
    (tool) => {
      tools.push(tool);
    },
    (opts) => {
      suggestedOptions = opts;
    }
  );

  return { text, nextContext, tools, suggestedOptions };
}

async function runTests() {
  const engine = new PortfolioEngine();

  // 1. "contact" returns verified email, GitHub, and LinkedIn
  const contactTurn = await ask(engine, "contact", emptyContext());
  assert.equal(contactTurn.nextContext.entity, "Contact Information");
  assert.ok(contactTurn.text.includes(CONTACT_DATA.email), "contact Overview should include email");
  assert.ok(contactTurn.text.includes(CONTACT_DATA.github), "contact Overview should include GitHub");
  assert.ok(contactTurn.text.includes(CONTACT_DATA.linkedin), "contact Overview should include LinkedIn");
  assert.ok(contactTurn.suggestedOptions.includes("Details"), "contact Overview should offer Details");

  // 2. Follow-up "Details" after "contact" stays on Contact Information (NOT AI Desktop Assistant)
  const detailsTurn = await ask(engine, "Details", contactTurn.nextContext);
  assert.equal(detailsTurn.nextContext.entity, "Contact Information");
  assert.equal(detailsTurn.nextContext.discussionStage, "Details");
  assert.ok(!detailsTurn.text.includes("AI Desktop Assistant"), "Details must not hijack to AI Desktop Assistant");
  assert.ok(detailsTurn.text.includes(CONTACT_DATA.email), "contact Details should include email");
  assert.ok(detailsTurn.text.includes(CONTACT_DATA.github), "contact Details should include GitHub");
  assert.ok(detailsTurn.text.includes(CONTACT_DATA.linkedin), "contact Details should include LinkedIn");
  assert.ok(detailsTurn.text.includes("/resume.pdf"), "contact Details should include /resume.pdf");

  // 3. "Details" with empty context must NOT match AI Desktop Assistant via "ai" substring
  const standaloneDetails = await ask(engine, "Details", emptyContext());
  assert.notEqual(standaloneDetails.nextContext.entity, "Personal AI Desktop Assistant");
  assert.ok(!standaloneDetails.text.includes("AI Desktop Assistant"), "standalone Details must not trigger AI Desktop Assistant");

  // 4. "Download resume" triggers downloadResume tool and returns /resume.pdf link
  const resumeTurn = await ask(engine, "Download resume", emptyContext());
  assert.equal(resumeTurn.nextContext.entity, "Resume");
  assert.ok(resumeTurn.text.includes("/resume.pdf"), "resume response should include /resume.pdf");
  assert.ok(resumeTurn.tools.some((t) => t.name === "downloadResume"), "resume intent should invoke downloadResume tool");

  // 5. "Can I see your CV?" also triggers downloadResume and returns /resume.pdf
  const cvTurn = await ask(engine, "Can I see your CV?", emptyContext());
  assert.equal(cvTurn.nextContext.entity, "Resume");
  assert.ok(cvTurn.text.includes("/resume.pdf"));
  assert.ok(cvTurn.tools.some((t) => t.name === "downloadResume"));

  // 6. Unmatched words containing "hi" must NOT trigger a greeting
  const falseHi = await ask(engine, "which zebra", emptyContext());
  assert.ok(!falseHi.text.startsWith("Hello!"), "substring 'hi' must not trigger greeting");

  // 7. Actual greeting triggers greeting response
  const trueHi = await ask(engine, "hello", emptyContext());
  assert.ok(trueHi.text.startsWith("Hello!"), "actual greeting should trigger greeting response");

  // 8. Specific project queries still work
  const desktopTurn = await ask(engine, "Explain Personal AI Desktop Assistant", emptyContext());
  assert.equal(desktopTurn.nextContext.entity, "Personal AI Desktop Assistant");

  const lgpTurn = await ask(engine, "Explain Life Guidance Pro", emptyContext());
  assert.equal(lgpTurn.nextContext.entity, "Life Guidance Pro");

  // 10. Patent status phrasing distinguishes Published vs Filed (never claims granted)
  const publishedPatent = await ask(engine, "Mind Track", emptyContext());
  assert.ok(publishedPatent.text.includes("Published"), "Published patent should state Published");
  assert.ok(publishedPatent.text.toLowerCase().includes("not a granted patent"), "Must not claim patent is granted");

  const filedPatent = await ask(engine, "Traffic Management System", emptyContext());
  assert.ok(filedPatent.text.includes("Filed"), "Filed patent should state Filed");
  assert.ok(filedPatent.text.toLowerCase().includes("not a granted patent"), "Filed patent must clarify it is not granted");

  // 11. AssistantProvider data consistency check: project relatedSkills exist in skills.ts
  const { PROJECTS } = loadTsModule(path.join(srcRoot, "data/projects.ts"));
  const { SKILLS } = loadTsModule(path.join(srcRoot, "data/skills.ts"));
  const validSkillIds = new Set(SKILLS.map((s) => s.id));
  for (const proj of PROJECTS) {
    for (const skillId of proj.relatedSkills) {
      assert.ok(validSkillIds.has(skillId), `Project ${proj.slug} references invalid skill id: ${skillId}`);
    }
    assert.ok(Array.isArray(proj.architectureNodes) && proj.architectureNodes.length > 0, `Project ${proj.slug} should define architectureNodes`);
  }

  // 12. HeroCanvasErrorBoundary isolates render failures cleanly
  const React = require("react");
  const { renderToStaticMarkup } = require("react-dom/server");
  const { HeroCanvasErrorBoundary } = loadTsModule(path.join(srcRoot, "components/ui/HeroCanvas.tsx"));
  const boundary = new HeroCanvasErrorBoundary({
    children: React.createElement("div", null, "ok"),
  });
  const derived = HeroCanvasErrorBoundary.getDerivedStateFromError();
  assert.equal(derived.hasError, true, "ErrorBoundary should transition to hasError=true");
  boundary.state = derived;
  const fallbackHtml = renderToStaticMarkup(boundary.render());
  assert.ok(fallbackHtml.includes('data-testid="hero-canvas-fallback"'), "ErrorBoundary should render static fallback");

  console.log("PASS: All 13 AI assistant, data consistency, and HeroCanvas ErrorBoundary assertions passed.");
}

runTests().catch((err) => {
  console.error("FAIL:", err);
  process.exit(1);
});
