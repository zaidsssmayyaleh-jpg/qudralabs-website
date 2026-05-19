"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Container } from "@/components/container";

/**
 * Capability artifact panel. A representative production-AI system
 * architecture as inline SVG, with hoverable nodes that surface a
 * detail line in the footer. Demonstrates what we actually do, instead
 * of hiding the work behind illustration.
 */

type NodeKey =
  | "data-lake"
  | "operational-dbs"
  | "documents"
  | "domain"
  | "vector"
  | "router"
  | "reasoning"
  | "planner"
  | "executor"
  | "critic"
  | "web"
  | "workflow"
  | "console"
  | "harness";

type NodeDetail = {
  title: string;
  spec: string;
};

const NODES: Record<NodeKey, NodeDetail> = {
  "data-lake": { title: "Data lake", spec: "Snowflake / Databricks · governed, lineage-tracked, refreshed continuously" },
  "operational-dbs": { title: "Operational DBs", spec: "Postgres / Mongo · live transactional reads, tenant-scoped" },
  documents: { title: "Document corpus", spec: "Drive / Confluence / S3 · chunked, embedded, ACL-aware" },
  domain: { title: "Domain knowledge", spec: "SMEs · prior memos · policy documents · internal playbooks" },
  vector: { title: "Vector index", spec: "Pinecone / pgvector · hybrid retrieval, rerank stage, recency boost" },
  router: { title: "Query router", spec: "LangGraph / custom · classifies intent, picks tools, drafts plan" },
  reasoning: { title: "Reasoning core", spec: "Anthropic Claude · tool use, persistent memory, structured output" },
  planner: { title: "Planner", spec: "Decomposes the task, schedules tool calls, tracks dependencies" },
  executor: { title: "Tool executor", spec: "Sandboxed, observable, retried with structured error envelopes" },
  critic: { title: "Critic / validator", spec: "LLM-as-judge against gold criteria, blocks unsafe outputs" },
  web: { title: "Web app", spec: "Next.js · API routes · streaming UI, audit-ready citations" },
  workflow: { title: "Workflow surface", spec: "Slack · Email · CRM · same context, in the tool the user is already in" },
  console: { title: "Analyst console", spec: "Audit trail, override, export, post-hoc evaluation" },
  harness: { title: "Evaluation harness", spec: "Gold-set regression · LLM-as-judge · human review · drift monitor · deployment gate" },
};

export function CapabilityArtifact() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [active, setActive] = useState<NodeKey | null>(null);

  const detail = active ? NODES[active] : null;

  return (
    <section
      className="relative border-t border-border-default"
      style={{
        paddingBlock: "var(--space-section)",
        background: "var(--color-surface-1)",
      }}
    >
      <Container size="wide">
        <div className="grid grid-cols-12 gap-x-6 lg:gap-x-10 mb-8 md:mb-12">
          <div className="col-span-12 md:col-span-3">
            <div className="eyebrow">Reference architecture</div>
          </div>
          <div className="col-span-12 md:col-span-9">
            <h2
              className="font-display text-balance"
              style={{ fontSize: "var(--text-display-lg)" }}
            >
              The shape of a production AI system,{" "}
              <span style={{ color: "var(--accent)" }}>redacted.</span>
            </h2>
            <p className="mt-6 max-w-2xl text-foreground/80 text-lg leading-relaxed text-pretty">
              Every enterprise build resolves into a similar topology. We open
              the case file rather than hide the work behind illustration. Hover
              a node to read its spec.
            </p>
          </div>
        </div>

        <motion.div
          ref={ref}
          className="border border-border-default bg-background relative"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Schema header strip */}
          <div className="border-b border-border-default px-6 py-3 flex flex-wrap items-center justify-between gap-3 text-xs font-mono tabular text-foreground/60">
            <div className="flex items-center gap-6">
              <span>SCHEMA · QDR-REF-001</span>
              <span className="hidden md:inline">REV. 04</span>
              <span className="hidden md:inline">CONFIDENCE · COMPOSITE</span>
            </div>
            <span className="text-accent-default">DEPLOYED · PRODUCTION</span>
          </div>

          {/* The diagram */}
          <div className="p-6 md:p-10 overflow-x-auto">
            <ArchitectureDiagram active={active} setActive={setActive} />
          </div>

          {/* Footer caption strip. Swaps to the active node's spec on hover,
              defaults to the production metrics row otherwise. */}
          <div
            className="border-t border-border-default px-6 py-3 grid grid-cols-2 md:grid-cols-4 gap-3 text-xs font-mono tabular"
            style={{ minHeight: "3.25rem" }}
          >
            {detail ? (
              <div className="col-span-2 md:col-span-4 flex flex-wrap items-center gap-x-6 gap-y-1">
                <span className="text-accent-default uppercase tracking-[0.06em]">
                  {detail.title}
                </span>
                <span className="text-foreground/80">{detail.spec}</span>
              </div>
            ) : (
              <>
                <Cap label="P50 latency" value="412 ms" />
                <Cap label="Eval pass rate" value="97.2%" />
                <Cap label="Human review" value="every output" />
                <Cap label="Audit trail" value="complete" />
              </>
            )}
          </div>
        </motion.div>
      </Container>
    </section>
  );
}

function Cap({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="text-foreground/45 uppercase tracking-[0.06em] text-[0.65rem]">
        {label}
      </div>
      <div className="mt-0.5 text-foreground/85">{value}</div>
    </div>
  );
}

function ArchitectureDiagram({
  active,
  setActive,
}: {
  active: NodeKey | null;
  setActive: (k: NodeKey | null) => void;
}) {
  const stroke = "var(--color-hairline-strong)";
  const strokeAccent = "var(--accent)";
  const ink = "var(--color-ink)";
  const inkSubtle = "var(--color-ink-subtle)";

  return (
    <svg
      viewBox="0 0 960 420"
      role="img"
      aria-label="Reference architecture for a production enterprise AI system"
      className="w-full h-auto min-w-[720px]"
      fontFamily="var(--font-mono)"
      onMouseLeave={() => setActive(null)}
    >
      <defs>
        <marker
          id="arrow"
          viewBox="0 0 10 10"
          refX="9"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M0,0 L10,5 L0,10 Z" fill={inkSubtle} />
        </marker>
        <marker
          id="arrow-accent"
          viewBox="0 0 10 10"
          refX="9"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M0,0 L10,5 L0,10 Z" fill={strokeAccent} />
        </marker>
      </defs>

      {/* Column headers */}
      <g fill={inkSubtle} fontSize="11" letterSpacing="1.2">
        <text x="20" y="24">SOURCES</text>
        <text x="280" y="24">RETRIEVAL</text>
        <text x="500" y="24">REASONING</text>
        <text x="760" y="24">SURFACE</text>
      </g>

      {/* Sources column */}
      <Block nodeKey="data-lake" x={20} y={50} w={200} h={50} title="Data lake" subtitle="Snowflake · Databricks" stroke={stroke} ink={ink} inkSubtle={inkSubtle} setActive={setActive} active={active === "data-lake"} />
      <Block nodeKey="operational-dbs" x={20} y={120} w={200} h={50} title="Operational DBs" subtitle="Postgres · Mongo" stroke={stroke} ink={ink} inkSubtle={inkSubtle} setActive={setActive} active={active === "operational-dbs"} />
      <Block nodeKey="documents" x={20} y={190} w={200} h={50} title="Document corpus" subtitle="Drive · Confluence · S3" stroke={stroke} ink={ink} inkSubtle={inkSubtle} setActive={setActive} active={active === "documents"} />
      <Block nodeKey="domain" x={20} y={260} w={200} h={50} title="Domain knowledge" subtitle="SMEs · prior memos" stroke={stroke} ink={ink} inkSubtle={inkSubtle} setActive={setActive} active={active === "domain"} />

      {/* Arrows from sources to retrieval */}
      <Path d="M220 75 L280 130" stroke={stroke} />
      <Path d="M220 145 L280 145" stroke={stroke} />
      <Path d="M220 215 L280 175" stroke={stroke} />
      <Path d="M220 285 L280 195" stroke={stroke} />

      {/* Retrieval column */}
      <Block nodeKey="vector" x={280} y={120} w={180} h={80} title="Vector index" subtitle="Pinecone · pgvector" stroke={stroke} ink={ink} inkSubtle={inkSubtle} tall setActive={setActive} active={active === "vector"} />
      <Block nodeKey="router" x={280} y={220} w={180} h={50} title="Query router" subtitle="LangGraph · custom" stroke={stroke} ink={ink} inkSubtle={inkSubtle} setActive={setActive} active={active === "router"} />

      {/* Arrow retrieval to reasoning */}
      <Path d="M460 160 L500 160" stroke={strokeAccent} accent />
      <Path d="M460 245 L500 245" stroke={strokeAccent} accent />

      {/* Reasoning column, bigger box */}
      <g
        onMouseEnter={() => setActive("reasoning")}
        style={{ cursor: "pointer" }}
      >
        <rect
          x="500"
          y="80"
          width="220"
          height="220"
          fill={active === "reasoning" ? "color-mix(in oklab, var(--accent) 6%, transparent)" : "transparent"}
          stroke={strokeAccent}
          strokeWidth="1.5"
        />
        <text x="514" y="106" fill={ink} fontSize="13" fontWeight="500">
          Reasoning core
        </text>
        <text x="514" y="124" fill={inkSubtle} fontSize="11">
          Anthropic Claude · tools · memory
        </text>
        <Block nodeKey="planner" x={514} y={140} w={192} h={36} title="Planner" subtitle="" stroke={stroke} ink={ink} inkSubtle={inkSubtle} small setActive={setActive} active={active === "planner"} />
        <Block nodeKey="executor" x={514} y={184} w={192} h={36} title="Tool executor" subtitle="" stroke={stroke} ink={ink} inkSubtle={inkSubtle} small setActive={setActive} active={active === "executor"} />
        <Block nodeKey="critic" x={514} y={228} w={192} h={36} title="Critic / validator" subtitle="" stroke={stroke} ink={ink} inkSubtle={inkSubtle} small setActive={setActive} active={active === "critic"} />
      </g>

      {/* Arrow reasoning to surface */}
      <Path d="M720 190 L760 190" stroke={strokeAccent} accent />

      {/* Surface column */}
      <Block nodeKey="web" x={760} y={120} w={180} h={50} title="Web app" subtitle="Next.js · API routes" stroke={stroke} ink={ink} inkSubtle={inkSubtle} setActive={setActive} active={active === "web"} />
      <Block nodeKey="workflow" x={760} y={190} w={180} h={50} title="Workflow" subtitle="Slack · Email · CRM" stroke={stroke} ink={ink} inkSubtle={inkSubtle} setActive={setActive} active={active === "workflow"} />
      <Block nodeKey="console" x={760} y={260} w={180} h={50} title="Analyst console" subtitle="Audit · override" stroke={stroke} ink={ink} inkSubtle={inkSubtle} setActive={setActive} active={active === "console"} />

      {/* Eval harness panel along the bottom */}
      <g
        onMouseEnter={() => setActive("harness")}
        style={{ cursor: "pointer" }}
      >
        <rect
          x="20"
          y="350"
          width="920"
          height="50"
          fill={active === "harness" ? "color-mix(in oklab, var(--accent) 5%, transparent)" : "transparent"}
          stroke={stroke}
          strokeDasharray="3 3"
        />
        <text x="34" y="372" fill={inkSubtle} fontSize="11" letterSpacing="1.2">
          EVALUATION HARNESS
        </text>
        <text x="34" y="388" fill={ink} fontSize="12">
          Gold-set regression · LLM-as-judge · human review · drift monitor · deployment gate
        </text>
      </g>

      {/* Vertical dotted lines from each column to harness */}
      <Path d="M120 320 L120 350" stroke={stroke} dashed />
      <Path d="M370 290 L370 350" stroke={stroke} dashed />
      <Path d="M610 310 L610 350" stroke={stroke} dashed />
      <Path d="M850 320 L850 350" stroke={stroke} dashed />
    </svg>
  );
}

function Block({
  x,
  y,
  w,
  h,
  title,
  subtitle,
  stroke,
  ink,
  inkSubtle,
  tall = false,
  small = false,
  nodeKey,
  setActive,
  active,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  title: string;
  subtitle: string;
  stroke: string;
  ink: string;
  inkSubtle: string;
  tall?: boolean;
  small?: boolean;
  nodeKey: NodeKey;
  setActive: (k: NodeKey | null) => void;
  active: boolean;
}) {
  const titleY = small ? y + 22 : tall ? y + 28 : y + 22;
  const subY = small ? y + 22 : tall ? y + 46 : y + 38;
  return (
    <g
      onMouseEnter={() => setActive(nodeKey)}
      style={{ cursor: "pointer" }}
    >
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        fill={active ? "color-mix(in oklab, var(--accent) 8%, transparent)" : "transparent"}
        stroke={active ? "var(--accent)" : stroke}
      />
      <text x={x + 14} y={titleY} fill={ink} fontSize={small ? "12" : "13"} fontWeight="500">
        {title}
      </text>
      {subtitle && (
        <text x={x + 14} y={subY} fill={inkSubtle} fontSize="11">
          {subtitle}
        </text>
      )}
    </g>
  );
}

function Path({
  d,
  stroke,
  accent = false,
  dashed = false,
}: {
  d: string;
  stroke: string;
  accent?: boolean;
  dashed?: boolean;
}) {
  return (
    <path
      d={d}
      stroke={stroke}
      strokeWidth={accent ? 1.5 : 1}
      fill="none"
      strokeDasharray={dashed ? "3 3" : undefined}
      markerEnd={!dashed ? `url(#${accent ? "arrow-accent" : "arrow"})` : undefined}
    />
  );
}
