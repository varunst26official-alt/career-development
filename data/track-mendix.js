/**
 * Dataford Academy — Track 6: Advanced Mendix & Decoupled Enterprise Systems
 * 50 Progressive Units (Beginner to Expert/Architect) + Milestone Capstone 6
 * Target Role: Senior Decoupled Enterprise Architect / Principal Full-Stack Mendix & React Lead
 */
(function() {
  'use strict';

  const root = typeof window !== 'undefined' ? window : globalThis;
  root.TRACK_DATA = root.TRACK_DATA || {};

  const trackData = {
    id: 'track-mendix',
    title: 'Track 6: Advanced Mendix & Decoupled Enterprise Systems',
    description: 'Master Mendix Core API, IContext transaction isolation, OQL/XPath internals, Headless OData v4, React 18 Pluggable Widgets, Task Queues, and high-scale enterprise compliance architectures.',
    capstone: {
      id: 'capstone-6',
      number: 6,
      title: 'Capstone 6: NexusTrade Enterprise — Headless Mendix Compliance Core & React Pluggable Widget',
      project: 'NexusTrade Enterprise',
      tier: 'Milestone Capstone (Unlocks after Units mx-01 to mx-50)',
      difficulty: 'Expert',
      estimatedHours: 24,
      xp: 1500,
      summary: 'Architect and deliver NexusTrade Enterprise: a decoupled institutional trade compliance core powered by a Headless Mendix 10 Compliance Engine (Java Actions, OData v4, Transactional Outbox, Persistent Task Queues, and Cryptographic Hash-Chained Audit Ledger) paired with a React 18 TypeScript BFF & Virtualized Pluggable Widget workspace.',
      architectureDiagram: `flowchart TD
    subgraph CLIENT["React 18 & Pluggable Widget Layer"]
        PW["NexusTrade Virtualized Trade Grid (Pluggable Widget)"]
        PORTAL["Next.js 15 Compliance Analyst Workbench"]
        BRIDGE["State Bridge (EditableValue / ActionValue / TanStack Query)"]
        PW --> BRIDGE
        PORTAL --> BRIDGE
    end

    subgraph EDGE["Enterprise API Gateway & BFF"]
        GW["BFF Auth & HMAC Signature Verifier (HttpOnly JWT + RBAC)"]
        CB["Circuit Breaker + Idempotency Key Ledger"]
        ODATA_CLIENT["OData v4 Query Compiler ($select/$filter/$expand + If-Match ETag)"]
        GW --> CB --> ODATA_CLIENT
    end

    subgraph MENDIX_CORE["Headless Mendix 10 Compliance Core (JVM)"]
        ODATA_PUB["Published OData v4 Service (Row-Level XPath Security)"]
        REQ_HDL["Custom RequestHandler (/webhook/trade-events)"]
        RULE_AST["Dynamic Compliance Rule AST Evaluator (Java Action)"]
        TX_OUTBOX["ACID Transaction + Outbox Entity + Hash-Chain Ledger"]
        TQ["Persistent Task Queue (SKIP LOCKED Workers)"]
        ODATA_PUB --> RULE_AST --> TX_OUTBOX
        REQ_HDL --> RULE_AST
        TX_OUTBOX --> TQ
    end

    subgraph DATA["Persistence & Event Backbone"]
        PG[("PostgreSQL Primary (Expand-Contract Schema + Tenant RLS)")]
        BROKER[("Kafka / EventBridge Outbox Relay")]
        PG --> BROKER
    end

    CLIENT -->|HTTPS + OData v4 + ETag| EDGE
    EDGE -->|Parameterized OData / Custom Handler| MENDIX_CORE
    MENDIX_CORE -->|Keyset Batch / OQL / JDBC Savepoints| DATA`,
      components: [
        {
          name: 'Headless Mendix 10 Compliance Core',
          stack: 'Mendix Core Java API, OQL, Parameterized XPath, Task Queues',
          responsibility: 'Executes dynamic JSON Compliance Rule ASTs inside ACID transactions, enforces Row-Level Security & multi-tenant isolation, writes tamper-evident hash-chained AuditEntries, and enqueues async screening jobs into persistent Task Queues.'
        },
        {
          name: 'Published OData v4 & Custom RequestHandler Edge',
          stack: 'OData v4, ETag If-Match Optimistic Locking, HMAC-SHA256 Webhooks',
          responsibility: 'Exposes strict schema-validated Trade & Alert contracts with optimistic concurrency control and idempotent webhook ingestion bypassing client session bloat.'
        },
        {
          name: 'Decoupled BFF & Outbox Relay',
          stack: 'Node.js / TypeScript, Circuit Breaker, Federated Aggregation',
          responsibility: 'Normalizes nested OData $expand payloads, prevents cascading failures when downstream KYC providers degrade, and relays Outbox events with exponential backoff and DLQ handling.'
        },
        {
          name: 'NexusTrade React 18 Pluggable Widget',
          stack: 'React 18, TypeScript, Pluggable Widgets API, Prefix-Sum Virtualization',
          responsibility: 'Renders 100,000+ compliance alerts inside Mendix Studio Pro and standalone React portals with O(log N) dynamic-height virtualization, server-pushed filter ASTs, echo-free EditableValue sync, and subscription cleanup.'
        }
      ],
      steps: [
        {
          step: 1,
          title: 'Domain Model, Multi-Tenant RLS & Transaction Boundaries',
          domain: 'Mendix Core & PostgreSQL',
          tasks: [
            'Model TradeOrder, ComplianceAlert, RuleDefinition, OutboxEvent, and AuditChainEntry entities with strict module-role ACLs and TenantId discriminators.',
            'Enforce parameterized XPath RLS filters and wrap multi-step external KYC + local DB commits in Saga compensation handlers with JDBC savepoint semantics.'
          ],
          deliverables: ['Multi-tenant Domain Model', 'Parameterized XPath RLS Helper', 'Saga Compensation Microflows']
        },
        {
          step: 2,
          title: 'Java Actions: Rule AST Engine, Hash Chain & Streaming Batcher',
          domain: 'Mendix Core Java API',
          tasks: [
            'Author a Java Action evaluating nested ALL/ANY/NOT compliance rule ASTs without redeploying the .mda package.',
            'Implement an immutable FNV/SHA hash-chain AuditEntry writer and streaming JSON array parser with heap-budgeted keyset batch commits.'
          ],
          deliverables: ['EvaluateComplianceRule.java', 'VerifyAuditChain.java', 'StreamTradeBatch.java']
        },
        {
          step: 3,
          title: 'Headless OData v4, Idempotent Webhooks & Task Queue Workers',
          domain: 'Decoupled API & Async Processing',
          tasks: [
            'Publish OData v4 Trade & Alert endpoints enforcing If-Match @odata.etag optimistic concurrency and schema drift validation.',
            'Build an authenticated Custom RequestHandler verifying timestamp + HMAC + nonce replay protection and offloading screening to priority-capped Task Queues.'
          ],
          deliverables: ['OData v4 Contract Spec', 'TradeWebhookRequestHandler.java', 'TaskQueue Priority Config']
        },
        {
          step: 4,
          title: 'React 18 Virtualized Pluggable Widget & BFF Integration',
          domain: 'Frontend & Full-Stack Bridge',
          tasks: [
            'Develop the NexusTrade Virtualized Compliance Grid Pluggable Widget with Widget.xml datasource integrity, server-side FilterCondition builders, and echo-loop-free EditableValue synchronization.',
            'Wire a resilient BFF aggregating Headless Mendix OData feeds with external market risk scores behind a stateful Circuit Breaker.'
          ],
          deliverables: ['NexusTradeGrid.mpk', 'Widget.xml Manifest', 'BFF Federated Aggregator & Circuit Breaker']
        },
        {
          step: 5,
          title: 'Zero-Downtime Verification & Architecture Production Gate',
          domain: 'Governance & SRE Readiness',
          tasks: [
            'Audit Expand-and-Contract schema migrations, verify N+1 query elimination via runtime telemetry P95 analysis, and pass all automated production readiness gates.'
          ],
          deliverables: ['Zero-Downtime Migration Checklist', 'Telemetry P95 Report', '100% Architecture Gate Pass']
        }
      ],
      acceptanceCriteria: [
        {
          id: 'AC-1',
          category: 'Security & Tenant Isolation',
          criterion: 'Zero unauthenticated RequestHandlers, 100% parameterized XPath queries (no raw concatenation), HMAC replay window <= 300s, and strict cross-tenant association blocking.',
          verificationMethod: 'Static AST audit + automated security unit suite (mx-11, mx-15, mx-20, mx-34, mx-47).'
        },
        {
          id: 'AC-2',
          category: 'Transactional Integrity & Auditability',
          criterion: 'All compliance mutations commit OutboxEvent and AuditEntry atomically in the same IContext transaction; hash-chain tampering is detected with exact broken sequence index.',
          verificationMethod: 'Hash-chain verification & Saga compensation simulation (mx-04, mx-16, mx-35, mx-48).'
        },
        {
          id: 'AC-3',
          category: 'High-Scale Performance',
          criterion: 'Zero N+1 loops in batch workflows; 100k-row React Pluggable Widget renders only visible viewport + overscan rows in O(log N) scroll calculation; Task Queue concurrency respects per-queue caps.',
          verificationMethod: 'Telemetry profiler, keyset batcher, virtualizer, and Task Queue scheduler tests (mx-10, mx-12, mx-27, mx-42, mx-45).'
        },
        {
          id: 'AC-4',
          category: 'Concurrency & Resilient Decoupling',
          criterion: 'OData PATCH enforces If-Match ETag (412/428); async Java threads never share request-scoped IContext; Call-REST endpoints fail fast under Circuit Breaker OPEN state.',
          verificationMethod: 'ETag, async context handoff, deadlock lock-ordering, and circuit breaker suites (mx-21, mx-22, mx-30, mx-33).'
        }
      ]
    },
    challenges: [
      {
        id: 'mx-01',
        title: 'IContext Isolation & Sudo Privilege Escalator',
        tier: 'Tier 1: Mendix Runtime, IContext & Core API',
        difficulty: 'Beginner',
        xp: 100,
        conceptExplanation: `<h4>How Mendix <code>IContext</code> Governs Security &amp; Transactions</h4>
<p>Every microflow execution and Java Action in the Mendix Runtime executes inside an <code>IContext</code> object. Far from being a passive token, <code>IContext</code> is the runtime's execution boundary encapsulating four critical state planes:</p>
<ul>
  <li><strong>Identity Plane (<code>ISession</code> / <code>IUser</code>):</strong> Tracks the authenticated user and assigned <code>ModuleRole</code> permissions.</li>
  <li><strong>Authorization Mode (<code>isSudo</code>):</strong> Standard user contexts enforce Domain Model Entity Access (create/read/write/delete) and XPath row constraints automatically. Calling <code>context.createSudoClone()</code> or <code>Core.createSystemContext()</code> disables entity ACL checks so system jobs can mutate protected audit logs.</li>
  <li><strong>Transaction Plane (<code>ITransaction</code>):</strong> Holds the active JDBC connection / savepoint stack so all commits inside the request succeed or roll back atomically.</li>
</ul>
<p>A common enterprise security flaw occurs when developers obtain a <code>SystemContext</code> indiscriminately in user-triggered microflows, bypassing tenant/role ACLs, OR forget to initialize an active transaction before performing mutating Core API calls.</p>`,
        mendixRosetta: {
          title: 'Mendix IContext vs. Node.js Request Context & Prisma RLS',
          explanation: 'In Mendix, IContext bundles user roles, sudo elevation, and the active JDBC transaction into one object passed down microflow calls. In a Node.js + PostgreSQL + Prisma stack, you build this explicitly via AsyncLocalStorage carrying the JWT principal, a transaction-scoped PrismaClient ($transaction), and explicit service-role elevation flags when bypassing PostgreSQL Row-Level Security (RLS).'
        },
        interviewQuestion: {
          targetFirms: 'JPMorgan Chase / Siemens GCC / Deloitte Enterprise',
          question: 'When writing a Mendix Java Action, what is the exact behavioral difference between context.createSudoClone() and Core.createSystemContext(), and what security or transactional bug happens if you misuse them?',
          whatInterviewerExpects: 'Clear distinction between preserving current user identity/transaction (createSudoClone) versus spawning an unauthenticated System context with a separate transaction boundary (createSystemContext), plus awareness of audit-trail user attribution loss and uncommitted transaction locks.',
          trapToAvoid: 'Saying both are "just admin contexts" or claiming createSystemContext shares the HTTP request database transaction.',
          modelAnswer: '<p><code>context.createSudoClone()</code> clones the caller\'s existing <code>IContext</code>—preserving the current <code>ISession</code>, user identity (for <code>System.owner</code>/<code>changedBy</code> audit fields), and active database transaction—while disabling Entity Access checks for that clone. By contrast, <code>Core.createSystemContext()</code> creates a completely independent system session attributed to <code>System</code> with its own separate transaction lifecycle. Using <code>createSystemContext()</code> inside a synchronous user microflow breaks atomicity (changes may commit even if the outer microflow rolls back, or deadlock against uncommitted row locks held by the outer context!) and erases user audit attribution.</p>'
        },
        beginnerGuide: "<h4>Why Does <code>IContext</code> Matter in Decoupled Mendix?</h4>\n      <p>Imagine an airport security checkpoint: every passenger carries a boarding pass showing <em>who they are</em>, <em>which gates they may enter</em>, and <em>which flight they are currently on</em>. In Mendix, <strong><code>IContext</code></strong> is that boarding pass for every microflow, Java Action, and OData request. It holds your user identity, your role permissions, and your active database transaction.</p>\n      <h4>What Breaks in Monolithic Mendix Apps Without It?</h4>\n      <ul>\n        <li><strong>Silent Privilege Escalation:</strong> Beginners often call <code>Core.createSystemContext()</code> whenever a microflow hits a permission error. That disables all Entity Access rules and makes every audit log say <code>System</code> changed the record instead of the actual trader!</li>\n        <li><strong>Split-Transaction Deadlocks:</strong> Because <code>createSystemContext()</code> opens a <em>brand-new database transaction</em>, writing to the same TradeOrder row that the user's outer request already locked causes PostgreSQL deadlocks or partial commits where half the data saves even after an error.</li>\n      </ul>\n      <h4>Step-by-Step Mental Model</h4>\n      <ol>\n        <li><strong>Inspect Identity:</strong> Read the caller's roles and <code>userId</code> from the incoming <code>IContext</code>.</li>\n        <li><strong>Check Mode:</strong> Decide whether the operation runs in <code>USER</code> mode (strict Entity Access) or <code>SUDO</code> mode (<code>context.createSudoClone()</code> preserves the caller's user &amp; transaction while bypassing ACLs for system audit writes).</li>\n        <li><strong>Guard Mutations:</strong> Verify an active database transaction exists before any <code>create</code>, <code>write</code>, or <code>delete</code> runs.</li>\n      </ol>",
        mendixComparison: {
          inMendix: "Traditional Studio Pro microflows pass <code>IContext</code> invisibly behind the scenes. Toggling \"Apply entity access\" on a microflow switches between <code>USER</code> mode and a sudo-like bypass, while Java Actions explicitly call <code>context.createSudoClone()</code> or <code>Core.createSystemContext()</code>.",
          inFullStack: "In a decoupled React + Headless Mendix BFF, the React frontend sends a JWT/session cookie to the BFF, which forwards a scoped principal to Mendix OData/REST. Mendix constructs an isolated <code>IContext</code> per HTTP request, enforcing module roles and PostgreSQL Row-Level Security cleanly.",
          mentalBridge: "Think of <code>IContext</code> as the exact equivalent of a Node.js <code>AsyncLocalStorage</code> request context bundling <code>{ user, roles, isAdminBypass, dbTransaction }</code>."
        },
        realtimeExample: {
          title: "NexusTrade Compliance Audit Elevation via Sudo Clone",
          scenario: "When a NexusTrade trader submits an order, the Order entity requires strict Trader write ACLs, but the ComplianceAuditLog entity is read-only to traders. A Java Action clones the trader context with sudo privileges so the audit log is written inside the exact same ACID transaction and still records the trader as System.owner.",
          code: "// Mendix Java Action: WriteComplianceAudit.java\npublic Boolean executeAction() throws Exception {\n  IContext userCtx = getContext();\n  if (!userCtx.isInTransaction()) {\n    throw new IllegalStateException(\"NO_ACTIVE_TRANSACTION\");\n  }\n  // Preserve trader ISession + active JDBC transaction, bypass ACLs only for audit write\n  IContext sudoClone = userCtx.createSudoClone();\n  IMendixObject audit = Core.instantiate(sudoClone, \"Compliance.AuditLog\");\n  audit.setValue(sudoClone, \"Action\", \"TRADE_SUBMITTED\");\n  audit.setValue(sudoClone, \"ActorId\", userCtx.getSession().getUser(sudoClone).getName());\n  Core.commit(sudoClone, audit);\n  return true;\n}",
          walkthrough: "First we verify <code>userCtx.isInTransaction()</code> so the audit log cannot commit orphaned outside a transaction. Next, <code>userCtx.createSudoClone()</code> elevates entity permissions without detaching from the trader session or creating a second database transaction, guaranteeing atomic rollback if the trade itself fails."
        },
        interviewQuestions: [
          {
            targetFirms: "JPMorgan Chase / Siemens GCC / Deloitte Enterprise",
            question: "When writing a Mendix Java Action, what is the exact behavioral difference between context.createSudoClone() and Core.createSystemContext(), and what security or transactional bug happens if you misuse them?",
            whatInterviewerExpects: "Clear distinction between preserving current user identity/transaction (createSudoClone) versus spawning an unauthenticated System context with a separate transaction boundary (createSystemContext), plus awareness of audit-trail user attribution loss and uncommitted transaction locks.",
            trapToAvoid: "Saying both are \"just admin contexts\" or claiming createSystemContext shares the HTTP request database transaction.",
            modelAnswer: "<p><code>context.createSudoClone()</code> clones the caller's existing <code>IContext</code>—preserving the current <code>ISession</code>, user identity (for <code>System.owner</code>/<code>changedBy</code> audit fields), and active database transaction—while disabling Entity Access checks for that clone. By contrast, <code>Core.createSystemContext()</code> creates a completely independent system session attributed to <code>System</code> with its own separate transaction lifecycle. Using <code>createSystemContext()</code> inside a synchronous user microflow breaks atomicity (changes may commit even if the outer microflow rolls back, or deadlock against uncommitted row locks held by the outer context!) and erases user audit attribution.</p>"
          },
          {
            targetFirms: "Siemens / Capgemini / ABN AMRO",
            question: "In a headless Mendix setup called by a React portal over OData v4, how does Mendix build the IContext for each incoming API request?",
            whatInterviewerExpects: "Explanation of stateless HTTP authentication (Basic/OAuth2/OIDC/Custom microflow) resolving a transient or session-backed IUser, binding ModuleRoles to the request IContext, and tearing down the transaction on HTTP response completion.",
            trapToAvoid: "Assuming OData requests share a single global System context across all React users.",
            modelAnswer: "<p>Every incoming OData v4 request triggers Mendix authentication (for example via an OIDC token validation microflow or service account mapping), which resolves an <code>IUser</code> and constructs a dedicated request-scoped <code>IContext</code>. All OData reads and patches automatically inherit that user's Entity Access XPath constraints and transaction boundary, and the transaction commits or rolls back before the HTTP response is sent.</p>"
          },
          {
            targetFirms: "JPMorgan Chase / Deloitte",
            question: "Why must you never pass a request-scoped IContext directly into a background CompletableFuture or Java ExecutorService thread?",
            whatInterviewerExpects: "Request IContexts are closed/rolled back when the HTTP request finishes and are not thread-safe; background threads must spawn a fresh Core.createSystemContext() (or user context via Core.getUser) with explicit startTransaction/endTransaction.",
            trapToAvoid: "Saying \"it works fine if you synchronize on the context object\".",
            modelAnswer: "<p>A request-scoped <code>IContext</code> is tied to the HTTP worker thread's JDBC connection and lifecycle. Once the HTTP request completes, Mendix closes that transaction and recycles the connection. Any async thread still holding that reference hits closed-connection exceptions or race conditions. Async workers must create a fresh context via <code>Core.createSystemContext()</code> or <code>user.createContext()</code> and manage their own transaction explicitly.</p>"
          }
        ],
        problemStatement: `<p>Implement <code>resolveContextAccess(context, entityPolicy, action)</code> to model Mendix <code>IContext</code> authorization and transaction boundary enforcement.</p>
<h4>Parameters</h4>
<ul>
  <li><code>context</code>: <code>{ userRoles: string[], isSudo: boolean, transactionActive: boolean, userId: string }</code></li>
  <li><code>entityPolicy</code>: <code>{ moduleRoleRules: { [role: string]: { create?: boolean, read?: boolean, write?: boolean, delete?: boolean } }, requiresTransactionForWrite: boolean }</code></li>
  <li><code>action</code>: <code>'create' | 'read' | 'write' | 'delete'</code></li>
</ul>
<h4>Rules</h4>
<ul>
  <li>If <code>action</code> is not one of the four valid actions, return <code>{ allowed: false, effectiveMode: 'DENIED', auditReason: 'INVALID_ACTION', requireTransaction: false }</code>.</li>
  <li><code>requireTransaction</code> is <code>true</code> when <code>entityPolicy.requiresTransactionForWrite</code> is <code>true</code> and <code>action !== 'read'</code>.</li>
  <li>If <code>context.isSudo</code> is <code>true</code>, ACLs are bypassed (<code>effectiveMode: 'SUDO'</code>): deny with <code>auditReason: 'NO_ACTIVE_TRANSACTION'</code> if <code>requireTransaction &amp;&amp; !context.transactionActive</code>; otherwise allow with <code>'SUDO_BYPASS'</code>.</li>
  <li>Otherwise (<code>effectiveMode: 'USER'</code>), check if any role in <code>context.userRoles</code> grants <code>moduleRoleRules[role][action] === true</code>. If none grants, deny with <code>'ACL_DENIED'</code>. If granted, check transaction requirement (<code>'NO_ACTIVE_TRANSACTION'</code> vs <code>'ACL_GRANTED'</code>).</li>
</ul>
<h4>Example</h4>
<pre><code>resolveContextAccess(
  { userRoles: ['Trader'], isSudo: false, transactionActive: true, userId: 'u1' },
  { moduleRoleRules: { Trader: { read: true, write: false } }, requiresTransactionForWrite: true },
  'write'
);
// { allowed: false, effectiveMode: 'USER', auditReason: 'ACL_DENIED', requireTransaction: true }</code></pre>`,
        functionName: 'resolveContextAccess',
        starterCode: `/**
 * Evaluates Mendix IContext access permissions and transaction boundaries.
 * @param {{ userRoles: string[], isSudo: boolean, transactionActive: boolean, userId: string }} context
 * @param {{ moduleRoleRules: Object, requiresTransactionForWrite: boolean }} entityPolicy
 * @param {'create'|'read'|'write'|'delete'} action
 * @returns {{ allowed: boolean, effectiveMode: string, auditReason: string, requireTransaction: boolean }}
 */
function resolveContextAccess(context, entityPolicy, action) {
  // Implement IContext evaluation logic
}`,
        referenceSolution: `function resolveContextAccess(context, entityPolicy, action) {
  const validActions = new Set(['create', 'read', 'write', 'delete']);
  if (!validActions.has(action)) {
    return {
      allowed: false,
      effectiveMode: 'DENIED',
      auditReason: 'INVALID_ACTION',
      requireTransaction: false
    };
  }

  const isMutating = action !== 'read';
  const requireTransaction = Boolean(entityPolicy && entityPolicy.requiresTransactionForWrite && isMutating);
  const effectiveMode = context && context.isSudo ? 'SUDO' : 'USER';

  if (effectiveMode === 'SUDO') {
    if (requireTransaction && !context.transactionActive) {
      return {
        allowed: false,
        effectiveMode: 'SUDO',
        auditReason: 'NO_ACTIVE_TRANSACTION',
        requireTransaction: true
      };
    }
    return {
      allowed: true,
      effectiveMode: 'SUDO',
      auditReason: 'SUDO_BYPASS',
      requireTransaction
    };
  }

  const rules = (entityPolicy && entityPolicy.moduleRoleRules) || {};
  const userRoles = (context && Array.isArray(context.userRoles)) ? context.userRoles : [];
  const hasAcl = userRoles.some(role => Boolean(rules[role] && rules[role][action] === true));

  if (!hasAcl) {
    return {
      allowed: false,
      effectiveMode: 'USER',
      auditReason: 'ACL_DENIED',
      requireTransaction
    };
  }

  if (requireTransaction && !context.transactionActive) {
    return {
      allowed: false,
      effectiveMode: 'USER',
      auditReason: 'NO_ACTIVE_TRANSACTION',
      requireTransaction: true
    };
  }

  return {
    allowed: true,
    effectiveMode: 'USER',
    auditReason: 'ACL_GRANTED',
    requireTransaction
  };
}`,
        hints: [
          'Validate the action string first using a Set of the 4 CRUD operations, then compute <code>requireTransaction</code> from <code>requiresTransactionForWrite</code> and whether <code>action !== \'read\'</code>.',
          'Remember that even a <code>SUDO</code> context still requires an active database transaction when <code>requireTransaction</code> is true; evaluate ACLs for <code>USER</code> mode before checking the transaction requirement so unauthorized users get <code>ACL_DENIED</code>.'
        ],
        tests: [
          {
            description: 'Denies write when user role lacks write ACL even with active transaction',
            input: [
              { userRoles: ['Trader'], isSudo: false, transactionActive: true, userId: 'u-101' },
              { moduleRoleRules: { Trader: { read: true, write: false } }, requiresTransactionForWrite: true },
              'write'
            ],
            expected: { allowed: false, effectiveMode: 'USER', auditReason: 'ACL_DENIED', requireTransaction: true }
          },
          {
            description: 'Allows SUDO bypass on protected delete when transaction is active',
            input: [
              { userRoles: ['Guest'], isSudo: true, transactionActive: true, userId: 'u-sys' },
              { moduleRoleRules: { Admin: { delete: true } }, requiresTransactionForWrite: true },
              'delete'
            ],
            expected: { allowed: true, effectiveMode: 'SUDO', auditReason: 'SUDO_BYPASS', requireTransaction: true }
          },
          {
            description: 'Blocks mutation when transaction is inactive even for SUDO context',
            input: [
              { userRoles: ['Admin'], isSudo: true, transactionActive: false, userId: 'u-sys' },
              { moduleRoleRules: { Admin: { create: true } }, requiresTransactionForWrite: true },
              'create'
            ],
            expected: { allowed: false, effectiveMode: 'SUDO', auditReason: 'NO_ACTIVE_TRANSACTION', requireTransaction: true }
          },
          {
            description: 'Allows read action without active transaction when ACL grants read',
            input: [
              { userRoles: ['Viewer', 'Auditor'], isSudo: false, transactionActive: false, userId: 'u-aud' },
              { moduleRoleRules: { Auditor: { read: true } }, requiresTransactionForWrite: true },
              'read'
            ],
            expected: { allowed: true, effectiveMode: 'USER', auditReason: 'ACL_GRANTED', requireTransaction: false }
          }
        ]
      },
      {
        id: 'mx-02',
        title: 'IMendixObject Dirty-Member & State Delta Tracker',
        tier: 'Tier 1: Mendix Runtime, IContext & Core API',
        difficulty: 'Beginner',
        xp: 100,
        conceptExplanation: `<h4>Inside <code>IMendixObject</code> &amp; Member Dirty-Bit Tracking</h4>
<p>Every entity instance in Mendix Runtime is represented by an <code>IMendixObject</code> wrapping a map of <code>IMendixObjectMember&lt;T&gt;</code> instances (attributes and associations). Rather than storing a flat JSON blob, each member independently tracks its <code>MemberState</code> (<code>NORMAL</code> vs <code>CHANGED</code>) and original loaded value.</p>
<ul>
  <li><strong>Minimal SQL Generation:</strong> When <code>Core.commit()</code> executes on an existing object, Mendix calls <code>getChangedMembers(context)</code> and generates an <code>UPDATE table SET col1 = ?, changedDate = ? WHERE id = ?</code> statement containing <em>only</em> dirty columns—preserving concurrent updates made to unrelated columns by other sessions.</li>
  <li><strong>System Member Protection:</strong> Attributes like <code>id</code>, <code>createdDate</code>, <code>changedDate</code>, and <code>owner</code> are managed by the runtime kernel; application code must never freely forge system timestamps or GUID primary keys.</li>
</ul>`,
        mendixRosetta: {
          title: 'IMendixObject.getChangedMembers vs. ORM Dirty Checking (Hibernate / Prisma)',
          explanation: 'Mendix IMendixObject dirty-member tracking works just like JPA/Hibernate EntityManager snapshots or React form dirtyFields tracking. In a decoupled React + REST PATCH backend, sending only dirty delta fields instead of full-object PUT payloads prevents lost updates across concurrent tabs and minimizes SQL lock contention.'
        },
        interviewQuestion: {
          targetFirms: 'UBS / Barclays / Cognizant Enterprise Digital',
          question: 'Why does Mendix track dirty state per IMendixObjectMember instead of overwriting every column on Core.commit(), and what happens when you commit an unmodified object?',
          whatInterviewerExpects: 'Explanation of partial UPDATE SQL generation, avoiding stale overwrite of unrelated columns during concurrent edits, member states (NORMAL vs CHANGED), and how committing a clean object skips redundant SQL UPDATEs (unless BeforeCommit mutates a member).',
          trapToAvoid: 'Claiming Mendix always sends a full row UPDATE for all attributes or triggers database writes unconditionally on clean objects.',
          modelAnswer: '<p>Mendix tracks dirty flags individually on each <code>IMendixObjectMember</code>. When <code>Core.commit()</code> runs on an existing entity, the runtime collects only changed members to emit a minimal <code>UPDATE</code> statement. This avoids clobbering concurrent changes on untouched columns and skips SQL execution altogether if no member is dirty (note: <code>BeforeCommit</code> events still fire first and may dirty a member, triggering the write).</p>'
        },
        beginnerGuide: "<h4>What Is Dirty-Member Tracking?</h4>\n      <p>Suppose a TradeOrder has 25 fields, and a compliance officer updates only the <code>reviewNotes</code> field. Instead of rewriting all 25 columns in PostgreSQL—and accidentally overwriting another trader's simultaneous update to <code>limitPrice</code>—Mendix marks only <code>reviewNotes</code> as <strong>dirty (CHANGED)</strong>.</p>\n      <h4>What Breaks in Monolithic Mendix Apps Without Understanding This?</h4>\n      <ul>\n        <li><strong>Overwriting System Fields:</strong> Beginners building custom REST import mappings or Java Actions sometimes try to copy <code>createdDate</code> or <code>owner</code> directly from incoming JSON, triggering runtime security errors or corrupting audit metadata.</li>\n        <li><strong>Phantom Empty Commits:</strong> Calling <code>Core.commit()</code> inside loops on unchanged objects still triggers <code>BeforeCommit</code> event handlers, wasting CPU even when zero columns changed.</li>\n      </ul>\n      <h4>Step-by-Step Mental Model</h4>\n      <ol>\n        <li><strong>Separate System Fields:</strong> Strip protected fields like <code>id</code>, <code>createdDate</code>, <code>changedDate</code>, and <code>owner</code> into a blocked list.</li>\n        <li><strong>Compare Old vs New:</strong> For existing objects, emit a <code>patch</code> containing only attributes whose values differ from <code>originalState</code>.</li>\n        <li><strong>Skip No-Op Writes:</strong> Set <code>isDirty = changedKeys.length &gt; 0</code> so the backend skips unnecessary SQL <code>UPDATE</code> statements.</li>\n      </ol>",
        mendixComparison: {
          inMendix: "Every <code>IMendixObject</code> tracks <code>MemberState.CHANGED</code> per attribute/association internally. Calling <code>Core.commit()</code> generates a partial SQL <code>UPDATE</code> containing only changed columns.",
          inFullStack: "In React + TypeScript + Headless OData/REST, the frontend tracks dirty fields (e.g., React Hook Form <code>dirtyFields</code>) and sends an HTTP <code>PATCH</code> payload with only modified keys to Mendix, avoiding full-object <code>PUT</code> overwrites.",
          mentalBridge: "<code>computeMemberDelta()</code> is the exact TypeScript equivalent of <code>IMendixObject.getChangedMembers(context)</code> paired with an HTTP <code>PATCH</code> builder."
        },
        realtimeExample: {
          title: "React Compliance Workbench Dirty-Field OData PATCH",
          scenario: "In NexusTrade, an analyst edits only the RiskStatus and AnalystNote on a 40-column TradeAlert form. Before calling the Mendix OData PATCH endpoint, the React BFF adapter computes the minimal dirty delta and strips read-only system attributes.",
          code: "// React / BFF Adapter: patchTradeAlert.ts\nexport async function patchTradeAlert(original: TradeAlert, draft: TradeAlert, etag: string) {\n  const delta = computeMemberDelta(original, draft, ['id', 'createdDate', 'changedDate', 'owner']);\n  if (!delta.isDirty) {\n    return { skipped: true, reason: 'NO_CHANGED_MEMBERS' };\n  }\n  const res = await fetch(`/odata/v4/Compliance/TradeAlerts('${original.id}')`, {\n    method: 'PATCH',\n    headers: { 'Content-Type': 'application/json', 'If-Match': etag },\n    body: JSON.stringify(delta.patch)\n  });\n  if (!res.ok) throw new Error(`OData PATCH failed: ${res.status}`);\n  return { skipped: false, updatedKeys: delta.changedKeys };\n}",
          walkthrough: "Notice how <code>computeMemberDelta()</code> blocks system attributes and produces a compact <code>delta.patch</code> object. If the analyst clicked Save without changing anything, <code>!delta.isDirty</code> short-circuits before even opening an HTTP connection to Mendix."
        },
        interviewQuestions: [
          {
            targetFirms: "UBS / Barclays / Cognizant Enterprise Digital",
            question: "Why does Mendix track dirty state per IMendixObjectMember instead of overwriting every column on Core.commit(), and what happens when you commit an unmodified object?",
            whatInterviewerExpects: "Explanation of partial UPDATE SQL generation, avoiding stale overwrite of unrelated columns during concurrent edits, member states (NORMAL vs CHANGED), and how committing a clean object skips redundant SQL UPDATEs (unless BeforeCommit mutates a member).",
            trapToAvoid: "Claiming Mendix always sends a full row UPDATE for all attributes or triggers database writes unconditionally on clean objects.",
            modelAnswer: "<p>Mendix tracks dirty flags individually on each <code>IMendixObjectMember</code>. When <code>Core.commit()</code> runs on an existing entity, the runtime collects only changed members to emit a minimal <code>UPDATE</code> statement. This avoids clobbering concurrent changes on untouched columns and skips SQL execution altogether if no member is dirty (note: <code>BeforeCommit</code> events still fire first and may dirty a member, triggering the write).</p>"
          },
          {
            targetFirms: "UBS / Mendix Platform Engineering",
            question: "How does Mendix handle Core.commit() when a BeforeCommit event handler modifies an attribute on an otherwise clean IMendixObject?",
            whatInterviewerExpects: "BeforeCommit runs before the dirty check finalizes SQL generation; mutating a member inside BeforeCommit marks that member CHANGED and causes an UPDATE statement to execute.",
            trapToAvoid: "Saying clean objects bypass BeforeCommit handlers completely.",
            modelAnswer: "<p><code>Core.commit()</code> still invokes <code>BeforeCommit</code> event microflows even if no members were dirty when commit was called. If the <code>BeforeCommit</code> handler sets an attribute (like <code>LastReviewedAt</code>), that member flips to <code>CHANGED</code>, so Mendix emits an <code>UPDATE</code> for that column. Only if zero members are dirty after <code>BeforeCommit</code> finishes is the SQL <code>UPDATE</code> skipped.</p>"
          },
          {
            targetFirms: "Deloitte / Accenture Digital",
            question: "Why should a decoupled React frontend send HTTP PATCH with dirty fields instead of HTTP PUT with the entire entity JSON?",
            whatInterviewerExpects: "Preventing silent overwrites of concurrent updates to unrelated fields, reducing payload size, and avoiding accidental resets of server-owned or hidden fields.",
            trapToAvoid: "Saying PUT and PATCH behave identically in OData v4.",
            modelAnswer: "<p>HTTP <code>PUT</code> replaces the entire resource representation—if the React client holds stale values for fields owned by another workflow (like <code>SettlementStatus</code>), <code>PUT</code> silently reverts them. Sending <code>PATCH</code> with only dirty fields plus an <code>If-Match</code> ETag updates only modified columns and reduces network and database lock overhead.</p>"
          }
        ],
        problemStatement: `<p>Implement <code>computeMemberDelta(originalState, mutatedState, systemAttributes)</code> to compute minimal attribute patches and block illegal system-attribute overrides.</p>
<h4>Parameters</h4>
<ul>
  <li><code>originalState</code>: Plain object of persisted values, or <code>null</code> if the entity is newly instantiated.</li>
  <li><code>mutatedState</code>: Plain object of proposed attribute values.</li>
  <li><code>systemAttributes</code>: Optional array of protected attribute keys (defaults to <code>['id', 'createdDate', 'changedDate', 'owner']</code>).</li>
</ul>
<h4>Return Value</h4>
<p>Return <code>{ objectState, changedKeys, patch, blockedSystemKeys }</code> where:</p>
<ul>
  <li><code>objectState</code>: <code>'NEW'</code> if <code>originalState === null</code>; otherwise <code>'CHANGED'</code> if <code>changedKeys.length &gt; 0</code>, else <code>'NORMAL'</code>.</li>
  <li><code>changedKeys</code>: Sorted array of non-system keys whose values differ from <code>originalState</code> (or all non-system keys in <code>mutatedState</code> when <code>NEW</code>).</li>
  <li><code>patch</code>: Object containing only the <code>changedKeys</code> and their new values.</li>
  <li><code>blockedSystemKeys</code>: Sorted array of system keys present in <code>mutatedState</code> (if <code>NEW</code>) or differing from <code>originalState</code> (if existing).</li>
</ul>
<h4>Example</h4>
<pre><code>computeMemberDelta(
  { id: '1', status: 'OPEN', amount: 100 },
  { id: '999', status: 'APPROVED', amount: 100 }
);
// { objectState: 'CHANGED', changedKeys: ['status'], patch: { status: 'APPROVED' }, blockedSystemKeys: ['id'] }</code></pre>`,
        functionName: 'computeMemberDelta',
        starterCode: `/**
 * Computes IMendixObject dirty attribute patch while guarding protected system members.
 * @param {Object|null} originalState
 * @param {Object} mutatedState
 * @param {string[]} [systemAttributes]
 * @returns {{ objectState: string, changedKeys: string[], patch: Object, blockedSystemKeys: string[] }}
 */
function computeMemberDelta(originalState, mutatedState, systemAttributes = ['id', 'createdDate', 'changedDate', 'owner']) {
  // Implement dirty-member diffing
}`,
        referenceSolution: `function computeMemberDelta(originalState, mutatedState, systemAttributes = ['id', 'createdDate', 'changedDate', 'owner']) {
  const sysSet = new Set(systemAttributes || []);
  const changedKeys = [];
  const blockedSystemKeys = [];
  const patch = {};
  const isNew = originalState === null;

  const keys = Object.keys(mutatedState || {}).sort();
  for (const key of keys) {
    const nextVal = mutatedState[key];
    if (isNew) {
      if (sysSet.has(key)) {
        blockedSystemKeys.push(key);
      } else {
        changedKeys.push(key);
        patch[key] = nextVal;
      }
      continue;
    }

    const prevVal = originalState[key];
    const isDifferent = JSON.stringify(prevVal) !== JSON.stringify(nextVal);
    if (!isDifferent) continue;

    if (sysSet.has(key)) {
      blockedSystemKeys.push(key);
    } else {
      changedKeys.push(key);
      patch[key] = nextVal;
    }
  }

  const objectState = isNew ? 'NEW' : (changedKeys.length > 0 ? 'CHANGED' : 'NORMAL');
  return {
    objectState,
    changedKeys,
    patch,
    blockedSystemKeys
  };
}`,
        hints: [
          'Convert <code>systemAttributes</code> into a <code>Set</code> and iterate over <code>Object.keys(mutatedState).sort()</code> so output key arrays are naturally sorted.',
          'Compare values safely (including nested arrays like association ID lists) using deterministic deep comparison or <code>JSON.stringify</code>, and remember to emit <code>objectState: \'NEW\'</code> whenever <code>originalState === null</code>.'
        ],
        tests: [
          {
            description: 'Detects changed non-system fields and blocks attempts to tamper with id',
            input: [
              { id: 'mx-10', status: 'OPEN', notional: 50000, owner: 'u1' },
              { id: 'mx-99', status: 'ESCALATED', notional: 50000, owner: 'u1' }
            ],
            expected: {
              objectState: 'CHANGED',
              changedKeys: ['status'],
              patch: { status: 'ESCALATED' },
              blockedSystemKeys: ['id']
            }
          },
          {
            description: 'Returns NORMAL with empty patch when no fields changed',
            input: [
              { id: 'mx-10', status: 'OPEN', tags: ['AML'] },
              { id: 'mx-10', status: 'OPEN', tags: ['AML'] }
            ],
            expected: {
              objectState: 'NORMAL',
              changedKeys: [],
              patch: {},
              blockedSystemKeys: []
            }
          },
          {
            description: 'Marks state NEW when originalState is null and excludes system attributes',
            input: [
              null,
              { id: 'forged', createdDate: '2020-01-01', tradeRef: 'NX-400', notional: 120000 }
            ],
            expected: {
              objectState: 'NEW',
              changedKeys: ['notional', 'tradeRef'],
              patch: { notional: 120000, tradeRef: 'NX-400' },
              blockedSystemKeys: ['createdDate', 'id']
            }
          }
        ]
      },
      {
        id: 'mx-03',
        title: 'Non-Persistent Entity (NPE) Memory Graph & GC Reachability',
        tier: 'Tier 1: Mendix Runtime, IContext & Core API',
        difficulty: 'Beginner',
        xp: 100,
        conceptExplanation: `<h4>NPE Memory Retention &amp; Session Heap Leaks</h4>
<p>Non-Persistent Entities (NPEs) never hit PostgreSQL. Instead, Mendix allocates them in JVM Runtime memory (and/or serializes reachable NPE state into the client state payload). Because developers never call <code>Core.delete()</code> on transient NPEs, they depend on the Mendix Garbage Collector / state reachability sweeper.</p>
<ul>
  <li><strong>The Root Retention Trap:</strong> If an NPE (e.g., <code>ImportPreviewRow</code> or <code>SearchPayload</code>) holds an association path back to <code>System.Session</code> or an active page view entity, it stays strongly reachable across user navigation and balloons JVM heap per concurrent user.</li>
  <li><strong>Reachability Mark-and-Sweep:</strong> At request/page teardown, Mendix retains only objects reachable from active GC roots (active Session, active Page views) and reclaims unreachable islands.</li>
</ul>`,
        mendixRosetta: {
          title: 'Mendix NPE Session Leaks vs. React State / Closure Retention',
          explanation: 'Attaching thousands of temporary NPEs to System.Session in Mendix is identical to dumping large transient API arrays into a top-level Zustand global store or long-lived React Context without cleanup on component unmount. Both pin unreachable-looking UI objects to long-lived GC roots and degrade memory under concurrent load.'
        },
        interviewQuestion: {
          targetFirms: 'HSBC / Capgemini Financial Services / Accenture Cloud First',
          question: 'How does Mendix manage Non-Persistent Entity (NPE) garbage collection, and what single domain-model mistake causes an OutOfMemoryError across concurrent sessions?',
          whatInterviewerExpects: 'Understanding that NPEs are retained as long as an association path exists to System.Session or an active client widget/page root, and that holding unbounded NPE lists directly from Session or User leaks memory until session expiry.',
          trapToAvoid: 'Saying "NPEs are automatically deleted as soon as the microflow finishes" without noting Session/Client reachability.',
          modelAnswer: '<p>NPEs live in runtime/client state rather than the SQL database, and Mendix collects them only when no reference path connects them to active GC roots such as <code>System.Session</code> or open client pages. If you associate temporary wizard or batch-upload NPEs directly to <code>System.Session</code> (or leave a <code>1-*</code> association owned by <code>Session</code>) without unlinking or deleting them, those objects stay pinned in memory for the entire session lifetime, triggering heap exhaustion at scale.</p>'
        },
        beginnerGuide: "<h4>What Are Non-Persistent Entities (NPEs) and Why Do They Leak?</h4>\n      <p>Think of Persistent Entities as files saved on your hard drive (PostgreSQL), and <strong>Non-Persistent Entities (NPEs)</strong> as variables sitting in RAM for a user's screen. Because Mendix never stores NPEs in the database, Mendix cleans them up automatically—<em>unless</em> they are still attached to a long-lived root like <code>System.Session</code>.</p>\n      <h4>What Breaks in Monolithic Mendix Apps?</h4>\n      <ul>\n        <li><strong>The Session Anchor Trap:</strong> A developer attaches a temporary 5,000-row search-result NPE list to <code>$currentSession</code> so multiple pages can read it. Even after the user navigates away, those 5,000 NPEs stay pinned in JVM heap until the session expires!</li>\n        <li><strong>Container OOM Crashes:</strong> Multiply 5,000 pinned NPEs by 400 concurrent users and the Mendix JVM hits <code>OutOfMemoryError</code> and restarts, kicking every user offline.</li>\n      </ul>\n      <h4>Step-by-Step Mental Model</h4>\n      <ol>\n        <li><strong>Identify GC Roots:</strong> Start from active roots (<code>System.Session</code>, active browser page contexts).</li>\n        <li><strong>Walk Reachable References:</strong> Perform a BFS/DFS traversal across NPE associations starting at the roots.</li>\n        <li><strong>Sweep Unreachable Nodes:</strong> Any NPE not reachable from a root can be garbage collected; anything still linked to Session stays alive in heap!</li>\n      </ol>",
        mendixComparison: {
          inMendix: "Mendix tracks NPE reachability in the client/runtime state graph. Any NPE linked to <code>System.Session</code> or an active page parameter survives across requests until explicitly unlinked or session timeout.",
          inFullStack: "In a decoupled React app, transient UI state lives in the <em>browser</em> (React component state / TanStack Query cache with <code>gcTime</code>), keeping the Mendix JVM completely stateless and free of per-user NPE memory graphs.",
          mentalBridge: "Moving UI view-models from Mendix NPEs into React client state is like moving heavy temporary arrays off your backend server RAM onto each user's own browser."
        },
        realtimeExample: {
          title: "Auditing NPE Memory Retention Before Decoupling Search Results",
          scenario: "NexusTrade originally rendered a 10,000-row trade screener using Mendix NPEs associated to Session, causing 4GB heap spikes. The architect runs a reachability audit to detect how much heap stays pinned to System.Session versus reclaimable page-scoped NPEs.",
          code: "// Memory Diagnostic: Audit Session-Pinned NPEs\nfunction auditSessionMemory(npeGraph, activeSessionRoots) {\n  const report = sweepUnreachableNPEs(npeGraph, activeSessionRoots);\n  if (report.retainedBytes > 50 * 1024 * 1024) {\n    console.warn('ALERT: Session-pinned NPE heap exceeded 50MB!', {\n      retainedCount: report.reachableIds.length,\n      reclaimableCount: report.sweptIds.length\n    });\n  }\n  return report;\n}",
          walkthrough: "<code>sweepUnreachableNPEs()</code> performs a breadth-first search from <code>activeSessionRoots</code>. Any NPE reachable from the session counts toward <code>retainedBytes</code>—showing exactly why migrating transient screen NPEs into a React Pluggable Widget or BFF pagination query frees server RAM immediately."
        },
        interviewQuestions: [
          {
            targetFirms: "HSBC / Capgemini Financial Services / Accenture Cloud First",
            question: "How does Mendix manage Non-Persistent Entity (NPE) garbage collection, and what single domain-model mistake causes an OutOfMemoryError across concurrent sessions?",
            whatInterviewerExpects: "Understanding that NPEs are retained as long as an association path exists to System.Session or an active client widget/page root, and that holding unbounded NPE lists directly from Session or User leaks memory until session expiry.",
            trapToAvoid: "Saying \"NPEs are automatically deleted as soon as the microflow finishes\" without noting Session/Client reachability.",
            modelAnswer: "<p>NPEs live in runtime/client state rather than the SQL database, and Mendix collects them only when no reference path connects them to active GC roots such as <code>System.Session</code> or open client pages. If you associate temporary wizard or batch-upload NPEs directly to <code>System.Session</code> (or leave a <code>1-*</code> association owned by <code>Session</code>) without unlinking or deleting them, those objects stay pinned in memory for the entire session lifetime, triggering heap exhaustion at scale.</p>"
          },
          {
            targetFirms: "Siemens / ING / Mendix Architect Panel",
            question: "How does moving UI search/filter view-models from Mendix NPEs to a React frontend change Mendix JVM sizing and horizontal scaling?",
            whatInterviewerExpects: "Eliminates per-user heap growth on Mendix runtime containers, lowers GC pause frequency, and removes sticky-session pressure when scaling Mendix pods horizontally.",
            trapToAvoid: "Saying NPEs are always faster than persistent entities in every scenario without considering session heap accumulation.",
            modelAnswer: "<p>When transient filter and grid view-models live in React state instead of Mendix NPEs, the Mendix runtime no longer holds megabytes of per-user object graphs in JVM memory between requests. That slashes JVM heap requirements, dramatically reduces Stop-the-World GC pauses, and allows stateless horizontal scaling across Kubernetes replicas without worrying about large session state replication.</p>"
          },
          {
            targetFirms: "Accenture / Cognizant",
            question: "When a Mendix page closes, why might an NPE associated with a Persistent Entity still fail to be garbage collected immediately?",
            whatInterviewerExpects: "If the Persistent Entity itself is referenced by the Session or another open widget/context, or if client state sync hasn't dropped the association reference, the NPE stays reachable from a live root.",
            trapToAvoid: "Claiming NPEs are deleted automatically the instant a microflow ends regardless of associations.",
            modelAnswer: "<p>Mendix NPE garbage collection is reachability-based, not purely microflow-scoped. If an NPE is associated with <code>System.Session</code> or an active page-level Persistent Entity held in the client state tree, the runtime keeps that NPE alive across subsequent requests until the association is cleared or the parent context is disposed.</p>"
          }
        ],
        problemStatement: `<p>Implement <code>sweepUnreachableNPEs(nodes, roots)</code> using graph traversal from active GC root IDs to distinguish retained NPEs from reclaimable memory.</p>
<h4>Parameters</h4>
<ul>
  <li><code>nodes</code>: Array of <code>{ id: string, bytes: number, associations: string[] }</code> (directed references to associated object IDs).</li>
  <li><code>roots</code>: Array of root node IDs (e.g., <code>['System.Session']</code>).</li>
</ul>
<h4>Return Value</h4>
<p>Return <code>{ retainedIds, reclaimedIds, retainedBytes, reclaimedBytes }</code> preserving the input order of <code>nodes</code> for both ID arrays.</p>
<h4>Example</h4>
<pre><code>sweepUnreachableNPEs(
  [
    { id: 'Session', bytes: 512, associations: ['Filter'] },
    { id: 'Filter', bytes: 1024, associations: [] },
    { id: 'OldGrid', bytes: 8192, associations: ['OldRow'] },
    { id: 'OldRow', bytes: 4096, associations: ['OldGrid'] }
  ],
  ['Session']
);
// retainedIds: ['Session', 'Filter'], reclaimedIds: ['OldGrid', 'OldRow']
// retainedBytes: 1536, reclaimedBytes: 12288</code></pre>`,
        functionName: 'sweepUnreachableNPEs',
        starterCode: `/**
 * Traverses NPE reference graph from active GC roots and calculates reclaimed heap bytes.
 * @param {Array<{ id: string, bytes: number, associations: string[] }>} nodes
 * @param {string[]} roots
 * @returns {{ retainedIds: string[], reclaimedIds: string[], retainedBytes: number, reclaimedBytes: number }}
 */
function sweepUnreachableNPEs(nodes, roots) {
  // Implement reachability mark-and-sweep
}`,
        referenceSolution: `function sweepUnreachableNPEs(nodes, roots) {
  const nodeMap = new Map();
  for (const n of nodes) {
    nodeMap.set(n.id, n);
  }

  const visited = new Set();
  const queue = [];

  for (const r of roots) {
    if (nodeMap.has(r) && !visited.has(r)) {
      visited.add(r);
      queue.push(r);
    }
  }

  let head = 0;
  while (head < queue.length) {
    const currId = queue[head++];
    const curr = nodeMap.get(currId);
    const neighbors = (curr && Array.isArray(curr.associations)) ? curr.associations : [];
    for (const nextId of neighbors) {
      if (nodeMap.has(nextId) && !visited.has(nextId)) {
        visited.add(nextId);
        queue.push(nextId);
      }
    }
  }

  const retainedIds = [];
  const reclaimedIds = [];
  let retainedBytes = 0;
  let reclaimedBytes = 0;

  for (const n of nodes) {
    if (visited.has(n.id)) {
      retainedIds.push(n.id);
      retainedBytes += n.bytes;
    } else {
      reclaimedIds.push(n.id);
      reclaimedBytes += n.bytes;
    }
  }

  return { retainedIds, reclaimedIds, retainedBytes, reclaimedBytes };
}`,
        hints: [
          'Index all <code>nodes</code> in a <code>Map</code> by <code>id</code>, then perform BFS or DFS starting from all <code>roots</code> that exist in the map.',
          'Track visited IDs in a <code>Set</code> so cyclic associations between two unreachable NPEs do not cause an infinite loop and are still cleanly reclaimed.'
        ],
        tests: [
          {
            description: 'Retains Session-reachable graph and reclaims cyclic orphaned NPE island',
            input: [
              [
                { id: 'Session', bytes: 512, associations: ['ActiveFilter'] },
                { id: 'ActiveFilter', bytes: 1024, associations: [] },
                { id: 'OrphanGrid', bytes: 8192, associations: ['OrphanRow'] },
                { id: 'OrphanRow', bytes: 4096, associations: ['OrphanGrid'] }
              ],
              ['Session']
            ],
            expected: {
              retainedIds: ['Session', 'ActiveFilter'],
              reclaimedIds: ['OrphanGrid', 'OrphanRow'],
              retainedBytes: 1536,
              reclaimedBytes: 12288
            }
          },
          {
            description: 'Handles multiple roots and shared child references without double-counting',
            input: [
              [
                { id: 'Session', bytes: 200, associations: ['SharedUser'] },
                { id: 'PageView', bytes: 300, associations: ['SharedUser'] },
                { id: 'SharedUser', bytes: 500, associations: [] },
                { id: 'StaleModal', bytes: 1500, associations: [] }
              ],
              ['Session', 'PageView']
            ],
            expected: {
              retainedIds: ['Session', 'PageView', 'SharedUser'],
              reclaimedIds: ['StaleModal'],
              retainedBytes: 1000,
              reclaimedBytes: 1500
            }
          },
          {
            description: 'Reclaims all nodes when no valid root exists',
            input: [
              [
                { id: 'N1', bytes: 100, associations: ['N2'] },
                { id: 'N2', bytes: 250, associations: [] }
              ],
              ['MissingRoot']
            ],
            expected: {
              retainedIds: [],
              reclaimedIds: ['N1', 'N2'],
              retainedBytes: 0,
              reclaimedBytes: 350
            }
          }
        ]
      },
      {
        id: 'mx-04',
        title: 'Transaction Savepoint & Rollback State Machine',
        tier: 'Tier 1: Mendix Runtime, IContext & Core API',
        difficulty: 'Beginner',
        xp: 120,
        conceptExplanation: `<h4>JDBC Savepoints &amp; Mendix Sub-Microflow Error Handlers</h4>
<p>In Mendix, a top-level request microflow initiates a single database transaction on <code>IContext</code>. When a nested sub-microflow configures <em>Custom with Rollback</em> error handling, the Mendix Runtime issues a JDBC <code>SAVEPOINT</code> prior to entering that sub-microflow.</p>
<ul>
  <li><strong>Custom with Rollback:</strong> Rolls back SQL writes back to the savepoint created before the sub-microflow, preserving earlier valid work in the parent microflow while letting error recovery logic proceed and commit.</li>
  <li><strong>Standard Rollback:</strong> Issues a full transaction <code>ROLLBACK</code> across the entire request—discarding all writes since the transaction began.</li>
</ul>`,
        mendixRosetta: {
          title: 'Mendix Error Handling Savepoints vs. PostgreSQL Nested Transactions',
          explanation: 'PostgreSQL does not support true nested transactions, so both Mendix sub-microflow "Custom with Rollback" and Prisma/Knex nested transaction blocks emulate partial rollbacks under the hood using SQL SAVEPOINT and ROLLBACK TO SAVEPOINT commands.'
        },
        interviewQuestion: {
          targetFirms: 'Morgan Stanley / BNP Paribas / TCS Digital Architect',
          question: 'Inside a Mendix microflow, Activity A commits an AuditLog, Activity B calls a sub-microflow with "Custom without Rollback" that commits half its data and fails, and the parent continues and finishes. What actually persists in PostgreSQL?',
          whatInterviewerExpects: 'Recognition that the outer microflow holds the single DB transaction; "Custom without Rollback" does NOT roll back the sub-microflow SQL statements back to a savepoint, so partial mutations before the exception remain in the active transaction and commit when the parent microflow ends cleanly.',
          trapToAvoid: 'Assuming Core.commit() writes to DB immediately and independently, or confusing "Custom without Rollback" with savepoint rollback.',
          modelAnswer: '<p>Because Mendix executes the microflow chain inside one outer database transaction, <code>Custom without Rollback</code> catches the exception without rolling back to a JDBC savepoint. Therefore, Activity A\'s AuditLog AND any objects committed inside the sub-microflow <em>prior</em> to the throwing activity stay in the transaction buffer and are permanently persisted when the parent microflow commits at its end event—often leaving half-written corrupt state unless <code>Custom with Rollback</code> is used.</p>'
        },
        beginnerGuide: "<h4>What Are Savepoints and Rollback Strategies?</h4>\n      <p>Think of a video game checkpoint. When a microflow calls a sub-microflow, Mendix places a PostgreSQL <strong><code>SAVEPOINT</code></strong> right before the sub-microflow starts. If the sub-microflow crashes, Mendix decides whether to rewind only back to that checkpoint (<em>Custom with Rollback</em>), keep going anyway (<em>Custom without Rollback</em>), or crash the entire outer transaction.</p>\n      <h4>What Breaks in Monolithic Mendix Apps?</h4>\n      <ul>\n        <li><strong>Half-Written Financial Data:</strong> Selecting <em>Custom without Rollback</em> after a sub-microflow already called <code>Commit</code> leaves partial changes inside the parent transaction—so if the parent finishes, corrupted half-state lands permanently in PostgreSQL!</li>\n        <li><strong>Accidental Log Loss:</strong> Putting an Error Audit Log commit inside the same transaction that rolls back erases the very error record you needed to debug the failure.</li>\n      </ul>\n      <h4>Step-by-Step Mental Model</h4>\n      <ol>\n        <li><strong>Track Savepoint Stack:</strong> Push a snapshot of uncommitted state whenever a sub-microflow with rollback protection begins.</li>\n        <li><strong>Apply Mutations in Isolation:</strong> Record writes inside the active transaction buffer.</li>\n        <li><strong>Handle Errors Deterministically:</strong> On <code>CUSTOM_WITH_ROLLBACK</code>, restore the latest savepoint; on <code>CUSTOM_WITHOUT_ROLLBACK</code>, keep prior writes; on <code>ABORT_TRANSACTION</code>, discard everything.</li>\n      </ol>",
        mendixComparison: {
          inMendix: "Studio Pro exposes transaction savepoints visually via Error Handling properties on microflow activities: <em>Rollback</em>, <em>Custom with Rollback</em>, and <em>Custom without Rollback</em>.",
          inFullStack: "In Node.js/PostgreSQL/Java, you manage transactions explicitly with <code>BEGIN</code>, <code>SAVEPOINT sp1</code>, <code>ROLLBACK TO SAVEPOINT sp1</code>, and <code>COMMIT</code>—making every partial-rollback boundary explicit in code.",
          mentalBridge: "Mendix \"Custom with Rollback\" is literally a visual wrapper around SQL <code>SAVEPOINT</code> + <code>ROLLBACK TO SAVEPOINT</code>."
        },
        realtimeExample: {
          title: "NexusTrade Order Enrichment with Safe Savepoint Recovery",
          scenario: "During NexusTrade order ingestion, validating core order lines must stay atomic, while an optional Secondary Enrichment sub-flow uses Custom with Rollback so a failure in enrichment rewinds only the enrichment changes without losing the main order.",
          code: "// Simulated Transaction Coordinator for Mendix Savepoint Verification\nconst ops = [\n  { type: 'WRITE', key: 'orderStatus', value: 'VALIDATED' },\n  { type: 'SAVEPOINT' },\n  { type: 'WRITE', key: 'enrichmentScore', value: 92 },\n  { type: 'ERROR', handling: 'CUSTOM_WITH_ROLLBACK' },\n  { type: 'WRITE', key: 'enrichmentFallback', value: 'MANUAL_QUEUE' },\n  { type: 'COMMIT' }\n];\nconst result = simulateTransactionFlow(ops);\n// result.committedState => { orderStatus: 'VALIDATED', enrichmentFallback: 'MANUAL_QUEUE' }",
          walkthrough: "When the enrichment step throws an error with <code>CUSTOM_WITH_ROLLBACK</code>, <code>simulateTransactionFlow()</code> pops the savepoint and discards <code>enrichmentScore: 92</code>, while preserving <code>orderStatus: \"VALIDATED\"</code> and allowing the fallback route to commit cleanly."
        },
        interviewQuestions: [
          {
            targetFirms: "Morgan Stanley / BNP Paribas / TCS Digital Architect",
            question: "Inside a Mendix microflow, Activity A commits an AuditLog, Activity B calls a sub-microflow with \"Custom without Rollback\" that commits half its data and fails, and the parent continues and finishes. What actually persists in PostgreSQL?",
            whatInterviewerExpects: "Recognition that the outer microflow holds the single DB transaction; \"Custom without Rollback\" does NOT roll back the sub-microflow SQL statements back to a savepoint, so partial mutations before the exception remain in the active transaction and commit when the parent microflow ends cleanly.",
            trapToAvoid: "Assuming Core.commit() writes to DB immediately and independently, or confusing \"Custom without Rollback\" with savepoint rollback.",
            modelAnswer: "<p>Because Mendix executes the microflow chain inside one outer database transaction, <code>Custom without Rollback</code> catches the exception without rolling back to a JDBC savepoint. Therefore, Activity A's AuditLog AND any objects committed inside the sub-microflow <em>prior</em> to the throwing activity stay in the transaction buffer and are permanently persisted when the parent microflow commits at its end event—often leaving half-written corrupt state unless <code>Custom with Rollback</code> is used.</p>"
          },
          {
            targetFirms: "JPMorgan Chase / Goldman Sachs",
            question: "If you want an ErrorLog entity to persist in PostgreSQL even when the main microflow rolls back its transaction, how do you achieve that cleanly?",
            whatInterviewerExpects: "Using a separate transaction context (e.g. Task Queue / async log writer / separate system transaction after rollback or Mendix LogNode) rather than committing inside the failing outer transaction.",
            trapToAvoid: "Saying \"just commit the ErrorLog inside the Error Handler flow\" — if the outer flow rethrows or rolls back the same transaction, that commit is wiped too.",
            modelAnswer: "<p>Any database write executed inside the outer <code>IContext</code> transaction gets wiped if that transaction rolls back. To persist error diagnostics reliably, either emit structured logs to the Mendix <code>ILogNode</code> (stdout/observability pipeline), enqueue a separate Task Queue job outside the failing transaction, or execute the error log write inside a dedicated independent context <em>after</em> handling the rollback so it never deadlocks on locks held by the failed transaction.</p>"
          },
          {
            targetFirms: "Siemens / Capgemini",
            question: "Why does calling an external REST API inside a Mendix database transaction create subtle inconsistency even when Rollback is enabled?",
            whatInterviewerExpects: "PostgreSQL rollback only undoes SQL changes, never external HTTP side effects already received by third-party services; requires Outbox pattern or Saga compensation.",
            trapToAvoid: "Assuming Mendix Rollback somehow reverses external REST POST calls.",
            modelAnswer: "<p>A Mendix transaction rollback only issues a PostgreSQL <code>ROLLBACK</code>; it cannot unsend an HTTP <code>POST</code> that already charged a card or notified an external clearing house. In decoupled architectures, you either commit an <code>OutboxEvent</code> locally and dispatch the HTTP call asynchronously, or attach a compensating action inside the error-handling path.</p>"
          }
        ],
        problemStatement: `<p>Implement <code>simulateTransactionFlow(operations)</code> to simulate Mendix transaction commit, full rollback, and JDBC savepoint partial-rollback semantics.</p>
<h4>Operations</h4>
<ul>
  <li><code>{ type: 'WRITE', key: string, value: any }</code> — writes key/value into uncommitted transaction state.</li>
  <li><code>{ type: 'SAVEPOINT', name: string }</code> — snapshots current transaction state on savepoint stack.</li>
  <li><code>{ type: 'ROLLBACK_TO', name: string }</code> — restores state to the most recent matching savepoint and discards newer savepoints (if missing, logs <code>'SAVEPOINT_MISSING:&lt;name&gt;'</code>).</li>
  <li><code>{ type: 'ROLLBACK_ALL' }</code> — discards all state and terminates transaction as <code>'ROLLED_BACK'</code>.</li>
  <li><code>{ type: 'COMMIT' }</code> — commits state and terminates transaction as <code>'COMMITTED'</code>.</li>
</ul>
<p>Operations occurring after termination are logged as <code>'IGNORED_AFTER_TERMINATION'</code>. If the sequence ends without <code>COMMIT</code>, implicitly roll back to empty state (<code>status: 'ROLLED_BACK'</code>).</p>
<p>Return <code>{ status, finalState, events }</code>.</p>
<h4>Example</h4>
<pre><code>simulateTransactionFlow([
  { type: 'WRITE', key: 'trade', value: 'INIT' },
  { type: 'SAVEPOINT', name: 'sp1' },
  { type: 'WRITE', key: 'trade', value: 'CORRUPT' },
  { type: 'ROLLBACK_TO', name: 'sp1' },
  { type: 'COMMIT' }
]);
// { status: 'COMMITTED', finalState: { trade: 'INIT' }, events: [...] }</code></pre>`,
        functionName: 'simulateTransactionFlow',
        starterCode: `/**
 * Simulates ACID transaction writes, savepoints, partial rollbacks, and commits.
 * @param {Array<Object>} operations
 * @returns {{ status: 'COMMITTED'|'ROLLED_BACK', finalState: Object, events: string[] }}
 */
function simulateTransactionFlow(operations) {
  // Implement savepoint transaction state machine
}`,
        referenceSolution: `function simulateTransactionFlow(operations) {
  let state = {};
  let savepoints = [];
  let terminatedStatus = null;
  const events = [];

  for (const op of operations || []) {
    if (terminatedStatus !== null) {
      events.push('IGNORED_AFTER_TERMINATION');
      continue;
    }

    switch (op.type) {
      case 'WRITE':
        state[op.key] = op.value;
        events.push('WRITE:' + op.key);
        break;

      case 'SAVEPOINT':
        savepoints.push({ name: op.name, snapshot: { ...state } });
        events.push('SAVEPOINT:' + op.name);
        break;

      case 'ROLLBACK_TO': {
        let foundIndex = -1;
        for (let i = savepoints.length - 1; i >= 0; i--) {
          if (savepoints[i].name === op.name) {
            foundIndex = i;
            break;
          }
        }
        if (foundIndex === -1) {
          events.push('SAVEPOINT_MISSING:' + op.name);
        } else {
          state = { ...savepoints[foundIndex].snapshot };
          savepoints = savepoints.slice(0, foundIndex + 1);
          events.push('ROLLBACK_TO:' + op.name);
        }
        break;
      }

      case 'ROLLBACK_ALL':
        state = {};
        savepoints = [];
        terminatedStatus = 'ROLLED_BACK';
        events.push('ROLLBACK_ALL');
        break;

      case 'COMMIT':
        savepoints = [];
        terminatedStatus = 'COMMITTED';
        events.push('COMMIT');
        break;

      default:
        events.push('UNKNOWN_OP');
    }
  }

  if (terminatedStatus === null) {
    return {
      status: 'ROLLED_BACK',
      finalState: {},
      events
    };
  }

  return {
    status: terminatedStatus,
    finalState: terminatedStatus === 'COMMITTED' ? state : {},
    events
  };
}`,
        hints: [
          'Store snapshots in a savepoint stack as shallow copies (<code>{ ...state }</code>) whenever a <code>SAVEPOINT</code> op executes.',
          'When rolling back to a savepoint, search backward from the top of the stack to find the latest matching name, restore a fresh copy of its snapshot, and truncate savepoints created after it.'
        ],
        tests: [
          {
            description: 'Restores savepoint snapshot and commits intact earlier state',
            input: [[
              { type: 'WRITE', key: 'audit', value: 'CREATED' },
              { type: 'SAVEPOINT', name: 'beforeSub' },
              { type: 'WRITE', key: 'audit', value: 'FAILED_STEP' },
              { type: 'WRITE', key: 'extra', value: 99 },
              { type: 'ROLLBACK_TO', name: 'beforeSub' },
              { type: 'COMMIT' }
            ]],
            expected: {
              status: 'COMMITTED',
              finalState: { audit: 'CREATED' },
              events: ['WRITE:audit', 'SAVEPOINT:beforeSub', 'WRITE:audit', 'WRITE:extra', 'ROLLBACK_TO:beforeSub', 'COMMIT']
            }
          },
          {
            description: 'Discards everything on ROLLBACK_ALL and ignores trailing operations',
            input: [[
              { type: 'WRITE', key: 'balance', value: 500 },
              { type: 'ROLLBACK_ALL' },
              { type: 'COMMIT' }
            ]],
            expected: {
              status: 'ROLLED_BACK',
              finalState: {},
              events: ['WRITE:balance', 'ROLLBACK_ALL', 'IGNORED_AFTER_TERMINATION']
            }
          },
          {
            description: 'Implicitly rolls back uncommitted writes if sequence ends without COMMIT',
            input: [[
              { type: 'WRITE', key: 'draft', value: 'UNSAVED' }
            ]],
            expected: {
              status: 'ROLLED_BACK',
              finalState: {},
              events: ['WRITE:draft']
            }
          }
        ]
      },
      {
        id: 'mx-05',
        title: 'Reference vs ReferenceSet Association Normalizer',
        tier: 'Tier 1: Mendix Runtime, IContext & Core API',
        difficulty: 'Beginner',
        xp: 120,
        conceptExplanation: `<h4>How Mendix Stores Associations in PostgreSQL</h4>
<p>In Mendix Domain Models, association multiplicity and ownership directly dictate database join-table topology:</p>
<ul>
  <li><strong>Reference (<code>1-*</code> / <code>1-1</code>):</strong> Stored as a single association table (or foreign-key link) indexed by the owner entity's GUID. Associating a <code>TradeLine</code> to an <code>Order</code> on the <em>child</em> side prevents rewriting a massive list of child IDs on the parent on every line addition.</li>
  <li><strong>ReferenceSet (<code>*-*</code>):</strong> Stored as a join-table pair <code>(owner_id, target_id)</code>. Incorrectly mutating ReferenceSets inside loops or referencing deleted target GUIDs introduces duplicate pairs and dangling orphan pointers.</li>
</ul>`,
        mendixRosetta: {
          title: 'Mendix ReferenceSet Join Tables vs. Normalized Relational Foreign Keys',
          explanation: 'In Mendix, setting ownership to "Both" or using ReferenceSet where a 1-to-Many Reference belongs causes lock contention on parent updates—analogous to storing an array column of foreign IDs in JSONB instead of a normalized child foreign key in PostgreSQL.'
        },
        interviewQuestion: {
          targetFirms: 'ING / ABN AMRO / Mendix Expert Services',
          question: 'Why does Mendix recommend placing ownership of a 1-to-Many association on the "Many" (child) entity rather than the "One" (parent) entity?',
          whatInterviewerExpects: 'Understanding that storing a list of child GUIDs on the parent causes parent-object lock contention, memory bloat when hydrating the parent, and stale overwrite conflicts when two users add children concurrently.',
          trapToAvoid: 'Saying "it makes no difference because SQL joins work both ways" without explaining Mendix object caching and ReferenceSet concurrency.',
          modelAnswer: '<p>When ownership is on the child (<code>Many</code>) side, adding a new child updates only the new child record\'s single scalar reference without touching or locking the parent object. If ownership were on the parent (e.g., via a ReferenceSet on <code>Order</code>), every concurrent child creation would mutate the parent\'s association list, causing database lock contention, full list serialization overhead, and dirty-state conflicts across concurrent sessions.</p>'
        },
        beginnerGuide: "<h4>Reference vs. ReferenceSet: Why Ownership Direction Matters</h4>\n      <p>In Mendix Domain Models, a <strong>Reference (1-to-Many)</strong> puts a single foreign key column on the child table—just like PostgreSQL. A <strong>ReferenceSet (Many-to-Many or parent-owned list)</strong> creates a separate join table and loads a list of IDs onto the owner object.</p>\n      <h4>What Breaks in Monolithic Mendix Apps?</h4>\n      <ul>\n        <li><strong>Parent Row Lock Storms:</strong> Putting association ownership on the \"One\" parent (or using ownership \"Both\") forces Mendix to update the parent's join list whenever any child is created. Two traders adding orders under the same Portfolio lock and collide on the Portfolio row!</li>\n        <li><strong>Dangling Association Ghosts:</strong> Deleting or migrating records without normalizing deduplicated links leaves stale orphan IDs that crash OData <code>$expand</code> queries.</li>\n      </ul>\n      <h4>Step-by-Step Mental Model</h4>\n      <ol>\n        <li><strong>Validate Target Existence:</strong> Filter out any target IDs not present in <code>validTargetIds</code> and record them in <code>danglingRefs</code>.</li>\n        <li><strong>Deduplicate Edges:</strong> Store valid edges in a <code>Set</code> per owner so duplicate join entries never inflate counts.</li>\n        <li><strong>Canonicalize Output:</strong> Sort owners and target IDs deterministically for predictable OData/graph serialization.</li>\n      </ol>",
        mendixComparison: {
          inMendix: "Studio Pro defaults 1-to-Many associations to child ownership (single FK column) and uses ReferenceSets (join tables) for Many-to-Many relationships. Choosing \"Both\" ownership adds hidden join overhead.",
          inFullStack: "In PostgreSQL + Prisma/SQL, 1-to-Many always uses a scalar <code>parent_id</code> foreign key with an index on the child table, while Many-to-Many uses an explicit normalized join table with composite primary keys <code>(owner_id, target_id)</code>.",
          mentalBridge: "Preferring Mendix child-owned Reference over parent-owned ReferenceSet is identical to preferring a child SQL foreign key over an unindexed JSONB ID array on the parent."
        },
        realtimeExample: {
          title: "Normalizing Mendix ReferenceSet Exports for Headless GraphQL/OData BFF",
          scenario: "During NexusTrade migration from a legacy Mendix ReferenceSet with ownership=\"Both\", duplicate and dangling Portfolio-to-Rule edges appear in batch exports. The BFF normalizer cleans the association graph before syncing to PostgreSQL.",
          code: "// BFF Migration Normalizer: cleanPortfolioRules.ts\nexport function syncNormalizedAssociations(rawExports: Array<{ ownerId: string; targetIds: string[] }>, activeRuleIds: string[]) {\n  const { adjacencyMap, danglingRefs, totalUniqueEdges } = normalizeAssociationGraph(rawExports, activeRuleIds);\n  if (danglingRefs.length > 0) {\n    console.warn(`Dropped ${danglingRefs.length} dangling Mendix ReferenceSet pointers`, danglingRefs);\n  }\n  return { adjacencyMap, totalUniqueEdges };\n}",
          walkthrough: "<code>normalizeAssociationGraph()</code> separates valid deduplicated association lists from <code>danglingRefs</code> pointing to deleted targets, ensuring the downstream React/BFF graph receives clean, deterministic edges."
        },
        interviewQuestions: [
          {
            targetFirms: "ING / ABN AMRO / Mendix Expert Services",
            question: "Why does Mendix recommend placing ownership of a 1-to-Many association on the \"Many\" (child) entity rather than the \"One\" (parent) entity?",
            whatInterviewerExpects: "Understanding that storing a list of child GUIDs on the parent causes parent-object lock contention, memory bloat when hydrating the parent, and stale overwrite conflicts when two users add children concurrently.",
            trapToAvoid: "Saying \"it makes no difference because SQL joins work both ways\" without explaining Mendix object caching and ReferenceSet concurrency.",
            modelAnswer: "<p>When ownership is on the child (<code>Many</code>) side, adding a new child updates only the new child record's single scalar reference without touching or locking the parent object. If ownership were on the parent (e.g., via a ReferenceSet on <code>Order</code>), every concurrent child creation would mutate the parent's association list, causing database lock contention, full list serialization overhead, and dirty-state conflicts across concurrent sessions.</p>"
          },
          {
            targetFirms: "ING / ABN AMRO",
            question: "When is a Mendix ReferenceSet genuinely the right choice instead of a child-owned Reference?",
            whatInterviewerExpects: "True Many-to-Many relationships (e.g. Traders <-> ComplianceBooks, Users <-> Roles) where an explicit intermediate link entity with extra attributes is not needed, or when selecting multiple existing tags via Reference Set Selector.",
            trapToAvoid: "Claiming ReferenceSets should never be used anywhere in Mendix.",
            modelAnswer: "<p>A ReferenceSet is appropriate for true Many-to-Many associations without link metadata—such as assigning multiple ComplianceJurisdictions to a TradeRule. Whenever the link itself needs audit timestamps, status, or ordering (or when concurrency on one side is high), model an explicit intermediate link entity with two 1-to-Many References instead.</p>"
          },
          {
            targetFirms: "Mendix Expert Services / Deloitte",
            question: "How does Mendix ReferenceSet ownership affect OData v4 $expand queries in a decoupled backend?",
            whatInterviewerExpects: "Join-table traversal adds an extra SQL join hop and large ReferenceSets can bloat $expand payloads unless capped with $top or exposed via explicit link entities.",
            trapToAvoid: "Saying OData $expand returns only scalar IDs for ReferenceSets without mentioning payload expansion limits.",
            modelAnswer: "<p>In Published OData v4, expanding a ReferenceSet traverses the underlying join table and materializes nested entity arrays. If a parent holds thousands of ReferenceSet links, an unguarded <code>$expand</code> pulls massive JSON payloads and slows down SQL joins—so architects expose an explicit paged link entity or enforce <code>$top</code>/<code>$select</code> constraints.</p>"
          }
        ],
        problemStatement: `<p>Implement <code>normalizeAssociationGraph(records, validTargetIds)</code> to clean, deduplicate, and audit Mendix association edges.</p>
<h4>Parameters</h4>
<ul>
  <li><code>records</code>: Array of <code>{ ownerId: string, targetIds: string[] }</code> (the same <code>ownerId</code> may appear multiple times).</li>
  <li><code>validTargetIds</code>: Array of existing valid target entity GUIDs.</li>
</ul>
<h4>Return Value</h4>
<p>Return <code>{ adjacencyMap, danglingRefs, totalUniqueEdges }</code> where:</p>
<ul>
  <li><code>adjacencyMap</code>: Plain object sorted by owner key, mapping each <code>ownerId</code> to a sorted, deduplicated array of valid target IDs.</li>
  <li><code>danglingRefs</code>: Deduplicated array of <code>{ ownerId, targetId }</code> for any target ID not in <code>validTargetIds</code>, sorted by <code>ownerId</code> then <code>targetId</code>.</li>
  <li><code>totalUniqueEdges</code>: Total count of valid unique edges across <code>adjacencyMap</code>.</li>
</ul>
<h4>Example</h4>
<pre><code>normalizeAssociationGraph(
  [{ ownerId: 'O1', targetIds: ['T2', 'T1', 'T2', 'GHOST'] }],
  ['T1', 'T2']
);
// adjacencyMap: { O1: ['T1', 'T2'] }, danglingRefs: [{ ownerId: 'O1', targetId: 'GHOST' }], totalUniqueEdges: 2</code></pre>`,
        functionName: 'normalizeAssociationGraph',
        starterCode: `/**
 * Normalizes and validates Mendix association adjacency records against valid target GUIDs.
 * @param {Array<{ ownerId: string, targetIds: string[] }>} records
 * @param {string[]} validTargetIds
 * @returns {{ adjacencyMap: Object, danglingRefs: Array<{ ownerId: string, targetId: string }>, totalUniqueEdges: number }}
 */
function normalizeAssociationGraph(records, validTargetIds) {
  // Implement association deduplication and integrity check
}`,
        referenceSolution: `function normalizeAssociationGraph(records, validTargetIds) {
  const validSet = new Set(validTargetIds || []);
  const validMap = new Map();
  const danglingMap = new Map();

  for (const rec of records || []) {
    if (!validMap.has(rec.ownerId)) {
      validMap.set(rec.ownerId, new Set());
    }
    const ownerValidSet = validMap.get(rec.ownerId);
    for (const tid of rec.targetIds || []) {
      if (validSet.has(tid)) {
        ownerValidSet.add(tid);
      } else {
        danglingMap.set(rec.ownerId + '::' + tid, { ownerId: rec.ownerId, targetId: tid });
      }
    }
  }

  const adjacencyMap = {};
  let totalUniqueEdges = 0;
  const sortedOwners = Array.from(validMap.keys()).sort();

  for (const ownerId of sortedOwners) {
    const targets = Array.from(validMap.get(ownerId)).sort();
    adjacencyMap[ownerId] = targets;
    totalUniqueEdges += targets.length;
  }

  const danglingRefs = Array.from(danglingMap.values()).sort((a, b) => {
    if (a.ownerId !== b.ownerId) return a.ownerId < b.ownerId ? -1 : 1;
    if (a.targetId !== b.targetId) return a.targetId < b.targetId ? -1 : 1;
    return 0;
  });

  return { adjacencyMap, danglingRefs, totalUniqueEdges };
}`,
        hints: [
          'Use a <code>Map&lt;string, Set&lt;string&gt;&gt;</code> keyed by <code>ownerId</code> so duplicate records for the same owner merge naturally.',
          'Track invalid targets in a keyed Map (<code>ownerId + "::" + targetId</code>) to deduplicate dangling pairs before sorting.'
        ],
        tests: [
          {
            description: 'Merges duplicate owner entries, deduplicates edges, and isolates dangling GUIDs',
            input: [
              [
                { ownerId: 'Ord-2', targetIds: ['L3', 'L1', 'MISSING-9'] },
                { ownerId: 'Ord-1', targetIds: ['L2', 'L2'] },
                { ownerId: 'Ord-2', targetIds: ['L1', 'MISSING-9'] }
              ],
              ['L1', 'L2', 'L3']
            ],
            expected: {
              adjacencyMap: { 'Ord-1': ['L2'], 'Ord-2': ['L1', 'L3'] },
              danglingRefs: [{ ownerId: 'Ord-2', targetId: 'MISSING-9' }],
              totalUniqueEdges: 3
            }
          },
          {
            description: 'Returns empty edge list for owner when all targets are dangling',
            input: [
              [{ ownerId: 'Ord-9', targetIds: ['Dead-1', 'Dead-2'] }],
              ['L1']
            ],
            expected: {
              adjacencyMap: { 'Ord-9': [] },
              danglingRefs: [
                { ownerId: 'Ord-9', targetId: 'Dead-1' },
                { ownerId: 'Ord-9', targetId: 'Dead-2' }
              ],
              totalUniqueEdges: 0
            }
          },
          {
            description: 'Handles empty records cleanly',
            input: [[], ['L1']],
            expected: { adjacencyMap: {}, danglingRefs: [], totalUniqueEdges: 0 }
          }
        ]
      },
      {
        id: 'mx-06',
        title: 'Entity Event Handler Execution Pipeline (BCO / ACO / BDE)',
        tier: 'Tier 1: Mendix Runtime, IContext & Core API',
        difficulty: 'Intermediate',
        xp: 150,
        conceptExplanation: `<h4>Domain Model Event Handler Lifecycle &amp; Re-Entrant Commit Loops</h4>
<p>Mendix Entity Event Handlers (<code>BeforeCreate</code>, <code>BeforeCommit</code>, <code>AfterCommit</code>, <code>BeforeDelete</code>, <code>AfterDelete</code>) intercept Core API operations across every microflow, page Save button, and OData write—making them ideal for enforcing universal entity invariants.</p>
<ul>
  <li><strong>Lifecycle Order:</strong> Instantiation triggers <code>BeforeCreate</code>; committing triggers <code>BeforeCommit</code> (which may mutate attributes or return <code>false</code> to abort the commit) &rarr; SQL Persist &rarr; <code>AfterCommit</code>.</li>
  <li><strong>The Re-Entrant Trap:</strong> Calling <code>Core.commit(context, self)</code> inside a <code>BeforeCommit</code> handler re-enters <code>BeforeCommit</code> recursively until the JVM throws <code>StackOverflowError</code>. Production Java Actions use <code>Core.commitWithoutEvents()</code> or pass the mutated member through cleanly without re-calling commit.</li>
</ul>`,
        mendixRosetta: {
          title: 'Mendix Event Handlers vs. Prisma Middleware / PostgreSQL Triggers',
          explanation: 'Mendix BeforeCommit/AfterCommit handlers behave like Prisma Client Extensions ($extends) or ORM lifecycle hooks. Just as invoking prisma.trade.update() inside a Prisma update hook causes infinite recursion unless guarded, invoking Core.commit() inside Mendix BeforeCommit crashes the thread stack unless commitWithoutEvents() or guard state is applied.'
        },
        interviewQuestion: {
          targetFirms: 'Deutsche Bank / Siemens / Deloitte Advisory',
          question: 'When should you prefer an Entity BeforeCommit event handler over a Validation Sub-Microflow, and what subtle performance/recursion hazards do Event Handlers introduce?',
          whatInterviewerExpects: 'Using BeforeCommit for mandatory invariant enforcement across all entry points (UI, REST, OData, Batch), contrasted against loss of explicit call visibility, unexpected trigger execution during bulk data migrations, and re-entrant commit infinite recursion.',
          trapToAvoid: 'Recommending Event Handlers for all business logic or forgetting commitWithoutEvents() for bulk/recursive updates.',
          modelAnswer: '<p>Use <code>BeforeCommit</code> for cross-cutting domain invariants that must hold regardless of entry point (e.g., canonical status hashing or immutable field checks across UI, OData, and microflows). Avoid putting heavy external REST calls or broad orchestration in Event Handlers because they fire implicitly on every commit—degrading bulk batch imports unless bypassed via <code>commitWithoutEvents()</code>—and calling <code>commit</code> on the same entity inside <code>BeforeCommit</code> triggers unbounded recursion.</p>'
        },
        beginnerGuide: "<h4>What Are Entity Event Handlers (BCO / ACO / BDE)?</h4>\n      <p>Entity Event Handlers are automatic hooks attached directly to a Mendix entity—like <strong>BeforeCreate (BCR)</strong>, <strong>BeforeCommit (BCO)</strong>, <strong>AfterCommit (ACO)</strong>, and <strong>BeforeDelete (BDE)</strong>. No matter where a record is saved (UI page, OData API, or microflow), Mendix runs these hooks automatically.</p>\n      <h4>What Breaks in Monolithic Mendix Apps?</h4>\n      <ul>\n        <li><strong>Infinite Recursion Stack Overflow:</strong> A developer puts a <code>Commit TradeOrder</code> activity inside <code>BCO_TradeOrder</code>. Saving triggers BeforeCommit, which calls Commit, which triggers BeforeCommit again until the JVM thread crashes!</li>\n        <li><strong>Hidden Performance Killers:</strong> Calling an external REST service inside an entity's <code>BeforeCommit</code> slows down every bulk import from 1 second to 10 minutes because it fires row by row.</li>\n      </ul>\n      <h4>Step-by-Step Mental Model</h4>\n      <ol>\n        <li><strong>BeforeCreate (if new):</strong> Initialize default fields and allow early abort before insert.</li>\n        <li><strong>BeforeCommit Loop Guard:</strong> Apply invariants and enforce a strict recursion depth cap so re-entrant commits abort cleanly as <code>CYCLE_DETECTED</code>.</li>\n        <li><strong>Persist &amp; AfterCommit:</strong> Write to DB, then trigger non-blocking post-commit tags/events.</li>\n      </ol>",
        mendixComparison: {
          inMendix: "Event handlers live on the Entity properties tab in Studio Pro, firing automatically on <code>Core.commit()</code> unless bypassed via <code>Core.commitWithoutEvents()</code>.",
          inFullStack: "In Node.js/TypeScript, you replace implicit entity hooks with explicit domain service methods or Prisma Client Extensions (<code>$extends</code>), keeping side effects visible and avoiding hidden recursive writes.",
          mentalBridge: "Mendix Entity Event Handlers are equivalent to ORM lifecycle middleware or PostgreSQL triggers—powerful for strict invariants, dangerous when overloaded with orchestration."
        },
        realtimeExample: {
          title: "Safe Invariant Enforcement Without Re-Entrant Commit Loops",
          scenario: "NexusTrade enforces a canonical risk hash on every ComplianceRule save across Studio Pro UI, OData PATCH, and batch seeds. Instead of calling Core.commit() inside BeforeCommit, the handler mutates members directly in memory and lets the active commit persist them.",
          code: "// Safe Pipeline Verification Before Deploying Entity Event Handler\nconst outcome = executeEntityEventPipeline(\n  { isNew: true, data: { symbol: 'AAPL', notional: 250000 } },\n  {\n    beforeCreate: { setFields: { status: 'DRAFT' } },\n    beforeCommit: { setFields: { riskTier: 'HIGH' }, reentrantCommit: false },\n    afterCommit: { auditTag: 'OUTBOX_READY' }\n  },\n  3\n);\n// outcome.executedEvents => ['BeforeCreate', 'BeforeCommit', 'Persist', 'AfterCommit']",
          walkthrough: "Because <code>beforeCommit</code> sets <code>riskTier</code> in memory without triggering a <code>reentrantCommit</code>, the pipeline executes each lifecycle phase exactly once and reaches <code>COMMITTED</code> without hitting <code>CYCLE_DETECTED</code>."
        },
        interviewQuestions: [
          {
            targetFirms: "Deutsche Bank / Siemens / Deloitte Advisory",
            question: "When should you prefer an Entity BeforeCommit event handler over a Validation Sub-Microflow, and what subtle performance/recursion hazards do Event Handlers introduce?",
            whatInterviewerExpects: "Using BeforeCommit for mandatory invariant enforcement across all entry points (UI, REST, OData, Batch), contrasted against loss of explicit call visibility, unexpected trigger execution during bulk data migrations, and re-entrant commit infinite recursion.",
            trapToAvoid: "Recommending Event Handlers for all business logic or forgetting commitWithoutEvents() for bulk/recursive updates.",
            modelAnswer: "<p>Use <code>BeforeCommit</code> for cross-cutting domain invariants that must hold regardless of entry point (e.g., canonical status hashing or immutable field checks across UI, OData, and microflows). Avoid putting heavy external REST calls or broad orchestration in Event Handlers because they fire implicitly on every commit—degrading bulk batch imports unless bypassed via <code>commitWithoutEvents()</code>—and calling <code>commit</code> on the same entity inside <code>BeforeCommit</code> triggers unbounded recursion.</p>"
          },
          {
            targetFirms: "Deutsche Bank / Siemens",
            question: "If BeforeCommit returns false (aborts), what happens to the active database transaction and any attributes mutated earlier in that BeforeCommit flow?",
            whatInterviewerExpects: "Aborting BeforeCommit throws a CoreException / aborts the commit, triggering transaction rollback to the active savepoint so persisted changes are undone.",
            trapToAvoid: "Thinking returning false from BeforeCommit only skips that single entity silently while committing everything else.",
            modelAnswer: "<p>Returning <code>false</code> from a <code>BeforeCommit</code> event handler tells the Mendix runtime to abort the commit operation and roll back the current transaction/savepoint. Any SQL changes queued earlier in that transaction are rolled back, ensuring partial invalid state never lands in the database.</p>"
          },
          {
            targetFirms: "Deloitte / Capgemini",
            question: "When importing 50,000 legacy records into Mendix, how do you prevent BeforeCommit handlers from degrading throughput, and what risk does bypassing them carry?",
            whatInterviewerExpects: "Using Core.commitWithoutEvents() in a Java Action or dedicated batch staging flow, while ensuring any critical invariants (hashes, derived keys) are computed explicitly in the batch logic.",
            trapToAvoid: "Calling commitWithoutEvents() blindly without reproducing mandatory invariants.",
            modelAnswer: "<p>For high-volume migrations, engineers use <code>Core.commitWithoutEvents(context, list)</code> to skip per-row event handler overhead. However, because this bypasses <code>BeforeCommit</code> validation and derived fields, the batch importer must explicitly compute required invariants and validate rows beforehand.</p>"
          }
        ],
        problemStatement: `<p>Implement <code>executeEntityEventPipeline(entity, handlers, maxDepth = 3)</code> simulating Mendix's commit event pipeline with abort validation and re-entrant cycle detection.</p>
<h4>Parameters</h4>
<ul>
  <li><code>entity</code>: <code>{ id: string, isNew: boolean, data: Object }</code></li>
  <li><code>handlers</code>: Optional hooks object:
    <ul>
      <li><code>beforeCreate</code>: <code>{ setFields?: Object, abortIfFieldEquals?: { field: string, value: any } }</code></li>
      <li><code>beforeCommit</code>: <code>{ setFields?: Object, abortIfFieldEquals?: { field: string, value: any }, reentrantCommit?: boolean }</code></li>
      <li><code>afterCommit</code>: <code>{ auditTag?: string }</code></li>
    </ul>
  </li>
  <li><code>maxDepth</code>: Maximum allowed re-entrant <code>BeforeCommit</code> depth before returning <code>CYCLE_DETECTED</code> (default <code>3</code>).</li>
</ul>
<h4>Return Value</h4>
<p>Return <code>{ status: 'COMMITTED'|'ABORTED'|'CYCLE_DETECTED', abortedAt: string|null, executedEvents: string[], data: Object }</code>. On <code>ABORTED</code> or <code>CYCLE_DETECTED</code>, return original unmutated <code>entity.data</code>.</p>
<h4>Example</h4>
<pre><code>executeEntityEventPipeline(
  { id: 'T1', isNew: true, data: { amount: 100 } },
  {
    beforeCreate: { setFields: { status: 'DRAFT' } },
    beforeCommit: { setFields: { checked: true } },
    afterCommit: { auditTag: 'SYNCED' }
  }
);
// status: 'COMMITTED', executedEvents: ['BeforeCreate', 'BeforeCommit', 'Persist', 'AfterCommit']</code></pre>`,
        functionName: 'executeEntityEventPipeline',
        starterCode: `/**
 * Simulates Mendix BeforeCreate -> BeforeCommit -> Persist -> AfterCommit pipeline.
 * @param {{ id: string, isNew: boolean, data: Object }} entity
 * @param {Object} handlers
 * @param {number} [maxDepth=3]
 * @returns {{ status: string, abortedAt: string|null, executedEvents: string[], data: Object }}
 */
function executeEntityEventPipeline(entity, handlers, maxDepth = 3) {
  // Implement entity event lifecycle simulation
}`,
        referenceSolution: `function executeEntityEventPipeline(entity, handlers = {}, maxDepth = 3) {
  const originalData = { ...(entity.data || {}) };
  let working = { ...originalData };
  const executedEvents = [];

  if (entity.isNew && handlers && handlers.beforeCreate) {
    executedEvents.push('BeforeCreate');
    const bc = handlers.beforeCreate;
    if (bc.setFields) {
      working = { ...working, ...bc.setFields };
    }
    if (bc.abortIfFieldEquals && working[bc.abortIfFieldEquals.field] === bc.abortIfFieldEquals.value) {
      return {
        status: 'ABORTED',
        abortedAt: 'BeforeCreate',
        executedEvents,
        data: originalData
      };
    }
  }

  let depth = 0;
  while (true) {
    depth += 1;
    if (handlers && handlers.beforeCommit) {
      executedEvents.push('BeforeCommit');
      const bcom = handlers.beforeCommit;
      if (bcom.setFields) {
        working = { ...working, ...bcom.setFields };
      }
      if (bcom.abortIfFieldEquals && working[bcom.abortIfFieldEquals.field] === bcom.abortIfFieldEquals.value) {
        return {
          status: 'ABORTED',
          abortedAt: 'BeforeCommit',
          executedEvents,
          data: originalData
        };
      }
      if (bcom.reentrantCommit) {
        if (depth >= maxDepth) {
          return {
            status: 'CYCLE_DETECTED',
            abortedAt: 'BeforeCommit',
            executedEvents,
            data: originalData
          };
        }
        continue;
      }
    }
    break;
  }

  executedEvents.push('Persist');

  if (handlers && handlers.afterCommit) {
    executedEvents.push('AfterCommit');
    if (handlers.afterCommit.auditTag) {
      working._auditTag = handlers.afterCommit.auditTag;
    }
  }

  return {
    status: 'COMMITTED',
    abortedAt: null,
    executedEvents,
    data: working
  };
}`,
        hints: [
          'Keep an unmutated shallow copy of <code>entity.data</code> so if <code>BeforeCreate</code> or <code>BeforeCommit</code> aborts, you can cleanly return the rolled-back initial attributes.',
          'Run <code>BeforeCommit</code> inside a loop that increments <code>depth</code> whenever <code>handlers.beforeCommit.reentrantCommit</code> is true, halting immediately once <code>depth &gt;= maxDepth</code>.'
        ],
        tests: [
          {
            description: 'Executes full lifecycle on new entity and sets auditTag in AfterCommit',
            input: [
              { id: 'T1', isNew: true, data: { amount: 5000 } },
              {
                beforeCreate: { setFields: { status: 'NEW' } },
                beforeCommit: { setFields: { validated: true } },
                afterCommit: { auditTag: 'LEDGER_OK' }
              },
              3
            ],
            expected: {
              status: 'COMMITTED',
              abortedAt: null,
              executedEvents: ['BeforeCreate', 'BeforeCommit', 'Persist', 'AfterCommit'],
              data: { amount: 5000, status: 'NEW', validated: true, _auditTag: 'LEDGER_OK' }
            }
          },
          {
            description: 'Aborts at BeforeCommit when validation rule fails and rolls back BeforeCreate mutations',
            input: [
              { id: 'T2', isNew: true, data: { amount: -10, status: 'BLOCKED' } },
              {
                beforeCreate: { setFields: { touched: true } },
                beforeCommit: { abortIfFieldEquals: { field: 'status', value: 'BLOCKED' } },
                afterCommit: { auditTag: 'SHOULD_NOT_RUN' }
              },
              3
            ],
            expected: {
              status: 'ABORTED',
              abortedAt: 'BeforeCommit',
              executedEvents: ['BeforeCreate', 'BeforeCommit'],
              data: { amount: -10, status: 'BLOCKED' }
            }
          },
          {
            description: 'Detects infinite re-entrant Core.commit() loop inside BeforeCommit',
            input: [
              { id: 'T3', isNew: false, data: { count: 1 } },
              { beforeCommit: { reentrantCommit: true } },
              3
            ],
            expected: {
              status: 'CYCLE_DETECTED',
              abortedAt: 'BeforeCommit',
              executedEvents: ['BeforeCommit', 'BeforeCommit', 'BeforeCommit'],
              data: { count: 1 }
            }
          }
        ]
      },
      {
        id: 'mx-07',
        title: 'Autocommitted Ghost Object & Orphan Detector',
        tier: 'Tier 1: Mendix Runtime, IContext & Core API',
        difficulty: 'Intermediate',
        xp: 150,
        conceptExplanation: `<h4>The Hidden Hazard of Mendix <code>AUTOCOMMITTED</code> Objects</h4>
<p>When you create Entity <code>B</code> (<code>state = NEW</code>), associate it with Entity <code>A</code>, and commit <em>only</em> <code>A</code> (or pass <code>B</code> to a page without explicitly committing <code>B</code>), Mendix cannot leave a database foreign key dangling—so it silently persists <code>B</code> to the database marked with internal state <code>AUTOCOMMITTED</code>.</p>
<ul>
  <li><strong>Silent Validation Bypass:</strong> Autocommitted objects skip explicit commit validations in many page flows and represent partial zombie rows.</li>
  <li><strong>Session-End Purge:</strong> When the creating user's <code>ISession</code> expires or logs out, Mendix automatically deletes all <code>AUTOCOMMITTED</code> rows belonging to that session—causing mysterious disappearing records if developers thought the data was safely saved!</li>
</ul>`,
        mendixRosetta: {
          title: 'Mendix Autocommit Purge vs. Unconfirmed Draft Cleanup Cron',
          explanation: 'Autocommitted objects in Mendix act like implicit session-scoped draft rows in PostgreSQL that get automatically garbage-collected on logout. In pro-code systems, you never rely on implicit ORM cascading for drafts; instead you store explicit status = DRAFT records with scheduled TTL cleanup jobs.'
        },
        interviewQuestion: {
          targetFirms: 'Mendix Principal Architect / ING / Capgemini',
          question: 'A user reports that records they created yesterday vanished overnight even though they saw them in a grid right after saving the parent form. What Mendix runtime behavior causes this?',
          whatInterviewerExpects: 'Pinpointing Mendix Autocommit behavior: the child entity was associated to a committed parent without being explicitly committed itself, entering AUTOCOMMITTED state, and Mendix purged all AUTOCOMMITTED records for that session upon logout/expiry.',
          trapToAvoid: 'Blaming database backups or browser cache instead of explaining Mendix ObjectState (Instantiated -> Autocommitted -> Committed) and session cleanup.',
          modelAnswer: '<p>This is classic Mendix <strong>Autocommit</strong> behavior. If a microflow creates a child object, links it to a parent object, and commits only the parent, Mendix silently writes the child to PostgreSQL in an <code>AUTOCOMMITTED</code> state so the foreign key remains valid during the user\'s session. However, autocommitted rows are explicitly deleted by the Mendix Runtime when the user\'s session ends or times out. The fix is to explicitly commit all intended persistent objects or commit the entire association list atomically.</p>'
        },
        beginnerGuide: "<h4>What Are Autocommitted Ghost Objects?</h4>\n      <p>Imagine you open a page to create a Parent Invoice and add 3 Child Line Items. You save the Child Line Items in memory (or associate them), but you never explicitly click Commit on the Parent—or you associate an uncommitted object to a committed one. Mendix silently marks those dependent objects as <strong><code>AUTOCOMMITTED</code></strong>.</p>\n      <h4>What Breaks in Monolithic Mendix Apps?</h4>\n      <ul>\n        <li><strong>Vanishing User Data:</strong> Autocommitted objects look completely saved during the user's current login session. The moment the user logs out or their session expires, Mendix automatically <strong>deletes every autocommitted record</strong> from PostgreSQL!</li>\n        <li><strong>Silent Production Bugs:</strong> Developers cannot reproduce the bug locally because they test inside a single active browser session and never wait for session expiration.</li>\n      </ul>\n      <h4>Step-by-Step Mental Model</h4>\n      <ol>\n        <li><strong>Classify Each Object:</strong> Explicitly committed objects belong in <code>validCommittedIds</code>.</li>\n        <li><strong>Check Session Liveness:</strong> Any <code>AUTOCOMMITTED</code> or uncommitted object whose <code>sessionId</code> is no longer active is purged immediately.</li>\n        <li><strong>Warn Early:</strong> Any <code>AUTOCOMMITTED</code> object still sitting in an active session is flagged as a critical ghost-data warning before the user logs out.</li>\n      </ol>",
        mendixComparison: {
          inMendix: "Mendix automatically inserts uncommitted associated objects into the database with an internal <code>AUTOCOMMITTED</code> marker and purges them when the owning <code>System.Session</code> is destroyed.",
          inFullStack: "In React + REST/OData, there is no implicit autocommit magic: unsaved drafts live in browser state/localStorage until an explicit <code>POST</code> commits them with <code>status = DRAFT</code> or <code>SUBMITTED</code> in PostgreSQL.",
          mentalBridge: "Autocommitted objects are Mendix's hidden session-scoped drafts—explicit API-driven state machines in React + PostgreSQL eliminate this entire class of vanishing-record bugs."
        },
        realtimeExample: {
          title: "Detecting Autocommitted Trade Drafts Before Session Expiry",
          scenario: "A legacy Mendix workflow attaches TradeLeg children to a newly instantiated TradeOrder without committing the TradeOrder first. An overnight SRE audit script inspects object states against active sessions to catch ghost drafts before logout wipes them.",
          code: "// SRE Audit Job: Flag Ghost Autocommitted Objects\nconst audit = auditAutocommittedObjects(\n  [\n    { id: 'leg-101', state: 'AUTOCOMMITTED', sessionId: 'sess-live-9' },\n    { id: 'leg-102', state: 'AUTOCOMMITTED', sessionId: 'sess-expired-2' },\n    { id: 'leg-103', state: 'COMMITTED', sessionId: 'sess-expired-2' }\n  ],\n  ['sess-live-9']\n);\n// leg-101 => autocommittedWarnings; leg-102 => purgedOnLogoutIds; leg-103 => validCommittedIds",
          walkthrough: "<code>auditAutocommittedObjects()</code> immediately surfaces <code>leg-101</code> as a warning while the trader is still online, explains why <code>leg-102</code> vanished after logout, and confirms <code>leg-103</code> survived safely because it was explicitly committed."
        },
        interviewQuestions: [
          {
            targetFirms: "Mendix Principal Architect / ING / Capgemini",
            question: "A user reports that records they created yesterday vanished overnight even though they saw them in a grid right after saving the parent form. What Mendix runtime behavior causes this?",
            whatInterviewerExpects: "Pinpointing Mendix Autocommit behavior: the child entity was associated to a committed parent without being explicitly committed itself, entering AUTOCOMMITTED state, and Mendix purged all AUTOCOMMITTED records for that session upon logout/expiry.",
            trapToAvoid: "Blaming database backups or browser cache instead of explaining Mendix ObjectState (Instantiated -> Autocommitted -> Committed) and session cleanup.",
            modelAnswer: "<p>This is classic Mendix <strong>Autocommit</strong> behavior. If a microflow creates a child object, links it to a parent object, and commits only the parent, Mendix silently writes the child to PostgreSQL in an <code>AUTOCOMMITTED</code> state so the foreign key remains valid during the user's session. However, autocommitted rows are explicitly deleted by the Mendix Runtime when the user's session ends or times out. The fix is to explicitly commit all intended persistent objects or commit the entire association list atomically.</p>"
          },
          {
            targetFirms: "Mendix Expert Services / ING",
            question: "How does an object accidentally enter the AUTOCOMMITTED state in Mendix even when you never called Commit on it?",
            whatInterviewerExpects: "Committing Object B that holds a reference to an uncommitted Object A forces Mendix to autocommit Object A to satisfy the database foreign key constraint.",
            trapToAvoid: "Thinking autocommit only happens when you check a special box in Studio Pro.",
            modelAnswer: "<p>Whenever you commit a child (or referencing) object that points to a newly instantiated, uncommitted parent/referenced object, PostgreSQL cannot store a foreign key pointing to a non-existent row. To keep referential integrity intact, the Mendix runtime automatically inserts the referenced object with <code>ObjectState.AUTOCOMMITTED</code>—and then garbage-collects it on session end unless explicitly committed later.</p>"
          },
          {
            targetFirms: "Capgemini / Cognizant",
            question: "In a decoupled React + Headless OData v4 architecture, why do autocommitted ghost objects stop occurring?",
            whatInterviewerExpects: "Stateless OData requests create/commit entities explicitly per API call without long-lived server-side session draft graphs.",
            trapToAvoid: "Saying OData automatically converts autocommits into permanent commits across requests.",
            modelAnswer: "<p>In a headless OData v4 setup, the React UI holds draft state locally in browser memory until the user clicks Save, at which point an explicit stateless <code>POST</code> (or <code>$batch</code> changeset) creates and commits both parent and children atomically in one request—eliminating session-scoped uncommitted object graphs.</p>"
          }
        ],
        problemStatement: `<p>Implement <code>auditAutocommittedObjects(objects, activeSessionIds)</code> to identify safely committed records, live autocommit risks, and objects purged on session termination.</p>
<h4>Parameters</h4>
<ul>
  <li><code>objects</code>: Array of <code>{ id: string, sessionId: string, state: 'NEW'|'AUTOCOMMITTED'|'COMMITTED' }</code>.</li>
  <li><code>activeSessionIds</code>: Array of currently active session IDs.</li>
</ul>
<h4>Rules</h4>
<ul>
  <li><code>COMMITTED</code> objects always belong in <code>validCommittedIds</code> (even if their creating session has logged out).</li>
  <li><code>AUTOCOMMITTED</code> objects belonging to an active session produce warnings in <code>autocommittedWarnings</code>: <code>{ id, sessionId, reason: 'UNEXPLICIT_COMMIT_RISK' }</code>.</li>
  <li><code>NEW</code> or <code>AUTOCOMMITTED</code> objects whose <code>sessionId</code> is NOT in <code>activeSessionIds</code> are purged and added to <code>purgedOnLogoutIds</code>.</li>
  <li>Return <code>{ validCommittedIds, autocommittedWarnings, purgedOnLogoutIds, totalObjects }</code> preserving input order.</li>
</ul>
<h4>Example</h4>
<pre><code>auditAutocommittedObjects(
  [
    { id: 'O1', sessionId: 's1', state: 'COMMITTED' },
    { id: 'O2', sessionId: 's1', state: 'AUTOCOMMITTED' },
    { id: 'O3', sessionId: 's-expired', state: 'AUTOCOMMITTED' }
  ],
  ['s1']
);
// validCommittedIds: ['O1'], autocommittedWarnings: [{ id: 'O2', sessionId: 's1', reason: 'UNEXPLICIT_COMMIT_RISK' }], purgedOnLogoutIds: ['O3']</code></pre>`,
        functionName: 'auditAutocommittedObjects',
        starterCode: `/**
 * Audits Mendix object states for AUTOCOMMITTED ghost risks and session-expiry purges.
 * @param {Array<{ id: string, sessionId: string, state: 'NEW'|'AUTOCOMMITTED'|'COMMITTED' }>} objects
 * @param {string[]} activeSessionIds
 * @returns {{ validCommittedIds: string[], autocommittedWarnings: Array, purgedOnLogoutIds: string[], totalObjects: number }}
 */
function auditAutocommittedObjects(objects, activeSessionIds) {
  // Implement object state audit
}`,
        referenceSolution: `function auditAutocommittedObjects(objects, activeSessionIds) {
  const activeSet = new Set(activeSessionIds || []);
  const validCommittedIds = [];
  const autocommittedWarnings = [];
  const purgedOnLogoutIds = [];

  for (const obj of objects || []) {
    if (obj.state === 'COMMITTED') {
      validCommittedIds.push(obj.id);
    } else if (!activeSet.has(obj.sessionId)) {
      purgedOnLogoutIds.push(obj.id);
    } else if (obj.state === 'AUTOCOMMITTED') {
      autocommittedWarnings.push({
        id: obj.id,
        sessionId: obj.sessionId,
        reason: 'UNEXPLICIT_COMMIT_RISK'
      });
    }
  }

  return {
    validCommittedIds,
    autocommittedWarnings,
    purgedOnLogoutIds,
    totalObjects: (objects || []).length
  };
}`,
        hints: [
          'Build a <code>Set</code> of <code>activeSessionIds</code> first for <code>O(1)</code> session lookup.',
          'Check <code>state === \'COMMITTED\'</code> first (committed rows persist across logouts), then check whether the session has expired for non-committed objects.'
        ],
        tests: [
          {
            description: 'Classifies committed, active-session autocommitted warnings, and expired-session purges',
            input: [
              [
                { id: 'Trade-1', sessionId: 's-old', state: 'COMMITTED' },
                { id: 'Line-2', sessionId: 's-live', state: 'AUTOCOMMITTED' },
                { id: 'Line-3', sessionId: 's-old', state: 'AUTOCOMMITTED' },
                { id: 'Draft-4', sessionId: 's-old', state: 'NEW' }
              ],
              ['s-live']
            ],
            expected: {
              validCommittedIds: ['Trade-1'],
              autocommittedWarnings: [{ id: 'Line-2', sessionId: 's-live', reason: 'UNEXPLICIT_COMMIT_RISK' }],
              purgedOnLogoutIds: ['Line-3', 'Draft-4'],
              totalObjects: 4
            }
          },
          {
            description: 'Ignores active NEW objects not yet saved while keeping COMMITTED rows',
            input: [
              [
                { id: 'Draft-Live', sessionId: 's-1', state: 'NEW' },
                { id: 'Saved-1', sessionId: 's-1', state: 'COMMITTED' }
              ],
              ['s-1']
            ],
            expected: {
              validCommittedIds: ['Saved-1'],
              autocommittedWarnings: [],
              purgedOnLogoutIds: [],
              totalObjects: 2
            }
          },
          {
            description: 'Handles empty object list',
            input: [[], ['s-1']],
            expected: {
              validCommittedIds: [],
              autocommittedWarnings: [],
              purgedOnLogoutIds: [],
              totalObjects: 0
            }
          }
        ]
      },
      {
        id: 'mx-08',
        title: 'Optimistic Concurrency & Entity Version Conflict Resolver',
        tier: 'Tier 1: Mendix Runtime, IContext & Core API',
        difficulty: 'Intermediate',
        xp: 150,
        conceptExplanation: `<h4>Optimistic Concurrency Control (CAS) vs. Last-Write-Wins</h4>
<p>By default, Mendix commits dirty attributes using attribute-level Last-Write-Wins (LWW) unless explicit locking or version checks are configured. In institutional trade and compliance workflows, two analysts opening the same alert simultaneously can cause a <em>lost update</em> if Analyst B approves an order using stale risk data after Analyst A flagged it as frozen.</p>
<ul>
  <li><strong><code>STRICT_CAS</code> (Compare-And-Swap):</strong> Requires <code>incomingPatch.baseVersion === storedEntity.version</code> (mirroring SQL <code>UPDATE ... SET version = version + 1 WHERE id = ? AND version = ?</code>). Any discrepancy aborts the commit.</li>
  <li><strong><code>FIELD_MERGE</code>:</strong> Permits concurrent commits across disjoint attributes (e.g., Analyst A updates <code>notes</code> while Analyst B updates <code>assignee</code>) while rejecting overlapping modifications on fields changed since <code>baseVersion</code>.</li>
</ul>`,
        mendixRosetta: {
          title: 'Mendix RowVersion CAS vs. Prisma Optimistic Concurrency & HTTP ETags',
          explanation: 'Implementing an explicit RowVersion attribute checked in a Mendix BeforeCommit handler mirrors PostgreSQL optimistic locking (WHERE id = $1 AND version = $2) and HTTP If-Match ETag concurrency checks in REST/OData APIs.'
        },
        interviewQuestion: {
          targetFirms: 'Goldman Sachs / JPMorgan / Standard Chartered GCC',
          question: 'Two compliance officers open the same TradeAlert in Mendix: Officer A changes riskLevel to CRITICAL and saves; Officer B (who still sees LOW on screen) changes reviewerNotes and clicks Save. What happens under default Mendix behavior, and how do you enforce strict safety?',
          whatInterviewerExpects: 'Recognizing Mendix sends dirty-member patches (so Officer B may not overwrite riskLevel unless dirty, yet Officer B acted on stale state!), and designing an explicit optimistic lock (RowVersion integer checked via BeforeCommit or OData If-Match ETag) or pessimistic AcquireLock.',
          trapToAvoid: 'Assuming Mendix automatically rejects stale reads with HTTP 409/412 out of the box on standard forms.',
          modelAnswer: '<p>Out of the box, Mendix tracks dirty members so Officer B\'s commit might only update <code>reviewerNotes</code>, leaving <code>riskLevel</code> at <code>CRITICAL</code>—yet Officer B just approved/annotated an alert while looking at stale state, violating business consistency. To prevent stale commits, we add a monotonic <code>RowVersion</code> integer attribute on the entity, pass the loaded <code>baseVersion</code> in the UI/API DTO, and enforce an atomic Compare-And-Swap check (<code>UPDATE ... WHERE id = ? AND rowVersion = ?</code>) or <code>@odata.etag</code> precondition check.</p>'
        },
        beginnerGuide: "<h4>The Lost Update Problem</h4>\n      <p>Picture two compliance officers opening TradeAlert #42 at 9:00 AM (Version 1). Officer A changes <code>riskLevel</code> to <code>CRITICAL</code> and clicks Save (Version 2). Two minutes later, Officer B—who still has Version 1 open—updates <code>notes</code> and clicks Save.</p>\n      <h4>What Breaks in Monolithic Mendix Apps?</h4>\n      <ul>\n        <li><strong>Silent Overwrites:</strong> Out of the box, Mendix uses \"last write wins\" unless you add version checks. If Officer B's form submits all fields from Version 1, Officer A's <code>CRITICAL</code> flag silently reverts to <code>LOW</code>!</li>\n        <li><strong>False Conflicts on Disjoint Fields:</strong> Conversely, rejecting every save blindly can frustrate users when two officers edited completely unrelated columns.</li>\n      </ul>\n      <h4>Step-by-Step Mental Model</h4>\n      <ol>\n        <li><strong>Compare Versions:</strong> Check if <code>incomingPatch.baseVersion !== storedEntity.version</code>.</li>\n        <li><strong>Find Overlapping Fields:</strong> Identify keys in <code>incomingPatch.changes</code> that were already modified in <code>storedEntity.changedSinceBase</code>.</li>\n        <li><strong>Apply Strategy:</strong> Under <code>STRICT_CAS</code> (like HTTP <code>If-Match</code> ETag), reject any version mismatch with conflict; under <code>FIELD_MERGE</code>, allow disjoint edits and reject only overlapping conflicts.</li>\n      </ol>",
        mendixComparison: {
          inMendix: "Default Mendix entity commits overwrite changed attributes with last-write-wins semantics; teams implement optimistic locking manually via an integer <code>RowVersion</code> checked in <code>BeforeCommit</code> or via OData ETag headers.",
          inFullStack: "Decoupled REST and OData v4 APIs standardize optimistic locking with HTTP <code>ETag</code> + <code>If-Match</code> headers, returning <code>412 Precondition Failed</code> whenever <code>baseVersion</code> is stale.",
          mentalBridge: "<code>STRICT_CAS</code> behaves identically to HTTP OData <code>If-Match</code>, while <code>FIELD_MERGE</code> behaves like CRDT/column-level merge conflict detection."
        },
        realtimeExample: {
          title: "NexusTrade Dual-Analyst Conflict Guard (ETag vs. Field Merge)",
          scenario: "Two analysts review the same suspicious wire alert simultaneously. The BFF receives an ETag-backed PATCH and delegates to resolveOptimisticCommit() to enforce STRICT_CAS on compliance-critical status transitions.",
          code: "// BFF Concurrency Guard: resolveAlertPatch.ts\nconst decision = resolveOptimisticCommit(\n  { version: 5, data: { riskLevel: 'CRITICAL', notes: 'Sanctions hit' }, changedSinceBase: ['riskLevel'] },\n  { baseVersion: 4, changes: { notes: 'Verified KYC doc' } },\n  'STRICT_CAS'\n);\n// Under STRICT_CAS => { accepted: false, status: 'CONFLICT', nextVersion: 5 }\n// Under FIELD_MERGE => { accepted: true, status: 'MERGED', nextVersion: 6 }",
          walkthrough: "Because Officer A changed <code>riskLevel</code> (moving version from 4 to 5) while Officer B changed <code>notes</code>, <code>STRICT_CAS</code> rejects the stale baseVersion immediately (protecting strict regulatory snapshots), whereas <code>FIELD_MERGE</code> safely merges the non-overlapping <code>notes</code> field."
        },
        interviewQuestions: [
          {
            targetFirms: "Goldman Sachs / JPMorgan / Standard Chartered GCC",
            question: "Two compliance officers open the same TradeAlert in Mendix: Officer A changes riskLevel to CRITICAL and saves; Officer B (who still sees LOW on screen) changes reviewerNotes and clicks Save. What happens under default Mendix behavior, and how do you enforce strict safety?",
            whatInterviewerExpects: "Recognizing Mendix sends dirty-member patches (so Officer B may not overwrite riskLevel unless dirty, yet Officer B acted on stale state!), and designing an explicit optimistic lock (RowVersion integer checked via BeforeCommit or OData If-Match ETag) or pessimistic AcquireLock.",
            trapToAvoid: "Assuming Mendix automatically rejects stale reads with HTTP 409/412 out of the box on standard forms.",
            modelAnswer: "<p>Out of the box, Mendix tracks dirty members so Officer B's commit might only update <code>reviewerNotes</code>, leaving <code>riskLevel</code> at <code>CRITICAL</code>—yet Officer B just approved/annotated an alert while looking at stale state, violating business consistency. To prevent stale commits, we add a monotonic <code>RowVersion</code> integer attribute on the entity, pass the loaded <code>baseVersion</code> in the UI/API DTO, and enforce an atomic Compare-And-Swap check (<code>UPDATE ... WHERE id = ? AND rowVersion = ?</code>) or <code>@odata.etag</code> precondition check.</p>"
          },
          {
            targetFirms: "Goldman Sachs / Barclays",
            question: "Why does PostgreSQL SELECT ... FOR UPDATE (pessimistic locking) fail to scale in a multi-user React + Mendix web portal compared to Optimistic Concurrency (CAS)?",
            whatInterviewerExpects: "Holding DB row locks across human think-time exhausts connection pools, blocks readers/writers, and leaves orphaned locks if a user closes their browser tab.",
            trapToAvoid: "Saying pessimistic locking is faster because it skips version checks.",
            modelAnswer: "<p>A human analyst may keep a form open for 10 minutes—or close their browser tab without logging out. Pessimistic locking holds database row locks and transactions across unpredictable human think-time, starving the HikariCP/PostgreSQL connection pool and causing timeouts. Optimistic CAS (<code>RowVersion</code> / <code>If-Match</code> ETag) holds zero locks while the user reads and verifies version freshness in microseconds at commit time.</p>"
          },
          {
            targetFirms: "ABN AMRO / Siemens",
            question: "In Mendix, how do you prevent a lost update when an integer RowVersion check itself runs concurrently in two threads?",
            whatInterviewerExpects: "Atomic conditional SQL update (UPDATE ... SET version = version + 1 WHERE id = ? AND version = ?) or database row lock inside the short commit transaction rather than read-then-check in memory without isolation.",
            trapToAvoid: "Checking RowVersion in a microflow without understanding database isolation levels.",
            modelAnswer: "<p>In PostgreSQL under default <code>READ COMMITTED</code> isolation, two threads reading <code>version = 4</code> simultaneously in memory can both pass an in-memory <code>BeforeCommit</code> check unless the database write itself executes an atomic compare-and-swap (<code>WHERE version = 4</code>) or acquires a short row lock during the commit transaction.</p>"
          }
        ],
        problemStatement: `<p>Implement <code>resolveOptimisticCommit(storedEntity, incomingPatch, strategy)</code> supporting three concurrency strategies.</p>
<h4>Parameters</h4>
<ul>
  <li><code>storedEntity</code>: <code>{ version: number, data: Object, changedSinceBase?: string[] }</code></li>
  <li><code>incomingPatch</code>: <code>{ baseVersion: number, changes: Object }</code></li>
  <li><code>strategy</code>: <code>'STRICT_CAS' | 'FIELD_MERGE' | 'LAST_WRITE_WINS'</code></li>
</ul>
<h4>Rules</h4>
<ul>
  <li>Identify overlapping conflict fields: sorted keys in <code>incomingPatch.changes</code> that appear in <code>storedEntity.changedSinceBase || []</code> and have a value differing from <code>storedEntity.data[key]</code>.</li>
  <li><code>STRICT_CAS</code>: If <code>incomingPatch.baseVersion !== storedEntity.version</code>, reject (<code>committed: false</code>, <code>conflictFields</code> = sorted keys of <code>incomingPatch.changes</code>, <code>newVersion: storedEntity.version</code>, <code>mergedState</code> = copy of <code>storedEntity.data</code>).</li>
  <li><code>FIELD_MERGE</code>: If version matches OR <code>conflictFields.length === 0</code>, commit with <code>version + 1</code> and merged data; otherwise reject.</li>
  <li><code>LAST_WRITE_WINS</code>: Always commit with <code>version + 1</code>, merging changes over <code>storedEntity.data</code> (while reporting any detected <code>conflictFields</code>).</li>
</ul>
<h4>Example</h4>
<pre><code>resolveOptimisticCommit(
  { version: 2, data: { risk: 'HIGH', notes: '' }, changedSinceBase: ['risk'] },
  { baseVersion: 1, changes: { notes: 'Reviewed' } },
  'FIELD_MERGE'
);
// { committed: true, newVersion: 3, conflictFields: [], mergedState: { risk: 'HIGH', notes: 'Reviewed' } }</code></pre>`,
        functionName: 'resolveOptimisticCommit',
        starterCode: `/**
 * Resolves concurrent entity updates using STRICT_CAS, FIELD_MERGE, or LAST_WRITE_WINS.
 * @param {{ version: number, data: Object, changedSinceBase?: string[] }} storedEntity
 * @param {{ baseVersion: number, changes: Object }} incomingPatch
 * @param {'STRICT_CAS'|'FIELD_MERGE'|'LAST_WRITE_WINS'} strategy
 * @returns {{ committed: boolean, newVersion: number, conflictFields: string[], mergedState: Object }}
 */
function resolveOptimisticCommit(storedEntity, incomingPatch, strategy) {
  // Implement concurrency resolver
}`,
        referenceSolution: `function resolveOptimisticCommit(storedEntity, incomingPatch, strategy) {
  const versionMismatch = incomingPatch.baseVersion !== storedEntity.version;
  const changedSinceBase = new Set(storedEntity.changedSinceBase || []);
  const patchKeys = Object.keys(incomingPatch.changes || {}).sort();

  const conflictFields = versionMismatch
    ? patchKeys.filter(k => changedSinceBase.has(k) && incomingPatch.changes[k] !== storedEntity.data[k])
    : [];

  if (strategy === 'STRICT_CAS') {
    if (versionMismatch) {
      return {
        committed: false,
        newVersion: storedEntity.version,
        conflictFields: patchKeys,
        mergedState: { ...storedEntity.data }
      };
    }
    return {
      committed: true,
      newVersion: storedEntity.version + 1,
      conflictFields: [],
      mergedState: { ...storedEntity.data, ...incomingPatch.changes }
    };
  }

  if (strategy === 'FIELD_MERGE') {
    if (versionMismatch && conflictFields.length > 0) {
      return {
        committed: false,
        newVersion: storedEntity.version,
        conflictFields,
        mergedState: { ...storedEntity.data }
      };
    }
    return {
      committed: true,
      newVersion: storedEntity.version + 1,
      conflictFields: [],
      mergedState: { ...storedEntity.data, ...incomingPatch.changes }
    };
  }

  return {
    committed: true,
    newVersion: storedEntity.version + 1,
    conflictFields,
    mergedState: { ...storedEntity.data, ...incomingPatch.changes }
  };
}`,
        hints: [
          'Check <code>versionMismatch = incomingPatch.baseVersion !== storedEntity.version</code> first.',
          'Under <code>FIELD_MERGE</code>, only reject when <code>versionMismatch</code> is true AND at least one incoming key collides with <code>changedSinceBase</code> with a different value.'
        ],
        tests: [
          {
            description: 'STRICT_CAS rejects stale baseVersion even on disjoint field edits',
            input: [
              { version: 5, data: { status: 'FROZEN', notes: '' }, changedSinceBase: ['status'] },
              { baseVersion: 4, changes: { notes: 'Looks fine' } },
              'STRICT_CAS'
            ],
            expected: {
              committed: false,
              newVersion: 5,
              conflictFields: ['notes'],
              mergedState: { status: 'FROZEN', notes: '' }
            }
          },
          {
            description: 'FIELD_MERGE commits non-overlapping edits and bumps version',
            input: [
              { version: 2, data: { risk: 'HIGH', notes: '' }, changedSinceBase: ['risk'] },
              { baseVersion: 1, changes: { notes: 'Verified KYC' } },
              'FIELD_MERGE'
            ],
            expected: {
              committed: true,
              newVersion: 3,
              conflictFields: [],
              mergedState: { risk: 'HIGH', notes: 'Verified KYC' }
            }
          },
          {
            description: 'FIELD_MERGE rejects overlapping field conflict',
            input: [
              { version: 2, data: { risk: 'CRITICAL', notes: '' }, changedSinceBase: ['risk'] },
              { baseVersion: 1, changes: { risk: 'LOW', notes: 'Override' } },
              'FIELD_MERGE'
            ],
            expected: {
              committed: false,
              newVersion: 2,
              conflictFields: ['risk'],
              mergedState: { risk: 'CRITICAL', notes: '' }
            }
          },
          {
            description: 'LAST_WRITE_WINS overwrites state while reporting conflictFields',
            input: [
              { version: 2, data: { risk: 'CRITICAL' }, changedSinceBase: ['risk'] },
              { baseVersion: 1, changes: { risk: 'LOW' } },
              'LAST_WRITE_WINS'
            ],
            expected: {
              committed: true,
              newVersion: 3,
              conflictFields: ['risk'],
              mergedState: { risk: 'LOW' }
            }
          }
        ]
      },
      {
        id: 'mx-09',
        title: 'Domain Model Generalization & Polymorphic Dispatch',
        tier: 'Tier 1: Mendix Runtime, IContext & Core API',
        difficulty: 'Intermediate',
        xp: 150,
        conceptExplanation: `<h4>Entity Generalization (Inheritance) &amp; Database Table Joining</h4>
<p>Mendix implements single-table / joined-table inheritance via entity <strong>Generalization</strong> (for example, <code>Compliance.SwiftWireRule</code> specializes <code>Compliance.WireRule</code> which specializes <code>Compliance.BaseRule</code>). Each row in the parent table stores a discriminator column (<code>submetaobjectname</code>) identifying its concrete subtype.</p>
<ul>
  <li><strong>Performance Trade-Off:</strong> Deep inheritance trees force Mendix queries against the root entity to execute left outer joins across every specialization table, inflating query plans. Keep inheritance shallow (1–2 levels) or prefer composition.</li>
  <li><strong>Polymorphic Microflow Dispatch:</strong> When evaluating an abstract super-entity list, dispatchers walk from the concrete subtype up the generalization hierarchy to invoke the most specific registered handler.</li>
</ul>`,
        mendixRosetta: {
          title: 'Mendix Generalization vs. TypeScript Discriminated Unions & Polymorphic Strategy Maps',
          explanation: 'While Mendix models polymorphism with Domain Model Generalization and Inheritance Split activities, TypeScript and Node.js architectures favor flat Discriminated Unions (type: "SWIFT" | "SEPA") backed by strategy registries—avoiding deep SQL table joins altogether.'
        },
        interviewQuestion: {
          targetFirms: 'Mendix Expert / Deloitte / Rabobank',
          question: 'What SQL and runtime performance penalties arise if you put 8 specialized sub-entities under a single Mendix Generalization super-entity that gets queried in high-volume grids?',
          whatInterviewerExpects: 'Explaining that retrieving the super-entity joins across specialization tables in SQL, bloats row hydration, and shares indexes on the base table—plus when to replace deep generalization with composition (1-1 extension entity).',
          trapToAvoid: 'Saying "Mendix handles inheritance automatically with zero performance cost."',
          modelAnswer: '<p>Every query against a Mendix Generalization super-entity causes the runtime to inspect <code>submetaobjectname</code> and join specialization tables so all subtype attributes can be hydrated into concrete <code>IMendixObject</code> instances. With 8 specializations, queries suffer wide multi-table joins, index contention on the shared root table, and coupled security maintenance. For high-throughput workloads, composition (a lean core entity with optional <code>1-1</code> extension entities fetched on demand) vastly outperforms deep generalization.</p>'
        },
        beginnerGuide: "<h4>What Is Domain Model Generalization &amp; Polymorphic Dispatch?</h4>\n      <p>In Mendix, Generalization lets <code>WireTransfer</code> and <code>CryptoTransfer</code> inherit shared attributes from a parent <code>Payment</code> entity. When a microflow receives a generic <code>Payment</code>, it walks up the inheritance hierarchy to find the most specific handler.</p>\n      <h4>What Breaks in Monolithic Mendix Apps?</h4>\n      <ul>\n        <li><strong>Multi-Table JOIN Explosion:</strong> Mendix stores each generalized entity in its own PostgreSQL table! Querying a grid of <code>Payment</code> records with 8 sub-types forces PostgreSQL to execute an 8-way <code>LEFT OUTER JOIN</code> on every page load.</li>\n        <li><strong>Circular Inheritance Bugs:</strong> Misconfigured metadata or dynamic dispatch maps without cycle detection can hang dispatchers in infinite loops.</li>\n      </ul>\n      <h4>Step-by-Step Mental Model</h4>\n      <ol>\n        <li><strong>Start at Concrete Type:</strong> Look up the exact entity type in <code>handlerRegistry</code> first.</li>\n        <li><strong>Walk Up Safely:</strong> If no direct handler exists, follow <code>inheritanceMap[current]</code> toward the root super-entity while tracking <code>visited</code> types to block cycles.</li>\n        <li><strong>Return Explicit Resolution:</strong> Return the matched handler and full <code>traversalChain</code>, or <code>resolved: false</code> on cycle or missing handler.</li>\n      </ol>",
        mendixComparison: {
          inMendix: "Mendix implements polymorphism via Domain Model Generalization (joined-table inheritance in SQL) and the <em>Object Type Decision</em> / <em>Inheritance Split</em> microflow activity.",
          inFullStack: "Decoupled TypeScript + PostgreSQL architectures prefer composition or flat <strong>Discriminated Unions</strong> (<code>type: \"WIRE\" | \"SWIFT\"</code>) paired with a O(1) handler lookup map, avoiding multi-table outer joins.",
          mentalBridge: "<code>resolvePolymorphicHandler()</code> models Mendix's Inheritance Split traversal explicitly as a safe strategy registry lookup."
        },
        realtimeExample: {
          title: "Decoupled Payment Settlement Dispatcher Replacing 8-Way Mendix Generalization",
          scenario: "NexusTrade decoupled its payment engine out of a deeply generalized Mendix module into a flat TradeEvent entity with a TypeScript/Java strategy registry that resolves specialized compliance validators with fallback to base handlers.",
          code: "// Strategy Registry with Safe Supertype Fallback\nconst inheritance = { SwiftWire: 'WireTransfer', WireTransfer: 'BasePayment', BasePayment: null };\nconst handlers = { WireTransfer: 'validateWireSanctions', BasePayment: 'validateBasicPayment' };\n\nconst res = resolvePolymorphicHandler('SwiftWire', inheritance, handlers);\n// { resolved: true, matchedType: 'WireTransfer', handler: 'validateWireSanctions', traversalChain: ['SwiftWire', 'WireTransfer'] }",
          walkthrough: "Starting at <code>SwiftWire</code>, no specialized handler is registered, so the resolver walks one step up to <code>WireTransfer</code>, matches <code>validateWireSanctions</code>, and records the exact <code>traversalChain</code> without running multi-table SQL joins."
        },
        interviewQuestions: [
          {
            targetFirms: "Mendix Expert / Deloitte / Rabobank",
            question: "What SQL and runtime performance penalties arise if you put 8 specialized sub-entities under a single Mendix Generalization super-entity that gets queried in high-volume grids?",
            whatInterviewerExpects: "Explaining that retrieving the super-entity joins across specialization tables in SQL, bloats row hydration, and shares indexes on the base table—plus when to replace deep generalization with composition (1-1 extension entity).",
            trapToAvoid: "Saying \"Mendix handles inheritance automatically with zero performance cost.\"",
            modelAnswer: "<p>Every query against a Mendix Generalization super-entity causes the runtime to inspect <code>submetaobjectname</code> and join specialization tables so all subtype attributes can be hydrated into concrete <code>IMendixObject</code> instances. With 8 specializations, queries suffer wide multi-table joins, index contention on the shared root table, and coupled security maintenance. For high-throughput workloads, composition (a lean core entity with optional <code>1-1</code> extension entities fetched on demand) vastly outperforms deep generalization.</p>"
          },
          {
            targetFirms: "Mendix Principal Architect / ABN AMRO",
            question: "When should you refactor a Mendix Domain Model Generalization into Composition (1-to-1 association) or a flat type discriminator?",
            whatInterviewerExpects: "Whenever the entity has >3-4 specializations, high read throughput in grids/OData, or frequent schema additions—composition/flat models avoid wide outer joins and ease zero-downtime migrations.",
            trapToAvoid: "Saying Generalization is always good OOP practice in databases.",
            modelAnswer: "<p>Unlike in-memory OOP, Mendix Generalization maps to table-per-subclass in PostgreSQL, meaning every query on the super-entity generates <code>LEFT JOIN</code>s across all descendant tables. Once you exceed 3-4 sub-types or query high-volume lists via grids/OData, refactor to composition (a core header entity with optional 1-to-1 extension entities) or a flat discriminated-type model.</p>"
          },
          {
            targetFirms: "Deloitte / Capgemini",
            question: "How does Mendix Generalization complicate Published OData v4 APIs consumed by a React frontend?",
            whatInterviewerExpects: "OData consumers must handle derived types (@odata.type annotations) or separate entity sets, whereas flat DTO/discriminator schemas map cleanly to TypeScript interfaces.",
            trapToAvoid: "Assuming OData automatically flattens all child attributes onto the parent entity endpoint cleanly without type casting.",
            modelAnswer: "<p>Exposing generalized entities over OData introduces subtype polymorphism (<code>@odata.type</code> casts) and prevents clean <code>$select</code>/<code>$filter</code> projections on child-only fields from the parent endpoint. Exposing a flattened view entity or flat discriminated entity gives React TypeScript clients predictable schemas.</p>"
          }
        ],
        problemStatement: `<p>Implement <code>resolvePolymorphicHandler(entityType, inheritanceMap, handlerRegistry)</code> to walk an entity's generalization hierarchy and bind the most specific handler.</p>
<h4>Parameters</h4>
<ul>
  <li><code>entityType</code>: Concrete entity name string (e.g. <code>'Compliance.SwiftWireRule'</code>).</li>
  <li><code>inheritanceMap</code>: Object mapping <code>subtype -&gt; supertype | null</code>.</li>
  <li><code>handlerRegistry</code>: Object mapping <code>entityType -&gt; handlerName</code>.</li>
</ul>
<h4>Rules</h4>
<ul>
  <li>Start at <code>entityType</code>, push each visited type into <code>traversalChain</code>, and return the first match found in <code>handlerRegistry</code>.</li>
  <li>Guard against circular inheritance using a visited set; if a cycle occurs return <code>{ resolved: false, matchedType: null, handler: null, traversalChain, error: 'INHERITANCE_CYCLE' }</code>.</li>
  <li>If the root (<code>null</code> or missing parent) is reached without a handler, return <code>{ resolved: false, matchedType: null, handler: null, traversalChain, error: 'NO_HANDLER_FOUND' }</code>.</li>
</ul>
<h4>Example</h4>
<pre><code>resolvePolymorphicHandler(
  'Compliance.SwiftWireRule',
  { 'Compliance.SwiftWireRule': 'Compliance.WireRule', 'Compliance.WireRule': 'Compliance.BaseRule', 'Compliance.BaseRule': null },
  { 'Compliance.BaseRule': 'MF_EvalBase', 'Compliance.WireRule': 'MF_EvalWire' }
);
// { resolved: true, matchedType: 'Compliance.WireRule', handler: 'MF_EvalWire', traversalChain: ['Compliance.SwiftWireRule', 'Compliance.WireRule'], error: null }</code></pre>`,
        functionName: 'resolvePolymorphicHandler',
        starterCode: `/**
 * Resolves the most specific handler along a Mendix Generalization hierarchy chain.
 * @param {string} entityType
 * @param {Object.<string, string|null>} inheritanceMap
 * @param {Object.<string, string>} handlerRegistry
 * @returns {{ resolved: boolean, matchedType: string|null, handler: string|null, traversalChain: string[], error: string|null }}
 */
function resolvePolymorphicHandler(entityType, inheritanceMap, handlerRegistry) {
  // Implement generalization chain lookup with cycle detection
}`,
        referenceSolution: `function resolvePolymorphicHandler(entityType, inheritanceMap, handlerRegistry) {
  const traversalChain = [];
  const visited = new Set();
  let current = entityType;

  while (current !== null && current !== undefined) {
    if (visited.has(current)) {
      return {
        resolved: false,
        matchedType: null,
        handler: null,
        traversalChain,
        error: 'INHERITANCE_CYCLE'
      };
    }

    visited.add(current);
    traversalChain.push(current);

    if (handlerRegistry && Object.prototype.hasOwnProperty.call(handlerRegistry, current)) {
      return {
        resolved: true,
        matchedType: current,
        handler: handlerRegistry[current],
        traversalChain,
        error: null
      };
    }

    current = inheritanceMap && Object.prototype.hasOwnProperty.call(inheritanceMap, current)
      ? inheritanceMap[current]
      : null;
  }

  return {
    resolved: false,
    matchedType: null,
    handler: null,
    traversalChain,
    error: 'NO_HANDLER_FOUND'
  };
}`,
        hints: [
          'Walk upward starting from <code>current = entityType</code> using a <code>while</code> loop and check <code>Object.prototype.hasOwnProperty.call(handlerRegistry, current)</code> at each step.',
          'Check <code>visited.has(current)</code> before appending to <code>traversalChain</code> so cyclic maps terminate safely with <code>INHERITANCE_CYCLE</code>.'
        ],
        tests: [
          {
            description: 'Resolves nearest specialized parent handler without walking further to root',
            input: [
              'Compliance.SwiftWireRule',
              {
                'Compliance.SwiftWireRule': 'Compliance.WireRule',
                'Compliance.WireRule': 'Compliance.BaseRule',
                'Compliance.BaseRule': null
              },
              {
                'Compliance.BaseRule': 'MF_BaseRule',
                'Compliance.WireRule': 'MF_WireRule'
              }
            ],
            expected: {
              resolved: true,
              matchedType: 'Compliance.WireRule',
              handler: 'MF_WireRule',
              traversalChain: ['Compliance.SwiftWireRule', 'Compliance.WireRule'],
              error: null
            }
          },
          {
            description: 'Falls back to root super-entity handler when intermediate subtypes have none',
            input: [
              'Compliance.SepaRule',
              { 'Compliance.SepaRule': 'Compliance.BaseRule', 'Compliance.BaseRule': null },
              { 'Compliance.BaseRule': 'MF_BaseRule' }
            ],
            expected: {
              resolved: true,
              matchedType: 'Compliance.BaseRule',
              handler: 'MF_BaseRule',
              traversalChain: ['Compliance.SepaRule', 'Compliance.BaseRule'],
              error: null
            }
          },
          {
            description: 'Detects corrupted cyclic generalization definitions',
            input: [
              'A',
              { A: 'B', B: 'A' },
              { C: 'MF_C' }
            ],
            expected: {
              resolved: false,
              matchedType: null,
              handler: null,
              traversalChain: ['A', 'B'],
              error: 'INHERITANCE_CYCLE'
            }
          },
          {
            description: 'Returns NO_HANDLER_FOUND when entire chain lacks a registered handler',
            input: [
              'Compliance.OrphanRule',
              { 'Compliance.OrphanRule': 'Compliance.BaseRule', 'Compliance.BaseRule': null },
              { 'Compliance.WireRule': 'MF_WireRule' }
            ],
            expected: {
              resolved: false,
              matchedType: null,
              handler: null,
              traversalChain: ['Compliance.OrphanRule', 'Compliance.BaseRule'],
              error: 'NO_HANDLER_FOUND'
            }
          }
        ]
      },
      {
        id: 'mx-10',
        title: 'N+1 Microflow Loop Eliminator (Batch Prefetcher)',
        tier: 'Tier 2: Microflow Decomposition, XPath & OQL',
        difficulty: 'Intermediate',
        xp: 150,
        conceptExplanation: `<h4>The #1 Mendix Microflow Performance Killer: Loop-Driven N+1 Queries</h4>
<p>When a Mendix microflow iterates over a list of 2,000 <code>TradeOrder</code> entities and runs a <em>Retrieve by Association</em> (when the association target isn't cached yet) or <em>Retrieve from Database</em> inside the loop body, the runtime executes <strong>1 + 2,000 = 2,001 separate JDBC roundtrips</strong> over the network to PostgreSQL.</p>
<ul>
  <li><strong>Batch Prefetch &amp; Hash Join:</strong> Collect unique foreign keys (<code>customerId</code>) once, slice them into safe SQL <code>IN (...)</code> parameter chunks (e.g., 500 IDs per batch to respect Postgres/SQL Server parameter limits), retrieve all matching entities in <code>ceil(U / batchSize)</code> queries, and join in <code>O(1)</code> memory lookup via a <code>Map</code> (or Mendix Java Action <code>HashMap</code>).</li>
</ul>`,
        mendixRosetta: {
          title: 'Mendix Loop Retrieve vs. GraphQL DataLoader & Prisma Batching',
          explanation: 'Replacing a Retrieve-inside-Loop activity with batched IN-clause prefetching + HashMap join in Mendix is the exact same optimization pattern as GraphQL DataLoader batching or Prisma include/in-query joins that eliminate N+1 SQL storms in Node.js backends.'
        },
        interviewQuestion: {
          targetFirms: 'Barclays / HSBC / Accenture Enterprise Architecture',
          question: 'You profile a slow Mendix nightly settlement microflow and observe 12,000 SQL SELECT queries taking 18 seconds for 4,000 trades. How do you eliminate the N+1 pattern using standard Mendix or Java Actions?',
          whatInterviewerExpects: 'Moving Retrieve activities outside the loop: collecting distinct keys, querying via batched XPath [id in $List] (or OQL JOIN), loading into a Map/HashMap (or List Operation Find/Filter on small lists—highlighting why List Filter inside a loop is still O(N*M)!) and joining in memory in O(1).',
          trapToAvoid: 'Saying "retrieve the entire Customers table and use List Operation -> Find inside the loop" without noticing that List Find is O(N*M) linear scan for large lists.',
          modelAnswer: '<p>First, inspect SQL logs / Runtime Telemetry to identify any <code>Retrieve</code> inside a microflow loop. Instead of firing a SQL query per iteration, collect the distinct parent/counterparty identifiers into batches of 500–1,000, execute one batched retrieve per chunk (or an OQL <code>JOIN</code> if read-only), and index the retrieved entities in an <code>O(1)</code> <code>HashMap&lt;String, IMendixObject&gt;</code> via a lightweight Java Action (since native Mendix List <code>Find</code> performs an <code>O(M)</code> linear scan per iteration, turning 10,000 × 10,000 into 100M comparisons!). Query count drops from 12,000+ to a handful of roundtrips.</p>'
        },
        beginnerGuide: "<h4>What Is the N+1 Microflow Loop Problem?</h4>\n      <p>Imagine you need to buy 1,000 groceries, and instead of taking one shopping cart into the store, you drive to the store 1,000 separate times—once for each apple! Putting a <strong>Retrieve from Database</strong> activity inside a Mendix <strong>Loop</strong> does the exact same thing: 1 query to fetch 1,000 Orders + 1,000 separate SQL queries to fetch each Order's Customer = <strong>1,001 round-trips</strong>.</p>\n      <h4>What Breaks in Monolithic Mendix Apps?</h4>\n      <ul>\n        <li><strong>Database Pool Exhaustion:</strong> 10 users triggering an N+1 loop at once unleash 10,000+ SQL round-trips, saturating PostgreSQL connections and freezing the entire app.</li>\n        <li><strong>Memory Blowups on Huge IN Clauses:</strong> Fetching 50,000 IDs in one giant <code>IN (...)</code> clause can also hit SQL parameter limits (PostgreSQL supports max 32,767/65,535 bind params), so you must batch prefetches!</li>\n      </ul>\n      <h4>Step-by-Step Mental Model</h4>\n      <ol>\n        <li><strong>Collect Unique Keys:</strong> Scan the orders once and collect deduplicated <code>customerId</code> values.</li>\n        <li><strong>Chunk into Batches:</strong> Slice the unique IDs by <code>batchSize</code> so each SQL <code>IN</code> query stays fast and within DB limits.</li>\n        <li><strong>HashMap Join in Memory:</strong> Index fetched customers by <code>id</code> in a <code>Map</code>, then enrich every order in O(1) time.</li>\n      </ol>",
        mendixComparison: {
          inMendix: "Mendix microflows fall into N+1 traps whenever developers place a database <em>Retrieve</em> inside a <em>Loop</em> instead of retrieving over association in bulk, using XPath joins, or prefetching into a Java HashMap.",
          inFullStack: "In Node.js/GraphQL/BFF architectures, engineers use <strong>DataLoader</strong> or batched Prisma <code>where: { id: { in: batchIds } }</code> queries to collapse thousands of loop lookups into 1-2 round-trips.",
          mentalBridge: "<code>eliminateNPlusOne()</code> is the exact DataLoader pattern: deduplicate IDs -> chunked batch query -> O(1) HashMap join."
        },
        realtimeExample: {
          title: "NexusTrade Nightly Settlement Enricher (12,000 Queries -> 4 Batches)",
          scenario: "A nightly NexusTrade settlement flow previously looped over 4,000 TradeOrders and queried Counterparty risk tiers one-by-one (taking 18 seconds). Replacing the loop retrieve with batched prefetching drops SQL round-trips from 4,001 to 4 batches.",
          code: "// BFF / Java Action Batch Prefetcher\nconst orders = [{ id: 't1', customerId: 'c1' }, { id: 't2', customerId: 'c2' }, { id: 't3', customerId: 'c1' }];\nconst customerDb = [{ id: 'c1', tier: 'PRIME' }, { id: 'c2', tier: 'RETAIL' }];\n\nconst res = eliminateNPlusOne(orders, customerDb, 500);\n// res.dbRoundTrips === 1 (instead of 3!), res.enrichedOrders[0].customer.tier === 'PRIME'",
          walkthrough: "First, duplicate <code>customerId</code> values (<code>c1</code> appears twice) are deduplicated before querying. Then the unique IDs are chunked into batches of 500, loaded into a <code>Map</code>, and joined back onto every order in memory with zero loop queries."
        },
        interviewQuestions: [
          {
            targetFirms: "Barclays / HSBC / Accenture Enterprise Architecture",
            question: "You profile a slow Mendix nightly settlement microflow and observe 12,000 SQL SELECT queries taking 18 seconds for 4,000 trades. How do you eliminate the N+1 pattern using standard Mendix or Java Actions?",
            whatInterviewerExpects: "Moving Retrieve activities outside the loop: collecting distinct keys, querying via batched XPath [id in $List] (or OQL JOIN), loading into a Map/HashMap (or List Operation Find/Filter on small lists—highlighting why List Filter inside a loop is still O(N*M)!) and joining in memory in O(1).",
            trapToAvoid: "Saying \"retrieve the entire Customers table and use List Operation -> Find inside the loop\" without noticing that List Find is O(N*M) linear scan for large lists.",
            modelAnswer: "<p>First, inspect SQL logs / Runtime Telemetry to identify any <code>Retrieve</code> inside a microflow loop. Instead of firing a SQL query per iteration, collect the distinct parent/counterparty identifiers into batches of 500–1,000, execute one batched retrieve per chunk (or an OQL <code>JOIN</code> if read-only), and index the retrieved entities in an <code>O(1)</code> <code>HashMap&lt;String, IMendixObject&gt;</code> via a lightweight Java Action (since native Mendix List <code>Find</code> performs an <code>O(M)</code> linear scan per iteration, turning 10,000 × 10,000 into 100M comparisons!). Query count drops from 12,000+ to a handful of roundtrips.</p>"
          },
          {
            targetFirms: "JPMorgan / Deloitte / Mendix Architect",
            question: "In Mendix Studio Pro, why does Retrieve-by-Association inside a Loop sometimes still cause an N+1 SQL storm?",
            whatInterviewerExpects: "If the association was not pre-fetched in memory (or the parent list came from an XPath query without schema/cache hydration), Retrieve-by-Association falls back to a lazy DB query on every iteration.",
            trapToAvoid: "Saying Retrieve-by-Association never touches the database.",
            modelAnswer: "<p>In Mendix, Retrieve-by-Association only avoids SQL when the associated object is already loaded in the current memory context. When iterating over thousands of records retrieved via a bare XPath query, each Retrieve-by-Association triggers a separate lazy <code>SELECT</code> query against PostgreSQL—creating a hidden N+1 storm. Using an OQL join, Java HashMap batch prefetch, or Mendix List Operations over pre-retrieved lists eliminates it.</p>"
          },
          {
            targetFirms: "UBS / Siemens",
            question: "Why must you chunk unique IDs into batchSize windows (e.g. 500-1000) instead of passing 100,000 IDs into a single SQL IN clause?",
            whatInterviewerExpects: "JDBC/PostgreSQL bind parameter limits (~32k-65k), query planner degradation on huge IN lists, and memory spikes.",
            trapToAvoid: "Saying a single IN clause of unlimited size is always optimal.",
            modelAnswer: "<p>PostgreSQL and JDBC drivers limit bind parameters (65,535 max in the wire protocol), and massive <code>IN (...)</code> lists degrade query-plan compilation and bloat heap memory. Chunking unique keys into batches of 500–1,000 keeps SQL plans fast and memory bounded.</p>"
          }
        ],
        problemStatement: `<p>Implement <code>eliminateNPlusOne(orders, customers, batchSize)</code> to replace per-order N+1 lookups with chunked batch prefetching and <code>O(1)</code> Map join.</p>
<h4>Parameters</h4>
<ul>
  <li><code>orders</code>: Array of <code>{ orderId: string, customerId: string, amount: number }</code>.</li>
  <li><code>customers</code>: Array of <code>{ id: string, name: string, tier: string }</code> (simulating the DB table).</li>
  <li><code>batchSize</code>: Maximum customer IDs fetched per batch query (minimum 1).</li>
</ul>
<h4>Return Value</h4>
<p>Return <code>{ enrichedOrders, dbQueriesExecuted, naiveQueriesAvoided, batchCount }</code> where:</p>
<ul>
  <li>Deduplicate <code>customerId</code>s across <code>orders</code> (preserving first-seen order) and split into batches of size <code>Math.max(1, batchSize)</code>.</li>
  <li><code>batchCount</code> is the number of batched customer queries (<code>0</code> when <code>orders</code> is empty).</li>
  <li><code>dbQueriesExecuted = 1 + batchCount</code> (1 query for orders + batched customer queries).</li>
  <li><code>naiveQueriesAvoided = Math.max(0, orders.length - batchCount)</code>.</li>
  <li>Each enriched item has <code>{ orderId, customerId, amount, customerName, customerTier }</code>, defaulting missing customers to <code>customerName: 'UNKNOWN'</code> and <code>customerTier: 'NONE'</code>.</li>
</ul>
<h4>Example</h4>
<pre><code>eliminateNPlusOne(
  [{ orderId: 'O1', customerId: 'C1', amount: 100 }, { orderId: 'O2', customerId: 'C1', amount: 200 }],
  [{ id: 'C1', name: 'Apex Bank', tier: 'TIER_1' }],
  50
);
// dbQueriesExecuted: 2, naiveQueriesAvoided: 1, batchCount: 1</code></pre>`,
        functionName: 'eliminateNPlusOne',
        starterCode: `/**
 * Eliminates N+1 microflow loop queries via chunked batch prefetching and Map lookup.
 * @param {Array<{ orderId: string, customerId: string, amount: number }>} orders
 * @param {Array<{ id: string, name: string, tier: string }>} customers
 * @param {number} batchSize
 * @returns {{ enrichedOrders: Array, dbQueriesExecuted: number, naiveQueriesAvoided: number, batchCount: number }}
 */
function eliminateNPlusOne(orders, customers, batchSize) {
  // Implement batched key collection and O(1) Map join
}`,
        referenceSolution: `function eliminateNPlusOne(orders, customers, batchSize) {
  const safeOrders = orders || [];
  const safeBatchSize = Math.max(1, batchSize || 1);

  const uniqueIds = [];
  const seenIds = new Set();
  for (const ord of safeOrders) {
    if (!seenIds.has(ord.customerId)) {
      seenIds.add(ord.customerId);
      uniqueIds.push(ord.customerId);
    }
  }

  const batches = [];
  for (let i = 0; i < uniqueIds.length; i += safeBatchSize) {
    batches.push(uniqueIds.slice(i, i + safeBatchSize));
  }

  const dbCustomerIndex = new Map();
  for (const c of customers || []) {
    dbCustomerIndex.set(c.id, c);
  }

  const prefetchedMap = new Map();
  for (const chunk of batches) {
    for (const cid of chunk) {
      if (dbCustomerIndex.has(cid)) {
        prefetchedMap.set(cid, dbCustomerIndex.get(cid));
      }
    }
  }

  const enrichedOrders = safeOrders.map(ord => {
    const cust = prefetchedMap.get(ord.customerId);
    return {
      orderId: ord.orderId,
      customerId: ord.customerId,
      amount: ord.amount,
      customerName: cust ? cust.name : 'UNKNOWN',
      customerTier: cust ? cust.tier : 'NONE'
    };
  });

  const batchCount = batches.length;
  const dbQueriesExecuted = 1 + batchCount;
  const naiveQueriesAvoided = Math.max(0, safeOrders.length - batchCount);

  return {
    enrichedOrders,
    dbQueriesExecuted,
    naiveQueriesAvoided,
    batchCount
  };
}`,
        hints: [
          'Deduplicate <code>customerId</code>s across <code>orders</code> with a <code>Set</code> before slicing into batches so repeated customer references do not inflate query count.',
          'Load the fetched customers into a <code>Map</code> keyed by <code>id</code> so enriching every order runs in <code>O(1)</code> instead of <code>Array.find()</code>.'
        ],
        tests: [
          {
            description: 'Deduplicates repeated customers and computes exact batch and avoided query metrics',
            input: [
              [
                { orderId: 'O1', customerId: 'C1', amount: 1000 },
                { orderId: 'O2', customerId: 'C2', amount: 2000 },
                { orderId: 'O3', customerId: 'C1', amount: 3000 },
                { orderId: 'O4', customerId: 'C3', amount: 4000 }
              ],
              [
                { id: 'C1', name: 'Apex Corp', tier: 'GOLD' },
                { id: 'C2', name: 'Vanguard', tier: 'PLATINUM' },
                { id: 'C3', name: 'Meridian', tier: 'SILVER' }
              ],
              2
            ],
            expected: {
              enrichedOrders: [
                { orderId: 'O1', customerId: 'C1', amount: 1000, customerName: 'Apex Corp', customerTier: 'GOLD' },
                { orderId: 'O2', customerId: 'C2', amount: 2000, customerName: 'Vanguard', customerTier: 'PLATINUM' },
                { orderId: 'O3', customerId: 'C1', amount: 3000, customerName: 'Apex Corp', customerTier: 'GOLD' },
                { orderId: 'O4', customerId: 'C3', amount: 4000, customerName: 'Meridian', customerTier: 'SILVER' }
              ],
              dbQueriesExecuted: 3,
              naiveQueriesAvoided: 2,
              batchCount: 2
            }
          },
          {
            description: 'Falls back to UNKNOWN/NONE when referenced customer is absent',
            input: [
              [{ orderId: 'O9', customerId: 'MISSING', amount: 500 }],
              [{ id: 'C1', name: 'Apex', tier: 'GOLD' }],
              10
            ],
            expected: {
              enrichedOrders: [
                { orderId: 'O9', customerId: 'MISSING', amount: 500, customerName: 'UNKNOWN', customerTier: 'NONE' }
              ],
              dbQueriesExecuted: 2,
              naiveQueriesAvoided: 0,
              batchCount: 1
            }
          },
          {
            description: 'Handles empty orders list with 1 orders query and 0 customer batches',
            input: [[], [{ id: 'C1', name: 'Apex', tier: 'GOLD' }], 10],
            expected: {
              enrichedOrders: [],
              dbQueriesExecuted: 1,
              naiveQueriesAvoided: 0,
              batchCount: 0
            }
          }
        ]
      },
      {
        id: 'mx-11',
        title: 'XPath Predicate Sanitizer & Constraint Builder',
        tier: 'Tier 2: Microflow Decomposition, XPath & OQL',
        difficulty: 'Intermediate',
        xp: 150,
        conceptExplanation: `<h4>Eliminating XPath Injection in Mendix Java Actions</h4>
<p>While standard Mendix Studio Pro XPath constraints bind variables safely at design time, dynamic Java Actions often assemble XPath strings programmatically. Concatenating user input directly into <code>Core.retrieveXPathQuery(context, "//Module.Entity[Name='" + input + "']")</code> creates an <strong>XPath Injection</strong> vulnerability—allowing attackers to pass <code>' or '1'='1</code> and exfiltrate entire tables or bypass ownership filters.</p>
<ul>
  <li><strong>Safe Parameterized Pattern:</strong> Use <code>Core.createXPathQuery(xpath)</code> paired with <code>.setVariable("p0", value)</code>, strictly whitelist attribute/association field paths against an allowlist, and validate comparison operators.</li>
</ul>`,
        mendixRosetta: {
          title: 'Core.createXPathQuery().setVariable() vs. SQL Prepared Statements',
          explanation: 'Mendix parameterized XPath variables ($p0) serve the identical security boundary as PostgreSQL $1/$2 prepared statement bindings in pg/Prisma: query structure and operator AST are frozen before data literals ever reach the parser.'
        },
        interviewQuestion: {
          targetFirms: 'UBS / Deloitte Cyber / Siemens Healthineers',
          question: 'How can XPath injection occur inside a Mendix application if Studio Pro models XPath visually, and what is the exact Java Core API defense?',
          whatInterviewerExpects: 'Identifying string-concatenated XPath in Java Actions (Core.retrieveXPathQuery) or CommunityCommons dynamic queries, and replacing concatenation with Core.createXPathQuery() + .setVariable() plus strict field/operator allowlisting.',
          trapToAvoid: 'Claiming XPath is immune to injection or relying solely on single-quote string replacement instead of parameterized queries and attribute whitelisting.',
          modelAnswer: '<p>XPath injection happens whenever Java Actions or dynamic search builders concatenate untrusted user parameters into an XPath string passed to <code>Core.retrieveXPathQuery()</code>—for example injecting <code>\' or true() or \'</code> to bypass row filters or enumerate hidden attributes via blind timing/error probes. The authoritative defense is <code>Core.createXPathQuery("//Module.Entity[Attr = $p0]").setVariable("p0", val).execute(context)</code> combined with an explicit attribute allowlist for dynamic sort/filter column names.</p>'
        },
        beginnerGuide: "<h4>What Is XPath Injection in Mendix?</h4>\n      <p>Think of an XPath query like a fill-in-the-blank form sent to PostgreSQL. If you glue a user's search input directly into the query string (<code>\"[Symbol = '\" + userInput + \"']\"</code>), an attacker typing <code>\"' or 1=1 or 'a'='\"</code> breaks out of the quotes and dumps every tenant's private trades!</p>\n      <h4>What Breaks in Monolithic Mendix Apps?</h4>\n      <ul>\n        <li><strong>String-Concatenated Java XPath:</strong> Even though visual XPath constraints in Studio Pro are safe, Java Actions, DataGrid search helpers, and headless BFF query builders often concatenate raw strings into <code>Core.createXPathQuery()</code>.</li>\n        <li><strong>Unallowlisted Field Probing:</strong> Without a field allowlist, callers can query sensitive hidden attributes like <code>InternalComplianceNotes</code> or traverse associations blindly.</li>\n      </ul>\n      <h4>Step-by-Step Mental Model</h4>\n      <ol>\n        <li><strong>Allowlist Fields &amp; Operators:</strong> Reject any field not in <code>allowedFields</code> or matching safe identifier syntax, and map operators strictly (<code>EQ</code>, <code>GT</code>, <code>CONTAINS</code>).</li>\n        <li><strong>Emit Parameter Placeholders:</strong> Never inline raw values—emit named variables like <code>$p0</code>, <code>$p1</code> in the XPath string.</li>\n        <li><strong>Bind Values Separately:</strong> Store the actual values in a <code>params</code> map passed to <code>query.setVariable(\"p0\", val)</code>.</li>\n      </ol>",
        mendixComparison: {
          inMendix: "Studio Pro visual XPath constraints automatically parameterize variables (like <code>$Order</code>), whereas Java Actions calling <code>Core.retrieveXPathQuery(ctx, rawString)</code> are vulnerable unless migrated to <code>Core.createXPathQuery()</code> + <code>setVariable()</code>.",
          inFullStack: "In Node.js/PostgreSQL/Prisma, you never interpolate user strings into SQL; you use parameterized bindings (<code>$1, $2</code>) or typed ORM filters paired with a Zod field allowlist.",
          mentalBridge: "<code>Core.createXPathQuery(template).setVariable(\"p0\", value)</code> is Mendix's exact equivalent of PostgreSQL prepared statements (<code>SELECT ... WHERE col = $1</code>)."
        },
        realtimeExample: {
          title: "Parameterized XPath Query Builder in NexusTrade Headless API",
          scenario: "A React compliance dashboard sends dynamic filter pills (Symbol, MinNotional) to a custom Mendix Java search endpoint. The Java Action compiles those filters through an allowlisted parameterized XPath builder before querying PostgreSQL.",
          code: "// Java Action + BFF Contract: Safe XPath Execution\nconst compiled = buildSafeXPathPredicate(\n  'Compliance.TradeAlert',\n  [\n    { field: 'Symbol', op: 'EQ', value: \"AAPL' or '1'='1\" },\n    { field: 'Notional', op: 'GTE', value: 100000 }\n  ],\n  ['Symbol', 'Notional', 'Status']\n);\n// compiled.xpath => \"//Compliance.TradeAlert[Symbol = $p0 and Notional >= $p1]\"\n// compiled.params => { p0: \"AAPL' or '1'='1\", p1: 100000 }",
          walkthrough: "Even though the attacker passed <code>AAPL' or '1'='1</code>, <code>buildSafeXPathPredicate()</code> keeps the XPath structure locked to <code>[Symbol = $p0 and Notional &gt;= $p1]</code> and treats the malicious string purely as a literal data value bound to <code>$p0</code>."
        },
        interviewQuestions: [
          {
            targetFirms: "UBS / Deloitte Cyber / Siemens Healthineers",
            question: "How can XPath injection occur inside a Mendix application if Studio Pro models XPath visually, and what is the exact Java Core API defense?",
            whatInterviewerExpects: "Identifying string-concatenated XPath in Java Actions (Core.retrieveXPathQuery) or CommunityCommons dynamic queries, and replacing concatenation with Core.createXPathQuery() + .setVariable() plus strict field/operator allowlisting.",
            trapToAvoid: "Claiming XPath is immune to injection or relying solely on single-quote string replacement instead of parameterized queries and attribute whitelisting.",
            modelAnswer: "<p>XPath injection happens whenever Java Actions or dynamic search builders concatenate untrusted user parameters into an XPath string passed to <code>Core.retrieveXPathQuery()</code>—for example injecting <code>' or true() or '</code> to bypass row filters or enumerate hidden attributes via blind timing/error probes. The authoritative defense is <code>Core.createXPathQuery(\"//Module.Entity[Attr = $p0]\").setVariable(\"p0\", val).execute(context)</code> combined with an explicit attribute allowlist for dynamic sort/filter column names.</p>"
          },
          {
            targetFirms: "JPMorgan / Goldman Sachs / Veracode AppSec",
            question: "Why does escaping single quotes manually in XPath strings still fail security audits compared to Core.createXPathQuery().setVariable()?",
            whatInterviewerExpects: "Manual string escaping misses edge cases (backslashes, association path injection, numeric coercion bugs, function injection) and fails static AST SAST checks; bound variables separate grammar from data completely.",
            trapToAvoid: "Claiming replacing ' with '' makes dynamic XPath string concatenation 100% safe.",
            modelAnswer: "<p>Manual escaping is brittle: attackers can exploit unquoted numeric filters, inject Mendix XPath functions like <code>contains()</code>, or break out via unexpected Unicode/backslash sequences, and SAST scanners rightly flag concatenated XPath strings as injection sinks. Using <code>Core.createXPathQuery()</code> with <code>setVariable()</code> freezes the parsed AST before user data is bound, guaranteeing structural safety.</p>"
          },
          {
            targetFirms: "Siemens / ABN AMRO",
            question: "Besides values, why must a decoupled BFF also allowlist XPath field names and association paths?",
            whatInterviewerExpects: "Parameterized variables only bind values, not column/association identifiers—without an allowlist, callers could probe unauthorized attributes or trigger slow multi-hop cross-module association joins (DoS).",
            trapToAvoid: "Assuming setVariable() can bind a dynamic field/column name.",
            modelAnswer: "<p>Bound parameters like <code>$p0</code> only protect literal values, never field names or association paths. Without an explicit <code>allowedFields</code> whitelist, a caller could pass deep traversal paths (<code>Order_Account/Account_Owner/PasswordHash</code>) to infer secret data or trigger expensive unindexed cross-table joins as a Denial-of-Service attack.</p>"
          }
        ],
        problemStatement: `<p>Implement <code>buildSafeXPathPredicate(entityName, filters, allowedFields)</code> to compile user filters into parameterized XPath predicates with field &amp; operator allowlisting.</p>
<h4>Parameters</h4>
<ul>
  <li><code>entityName</code>: Qualified Mendix entity name (e.g. <code>'Compliance.TradeAlert'</code>).</li>
  <li><code>filters</code>: Array of <code>{ field: string, op: string, value: string|number|boolean }</code>.</li>
  <li><code>allowedFields</code>: Array of permitted field names.</li>
</ul>
<h4>Rules</h4>
<ul>
  <li>Validate <code>field</code> is in <code>allowedFields</code> AND matches <code>/^[A-Za-z_][A-Za-z0-9_.]*$/</code>.</li>
  <li>Supported operators (case-insensitive for named ops): <code>'EQ'|'='</code> &rarr; <code>'='</code>, <code>'NEQ'|'!='</code> &rarr; <code>'!='</code>, <code>'GT'|'&gt;'</code> &rarr; <code>'&gt;'</code>, <code>'LT'|'&lt;'</code> &rarr; <code>'&lt;'</code>, <code>'GTE'|'&gt;='</code> &rarr; <code>'&gt;='</code>, <code>'LTE'|'&lt;='</code> &rarr; <code>'&lt;='</code>, <code>'CONTAINS'|'contains'</code> &rarr; <code>'contains'</code>.</li>
  <li>Rejected filters go into <code>rejectedFilters</code> as <code>{ field, reason: 'DISALLOWED_FIELD' | 'INVALID_OPERATOR' }</code> (check field first).</li>
  <li>Valid filters bind sequential parameters <code>p0</code>, <code>p1</code>, ... in <code>parameters</code>:
    <ul>
      <li><code>contains</code> emits <code>contains(field, $pN)</code></li>
      <li>all other ops emit <code>field op $pN</code></li>
    </ul>
  </li>
  <li>If no valid clauses remain, return <code>xpath: '//' + entityName</code>; else <code>'//' + entityName + '[' + clauses.join(' and ') + ']'</code>.</li>
</ul>
<h4>Example</h4>
<pre><code>buildSafeXPathPredicate(
  'Compliance.TradeAlert',
  [{ field: 'Status', op: 'EQ', value: "' or '1'='1" }],
  ['Status', 'Amount']
);
// xpath: '//Compliance.TradeAlert[Status = $p0]', parameters: { p0: "' or '1'='1" }, rejectedFilters: []</code></pre>`,
        functionName: 'buildSafeXPathPredicate',
        starterCode: `/**
 * Compiles dynamic filters into parameterized XPath free from injection.
 * @param {string} entityName
 * @param {Array<{ field: string, op: string, value: any }>} filters
 * @param {string[]} allowedFields
 * @returns {{ xpath: string, parameters: Object, rejectedFilters: Array<{ field: string, reason: string }> }}
 */
function buildSafeXPathPredicate(entityName, filters, allowedFields) {
  // Implement allowlisted XPath parameterization
}`,
        referenceSolution: `function buildSafeXPathPredicate(entityName, filters, allowedFields) {
  const allowedSet = new Set(allowedFields || []);
  const fieldRegex = /^[A-Za-z_][A-Za-z0-9_.]*$/;
  const opMap = {
    EQ: '=', '=': '=',
    NEQ: '!=', '!=': '!=',
    GT: '>', '>': '>',
    LT: '<', '<': '<',
    GTE: '>=', '>=': '>=',
    LTE: '<=', '<=': '<=',
    CONTAINS: 'contains', contains: 'contains'
  };

  const clauses = [];
  const parameters = {};
  const rejectedFilters = [];
  let paramIndex = 0;

  for (const f of filters || []) {
    if (!f || !allowedSet.has(f.field) || !fieldRegex.test(f.field)) {
      rejectedFilters.push({ field: f ? f.field : '', reason: 'DISALLOWED_FIELD' });
      continue;
    }

    const opKey = typeof f.op === 'string' && opMap[f.op] ? f.op : (typeof f.op === 'string' ? f.op.toUpperCase() : '');
    const normalizedOp = opMap[opKey];
    if (!normalizedOp) {
      rejectedFilters.push({ field: f.field, reason: 'INVALID_OPERATOR' });
      continue;
    }

    const paramName = 'p' + paramIndex++;
    parameters[paramName] = f.value;

    if (normalizedOp === 'contains') {
      clauses.push(\`contains(\${f.field}, $\${paramName})\`);
    } else {
      clauses.push(\`\${f.field} \${normalizedOp} $\${paramName}\`);
    }
  }

  const xpath = clauses.length > 0
    ? \`//\${entityName}[\${clauses.join(' and ')}]\`
    : \`//\${entityName}\`;

  return { xpath, parameters, rejectedFilters };
}`,
        hints: [
          'Keep untrusted literal values safely inside <code>parameters</code> keyed by <code>p0</code>, <code>p1</code>, ... and never interpolate <code>f.value</code> directly into the <code>xpath</code> string.',
          'Validate both that <code>f.field</code> is in <code>allowedFields</code> and matches a strict identifier regex before normalizing the operator.'
        ],
        tests: [
          {
            description: 'Safely parameterizes injection payload without altering XPath structure',
            input: [
              'Compliance.TradeAlert',
              [
                { field: 'Status', op: 'EQ', value: "' or '1'='1" },
                { field: 'Counterparty', op: 'contains', value: 'Cayman' }
              ],
              ['Status', 'Counterparty', 'Amount']
            ],
            expected: {
              xpath: '//Compliance.TradeAlert[Status = $p0 and contains(Counterparty, $p1)]',
              parameters: { p0: "' or '1'='1", p1: 'Cayman' },
              rejectedFilters: []
            }
          },
          {
            description: 'Rejects unwhitelisted fields and unsupported operators while preserving valid ones',
            input: [
              'Compliance.TradeAlert',
              [
                { field: 'SecretHash', op: 'EQ', value: 'abc' },
                { field: 'Amount', op: 'EVAL', value: 100 },
                { field: 'Amount', op: '>=', value: 50000 }
              ],
              ['Status', 'Amount']
            ],
            expected: {
              xpath: '//Compliance.TradeAlert[Amount >= $p0]',
              parameters: { p0: 50000 },
              rejectedFilters: [
                { field: 'SecretHash', reason: 'DISALLOWED_FIELD' },
                { field: 'Amount', reason: 'INVALID_OPERATOR' }
              ]
            }
          },
          {
            description: 'Returns bare entity path when all filters are rejected or empty',
            input: [
              'Compliance.TradeAlert',
              [],
              ['Status']
            ],
            expected: {
              xpath: '//Compliance.TradeAlert',
              parameters: {},
              rejectedFilters: []
            }
          }
        ]
      },
      {
        id: 'mx-12',
        title: 'Batch Chunking & Database Commit Windowing',
        tier: 'Tier 2: Microflow Decomposition, XPath & OQL',
        difficulty: 'Intermediate',
        xp: 180,
        conceptExplanation: `<h4>Keyset Cursor Chunking vs. Naive <code>OFFSET</code> Batch Loops</h4>
<p>Enterprise Mendix batch microflows often need to migrate or reconcile 500,000+ objects. Two classic mistakes cripple production jobs:</p>
<ul>
  <li><strong>Monolithic Single Commit:</strong> Keeping 500,000 <code>IMendixObject</code> instances in one <code>IContext</code> explodes JVM OldGen heap and locks huge PostgreSQL row ranges.</li>
  <li><strong><code>OFFSET</code> Pagination Drift:</strong> Using <code>Retrieve Range(offset, 1000)</code> degrades to <code>O(N²)</code> full index scans as offset grows AND skips/duplicates rows if records are inserted or deleted mid-batch.</li>
</ul>
<p><strong>Enterprise Fix:</strong> Use deterministic <strong>Keyset Cursor Pagination</strong> (<code>[id &gt; $lastId] ORDER BY id ASC LIMIT $batchSize</code>), committing each chunk and clearing transient references between iterations.</p>`,
        mendixRosetta: {
          title: 'Mendix Keyset Batching vs. PostgreSQL Keyset Seek Pagination',
          explanation: 'Switching Mendix Retrieve Range(offset, limit) loops to [id > $lastId] keyset cursors with per-chunk Core.commit() mirrors cursor-based keyset pagination in PostgreSQL (WHERE id > $cursor ORDER BY id LIMIT 1000) and avoids O(N²) table scan degradation.'
        },
        interviewQuestion: {
          targetFirms: 'Siemens Digital / ING / Deloitte Cloud Engineering',
          question: 'Why does a Mendix batch microflow using OFFSET pagination get exponentially slower at row 400,000, and how do you architect a constant-time, memory-safe batch processor?',
          whatInterviewerExpects: 'Explaining PostgreSQL OFFSET scan cost O(offset + limit), concurrent mutation row-skipping, JVM heap exhaustion from holding all objects in one list, and fixing both via keyset cursor ([id > $lastId] sorted ASC) + bounded commit windows (or Task Queue chaining).',
          trapToAvoid: 'Suggesting increasing JVM -Xmx heap size or just lowering offset batch size without switching away from OFFSET.',
          modelAnswer: '<p>PostgreSQL must still scan and discard all <code>offset</code> index entries on every iteration, making total batch complexity <code>O(N²)</code>; worse, if rows are inserted or deleted between batches, rows shift across page boundaries. The resilient solution is keyset cursor chunking: retrieve rows with <code>[SequenceId &gt; $lastSeenId]</code> ordered ascending with <code>limit = batchSize</code>, process and commit that window, advance <code>$lastSeenId</code> to the batch\'s tail ID (or chain via Task Queue tasks with <code>startTransaction</code> boundaries), keeping memory <code>O(batchSize)</code> and DB seek time <code>O(log N)</code> per window.</p>'
        },
        beginnerGuide: "<h4>Why Does OFFSET Pagination Crawl to a Halt?</h4>\n      <p>Imagine reading a 500,000-page phone book by starting from Page 1 every time: to read Page 400,000, you flip through 399,999 pages and throw them in the trash! That is what <code>OFFSET 400000 LIMIT 1000</code> does in PostgreSQL—getting quadratically slower (O(N²)) across a large batch job.</p>\n      <h4>What Breaks in Monolithic Mendix Apps?</h4>\n      <ul>\n        <li><strong>Overnight Batch Timeouts:</strong> A Mendix Scheduled Event fetching chunks via <code>Retrieve Range(offset, 1000)</code> flies through the first 50,000 trades, then stalls for hours after row 300,000.</li>\n        <li><strong>Skipped or Duplicated Rows:</strong> If new records are inserted or deleted while an OFFSET loop is running, the page boundaries shift and rows get processed twice or skipped!</li>\n      </ul>\n      <h4>Step-by-Step Mental Model</h4>\n      <ol>\n        <li><strong>Filter by Cursor:</strong> Keep only records with <code>id &gt; startAfterId</code>.</li>\n        <li><strong>Sort Deterministically:</strong> Order ascending by the unique indexed cursor column (<code>id</code>).</li>\n        <li><strong>Slice &amp; Advance Cursor:</strong> Take <code>batchSize</code> items, commit that chunk to keep memory flat, and pass <code>lastId</code> as the next <code>startAfterId</code>.</li>\n      </ol>",
        mendixComparison: {
          inMendix: "Traditional batch microflows use <code>Retrieve Range(amount=1000, offset=offset)</code>—switching to XPath <code>[id &gt; $lastId]</code> sorted by <code>id ASC</code> with per-chunk <code>Core.commit()</code> / <code>startTransaction()</code> achieves O(1) index seek per batch.",
          inFullStack: "In PostgreSQL + React/Node, infinite scroll and background ETL workers use <strong>Keyset Seek Pagination</strong> (<code>WHERE id &gt; $cursor ORDER BY id LIMIT 1000</code>) instead of <code>OFFSET</code>.",
          mentalBridge: "<code>partitionCommitBatches(records, batchSize, startAfterId)</code> models the exact cursor-advancement loop used in both Mendix keyset batch microflows and PostgreSQL ETL workers."
        },
        realtimeExample: {
          title: "NexusTrade Nightly Archiver with Bounded Keyset Commit Windows",
          scenario: "Every night NexusTrade archives 500,000 settled TradeOrders. Using keyset cursor pagination + 1,000-row commit windows keeps JVM heap steady under 128MB and completes in constant linear time.",
          code: "// Mendix / BFF Batch Worker: Keyset Commit Loop\nlet cursor = 0;\nwhile (true) {\n  const plan = partitionCommitBatches(pendingBatchFromQuery, 1000, cursor);\n  if (plan.batches.length === 0) break;\n  for (const chunk of plan.batches) {\n    await commitChunkInFreshTransaction(chunk.ids);\n    cursor = chunk.nextCursor; // Advance seek cursor deterministically\n  }\n}",
          walkthrough: "Instead of asking PostgreSQL to skip <code>N * 1000</code> rows on every iteration, each batch advances <code>cursor = chunk.nextCursor</code> so PostgreSQL jumps straight to the next B-tree index leaf in O(log N) time."
        },
        interviewQuestions: [
          {
            targetFirms: "Siemens Digital / ING / Deloitte Cloud Engineering",
            question: "Why does a Mendix batch microflow using OFFSET pagination get exponentially slower at row 400,000, and how do you architect a constant-time, memory-safe batch processor?",
            whatInterviewerExpects: "Explaining PostgreSQL OFFSET scan cost O(offset + limit), concurrent mutation row-skipping, JVM heap exhaustion from holding all objects in one list, and fixing both via keyset cursor ([id > $lastId] sorted ASC) + bounded commit windows (or Task Queue chaining).",
            trapToAvoid: "Suggesting increasing JVM -Xmx heap size or just lowering offset batch size without switching away from OFFSET.",
            modelAnswer: "<p>PostgreSQL must still scan and discard all <code>offset</code> index entries on every iteration, making total batch complexity <code>O(N²)</code>; worse, if rows are inserted or deleted between batches, rows shift across page boundaries. The resilient solution is keyset cursor chunking: retrieve rows with <code>[SequenceId &gt; $lastSeenId]</code> ordered ascending with <code>limit = batchSize</code>, process and commit that window, advance <code>$lastSeenId</code> to the batch's tail ID (or chain via Task Queue tasks with <code>startTransaction</code> boundaries), keeping memory <code>O(batchSize)</code> and DB seek time <code>O(log N)</code> per window.</p>"
          },
          {
            targetFirms: "UBS / JPMorgan / Mendix Performance Guild",
            question: "In a Mendix Java Action executing keyset batching over 1 million objects, why must you also call Core.commit() per chunk or clear the context rather than holding all fetched IMendixObjects in one IContext until the end?",
            whatInterviewerExpects: "Keeping 1M IMendixObjects referenced in one list/IContext pins gigabytes in JVM heap until GC fails and holds a giant uncommitted PostgreSQL transaction lock.",
            trapToAvoid: "Thinking keyset pagination alone fixes JVM memory usage if you still accumulate all batches in one ArrayList.",
            modelAnswer: "<p>Keyset pagination fixes PostgreSQL scan speed, but if a Java Action keeps every batch's <code>IMendixObject</code> instances in a growing list or uncommitted <code>IContext</code>, JVM heap still blows up and PostgreSQL holds massive row locks. You must process one chunk, commit (releasing transaction state), and let the chunk list go out of scope for young-gen GC before fetching the next cursor window.</p>"
          },
          {
            targetFirms: "Deloitte / Capgemini",
            question: "How do you perform keyset pagination cleanly if the sort column (like TradeTimestamp) is NOT unique?",
            whatInterviewerExpects: "Composite keyset tie-breaker cursor: (timestamp, id) > ($lastTs, $lastId) with a matching composite index.",
            trapToAvoid: "Using [CreatedDate > $lastDate] alone—rows sharing the exact same millisecond timestamp get silently skipped!",
            modelAnswer: "<p>If multiple trades share the exact same millisecond <code>CreatedDate</code>, filtering strictly by <code>&gt; $lastDate</code> drops ties and filtering by <code>&gt;=</code> duplicates rows. Always append the unique primary key as a tie-breaker: <code>(CreatedDate &gt; $lastDate) or (CreatedDate = $lastDate and id &gt; $lastId)</code> backed by a composite index on <code>(CreatedDate, id)</code>.</p>"
          }
        ],
        problemStatement: `<p>Implement <code>partitionCommitBatches(records, batchSize, startAfterId = 0)</code> to slice unsorted records using deterministic keyset cursor pagination.</p>
<h4>Parameters</h4>
<ul>
  <li><code>records</code>: Array of <code>{ id: number, amount: number, bytes: number }</code>.</li>
  <li><code>batchSize</code>: Max rows per commit window (minimum 1).</li>
  <li><code>startAfterId</code>: Exclusive lower-bound cursor ID (default <code>0</code>).</li>
</ul>
<h4>Rules</h4>
<ul>
  <li>Filter to records where <code>r.id &gt; startAfterId</code> and sort ascending by <code>id</code>.</li>
  <li>Chunk into windows of <code>batchSize</code>.</li>
  <li>Each batch summary contains: <code>{ batchIndex, ids, count, totalAmount, batchBytes, nextCursorId }</code>.</li>
  <li>Return <code>{ batches, totalProcessed, nextCursorId, peakBatchBytes }</code> (if 0 records processed, <code>nextCursorId</code> equals <code>startAfterId</code>).</li>
</ul>
<h4>Example</h4>
<pre><code>partitionCommitBatches(
  [{ id: 30, amount: 100, bytes: 400 }, { id: 10, amount: 50, bytes: 200 }, { id: 20, amount: 75, bytes: 300 }],
  2,
  10
);
// Processes id 20 and 30 in 1 batch -> nextCursorId: 30, totalProcessed: 2</code></pre>`,
        functionName: 'partitionCommitBatches',
        starterCode: `/**
 * Partitions records into keyset-paginated commit batches ordered ascending by ID.
 * @param {Array<{ id: number, amount: number, bytes: number }>} records
 * @param {number} batchSize
 * @param {number} [startAfterId=0]
 * @returns {{ batches: Array, totalProcessed: number, nextCursorId: number, peakBatchBytes: number }}
 */
function partitionCommitBatches(records, batchSize, startAfterId = 0) {
  // Implement keyset cursor batching
}`,
        referenceSolution: `function partitionCommitBatches(records, batchSize, startAfterId = 0) {
  const safeBatchSize = Math.max(1, batchSize || 1);
  const eligible = (records || [])
    .filter(r => r.id > startAfterId)
    .slice()
    .sort((a, b) => a.id - b.id);

  const batches = [];
  let peakBatchBytes = 0;

  for (let i = 0; i < eligible.length; i += safeBatchSize) {
    const slice = eligible.slice(i, i + safeBatchSize);
    const ids = slice.map(r => r.id);
    const totalAmount = slice.reduce((acc, r) => acc + r.amount, 0);
    const batchBytes = slice.reduce((acc, r) => acc + r.bytes, 0);
    if (batchBytes > peakBatchBytes) peakBatchBytes = batchBytes;

    batches.push({
      batchIndex: batches.length,
      ids,
      count: slice.length,
      totalAmount,
      batchBytes,
      nextCursorId: slice[slice.length - 1].id
    });
  }

  const totalProcessed = eligible.length;
  const nextCursorId = totalProcessed > 0 ? eligible[totalProcessed - 1].id : startAfterId;

  return {
    batches,
    totalProcessed,
    nextCursorId,
    peakBatchBytes
  };
}`,
        hints: [
          'Filter with <code>r.id &gt; startAfterId</code> and copy before sorting ascending (<code>.slice().sort((a, b) =&gt; a.id - b.id)</code>) so the input array is never mutated.',
          'Remember to fall back <code>nextCursorId</code> to <code>startAfterId</code> when no eligible records remain after the cursor.'
        ],
        tests: [
          {
            description: 'Sorts unsorted records, resumes cleanly after cursor, and tracks peak bytes',
            input: [
              [
                { id: 50, amount: 400, bytes: 1200 },
                { id: 10, amount: 100, bytes: 300 },
                { id: 30, amount: 250, bytes: 700 },
                { id: 20, amount: 150, bytes: 500 },
                { id: 40, amount: 300, bytes: 900 }
              ],
              2,
              10
            ],
            expected: {
              batches: [
                { batchIndex: 0, ids: [20, 30], count: 2, totalAmount: 400, batchBytes: 1200, nextCursorId: 30 },
                { batchIndex: 1, ids: [40, 50], count: 2, totalAmount: 700, batchBytes: 2100, nextCursorId: 50 }
              ],
              totalProcessed: 4,
              nextCursorId: 50,
              peakBatchBytes: 2100
            }
          },
          {
            description: 'Returns empty batches and preserves startAfterId when caught up',
            input: [
              [{ id: 5, amount: 20, bytes: 100 }],
              10,
              5
            ],
            expected: {
              batches: [],
              totalProcessed: 0,
              nextCursorId: 5,
              peakBatchBytes: 0
            }
          },
          {
            description: 'Handles single-item batches accurately',
            input: [
              [{ id: 2, amount: 50, bytes: 256 }, { id: 1, amount: 25, bytes: 128 }],
              1,
              0
            ],
            expected: {
              batches: [
                { batchIndex: 0, ids: [1], count: 1, totalAmount: 25, batchBytes: 128, nextCursorId: 1 },
                { batchIndex: 1, ids: [2], count: 1, totalAmount: 50, batchBytes: 256, nextCursorId: 2 }
              ],
              totalProcessed: 2,
              nextCursorId: 2,
              peakBatchBytes: 256
            }
          }
        ]
      },
      {
        id: 'mx-13',
        title: 'OQL Aggregation & Join Query Planner',
        tier: 'Tier 2: Microflow Decomposition, XPath & OQL',
        difficulty: 'Intermediate',
        xp: 180,
        conceptExplanation: `<h4>Why Mendix OQL Outperforms XPath by 10–100x for Analytics</h4>
<p>Standard Mendix XPath retrieves full <code>IMendixObject</code> graphs into JVM memory before microflow <em>Aggregate List</em> activities can compute sums or counts—allocating megabytes of entity wrappers and enforcing heavy ORM hydration.</p>
<ul>
  <li><strong>OQL (Object Query Language):</strong> Compiles directly to native SQL <code>SELECT ... GROUP BY ... HAVING ... ORDER BY</code> executed inside PostgreSQL, returning lightweight scalar <code>IDataTable</code> rows without instantiating entity objects or loading unnecessary associations.</li>
  <li><strong>Architectural Rule:</strong> Never retrieve 50,000 objects via XPath just to compute a dashboard KPI or grouped breakdown; push <code>WHERE</code>, <code>GROUP BY</code>, and <code>HAVING</code> down to OQL.</li>
</ul>`,
        mendixRosetta: {
          title: 'Mendix OQL DataTable vs. Prisma groupBy() & Raw SQL Analytics',
          explanation: 'Choosing Mendix Core.retrieveOQLDataTable() over XPath Retrieve + Aggregate List is identical to choosing SQL GROUP BY / Prisma groupBy() in PostgreSQL instead of fetching 50,000 ORM models into Node.js memory and calling Array.reduce().'
        },
        interviewQuestion: {
          targetFirms: 'JPMorgan / Emirates NBD / Mendix Lead Engineer',
          question: 'When building an institutional trade-desk analytics dashboard over 2 million rows in Mendix, why is XPath + Aggregate List an anti-pattern, and what are the security caveats of OQL?',
          whatInterviewerExpects: 'Explaining XPath hydration overhead vs OQL database-side GROUP BY scalar projection, AND noting that OQL bypasses entity access rules automatically unless explicitly configured or executed with system/parameterized constraints!',
          trapToAvoid: 'Saying OQL automatically enforces entity-level XPath security rules identically to standard microflow XPath retrieves in all contexts.',
          modelAnswer: '<p>XPath + Aggregate List transfers and hydrates millions of full <code>IMendixObject</code> rows into JVM heap before aggregating in Java—crashing or stalling the runtime. OQL pushes <code>WHERE</code>, <code>JOIN</code>, <code>GROUP BY</code>, and <code>HAVING</code> directly into PostgreSQL and returns only compact scalar columns via <code>IDataTable</code>. However, because OQL can bypass standard Entity Access rules depending on API configuration, architects must always enforce tenant/role filters explicitly via parameterized OQL bindings (<code>OQL.executeOqlQuery</code> / prepared parameters) rather than raw string concatenation.</p>'
        },
        beginnerGuide: "<h4>XPath Retrieve + Loop vs. OQL Aggregation</h4>\n      <p>Suppose your manager asks for \"Total trade volume per desk for 2026.\" A beginner retrieves all 2,000,000 Trade rows into Mendix memory and runs an <em>Aggregate List</em> or <em>Loop</em> in a microflow. That ships 2 million rows over the network just to calculate 10 totals! <strong>OQL (Object Query Language)</strong> pushes <code>GROUP BY</code>, <code>SUM</code>, <code>AVG</code>, and <code>HAVING</code> directly into PostgreSQL so only 10 summary rows ever cross the wire.</p>\n      <h4>What Breaks in Monolithic Mendix Apps?</h4>\n      <ul>\n        <li><strong>Network &amp; Heap Saturation:</strong> Hydrating millions of full <code>IMendixObject</code> entities in JVM just to count or sum them triggers OOM crashes and multi-second latency.</li>\n        <li><strong>Bypassed Entity Access in OQL:</strong> Unlike XPath, <code>Core.retrieveOQLDataTable()</code> does <em>not</em> automatically inject Entity Access row constraints unless you enforce them explicitly!</li>\n      </ul>\n      <h4>Step-by-Step Mental Model</h4>\n      <ol>\n        <li><strong>WHERE First:</strong> Filter raw rows before grouping (e.g., <code>Status = 'SETTLED'</code>).</li>\n        <li><strong>GROUP BY &amp; AGGREGATE:</strong> Bucket rows by grouping keys and compute <code>COUNT</code>, <code>SUM</code>, <code>AVG</code>, <code>MIN</code>, <code>MAX</code>.</li>\n        <li><strong>HAVING &amp; ORDER BY:</strong> Filter grouped buckets by aggregate thresholds (<code>HAVING SUM(Notional) &gt; 1000000</code>), then sort the final summary rows.</li>\n      </ol>",
        mendixComparison: {
          inMendix: "Mendix developers use the Community Commons / OQL module or Java <code>Core.retrieveOQLDataTable()</code> to run SQL-like joins and aggregations over Domain Model entities without creating temporary persistent summary tables.",
          inFullStack: "In Node.js/PostgreSQL, this maps 1-to-1 to SQL <code>SELECT ... WHERE ... GROUP BY ... HAVING ... ORDER BY</code> or Prisma <code>groupBy()</code> powering React analytics charts.",
          mentalBridge: "OQL is Mendix's SQL-over-Domain-Model bridge: same <code>WHERE -> GROUP BY -> HAVING -> ORDER BY</code> execution pipeline as PostgreSQL analytics."
        },
        realtimeExample: {
          title: "NexusTrade Desk Exposure Rollup Replacing In-Memory List Aggregation",
          scenario: "The NexusTrade executive dashboard displays total notional and alert counts grouped by TradingDesk for desks exceeding $500k exposure. Pushing the aggregation into OQL/SQL cuts response time from 9.2 seconds to 35 milliseconds.",
          code: "// Analytics Query Engine: Desk Exposure Aggregation\nconst report = executeOqlAggregate(trades, {\n  where: { field: 'status', op: '=', value: 'SETTLED' },\n  groupBy: ['desk'],\n  aggregates: [\n    { fn: 'SUM', field: 'notional', as: 'totalNotional' },\n    { fn: 'COUNT', field: 'id', as: 'tradeCount' }\n  ],\n  having: { field: 'totalNotional', op: '>', value: 500000 },\n  orderBy: { field: 'totalNotional', dir: 'DESC' }\n});",
          walkthrough: "<code>executeOqlAggregate()</code> runs the exact database pipeline order: first filtering <code>SETTLED</code> trades via <code>where</code>, grouping by <code>desk</code>, computing <code>SUM</code> and <code>COUNT</code>, filtering out small desks via <code>having</code>, and finally sorting descending by <code>totalNotional</code>."
        },
        interviewQuestions: [
          {
            targetFirms: "JPMorgan / Emirates NBD / Mendix Lead Engineer",
            question: "When building an institutional trade-desk analytics dashboard over 2 million rows in Mendix, why is XPath + Aggregate List an anti-pattern, and what are the security caveats of OQL?",
            whatInterviewerExpects: "Explaining XPath hydration overhead vs OQL database-side GROUP BY scalar projection, AND noting that OQL bypasses entity access rules automatically unless explicitly configured or executed with system/parameterized constraints!",
            trapToAvoid: "Saying OQL automatically enforces entity-level XPath security rules identically to standard microflow XPath retrieves in all contexts.",
            modelAnswer: "<p>XPath + Aggregate List transfers and hydrates millions of full <code>IMendixObject</code> rows into JVM heap before aggregating in Java—crashing or stalling the runtime. OQL pushes <code>WHERE</code>, <code>JOIN</code>, <code>GROUP BY</code>, and <code>HAVING</code> directly into PostgreSQL and returns only compact scalar columns via <code>IDataTable</code>. However, because OQL can bypass standard Entity Access rules depending on API configuration, architects must always enforce tenant/role filters explicitly via parameterized OQL bindings (<code>OQL.executeOqlQuery</code> / prepared parameters) rather than raw string concatenation.</p>"
          },
          {
            targetFirms: "Goldman Sachs / ABN AMRO",
            question: "What is the critical security difference between Core.retrieveXPathQuery() and Core.retrieveOQLDataTable() in Mendix?",
            whatInterviewerExpects: "XPath queries obey Entity Access rules when run in user context, whereas OQL queries execute against domain schema without automatic entity-level XPath RLS injection unless explicitly added in the OQL WHERE clause.",
            trapToAvoid: "Assuming OQL automatically applies Studio Pro Entity Access XPath constraints for the logged-in user.",
            modelAnswer: "<p><code>Core.retrieveXPathQuery()</code> automatically compiles the user's Entity Access XPath constraints when run with entity access enabled. By contrast, OQL queries bypass Studio Pro Entity Access row rules—if a decoupled BFF or dashboard invokes an OQL query for a tenant-scoped user, the developer must explicitly bind the user's <code>TenantId</code> / role predicates into the OQL <code>WHERE</code> clause using parameterized <code>IOQLTextGetRequest</code> parameters.</p>"
          },
          {
            targetFirms: "Siemens / Deloitte",
            question: "Why does WHERE run before GROUP BY while HAVING runs after GROUP BY?",
            whatInterviewerExpects: "WHERE prunes individual rows before expensive hash/sort aggregation (and can use B-tree indexes), whereas HAVING filters computed aggregate buckets (like SUM or COUNT) that do not exist until grouping finishes.",
            trapToAvoid: "Putting row-level filters inside HAVING when they could have pruned 90% of rows in WHERE first.",
            modelAnswer: "<p><code>WHERE</code> filters raw input rows before grouping—letting PostgreSQL use indexes and shrink the number of rows entering the hash aggregate. <code>HAVING</code> evaluates predicates on aggregate expressions like <code>SUM(notional) &gt; 500000</code>, which only exist after each group is accumulated.</p>"
          }
        ],
        problemStatement: `<p>Implement <code>executeOqlAggregate(rows, spec)</code> to execute a database-side <code>WHERE -&gt; GROUP BY -&gt; AGGREGATE -&gt; HAVING -&gt; ORDER BY</code> query pipeline.</p>
<h4>Parameters</h4>
<ul>
  <li><code>rows</code>: Array of flat record objects.</li>
  <li><code>spec</code>:
    <ul>
      <li><code>where</code> (optional): <code>{ field: string, op: '='|'!='|'&gt;'|'&lt;'|'&gt;='|'&lt;=', value: any }</code></li>
      <li><code>groupBy</code>: Array of field names (may be <code>[]</code> for global aggregation).</li>
      <li><code>metrics</code>: Array of <code>{ alias: string, fn: 'SUM'|'COUNT'|'AVG'|'MIN'|'MAX', field?: string }</code> (round <code>AVG</code> to 2 decimal places: <code>Math.round(val * 100) / 100</code>).</li>
      <li><code>having</code> (optional): <code>{ field: string, op: '='|'!='|'&gt;'|'&lt;'|'&gt;='|'&lt;=', value: any }</code> applied to projected output fields.</li>
      <li><code>orderBy</code> (optional): <code>{ field: string, dir: 'ASC'|'DESC' }</code>.</li>
    </ul>
  </li>
</ul>
<h4>Example</h4>
<pre><code>executeOqlAggregate(
  [
    { desk: 'FX', notional: 100 },
    { desk: 'FX', notional: 300 },
    { desk: 'EQ', notional: 50 }
  ],
  {
    groupBy: ['desk'],
    metrics: [{ alias: 'total', fn: 'SUM', field: 'notional' }, { alias: 'cnt', fn: 'COUNT' }],
    having: { field: 'total', op: '>=', value: 100 },
    orderBy: { field: 'total', dir: 'DESC' }
  }
);
// [{ desk: 'FX', total: 400, cnt: 2 }]</code></pre>`,
        functionName: 'executeOqlAggregate',
        starterCode: `/**
 * Executes an OQL-style WHERE -> GROUP BY -> AGGREGATE -> HAVING -> ORDER BY query plan.
 * @param {Array<Object>} rows
 * @param {Object} spec
 * @returns {Array<Object>}
 */
function executeOqlAggregate(rows, spec) {
  // Implement OQL relational aggregation planner
}`,
        referenceSolution: `function executeOqlAggregate(rows, spec) {
  const matchPredicate = (row, cond) => {
    if (!cond) return true;
    const left = row[cond.field];
    const right = cond.value;
    switch (cond.op) {
      case '=': return left === right;
      case '!=': return left !== right;
      case '>': return left > right;
      case '<': return left < right;
      case '>=': return left >= right;
      case '<=': return left <= right;
      default: return false;
    }
  };

  const filtered = (rows || []).filter(r => matchPredicate(r, spec.where));
  const groupCols = spec.groupBy || [];
  const groups = new Map();

  for (const r of filtered) {
    const key = groupCols.length === 0
      ? '__GLOBAL__'
      : JSON.stringify(groupCols.map(col => r[col]));
    if (!groups.has(key)) {
      groups.set(key, []);
    }
    groups.get(key).push(r);
  }

  let results = [];
  for (const groupRows of groups.values()) {
    const projected = {};
    for (const col of groupCols) {
      projected[col] = groupRows[0][col];
    }
    for (const m of spec.metrics || []) {
      if (m.fn === 'COUNT') {
        projected[m.alias] = groupRows.length;
      } else {
        const vals = groupRows.map(gr => Number(gr[m.field]));
        if (m.fn === 'SUM') {
          projected[m.alias] = vals.reduce((a, b) => a + b, 0);
        } else if (m.fn === 'AVG') {
          const avg = vals.reduce((a, b) => a + b, 0) / vals.length;
          projected[m.alias] = Math.round(avg * 100) / 100;
        } else if (m.fn === 'MIN') {
          projected[m.alias] = Math.min(...vals);
        } else if (m.fn === 'MAX') {
          projected[m.alias] = Math.max(...vals);
        }
      }
    }
    results.push(projected);
  }

  if (spec.having) {
    results = results.filter(r => matchPredicate(r, spec.having));
  }

  if (spec.orderBy) {
    const { field, dir } = spec.orderBy;
    const mult = dir === 'DESC' ? -1 : 1;
    results.sort((a, b) => {
      if (a[field] < b[field]) return -1 * mult;
      if (a[field] > b[field]) return 1 * mult;
      return 0;
    });
  }

  return results;
}`,
        hints: [
          'Execute the SQL logical evaluation order strictly: <code>WHERE</code> filters input rows first, then <code>GROUP BY</code> buckets them (use a serialized tuple key in a <code>Map</code>), then metrics evaluate per bucket, then <code>HAVING</code> filters aggregated rows, and finally <code>ORDER BY</code> sorts.',
          'Remember to handle <code>groupBy: []</code> as a single global bucket when at least one row survives <code>WHERE</code> (or return <code>[]</code> when 0 rows survive).'
        ],
        tests: [
          {
            description: 'Computes grouped SUM, AVG, COUNT with WHERE, HAVING, and DESC sorting',
            input: [
              [
                { desk: 'FX', status: 'SETTLED', notional: 100 },
                { desk: 'FX', status: 'SETTLED', notional: 250 },
                { desk: 'FX', status: 'FAILED', notional: 999 },
                { desk: 'RATES', status: 'SETTLED', notional: 80 },
                { desk: 'EQ', status: 'SETTLED', notional: 300 }
              ],
              {
                where: { field: 'status', op: '=', value: 'SETTLED' },
                groupBy: ['desk'],
                metrics: [
                  { alias: 'sumNotional', fn: 'SUM', field: 'notional' },
                  { alias: 'avgNotional', fn: 'AVG', field: 'notional' },
                  { alias: 'tradeCount', fn: 'COUNT' }
                ],
                having: { field: 'sumNotional', op: '>=', value: 200 },
                orderBy: { field: 'sumNotional', dir: 'DESC' }
              }
            ],
            expected: [
              { desk: 'FX', sumNotional: 350, avgNotional: 175, tradeCount: 2 },
              { desk: 'EQ', sumNotional: 300, avgNotional: 300, tradeCount: 1 }
            ]
          },
          {
            description: 'Supports MIN/MAX metrics and multi-column groupBy',
            input: [
              [
                { region: 'EU', desk: 'FX', fee: 12 },
                { region: 'EU', desk: 'FX', fee: 25 },
                { region: 'US', desk: 'FX', fee: 40 }
              ],
              {
                groupBy: ['region', 'desk'],
                metrics: [
                  { alias: 'minFee', fn: 'MIN', field: 'fee' },
                  { alias: 'maxFee', fn: 'MAX', field: 'fee' }
                ],
                orderBy: { field: 'region', dir: 'ASC' }
              }
            ],
            expected: [
              { region: 'EU', desk: 'FX', minFee: 12, maxFee: 25 },
              { region: 'US', desk: 'FX', minFee: 40, maxFee: 40 }
            ]
          },
          {
            description: 'Supports global aggregation when groupBy is empty',
            input: [
              [{ notional: 10 }, { notional: 20 }, { notional: 25 }],
              {
                groupBy: [],
                metrics: [
                  { alias: 'avg', fn: 'AVG', field: 'notional' },
                  { alias: 'cnt', fn: 'COUNT' }
                ]
              }
            ],
            expected: [
              { avg: 18.33, cnt: 3 }
            ]
          }
        ]
      },
      {
        id: 'mx-14',
        title: 'Microflow Decomposition & Dependency DAG Validator',
        tier: 'Tier 2: Microflow Decomposition, XPath & OQL',
        difficulty: 'Intermediate',
        xp: 180,
        conceptExplanation: `<h4>Clean Architecture Layering for Enterprise Mendix Microflows</h4>
<p>Unstructured Mendix codebases devolve into 80-activity spaghetti microflows and bidirectional cross-module cycles that prevent unit testing and cause cascading regressions. Senior Mendix architects decompose logic into four strict Directed Acyclic Graph (DAG) layers:</p>
<ul>
  <li><strong><code>ORC</code> (Orchestrator):</strong> Top-level workflows coordinating transaction boundaries; may call <code>ORC</code>, <code>VAL</code>, <code>INT</code>, and <code>SUB</code>.</li>
  <li><strong><code>INT</code> (Integration):</strong> External REST/OData/Queue adapters; may call <code>INT</code> and <code>SUB</code>, never back up to <code>ORC</code> or <code>VAL</code>.</li>
  <li><strong><code>VAL</code> (Validation):</strong> Pure side-effect-free rule checks; may call <code>VAL</code> and <code>SUB</code>, never <code>INT</code> or <code>ORC</code>.</li>
  <li><strong><code>SUB</code> (Sub-Domain Helper):</strong> Atomic reusable helpers; may call <code>SUB</code> only.</li>
</ul>`,
        mendixRosetta: {
          title: 'Mendix ORC/VAL/INT/SUB Layering vs. Clean Architecture Use Cases & Pure Functions',
          explanation: 'Enforcing ORC -> VAL/INT -> SUB DAG rules in Mendix mirrors Clean Architecture / Hexagonal dependency rules in TypeScript backends: Controllers/Orchestrators coordinate pure Domain Validators and external Ports without letting low-level domain utilities import upper orchestration handlers or create circular module imports.'
        },
        interviewQuestion: {
          targetFirms: 'Mendix Principal Architect / ABN AMRO / Deloitte',
          question: 'How do you refactor a 75-activity monolithic Mendix microflow that performs validation, REST calls, and multiple commits into a testable, modular architecture?',
          whatInterviewerExpects: 'Separating pure Validation microflows (VAL_ returning boolean/validation feedback without commits), Integration adapters (INT_ isolating external calls and DTO mapping), Atomic Sub-microflows (SUB_), and a thin Orchestrator (ORC_) managing error boundaries and commits—eliminating cyclic dependencies.',
          trapToAvoid: 'Splitting arbitrarily into random sub-microflows that still mutate shared global objects or contain circular calls.',
          modelAnswer: '<p>We decompose by side-effect and responsibility into a strict DAG: extract pure business rule assertions into <code>VAL_</code> sub-microflows (zero DB commits, easily unit-tested via Mendix Unit Testing module), isolate external REST/SOAP/OData calls into <code>INT_</code> adapters with explicit DTO mappings, keep pure entity helper math in <code>SUB_</code> routines, and leave transaction orchestration + error/compensation handling in a slim <code>ORC_</code> flow. Enforcing downward-only dependency edges eliminates circular module coupling.</p>'
        },
        beginnerGuide: "<h4>Why Decompose Monolithic Microflows into a Strict DAG?</h4>\n      <p>Have you ever opened a legacy Mendix microflow with 80 activities stretching across 4 screens—mixing input validation, REST calls, database commits, and helper math in one tangled spiderweb? One small edit breaks 3 unrelated features, and you cannot unit-test any piece without calling live external APIs!</p>\n      <h4>What Breaks in Monolithic Mendix Apps?</h4>\n      <ul>\n        <li><strong>Circular Dependency Deadlocks:</strong> Module A calls Module B, which calls back into Module A—making clean extraction into decoupled services nearly impossible.</li>\n        <li><strong>Untestable Side Effects:</strong> Because validation rules are glued inside a flow that also fires REST POSTs and DB commits, you cannot run fast unit tests on pure business logic.</li>\n      </ul>\n      <h4>Step-by-Step Mental Model (ORC / INT / VAL / SUB)</h4>\n      <ol>\n        <li><strong><code>ORC_</code> (Orchestrator):</strong> Top-level coordinator managing transactions and error boundaries; may call <code>ORC</code>, <code>VAL</code>, <code>INT</code>, and <code>SUB</code>.</li>\n        <li><strong><code>INT_</code> (Integration):</strong> External REST/OData adapters; may only call <code>INT</code> or <code>SUB</code> (never upward to <code>ORC</code>!).</li>\n        <li><strong><code>VAL_</code> (Validation) &amp; <code>SUB_</code> (Sub-microflow):</strong> Pure, commit-free rule checks and helpers at the bottom of the DAG—easy to unit-test in milliseconds.</li>\n      </ol>",
        mendixComparison: {
          inMendix: "Studio Pro best-practice naming prefixes (<code>ORC_</code>, <code>INT_</code>, <code>VAL_</code>, <code>SUB_</code>) enforce downward-only layering and extract pure validation/math out of side-effecting orchestrators.",
          inFullStack: "This is identical to <strong>Clean / Hexagonal Architecture</strong> in TypeScript: Application Use Cases (<code>ORC</code>) coordinate Infrastructure Adapters (<code>INT</code>) and pure Domain Functions (<code>VAL</code>/<code>SUB</code>) with zero circular imports.",
          mentalBridge: "Enforcing an acyclic downward-only microflow call graph prepares your Mendix domain logic to be lifted cleanly into modular microservices or unit-tested headless engines."
        },
        realtimeExample: {
          title: "CI/CD Architecture Gate Checking Mendix Microflow Layer Violations",
          scenario: "Before merging a NexusTrade Mendix branch, an automated Model SDK / AST governance script checks all microflow call edges to guarantee no VAL_ validation flow calls an INT_ REST adapter and no cyclic calls exist.",
          code: "// CI Architecture Gate: Validate Microflow Call Graph\nconst check = validateMicroflowDag(\n  [\n    { name: 'ORC_SubmitOrder', layer: 'ORC' },\n    { name: 'VAL_CheckMargin', layer: 'VAL' },\n    { name: 'INT_CallClearing', layer: 'INT' },\n    { name: 'SUB_RoundCurrency', layer: 'SUB' }\n  ],\n  [\n    ['ORC_SubmitOrder', 'VAL_CheckMargin'],\n    ['ORC_SubmitOrder', 'INT_CallClearing'],\n    ['VAL_CheckMargin', 'SUB_RoundCurrency']\n  ]\n);\n// check.valid === true, check.hasCycle === false, check.layerViolations.length === 0",
          walkthrough: "<code>validateMicroflowDag()</code> runs topological cycle detection (Kahn's algorithm) plus strict layer-matrix verification. If someone accidentally wires <code>VAL_CheckMargin -&gt; INT_CallClearing</code>, the CI gate blocks the merge immediately with a clear violation report."
        },
        interviewQuestions: [
          {
            targetFirms: "Mendix Principal Architect / ABN AMRO / Deloitte",
            question: "How do you refactor a 75-activity monolithic Mendix microflow that performs validation, REST calls, and multiple commits into a testable, modular architecture?",
            whatInterviewerExpects: "Separating pure Validation microflows (VAL_ returning boolean/validation feedback without commits), Integration adapters (INT_ isolating external calls and DTO mapping), Atomic Sub-microflows (SUB_), and a thin Orchestrator (ORC_) managing error boundaries and commits—eliminating cyclic dependencies.",
            trapToAvoid: "Splitting arbitrarily into random sub-microflows that still mutate shared global objects or contain circular calls.",
            modelAnswer: "<p>We decompose by side-effect and responsibility into a strict DAG: extract pure business rule assertions into <code>VAL_</code> sub-microflows (zero DB commits, easily unit-tested via Mendix Unit Testing module), isolate external REST/SOAP/OData calls into <code>INT_</code> adapters with explicit DTO mappings, keep pure entity helper math in <code>SUB_</code> routines, and leave transaction orchestration + error/compensation handling in a slim <code>ORC_</code> flow. Enforcing downward-only dependency edges eliminates circular module coupling.</p>"
          },
          {
            targetFirms: "Mendix Principal Architect / ABN AMRO",
            question: "Why should VAL_ validation microflows never contain Commit activities or external REST calls?",
            whatInterviewerExpects: "Keeping VAL_ pure and side-effect free enables deterministic unit testing, safe re-evaluation in both UI feedback and API pre-flight checks, and clean rollback semantics.",
            trapToAvoid: "Putting partial DB commits inside validation microflows to \"save validation flags\".",
            modelAnswer: "<p>A <code>VAL_</code> microflow should behave like a pure function returning a boolean and validation feedback messages. If it commits data or fires REST calls, calling it twice or running it as a dry-run preflight check in a decoupled API mutates state unexpectedly and breaks unit test isolation.</p>"
          },
          {
            targetFirms: "Deloitte / Capgemini",
            question: "How does strict ORC -> INT/VAL -> SUB layering simplify migrating part of a Mendix monolith into an external Node.js or Java microservice?",
            whatInterviewerExpects: "Because INT_ already isolates external contracts and VAL_/SUB_ are pure with no upward ORC dependencies, you can replace an INT_ adapter with an event/OData bridge or port pure VAL_ rules without untangling UI/session logic.",
            trapToAvoid: "Saying you have to rewrite the entire Mendix app from scratch to decouple one domain capability.",
            modelAnswer: "<p>When dependencies form an acyclic downward DAG, <code>INT_</code> adapters define clear seam boundaries. You can strangle out a capability behind an <code>INT_</code> port (pointing Mendix to a new microservice) or lift pure <code>VAL_</code>/<code>SUB_</code> business logic into shared TypeScript/Java libraries without breaking top-level orchestrators.</p>"
          }
        ],
        problemStatement: `<p>Implement <code>validateMicroflowDag(nodes, edges)</code> to verify acyclic microflow execution order and enforce architectural layer boundaries.</p>
<h4>Parameters</h4>
<ul>
  <li><code>nodes</code>: Array of <code>{ name: string, layer: 'ORC'|'VAL'|'INT'|'SUB' }</code>.</li>
  <li><code>edges</code>: Array of <code>[fromName, toName]</code> representing <code>fromName</code> invoking <code>toName</code>.</li>
</ul>
<h4>Layer Calling Rules</h4>
<ul>
  <li><code>ORC</code> may call: <code>ORC, VAL, INT, SUB</code></li>
  <li><code>INT</code> may call: <code>INT, SUB</code></li>
  <li><code>VAL</code> may call: <code>VAL, SUB</code></li>
  <li><code>SUB</code> may call: <code>SUB</code></li>
</ul>
<h4>Return Value</h4>
<p>Return <code>{ isValid, topologicalOrder, cyclicNodes, layerViolations }</code>:</p>
<ul>
  <li>Run Kahn's topological sort breaking ties alphabetically so <code>topologicalOrder</code> is deterministic (empty array <code>[]</code> if any cycle exists!).</li>
  <li><code>cyclicNodes</code>: Sorted array of nodes that cannot be topologically ordered due to cycles.</li>
  <li><code>layerViolations</code>: Array of <code>{ from, to, reason }</code> for edges violating calling rules (sorted by <code>from</code> then <code>to</code>).</li>
  <li><code>isValid</code>: <code>true</code> iff <code>cyclicNodes.length === 0 &amp;&amp; layerViolations.length === 0</code>.</li>
</ul>
<h4>Example</h4>
<pre><code>validateMicroflowDag(
  [{ name: 'ORC_Submit', layer: 'ORC' }, { name: 'VAL_Trade', layer: 'VAL' }],
  [['ORC_Submit', 'VAL_Trade']]
);
// { isValid: true, topologicalOrder: ['ORC_Submit', 'VAL_Trade'], cyclicNodes: [], layerViolations: [] }</code></pre>`,
        functionName: 'validateMicroflowDag',
        starterCode: `/**
 * Validates Mendix microflow call graphs for cycles (Kahn's algorithm) and layer violations.
 * @param {Array<{ name: string, layer: 'ORC'|'VAL'|'INT'|'SUB' }>} nodes
 * @param {Array<[string, string]>} edges
 * @returns {{ isValid: boolean, topologicalOrder: string[], cyclicNodes: string[], layerViolations: Array }}
 */
function validateMicroflowDag(nodes, edges) {
  // Implement DAG topological sort and layer matrix check
}`,
        referenceSolution: `function validateMicroflowDag(nodes, edges) {
  const allowedCalls = {
    ORC: new Set(['ORC', 'VAL', 'INT', 'SUB']),
    INT: new Set(['INT', 'SUB']),
    VAL: new Set(['VAL', 'SUB']),
    SUB: new Set(['SUB'])
  };

  const layerMap = new Map();
  const adj = new Map();
  const inDegree = new Map();

  for (const n of nodes || []) {
    layerMap.set(n.name, n.layer);
    adj.set(n.name, []);
    inDegree.set(n.name, 0);
  }

  const layerViolations = [];
  for (const [from, to] of edges || []) {
    const fromLayer = layerMap.get(from);
    const toLayer = layerMap.get(to);
    if (fromLayer && toLayer) {
      if (!allowedCalls[fromLayer] || !allowedCalls[fromLayer].has(toLayer)) {
        layerViolations.push({
          from,
          to,
          reason: \`\${fromLayer}_CANNOT_CALL_\${toLayer}\`
        });
      }
      adj.get(from).push(to);
      inDegree.set(to, (inDegree.get(to) || 0) + 1);
    }
  }

  layerViolations.sort((a, b) => (a.from !== b.from ? (a.from < b.from ? -1 : 1) : (a.to < b.to ? -1 : 1)));

  const ready = [];
  for (const [name, deg] of inDegree.entries()) {
    if (deg === 0) ready.push(name);
  }
  ready.sort();

  const order = [];
  while (ready.length > 0) {
    const curr = ready.shift();
    order.push(curr);
    for (const next of adj.get(curr) || []) {
      const nextDeg = inDegree.get(next) - 1;
      inDegree.set(next, nextDeg);
      if (nextDeg === 0) {
        ready.push(next);
        ready.sort();
      }
    }
  }

  const cyclicNodes = [];
  for (const [name, deg] of inDegree.entries()) {
    if (deg > 0) cyclicNodes.push(name);
  }
  cyclicNodes.sort();

  const hasCycle = cyclicNodes.length > 0;
  return {
    isValid: !hasCycle && layerViolations.length === 0,
    topologicalOrder: hasCycle ? [] : order,
    cyclicNodes,
    layerViolations
  };
}`,
        hints: [
          'Keep zero-indegree nodes in a sorted list during Kahn\'s algorithm so the emitted <code>topologicalOrder</code> is deterministic across inputs.',
          'Wait to check <code>cyclicNodes</code> until Kahn\'s queue empties: any node still having <code>inDegree &gt; 0</code> participates in or depends on a cycle (note: also include nodes downstream of a cycle as remaining non-zero in-degree nodes).'
        ],
        tests: [
          {
            description: 'Validates clean top-down DAG across ORC -> VAL/INT -> SUB layers',
            input: [
              [
                { name: 'ORC_Trade', layer: 'ORC' },
                { name: 'VAL_Check', layer: 'VAL' },
                { name: 'INT_Kyc', layer: 'INT' },
                { name: 'SUB_Format', layer: 'SUB' }
              ],
              [
                ['ORC_Trade', 'VAL_Check'],
                ['ORC_Trade', 'INT_Kyc'],
                ['VAL_Check', 'SUB_Format'],
                ['INT_Kyc', 'SUB_Format']
              ]
            ],
            expected: {
              isValid: true,
              topologicalOrder: ['ORC_Trade', 'INT_Kyc', 'VAL_Check', 'SUB_Format'],
              cyclicNodes: [],
              layerViolations: []
            }
          },
          {
            description: 'Flags layer violation when VAL calls INT or SUB calls ORC',
            input: [
              [
                { name: 'VAL_Rule', layer: 'VAL' },
                { name: 'INT_BankApi', layer: 'INT' }
              ],
              [['VAL_Rule', 'INT_BankApi']]
            ],
            expected: {
              isValid: false,
              topologicalOrder: ['VAL_Rule', 'INT_BankApi'],
              cyclicNodes: [],
              layerViolations: [{ from: 'VAL_Rule', to: 'INT_BankApi', reason: 'VAL_CANNOT_CALL_INT' }]
            }
          },
          {
            description: 'Detects cyclic microflow recursion and empties topologicalOrder',
            input: [
              [
                { name: 'SUB_A', layer: 'SUB' },
                { name: 'SUB_B', layer: 'SUB' }
              ],
              [['SUB_A', 'SUB_B'], ['SUB_B', 'SUB_A']]
            ],
            expected: {
              isValid: false,
              topologicalOrder: [],
              cyclicNodes: ['SUB_A', 'SUB_B'],
              layerViolations: []
            }
          }
        ]
      },
      {
        id: 'mx-15',
        title: 'XPath Security Constraint & Row-Level RLS Injector',
        tier: 'Tier 2: Microflow Decomposition, XPath & OQL',
        difficulty: 'Hard',
        xp: 200,
        conceptExplanation: `<h4>Row-Level Security (RLS) &amp; Operator Precedence Bypasses</h4>
<p>In Mendix Entity Access rules or custom headless BFF query builders, combining a user's search filter with a mandatory Row-Level Security XPath constraint carelessly causes a catastrophic security flaw: <strong>operator precedence smuggling</strong>.</p>
<ul>
  <li><strong>The <code>OR</code> Precedence Bug:</strong> If callerFilter is <code>Status = 'OPEN' or Status = 'CLOSED'</code> and you naively append <code>and TenantId = 'T1'</code> without outer parentheses, boolean precedence binds <code>and</code> tighter than <code>or</code>: <code>Status = 'OPEN' or (Status = 'CLOSED' and TenantId = 'T1')</code>—leaking ALL <code>OPEN</code> rows across every tenant!</li>
  <li><strong>Mandatory Parenthesization:</strong> Always wrap both caller predicate and resolved RLS predicate in explicit parentheses: <code>//Entity[(callerFilter) and (rlsClause)]</code>.</li>
</ul>`,
        mendixRosetta: {
          title: 'Mendix XPath Entity Access vs. PostgreSQL Row-Level Security Policies',
          explanation: 'Mendix compiles Entity Access XPath constraints ([Tenant = $UserTenant]) onto every query automatically inside parenthesized AND clauses—functioning identically to PostgreSQL CREATE POLICY RLS rules wrapped around application WHERE clauses.'
        },
        interviewQuestion: {
          targetFirms: 'Goldman Sachs / JPMorgan / Standard Chartered',
          question: 'When a Mendix microflow switches to Run without Entity Access or executes an OData/OQL query using System context, how do you re-enforce multi-role Row-Level Security without suffering an OR-precedence bypass?',
          whatInterviewerExpects: 'Resolving all permitted role XPath templates for the user session, joining multiple role clauses via OR inside outer parentheses, and AND-ing that wrapped RLS group against any parenthesized caller filter (never unparenthesized string concatenation).',
          trapToAvoid: 'Joining caller filters and RLS filters with bare "and" without grouping parentheses around both sides.',
          modelAnswer: '<p>First, reject requests if none of the session\'s active roles grant access in the ACL map. Next, resolve runtime tokens like <code>[%CurrentUser%]</code> and <code>[%TenantId%]</code> across every granted role\'s constraint; if one role has unrestricted access (<code>""</code>), no RLS constraint applies, otherwise join distinct role predicates with <code>or</code> inside outer parentheses. Finally, wrap any non-empty caller filter in its own parentheses before joining with <code>and</code>: <code>[(callerFilter) and (rlsClause)]</code> so an <code>or</code> inside a caller filter can never escape the tenant/owner boundary.</p>'
        },
        beginnerGuide: "<h4>Why XPath Row-Level Security (RLS) Fails Without Parentheses</h4>\n      <p>Imagine an analyst runs a search for: <code>Status = 'OPEN' or Status = 'CLOSED'</code>. If your backend lazily glues a tenant security rule onto the end without parentheses: <code>Status = 'OPEN' or Status = 'CLOSED' and TenantId = 'T1'</code>, SQL/XPath evaluates <code>AND</code> before <code>OR</code>! That means <strong>every <code>Status = 'OPEN'</code> trade across ALL tenants leaks out</strong>!</p>\n      <h4>What Breaks in Monolithic &amp; Headless Mendix Apps?</h4>\n      <ul>\n        <li><strong>Operator Precedence Smuggling:</strong> Unparenthesized string concatenation lets a harmless <code>or</code> in a user's filter bypass tenant isolation completely.</li>\n        <li><strong>System-Context OData/OQL Leaks:</strong> Whenever a Java Action or OQL endpoint runs with elevated/system permissions, Mendix no longer injects Entity Access automatically—you must rebuild multi-role RLS safely!</li>\n      </ul>\n      <h4>Step-by-Step Mental Model</h4>\n      <ol>\n        <li><strong>Check Role Grants:</strong> Collect ACL constraint templates for every role in <code>session.roles</code>; if zero roles match, deny access immediately.</li>\n        <li><strong>Resolve Tokens &amp; Union Roles:</strong> Substitute <code>[%CurrentUser%]</code> / <code>[%TenantId%]</code>; if any granted role is unrestricted (<code>\"\"</code>), RLS is open; otherwise combine distinct role predicates with <code>or</code> wrapped in parentheses.</li>\n        <li><strong>Wrap Both Sides with <code>and</code>:</strong> Combine caller filter and RLS clause strictly as <code>[(callerFilter) and (rlsClause)]</code>.</li>\n      </ol>",
        mendixComparison: {
          inMendix: "Mendix automatically compiles Entity Access XPath constraints onto every standard Database Retrieve inside grouped <code>AND (...)</code> clauses when \"Apply entity access\" is enabled.",
          inFullStack: "In PostgreSQL, <strong>Row-Level Security (<code>CREATE POLICY</code>)</strong> enforces tenant/user isolation inside the database engine itself, and BFF query builders always wrap user predicates inside grouped <code>AND</code> AST nodes.",
          mentalBridge: "<code>injectSecurityXPath()</code> reproduces Mendix's Entity Access compiler explicitly so Java Actions, OQL queries, and Headless BFFs never suffer OR-precedence tenant leaks."
        },
        realtimeExample: {
          title: "NexusTrade Multi-Tenant BFF Query Guard Against OR-Smuggling",
          scenario: "A multi-tenant NexusTrade React portal sends a composite filter (\"Symbol = 'AAPL' or Symbol = 'MSFT'\") to a System-context Mendix Java search handler. injectSecurityXPath() wraps both the caller filter and the multi-role RLS rule in defensive parentheses.",
          code: "// Multi-Tenant RLS Injector in Custom Search Handler\nconst secured = injectSecurityXPath(\n  'Compliance.TradeOrder',\n  \"Symbol = 'AAPL' or Symbol = 'MSFT'\",\n  { userId: 'u-42', tenantId: 'TENANT_UBS', roles: ['DeskAnalyst'] },\n  { DeskAnalyst: \"TenantId = '[%TenantId%]'\", ComplianceAdmin: '' }\n);\n// secured.finalXPath =>\n// \"//Compliance.TradeOrder[(Symbol = 'AAPL' or Symbol = 'MSFT') and (TenantId = 'TENANT_UBS')]\"",
          walkthrough: "Notice the outer parentheses around <code>(Symbol = 'AAPL' or Symbol = 'MSFT')</code>. Without them, <code>Symbol = 'AAPL'</code> would match rows belonging to competing banks! Wrapping both sides in parentheses guarantees <code>TenantId = 'TENANT_UBS'</code> applies to every branch."
        },
        interviewQuestions: [
          {
            targetFirms: "Goldman Sachs / JPMorgan / Standard Chartered",
            question: "When a Mendix microflow switches to Run without Entity Access or executes an OData/OQL query using System context, how do you re-enforce multi-role Row-Level Security without suffering an OR-precedence bypass?",
            whatInterviewerExpects: "Resolving all permitted role XPath templates for the user session, joining multiple role clauses via OR inside outer parentheses, and AND-ing that wrapped RLS group against any parenthesized caller filter (never unparenthesized string concatenation).",
            trapToAvoid: "Joining caller filters and RLS filters with bare \"and\" without grouping parentheses around both sides.",
            modelAnswer: "<p>First, reject requests if none of the session's active roles grant access in the ACL map. Next, resolve runtime tokens like <code>[%CurrentUser%]</code> and <code>[%TenantId%]</code> across every granted role's constraint; if one role has unrestricted access (<code>\"\"</code>), no RLS constraint applies, otherwise join distinct role predicates with <code>or</code> inside outer parentheses. Finally, wrap any non-empty caller filter in its own parentheses before joining with <code>and</code>: <code>[(callerFilter) and (rlsClause)]</code> so an <code>or</code> inside a caller filter can never escape the tenant/owner boundary.</p>"
          },
          {
            targetFirms: "Goldman Sachs / JPMorgan / Standard Chartered",
            question: "If a user holds TWO roles—DeskViewer (restricted to TenantId = T1) and GlobalAuditor (unrestricted \"\")—how should multi-role RLS combine their predicates?",
            whatInterviewerExpects: "Role permissions in Mendix are additive (union/OR): if any active role grants unrestricted access, the user has unrestricted access; otherwise distinct role constraints are OR-ed together inside parentheses.",
            trapToAvoid: "AND-ing role constraints together, which accidentally restricts a user who has broader permissions via a second role.",
            modelAnswer: "<p>In Mendix Entity Access, multiple module roles combine additively (logical <code>OR</code>). If one granted role has an empty unrestricted constraint (<code>\"\"</code>), that role already permits all rows, so the combined RLS predicate is unrestricted. Otherwise, deduplicate the resolved role templates and join them with <code>or</code> inside outer parentheses before <code>and</code>-ing with the caller filter.</p>"
          },
          {
            targetFirms: "Siemens / Deloitte AppSec",
            question: "Why is relying solely on React frontend filter parameters like ?tenantId=T1 catastrophic without server-side session RLS injection?",
            whatInterviewerExpects: "Client-supplied tenantId can be tampered with in DevTools/curl (IDOR / Broken Object Level Authorization); tenantId and roles must come exclusively from the verified server session / JWT.",
            trapToAvoid: "Validating tenantId only in React route guards.",
            modelAnswer: "<p>Any query parameter or JSON body field coming from the browser can be forged with <code>curl</code> or browser DevTools. Server-side RLS must derive <code>userId</code>, <code>tenantId</code>, and <code>roles</code> strictly from the verified JWT/session token on the backend—never trusting a client-supplied tenant field.</p>"
          }
        ],
        problemStatement: `<p>Implement <code>injectSecurityXPath(entityName, callerFilter, session, entityAcls)</code> to enforce role-based Row-Level Security without operator-precedence leakage.</p>
<h4>Parameters</h4>
<ul>
  <li><code>entityName</code>: Entity name string.</li>
  <li><code>callerFilter</code>: Caller XPath filter string (may be empty <code>""</code>).</li>
  <li><code>session</code>: <code>{ userId: string, tenantId: string, roles: string[] }</code>.</li>
  <li><code>entityAcls</code>: Map <code>{ [role]: string | null }</code> where <code>null</code>/absent denies access, <code>""</code> grants unrestricted read, and a non-empty string defines a role RLS template containing <code>[%CurrentUser%]</code> and/or <code>[%TenantId%]</code>.</li>
</ul>
<h4>Rules</h4>
<ul>
  <li>Find all session roles present in <code>entityAcls</code> with a non-null string value. If none exist, return <code>{ authorized: false, xpath: null, rlsApplied: false, reason: 'NO_ENTITY_ACCESS' }</code>.</li>
  <li>If any granted role has <code>""</code> (unrestricted), <code>rlsApplied = false</code> and <code>rlsClause = ''</code>.</li>
  <li>Otherwise replace tokens in each role's template, deduplicate in role order, and combine as <code>rlsClause</code> (if multiple distinct role rules, wrap each in <code>(...)</code> joined by <code>' or '</code>).</li>
  <li>Build final XPath wrapping non-empty <code>callerFilter</code> in <code>(...)</code> and non-empty <code>rlsClause</code> in <code>(...)</code> joined by <code>' and '</code>.</li>
</ul>
<h4>Example</h4>
<pre><code>injectSecurityXPath(
  'Trade',
  "Status = 'OPEN' or Flag = true()",
  { userId: 'u1', tenantId: 't9', roles: ['Analyst'] },
  { Analyst: "TenantId = '[%TenantId%]'" }
);
// "//Trade[(Status = 'OPEN' or Flag = true()) and (TenantId = 't9')]"</code></pre>`,
        functionName: 'injectSecurityXPath',
        starterCode: `/**
 * Enforces role-resolved Row-Level Security XPath constraints with parenthesized precedence protection.
 * @param {string} entityName
 * @param {string} callerFilter
 * @param {{ userId: string, tenantId: string, roles: string[] }} session
 * @param {Object.<string, string|null>} entityAcls
 * @returns {{ authorized: boolean, xpath: string|null, rlsApplied: boolean, reason: string|null }}
 */
function injectSecurityXPath(entityName, callerFilter, session, entityAcls) {
  // Implement RLS token substitution and parenthesized XPath composition
}`,
        referenceSolution: `function injectSecurityXPath(entityName, callerFilter, session, entityAcls) {
  const roles = (session && Array.isArray(session.roles)) ? session.roles : [];
  const acls = entityAcls || {};
  const grantedTemplates = [];

  for (const role of roles) {
    if (Object.prototype.hasOwnProperty.call(acls, role) && typeof acls[role] === 'string') {
      grantedTemplates.push(acls[role]);
    }
  }

  if (grantedTemplates.length === 0) {
    return {
      authorized: false,
      xpath: null,
      rlsApplied: false,
      reason: 'NO_ENTITY_ACCESS'
    };
  }

  const hasUnrestricted = grantedTemplates.some(t => t.trim() === '');
  let rlsClause = '';

  if (!hasUnrestricted) {
    const resolvedList = [];
    const seen = new Set();
    for (const tpl of grantedTemplates) {
      const resolved = tpl
        .split('[%CurrentUser%]').join(session.userId)
        .split('[%TenantId%]').join(session.tenantId);
      if (!seen.has(resolved)) {
        seen.add(resolved);
        resolvedList.push(resolved);
      }
    }
    rlsClause = resolvedList.length === 1
      ? resolvedList[0]
      : resolvedList.map(c => \`(\${c})\`).join(' or ');
  }

  const trimmedCaller = (callerFilter || '').trim();
  const parts = [];
  if (trimmedCaller) parts.push(\`(\${trimmedCaller})\`);
  if (rlsClause) parts.push(\`(\${rlsClause})\`);

  const xpath = parts.length > 0
    ? \`//\${entityName}[\${parts.join(' and ')}]\`
    : \`//\${entityName}\`;

  return {
    authorized: true,
    xpath,
    rlsApplied: Boolean(rlsClause),
    reason: null
  };
}`,
        hints: [
          'Distinguish between <code>null</code>/missing ACL entries (denied) and empty string <code>""</code> (granted without row restrictions).',
          'Always wrap both <code>callerFilter</code> and <code>rlsClause</code> inside outer parentheses before joining with <code>and</code> so an internal <code>or</code> never leaks rows across tenants.'
        ],
        tests: [
          {
            description: 'Parenthesizes caller OR filter against tenant RLS clause to prevent precedence bypass',
            input: [
              'Compliance.Trade',
              "Status = 'OPEN' or Priority = 'HIGH'",
              { userId: 'u42', tenantId: 'BANK_EU', roles: ['ComplianceAnalyst'] },
              { ComplianceAnalyst: "TenantId = '[%TenantId%]'" }
            ],
            expected: {
              authorized: true,
              xpath: "//Compliance.Trade[(Status = 'OPEN' or Priority = 'HIGH') and (TenantId = 'BANK_EU')]",
              rlsApplied: true,
              reason: null
            }
          },
          {
            description: 'Combines multiple restricted roles with OR and skips RLS when unrestricted role present',
            input: [
              'Compliance.Trade',
              "Amount > 1000",
              { userId: 'u7', tenantId: 'T1', roles: ['OwnerView', 'TenantAuditor'] },
              { OwnerView: "Owner = '[%CurrentUser%]'", TenantAuditor: "TenantId = '[%TenantId%]'" }
            ],
            expected: {
              authorized: true,
              xpath: "//Compliance.Trade[(Amount > 1000) and ((Owner = 'u7') or (TenantId = 'T1'))]",
              rlsApplied: true,
              reason: null
            }
          },
          {
            description: 'Denies access completely when session holds no granted roles',
            input: [
              'Compliance.Trade',
              '',
              { userId: 'u9', tenantId: 'T1', roles: ['Guest'] },
              { Guest: null, Admin: '' }
            ],
            expected: {
              authorized: false,
              xpath: null,
              rlsApplied: false,
              reason: 'NO_ENTITY_ACCESS'
            }
          }
        ]
      },
      {
        id: 'mx-16',
        title: 'Microflow Error-Handling & Compensation Policy Engine',
        tier: 'Tier 2: Microflow Decomposition, XPath & OQL',
        difficulty: 'Hard',
        xp: 220,
        conceptExplanation: `<h4>Distributed Saga Compensation Across REST + Database Boundaries</h4>
<p>Mendix's native database rollback only reverts local SQL writes—it <strong>cannot</strong> undo a committed HTTP <code>POST</code> already sent to an external settlement gateway or Kafka topic inside the same microflow.</p>
<ul>
  <li><strong>The Distributed Partial-Commit Bug:</strong> If Step 1 reserves funds via external REST and Step 2 fails committing locally, SQL rollback leaves funds locked remotely!</li>
  <li><strong>Enterprise Saga Pattern:</strong> Wrap external integration steps in <em>Custom without Rollback</em> or isolated sub-transactions, record executed external steps, and run compensating actions (e.g., <code>POST /reservations/{id}/release</code>) in reverse chronological order whenever a downstream failure occurs.</li>
</ul>`,
        mendixRosetta: {
          title: 'Mendix Saga Compensation Microflows vs. Temporal / Step Functions Sagas',
          explanation: 'Recording committed external REST steps inside Mendix and firing reverse compensating microflows on downstream DB failure implements the exact Saga orchestration pattern used by Temporal workflows and AWS Step Functions in distributed microservices.'
        },
        interviewQuestion: {
          targetFirms: 'Visa / Mastercard / JPMorgan Core Payments',
          question: 'A Mendix microflow deducts local wallet balance, calls an external Core Banking REST API to execute a wire transfer, and then calls a Fraud Ledger REST API which times out. If standard Rollback error handling triggers, what dangerous state results and how do you fix it?',
          whatInterviewerExpects: 'Noting that Mendix rolls back the local DB wallet deduction, yet the external Core Banking wire transfer STILL executed remotely (money sent without local deduction!). Fixing via Saga compensation (Custom without Rollback + reverse compensating transfer/reversal + persistent saga state log).',
          trapToAvoid: 'Saying Mendix Rollback reverses the external REST API call or suggesting 2-phase commit (2PC/XA) over public HTTP REST APIs.',
          modelAnswer: '<p>Standard Mendix Rollback only rolls back the local JDBC transaction, so the local wallet deduction disappears while the Core Banking REST wire transfer remains permanently executed—causing direct financial loss. To solve this, orchestrate the workflow as a <strong>Saga</strong>: persist a durable saga state record before/after each external step using isolated transactions (<code>Custom without Rollback</code> + explicit savepoints for DB steps), and on downstream failure invoke reverse-order compensating microflows (e.g., Core Banking reversal/refund API) or route uncompensable failures to a reconciliation queue.</p>'
        },
        beginnerGuide: "<h4>Why Database Rollback Cannot Undo External API Calls</h4>\n      <p>Suppose a Mendix microflow does three things in a row: (1) deducts $500 from your PostgreSQL wallet, (2) calls a Wire Transfer REST API that actually sends $500 over the banking network, and (3) writes a Fraud Ledger entry which crashes! PostgreSQL rolls back step (1) so your wallet still shows $500—<strong>but the external bank already sent $500!</strong></p>\n      <h4>What Breaks in Monolithic Mendix Apps?</h4>\n      <ul>\n        <li><strong>Split-Brain Financial State:</strong> Standard Mendix \"Rollback\" only rewinds PostgreSQL. External REST/SOAP calls that already succeeded stay committed in the real world!</li>\n        <li><strong>Missing Compensation Paths:</strong> Without tracking which external calls succeeded, failures leave silent financial discrepancies that take ops teams days to reconcile manually.</li>\n      </ul>\n      <h4>Step-by-Step Mental Model (The Saga Pattern)</h4>\n      <ol>\n        <li><strong>Track Every Committed Step:</strong> Append each successful <code>DB</code> or <code>EXTERNAL</code> step onto a LIFO execution stack.</li>\n        <li><strong>Unwind in Reverse on Failure:</strong> When step N fails, walk backwards from step N-1 down to step 0.</li>\n        <li><strong>Rollback DB vs Compensate External:</strong> DB steps roll back locally; External steps must execute their registered reverse compensation action (e.g., <code>cancelWireTransfer</code>)—or raise an alert in <code>uncompensatedExternal</code> if none exists!</li>\n      </ol>",
        mendixComparison: {
          inMendix: "Traditional microflows mix DB commits and Call REST inside one flow, relying on \"Rollback\" which cannot undo REST calls. Senior Mendix architects model explicit Saga state tables and compensation sub-microflows (or Task Queue compensators).",
          inFullStack: "Distributed microservices use orchestrators like <strong>Temporal</strong>, <strong>AWS Step Functions</strong>, or TypeScript Saga coordinators executing reverse compensation handlers on failure.",
          mentalBridge: "<code>runCompensatingWorkflow()</code> turns Mendix error handling into a deterministic Saga orchestrator: local DB steps roll back, while committed external steps trigger reverse compensating API calls."
        },
        realtimeExample: {
          title: "NexusTrade Cross-Border Settlement Saga Coordinator",
          scenario: "A trade settlement reserves collateral in Mendix DB, books a liquidity swap via an external Clearing REST API, and then attempts a Custodial Ledger call that times out. The Saga coordinator compensates the Clearing swap in reverse order before rolling back the local DB reservation.",
          code: "// Saga Orchestrator Execution Trace\nconst sagaResult = runCompensatingWorkflow([\n  { name: 'ReserveCollateralDB', type: 'DB' },\n  { name: 'BookClearingSwapAPI', type: 'EXTERNAL', hasCompensation: true },\n  { name: 'NotifyCustodianAPI', type: 'EXTERNAL', willFail: true }\n]);\n// sagaResult.status === 'COMPENSATED'\n// sagaResult.compensatedExternal === ['BookClearingSwapAPI']\n// sagaResult.rolledBackDb === ['ReserveCollateralDB']",
          walkthrough: "When <code>NotifyCustodianAPI</code> fails, the Saga unwinds backward: first running compensation for <code>BookClearingSwapAPI</code> (canceling the swap), then rolling back <code>ReserveCollateralDB</code>. If an external step lacked <code>hasCompensation</code>, status escalates to <code>PARTIAL_FAILURE_ALERT</code> for manual ops intervention."
        },
        interviewQuestions: [
          {
            targetFirms: "Visa / Mastercard / JPMorgan Core Payments",
            question: "A Mendix microflow deducts local wallet balance, calls an external Core Banking REST API to execute a wire transfer, and then calls a Fraud Ledger REST API which times out. If standard Rollback error handling triggers, what dangerous state results and how do you fix it?",
            whatInterviewerExpects: "Noting that Mendix rolls back the local DB wallet deduction, yet the external Core Banking wire transfer STILL executed remotely (money sent without local deduction!). Fixing via Saga compensation (Custom without Rollback + reverse compensating transfer/reversal + persistent saga state log).",
            trapToAvoid: "Saying Mendix Rollback reverses the external REST API call or suggesting 2-phase commit (2PC/XA) over public HTTP REST APIs.",
            modelAnswer: "<p>Standard Mendix Rollback only rolls back the local JDBC transaction, so the local wallet deduction disappears while the Core Banking REST wire transfer remains permanently executed—causing direct financial loss. To solve this, orchestrate the workflow as a <strong>Saga</strong>: persist a durable saga state record before/after each external step using isolated transactions (<code>Custom without Rollback</code> + explicit savepoints for DB steps), and on downstream failure invoke reverse-order compensating microflows (e.g., Core Banking reversal/refund API) or route uncompensable failures to a reconciliation queue.</p>"
          },
          {
            targetFirms: "JPMorgan / Stripe / Temporal Engineering",
            question: "Why must Saga compensation handlers (e.g. RefundPayment or CancelWire) themselves be idempotent?",
            whatInterviewerExpects: "Network retries or crash recovery may trigger the compensation step more than once; non-idempotent compensation would double-refund or error out with 409.",
            trapToAvoid: "Assuming compensation calls always succeed on the first network attempt with zero retries.",
            modelAnswer: "<p>Compensation runs across unreliable networks just like forward steps. If a timeout occurs while calling <code>CancelWireTransfer</code>, the Saga engine or Task Queue will retry the compensation. Making every compensator idempotent (keyed by the original Saga transaction ID) guarantees that retrying a cancellation never double-credits or corrupts ledger balances.</p>"
          },
          {
            targetFirms: "Deloitte / Capgemini",
            question: "What is the alternative to synchronous Saga compensation when the external notification does not need to block the user HTTP request?",
            whatInterviewerExpects: "Transactional Outbox pattern: commit the DB state + an OutboxEvent row atomically in Mendix, return 202/200 to the user, and deliver external REST calls asynchronously via Task Queue / Outbox relay with retries and DLQ.",
            trapToAvoid: "Chaining 4 synchronous external REST calls inside one user-facing microflow.",
            modelAnswer: "<p>Whenever an external API is not strictly required before responding to the user, use the <strong>Transactional Outbox</strong> pattern: commit the business entity and an <code>OutboxEvent</code> in one local ACID transaction, then let a persistent Task Queue worker deliver the external REST calls asynchronously with exponential backoff and dead-letter alerting.</p>"
          }
        ],
        problemStatement: `<p>Implement <code>runCompensatingWorkflow(steps)</code> to execute hybrid DB + External steps forward and trigger reverse Saga compensations on failure.</p>
<h4>Parameters</h4>
<ul>
  <li><code>steps</code>: Array of <code>{ name: string, type: 'DB'|'EXTERNAL', willFail?: boolean, hasCompensation?: boolean }</code>.</li>
</ul>
<h4>Rules</h4>
<ul>
  <li>Execute steps in order. If <code>!step.willFail</code>, record it as committed and append <code>'EXEC_OK:' + step.name</code> to <code>executionLog</code>.</li>
  <li>On the first step where <code>step.willFail === true</code>, append <code>'FAIL:' + step.name</code>, halt forward execution, and unwind all previously committed steps in <strong>reverse order</strong>:
    <ul>
      <li><code>DB</code> steps automatically roll back: append <code>'DB_ROLLBACK:' + s.name</code> and push <code>s.name</code> to <code>rolledBackDb</code>.</li>
      <li><code>EXTERNAL</code> steps with <code>s.hasCompensation === true</code> compensate: append <code>'COMPENSATE:' + s.name</code> and push <code>s.name</code> to <code>compensatedExternal</code>.</li>
      <li><code>EXTERNAL</code> steps without compensation append <code>'COMPENSATION_MISSING:' + s.name</code> and push <code>s.name</code> to <code>uncompensatedExternal</code>.</li>
    </ul>
  </li>
  <li><code>status</code>: <code>'COMPLETED'</code> if all succeed; <code>'COMPENSATED'</code> if failed with <code>uncompensatedExternal.length === 0</code>; <code>'INCONSISTENT_PARTIAL'</code> if any external step lacked compensation.</li>
</ul>
<h4>Example</h4>
<pre><code>runCompensatingWorkflow([
  { name: 'ReserveFunds', type: 'EXTERNAL', hasCompensation: true },
  { name: 'CommitOrder', type: 'DB', willFail: true }
]);
// status: 'COMPENSATED', compensatedExternal: ['ReserveFunds'], rolledBackDb: []</code></pre>`,
        functionName: 'runCompensatingWorkflow',
        starterCode: `/**
 * Executes hybrid DB and External Saga workflow with reverse-order rollback & compensation.
 * @param {Array<{ name: string, type: 'DB'|'EXTERNAL', willFail?: boolean, hasCompensation?: boolean }>} steps
 * @returns {{ status: string, failedStep: string|null, rolledBackDb: string[], compensatedExternal: string[], uncompensatedExternal: string[], executionLog: string[] }}
 */
function runCompensatingWorkflow(steps) {
  // Implement Saga forward execution and reverse compensation
}`,
        referenceSolution: `function runCompensatingWorkflow(steps) {
  const committed = [];
  const executionLog = [];
  const rolledBackDb = [];
  const compensatedExternal = [];
  const uncompensatedExternal = [];
  let failedStep = null;

  for (const step of steps || []) {
    if (step.willFail) {
      failedStep = step.name;
      executionLog.push('FAIL:' + step.name);
      for (let i = committed.length - 1; i >= 0; i--) {
        const s = committed[i];
        if (s.type === 'DB') {
          executionLog.push('DB_ROLLBACK:' + s.name);
          rolledBackDb.push(s.name);
        } else if (s.hasCompensation) {
          executionLog.push('COMPENSATE:' + s.name);
          compensatedExternal.push(s.name);
        } else {
          executionLog.push('COMPENSATION_MISSING:' + s.name);
          uncompensatedExternal.push(s.name);
        }
      }
      break;
    }

    committed.push(step);
    executionLog.push('EXEC_OK:' + step.name);
  }

  let status = 'COMPLETED';
  if (failedStep !== null) {
    status = uncompensatedExternal.length > 0 ? 'INCONSISTENT_PARTIAL' : 'COMPENSATED';
  }

  return {
    status,
    failedStep,
    rolledBackDb,
    compensatedExternal,
    uncompensatedExternal,
    executionLog
  };
}`,
        hints: [
          'Maintain a stack of succeeded steps during the forward loop; when a step fails, iterate backward from <code>committed.length - 1</code> down to <code>0</code>.',
          'Distinguish <code>DB</code> steps (SQL-rollback safe) from <code>EXTERNAL</code> steps (requiring explicit <code>hasCompensation</code>).'
        ],
        tests: [
          {
            description: 'Rolls back DB steps and compensates external steps in reverse order on failure',
            input: [[
              { name: 'LockLedger', type: 'DB' },
              { name: 'ReserveSwift', type: 'EXTERNAL', hasCompensation: true },
              { name: 'NotifyCompliance', type: 'EXTERNAL', willFail: true, hasCompensation: true }
            ]],
            expected: {
              status: 'COMPENSATED',
              failedStep: 'NotifyCompliance',
              rolledBackDb: ['LockLedger'],
              compensatedExternal: ['ReserveSwift'],
              uncompensatedExternal: [],
              executionLog: [
                'EXEC_OK:LockLedger',
                'EXEC_OK:ReserveSwift',
                'FAIL:NotifyCompliance',
                'COMPENSATE:ReserveSwift',
                'DB_ROLLBACK:LockLedger'
              ]
            }
          },
          {
            description: 'Reports INCONSISTENT_PARTIAL when external step lacks compensation handler',
            input: [[
              { name: 'SendEmailAlert', type: 'EXTERNAL', hasCompensation: false },
              { name: 'SaveAudit', type: 'DB', willFail: true }
            ]],
            expected: {
              status: 'INCONSISTENT_PARTIAL',
              failedStep: 'SaveAudit',
              rolledBackDb: [],
              compensatedExternal: [],
              uncompensatedExternal: ['SendEmailAlert'],
              executionLog: [
                'EXEC_OK:SendEmailAlert',
                'FAIL:SaveAudit',
                'COMPENSATION_MISSING:SendEmailAlert'
              ]
            }
          },
          {
            description: 'Completes cleanly when all steps succeed',
            input: [[
              { name: 'Step1', type: 'DB' },
              { name: 'Step2', type: 'EXTERNAL', hasCompensation: true }
            ]],
            expected: {
              status: 'COMPLETED',
              failedStep: null,
              rolledBackDb: [],
              compensatedExternal: [],
              uncompensatedExternal: [],
              executionLog: ['EXEC_OK:Step1', 'EXEC_OK:Step2']
            }
          }
        ]
      },
      {
        id: 'mx-17',
        title: 'Streaming Export Memory-Bounded Chunk Assembler',
        tier: 'Tier 2: Microflow Decomposition, XPath & OQL',
        difficulty: 'Hard',
        xp: 220,
        conceptExplanation: `<h4>Preventing JVM OutOfMemory During 250k-Row Regulatory Exports</h4>
<p>Calling a Mendix JSON Export Mapping or concatenating strings across 250,000 objects inside a microflow builds the entire payload in JVM heap before streaming a single byte over HTTP—causing catastrophic GC thrashing and <code>OutOfMemoryError</code> pod restarts.</p>
<ul>
  <li><strong>Bounded Streaming Buffers:</strong> Serialize records incrementally as NDJSON (newline-delimited JSON), measure exact UTF-8 byte length (<code>TextEncoder</code> / Java <code>OutputStream</code>), and flush each chunk once adding the next line would exceed <code>maxBufferBytes</code>—keeping memory strictly bounded to <code>O(maxBufferBytes)</code>.</li>
</ul>`,
        mendixRosetta: {
          title: 'Mendix OutputStream RequestHandler vs. Node.js Readable Stream Backpressure',
          explanation: 'Writing bounded NDJSON chunks directly to HttpServletResponse.getOutputStream() inside a Mendix RequestHandler matches Node.js Readable/Transform stream chunking with highWaterMark backpressure—avoiding allocating a massive single Buffer in heap.'
        },
        interviewQuestion: {
          targetFirms: 'UBS / Barclays / Emirates NBD Regulatory Reporting',
          question: 'A regulatory compliance export in Mendix crashes with OutOfMemoryError when generating a 350MB JSON file of yearly trades. How do you redesign the export so memory stays flat below 16MB?',
          whatInterviewerExpects: 'Combining keyset-paginated OQL/XPath streaming with a custom RequestHandler (or Java Action streaming directly to FileDocument OutputStream / HTTP response Writer via Jackson JsonGenerator / NDJSON bounded flushes) instead of Export Mapping AST generation.',
          trapToAvoid: 'Saying "run it in a Scheduled Event" or "increase container RAM to 8GB" without streaming.',
          modelAnswer: '<p>Mendix Export Mappings materialize an entire JSON tree in heap before writing bytes. To cap memory flat under 16MB, implement a custom <code>RequestHandler</code> (or streaming FileDocument writer) that pulls records via keyset-paginated OQL batches and writes directly into a buffered <code>JsonGenerator</code> / NDJSON <code>OutputStream</code>, flushing bounded buffers continuously to the socket/storage without ever retaining previous rows in heap.</p>'
        },
        beginnerGuide: "<h4>Why Large JSON Exports Crash Mendix Containers</h4>\n      <p>Imagine trying to carry 350MB of water using a single bucket before pouring it out—the bucket rips open! Building a giant <code>String</code> or <code>JSONArray</code> in Mendix Java/Microflow memory for a yearly compliance export hits the exact same JVM heap limit and crashes the container with <code>OutOfMemoryError</code>.</p>\n      <h4>What Breaks in Monolithic Mendix Apps?</h4>\n      <ul>\n        <li><strong>Single-String Export Mappings:</strong> Using Mendix's standard Export Mapping into a huge string holds the entire 350MB payload in RAM at once before writing a single byte to the HTTP response.</li>\n        <li><strong>Multi-Byte UTF-8 Buffer Overruns:</strong> Counting <code>str.length</code> (JavaScript/Java UTF-16 code units) instead of actual UTF-8 bytes miscalculates buffer sizes when trade descriptions contain accented characters or symbols!</li>\n      </ul>\n      <h4>Step-by-Step Mental Model</h4>\n      <ol>\n        <li><strong>Stream Line by Line (NDJSON):</strong> Serialize one record at a time as <code>JSON.stringify(r) + \"\\n\"</code>.</li>\n        <li><strong>Measure Real UTF-8 Bytes:</strong> Use <code>TextEncoder</code> (or <code>StandardCharsets.UTF_8</code> in Java) so buffer caps are byte-exact.</li>\n        <li><strong>Flush &amp; Clear Early:</strong> Whenever adding the next line would exceed <code>maxBufferBytes</code>, flush the current chunk to the output stream and reset the buffer immediately so RAM stays flat!</li>\n      </ol>",
        mendixComparison: {
          inMendix: "Standard Export Mappings materialize full DOM/JSON trees in heap; scalable exports use a Java <code>RequestHandler</code> with keyset DB reads streaming NDJSON chunks directly to <code>HttpServletResponse.getOutputStream()</code>.",
          inFullStack: "In Node.js/Next.js, engineers pipe PostgreSQL cursor streams through a <code>Transform</code> stream with <code>highWaterMark</code> backpressure directly into the HTTP response stream.",
          mentalBridge: "<code>assembleBoundedExport()</code> models the exact chunk-flushing buffer inside both a Mendix streaming <code>RequestHandler</code> and a Node.js <code>Transform</code> stream."
        },
        realtimeExample: {
          title: "NexusTrade 10MB-Capped Streaming NDJSON Regulatory Export",
          scenario: "Regulators download 1.2 million trade events via NexusTrade. Instead of buffering a 350MB JSON array, the streaming exporter packs records into 64KB UTF-8 chunks and flushes each chunk immediately to the socket.",
          code: "// Streaming Export Chunk Packer (64KB bounded chunks)\nconst result = assembleBoundedExport(tradeBatch, 64 * 1024);\nfor (const chunk of result.chunks) {\n  responseStream.write(chunk); // Flush directly to HTTP socket, keeping heap < 16MB\n}\nif (result.oversizedRecordIds.length > 0) {\n  logger.warn('Records exceeded single-chunk ceiling', result.oversizedRecordIds);\n}",
          walkthrough: "Each chunk strictly respects <code>maxBufferBytes</code> measured in UTF-8 bytes. Even if a single huge record exceeds the budget on its own, it is flushed solo and logged in <code>oversizedRecordIds</code> rather than overflowing or crashing the pipeline."
        },
        interviewQuestions: [
          {
            targetFirms: "UBS / Barclays / Emirates NBD Regulatory Reporting",
            question: "A regulatory compliance export in Mendix crashes with OutOfMemoryError when generating a 350MB JSON file of yearly trades. How do you redesign the export so memory stays flat below 16MB?",
            whatInterviewerExpects: "Combining keyset-paginated OQL/XPath streaming with a custom RequestHandler (or Java Action streaming directly to FileDocument OutputStream / HTTP response Writer via Jackson JsonGenerator / NDJSON bounded flushes) instead of Export Mapping AST generation.",
            trapToAvoid: "Saying \"run it in a Scheduled Event\" or \"increase container RAM to 8GB\" without streaming.",
            modelAnswer: "<p>Mendix Export Mappings materialize an entire JSON tree in heap before writing bytes. To cap memory flat under 16MB, implement a custom <code>RequestHandler</code> (or streaming FileDocument writer) that pulls records via keyset-paginated OQL batches and writes directly into a buffered <code>JsonGenerator</code> / NDJSON <code>OutputStream</code>, flushing bounded buffers continuously to the socket/storage without ever retaining previous rows in heap.</p>"
          },
          {
            targetFirms: "UBS / Barclays / Mendix Performance Architect",
            question: "If your RequestHandler streams directly to HttpServletResponse.getOutputStream(), why must the database read ALSO use keyset streaming rather than one Core.retrieveXPathQuery()?",
            whatInterviewerExpects: "Streaming the HTTP output saves only half the memory if the input side still loads all 1.2M IMendixObjects into a single Java List; both input (keyset chunks or OQL/JDBC cursor) and output must be bounded.",
            trapToAvoid: "Saying streaming output alone keeps heap flat when reading 1M rows upfront.",
            modelAnswer: "<p>Streaming the HTTP output only prevents holding the serialized JSON string in memory. If your Java Action still calls <code>Core.retrieveXPathQuery()</code> for all 1.2 million rows at once, the <code>List&lt;IMendixObject&gt;</code> itself will trigger an <code>OutOfMemoryError</code>. You must pair output streaming with keyset-paginated input chunks (e.g. 1,000 rows per cursor query) so both input and output memory stay O(1).</p>"
          },
          {
            targetFirms: "Siemens / Accenture",
            question: "Why do streaming enterprise APIs prefer NDJSON (Newline-Delimited JSON) over a single massive JSON array [...]?",
            whatInterviewerExpects: "NDJSON allows immediate line-by-line parsing on the consumer side without waiting for the closing bracket, supports partial resume/checkpoints, and requires zero bracket-state tracking.",
            trapToAvoid: "Saying NDJSON is only for log files.",
            modelAnswer: "<p>A standard JSON array cannot be parsed by naive <code>JSON.parse()</code> until the entire 350MB transfer finishes and closes with <code>]</code>. With NDJSON, each newline-terminated line is a complete valid JSON object, enabling both the Mendix producer and React/ETL consumer to process records immediately with constant memory.</p>"
          }
        ],
        problemStatement: `<p>Implement <code>assembleBoundedExport(records, maxBufferBytes)</code> to pack serialized NDJSON lines into UTF-8 byte-bounded chunks.</p>
<h4>Parameters</h4>
<ul>
  <li><code>records</code>: Array of plain objects to serialize.</li>
  <li><code>maxBufferBytes</code>: Maximum target UTF-8 byte size per flushed chunk.</li>
</ul>
<h4>Rules</h4>
<ul>
  <li>Serialize each record as <code>JSON.stringify(r) + '\\n'</code> and compute exact UTF-8 byte length via <code>new TextEncoder().encode(line).length</code>.</li>
  <li>Accumulate lines into the active chunk buffer. If adding the next line would exceed <code>maxBufferBytes</code> (and the current buffer is non-empty), flush the current chunk first and start a new chunk.</li>
  <li>If a single serialized line itself exceeds <code>maxBufferBytes</code>, flush any pending buffer first, emit that oversized line as its own single-line chunk, and record <code>r.id</code> (if present) in <code>oversizedRecordIds</code>.</li>
  <li>Return <code>{ chunks, chunkCount, totalBytes, peakChunkBytes, recordCount, oversizedRecordIds }</code>.</li>
</ul>
<h4>Example</h4>
<pre><code>assembleBoundedExport([{ id: '1', v: 'a' }, { id: '2', v: 'b' }], 25);
// Each line is 19 bytes -> cannot fit 2 lines (38 > 25) -> 2 chunks of 19 bytes each</code></pre>`,
        functionName: 'assembleBoundedExport',
        starterCode: `/**
 * Packs records as NDJSON lines into UTF-8 byte-bounded flush chunks.
 * @param {Array<Object>} records
 * @param {number} maxBufferBytes
 * @returns {{ chunks: string[], chunkCount: number, totalBytes: number, peakChunkBytes: number, recordCount: number, oversizedRecordIds: Array }}
 */
function assembleBoundedExport(records, maxBufferBytes) {
  // Implement UTF-8 bounded NDJSON chunk assembler
}`,
        referenceSolution: `function assembleBoundedExport(records, maxBufferBytes) {
  const encoder = new TextEncoder();
  const safeRecords = records || [];
  const chunks = [];
  const oversizedRecordIds = [];
  let currentText = '';
  let currentBytes = 0;
  let totalBytes = 0;
  let peakChunkBytes = 0;

  const flush = () => {
    if (currentBytes > 0) {
      chunks.push(currentText);
      if (currentBytes > peakChunkBytes) peakChunkBytes = currentBytes;
      currentText = '';
      currentBytes = 0;
    }
  };

  for (const r of safeRecords) {
    const line = JSON.stringify(r) + '\\n';
    const lineBytes = encoder.encode(line).length;
    totalBytes += lineBytes;

    if (lineBytes > maxBufferBytes) {
      flush();
      chunks.push(line);
      if (lineBytes > peakChunkBytes) peakChunkBytes = lineBytes;
      if (r && r.id !== undefined) oversizedRecordIds.push(r.id);
      continue;
    }

    if (currentBytes > 0 && currentBytes + lineBytes > maxBufferBytes) {
      flush();
    }

    currentText += line;
    currentBytes += lineBytes;
  }

  flush();

  return {
    chunks,
    chunkCount: chunks.length,
    totalBytes,
    peakChunkBytes,
    recordCount: safeRecords.length,
    oversizedRecordIds
  };
}`,
        hints: [
          'Use <code>new TextEncoder().encode(line).length</code> rather than <code>line.length</code> so multi-byte UTF-8 characters (like currency symbols <code>₹</code> or <code>€</code>) are measured accurately.',
          'Flush any non-empty active buffer before emitting an oversized single-record chunk so normal lines never mix above budget with an oversized line.'
        ],
        tests: [
          {
            description: 'Packs multiple small NDJSON lines into bounded chunks respecting UTF-8 byte limits',
            input: [
              [
                { id: '1', ccy: 'USD' },
                { id: '2', ccy: 'EUR' },
                { id: '3', ccy: 'INR' }
              ],
              50
            ],
            expected: {
              chunks: [
                '{"id":"1","ccy":"USD"}\n{"id":"2","ccy":"EUR"}\n',
                '{"id":"3","ccy":"INR"}\n'
              ],
              chunkCount: 2,
              totalBytes: 69,
              peakChunkBytes: 46,
              recordCount: 3,
              oversizedRecordIds: []
            }
          },
          {
            description: 'Measures multi-byte UTF-8 characters accurately and flags oversized records',
            input: [
              [
                { id: 'A', amt: 1 },
                { id: 'BIG', note: '₹₹₹₹₹₹₹₹₹₹' },
                { id: 'B', amt: 2 }
              ],
              30
            ],
            expected: {
              chunks: [
                '{"id":"A","amt":1}\n',
                '{"id":"BIG","note":"₹₹₹₹₹₹₹₹₹₹"}\n',
                '{"id":"B","amt":2}\n'
              ],
              chunkCount: 3,
              totalBytes: 91,
              peakChunkBytes: 53,
              recordCount: 3,
              oversizedRecordIds: ['BIG']
            }
          },
          {
            description: 'Returns zero chunks for empty record stream',
            input: [[], 1024],
            expected: {
              chunks: [],
              chunkCount: 0,
              totalBytes: 0,
              peakChunkBytes: 0,
              recordCount: 0,
              oversizedRecordIds: []
            }
          }
        ]
      },
      {
        id: 'mx-18',
        title: 'Core.retrieveByPath vs XPath Cache Coherence Analyzer',
        tier: 'Tier 2: Microflow Decomposition, XPath & OQL',
        difficulty: 'Hard',
        xp: 220,
        conceptExplanation: `<h4>In-Memory <code>IContext</code> Graph vs. Committed PostgreSQL Reads</h4>
<p>One of the subtlest Mendix microflow bugs happens when mixing <strong>Retrieve by Association</strong> (<code>Core.retrieveByPath</code>) and <strong>Retrieve from Database</strong> (<code>Core.retrieveXPathQuery</code>) inside the same uncommitted transaction:</p>
<ul>
  <li><strong>Retrieve by Association:</strong> Reads uncommitted object instantiations, attribute edits, and association changes residing in the current <code>IContext</code> memory cache first!</li>
  <li><strong>Retrieve from Database (XPath):</strong> Sends a SQL query directly to PostgreSQL—meaning uncommitted creations or mutations made earlier in the microflow (without a prior <code>Commit</code>) are <em>invisible</em> to XPath!</li>
</ul>`,
        mendixRosetta: {
          title: 'Mendix Retrieve by Association vs. ORM Identity Map / Unflushed Unit of Work',
          explanation: 'Mendix IContext maintains an in-memory Unit of Work map similar to Hibernate Session or Entity Framework ChangeTracker: traversing object references reads dirty uncommitted objects in RAM, whereas issuing a raw database XPath/SQL query before flushing sees only committed rows (under READ COMMITTED isolation).'
        },
        interviewQuestion: {
          targetFirms: 'Mendix Expert / Deloitte / Rabobank',
          question: 'Inside a microflow, you create three OrderLine objects, associate them to an Order without committing yet, and then run Retrieve OrderLines from Database with XPath [OrderLine_Order = $Order]. How many rows return, and why does Retrieve by Association behave differently?',
          whatInterviewerExpects: 'Zero rows return from XPath Retrieve from Database because the new OrderLines have not been flushed/committed to PostgreSQL yet, whereas Retrieve by Association reads the in-memory IContext association cache and returns all 3 uncommitted objects.',
          trapToAvoid: 'Assuming XPath queries merge uncommitted in-memory context objects automatically.',
          modelAnswer: '<p><strong>Zero</strong> newly created rows are returned by the XPath <em>Retrieve from Database</em> because XPath executes directly against PostgreSQL, where uncommitted in-memory objects have not been persisted yet. By contrast, <em>Retrieve by Association</em> checks the current <code>IContext</code> object graph in memory first, so it immediately sees all 3 uncommitted <code>OrderLine</code> objects (plus any uncommitted attribute edits or unlinks).</p>'
        },
        beginnerGuide: "<h4>Why Do \"Retrieve by Association\" and \"Retrieve from Database\" Disagree?</h4>\n      <p>Think of <code>IContext</code> like a shopping basket you carry around the store, while PostgreSQL is the cash register receipt. If you put 3 apples in your basket (create + associate in memory) without checking out (<code>Commit</code>), checking your basket (<strong>Retrieve by Association</strong>) shows 3 apples—while checking the receipt (<strong>Retrieve from Database</strong>) shows 0!</p>\n      <h4>What Breaks in Monolithic Mendix Apps?</h4>\n      <ul>\n        <li><strong>Invisible Newly-Created Children:</strong> A microflow creates 3 OrderLines, associates them to <code>$Order</code> without committing, then runs a Database XPath query to sum them—getting <code>$0</code> because PostgreSQL hasn't seen the uncommitted rows yet!</li>\n        <li><strong>Stale Deleted Records:</strong> Deleting an object in memory without committing still leaves it visible to raw Database XPath retrieves until the transaction commits or flushes.</li>\n      </ul>\n      <h4>Step-by-Step Mental Model</h4>\n      <ol>\n        <li><strong><code>FROM_DATABASE</code> Mode:</strong> Ignores uncommitted inserts, updates, and deletes in <code>contextChanges</code> and returns only committed <code>dbRows</code>.</li>\n        <li><strong><code>BY_ASSOCIATION</code> Mode:</strong> Starts with <code>dbRows</code>, then overlays uncommitted <code>INSERT</code>, <code>UPDATE</code>, and <code>DELETE</code> mutations from the active <code>IContext</code> cache.</li>\n        <li><strong>Reconcile Intentionally:</strong> Either traverse in-memory associations consistently or commit/flush before running SQL/XPath aggregations.</li>\n      </ol>",
        mendixComparison: {
          inMendix: "Studio Pro's <em>Retrieve</em> activity offers two distinct modes: <code>By association</code> (reads the <code>IContext</code> Unit-of-Work graph first) vs. <code>From database</code> (queries PostgreSQL directly, seeing only committed state or flushed writes).",
          inFullStack: "This mirrors Hibernate/JPA <code>FlushMode</code> or Prisma Unit-of-Work vs. raw SQL queries: uncommitted in-memory DTO edits are invisible to a separate SQL <code>SELECT</code> until flushed.",
          mentalBridge: "<code>resolvePathVsDatabase()</code> makes Mendix's hidden Unit-of-Work cache-coherence rules completely visible and predictable."
        },
        realtimeExample: {
          title: "Debugging Missing Uncommitted OrderLines in NexusTrade Margin Calculation",
          scenario: "A NexusTrade microflow attaches a new TradeLeg in memory, then calls a margin calculator. Switching between BY_ASSOCIATION and FROM_DATABASE demonstrates why reading from DB misses the uncommitted leg unless explicitly flushed or retrieved by association.",
          code: "// Cache Coherence Check: BY_ASSOCIATION vs FROM_DATABASE\nconst changes = [{ op: 'INSERT', id: 'leg-new', orderId: 'ord-1', value: 50000 }];\n\nconst byPath = resolvePathVsDatabase(dbRows, changes, 'orderId', 'ord-1', 'BY_ASSOCIATION');\nconst fromDb = resolvePathVsDatabase(dbRows, changes, 'orderId', 'ord-1', 'FROM_DATABASE');\n// byPath.includesUncommitted === true (includes leg-new!)\n// fromDb.includesUncommitted === false (misses leg-new!)",
          walkthrough: "<code>BY_ASSOCIATION</code> merges the uncommitted <code>INSERT</code> into the result set so margin calculation reflects the draft trade immediately, while <code>FROM_DATABASE</code> sees only committed PostgreSQL rows."
        },
        interviewQuestions: [
          {
            targetFirms: "Mendix Expert / Deloitte / Rabobank",
            question: "Inside a microflow, you create three OrderLine objects, associate them to an Order without committing yet, and then run Retrieve OrderLines from Database with XPath [OrderLine_Order = $Order]. How many rows return, and why does Retrieve by Association behave differently?",
            whatInterviewerExpects: "Zero rows return from XPath Retrieve from Database because the new OrderLines have not been flushed/committed to PostgreSQL yet, whereas Retrieve by Association reads the in-memory IContext association cache and returns all 3 uncommitted objects.",
            trapToAvoid: "Assuming XPath queries merge uncommitted in-memory context objects automatically.",
            modelAnswer: "<p><strong>Zero</strong> newly created rows are returned by the XPath <em>Retrieve from Database</em> because XPath executes directly against PostgreSQL, where uncommitted in-memory objects have not been persisted yet. By contrast, <em>Retrieve by Association</em> checks the current <code>IContext</code> object graph in memory first, so it immediately sees all 3 uncommitted <code>OrderLine</code> objects (plus any uncommitted attribute edits or unlinks).</p>"
          },
          {
            targetFirms: "Mendix Expert Services / ING",
            question: "If you have an uncommitted OrderLine in memory and call Retrieve by Association AFTER it was already committed once earlier, does Mendix hit the database?",
            whatInterviewerExpects: "If the association reference is already hydrated in the parent IMendixObject / IContext cache, it reads memory; if the parent was fetched without the reverse association hydrated, Mendix queries DB and merges dirty context state.",
            trapToAvoid: "Saying Retrieve by Association NEVER touches the database under any circumstance.",
            modelAnswer: "<p>Retrieve by Association reads from the <code>IContext</code> memory cache when those associated objects are already loaded in the current context; if they are not yet loaded, Mendix fetches committed rows from PostgreSQL and merges any uncommitted in-memory additions/removals on top. Thus it always reflects uncommitted context mutations, unlike raw Database XPath retrieves.</p>"
          },
          {
            targetFirms: "UBS / Capgemini",
            question: "Why does using a stateless React + OData v4 architecture eliminate most Mendix Retrieve-by-Association vs Database surprises?",
            whatInterviewerExpects: "Each OData request maps to a short stateless lifecycle where client drafts stay in React state and server mutations commit atomically in one request—avoiding long multi-page uncommitted context graphs.",
            trapToAvoid: "Claiming OData supports multi-request uncommitted in-memory Mendix objects across page reloads.",
            modelAnswer: "<p>In headless OData v4, there is no long-lived server-side <code>IContext</code> carrying half-edited uncommitted entities across multiple user clicks. Draft edits live in React state, and the server commits the complete payload atomically in a single request—so database state and API state stay aligned.</p>"
          }
        ],
        problemStatement: `<p>Implement <code>resolvePathVsDatabase(dbRows, contextChanges, associationKey, targetParentId, mode)</code> to model the cache-coherence divergence between Mendix <code>BY_ASSOCIATION</code> and <code>FROM_DATABASE</code> retrieves.</p>
<h4>Parameters</h4>
<ul>
  <li><code>dbRows</code>: Committed database rows <code>{ id: string, [associationKey]: string, value: number }[]</code>.</li>
  <li><code>contextChanges</code>: Uncommitted mutations in current <code>IContext</code>: <code>{ upserts: Object[], deletedIds: string[] }</code>.</li>
  <li><code>associationKey</code>: Foreign key field name (e.g., <code>'orderId'</code>).</li>
  <li><code>targetParentId</code>: Parent ID to filter by.</li>
  <li><code>mode</code>: <code>'BY_ASSOCIATION' | 'FROM_DATABASE'</code>.</li>
</ul>
<h4>Rules</h4>
<ul>
  <li><code>FROM_DATABASE</code>: Filter <code>dbRows</code> directly where <code>row[associationKey] === targetParentId</code>, ignoring <code>contextChanges</code>.</li>
  <li><code>BY_ASSOCIATION</code>: Start from <code>dbRows</code>, remove any ID in <code>contextChanges.deletedIds</code>, insert or replace records from <code>contextChanges.upserts</code> by <code>id</code>, and then filter where <code>row[associationKey] === targetParentId</code>.</li>
  <li>Sort resulting rows ascending by <code>id</code> and return <code>{ mode, rows, count: rows.length, includesUncommitted: mode === 'BY_ASSOCIATION' }</code>.</li>
</ul>
<h4>Example</h4>
<pre><code>resolvePathVsDatabase(
  [{ id: 'L1', orderId: 'O1', value: 10 }],
  { upserts: [{ id: 'L2', orderId: 'O1', value: 25 }], deletedIds: [] },
  'orderId',
  'O1',
  'BY_ASSOCIATION'
);
// count: 2, includesUncommitted: true (sees L1 and uncommitted L2)</code></pre>`,
        functionName: 'resolvePathVsDatabase',
        starterCode: `/**
 * Models Mendix Retrieve by Association (in-memory IContext) vs Retrieve from Database (committed SQL).
 * @param {Array<Object>} dbRows
 * @param {{ upserts?: Array<Object>, deletedIds?: string[] }} contextChanges
 * @param {string} associationKey
 * @param {string} targetParentId
 * @param {'BY_ASSOCIATION'|'FROM_DATABASE'} mode
 * @returns {{ mode: string, rows: Array<Object>, count: number, includesUncommitted: boolean }}
 */
function resolvePathVsDatabase(dbRows, contextChanges, associationKey, targetParentId, mode) {
  // Implement BY_ASSOCIATION vs FROM_DATABASE visibility semantics
}`,
        referenceSolution: `function resolvePathVsDatabase(dbRows, contextChanges, associationKey, targetParentId, mode) {
  const safeDb = dbRows || [];

  if (mode === 'FROM_DATABASE') {
    const rows = safeDb
      .filter(r => r[associationKey] === targetParentId)
      .map(r => ({ ...r }))
      .sort((a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));

    return {
      mode,
      rows,
      count: rows.length,
      includesUncommitted: false
    };
  }

  const deletedSet = new Set((contextChanges && contextChanges.deletedIds) || []);
  const rowMap = new Map();

  for (const r of safeDb) {
    if (!deletedSet.has(r.id)) {
      rowMap.set(r.id, { ...r });
    }
  }

  for (const u of (contextChanges && contextChanges.upserts) || []) {
    if (!deletedSet.has(u.id)) {
      rowMap.set(u.id, { ...u });
    }
  }

  const rows = Array.from(rowMap.values())
    .filter(r => r[associationKey] === targetParentId)
    .sort((a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));

  return {
    mode,
    rows,
    count: rows.length,
    includesUncommitted: true
  };
}`,
        hints: [
          'For <code>FROM_DATABASE</code>, ignore <code>contextChanges</code> completely—even uncommitted deletions or updated foreign keys in memory are invisible to a database XPath retrieve.',
          'For <code>BY_ASSOCIATION</code>, apply <code>deletedIds</code> and <code>upserts</code> into a <code>Map</code> keyed by <code>id</code> before filtering on <code>associationKey === targetParentId</code> so uncommitted re-parenting or edits take precedence.'
        ],
        tests: [
          {
            description: 'BY_ASSOCIATION sees uncommitted inserts, mutations, and deletions',
            input: [
              [
                { id: 'L1', orderId: 'O1', value: 10 },
                { id: 'L2', orderId: 'O1', value: 20 }
              ],
              {
                upserts: [
                  { id: 'L1', orderId: 'O1', value: 99 },
                  { id: 'L3', orderId: 'O1', value: 30 }
                ],
                deletedIds: ['L2']
              },
              'orderId',
              'O1',
              'BY_ASSOCIATION'
            ],
            expected: {
              mode: 'BY_ASSOCIATION',
              rows: [
                { id: 'L1', orderId: 'O1', value: 99 },
                { id: 'L3', orderId: 'O1', value: 30 }
              ],
              count: 2,
              includesUncommitted: true
            }
          },
          {
            description: 'FROM_DATABASE ignores uncommitted context creations and deletions',
            input: [
              [
                { id: 'L1', orderId: 'O1', value: 10 },
                { id: 'L2', orderId: 'O1', value: 20 }
              ],
              {
                upserts: [{ id: 'L3', orderId: 'O1', value: 30 }],
                deletedIds: ['L2']
              },
              'orderId',
              'O1',
              'FROM_DATABASE'
            ],
            expected: {
              mode: 'FROM_DATABASE',
              rows: [
                { id: 'L1', orderId: 'O1', value: 10 },
                { id: 'L2', orderId: 'O1', value: 20 }
              ],
              count: 2,
              includesUncommitted: false
            }
          },
          {
            description: 'Hides re-parented child in BY_ASSOCIATION when moved to another order',
            input: [
              [{ id: 'L1', orderId: 'O1', value: 10 }],
              { upserts: [{ id: 'L1', orderId: 'O2', value: 10 }], deletedIds: [] },
              'orderId',
              'O1',
              'BY_ASSOCIATION'
            ],
            expected: {
              mode: 'BY_ASSOCIATION',
              rows: [],
              count: 0,
              includesUncommitted: true
            }
          }
        ]
      },
      {
        id: 'mx-19',
        title: 'Java Action Parameter Contract & Type Coercion Validator',
        tier: 'Tier 3: Custom Java Actions & Concurrency Internals',
        difficulty: 'Intermediate',
        xp: 180,
        conceptExplanation: `<h4>Hardening Mendix <code>UserAction&lt;R&gt;</code> Parameter Boundaries</h4>
<p>Studio Pro generates Java proxy stubs extending <code>CustomJavaAction&lt;R&gt;</code> (<code>UserAction&lt;R&gt;</code>) for every Java Action. Underneath, Mendix maps runtime primitives to nullable Java boxed types (<code>java.lang.Long</code>, <code>java.math.BigDecimal</code>, <code>java.lang.Boolean</code>, <code>IMendixObject</code>)—not unboxed primitives.</p>
<ul>
  <li><strong>Boxed Null Traps:</strong> Unchecked unboxing of an optional <code>Long</code> parameter triggers a silent <code>NullPointerException</code> inside Java Actions.</li>
  <li><strong>Floating-Point Money Corruption:</strong> Passing financial amounts through IEEE-754 <code>double</code> instead of fixed-scale <code>BigDecimal</code> introduces penny drift (<code>0.1 + 0.2 = 0.30000000000000004</code>).</li>
</ul>`,
        mendixRosetta: {
          title: 'Mendix Java Action Parameter Stubs vs. Zod / TypeScript Boundary Schemas',
          explanation: 'Validating optional boxed Java parameters, BigDecimal scale precision, and IMendixObject entity types at the top of executeAction() mirrors Zod/Valibot runtime boundary parsing at the edge of Node.js controllers and Next.js Server Actions.'
        },
        interviewQuestion: {
          targetFirms: 'BNP Paribas / Siemens / Deloitte Java-Mendix Lead',
          question: 'Why does Mendix generate Long and BigDecimal instead of primitive long and double in UserAction parameter signatures, and what happens if a Java Action accesses an unvalidated parameter?',
          whatInterviewerExpects: 'Understanding Mendix attributes can be empty/null (requiring nullable boxed types), preventing NullPointerExceptions via explicit guards, and preserving exact decimal arithmetic for financial values without IEEE-754 binary rounding drift.',
          trapToAvoid: 'Suggesting casting BigDecimal to double for arithmetic convenience in financial workflows.',
          modelAnswer: '<p>Mendix entity attributes and microflow variables are nullable, so generated <code>UserAction</code> classes use boxed <code>Long</code>, <code>Boolean</code>, and <code>BigDecimal</code> rather than primitives. <code>BigDecimal</code> also guarantees exact base-10 rounding for monetary calculations where IEEE-754 <code>double</code> loses precision. Every production Java Action must validate required vs optional parameters upfront, verify concrete <code>IMendixObject</code> meta-object types via <code>Core.isSubClassOf()</code>, and enforce explicit decimal scale before mutating domain state.</p>'
        },
        beginnerGuide: "<h4>Why Boxed Java Action Parameters Need Boundary Validation</h4>\n      <p>In Mendix Java Actions, even if you define a parameter as <code>Integer/Long</code> or <code>Decimal</code>, Mendix generates boxed Java types (<code>java.lang.Long</code>, <code>java.math.BigDecimal</code>)—meaning <strong>any parameter can arrive as <code>null</code>!</strong> Also, floating-point math in Java/JS (<code>0.1 + 0.2 === 0.30000000000000004</code>) corrupts financial currency unless rounded with exact decimal scale.</p>\n      <h4>What Breaks in Monolithic Mendix Apps?</h4>\n      <ul>\n        <li><strong>Production NullPointerExceptions:</strong> Unchecked <code>amount.doubleValue()</code> crashes with <code>NPE</code> whenever a caller passes an empty optional field.</li>\n        <li><strong>Floating-Point Penny Drift:</strong> Converting Mendix <code>Decimal</code> to JS/Java <code>double</code> causes subtle rounding mismatches in banking reconciliations.</li>\n      </ul>\n      <h4>Step-by-Step Mental Model</h4>\n      <ol>\n        <li><strong>Enforce Required Checks:</strong> Reject missing/null required parameters immediately with structured field errors.</li>\n        <li><strong>Coerce &amp; Validate Types:</strong> Verify integers for <code>Long</code>, parse and round <code>Decimal</code> to fixed scale, check <code>Enum</code> allowlists, and verify <code>Entity</code> types.</li>\n        <li><strong>Fail Fast at the Boundary:</strong> Return <code>{ valid: false, errors }</code> before touching business logic or database writes.</li>\n      </ol>",
        mendixComparison: {
          inMendix: "Studio Pro generates Java Action wrapper classes with boxed types (<code>Long</code>, <code>BigDecimal</code>, <code>IMendixObject</code>), leaving null checks, decimal scale enforcement, and entity-type assertions to your <code>executeAction()</code> code.",
          inFullStack: "In TypeScript/Node.js BFFs, libraries like <strong>Zod</strong> or <strong>Valibot</strong> perform this exact boundary parsing and coercion at the controller edge before domain services execute.",
          mentalBridge: "<code>validateJavaActionParams()</code> is the TypeScript/Zod equivalent of defensive parameter validation at the top of a Mendix <code>UserAction.executeAction()</code>."
        },
        realtimeExample: {
          title: "Defensive Boundary Validator for NexusTrade Order Pricing Action",
          scenario: "Before invoking a Mendix Java Action (or its Node BFF counterpart) to calculate order fees, the boundary validator checks required fields, enforces 2-decimal currency scale, validates the side enum, and verifies the TradeOrder entity type.",
          code: "// Boundary Schema Guard (Zod-style for Java Action / BFF)\nconst schema = [\n  { name: 'quantity', type: 'Long', required: true },\n  { name: 'price', type: 'Decimal', required: true, scale: 2 },\n  { name: 'side', type: 'Enum', required: true, enumValues: ['BUY', 'SELL'] },\n  { name: 'order', type: 'Entity', required: true, entityType: 'Trading.TradeOrder' }\n];\nconst check = validateJavaActionParams(schema, rawInput);\nif (!check.valid) return { status: 400, errors: check.errors };",
          walkthrough: "Notice how every type rule runs deterministically before business execution: missing fields emit <code>REQUIRED_MISSING</code>, non-integer quantities emit <code>INVALID_LONG</code>, decimals snap to <code>scale: 2</code>, and mismatched entity types fail safely instead of throwing cryptic runtime class-cast exceptions."
        },
        interviewQuestions: [
          {
            targetFirms: "BNP Paribas / Siemens / Deloitte Java-Mendix Lead",
            question: "Why does Mendix generate Long and BigDecimal instead of primitive long and double in UserAction parameter signatures, and what happens if a Java Action accesses an unvalidated parameter?",
            whatInterviewerExpects: "Understanding Mendix attributes can be empty/null (requiring nullable boxed types), preventing NullPointerExceptions via explicit guards, and preserving exact decimal arithmetic for financial values without IEEE-754 binary rounding drift.",
            trapToAvoid: "Suggesting casting BigDecimal to double for arithmetic convenience in financial workflows.",
            modelAnswer: "<p>Mendix entity attributes and microflow variables are nullable, so generated <code>UserAction</code> classes use boxed <code>Long</code>, <code>Boolean</code>, and <code>BigDecimal</code> rather than primitives. <code>BigDecimal</code> also guarantees exact base-10 rounding for monetary calculations where IEEE-754 <code>double</code> loses precision. Every production Java Action must validate required vs optional parameters upfront, verify concrete <code>IMendixObject</code> meta-object types via <code>Core.isSubClassOf()</code>, and enforce explicit decimal scale before mutating domain state.</p>"
          },
          {
            targetFirms: "JPMorgan / UBS / Mendix Core Java",
            question: "Why must financial Java Actions in Mendix keep BigDecimal calculations in BigDecimal (with RoundingMode.HALF_EVEN or HALF_UP) rather than converting to Java double?",
            whatInterviewerExpects: "IEEE-754 binary floating point cannot represent base-10 fractions like 0.1 or 0.01 exactly, causing penny rounding drift in institutional ledgers; BigDecimal preserves exact base-10 scale.",
            trapToAvoid: "Saying double is accurate enough if you round at the end.",
            modelAnswer: "<p>Java <code>double</code> uses binary IEEE-754 floating point, where simple decimal numbers like <code>0.1</code> and <code>0.05</code> are infinite repeating binary fractions. Over thousands of ledger rows, tiny representation errors accumulate into penny discrepancies. Keeping values in <code>BigDecimal</code> with explicit <code>MathContext</code> and <code>RoundingMode</code> guarantees exact base-10 financial arithmetic.</p>"
          },
          {
            targetFirms: "Siemens / Capgemini",
            question: "When authoring a Java Action that accepts an IMendixObject parameter named AnyObject, how do you safely assert its entity type at runtime?",
            whatInterviewerExpects: "Checking Core.isSubClassOf(\"Module.ExpectedEntity\", obj.getType()) (which also handles Generalization subtypes cleanly) before reading members.",
            trapToAvoid: "Comparing strings with == blindly without supporting Generalization or checking for null first.",
            modelAnswer: "<p>First verify the object is non-null, then use <code>Core.isSubClassOf(\"Module.ExpectedEntity\", param.getType())</code>. That safely validates exact entity matches as well as specialized subtypes without brittle string equality checks.</p>"
          }
        ],
        problemStatement: `<p>Implement <code>validateJavaActionParams(schema, rawArgs)</code> to validate and coerce Java Action input parameters at the runtime boundary.</p>
<h4>Parameters</h4>
<ul>
  <li><code>schema</code>: Array of <code>{ name: string, type: 'String'|'Long'|'Decimal'|'Boolean'|'Enum'|'Entity', required?: boolean, scale?: number, enumValues?: string[], entityType?: string }</code>.</li>
  <li><code>rawArgs</code>: Plain object of supplied parameter values.</li>
</ul>
<h4>Rules</h4>
<ul>
  <li>If value is <code>null</code> or <code>undefined</code>: if <code>param.required</code> is true, record error <code>{ param: param.name, reason: 'REQUIRED_MISSING' }</code>; else assign <code>coerced[param.name] = null</code>.</li>
  <li>Type checks &amp; coercions:
    <ul>
      <li><code>String</code>: must have <code>typeof val === 'string'</code>.</li>
      <li><code>Long</code>: safe integer (or trimmed integer string matching <code>/^-?\\d+$/</code>); coerce to integer number.</li>
      <li><code>Decimal</code>: finite number or numeric string matching <code>/^-?\\d+(\\.\\d+)?$/</code>; round to <code>param.scale ?? 2</code> decimals as a number.</li>
      <li><code>Boolean</code>: strict <code>typeof val === 'boolean'</code>.</li>
      <li><code>Enum</code>: string included in <code>param.enumValues || []</code>.</li>
      <li><code>Entity</code>: non-null plain object where <code>val.$type === param.entityType &amp;&amp; typeof val.id === 'string'</code>.</li>
    </ul>
  </li>
  <li>Invalid type values record <code>{ param: param.name, reason: 'INVALID_' + param.type.toUpperCase() }</code>.</li>
  <li>Return <code>{ valid: errors.length === 0, coerced, errors }</code>.</li>
</ul>
<h4>Example</h4>
<pre><code>validateJavaActionParams(
  [{ name: 'tradeId', type: 'Long', required: true }, { name: 'rate', type: 'Decimal', scale: 4 }],
  { tradeId: '42', rate: '1.23456' }
);
// { valid: true, coerced: { tradeId: 42, rate: 1.2346 }, errors: [] }</code></pre>`,
        functionName: 'validateJavaActionParams',
        starterCode: `/**
 * Validates and coerces Mendix UserAction parameters against their Studio Pro type contract.
 * @param {Array<Object>} schema
 * @param {Object} rawArgs
 * @returns {{ valid: boolean, coerced: Object, errors: Array<{ param: string, reason: string }> }}
 */
function validateJavaActionParams(schema, rawArgs) {
  // Implement Java Action parameter validation & coercion
}`,
        referenceSolution: `function validateJavaActionParams(schema, rawArgs) {
  const args = rawArgs || {};
  const coerced = {};
  const errors = [];

  for (const p of schema || []) {
    const val = args[p.name];
    if (val === null || val === undefined) {
      if (p.required) {
        errors.push({ param: p.name, reason: 'REQUIRED_MISSING' });
      } else {
        coerced[p.name] = null;
      }
      continue;
    }

    switch (p.type) {
      case 'String':
        if (typeof val === 'string') {
          coerced[p.name] = val;
        } else {
          errors.push({ param: p.name, reason: 'INVALID_STRING' });
        }
        break;

      case 'Long': {
        let num = null;
        if (typeof val === 'number' && Number.isSafeInteger(val)) {
          num = val;
        } else if (typeof val === 'string' && /^-?\\d+$/.test(val.trim())) {
          const parsed = Number(val.trim());
          if (Number.isSafeInteger(parsed)) num = parsed;
        }
        if (num !== null) coerced[p.name] = num;
        else errors.push({ param: p.name, reason: 'INVALID_LONG' });
        break;
      }

      case 'Decimal': {
        let dec = null;
        if (typeof val === 'number' && Number.isFinite(val)) {
          dec = val;
        } else if (typeof val === 'string' && /^-?\\d+(\\.\\d+)?$/.test(val.trim())) {
          const parsed = Number(val.trim());
          if (Number.isFinite(parsed)) dec = parsed;
        }
        if (dec !== null) {
          const scale = p.scale !== undefined ? p.scale : 2;
          coerced[p.name] = Number(dec.toFixed(scale));
        } else {
          errors.push({ param: p.name, reason: 'INVALID_DECIMAL' });
        }
        break;
      }

      case 'Boolean':
        if (typeof val === 'boolean') coerced[p.name] = val;
        else errors.push({ param: p.name, reason: 'INVALID_BOOLEAN' });
        break;

      case 'Enum':
        if (typeof val === 'string' && Array.isArray(p.enumValues) && p.enumValues.includes(val)) {
          coerced[p.name] = val;
        } else {
          errors.push({ param: p.name, reason: 'INVALID_ENUM' });
        }
        break;

      case 'Entity':
        if (val && typeof val === 'object' && !Array.isArray(val) && val.$type === p.entityType && typeof val.id === 'string') {
          coerced[p.name] = val;
        } else {
          errors.push({ param: p.name, reason: 'INVALID_ENTITY' });
        }
        break;

      default:
        errors.push({ param: p.name, reason: 'UNSUPPORTED_TYPE' });
    }
  }

  return {
    valid: errors.length === 0,
    coerced,
    errors
  };
}`,
        hints: [
          'Check <code>val === null || val === undefined</code> before type switching so optional parameters default cleanly to <code>null</code> without triggering type errors.',
          'Reject empty strings, booleans, and arrays when validating <code>Long</code> and <code>Decimal</code> (remember <code>Number("") === 0</code> and <code>Number(true) === 1</code> in JavaScript!).'
        ],
        tests: [
          {
            description: 'Coerces valid Long, Decimal with fixed scale, Enum, Entity, and optional null',
            input: [
              [
                { name: 'batchId', type: 'Long', required: true },
                { name: 'fxRate', type: 'Decimal', required: true, scale: 4 },
                { name: 'side', type: 'Enum', required: true, enumValues: ['BUY', 'SELL'] },
                { name: 'tradeObj', type: 'Entity', required: true, entityType: 'NexusTrade.Trade' },
                { name: 'note', type: 'String', required: false }
              ],
              {
                batchId: '9001',
                fxRate: '1.08456',
                side: 'BUY',
                tradeObj: { $type: 'NexusTrade.Trade', id: 'tr-1' }
              }
            ],
            expected: {
              valid: true,
              coerced: {
                batchId: 9001,
                fxRate: 1.0846,
                side: 'BUY',
                tradeObj: { $type: 'NexusTrade.Trade', id: 'tr-1' },
                note: null
              },
              errors: []
            }
          },
          {
            description: 'Flags missing required fields, wrong entity types, and invalid Long booleans',
            input: [
              [
                { name: 'id', type: 'Long', required: true },
                { name: 'amount', type: 'Decimal', required: true },
                { name: 'entity', type: 'Entity', required: true, entityType: 'NexusTrade.Trade' }
              ],
              {
                id: true,
                entity: { $type: 'System.User', id: 'u1' }
              }
            ],
            expected: {
              valid: false,
              coerced: {},
              errors: [
                { param: 'id', reason: 'INVALID_LONG' },
                { param: 'amount', reason: 'REQUIRED_MISSING' },
                { param: 'entity', reason: 'INVALID_ENTITY' }
              ]
            }
          },
          {
            description: 'Rejects invalid enum member and non-boolean flag',
            input: [
              [
                { name: 'status', type: 'Enum', required: true, enumValues: ['OPEN', 'CLOSED'] },
                { name: 'dryRun', type: 'Boolean', required: true }
              ],
              { status: 'DELETED', dryRun: 'true' }
            ],
            expected: {
              valid: false,
              coerced: {},
              errors: [
                { param: 'status', reason: 'INVALID_ENUM' },
                { param: 'dryRun', reason: 'INVALID_BOOLEAN' }
              ]
            }
          }
        ]
      },
      {
        id: 'mx-20',
        title: 'Custom RequestHandler Router & Auth Guard',
        tier: 'Tier 3: Custom Java Actions & Concurrency Internals',
        difficulty: 'Intermediate',
        xp: 180,
        conceptExplanation: `<h4>Bypassing the Client API Safely with Custom <code>RequestHandler</code>s</h4>
<p>Extending <code>com.mendix.externalinterface.connector.RequestHandler</code> registers raw Servlet-level HTTP routes (e.g. <code>Core.addRequestHandler("api/custom/", new TradeWebhookHandler())</code>) for high-throughput streaming, custom webhooks, or binary integrations without Mendix WebClient overhead.</p>
<ul>
  <li><strong>Zero Automatic Security:</strong> Unlike microflow buttons or Published REST Services with Studio Pro auth toggles, a <code>RequestHandler</code> runs <em>completely unauthenticated by default</em>!</li>
  <li><strong>Mandatory Hardening:</strong> Every handler must inspect <code>Authorization: Bearer &lt;token&gt;</code> (or HMAC/Session headers), enforce RBAC roles, extract route parameters safely, and close any created <code>IContext</code> cleanly.</li>
</ul>`,
        mendixRosetta: {
          title: 'Mendix RequestHandler vs. Express.js / Fastify Auth Middleware',
          explanation: 'Registering a Mendix RequestHandler on Jetty behaves just like mounting a raw Express/Fastify HTTP router: route matching, header case-insensitivity, 401 Bearer verification, and 403 RBAC role enforcement must be wired explicitly in middleware before business handlers run.'
        },
        interviewQuestion: {
          targetFirms: 'Mendix Security Audit / Standard Chartered / HSBC',
          question: 'When should you build a Java RequestHandler instead of a Published REST Service in Mendix, and what is the most dangerous security mistake teams make with RequestHandlers?',
          whatInterviewerExpects: 'Use RequestHandler for raw binary/NDJSON streaming, custom multipart handling, or exact HTTP status/header control; highlight that RequestHandler bypasses Mendix authentication by default—requiring manual Bearer/HMAC/session verification and role enforcement.',
          trapToAvoid: 'Saying RequestHandlers inherit Mendix Module Security automatically.',
          modelAnswer: '<p>Use a custom <code>RequestHandler</code> when you need low-level HTTP control such as chunked streaming exports, non-standard binary payloads, or custom health/webhook protocols that Published REST Services cannot express efficiently. The critical hazard is that <code>RequestHandler.processRequest()</code> receives raw unauthenticated HTTP traffic by default: failing to validate Bearer tokens/HMAC signatures and checking user roles manually exposes an open unauthenticated backdoor straight into <code>SystemContext</code>.</p>'
        },
        beginnerGuide: "<h4>What Is a Custom RequestHandler in Mendix?</h4>\n      <p>Normally, Mendix exposes pages, Published REST, or OData automatically. Sometimes you need full raw HTTP control—such as streaming 350MB files, verifying raw webhook signatures, or serving custom OAuth callbacks. Mendix lets you register a Java <strong><code>RequestHandler</code></strong> directly on its embedded Jetty server via <code>Core.addRequestHandler(\"my-api/\", handler)</code>.</p>\n      <h4>What Breaks in Monolithic Mendix Apps?</h4>\n      <ul>\n        <li><strong>Wide-Open Unauthenticated Endpoints:</strong> Unlike Studio Pro pages or REST services, a custom <code>RequestHandler</code> has <strong>ZERO built-in authentication</strong>! Every route is wide open to the public internet unless your Java code checks session/Bearer auth and RBAC roles manually!</li>\n        <li><strong>Case-Sensitive Header Bugs:</strong> Checking <code>headers[\"Authorization\"]</code> instead of normalizing header names to lowercase breaks when proxies/CDNs send <code>authorization</code> in lowercase!</li>\n      </ul>\n      <h4>Step-by-Step Mental Model</h4>\n      <ol>\n        <li><strong>Match Route &amp; Params:</strong> Match HTTP method and path pattern (e.g., <code>/api/trades/:id</code>) to extract route parameters.</li>\n        <li><strong>Authenticate Before Dispatch:</strong> If <code>requiresAuth</code> is true, parse the case-insensitive <code>Authorization: Bearer &lt;token&gt;</code> header and return <code>401</code> if missing or invalid.</li>\n        <li><strong>Authorize RBAC Roles:</strong> If <code>requiredRole</code> is specified, verify the authenticated user holds that role or return <code>403 Forbidden</code>.</li>\n      </ol>",
        mendixComparison: {
          inMendix: "Registering a subclass of <code>com.mendix.externalinterface.connector.RequestHandler</code> hooks directly into Jetty at <code>/path/</code>, bypassing Mendix's standard client/REST pipeline—so all auth, CORS, and transaction setup are your responsibility.",
          inFullStack: "This is identical to writing a custom route + auth/RBAC middleware chain in <strong>Express.js</strong> or <strong>Fastify</strong> (<code>app.use(verifyJwt, requireRole(\"Analyst\"))</code>).",
          mentalBridge: "A Mendix <code>RequestHandler</code> is literally a raw servlet/Express middleware handler running inside Mendix's JVM HTTP server."
        },
        realtimeExample: {
          title: "NexusTrade Authenticated Custom Webhook & Stream Router",
          scenario: "NexusTrade mounts a custom RequestHandler at /webhook/trades/:tenantId to ingest signed institutional feeds and serve streaming compliance exports, enforcing Bearer token verification and RBAC role checks before invoking handlers.",
          code: "// RequestHandler Router Middleware Guard\nconst result = routeCustomRequestHandler(\n  {\n    method: 'POST',\n    path: '/webhook/trades/ubs-eu',\n    headers: { authorization: 'Bearer tok_live_99' } // lowercase HTTP/2 header!\n  },\n  [{ method: 'POST', pattern: '/webhook/trades/:tenantId', requiresAuth: true, requiredRole: 'WebhookIngestor', handler: 'ingestTradeWebhook' }],\n  { validTokens: { tok_live_99: { userId: 'svc-ubs', roles: ['WebhookIngestor'] } } }\n);\n// result => { status: 200, handler: 'ingestTradeWebhook', params: { tenantId: 'ubs-eu' }, userId: 'svc-ubs' }",
          walkthrough: "Notice that <code>headers</code> uses lowercase <code>authorization</code> (standard in HTTP/2 proxies/ALBs). The router normalizes header keys case-insensitively, verifies the token, enforces the <code>WebhookIngestor</code> role, and extracts <code>tenantId: \"ubs-eu\"</code> cleanly."
        },
        interviewQuestions: [
          {
            targetFirms: "Mendix Security Audit / Standard Chartered / HSBC",
            question: "When should you build a Java RequestHandler instead of a Published REST Service in Mendix, and what is the most dangerous security mistake teams make with RequestHandlers?",
            whatInterviewerExpects: "Use RequestHandler for raw binary/NDJSON streaming, custom multipart handling, or exact HTTP status/header control; highlight that RequestHandler bypasses Mendix authentication by default—requiring manual Bearer/HMAC/session verification and role enforcement.",
            trapToAvoid: "Saying RequestHandlers inherit Mendix Module Security automatically.",
            modelAnswer: "<p>Use a custom <code>RequestHandler</code> when you need low-level HTTP control such as chunked streaming exports, non-standard binary payloads, or custom health/webhook protocols that Published REST Services cannot express efficiently. The critical hazard is that <code>RequestHandler.processRequest()</code> receives raw unauthenticated HTTP traffic by default: failing to validate Bearer tokens/HMAC signatures and checking user roles manually exposes an open unauthenticated backdoor straight into <code>SystemContext</code>.</p>"
          },
          {
            targetFirms: "JPMorgan / Deloitte AppSec / Mendix Core",
            question: "Inside a Mendix RequestHandler, what must you do with IContext and database transactions if you decide to read or write Mendix entities?",
            whatInterviewerExpects: "RequestHandler.processRequest() does NOT automatically open a user IContext or transaction; you must resolve/create an IContext (or validate ISession from XASSESSIONID / token), call startTransaction(), and close/commit/rollback cleanly in a try/finally block.",
            trapToAvoid: "Assuming Core.getContext() magically exists inside processRequest().",
            modelAnswer: "<p>Unlike microflows, <code>RequestHandler.processRequest(IMxRuntimeRequest, IMxRuntimeResponse, String)</code> does not receive a pre-built <code>IContext</code>. Your handler must authenticate the caller, obtain an <code>IContext</code> (from a validated <code>ISession</code> or <code>IUser.createContext()</code>), explicitly call <code>context.startTransaction()</code> before database mutations, and guarantee <code>context.endTransaction()</code> (with rollback on exception) inside a <code>finally</code> block so database connections never leak.</p>"
          },
          {
            targetFirms: "Capgemini / Siemens",
            question: "When should you choose Mendix Published REST / OData v4 instead of a custom RequestHandler?",
            whatInterviewerExpects: "Use Published REST / OData v4 for standard CRUD, JSON schemas, OpenAPI docs, and built-in auth; reserve RequestHandlers for raw binary streaming, non-JSON protocols, custom webhook signature verification over raw request bytes, or custom HTTP headers/status control.",
            trapToAvoid: "Building all APIs as custom Java RequestHandlers when Published OData/REST covers 90% of use cases with far less maintenance.",
            modelAnswer: "<p>Always prefer Published OData v4 or Published REST Services for standard business APIs because Studio Pro gives you OpenAPI/metadata, built-in authentication, and visual mappings for free. Reserve custom Java <code>RequestHandler</code>s for specialized low-level HTTP needs like 350MB streaming exports, raw body HMAC verification, or custom OAuth/SSO handshake endpoints.</p>"
          }
        ],
        problemStatement: `<p>Implement <code>routeCustomRequestHandler(request, routes, authConfig)</code> to dispatch incoming HTTP requests across Mendix RequestHandler routes with Bearer auth and RBAC enforcement.</p>
<h4>Parameters</h4>
<ul>
  <li><code>request</code>: <code>{ method: string, path: string, headers: Object }</code></li>
  <li><code>routes</code>: Array of <code>{ method: string, pattern: string, requiresAuth: boolean, requiredRole?: string, handlerName: string }</code> (e.g., pattern <code>'/api/custom/trades/:tradeId'</code>).</li>
  <li><code>authConfig</code>: <code>{ validTokens: { [token: string]: { userId: string, roles: string[] } } }</code>.</li>
</ul>
<h4>Rules</h4>
<ul>
  <li>Match routes by case-insensitive HTTP method and exact segment count (segments starting with <code>:</code> capture named path parameters). Strip trailing slashes before segment splitting.</li>
  <li>If no route matches, return <code>{ status: 404, handlerName: null, params: {}, user: null, error: 'NOT_FOUND' }</code>.</li>
  <li>If <code>route.requiresAuth</code>: perform case-insensitive lookup for the <code>authorization</code> header expecting <code>Bearer &lt;token&gt;</code>. If missing/malformed/unknown token, return status <code>401</code> (<code>error: 'UNAUTHORIZED'</code>).</li>
  <li>If <code>route.requiredRole</code> is specified and not in <code>user.roles</code>, return status <code>403</code> (<code>error: 'FORBIDDEN'</code>, keeping matched <code>user</code>).</li>
  <li>On success, return <code>{ status: 200, handlerName: route.handlerName, params, user, error: null }</code> (for public routes <code>user</code> is <code>null</code>).</li>
</ul>
<h4>Example</h4>
<pre><code>routeCustomRequestHandler(
  { method: 'POST', path: '/api/custom/trades/TR-99', headers: { Authorization: 'Bearer tok-1' } },
  [{ method: 'POST', pattern: '/api/custom/trades/:tradeId', requiresAuth: true, requiredRole: 'Trader', handlerName: 'HandleTrade' }],
  { validTokens: { 'tok-1': { userId: 'u1', roles: ['Trader'] } } }
);
// { status: 200, handlerName: 'HandleTrade', params: { tradeId: 'TR-99' }, user: { userId: 'u1', roles: ['Trader'] }, error: null }</code></pre>`,
        functionName: 'routeCustomRequestHandler',
        starterCode: `/**
 * Matches custom Mendix RequestHandler routes and enforces Bearer token + RBAC guards.
 * @param {{ method: string, path: string, headers: Object }} request
 * @param {Array<Object>} routes
 * @param {{ validTokens: Object }} authConfig
 * @returns {{ status: number, handlerName: string|null, params: Object, user: Object|null, error: string|null }}
 */
function routeCustomRequestHandler(request, routes, authConfig) {
  // Implement route matching and Bearer/RBAC check
}`,
        referenceSolution: `function routeCustomRequestHandler(request, routes, authConfig) {
  const splitSegments = (p) => {
    const cleaned = (p || '/').replace(/\\/+$/, '') || '/';
    return cleaned === '/' ? [] : cleaned.slice(1).split('/');
  };

  const reqMethod = (request.method || 'GET').toUpperCase();
  const reqSegs = splitSegments(request.path);

  let matchedRoute = null;
  let matchedParams = {};

  for (const r of routes || []) {
    if ((r.method || '').toUpperCase() !== reqMethod) continue;
    const patSegs = splitSegments(r.pattern);
    if (patSegs.length !== reqSegs.length) continue;

    const params = {};
    let isMatch = true;
    for (let i = 0; i < patSegs.length; i++) {
      if (patSegs[i].startsWith(':')) {
        if (!reqSegs[i]) {
          isMatch = false;
          break;
        }
        params[patSegs[i].slice(1)] = reqSegs[i];
      } else if (patSegs[i] !== reqSegs[i]) {
        isMatch = false;
        break;
      }
    }

    if (isMatch) {
      matchedRoute = r;
      matchedParams = params;
      break;
    }
  }

  if (!matchedRoute) {
    return { status: 404, handlerName: null, params: {}, user: null, error: 'NOT_FOUND' };
  }

  if (!matchedRoute.requiresAuth) {
    return {
      status: 200,
      handlerName: matchedRoute.handlerName,
      params: matchedParams,
      user: null,
      error: null
    };
  }

  let authHeader = null;
  const headers = request.headers || {};
  for (const k of Object.keys(headers)) {
    if (k.toLowerCase() === 'authorization') {
      authHeader = headers[k];
      break;
    }
  }

  if (typeof authHeader !== 'string' || !authHeader.startsWith('Bearer ')) {
    return { status: 401, handlerName: null, params: {}, user: null, error: 'UNAUTHORIZED' };
  }

  const token = authHeader.slice(7).trim();
  const validTokens = (authConfig && authConfig.validTokens) || {};
  const user = Object.prototype.hasOwnProperty.call(validTokens, token) ? validTokens[token] : null;

  if (!user) {
    return { status: 401, handlerName: null, params: {}, user: null, error: 'UNAUTHORIZED' };
  }

  if (matchedRoute.requiredRole && !(user.roles || []).includes(matchedRoute.requiredRole)) {
    return { status: 403, handlerName: null, params: {}, user, error: 'FORBIDDEN' };
  }

  return {
    status: 200,
    handlerName: matchedRoute.handlerName,
    params: matchedParams,
    user,
    error: null
  };
}`,
        hints: [
          'Normalize HTTP headers by scanning <code>Object.keys(headers)</code> with <code>k.toLowerCase() === \'authorization\'</code> so <code>Authorization</code> and <code>authorization</code> behave identically.',
          'Check <code>404</code> route matching before auth, then <code>401</code> for missing/invalid Bearer tokens, then <code>403</code> for missing <code>requiredRole</code>.'
        ],
        tests: [
          {
            description: 'Matches parameterized route, extracts path params, and validates Bearer + role',
            input: [
              { method: 'post', path: '/api/custom/trades/NX-884/', headers: { authorization: 'Bearer sec-token' } },
              [{ method: 'POST', pattern: '/api/custom/trades/:tradeId', requiresAuth: true, requiredRole: 'ComplianceOfficer', handlerName: 'TradeWebhook' }],
              { validTokens: { 'sec-token': { userId: 'u-5', roles: ['ComplianceOfficer'] } } }
            ],
            expected: {
              status: 200,
              handlerName: 'TradeWebhook',
              params: { tradeId: 'NX-884' },
              user: { userId: 'u-5', roles: ['ComplianceOfficer'] },
              error: null
            }
          },
          {
            description: 'Returns 401 on missing Bearer token and 403 on insufficient role',
            input: [
              { method: 'GET', path: '/api/custom/admin/metrics', headers: { Authorization: 'Bearer viewer-tok' } },
              [{ method: 'GET', pattern: '/api/custom/admin/metrics', requiresAuth: true, requiredRole: 'Admin', handlerName: 'AdminMetrics' }],
              { validTokens: { 'viewer-tok': { userId: 'u-2', roles: ['Viewer'] } } }
            ],
            expected: {
              status: 403,
              handlerName: null,
              params: {},
              user: { userId: 'u-2', roles: ['Viewer'] },
              error: 'FORBIDDEN'
            }
          },
          {
            description: 'Returns 404 when no path or method matches',
            input: [
              { method: 'DELETE', path: '/api/custom/unknown', headers: {} },
              [{ method: 'GET', pattern: '/health', requiresAuth: false, handlerName: 'Health' }],
              { validTokens: {} }
            ],
            expected: {
              status: 404,
              handlerName: null,
              params: {},
              user: null,
              error: 'NOT_FOUND'
            }
          }
        ]
      },
      {
        id: 'mx-21',
        title: 'Async Thread Context Handoff & Transaction Fork',
        tier: 'Tier 3: Custom Java Actions & Concurrency Internals',
        difficulty: 'Hard',
        xp: 220,
        conceptExplanation: `<h4>Why Sharing Request <code>IContext</code> Across Background Threads Breaks Production</h4>
<p>When a Mendix Java Action spawns background threads (e.g. <code>CompletableFuture.runAsync</code> or an <code>ExecutorService</code>) to offload heavy screening, passing the HTTP request's <code>IContext</code> or live <code>IMendixObject</code> references into worker lambdas causes catastrophic race conditions:</p>
<ul>
  <li><strong>Closed Transaction / Context Leak:</strong> The HTTP thread returns and ends/closes its <code>IContext</code> and JDBC connection while the worker thread is mid-write—throwing <code>IllegalStateException</code> or silently corrupting connection pool state.</li>
  <li><strong>Safe Handoff Contract:</strong> Extract only immutable scalar GUIDs (<code>IMendixIdentifier.toLong()</code>) on the caller thread, launch async work using a fresh <code>Core.createSystemContext()</code> (or Task Queue), and re-hydrate fresh objects inside the worker's own transaction.</li>
</ul>`,
        mendixRosetta: {
          title: 'Mendix Async IContext Forking vs. Node.js Worker Threads & Job Queues',
          explanation: 'Passing immutable entity IDs to a fresh Core.createSystemContext() in Mendix mirrors passing plain primary-key IDs (never live database connection handles or ORM entity instances) into BullMQ/Worker Thread background jobs in Node.js.'
        },
        interviewQuestion: {
          targetFirms: 'Mendix Core Architect / Barclays / Siemens',
          question: 'A developer creates a Java Action using CompletableFuture.supplyAsync() and passes the microflow\'s IContext and List<IMendixObject> directly into the async lambda. What exact failures will manifest in production?',
          whatInterviewerExpects: 'Identifying thread-unsafe shared IContext access, premature JDBC connection/transaction closure when the main HTTP request ends, stale/corrupted dirty state on shared IMendixObjects, and the fix: pass immutable entity IDs only and spawn Core.createSystemContext() (or Mendix Task Queue) inside each worker.',
          trapToAvoid: 'Saying "just add synchronized around IContext" (which still explodes when the HTTP thread closes the context/transaction at response end!).',
          modelAnswer: '<p><code>IContext</code> and its underlying JDBC transaction are bound to the lifecycle of the initiating request and are neither thread-safe nor long-lived. As soon as the HTTP request finishes and ends the transaction, the async worker holds a closed/recycled transaction or triggers concurrent modification crashes on shared <code>IMendixObject</code> maps. The safe architecture detaches only immutable object GUIDs before launching the thread, creates a fresh <code>Core.createSystemContext()</code> (with explicit <code>startTransaction()</code> / <code>endTransaction()</code> / <code>rollbackTransAction()</code>) inside the worker, or ideally schedules a persistent Mendix Task Queue item.</p>'
        },
        beginnerGuide: "<h4>Why Cannot Async Java Threads Share the Caller's <code>IContext</code>?</h4>\n      <p>Think of an HTTP request's <code>IContext</code> like a rental car booked strictly for one 200ms trip. If you hand those car keys to an asynchronous background thread (<code>CompletableFuture.supplyAsync</code>), the HTTP request returns, Mendix returns the rental car (closes the JDBC transaction and recycles the context), and your background thread crashes mid-drive!</p>\n      <h4>What Breaks in Monolithic Mendix Apps?</h4>\n      <ul>\n        <li><strong>Closed-Connection Crashes:</strong> Background threads touching a request-scoped <code>IContext</code> hit <code>SQLException: Connection is closed</code> or unpredictable transaction rollbacks.</li>\n        <li><strong>Thread-Unsafe Object Graphs:</strong> Passing mutable <code>IMendixObject</code> references across threads causes race conditions while the outer request is still mutating or committing them.</li>\n      </ul>\n      <h4>Step-by-Step Mental Model</h4>\n      <ol>\n        <li><strong>Flag Violations Immediately:</strong> Never share a request-scoped context or mutable object reference across thread boundaries.</li>\n        <li><strong>Pass Immutable Entity IDs:</strong> Hand the async worker plain primitive IDs (e.g., <code>objectId</code> or <code>GUID</code>).</li>\n        <li><strong>Fork Fresh Context in Worker:</strong> Inside the background thread, allocate an isolated <code>Core.createSystemContext()</code> (or user context), start/end its own transaction, and re-retrieve the entity cleanly.</li>\n      </ol>",
        mendixComparison: {
          inMendix: "Developers using Java <code>CompletableFuture</code> or <code>ExecutorService</code> inside a Java Action must pass entity GUIDs/strings and call <code>Core.createSystemContext()</code> inside the async lambda—or better yet, offload work to Mendix <strong>Task Queues</strong>.",
          inFullStack: "In Node.js/TypeScript, background workers (BullMQ, AWS SQS consumers, Worker Threads) never receive live Express <code>req</code> or Prisma transaction handles—they receive serializable JSON job payloads containing only record IDs.",
          mentalBridge: "<code>planAsyncContextExecution()</code> enforces the golden rule of both Mendix Java concurrency and Node.js job queues: pass immutable IDs, fork an isolated context per worker."
        },
        realtimeExample: {
          title: "Safe Async Trade Screening Context Fork in NexusTrade",
          scenario: "When a NexusTrade API request ingests 50 orders, the Java Action validates each handoff payload to guarantee zero tasks share the request IContext before launching isolated background workers.",
          code: "// Java Action Pre-Flight Guard Before Async Dispatch\nconst plan = planAsyncContextExecution(\n  { isRequestScoped: true, userId: 'trader-9' },\n  [\n    { id: 'ord-101', shareCallerContext: false },\n    { id: 'ord-102', shareCallerContext: true } // Unsafe developer mistake!\n  ]\n);\n// plan.violationsDetected => [{ taskIndex: 1, objectId: 'ord-102', violation: 'SHARED_REQUEST_CONTEXT' }]\n// plan.safeTasks => [{ taskIndex: 0, objectId: 'ord-101', contextStrategy: 'FORK_SYSTEM_CONTEXT', passByValueId: 'ord-101' }]",
          walkthrough: "Notice how <code>ord-102</code> is caught immediately as <code>SHARED_REQUEST_CONTEXT</code>, while <code>ord-101</code> receives an explicit <code>FORK_SYSTEM_CONTEXT</code> plan passing only the primitive ID <code>\"ord-101\"</code>."
        },
        interviewQuestions: [
          {
            targetFirms: "Mendix Core Architect / Barclays / Siemens",
            question: "A developer creates a Java Action using CompletableFuture.supplyAsync() and passes the microflow's IContext and List<IMendixObject> directly into the async lambda. What exact failures will manifest in production?",
            whatInterviewerExpects: "Identifying thread-unsafe shared IContext access, premature JDBC connection/transaction closure when the main HTTP request ends, stale/corrupted dirty state on shared IMendixObjects, and the fix: pass immutable entity IDs only and spawn Core.createSystemContext() (or Mendix Task Queue) inside each worker.",
            trapToAvoid: "Saying \"just add synchronized around IContext\" (which still explodes when the HTTP thread closes the context/transaction at response end!).",
            modelAnswer: "<p><code>IContext</code> and its underlying JDBC transaction are bound to the lifecycle of the initiating request and are neither thread-safe nor long-lived. As soon as the HTTP request finishes and ends the transaction, the async worker holds a closed/recycled transaction or triggers concurrent modification crashes on shared <code>IMendixObject</code> maps. The safe architecture detaches only immutable object GUIDs before launching the thread, creates a fresh <code>Core.createSystemContext()</code> (with explicit <code>startTransaction()</code> / <code>endTransaction()</code> / <code>rollbackTransAction()</code>) inside the worker, or ideally schedules a persistent Mendix Task Queue item.</p>"
          },
          {
            targetFirms: "JPMorgan / Goldman Sachs / Mendix Core",
            question: "If you fork a fresh SystemContext in an async thread right BEFORE the outer HTTP request finishes committing the new TradeOrder, what subtle race condition can occur?",
            whatInterviewerExpects: "The async thread may run before the outer transaction commits, failing to find the new TradeOrder in PostgreSQL (READ COMMITTED visibility)! Solved via Task Queues (which wait for commit) or AfterCommit / Outbox dispatch.",
            trapToAvoid: "Assuming the async thread immediately sees uncommitted objects written by the parent request.",
            modelAnswer: "<p>Under PostgreSQL <code>READ COMMITTED</code> isolation, a forked <code>SystemContext</code> runs in a separate transaction and <strong>cannot see uncommitted rows</strong> from the parent HTTP request. If the async thread starts before the outer HTTP transaction commits, <code>Core.retrieveId()</code> returns <code>null</code>! That is why you should enqueue via Mendix Task Queues (which Mendix dispatches after commit) or trigger async execution only after the parent transaction commits.</p>"
          },
          {
            targetFirms: "Siemens / Capgemini",
            question: "When should you prefer Mendix Built-In Task Queues over spawning raw Java ExecutorService threads inside a Java Action?",
            whatInterviewerExpects: "Task Queues are persistent in PostgreSQL, survive pod restarts/deployments, wait for parent transaction commit, and coordinate concurrency across cluster nodes—raw ExecutorService threads vanish silently on container restart.",
            trapToAvoid: "Using raw Java ExecutorService pools for business-critical compliance jobs.",
            modelAnswer: "<p>Raw Java thread pools live strictly in volatile JVM memory: if Kubernetes restarts a pod during deployment or OOM, every queued in-memory task is permanently lost. Built-in Mendix Task Queues persist jobs in PostgreSQL, respect transaction commit boundaries, distribute load across cluster instances, and enforce configurable thread caps.</p>"
          }
        ],
        problemStatement: `<p>Implement <code>planAsyncContextExecution(callerContext, payloadObjects)</code> to audit unsafe context/object captures and generate safe isolated background task descriptors.</p>
<h4>Parameters</h4>
<ul>
  <li><code>callerContext</code>: <code>{ contextId: string, sessionId: string, isRequestScoped: boolean }</code></li>
  <li><code>payloadObjects</code>: Array of <code>{ id: string, entityType: string, passLiveObject?: boolean, shareCallerContext?: boolean }</code></li>
</ul>
<h4>Rules</h4>
<ul>
  <li>For each item (at index <code>idx</code>):
    <ul>
      <li>If <code>obj.shareCallerContext === true</code>, push violation <code>{ taskIndex: idx, objectId: obj.id, violation: 'SHARED_REQUEST_CONTEXT' }</code>.</li>
      <li>If <code>callerContext.isRequestScoped &amp;&amp; obj.passLiveObject === true</code>, push violation <code>{ taskIndex: idx, objectId: obj.id, violation: 'LIVE_MENDIX_OBJECT_ESCAPE' }</code>.</li>
    </ul>
  </li>
  <li>Always produce a sanitized safe descriptor in <code>safeTasks</code>: <code>{ taskIndex: idx, contextStrategy: 'FRESH_SYSTEM_CONTEXT', detachedGuid: obj.id, entityType: obj.entityType }</code>.</li>
  <li>Return <code>{ safeToLaunch: violationsDetected.length === 0, safeTasks, violationsDetected }</code>.</li>
</ul>
<h4>Example</h4>
<pre><code>planAsyncContextExecution(
  { contextId: 'ctx-1', sessionId: 's1', isRequestScoped: true },
  [{ id: '101', entityType: 'Trade', passLiveObject: true, shareCallerContext: false }]
);
// safeToLaunch: false, violationsDetected: [{ taskIndex: 0, objectId: '101', violation: 'LIVE_MENDIX_OBJECT_ESCAPE' }]</code></pre>`,
        functionName: 'planAsyncContextExecution',
        starterCode: `/**
 * Audits async Java Action launches for shared IContext or live IMendixObject escapes and emits detached GUID tasks.
 * @param {{ contextId: string, sessionId: string, isRequestScoped: boolean }} callerContext
 * @param {Array<{ id: string, entityType: string, passLiveObject?: boolean, shareCallerContext?: boolean }>} payloadObjects
 * @returns {{ safeToLaunch: boolean, safeTasks: Array, violationsDetected: Array }}
 */
function planAsyncContextExecution(callerContext, payloadObjects) {
  // Implement async context safety planner
}`,
        referenceSolution: `function planAsyncContextExecution(callerContext, payloadObjects) {
  const safeTasks = [];
  const violationsDetected = [];
  const isReq = Boolean(callerContext && callerContext.isRequestScoped);

  (payloadObjects || []).forEach((obj, idx) => {
    if (obj.shareCallerContext === true) {
      violationsDetected.push({
        taskIndex: idx,
        objectId: obj.id,
        violation: 'SHARED_REQUEST_CONTEXT'
      });
    }
    if (isReq && obj.passLiveObject === true) {
      violationsDetected.push({
        taskIndex: idx,
        objectId: obj.id,
        violation: 'LIVE_MENDIX_OBJECT_ESCAPE'
      });
    }

    safeTasks.push({
      taskIndex: idx,
      contextStrategy: 'FRESH_SYSTEM_CONTEXT',
      detachedGuid: obj.id,
      entityType: obj.entityType
    });
  });

  return {
    safeToLaunch: violationsDetected.length === 0,
    safeTasks,
    violationsDetected
  };
}`,
        hints: [
          'Check both <code>shareCallerContext</code> and <code>isRequestScoped &amp;&amp; passLiveObject</code> independently so a payload exhibiting both flaws reports both violations.',
          'Always strip live object references down to <code>detachedGuid: obj.id</code> and <code>entityType</code> inside <code>safeTasks</code>.'
        ],
        tests: [
          {
            description: 'Approves safe detached-GUID tasks when neither context nor live objects are shared',
            input: [
              { contextId: 'req-1', sessionId: 's1', isRequestScoped: true },
              [
                { id: 'guid-1', entityType: 'NexusTrade.Trade', passLiveObject: false, shareCallerContext: false },
                { id: 'guid-2', entityType: 'NexusTrade.Alert', passLiveObject: false, shareCallerContext: false }
              ]
            ],
            expected: {
              safeToLaunch: true,
              safeTasks: [
                { taskIndex: 0, contextStrategy: 'FRESH_SYSTEM_CONTEXT', detachedGuid: 'guid-1', entityType: 'NexusTrade.Trade' },
                { taskIndex: 1, contextStrategy: 'FRESH_SYSTEM_CONTEXT', detachedGuid: 'guid-2', entityType: 'NexusTrade.Alert' }
              ],
              violationsDetected: []
            }
          },
          {
            description: 'Detects both SHARED_REQUEST_CONTEXT and LIVE_MENDIX_OBJECT_ESCAPE violations',
            input: [
              { contextId: 'req-9', sessionId: 's9', isRequestScoped: true },
              [
                { id: 'guid-7', entityType: 'NexusTrade.Trade', passLiveObject: true, shareCallerContext: true }
              ]
            ],
            expected: {
              safeToLaunch: false,
              safeTasks: [
                { taskIndex: 0, contextStrategy: 'FRESH_SYSTEM_CONTEXT', detachedGuid: 'guid-7', entityType: 'NexusTrade.Trade' }
              ],
              violationsDetected: [
                { taskIndex: 0, objectId: 'guid-7', violation: 'SHARED_REQUEST_CONTEXT' },
                { taskIndex: 0, objectId: 'guid-7', violation: 'LIVE_MENDIX_OBJECT_ESCAPE' }
              ]
            }
          },
          {
            description: 'Allows live object flag when not request-scoped yet still detects shared context',
            input: [
              { contextId: 'bg-1', sessionId: 'sys', isRequestScoped: false },
              [{ id: 'guid-3', entityType: 'NexusTrade.Batch', passLiveObject: true, shareCallerContext: false }]
            ],
            expected: {
              safeToLaunch: true,
              safeTasks: [
                { taskIndex: 0, contextStrategy: 'FRESH_SYSTEM_CONTEXT', detachedGuid: 'guid-3', entityType: 'NexusTrade.Batch' }
              ],
              violationsDetected: []
            }
          }
        ]
      },
      {
        id: 'mx-22',
        title: 'Deterministic Lock-Ordering Deadlock Preventer',
        tier: 'Tier 3: Custom Java Actions & Concurrency Internals',
        difficulty: 'Hard',
        xp: 240,
        conceptExplanation: `<h4>Eliminating PostgreSQL AB-BA Deadlocks in Settlement Microflows</h4>
<p>In high-concurrency financial apps, two microflows transferring funds simultaneously between accounts often lock rows in opposite orders: Transaction 1 locks <code>Account-A</code> then waits for <code>Account-B</code>, while Transaction 2 locks <code>Account-B</code> then waits for <code>Account-A</code>. PostgreSQL aborts one with <code>ERROR: deadlock detected</code>.</p>
<ul>
  <li><strong>Total Lock Ordering Invariant:</strong> Coffman's fourth condition for deadlock (<em>Circular Wait</em>) becomes mathematically impossible if every microflow acquires locks in a globally deterministic canonical order (e.g., sorted ascending by entity key/GUID) before mutating any row!</li>
</ul>`,
        mendixRosetta: {
          title: 'Mendix Lock Ordering vs. PostgreSQL SELECT FOR UPDATE Canonical Ordering',
          explanation: 'Sorting entity lock keys lexicographically before acquiring CommunityCommons/Java pessimistic locks or Core.retrieveXPathQuery in Mendix is the exact same Coffman circular-wait prevention pattern used in PostgreSQL SELECT ... FROM accounts WHERE id IN (...) ORDER BY id FOR UPDATE.'
        },
        interviewQuestion: {
          targetFirms: 'JPMorgan Chase / Visa / Standard Chartered',
          question: 'Two concurrent Mendix settlement tasks transfer balances between pairs of accounts (A->B and B->A) and fail sporadically with PostgreSQL deadlock exceptions. How do you eliminate deadlocks structurally without sacrificing throughput?',
          whatInterviewerExpects: 'Explaining Coffman\'s circular-wait condition and imposing a deterministic total ordering on lock acquisition (always sorting source and destination account keys lexicographically before acquiring row locks / updating balances), plus deduplicating self-transfers.',
          trapToAvoid: 'Saying "just catch exceptions and retry forever" or introducing a single global mutex across all accounts.',
          modelAnswer: '<p>Deadlocks arise from circular lock acquisition (Task 1 holds A awaiting B; Task 2 holds B awaiting A). Rather than serializing all settlements behind a single global lock, enforce a canonical total ordering: deduplicate and sort all involved account keys ascending (e.g. <code>min(A, B)</code> then <code>max(A, B)</code>) before executing pessimistic locks (<code>SELECT ... ORDER BY id FOR UPDATE</code> or Mendix persistent lock rows). When every transaction acquires locks along the same global order, circular waits cannot occur.</p>'
        },
        beginnerGuide: "<h4>How Deadlocks Happen in Concurrent Mendix Jobs</h4>\n      <p>Imagine two workers transferring money at the exact same millisecond: Worker 1 locks <strong>Account A</strong> and waits for <strong>Account B</strong>. Worker 2 locks <strong>Account B</strong> and waits for <strong>Account A</strong>. Neither can ever move forward—PostgreSQL waits briefly and kills one transaction with a <code>Deadlock detected</code> error!</p>\n      <h4>What Breaks in Monolithic Mendix Apps?</h4>\n      <ul>\n        <li><strong>Random Transfer Failures:</strong> Concurrent Scheduled Events, REST endpoints, or Task Queue workers updating pairs of accounts or orders in opposite orders crash intermittently under peak market load.</li>\n        <li><strong>Duplicate Lock Keys:</strong> Acquiring the same resource lock twice in different positions breaks naive lock managers.</li>\n      </ul>\n      <h4>Step-by-Step Mental Model</h4>\n      <ol>\n        <li><strong>Deduplicate Lock Keys:</strong> Remove duplicate keys per transaction so no thread tries to double-lock itself.</li>\n        <li><strong>Sort Lexicographically:</strong> Force every transaction to acquire its locks in strict ascending alphabetical order (e.g., always <code>ACCT-A</code> before <code>ACCT-B</code>).</li>\n        <li><strong>Verify Cycle Elimination:</strong> Because every thread climbs the same total order, circular wait (Coffman's deadlock condition) becomes mathematically impossible!</li>\n      </ol>",
        mendixComparison: {
          inMendix: "Mendix microflows calling <code>acquireLock</code> or executing concurrent row updates in opposite orders trigger PostgreSQL <code>40P01 deadlock detected</code> exceptions unless lock keys are sorted deterministically first.",
          inFullStack: "In PostgreSQL + Node.js/Java microservices, engineers execute <code>SELECT ... FROM accounts WHERE id = ANY($1) ORDER BY id FOR UPDATE</code> or sort Redis distributed lock keys canonically before acquisition.",
          mentalBridge: "<code>orderLocksDeterministically()</code> applies canonical total ordering to eliminate circular wait in both Mendix Task Queue workers and PostgreSQL row locks."
        },
        realtimeExample: {
          title: "Deadlock-Free Dual-Account Ledger Settlement in NexusTrade",
          scenario: "Two simultaneous settlements touch accounts ACC-900 and ACC-100 in opposite source/target roles. Sorting lock keys lexicographically guarantees both transactions lock ACC-100 first, then ACC-900.",
          code: "// Canonical Lock Ordering Before PostgreSQL Row Locking\nconst plan = orderLocksDeterministically([\n  { txId: 'tx-1', lockKeys: ['ACC-900', 'ACC-100'] },\n  { txId: 'tx-2', lockKeys: ['ACC-100', 'ACC-900', 'ACC-100'] }\n]);\n// Both tx-1 and tx-2 acquire ['ACC-100', 'ACC-900'] in identical order => circularWaitPossible: false",
          walkthrough: "<code>orderLocksDeterministically()</code> detects the original inversion (<code>ACC-900</code> before <code>ACC-100</code>), deduplicates <code>ACC-100</code> in <code>tx-2</code>, and guarantees both transactions acquire locks in identical ascending order so a deadlock cycle cannot form."
        },
        interviewQuestions: [
          {
            targetFirms: "JPMorgan Chase / Visa / Standard Chartered",
            question: "Two concurrent Mendix settlement tasks transfer balances between pairs of accounts (A->B and B->A) and fail sporadically with PostgreSQL deadlock exceptions. How do you eliminate deadlocks structurally without sacrificing throughput?",
            whatInterviewerExpects: "Explaining Coffman's circular-wait condition and imposing a deterministic total ordering on lock acquisition (always sorting source and destination account keys lexicographically before acquiring row locks / updating balances), plus deduplicating self-transfers.",
            trapToAvoid: "Saying \"just catch exceptions and retry forever\" or introducing a single global mutex across all accounts.",
            modelAnswer: "<p>Deadlocks arise from circular lock acquisition (Task 1 holds A awaiting B; Task 2 holds B awaiting A). Rather than serializing all settlements behind a single global lock, enforce a canonical total ordering: deduplicate and sort all involved account keys ascending (e.g. <code>min(A, B)</code> then <code>max(A, B)</code>) before executing pessimistic locks (<code>SELECT ... ORDER BY id FOR UPDATE</code> or Mendix persistent lock rows). When every transaction acquires locks along the same global order, circular waits cannot occur.</p>"
          },
          {
            targetFirms: "Goldman Sachs / JPMorgan / PostgreSQL Systems",
            question: "Besides canonical lock ordering, why do Mendix developers also see deadlocks during foreign-key child inserts when multiple threads insert children for the same parent?",
            whatInterviewerExpects: "Parent-row lock escalation (updating parent changedDate, ReferenceSet ownership on parent, or PostgreSQL FOR KEY SHARE vs FOR UPDATE lock conflict).",
            trapToAvoid: "Thinking deadlocks only happen when two threads explicitly lock two accounts in reverse order.",
            modelAnswer: "<p>Even single-entity inserts can deadlock if an entity updates a shared parent counter/attribute, uses parent-owned <code>ReferenceSet</code> associations, or executes batches without consistent primary-key ordering. Always keep 1-to-Many ownership on the child side, sort batch updates by primary key, and keep transactions as short as possible.</p>"
          },
          {
            targetFirms: "UBS / Siemens",
            question: "Why must you still pair canonical lock ordering with bounded retry logic for transient PostgreSQL serialization/deadlock errors?",
            whatInterviewerExpects: "While canonical ordering prevents circular-wait deadlocks in your explicit lock code, other background triggers, index page splits, or external queries can still raise transient 40P01/40001 errors that require idempotent jittered retries.",
            trapToAvoid: "Assuming lock ordering means you never need database retry handling.",
            modelAnswer: "<p>Canonical lock ordering eliminates deadlocks between explicit multi-row operations in your code, but unrelated background queries or strict <code>SERIALIZABLE</code> isolation checks can still emit transient SQLSTATE <code>40P01</code> or <code>40001</code> conflicts. Pairing deterministic ordering with bounded exponential-backoff retries makes the worker completely resilient.</p>"
          }
        ],
        problemStatement: `<p>Implement <code>orderLocksDeterministically(transactions)</code> to detect AB-BA circular-wait inversions in raw plans and canonicalize lock order.</p>
<h4>Parameters</h4>
<ul>
  <li><code>transactions</code>: Array of <code>{ txId: string, lockKeys: string[] }</code> representing requested lock sequences.</li>
</ul>
<h4>Rules</h4>
<ul>
  <li>Inspect pairs of transactions <code>(i &lt; j)</code>: if <code>txA</code> lists unique key <code>X</code> strictly before <code>Y</code> while <code>txB</code> lists <code>Y</code> strictly before <code>X</code>, record an AB-BA risk <code>{ txA: txA.txId, txB: txB.txId, pair: [X, Y].sort() }</code>.</li>
  <li>Deduplicate risks per <code>(txA, txB, pair[0], pair[1])</code> and sort risks by <code>txA</code>, then <code>txB</code>, then <code>pair[0]</code>, then <code>pair[1]</code>.</li>
  <li>Produce <code>orderedTransactions</code> where each item has <code>{ txId, orderedLockKeys }</code> with deduplicated keys sorted lexicographically (standard JS code-unit order <code>a &lt; b ? -1 : a &gt; b ? 1 : 0</code>).</li>
  <li>Return <code>{ deadlockFree: true, orderedTransactions, rawDeadlockRisks }</code>.</li>
</ul>
<h4>Example</h4>
<pre><code>orderLocksDeterministically([
  { txId: 'TX1', lockKeys: ['ACC-B', 'ACC-A'] },
  { txId: 'TX2', lockKeys: ['ACC-A', 'ACC-B'] }
]);
// Both emit ['ACC-A', 'ACC-B']; rawDeadlockRisks flags TX1/TX2 on ['ACC-A', 'ACC-B']</code></pre>`,
        functionName: 'orderLocksDeterministically',
        starterCode: `/**
 * Detects raw AB-BA deadlock inversions and emits globally canonicalized lock orders.
 * @param {Array<{ txId: string, lockKeys: string[] }>} transactions
 * @returns {{ deadlockFree: boolean, orderedTransactions: Array, rawDeadlockRisks: Array }}
 */
function orderLocksDeterministically(transactions) {
  // Implement deadlock risk detection and deterministic lock sorting
}`,
        referenceSolution: `function orderLocksDeterministically(transactions) {
  const txs = transactions || [];

  const getFirstPositions = (keys) => {
    const pos = new Map();
    for (let i = 0; i < (keys || []).length; i++) {
      if (!pos.has(keys[i])) pos.set(keys[i], i);
    }
    return pos;
  };

  const posMaps = txs.map(t => getFirstPositions(t.lockKeys));
  const riskMap = new Map();

  for (let i = 0; i < txs.length; i++) {
    for (let j = i + 1; j < txs.length; j++) {
      const mapA = posMaps[i];
      const mapB = posMaps[j];
      const common = Array.from(mapA.keys()).filter(k => mapB.has(k));

      for (let a = 0; a < common.length; a++) {
        for (let b = a + 1; b < common.length; b++) {
          const x = common[a];
          const y = common[b];
          const orderA = mapA.get(x) < mapA.get(y);
          const orderB = mapB.get(x) < mapB.get(y);
          if (orderA !== orderB) {
            const pair = [x, y].sort();
            const rKey = \`\${txs[i].txId}||\${txs[j].txId}||\${pair[0]}||\${pair[1]}\`;
            riskMap.set(rKey, { txA: txs[i].txId, txB: txs[j].txId, pair });
          }
        }
      }
    }
  }

  const rawDeadlockRisks = Array.from(riskMap.values()).sort((r1, r2) => {
    if (r1.txA !== r2.txA) return r1.txA < r2.txA ? -1 : 1;
    if (r1.txB !== r2.txB) return r1.txB < r2.txB ? -1 : 1;
    if (r1.pair[0] !== r2.pair[0]) return r1.pair[0] < r2.pair[0] ? -1 : 1;
    return r1.pair[1] < r2.pair[1] ? -1 : r1.pair[1] > r2.pair[1] ? 1 : 0;
  });

  const orderedTransactions = txs.map(t => ({
    txId: t.txId,
    orderedLockKeys: Array.from(new Set(t.lockKeys || [])).sort()
  }));

  return {
    deadlockFree: true,
    orderedTransactions,
    rawDeadlockRisks
  };
}`,
        hints: [
          'Map each key in a transaction to its first index so duplicates like <code>[\'A\', \'B\', \'A\']</code> do not produce false self-inversions.',
          'Compare all unordered pairs <code>(x, y)</code> shared between two transactions: whenever <code>(posA[x] &lt; posA[y]) !== (posB[x] &lt; posB[y])</code>, an AB-BA circular wait exists in the raw plan.'
        ],
        tests: [
          {
            description: 'Flags AB-BA inversion across concurrent transfers and emits identical canonical lock order',
            input: [[
              { txId: 'TX-1', lockKeys: ['ACC-200', 'ACC-100', 'ACC-200'] },
              { txId: 'TX-2', lockKeys: ['ACC-100', 'ACC-200'] }
            ]],
            expected: {
              deadlockFree: true,
              orderedTransactions: [
                { txId: 'TX-1', orderedLockKeys: ['ACC-100', 'ACC-200'] },
                { txId: 'TX-2', orderedLockKeys: ['ACC-100', 'ACC-200'] }
              ],
              rawDeadlockRisks: [
                { txA: 'TX-1', txB: 'TX-2', pair: ['ACC-100', 'ACC-200'] }
              ]
            }
          },
          {
            description: 'Reports zero raw risks when transactions already obey canonical lock order',
            input: [[
              { txId: 'TX-A', lockKeys: ['ACC-1', 'ACC-2', 'ACC-3'] },
              { txId: 'TX-B', lockKeys: ['ACC-1', 'ACC-3'] }
            ]],
            expected: {
              deadlockFree: true,
              orderedTransactions: [
                { txId: 'TX-A', orderedLockKeys: ['ACC-1', 'ACC-2', 'ACC-3'] },
                { txId: 'TX-B', orderedLockKeys: ['ACC-1', 'ACC-3'] }
              ],
              rawDeadlockRisks: []
            }
          },
          {
            description: 'Handles empty transaction list',
            input: [[]],
            expected: {
              deadlockFree: true,
              orderedTransactions: [],
              rawDeadlockRisks: []
            }
          }
        ]
      },
      {
        id: 'mx-23',
        title: 'Distributed Scheduled Event Leader Election & Lease Lock',
        tier: 'Tier 3: Custom Java Actions & Concurrency Internals',
        difficulty: 'Hard',
        xp: 240,
        conceptExplanation: `<h4>Preventing Split-Brain Cron Execution Across Clustered Mendix Nodes</h4>
<p>In horizontally scaled Mendix Kubernetes/Cloud Foundry deployments (3+ application pods), cluster-wide jobs or external polling hooks can suffer <strong>split-brain</strong> duplicate execution if Pod A pauses for a 15-second JVM Stop-The-World GC pause while Pod B takes over.</p>
<ul>
  <li><strong>Fencing Tokens &amp; Leases:</strong> A database-backed lease record stores <code>{ ownerPod, expiresAt, fencingToken }</code>. Whenever a new pod acquires an expired lease, <code>fencingToken</code> increments monotonically. Downstream storage/brokers reject stale writes carrying an older <code>fencingToken</code>—preventing zombie pods waking from GC pauses from corrupting state.</li>
</ul>`,
        mendixRosetta: {
          title: 'Mendix Cluster Lease Entity vs. Redis Redlock / etcd Fencing Leases',
          explanation: 'Using an atomic PostgreSQL conditional UPDATE with an incrementing fencingToken for Mendix multi-instance scheduled jobs solves the same split-brain zombie problem as etcd/ZooKeeper distributed locks with monotonically increasing zxid fencing tokens.'
        },
        interviewQuestion: {
          targetFirms: 'UBS / Siemens Cloud Platform / Emirates NBD',
          question: 'Suppose your Mendix cluster uses a custom database lock row with an expiry timestamp for a daily settlement batch. Pod 1 acquires the lock, experiences a 40-second JVM GC freeze so the lock expires, and Pod 2 takes over. When Pod 1 wakes up, how do you stop Pod 1 from corrupting Pod 2\'s settlement?',
          whatInterviewerExpects: 'Explaining monotonic fencing tokens (incremented on every fresh acquisition and validated on every downstream commit/API write) rather than relying solely on client-side wall clocks or boolean IsLocked flags.',
          trapToAvoid: 'Assuming checking "isLockHeld" at the start of the microflow is sufficient without fencing downstream commits.',
          modelAnswer: '<p>A time-based lease alone cannot protect against a paused zombie node waking up after expiry. The enterprise safeguard is a <strong>monotonic fencing token</strong> stored on the cluster lease row: each fresh acquisition atomically increments <code>fencingToken</code> (via SQL <code>UPDATE ... SET owner = ?, expiresAt = ?, fencingToken = fencingToken + 1 WHERE expiresAt &lt;= ?</code>). Every downstream write checks <code>WHERE lastFencingToken &lt;= $myToken</code> (or passes the token to the storage engine), guaranteeing any awakened zombie pod carrying an older token is rejected.</p>'
        },
        beginnerGuide: "<h4>What Is Split-Brain Leader Election in Horizontal Mendix Clusters?</h4>\n      <p>Suppose you scale your Mendix app to 3 Kubernetes pods so users get fast responses. If all 3 pods run the same \"Daily Settlement Scheduled Event\" at midnight—or if Pod 1 grabs a lease lock, freezes for 40 seconds during Java Garbage Collection, and Pod 2 takes over—<strong>both Pod 1 and Pod 2 could settle the same trades twice!</strong></p>\n      <h4>What Breaks in Monolithic Mendix Apps?</h4>\n      <ul>\n        <li><strong>Clock Skew &amp; GC Pauses:</strong> A simple database flag <code>isRunning = true</code> gets stuck forever if Pod 1 crashes, while a naive expiry timestamp lets a paused zombie Pod 1 wake up and keep writing after Pod 2 took over!</li>\n        <li><strong>Missing Fencing Tokens:</strong> Without a monotonically increasing <code>fencingToken</code> checked on downstream writes, zombie Pod 1 overwrites Pod 2's fresh work.</li>\n      </ul>\n      <h4>Step-by-Step Mental Model</h4>\n      <ol>\n        <li><strong>Acquire or Renew Lease:</strong> A candidate pod can acquire the lease only if none exists, the existing lease has expired (<code>nowMs &gt;= expiresAt</code>), or it is already the active owner renewing its own lease.</li>\n        <li><strong>Advance Monotonic Fencing Token:</strong> Every fresh acquisition increments <code>fencingToken</code> (1 &rarr; 2 &rarr; 3); renewals by the current owner keep the same token.</li>\n        <li><strong>Fence Downstream Writes:</strong> Every DB/API write checks <code>incomingToken &gt;= highestSeenToken</code>—blocking stale zombie pods automatically!</li>\n      </ol>",
        mendixComparison: {
          inMendix: "Mendix Cloud handles single-node Scheduled Event leadership on the cluster leader, but custom multi-pod Scheduled Events or Kubernetes deployments often need an explicit DB lease entity with atomic <code>UPDATE ... WHERE expires_at &lt; now</code> + fencing tokens.",
          inFullStack: "Distributed systems use <strong>etcd</strong>, <strong>ZooKeeper</strong>, or <strong>Redis Redlock</strong> paired with monotonic fencing tokens passed to storage engines.",
          mentalBridge: "<code>acquireClusterLease()</code> and fencing-token validation bring formal distributed-systems safety (Martin Kleppmann's fencing pattern) directly into Mendix cluster jobs."
        },
        realtimeExample: {
          title: "Fenced Multi-Pod Settlement Coordinator in NexusTrade",
          scenario: "Pod-A holds Lease Token 7, stalls for 45 seconds in a JVM Full GC, and Pod-B acquires Lease Token 8 after expiry. When Pod-A wakes up and attempts to commit a settlement batch with Token 7, the storage gate rejects the stale zombie token.",
          code: "// Lease Acquisition + Zombie Fencing Check\nconst podB = acquireClusterLease(\n  { ownerPod: 'pod-a', expiresAt: 10000, fencingToken: 7 },\n  'pod-b',\n  12000, // Lease expired!\n  30000\n);\n// podB.lease => { ownerPod: 'pod-b', expiresAt: 42000, fencingToken: 8 }\n// Downstream storage rejects any write from pod-a still carrying fencingToken 7 < 8!",
          walkthrough: "Notice that when <code>pod-b</code> takes over after expiry, <code>fencingToken</code> increments from <code>7</code> to <code>8</code>. Any late write from zombie <code>pod-a</code> carrying token <code>7</code> fails the monotonic check cleanly."
        },
        interviewQuestions: [
          {
            targetFirms: "UBS / Siemens Cloud Platform / Emirates NBD",
            question: "Suppose your Mendix cluster uses a custom database lock row with an expiry timestamp for a daily settlement batch. Pod 1 acquires the lock, experiences a 40-second JVM GC freeze so the lock expires, and Pod 2 takes over. When Pod 1 wakes up, how do you stop Pod 1 from corrupting Pod 2's settlement?",
            whatInterviewerExpects: "Explaining monotonic fencing tokens (incremented on every fresh acquisition and validated on every downstream commit/API write) rather than relying solely on client-side wall clocks or boolean IsLocked flags.",
            trapToAvoid: "Assuming checking \"isLockHeld\" at the start of the microflow is sufficient without fencing downstream commits.",
            modelAnswer: "<p>A time-based lease alone cannot protect against a paused zombie node waking up after expiry. The enterprise safeguard is a <strong>monotonic fencing token</strong> stored on the cluster lease row: each fresh acquisition atomically increments <code>fencingToken</code> (via SQL <code>UPDATE ... SET owner = ?, expiresAt = ?, fencingToken = fencingToken + 1 WHERE expiresAt &lt;= ?</code>). Every downstream write checks <code>WHERE lastFencingToken &lt;= $myToken</code> (or passes the token to the storage engine), guaranteeing any awakened zombie pod carrying an older token is rejected.</p>"
          },
          {
            targetFirms: "Google / Amazon / Mendix Cloud Architecture",
            question: "Why does a fencing token fail to protect you if you ONLY check it in application memory instead of on the downstream database/storage server?",
            whatInterviewerExpects: "The zombie pod has stale memory! Only the shared database/storage layer (e.g. WHERE last_fencing_token <= $token) holds the authoritative highest token across all pods.",
            trapToAvoid: "Checking the fencing token only inside an if-statement in the Mendix pod before calling the DB.",
            modelAnswer: "<p>A paused pod cannot know that another pod took over while it was frozen in GC—if you check the token in local JVM memory right before calling the DB, the check passes right before the GC pause strikes! The storage server itself (PostgreSQL <code>UPDATE ... WHERE last_token &lt;= $token</code>) must enforce monotonicity atomically at write time.</p>"
          },
          {
            targetFirms: "ING / ABN AMRO",
            question: "What happens in Mendix if you use an un-leased Scheduled Event with Overlap = Skip on a multi-instance Kubernetes cluster without Mendix built-in cluster leader routing?",
            whatInterviewerExpects: "Overlap=Skip only prevents overlap on the SAME JVM instance; without cluster leader election or a distributed DB lease, every pod executes the Scheduled Event concurrently.",
            trapToAvoid: "Thinking Mendix Studio Pro \"On error / overlap\" checkboxes synchronize across multiple containers automatically.",
            modelAnswer: "<p>A Scheduled Event's local overlap configuration only tracks execution state inside a single JVM unless the Mendix cluster runtime designates a single cluster leader. In custom multi-pod deployments or parallel Task Queue triggers, you need an atomic database lease row (or Mendix cluster leader configuration) to guarantee single-leader execution.</p>"
          }
        ],
        problemStatement: `<p>Implement <code>acquireClusterLease(currentLease, candidatePodId, nowMs, leaseDurationMs)</code> to enforce atomic lease acquisition, owner renewal, and monotonic fencing tokens.</p>
<h4>Parameters</h4>
<ul>
  <li><code>currentLease</code>: <code>null</code> or <code>{ ownerPod: string, expiresAt: number, fencingToken: number }</code>.</li>
  <li><code>candidatePodId</code>: ID of requesting Mendix cluster pod.</li>
  <li><code>nowMs</code>: Current epoch milliseconds.</li>
  <li><code>leaseDurationMs</code>: Lease TTL in milliseconds.</li>
</ul>
<h4>Rules</h4>
<ul>
  <li>If <code>currentLease === null</code> or <code>nowMs &gt;= currentLease.expiresAt</code>: grant a fresh lease with <code>fencingToken = currentLease ? currentLease.fencingToken + 1 : 1</code>, <code>expiresAt: nowMs + leaseDurationMs</code>, <code>action: 'ACQUIRED'</code>, <code>acquired: true</code>.</li>
  <li>Else if <code>currentLease.ownerPod === candidatePodId</code>: renew the lease extending <code>expiresAt: nowMs + leaseDurationMs</code> while keeping the <strong>same</strong> <code>fencingToken</code>, <code>action: 'RENEWED'</code>, <code>acquired: true</code>.</li>
  <li>Else (live lease held by another pod): reject with <code>acquired: false</code>, <code>action: 'HELD_BY_PEER'</code>, and an unmutated copy of <code>currentLease</code>.</li>
</ul>
<h4>Example</h4>
<pre><code>acquireClusterLease(
  { ownerPod: 'pod-1', expiresAt: 1000, fencingToken: 4 },
  'pod-2',
  1200,
  5000
);
// { acquired: true, action: 'ACQUIRED', lease: { ownerPod: 'pod-2', expiresAt: 6200, fencingToken: 5 } }</code></pre>`,
        functionName: 'acquireClusterLease',
        starterCode: `/**
 * Manages distributed cluster lease acquisition, renewal, and monotonic fencing tokens.
 * @param {{ ownerPod: string, expiresAt: number, fencingToken: number }|null} currentLease
 * @param {string} candidatePodId
 * @param {number} nowMs
 * @param {number} leaseDurationMs
 * @returns {{ acquired: boolean, action: 'ACQUIRED'|'RENEWED'|'HELD_BY_PEER', lease: Object }}
 */
function acquireClusterLease(currentLease, candidatePodId, nowMs, leaseDurationMs) {
  // Implement cluster lease & fencing token logic
}`,
        referenceSolution: `function acquireClusterLease(currentLease, candidatePodId, nowMs, leaseDurationMs) {
  if (!currentLease || nowMs >= currentLease.expiresAt) {
    const nextToken = currentLease ? currentLease.fencingToken + 1 : 1;
    return {
      acquired: true,
      action: 'ACQUIRED',
      lease: {
        ownerPod: candidatePodId,
        expiresAt: nowMs + leaseDurationMs,
        fencingToken: nextToken
      }
    };
  }

  if (currentLease.ownerPod === candidatePodId) {
    return {
      acquired: true,
      action: 'RENEWED',
      lease: {
        ownerPod: candidatePodId,
        expiresAt: nowMs + leaseDurationMs,
        fencingToken: currentLease.fencingToken
      }
    };
  }

  return {
    acquired: false,
    action: 'HELD_BY_PEER',
    lease: { ...currentLease }
  };
}`,
        hints: [
          'Check expiration (<code>nowMs &gt;= currentLease.expiresAt</code>) before checking <code>ownerPod</code>—if the owner\'s own lease already expired, re-acquiring must bump the <code>fencingToken</code>!',
          'Renewal by an active owner extends <code>expiresAt</code> without incrementing <code>fencingToken</code>.'
        ],
        tests: [
          {
            description: 'Initializes fencingToken at 1 when no lease exists',
            input: [null, 'pod-a', 1000, 30000],
            expected: {
              acquired: true,
              action: 'ACQUIRED',
              lease: { ownerPod: 'pod-a', expiresAt: 31000, fencingToken: 1 }
            }
          },
          {
            description: 'Renews live lease for same owner without changing fencingToken',
            input: [{ ownerPod: 'pod-a', expiresAt: 31000, fencingToken: 3 }, 'pod-a', 20000, 30000],
            expected: {
              acquired: true,
              action: 'RENEWED',
              lease: { ownerPod: 'pod-a', expiresAt: 50000, fencingToken: 3 }
            }
          },
          {
            description: 'Rejects peer takeover while lease is live',
            input: [{ ownerPod: 'pod-a', expiresAt: 31000, fencingToken: 3 }, 'pod-b', 25000, 30000],
            expected: {
              acquired: false,
              action: 'HELD_BY_PEER',
              lease: { ownerPod: 'pod-a', expiresAt: 31000, fencingToken: 3 }
            }
          },
          {
            description: 'Transfers expired lease and increments fencingToken monotonically',
            input: [{ ownerPod: 'pod-a', expiresAt: 31000, fencingToken: 3 }, 'pod-b', 31000, 30000],
            expected: {
              acquired: true,
              action: 'ACQUIRED',
              lease: { ownerPod: 'pod-b', expiresAt: 61000, fencingToken: 4 }
            }
          }
        ]
      },
      {
        id: 'mx-24',
        title: 'Idempotent Webhook & Event Deduplication Ledger',
        tier: 'Tier 3: Custom Java Actions & Concurrency Internals',
        difficulty: 'Hard',
        xp: 240,
        conceptExplanation: `<h4>Idempotency Keys Under At-Least-Once Webhook Delivery</h4>
<p>Payment rails, SWIFT gateways, and Kafka consumers guarantee <em>at-least-once</em> delivery—meaning Mendix Published REST endpoints and RequestHandlers routinely receive duplicate HTTP POSTs whenever transient timeouts occur.</p>
<ul>
  <li><strong>Unique Constraint + Payload Hash:</strong> Persist an <code>IdempotencyRecord</code> keyed by <code>eventId</code> (backed by a DB unique index!) storing <code>payloadHash</code> and the serialized <code>response</code>.</li>
  <li><strong>Three Exact Outcomes:</strong> New event &rarr; process &amp; return <code>201</code>; Duplicate with identical <code>payloadHash</code> &rarr; return cached response (200) without re-running side effects; Duplicate <code>eventId</code> with a <em>mutated</em> <code>payloadHash</code> &rarr; reject with <code>409 Conflict</code> to prevent key-reuse spoofing.</li>
</ul>`,
        mendixRosetta: {
          title: 'Mendix Unique-Indexed Idempotency Entity vs. Stripe / Redis Idempotency Middleware',
          explanation: 'Storing an IdempotencyKey entity with a database Unique Index inside the same Mendix ACID transaction as the trade update replicates Stripe-style idempotency keys in PostgreSQL/Redis—preventing double-settlements on network retries.'
        },
        interviewQuestion: {
          targetFirms: 'Stripe / Adyen / JPMorgan Payments Architecture',
          question: 'A Mendix Published REST endpoint processes trade settlements. Why does checking "Retrieve IdempotencyKey by EventId -> if empty, create it" in a microflow still suffer a race condition under simultaneous duplicate retries, and how do you fix it?',
          whatInterviewerExpects: 'Identifying the Check-Then-Act TOCTOU race condition between two concurrent requests both seeing empty, and fixing it with a database-level Unique Validation / Unique Index constraint on EventId (plus payload hash comparison for 409 conflict detection).',
          trapToAvoid: 'Relying purely on an XPath Retrieve check before Insert without a database UNIQUE constraint.',
          modelAnswer: '<p>A microflow <em>Retrieve then Create</em> suffers a classic Check-Then-Act (TOCTOU) race: two simultaneous retries both execute the <code>SELECT</code> before either commits, both see zero rows, and both execute the settlement! The fix is enforcing a <strong>database-level Unique Validation</strong> on <code>EventId</code> (inserted inside the same ACID transaction as the business update), catching the unique-constraint exception safely to replay the stored response—or returning <code>409 Conflict</code> if the retry\'s payload hash differs.</p>'
        },
        beginnerGuide: "<h4>What Is an Idempotent Webhook Ledger?</h4>\n      <p>Networks fail! If Stripe, Kafka, or an exchange sends a <code>TRADE_SETTLED</code> webhook to Mendix and the HTTP acknowledgment times out, the sender automatically retries 3 seconds later. Without <strong>Idempotency</strong>, your Mendix microflow processes the same trade twice and double-credits the account!</p>\n      <h4>What Breaks in Monolithic Mendix Apps?</h4>\n      <ul>\n        <li><strong>Check-Then-Insert Race Condition:</strong> Doing <em>\"Retrieve IdempotencyKey by EventId -> if empty, create it\"</em> fails when two identical webhooks arrive 2 milliseconds apart—both retrieves return empty, and both process the settlement!</li>\n        <li><strong>Payload Mismatch Attacks:</strong> A broken producer or attacker might reuse the same <code>eventId</code> with a completely different dollar amount—you must catch payload hash mismatches!</li>\n      </ul>\n      <h4>Step-by-Step Mental Model</h4>\n      <ol>\n        <li><strong>Purge Expired Keys:</strong> Prune TTL-expired keys lazily (or via scheduled sweep) so the ledger stays bounded.</li>\n        <li><strong>Enforce Unique Constraint + Hash Check:</strong> Look up <code>eventId</code> inside an atomic constraint: if unseen, record <code>{ payloadHash, result, expiresAt }</code> and execute once.</li>\n        <li><strong>Replay vs Conflict:</strong> If seen with the <em>same</em> <code>payloadHash</code>, return the cached original result (<code>REPLAYED_DUPLICATE</code>); if seen with a <em>different</em> <code>payloadHash</code>, reject as <code>409 IDEMPOTENCY_CONFLICT</code>!</li>\n      </ol>",
        mendixComparison: {
          inMendix: "Enforced by adding a database <strong>Unique Validation / Unique Index</strong> on <code>IdempotencyRecord.EventId</code> and inserting it inside the exact same transaction as the trade update (catching unique-constraint violation cleanly).",
          inFullStack: "In Node.js/Stripe-style APIs, an <code>Idempotency-Key</code> header is locked atomically via PostgreSQL <code>INSERT ... ON CONFLICT DO NOTHING</code> or Redis <code>SET NX EX</code>, returning cached responses on exact retries.",
          mentalBridge: "<code>processIdempotentEvent()</code> enforces the exact Stripe idempotency state machine: <code>PROCESSED_NEW</code>, <code>REPLAYED_DUPLICATE</code>, or <code>CONFLICT_PAYLOAD_MISMATCH</code>."
        },
        realtimeExample: {
          title: "NexusTrade Double-Settlement Shield on Clearinghouse Retries",
          scenario: "A clearinghouse retries a TradeSettled webhook after a transient load-balancer 504. The idempotency ledger detects the matching eventId + payloadHash and replays the original settlement receipt without re-crediting balances.",
          code: "// Idempotent Webhook Processor\nconst first = processIdempotentEvent(ledger, { eventId: 'evt-77', payloadHash: 'sha256-abc', payload: { amount: 10000 } }, 86400000, now);\n// first.status === 'PROCESSED_NEW'\n\nconst retry = processIdempotentEvent(first.nextLedger, { eventId: 'evt-77', payloadHash: 'sha256-abc', payload: { amount: 10000 } }, 86400000, now + 3000);\n// retry.status === 'REPLAYED_DUPLICATE', retry.replayed === true",
          walkthrough: "On the retry 3 seconds later, <code>processIdempotentEvent()</code> finds <code>evt-77</code> with matching <code>payloadHash</code> and immediately replays the stored response. If the caller alters the amount while reusing <code>evt-77</code>, it returns <code>CONFLICT_PAYLOAD_MISMATCH</code>."
        },
        interviewQuestions: [
          {
            targetFirms: "Stripe / Adyen / JPMorgan Payments Architecture",
            question: "A Mendix Published REST endpoint processes trade settlements. Why does checking \"Retrieve IdempotencyKey by EventId -> if empty, create it\" in a microflow still suffer a race condition under simultaneous duplicate retries, and how do you fix it?",
            whatInterviewerExpects: "Identifying the Check-Then-Act TOCTOU race condition between two concurrent requests both seeing empty, and fixing it with a database-level Unique Validation / Unique Index constraint on EventId (plus payload hash comparison for 409 conflict detection).",
            trapToAvoid: "Relying purely on an XPath Retrieve check before Insert without a database UNIQUE constraint.",
            modelAnswer: "<p>A microflow <em>Retrieve then Create</em> suffers a classic Check-Then-Act (TOCTOU) race: two simultaneous retries both execute the <code>SELECT</code> before either commits, both see zero rows, and both execute the settlement! The fix is enforcing a <strong>database-level Unique Validation</strong> on <code>EventId</code> (inserted inside the same ACID transaction as the business update), catching the unique-constraint exception safely to replay the stored response—or returning <code>409 Conflict</code> if the retry's payload hash differs.</p>"
          },
          {
            targetFirms: "Stripe / JPMorgan / Adyen",
            question: "Why must the IdempotencyRecord insert live inside the SAME database transaction as the Trade balance update rather than in an external Redis cache?",
            whatInterviewerExpects: "If Redis succeeds and PostgreSQL crashes (or vice versa), you suffer a dual-write split-brain; sharing the PostgreSQL ACID transaction makes deduplication and business mutation atomic.",
            trapToAvoid: "Saying Redis SET NX alone guarantees zero partial failure with PostgreSQL writes.",
            modelAnswer: "<p>If you write the idempotency key to Redis first and then PostgreSQL crashes, future retries get falsely rejected as duplicates even though the trade never saved! Conversely, if PostgreSQL commits first and Redis fails, retries double-process the trade. Inserting the unique-indexed <code>IdempotencyRecord</code> inside the same PostgreSQL ACID transaction as the trade update guarantees all-or-nothing consistency.</p>"
          },
          {
            targetFirms: "Deloitte / Capgemini",
            question: "How do you handle the Unique Index violation cleanly in Mendix when two concurrent retries race to insert the same EventId?",
            whatInterviewerExpects: "Set a database unique validation/index on EventId; catch the uniqueness exception cleanly (custom error handling with rollback), then query and return the winning transaction's stored response.",
            trapToAvoid: "Relying only on a microflow Retrieve-check without a database unique index.",
            modelAnswer: "<p>A microflow <em>Retrieve then Create</em> check has a Time-of-Check-to-Time-of-Use race window. Putting a database Unique Index on <code>EventId</code> lets PostgreSQL arbitrate the race: one thread commits, the losing duplicate hits a unique-constraint violation, rolls back cleanly, and reads the winning record's cached result.</p>"
          }
        ],
        problemStatement: `<p>Implement <code>processIdempotentEvent(ledger, incomingEvent, ttlMs, nowMs)</code> to purge expired keys and enforce strict idempotent deduplication with conflict detection.</p>
<h4>Parameters</h4>
<ul>
  <li><code>ledger</code>: Object mapping <code>eventId -&gt; { payloadHash: string, response: any, expiresAt: number }</code>.</li>
  <li><code>incomingEvent</code>: <code>{ eventId: string, payloadHash: string, computedResponse: any }</code>.</li>
  <li><code>ttlMs</code>: Entry time-to-live in milliseconds.</li>
  <li><code>nowMs</code>: Current epoch milliseconds.</li>
</ul>
<h4>Rules</h4>
<ul>
  <li>Create a fresh <code>nextLedger</code> omitting any expired entry where <code>entry.expiresAt &lt;= nowMs</code> (never mutate input <code>ledger</code>).</li>
  <li>If <code>incomingEvent.eventId</code> exists in <code>nextLedger</code>:
    <ul>
      <li>If <code>payloadHash</code> matches: return <code>{ outcome: 'DUPLICATE_REPLAY', httpStatus: 200, response: existing.response, nextLedger }</code>.</li>
      <li>If <code>payloadHash</code> differs: return <code>{ outcome: 'PAYLOAD_CONFLICT', httpStatus: 409, response: { error: 'Idempotency key reused with different payload' }, nextLedger }</code>.</li>
    </ul>
  </li>
  <li>Otherwise store <code>{ payloadHash: incomingEvent.payloadHash, response: incomingEvent.computedResponse, expiresAt: nowMs + ttlMs }</code> in <code>nextLedger</code> and return <code>{ outcome: 'PROCESSED_NEW', httpStatus: 201, response: incomingEvent.computedResponse, nextLedger }</code>.</li>
</ul>
<h4>Example</h4>
<pre><code>processIdempotentEvent(
  { 'evt-1': { payloadHash: 'h1', response: { settled: true }, expiresAt: 5000 } },
  { eventId: 'evt-1', payloadHash: 'h1', computedResponse: { settled: true } },
  1000,
  2000
);
// outcome: 'DUPLICATE_REPLAY', httpStatus: 200</code></pre>`,
        functionName: 'processIdempotentEvent',
        starterCode: `/**
 * Enforces idempotent webhook processing with TTL eviction and payload-hash conflict detection.
 * @param {Object} ledger
 * @param {{ eventId: string, payloadHash: string, computedResponse: any }} incomingEvent
 * @param {number} ttlMs
 * @param {number} nowMs
 * @returns {{ outcome: string, httpStatus: number, response: any, nextLedger: Object }}
 */
function processIdempotentEvent(ledger, incomingEvent, ttlMs, nowMs) {
  // Implement idempotency ledger evaluation
}`,
        referenceSolution: `function processIdempotentEvent(ledger, incomingEvent, ttlMs, nowMs) {
  const nextLedger = {};
  for (const key of Object.keys(ledger || {})) {
    const entry = ledger[key];
    if (entry && entry.expiresAt > nowMs) {
      nextLedger[key] = { ...entry };
    }
  }

  const existing = Object.prototype.hasOwnProperty.call(nextLedger, incomingEvent.eventId)
    ? nextLedger[incomingEvent.eventId]
    : null;

  if (existing) {
    if (existing.payloadHash === incomingEvent.payloadHash) {
      return {
        outcome: 'DUPLICATE_REPLAY',
        httpStatus: 200,
        response: existing.response,
        nextLedger
      };
    }
    return {
      outcome: 'PAYLOAD_CONFLICT',
      httpStatus: 409,
      response: { error: 'Idempotency key reused with different payload' },
      nextLedger
    };
  }

  nextLedger[incomingEvent.eventId] = {
    payloadHash: incomingEvent.payloadHash,
    response: incomingEvent.computedResponse,
    expiresAt: nowMs + ttlMs
  };

  return {
    outcome: 'PROCESSED_NEW',
    httpStatus: 201,
    response: incomingEvent.computedResponse,
    nextLedger
  };
}`,
        hints: [
          'Evict expired entries (<code>entry.expiresAt &lt;= nowMs</code>) into a brand-new <code>nextLedger</code> object first so an expired key can be legitimately reprocessed as new.',
          'Never return <code>incomingEvent.computedResponse</code> on a <code>DUPLICATE_REPLAY</code>—always return the cached <code>existing.response</code> stored in the ledger.'
        ],
        tests: [
          {
            description: 'Processes new event, sets expiry, and preserves existing live entries',
            input: [
              { 'evt-old': { payloadHash: 'x', response: { ok: true }, expiresAt: 1000 } },
              { eventId: 'evt-new', payloadHash: 'h99', computedResponse: { tx: 'TX-99' } },
              60000,
              2000
            ],
            expected: {
              outcome: 'PROCESSED_NEW',
              httpStatus: 201,
              response: { tx: 'TX-99' },
              nextLedger: {
                'evt-new': { payloadHash: 'h99', response: { tx: 'TX-99' }, expiresAt: 62000 }
              }
            }
          },
          {
            description: 'Replays cached response on duplicate eventId with matching payloadHash',
            input: [
              { 'evt-1': { payloadHash: 'abc', response: { cached: 'OK-1' }, expiresAt: 10000 } },
              { eventId: 'evt-1', payloadHash: 'abc', computedResponse: { cached: 'SHOULD_NOT_REPLACE' } },
              5000,
              5000
            ],
            expected: {
              outcome: 'DUPLICATE_REPLAY',
              httpStatus: 200,
              response: { cached: 'OK-1' },
              nextLedger: {
                'evt-1': { payloadHash: 'abc', response: { cached: 'OK-1' }, expiresAt: 10000 }
              }
            }
          },
          {
            description: 'Returns 409 PAYLOAD_CONFLICT when same eventId arrives with different payloadHash',
            input: [
              { 'evt-1': { payloadHash: 'hash-A', response: { ok: true }, expiresAt: 10000 } },
              { eventId: 'evt-1', payloadHash: 'hash-B', computedResponse: { ok: false } },
              5000,
              4000
            ],
            expected: {
              outcome: 'PAYLOAD_CONFLICT',
              httpStatus: 409,
              response: { error: 'Idempotency key reused with different payload' },
              nextLedger: {
                'evt-1': { payloadHash: 'hash-A', response: { ok: true }, expiresAt: 10000 }
              }
            }
          }
        ]
      },
      {
        id: 'mx-25',
        title: 'Mendix Object Batch Commit Chunk Size Auto-Tuner',
        tier: 'Tier 3: Custom Java Actions & Concurrency Internals',
        difficulty: 'Hard',
        xp: 250,
        conceptExplanation: `<h4>Heap-Aware Commit Windowing for Heterogeneous <code>IMendixObject</code> Batches</h4>
<p>Calling <code>Core.commit(context, objectList)</code> with a hardcoded chunk size of 1,000 rows works well for tiny 100-byte lookup items, but collapses into GC pauses when objects carry 40KB embedded JSON audit snapshots or binary metadata.</p>
<ul>
  <li><strong>Dual-Constraint Batch Packing:</strong> Production Java committers constrain each commit list simultaneously by <em>both</em> <code>maxRowsPerBatch</code> (limiting PostgreSQL statement parameter/lock width) and <code>maxHeapBudgetBytes</code> (bounding JVM OldGen allocation per transaction).</li>
</ul>`,
        mendixRosetta: {
          title: 'Mendix Heap-Budgeted Core.commit() vs. Kafka Producer max.request.size Batching',
          explanation: 'Just as Kafka producers bound batches by both batch.size (bytes) and linger/count limits—isolating oversized payloads—a heap-budgeted Mendix batch committer protects JVM containers from sudden multi-megabyte commit spikes.'
        },
        interviewQuestion: {
          targetFirms: 'Siemens Digital / Accenture / Deloitte Cloud',
          question: 'Why might a Mendix commit batch size of 1,000 work cleanly in QA for a TradeHeader table yet trigger container OOM crashes in Production?',
          whatInterviewerExpects: 'Recognizing heterogeneous attribute/string sizes per row in production (e.g., variable-length JSON/XML text attributes), long-running context retention, and solving it via byte-budgeted dynamic batch sizing plus isolating oversized objects.',
          trapToAvoid: 'Claiming a static batch size of 500 or 1,000 is universally optimal regardless of row payload size.',
          modelAnswer: '<p>Row count alone ignores payload variance: in QA, synthetic records have short strings, whereas production rows can contain 50KB–200KB audit payloads, pushing a 1,000-row <code>Core.commit()</code> list plus its JDBC parameter buffers well past heap limits. A resilient batcher tracks estimated bytes per <code>IMendixObject</code>, flushing whenever either <code>maxRowsPerBatch</code> or <code>maxHeapBudgetBytes</code> is reached, and isolating unusually huge objects into single-item commits.</p>'
        },
        beginnerGuide: "<h4>Why Fixed Row-Count Batches Still Crash in Production</h4>\n      <p>Suppose you set your Mendix commit batch size to <code>1,000</code> rows. In QA, each test record is 500 bytes (total = 500KB), so everything flies! In Production, half the TradeAudit records contain 150KB raw XML compliance payloads—so 1,000 rows suddenly equals <strong>150MB in a single batch</strong>, blowing up your container RAM!</p>\n      <h4>What Breaks in Monolithic Mendix Apps?</h4>\n      <ul>\n        <li><strong>QA-to-Production OOM Surprise:</strong> Fixed row limits ignore variable-length text/JSON attributes in production data.</li>\n        <li><strong>Head-of-Line Batch Stalls:</strong> One giant 5MB payload mixed into a normal batch forces the whole chunk over memory limits unless isolated.</li>\n      </ul>\n      <h4>Step-by-Step Mental Model</h4>\n      <ol>\n        <li><strong>Isolate Oversized Records:</strong> Any single record larger than <code>maxHeapBudgetBytes</code> gets isolated immediately as its own solo commit (<code>oversizedIsolated</code>).</li>\n        <li><strong>Dual-Constraint Packing:</strong> Accumulate normal records until adding the next item would exceed <em>either</em> <code>maxHeapBudgetBytes</code> or <code>maxRowsPerBatch</code>.</li>\n        <li><strong>Flush &amp; Reset:</strong> Emit the batch and start a fresh buffer so peak memory never crosses your heap ceiling.</li>\n      </ol>",
        mendixComparison: {
          inMendix: "Most Mendix devs hardcode <code>batchSize = 500</code> or <code>1000</code>; enterprise Java Actions estimate payload byte size per <code>IMendixObject</code> to flush dynamically by both row count and memory budget.",
          inFullStack: "Kafka producers (<code>batch.size</code> bytes + <code>max.in.flight</code>) and PostgreSQL bulk inserters apply the exact same dual byte-and-row budget to stabilize tail latency and heap.",
          mentalBridge: "<code>tuneCommitBatchBudget()</code> brings Kafka-grade byte-budgeted batching into Mendix <code>Core.commit()</code> loops."
        },
        realtimeExample: {
          title: "NexusTrade Heap-Safe Audit Batch Committer",
          scenario: "NexusTrade ingests mixed trade events ranging from 400B price ticks to 2MB full MiFID II regulatory XML blobs. The auto-tuner caps every commit window at 1MB or 500 rows and isolates multi-megabyte blobs individually.",
          code: "// Dynamic Byte + Row Budgeted Commit Partitioner\nconst plan = tuneCommitBatchBudget(\n  [\n    { id: 't1', estimatedBytes: 400000 },\n    { id: 't2', estimatedBytes: 450000 },\n    { id: 't-huge', estimatedBytes: 2500000 }, // > 1MB budget!\n    { id: 't3', estimatedBytes: 300000 }\n  ],\n  1000000, // 1MB heap budget\n  500\n);\n// t1 + t2 pack into Batch 1 (850KB); t-huge isolated safely; t3 starts Batch 2!",
          walkthrough: "<code>t1</code> and <code>t2</code> fit comfortably within 1MB (850KB total), <code>t-huge</code> is isolated into <code>oversizedIsolated</code> without polluting normal batches, and <code>t3</code> flushes cleanly in the next batch."
        },
        interviewQuestions: [
          {
            targetFirms: "Siemens Digital / Accenture / Deloitte Cloud",
            question: "Why might a Mendix commit batch size of 1,000 work cleanly in QA for a TradeHeader table yet trigger container OOM crashes in Production?",
            whatInterviewerExpects: "Recognizing heterogeneous attribute/string sizes per row in production (e.g., variable-length JSON/XML text attributes), long-running context retention, and solving it via byte-budgeted dynamic batch sizing plus isolating oversized objects.",
            trapToAvoid: "Claiming a static batch size of 500 or 1,000 is universally optimal regardless of row payload size.",
            modelAnswer: "<p>Row count alone ignores payload variance: in QA, synthetic records have short strings, whereas production rows can contain 50KB–200KB audit payloads, pushing a 1,000-row <code>Core.commit()</code> list plus its JDBC parameter buffers well past heap limits. A resilient batcher tracks estimated bytes per <code>IMendixObject</code>, flushing whenever either <code>maxRowsPerBatch</code> or <code>maxHeapBudgetBytes</code> is reached, and isolating unusually huge objects into single-item commits.</p>"
          },
          {
            targetFirms: "Siemens / Accenture / Mendix SRE",
            question: "Besides heap usage inside the Mendix JVM, how does an oversized Core.commit() batch hurt PostgreSQL?",
            whatInterviewerExpects: "Massive multi-row transactions bloat PostgreSQL WAL buffers, hold row locks longer (blocking concurrent readers/writers), and risk hitting JDBC packet/statement timeouts.",
            trapToAvoid: "Thinking larger commit batches are always better for database throughput.",
            modelAnswer: "<p>Commit batching improves throughput up to a sweet spot (typically 250–1,000 rows or ~1–5MB), after which overly huge batches spike PostgreSQL WAL flush latency, hold locks for seconds at a time, and inflate undo/rollback costs if any single row fails validation. Dual byte-and-count caps keep both JVM heap and PostgreSQL transaction duration predictable.</p>"
          },
          {
            targetFirms: "Deloitte / Capgemini",
            question: "Why does isolating an oversized record into its own single-item commit still improve reliability even though its byte size exceeds the budget?",
            whatInterviewerExpects: "Isolating it prevents multiplying its memory/lock footprint with hundreds of normal neighbors and ensures that if the oversized payload fails validation/timeout, normal records in adjacent batches still succeed.",
            trapToAvoid: "Dropping oversized valid records silently instead of isolating them.",
            modelAnswer: "<p>If a 2MB audit record sits inside a 500-row batch and fails a constraint or timeout, all 499 healthy neighbors roll back with it. Isolating oversized objects into single-record commits limits blast radius, minimizes peak co-resident heap, and keeps normal batches moving smoothly.</p>"
          }
        ],
        problemStatement: `<p>Implement <code>tuneCommitBatchBudget(records, maxHeapBudgetBytes, maxRowsPerBatch)</code> to greedily pack heterogeneous objects into commit batches respecting both byte budget and row limit.</p>
<h4>Parameters</h4>
<ul>
  <li><code>records</code>: Array of <code>{ id: string, estimatedBytes: number }</code>.</li>
  <li><code>maxHeapBudgetBytes</code>: Maximum aggregate bytes per normal batch.</li>
  <li><code>maxRowsPerBatch</code>: Maximum rows per batch.</li>
</ul>
<h4>Rules</h4>
<ul>
  <li>Preserve input order.</li>
  <li>If a single record has <code>r.estimatedBytes &gt; maxHeapBudgetBytes</code>: flush any current open batch first, emit a dedicated single-item batch <code>{ ids: [r.id], totalBytes: r.estimatedBytes, count: 1, oversized: true }</code>, and push <code>r.id</code> to <code>oversizedIds</code>.</li>
  <li>Otherwise, if adding <code>r</code> would exceed <code>maxRowsPerBatch</code> or <code>maxHeapBudgetBytes</code> (when current batch is non-empty), flush the current batch (<code>oversized: false</code>) before starting a new one with <code>r</code>.</li>
  <li>Return <code>{ batches, totalBatches: batches.length, oversizedIds }</code>.</li>
</ul>
<h4>Example</h4>
<pre><code>tuneCommitBatchBudget(
  [{ id: '1', estimatedBytes: 600 }, { id: '2', estimatedBytes: 500 }, { id: '3', estimatedBytes: 200 }],
  1000,
  5
);
// Batch 1: ['1'] (600B), Batch 2: ['2', '3'] (700B)</code></pre>`,
        functionName: 'tuneCommitBatchBudget',
        starterCode: `/**
 * Greedily partitions heterogeneous Mendix objects into heap- and row-bounded Core.commit batches.
 * @param {Array<{ id: string, estimatedBytes: number }>} records
 * @param {number} maxHeapBudgetBytes
 * @param {number} maxRowsPerBatch
 * @returns {{ batches: Array, totalBatches: number, oversizedIds: string[] }}
 */
function tuneCommitBatchBudget(records, maxHeapBudgetBytes, maxRowsPerBatch) {
  // Implement dual-constraint batch packer
}`,
        referenceSolution: `function tuneCommitBatchBudget(records, maxHeapBudgetBytes, maxRowsPerBatch) {
  const batches = [];
  const oversizedIds = [];
  let current = [];
  let currentBytes = 0;

  const flush = () => {
    if (current.length > 0) {
      batches.push({
        ids: current.map(x => x.id),
        totalBytes: currentBytes,
        count: current.length,
        oversized: false
      });
      current = [];
      currentBytes = 0;
    }
  };

  for (const r of records || []) {
    if (r.estimatedBytes > maxHeapBudgetBytes) {
      flush();
      batches.push({
        ids: [r.id],
        totalBytes: r.estimatedBytes,
        count: 1,
        oversized: true
      });
      oversizedIds.push(r.id);
      continue;
    }

    if (
      current.length > 0 &&
      (current.length >= maxRowsPerBatch || currentBytes + r.estimatedBytes > maxHeapBudgetBytes)
    ) {
      flush();
    }

    current.push(r);
    currentBytes += r.estimatedBytes;
  }

  flush();

  return {
    batches,
    totalBatches: batches.length,
    oversizedIds
  };
}`,
        hints: [
          'Check <code>r.estimatedBytes &gt; maxHeapBudgetBytes</code> before attempting to append into the current batch so oversized objects are always flushed cleanly on their own.',
          'Remember to flush the trailing <code>current</code> batch after the loop finishes.'
        ],
        tests: [
          {
            description: 'Flushes on byte budget before hitting maxRowsPerBatch and isolates oversized item',
            input: [
              [
                { id: 'R1', estimatedBytes: 600 },
                { id: 'R2', estimatedBytes: 500 },
                { id: 'R3', estimatedBytes: 400 },
                { id: 'HUGE', estimatedBytes: 2500 },
                { id: 'R4', estimatedBytes: 300 }
              ],
              1000,
              5
            ],
            expected: {
              batches: [
                { ids: ['R1'], totalBytes: 600, count: 1, oversized: false },
                { ids: ['R2', 'R3'], totalBytes: 900, count: 2, oversized: false },
                { ids: ['HUGE'], totalBytes: 2500, count: 1, oversized: true },
                { ids: ['R4'], totalBytes: 300, count: 1, oversized: false }
              ],
              totalBatches: 4,
              oversizedIds: ['HUGE']
            }
          },
          {
            description: 'Flushes on maxRowsPerBatch when records are tiny',
            input: [
              [
                { id: 'A', estimatedBytes: 50 },
                { id: 'B', estimatedBytes: 50 },
                { id: 'C', estimatedBytes: 50 }
              ],
              10000,
              2
            ],
            expected: {
              batches: [
                { ids: ['A', 'B'], totalBytes: 100, count: 2, oversized: false },
                { ids: ['C'], totalBytes: 50, count: 1, oversized: false }
              ],
              totalBatches: 2,
              oversizedIds: []
            }
          },
          {
            description: 'Handles empty record array',
            input: [[], 1024, 10],
            expected: { batches: [], totalBatches: 0, oversizedIds: [] }
          }
        ]
      },
      {
        id: 'mx-26',
        title: 'Zero-Allocation Java Action Streaming JSON Parser State Machine',
        tier: 'Tier 3: Custom Java Actions & Concurrency Internals',
        difficulty: 'Expert',
        xp: 280,
        conceptExplanation: `<h4>Streaming Token Traversal vs. Full-Document DOM AST Expansion</h4>
<p>Importing a 150MB JSON feed into Mendix using an Import Mapping or <code>ObjectMapper.readTree()</code> materializes millions of AST nodes—consuming 3x–5x the raw file size in JVM heap.</p>
<ul>
  <li><strong>Streaming Token Scanner (Jackson <code>JsonParser</code>):</strong> Reads characters/tokens sequentially in <code>O(1)</code> extra depth memory, skips deeply nested irrelevant branches without allocating objects for them, and extracts only whitelisted top-level scalar fields per element!</li>
</ul>`,
        mendixRosetta: {
          title: 'Mendix Jackson JsonParser Streaming vs. Node.js stream-json / SAX Pipelines',
          explanation: 'Using a streaming token state machine inside a Mendix Java Action mirrors Node.js stream-json token parsers: processing arbitrarily large JSON arrays with flat heap usage by retaining only whitelisted top-level properties at depth 1.'
        },
        interviewQuestion: {
          targetFirms: 'Bloomberg / UBS / Goldman Sachs Data Engineering',
          question: 'Why does ObjectMapper.readTree() or a standard Mendix JSON Import Mapping fail on a 200MB daily market feed, and how does a streaming token parser solve it?',
          whatInterviewerExpects: 'Explaining DOM/AST 3-5x heap magnification, GC pressure, and switching to Jackson JsonParser token-by-token streaming (skipChildren() on unwanted nested objects, committing in bounded batches).',
          trapToAvoid: 'Saying "JSON.parse is fast enough if you delete unused fields afterward"—because the peak memory spike happens during initial tree parsing!',
          modelAnswer: '<p>Tree parsers and standard Mendix Import Mappings materialize the entire JSON AST (and intermediate NPE/entity hierarchies) in heap simultaneously, inflating a 200MB text file into ~800MB+ of Java objects. By implementing a streaming Java Action backed by Jackson\'s <code>JsonParser</code> (<code>START_ARRAY</code> &rarr; <code>START_OBJECT</code> &rarr; <code>FIELD_NAME</code> + <code>parser.skipChildren()</code> for unneeded nested branches), memory stays flat near zero while records are extracted and batch-committed incrementally.</p>'
        },
        beginnerGuide: "<h4>Why <code>JSON.parse()</code> and Standard Import Mappings Explode on 200MB Feeds</h4>\n      <p>When you call <code>JSON.parse()</code> (or Jackson <code>ObjectMapper.readTree()</code> / a standard Mendix Import Mapping) on a 200MB market-feed file, the parser builds the <strong>entire tree of objects in RAM at once</strong>—inflating 200MB of text into 800MB+ of Java/JS objects! Even if you only needed 3 fields out of 40, the peak spike already crashed your container.</p>\n      <h4>What Breaks in Monolithic Mendix Apps?</h4>\n      <ul>\n        <li><strong>3x–5x Heap Magnification:</strong> Every JSON string, array wrapper, and Mendix NPE created during import stays alive in heap until parsing finishes.</li>\n        <li><strong>GC Thrashing:</strong> Repeatedly parsing huge daily feeds triggers Stop-the-World Garbage Collection pauses that stall live API users.</li>\n      </ul>\n      <h4>Step-by-Step Mental Model (Streaming State Machine)</h4>\n      <ol>\n        <li><strong>Track Nesting Depth:</strong> Scan character-by-character/token-by-token so you know when you are inside the root array (<code>depth 1</code> object) vs nested sub-objects.</li>\n        <li><strong>Retain Only Target Fields:</strong> At depth 1, check each property name against <code>targetFields</code>; extract whitelisted scalars cleanly.</li>\n        <li><strong>Skip Unwanted Subtrees:</strong> When a non-whitelisted key or nested object/array appears, skip over its balanced brackets without allocating objects in memory!</li>\n      </ol>",
        mendixComparison: {
          inMendix: "Built-in JSON Import Mappings build complete Mendix entity graphs in memory; high-volume Java Actions replace them with Jackson's streaming <code>JsonParser</code> (<code>nextToken()</code> + <code>skipChildren()</code>) and batch-commit every 500 objects.",
          inFullStack: "In Node.js/TypeScript ETL pipelines, engineers use <code>stream-json</code> or <code>JSONStream</code> over Node <code>Readable</code> file/HTTP streams to process gigabyte JSON feeds with constant ~20MB RSS memory.",
          mentalBridge: "<code>extractJsonArrayFields()</code> builds the exact zero-DOM depth-tracking state machine behind Jackson <code>JsonParser</code> and Node <code>stream-json</code>."
        },
        realtimeExample: {
          title: "NexusTrade Zero-Allocation EOD Market Feed Extractor",
          scenario: "Every evening NexusTrade receives a 200MB JSON feed of global equities containing deeply nested historical ticks, while compliance screening only needs symbol, price, and currency per instrument.",
          code: "// Streaming Token Extractor (Zero JSON.parse DOM Tree!)\nconst rawFeed = '[{\"symbol\":\"AAPL\",\"price\":189.5,\"meta\":{\"ticks\":[1,2,3]},\"currency\":\"USD\"}]';\nconst rows = extractJsonArrayFields(rawFeed, ['symbol', 'price', 'currency']);\n// rows => [{ symbol: 'AAPL', price: 189.5, currency: 'USD' }]\n// Nested \"meta.ticks\" is skipped cleanly without allocating nested arrays!",
          walkthrough: "As the scanner walks the string token-by-token, it extracts <code>symbol</code>, <code>price</code>, and <code>currency</code> at object depth 1 and skips over <code>meta</code> completely—keeping memory allocation proportional only to the 3 extracted scalar fields."
        },
        interviewQuestions: [
          {
            targetFirms: "Bloomberg / UBS / Goldman Sachs Data Engineering",
            question: "Why does ObjectMapper.readTree() or a standard Mendix JSON Import Mapping fail on a 200MB daily market feed, and how does a streaming token parser solve it?",
            whatInterviewerExpects: "Explaining DOM/AST 3-5x heap magnification, GC pressure, and switching to Jackson JsonParser token-by-token streaming (skipChildren() on unwanted nested objects, committing in bounded batches).",
            trapToAvoid: "Saying \"JSON.parse is fast enough if you delete unused fields afterward\"—because the peak memory spike happens during initial tree parsing!",
            modelAnswer: "<p>Tree parsers and standard Mendix Import Mappings materialize the entire JSON AST (and intermediate NPE/entity hierarchies) in heap simultaneously, inflating a 200MB text file into ~800MB+ of Java objects. By implementing a streaming Java Action backed by Jackson's <code>JsonParser</code> (<code>START_ARRAY</code> &rarr; <code>START_OBJECT</code> &rarr; <code>FIELD_NAME</code> + <code>parser.skipChildren()</code> for unneeded nested branches), memory stays flat near zero while records are extracted and batch-committed incrementally.</p>"
          },
          {
            targetFirms: "Bloomberg / UBS / Goldman Sachs",
            question: "When writing a streaming Jackson JsonParser Java Action in Mendix, how do you handle JSON strings containing escaped quotes (\\\") or braces (\"{not_an_object}\") inside a skipped subtree?",
            whatInterviewerExpects: "The tokenizer must track inString + escape state so braces/brackets inside quoted strings never increment or decrement structural nesting depth.",
            trapToAvoid: "Counting raw { and } characters without tracking string literal boundaries and backslash escapes.",
            modelAnswer: "<p>A naive brace counter breaks immediately if a text field contains <code>\"desc\": \"foo } bar\"</code> or escaped quotes <code>\"\\\"\"</code>. Both Jackson's lexer and a hand-written token state machine track string-literal state and backslash escape sequences first, so structural depth only changes on unquoted <code>{</code>, <code>}</code>, <code>[</code>, and <code>]</code> tokens.</p>"
          },
          {
            targetFirms: "Siemens / Deloitte",
            question: "If the 200MB JSON feed lives in S3 or Mendix FileDocument storage, why must your Java Action ALSO read from an InputStream rather than loading the FileDocument into a String first?",
            whatInterviewerExpects: "Calling IOUtils.toString(Core.getFileDocumentContent(...)) still puts 200MB in heap before parsing begins; passing the InputStream directly to JsonFactory.createParser(inputStream) keeps total heap near O(1).",
            trapToAvoid: "Converting the file InputStream to a String before invoking a streaming parser.",
            modelAnswer: "<p>If you read the entire <code>FileDocument</code> into a Java <code>String</code> or <code>byte[]</code> first, you have already allocated 200MB–400MB on the heap before the parser reads byte 1. Always pass <code>Core.getFileDocumentContent(ctx, fileObj)</code> directly as an <code>InputStream</code> into Jackson's <code>JsonFactory.createParser(stream)</code>.</p>"
          }
        ],
        problemStatement: `<p>Implement <code>extractJsonArrayFields(jsonString, targetFields)</code> as a single-pass streaming character scanner over a JSON array string, extracting only whitelisted top-level scalar fields per object element without parsing the entire string via <code>JSON.parse(jsonString)</code>.</p>
<h4>Parameters</h4>
<ul>
  <li><code>jsonString</code>: Valid JSON string representing an array of objects (may include nested objects/arrays and escaped quotes inside strings).</li>
  <li><code>targetFields</code>: Array of allowed top-level scalar property names to retain per element.</li>
</ul>
<h4>Rules</h4>
<ul>
  <li>Extract only top-level properties (depth 1 inside each array element object) whose names appear in <code>targetFields</code> and whose values are JSON scalars (string, number, boolean, or <code>null</code>).</li>
  <li>Nested objects or nested arrays inside an element must be skipped cleanly—a key inside a nested object (e.g. <code>{ "meta": { "tradeId": "FAKE" }, "tradeId": "REAL" }</code>) must <strong>never</strong> overwrite or be mistaken for a top-level field!</li>
  <li>Properly handle escaped characters inside strings (such as <code>\\"</code> and braces <code>{}</code> inside quotes).</li>
  <li>Return <code>{ records, totalScanned }</code>.</li>
</ul>
<h4>Example</h4>
<pre><code>extractJsonArrayFields(
  '[{"tradeId":"T1","meta":{"tradeId":"NO"},"notional":500,"tags":["a"]}]',
  ['tradeId', 'notional']
);
// { records: [{ tradeId: 'T1', notional: 500 }], totalScanned: 1 }</code></pre>`,
        functionName: 'extractJsonArrayFields',
        starterCode: `/**
 * Single-pass streaming scanner extracting whitelisted top-level scalar fields from a JSON array string.
 * @param {string} jsonString
 * @param {string[]} targetFields
 * @returns {{ records: Array<Object>, totalScanned: number }}
 */
function extractJsonArrayFields(jsonString, targetFields) {
  // Implement streaming token state machine (avoid whole-document JSON.parse)
}`,
        referenceSolution: `function extractJsonArrayFields(jsonString, targetFields) {
  const s = jsonString || '';
  const n = s.length;
  const targetSet = new Set(targetFields || []);
  const records = [];
  let i = 0;

  const skipWs = () => {
    while (i < n && (s[i] === ' ' || s[i] === '\\t' || s[i] === '\\n' || s[i] === '\\r')) i++;
  };

  const readStringToken = () => {
    const start = i;
    i++; // opening quote
    while (i < n) {
      if (s[i] === '\\\\') {
        i += 2;
      } else if (s[i] === '"') {
        i++;
        return JSON.parse(s.slice(start, i));
      } else {
        i++;
      }
    }
    throw new Error('Unterminated string literal');
  };

  const skipNestedComposite = () => {
    let depth = 0;
    let inStr = false;
    while (i < n) {
      const ch = s[i];
      if (inStr) {
        if (ch === '\\\\') {
          i += 2;
          continue;
        }
        if (ch === '"') inStr = false;
      } else {
        if (ch === '"') inStr = true;
        else if (ch === '{' || ch === '[') depth++;
        else if (ch === '}' || ch === ']') {
          depth--;
          if (depth === 0) {
            i++;
            return;
          }
        }
      }
      i++;
    }
    throw new Error('Unterminated nested composite');
  };

  const readScalarToken = () => {
    const start = i;
    while (i < n && s[i] !== ',' && s[i] !== '}' && s[i] !== ']' && s[i] !== ' ' && s[i] !== '\\t' && s[i] !== '\\n' && s[i] !== '\\r') {
      i++;
    }
    return JSON.parse(s.slice(start, i));
  };

  skipWs();
  if (i >= n || s[i] !== '[') {
    return { records: [], totalScanned: 0 };
  }
  i++; // '['

  while (i < n) {
    skipWs();
    if (s[i] === ']') break;
    if (s[i] === ',') {
      i++;
      continue;
    }
    if (s[i] !== '{') {
      i++;
      continue;
    }

    i++; // '{'
    const obj = {};
    while (i < n) {
      skipWs();
      if (s[i] === '}') {
        i++;
        break;
      }
      if (s[i] === ',') {
        i++;
        continue;
      }

      const key = readStringToken();
      skipWs();
      if (s[i] === ':') i++;
      skipWs();

      const ch = s[i];
      if (ch === '{' || ch === '[') {
        skipNestedComposite();
      } else if (ch === '"') {
        const val = readStringToken();
        if (targetSet.has(key)) obj[key] = val;
      } else {
        const val = readScalarToken();
        if (targetSet.has(key)) obj[key] = val;
      }
    }
    records.push(obj);
  }

  return { records, totalScanned: records.length };
}`,
        hints: [
          'Write three tiny cursor helpers: <code>readStringToken()</code> (handling <code>\\\\</code> escapes), <code>skipNestedComposite()</code> (tracking bracket depth while ignoring braces inside quoted strings), and <code>readScalarToken()</code>.',
          'Skip composite values (<code>{</code> or <code>[</code>) completely without extracting fields so nested keys like <code>meta.tradeId</code> never pollute top-level <code>tradeId</code>.'
        ],
        tests: [
          {
            description: 'Extracts whitelisted scalar fields while skipping nested objects and arrays',
            input: [
              '[{"tradeId":"NX-1","meta":{"tradeId":"SPOOF","flag":true},"notional":150000,"tags":["a","b"],"active":true}]',
              ['tradeId', 'notional', 'active', 'meta']
            ],
            expected: {
              records: [{ tradeId: 'NX-1', notional: 150000, active: true }],
              totalScanned: 1
            }
          },
          {
            description: 'Correctly handles escaped quotes and braces inside string literals',
            input: [
              '[{"id":"1","note":"ACME \\"Global\\" {Desk}","ignored":{"x":[1,2]},"amt":null},{"id":"2","note":"OK","amt":42.5}]',
              ['id', 'note', 'amt']
            ],
            expected: {
              records: [
                { id: '1', note: 'ACME "Global" {Desk}', amt: null },
                { id: '2', note: 'OK', amt: 42.5 }
              ],
              totalScanned: 2
            }
          },
          {
            description: 'Handles empty JSON array cleanly',
            input: [' [ ] ', ['id']],
            expected: { records: [], totalScanned: 0 }
          }
        ]
      },
      {
        id: 'mx-27',
        title: 'Mendix Runtime Telemetry & Microflow Hotspot Profiler',
        tier: 'Tier 3: Custom Java Actions & Concurrency Internals',
        difficulty: 'Expert',
        xp: 280,
        conceptExplanation: `<h4>Diagnosing Production Slowdowns via OpenTelemetry &amp; P95 Latency Profiling</h4>
<p>Looking only at average microflow duration hides tail latency spikes and masks low-frequency heavy jobs. Senior Mendix architects combine OpenTelemetry spans (<code>microflow.duration_ms</code>, <code>db.query.count</code>) across three diagnostic dimensions:</p>
<ul>
  <li><strong>Total Cumulative Impact:</strong> A microflow averaging 80ms called 10,000 times costs 800 seconds of CPU/pool time—far worse than a 2-second job run twice!</li>
  <li><strong>P95 Tail Latency:</strong> Identifies garbage collection stalls, lock contention, or parameter-skewed XPath plans.</li>
  <li><strong>N+1 Signature Detection:</strong> High <code>avgQueries</code> (&ge; 10 queries per microflow execution) flags loop-embedded retrieves ripe for batch refactoring.</li>
</ul>`,
        mendixRosetta: {
          title: 'Mendix Runtime Telemetry vs. Datadog / OpenTelemetry APM Flamegraphs',
          explanation: 'Aggregating Mendix microflow trace spans by total cumulative duration, nearest-rank P95 tail latency, and average SQL query count applies the exact same APM observability workflow used in Datadog/Grafana Tempo for Node.js and JVM services.'
        },
        interviewQuestion: {
          targetFirms: 'Datadog / JPMorgan SRE / Mendix Enterprise Architect',
          question: 'Your Mendix cluster CPU hits 90% during market open. Microflow A has an average latency of 1,800ms (called 5 times/min), while Microflow B averages 95ms (called 1,200 times/min with 18 DB queries per call). Which do you optimize first and why?',
          whatInterviewerExpects: 'Computing cumulative wall-time impact (A = 9s/min vs B = 114s/min) AND spotting Microflow B\'s 18 SQL queries per 95ms call (21,600 queries/min!), proving B is saturating PostgreSQL and thread pools via N+1 calls.',
          trapToAvoid: 'Picking Microflow A solely because 1,800ms > 95ms without multiplying by call frequency and DB query pressure.',
          modelAnswer: '<p>Optimize <strong>Microflow B</strong> immediately. Although Microflow A has higher single-call latency (9 seconds/min cumulative), Microflow B consumes <strong>114 seconds/min</strong> of cumulative execution time and fires <strong>21,600 SQL queries per minute</strong> (18 queries/call). That N+1 query rate saturates the JDBC connection pool and Postgres CPU, which in turn starves every other request including Microflow A. Eliminating B\'s loop retrieves or caching read-mostly data resolves the cluster-wide bottleneck.</p>'
        },
        beginnerGuide: "<h4>Why Average Latency Lies During Production Outages</h4>\n      <p>Imagine Microflow A takes 1,800ms per call, but only runs 5 times a minute (9,000ms total CPU/DB time per minute). Microflow B averages just 95ms—sounds fast!—but runs 1,200 times a minute with 18 SQL queries per call: that is <strong>114,000ms of execution time and 21,600 SQL queries every single minute!</strong></p>\n      <h4>What Breaks in Monolithic Mendix Apps?</h4>\n      <ul>\n        <li><strong>Chasing the Wrong Bottleneck:</strong> Teams spend weeks optimizing a rare admin report (Microflow A) while a high-frequency polling/widget microflow (Microflow B) melts the PostgreSQL CPU!</li>\n        <li><strong>Ignoring Tail Latency (P95):</strong> Averages hide 1-in-20 requests spiking to 8 seconds due to lock waits or GC pauses.</li>\n      </ul>\n      <h4>Step-by-Step Mental Model</h4>\n      <ol>\n        <li><strong>Group Spans by Microflow:</strong> Aggregate execution counts, cumulative <code>totalDurationMs</code>, and total <code>dbQueries</code>.</li>\n        <li><strong>Compute Nearest-Rank P95:</strong> Sort durations ascending and inspect <code>ceil(0.95 * N) - 1</code> so tail spikes become visible.</li>\n        <li><strong>Rank by Cumulative Impact:</strong> Sort hotspots by <code>totalDurationMs</code> descending to find where the cluster actually burns CPU and DB connections!</li>\n      </ol>",
        mendixComparison: {
          inMendix: "Mendix APM / Runtime Request Statistics & Microflow Performance logs emit execution durations and query counts per microflow; architects aggregate them to find high-impact N+1 loops and tail spikes.",
          inFullStack: "In React + Node/BFF stacks, <strong>OpenTelemetry</strong>, <strong>Datadog</strong>, or <strong>Grafana Tempo</strong> flamegraphs rank endpoints by cumulative time (<code>throughput × latency</code>) and P95/P99 histograms.",
          mentalBridge: "<code>analyzeRuntimeTelemetry()</code> implements the exact APM aggregation engine that turns raw Mendix trace logs into ranked hotspot tables."
        },
        realtimeExample: {
          title: "NexusTrade Market-Open CPU Saturation Triage",
          scenario: "At 09:30 market open, NexusTrade CPU spikes to 92%. Feeding 5 minutes of microflow trace spans into analyzeRuntimeTelemetry() immediately reveals that a 95ms trade-badge microflow firing 1,200x/min with 18 queries/call consumes 80% of cluster capacity.",
          code: "// APM Hotspot Analyzer over Runtime Traces\nconst summary = analyzeRuntimeTelemetry(marketOpenTraces);\nconst topHotspot = summary[0];\nconsole.log('Top CPU/DB Consumer:', {\n  microflow: topHotspot.microflow,\n  totalDurationMs: topHotspot.totalDurationMs,\n  p95Ms: topHotspot.p95Ms,\n  avgQueries: topHotspot.avgQueries\n});",
          walkthrough: "Ranking by <code>totalDurationMs</code> surfaces high-frequency + high-query microflows immediately, while <code>p95Ms</code> highlights tail spikes and <code>avgQueries</code> exposes hidden N+1 loops."
        },
        interviewQuestions: [
          {
            targetFirms: "Datadog / JPMorgan SRE / Mendix Enterprise Architect",
            question: "Your Mendix cluster CPU hits 90% during market open. Microflow A has an average latency of 1,800ms (called 5 times/min), while Microflow B averages 95ms (called 1,200 times/min with 18 DB queries per call). Which do you optimize first and why?",
            whatInterviewerExpects: "Computing cumulative wall-time impact (A = 9s/min vs B = 114s/min) AND spotting Microflow B's 18 SQL queries per 95ms call (21,600 queries/min!), proving B is saturating PostgreSQL and thread pools via N+1 calls.",
            trapToAvoid: "Picking Microflow A solely because 1,800ms > 95ms without multiplying by call frequency and DB query pressure.",
            modelAnswer: "<p>Optimize <strong>Microflow B</strong> immediately. Although Microflow A has higher single-call latency (9 seconds/min cumulative), Microflow B consumes <strong>114 seconds/min</strong> of cumulative execution time and fires <strong>21,600 SQL queries per minute</strong> (18 queries/call). That N+1 query rate saturates the JDBC connection pool and Postgres CPU, which in turn starves every other request including Microflow A. Eliminating B's loop retrieves or caching read-mostly data resolves the cluster-wide bottleneck.</p>"
          },
          {
            targetFirms: "Datadog / JPMorgan SRE / Mendix Performance",
            question: "Why is P95/P99 latency preferred over arithmetic mean (average) when setting SLAs for a decoupled React + Mendix BFF?",
            whatInterviewerExpects: "Latency distributions are heavily right-skewed; averages mask tail timeouts, GC pauses, and lock contention experienced by your busiest institutional users.",
            trapToAvoid: "Saying mean latency is good enough because outliers cancel out.",
            modelAnswer: "<p>API latency is never a symmetric bell curve—it has a long right tail caused by GC pauses, connection-pool waits, and lock contention. A 100ms average can easily hide a 4,000ms P95 that causes React requests to time out for active traders. Measuring P95/P99 alongside cumulative duration captures real user pain.</p>"
          },
          {
            targetFirms: "Siemens / ABN AMRO",
            question: "Once telemetry flags a high-frequency 95ms microflow firing 1,200x/min from a React/Mendix dashboard poll, what architectural fixes drop its load by 95%?",
            whatInterviewerExpects: "Eliminate N+1 queries inside the flow, push read polling behind an edge/Redis cache or OData $select with ETag 304, or switch aggressive client polling to SSE/WebSocket push updates.",
            trapToAvoid: "Only adding more Mendix container replicas without fixing the polling or N+1 queries.",
            modelAnswer: "<p>First, eliminate any N+1 database queries inside the microflow. Second, stop every browser tab from hammering Mendix directly—cache shared read projections at the BFF/CDN with short TTL or <code>If-None-Match</code> ETags, or replace 2-second polling with Server-Sent Events (SSE) pushed only when trades actually change.</p>"
          }
        ],
        problemStatement: `<p>Implement <code>analyzeRuntimeTelemetry(traces)</code> to rank microflow hotspots by cumulative latency impact and detect N+1 query suspects.</p>
<h4>Parameters</h4>
<ul>
  <li><code>traces</code>: Array of <code>{ microflow: string, durationMs: number, dbQueries: number }</code>.</li>
</ul>
<h4>Rules</h4>
<ul>
  <li>Group spans by <code>microflow</code> and compute for each:
    <ul>
      <li><code>microflow</code>, <code>count</code>, <code>totalDurationMs</code></li>
      <li><code>avgDurationMs</code>: rounded to 2 decimals (<code>Math.round(val * 100) / 100</code>)</li>
      <li><code>p95DurationMs</code>: nearest-rank 95th percentile (<code>sortedDurations[Math.max(0, Math.ceil(0.95 * count) - 1)]</code>)</li>
      <li><code>avgQueries</code>: rounded to 2 decimals</li>
      <li><code>nPlusOneSuspect</code>: <code>true</code> if <code>avgQueries &gt;= 10</code>, else <code>false</code></li>
    </ul>
  </li>
  <li>Sort <code>rankedHotspots</code> descending by <code>totalDurationMs</code> (tie-break alphabetically by <code>microflow</code>).</li>
  <li>Return <code>{ rankedHotspots, suspectCount }</code> where <code>suspectCount</code> is the number of microflows flagged <code>nPlusOneSuspect: true</code>.</li>
</ul>
<h4>Example</h4>
<pre><code>analyzeRuntimeTelemetry([
  { microflow: 'MF_List', durationMs: 100, dbQueries: 15 },
  { microflow: 'MF_Save', durationMs: 250, dbQueries: 2 }
]);
// rankedHotspots: [MF_Save (250ms), MF_List (100ms)], suspectCount: 1</code></pre>`,
        functionName: 'analyzeRuntimeTelemetry',
        starterCode: `/**
 * Aggregates microflow telemetry spans into P95 latency and N+1 hotspot rankings.
 * @param {Array<{ microflow: string, durationMs: number, dbQueries: number }>} traces
 * @returns {{ rankedHotspots: Array, suspectCount: number }}
 */
function analyzeRuntimeTelemetry(traces) {
  // Implement telemetry aggregation and P95 hotspot ranking
}`,
        referenceSolution: `function analyzeRuntimeTelemetry(traces) {
  const buckets = new Map();
  for (const t of traces || []) {
    if (!buckets.has(t.microflow)) {
      buckets.set(t.microflow, { durations: [], totalDurationMs: 0, totalQueries: 0 });
    }
    const b = buckets.get(t.microflow);
    b.durations.push(t.durationMs);
    b.totalDurationMs += t.durationMs;
    b.totalQueries += t.dbQueries;
  }

  const rankedHotspots = [];
  let suspectCount = 0;

  for (const [microflow, b] of buckets.entries()) {
    const count = b.durations.length;
    const sorted = b.durations.slice().sort((a, c) => a - c);
    const p95Idx = Math.max(0, Math.ceil(0.95 * count) - 1);
    const p95DurationMs = sorted[p95Idx];
    const avgDurationMs = Math.round((b.totalDurationMs / count) * 100) / 100;
    const avgQueries = Math.round((b.totalQueries / count) * 100) / 100;
    const nPlusOneSuspect = avgQueries >= 10;
    if (nPlusOneSuspect) suspectCount++;

    rankedHotspots.push({
      microflow,
      count,
      totalDurationMs: b.totalDurationMs,
      avgDurationMs,
      p95DurationMs,
      avgQueries,
      nPlusOneSuspect
    });
  }

  rankedHotspots.sort((a, b) => {
    if (b.totalDurationMs !== a.totalDurationMs) return b.totalDurationMs - a.totalDurationMs;
    return a.microflow < b.microflow ? -1 : a.microflow > b.microflow ? 1 : 0;
  });

  return { rankedHotspots, suspectCount };
}`,
        hints: [
          'Sort each microflow\'s duration list ascending before computing nearest-rank P95 at index <code>Math.max(0, Math.ceil(0.95 * count) - 1)</code>.',
          'Order the final output by cumulative <code>totalDurationMs</code> descending—not single-call average—so high-frequency N+1 bottlenecks rise to the top.'
        ],
        tests: [
          {
            description: 'Ranks microflows by cumulative totalDurationMs and flags avgQueries >= 10',
            input: [[
              { microflow: 'MF_HighFreq', durationMs: 80, dbQueries: 14 },
              { microflow: 'MF_HighFreq', durationMs: 120, dbQueries: 16 },
              { microflow: 'MF_HighFreq', durationMs: 100, dbQueries: 15 },
              { microflow: 'MF_RareHeavy', durationMs: 250, dbQueries: 3 }
            ]],
            expected: {
              rankedHotspots: [
                {
                  microflow: 'MF_HighFreq',
                  count: 3,
                  totalDurationMs: 300,
                  avgDurationMs: 100,
                  p95DurationMs: 120,
                  avgQueries: 15,
                  nPlusOneSuspect: true
                },
                {
                  microflow: 'MF_RareHeavy',
                  count: 1,
                  totalDurationMs: 250,
                  avgDurationMs: 250,
                  p95DurationMs: 250,
                  avgQueries: 3,
                  nPlusOneSuspect: false
                }
              ],
              suspectCount: 1
            }
          },
          {
            description: 'Computes accurate nearest-rank P95 across 20 samples',
            input: [
              Array.from({ length: 20 }, (_, idx) => ({
                microflow: 'MF_Batch',
                durationMs: (idx + 1) * 10,
                dbQueries: 4
              }))
            ],
            expected: {
              rankedHotspots: [
                {
                  microflow: 'MF_Batch',
                  count: 20,
                  totalDurationMs: 2100,
                  avgDurationMs: 105,
                  p95DurationMs: 190,
                  avgQueries: 4,
                  nPlusOneSuspect: false
                }
              ],
              suspectCount: 0
            }
          },
          {
            description: 'Returns empty summary when traces list is empty',
            input: [[]],
            expected: { rankedHotspots: [], suspectCount: 0 }
          }
        ]
      },
      {
        id: 'mx-28',
        title: 'OData v4 Query String Compiler ($select, $filter, $orderby, $top)',
        tier: 'Tier 4: Headless Mendix, OData v4 & Decoupled APIs',
        difficulty: 'Intermediate',
        xp: 180,
        conceptExplanation: `<h4>Decoupled React/Next.js Querying Against Headless Mendix Published OData v4</h4>
<p>When decoupling the frontend away from Mendix Dojo/WebClient pages toward Next.js 15 + TanStack Query, Mendix acts as a <strong>Headless Domain Core</strong> exposing Published OData v4 resources (<code>/odata/v4/ComplianceService/Trades</code>).</p>
<ul>
  <li><strong>Payload Slimming via <code>$select</code>:</strong> Without <code>$select</code>, Mendix serializes every entity column on every grid fetch. Restricting <code>$select</code> slices wire JSON by 60–80%.</li>
  <li><strong>Canonical Cache Keys:</strong> Sorting <code>$select</code> and <code>$expand</code> lists and emitting query options in deterministic canonical order prevents duplicate TanStack Query cache entries for semantically identical requests, while doubling single quotes (<code>'</code> &rarr; <code>''</code>) inside OData string literals prevents filter syntax breaks.</li>
</ul>`,
        mendixRosetta: {
          title: 'Mendix Published OData v4 vs. GraphQL Field Projection & Prisma findMany',
          explanation: 'OData v4 $select, $expand, $filter, $orderby, $top/$skip, and $count give a Next.js/React frontend Prisma-like declarative projection, filtering, and relation expansion directly over Mendix entities without hand-coding dozens of custom REST endpoints.'
        },
        interviewQuestion: {
          targetFirms: 'Siemens / ABN AMRO / Deloitte Full-Stack Mendix',
          question: 'Why do architects choose Mendix Published OData v4 over custom Published REST Services for decoupled read APIs, and how do you keep client cache keys and filter serialization deterministic?',
          whatInterviewerExpects: 'Highlighting automatic OpenAPI/OData metadata, built-in $select projection, $filter/$orderby pushdown to SQL, $expand association traversal, and @odata.etag support—plus normalizing query string parameter ordering and single-quote escaping in the client SDK.',
          trapToAvoid: 'Saying OData always pulls the full table into the browser or ignoring OData string literal escaping (\'\').',
          modelAnswer: '<p>Mendix Published OData v4 natively translates <code>$select</code>, <code>$filter</code>, <code>$orderby</code>, <code>$top</code>, <code>$skip</code>, and <code>$count</code> directly into parameterized database SQL, eliminating hundreds of boilerplate microflows and export mappings while supporting <code>If-Match</code> ETags out of the box. On the React/BFF client side, we build a deterministic OData query compiler that canonicalizes parameter order, sorts <code>$select</code>/<code>$expand</code> fields so TanStack Query keys never fragment, and escapes embedded single quotes (<code>\'</code> &rarr; <code>\'\'</code>).</p>'
        },
        beginnerGuide: "<h4>What Is Published OData v4 in Headless Mendix?</h4>\n      <p>In traditional Mendix, pages and backend live together. In <strong>Headless Mendix</strong>, React or Next.js runs as an independent frontend and talks to Mendix over <strong>Published OData v4</strong>! Instead of writing 30 custom REST microflows for every filter, sort, and column picker, OData v4 gives your frontend a standardized query language right in the URL: <code>$select</code>, <code>$filter</code>, <code>$orderby</code>, <code>$top</code>, <code>$skip</code>, and <code>$count</code>.</p>\n      <h4>What Breaks Without a Deterministic OData Compiler?</h4>\n      <ul>\n        <li><strong>Quote Injection &amp; Syntax Crashes:</strong> Counterparty names like <code>O'Brien Capital</code> break OData filters unless single quotes are escaped as doubled quotes (<code>''</code>)!</li>\n        <li><strong>React TanStack Query Cache Fragmentation:</strong> If one component builds <code>$select=Id,Symbol</code> and another builds <code>$select=Symbol,Id</code>, React treats them as two different cache keys and hits Mendix twice!</li>\n      </ul>\n      <h4>Step-by-Step Mental Model</h4>\n      <ol>\n        <li><strong>Sort Projection Keys:</strong> Sort <code>$select</code> and <code>$expand</code> lists alphabetically for canonical URLs and cache keys.</li>\n        <li><strong>Escape OData Literals Safely:</strong> Wrap strings in single quotes and escape inner quotes as <code>''</code> (not backslash!).</li>\n        <li><strong>Emit Canonical Query Order:</strong> Assemble <code>$select</code>, <code>$expand</code>, <code>$filter</code>, <code>$orderby</code>, <code>$top</code>, <code>$skip</code>, <code>$count</code> in deterministic order.</li>\n      </ol>",
        mendixComparison: {
          inMendix: "Expose any entity in Studio Pro via <em>Published OData Service</em>—Mendix automatically translates OData query options (<code>$select</code>, <code>$filter</code>, <code>$orderby</code>, <code>$expand</code>) into parameterized PostgreSQL queries obeying Entity Access.",
          inFullStack: "OData v4 serves the exact same role for Headless Mendix as <strong>GraphQL</strong> field selection or <strong>Prisma <code>findMany({ select, where, orderBy, take, skip })</code></strong> in a Node/TypeScript API.",
          mentalBridge: "<code>buildODataV4Url()</code> is a typed Prisma-like query compiler targeting Mendix Published OData v4 endpoints."
        },
        realtimeExample: {
          title: "NexusTrade React Query SDK Compiling Deterministic OData v4 URLs",
          scenario: "The NexusTrade React Trade Blotter filters high-value orders for \"O'Brien Securities\", expands Counterparty name, sorts by Notional descending, and paginates 25 rows per page.",
          code: "// React TanStack Query Fetcher with Canonical OData URL\nconst url = buildODataV4Url('https://api.nexustrade.io/odata/v4/Trading', 'TradeOrders', {\n  select: ['Symbol', 'Notional', 'OrderId'],\n  expand: ['Counterparty'],\n  filter: [\n    { field: 'CounterpartyName', op: 'eq', value: \"O'Brien Securities\" },\n    { field: 'Notional', op: 'ge', value: 100000 }\n  ],\n  orderBy: [{ field: 'Notional', dir: 'desc' }],\n  top: 25,\n  skip: 0,\n  count: true\n});",
          walkthrough: "Notice that <code>select</code> sorts deterministically to <code>Notional,OrderId,Symbol</code>, <code>O'Brien Securities</code> escapes cleanly to <code>'O''Brien Securities'</code>, and every query string parameter is properly URL-encoded for stable TanStack Query caching."
        },
        interviewQuestions: [
          {
            targetFirms: "Siemens / ABN AMRO / Deloitte Full-Stack Mendix",
            question: "Why do architects choose Mendix Published OData v4 over custom Published REST Services for decoupled read APIs, and how do you keep client cache keys and filter serialization deterministic?",
            whatInterviewerExpects: "Highlighting automatic OpenAPI/OData metadata, built-in $select projection, $filter/$orderby pushdown to SQL, $expand association traversal, and @odata.etag support—plus normalizing query string parameter ordering and single-quote escaping in the client SDK.",
            trapToAvoid: "Saying OData always pulls the full table into the browser or ignoring OData string literal escaping ('').",
            modelAnswer: "<p>Mendix Published OData v4 natively translates <code>$select</code>, <code>$filter</code>, <code>$orderby</code>, <code>$top</code>, <code>$skip</code>, and <code>$count</code> directly into parameterized database SQL, eliminating hundreds of boilerplate microflows and export mappings while supporting <code>If-Match</code> ETags out of the box. On the React/BFF client side, we build a deterministic OData query compiler that canonicalizes parameter order, sorts <code>$select</code>/<code>$expand</code> fields so TanStack Query keys never fragment, and escapes embedded single quotes (<code>'</code> &rarr; <code>''</code>).</p>"
          },
          {
            targetFirms: "Siemens / ABN AMRO / Deloitte",
            question: "In Mendix Published OData v4, why is always passing $select critical for React performance even when you trust the network?",
            whatInterviewerExpects: "Without $select, Mendix serializes every published attribute (including huge AuditNotes/JSON strings) and pulls wider columns from PostgreSQL; $select projects only needed columns.",
            trapToAvoid: "Saying $select only saves a few bytes of JSON in the browser.",
            modelAnswer: "<p>Omitting <code>$select</code> causes Mendix to fetch and serialize every exposed attribute—including bulky text blobs or computed virtual attributes—increasing PostgreSQL I/O, JVM serialization CPU, and network payload size. Explicit <code>$select</code> projections keep payloads lean and enable index-only scans on key columns.</p>"
          },
          {
            targetFirms: "Capgemini / Mendix Full-Stack",
            question: "What happens if a React client sends an unbounded $top=50000 or deeply nested $expand=A($expand=B($expand=C)) to a Mendix OData endpoint?",
            whatInterviewerExpects: "Memory/SQL DoS risk on the Mendix JVM; mitigate by configuring server-side OData page size caps (max page size / Use paging) and blocking arbitrary deep expands at the BFF or OData service config.",
            trapToAvoid: "Assuming Mendix OData automatically rejects huge $top values unless configured.",
            modelAnswer: "<p>An unguarded <code>$top=50000</code> or multi-level <code>$expand</code> can force massive SQL joins and JVM serialization spikes. In production, always enable server-side OData paging caps in Studio Pro (e.g., max 100–250 items per page with <code>@odata.nextLink</code>) and validate/cap <code>$top</code> and <code>$expand</code> depth in your BFF gateway.</p>"
          }
        ],
        problemStatement: `<p>Implement <code>buildODataV4Url(baseUrl, entitySet, options)</code> to compile deterministic, properly encoded Mendix OData v4 query URLs.</p>
<h4>Parameters</h4>
<ul>
  <li><code>baseUrl</code>: Service root URL (strip any trailing slashes).</li>
  <li><code>entitySet</code>: Resource name (e.g., <code>'TradeAlerts'</code>).</li>
  <li><code>options</code> (optional object):
    <ul>
      <li><code>select</code>: <code>string[]</code> &rarr; sort alphabetically, join with <code>','</code> as <code>$select</code>.</li>
      <li><code>filter</code>: <code>Array&lt;{ field, op, value }&gt;</code> &rarr; escape strings (<code>'</code> &rarr; <code>''</code> inside <code>'...'</code>), format <code>contains(field,val)</code> or <code>field op val</code>, join with <code>' and '</code> as <code>$filter</code>.</li>
      <li><code>expand</code>: <code>string[]</code> &rarr; sort alphabetically, join with <code>','</code> as <code>$expand</code>.</li>
      <li><code>orderBy</code>: <code>Array&lt;{ field, dir }&gt;</code> &rarr; format <code>field dir.toLowerCase()</code>, join with <code>','</code> as <code>$orderby</code>.</li>
      <li><code>top</code>, <code>skip</code>: non-negative integers &rarr; <code>$top</code>, <code>$skip</code>.</li>
      <li><code>count</code>: boolean &rarr; include <code>$count=true</code> only when strictly <code>true</code>.</li>
    </ul>
  </li>
</ul>
<h4>Encoding Rules</h4>
<p>Emit query parameters in the exact canonical order above, encoding each parameter value with <code>encodeURIComponent</code> (keeping <code>$paramKey=encodedValue</code>). If no options apply, omit <code>?</code>.</p>
<h4>Example</h4>
<pre><code>buildODataV4Url('https://mx.corp/odata/v4/', 'Trades', {
  select: ['Status', 'Amount'],
  filter: [{ field: 'Counterparty', op: 'eq', value: "O'Brien" }],
  top: 25
});
// "https://mx.corp/odata/v4/Trades?$select=Amount%2CStatus&$filter=Counterparty%20eq%20'O''Brien'&$top=25"</code></pre>`,
        functionName: 'buildODataV4Url',
        starterCode: `/**
 * Compiles deterministic, RFC-encoded OData v4 query URLs for Headless Mendix endpoints.
 * @param {string} baseUrl
 * @param {string} entitySet
 * @param {Object} [options={}]
 * @returns {string}
 */
function buildODataV4Url(baseUrl, entitySet, options = {}) {
  // Implement deterministic OData v4 query compiler
}`,
        referenceSolution: `function buildODataV4Url(baseUrl, entitySet, options = {}) {
  const cleanBase = (baseUrl || '').replace(/\\/+$/, '');
  const endpoint = \`\${cleanBase}/\${entitySet}\`;
  const opts = options || {};
  const params = [];

  const formatLiteral = (val) => {
    if (typeof val === 'string') {
      return "'" + val.replace(/'/g, "''") + "'";
    }
    if (val === null) return 'null';
    return String(val);
  };

  if (Array.isArray(opts.select) && opts.select.length > 0) {
    const val = opts.select.slice().sort().join(',');
    params.push('$select=' + encodeURIComponent(val));
  }

  if (Array.isArray(opts.filter) && opts.filter.length > 0) {
    const exprs = opts.filter.map(f => {
      const lit = formatLiteral(f.value);
      if (f.op === 'contains') return \`contains(\${f.field},\${lit})\`;
      return \`\${f.field} \${f.op} \${lit}\`;
    });
    params.push('$filter=' + encodeURIComponent(exprs.join(' and ')));
  }

  if (Array.isArray(opts.expand) && opts.expand.length > 0) {
    const val = opts.expand.slice().sort().join(',');
    params.push('$expand=' + encodeURIComponent(val));
  }

  if (Array.isArray(opts.orderBy) && opts.orderBy.length > 0) {
    const val = opts.orderBy.map(o => \`\${o.field} \${(o.dir || 'asc').toLowerCase()}\`).join(',');
    params.push('$orderby=' + encodeURIComponent(val));
  }

  if (typeof opts.top === 'number' && opts.top >= 0) {
    params.push('$top=' + encodeURIComponent(String(opts.top)));
  }

  if (typeof opts.skip === 'number' && opts.skip >= 0) {
    params.push('$skip=' + encodeURIComponent(String(opts.skip)));
  }

  if (opts.count === true) {
    params.push('$count=' + encodeURIComponent('true'));
  }

  return params.length > 0 ? \`\${endpoint}?\${params.join('&')}\` : endpoint;
}`,
        hints: [
          'Always double single quotes (<code>val.replace(/\'/g, "\'\'")</code>) inside OData string literals rather than backslash-escaping.',
          'Sort <code>select</code> and <code>expand</code> on a shallow copy (<code>.slice().sort()</code>) so the caller\'s options array stays unmutated.'
        ],
        tests: [
          {
            description: 'Builds sorted $select, quote-escaped $filter, $orderby, $top, $skip, and $count',
            input: [
              'https://api.nexustrade.io/odata/v4/',
              'TradeAlerts',
              {
                select: ['Status', 'Amount', 'Id'],
                filter: [
                  { field: 'Counterparty', op: 'eq', value: "O'Connor Capital" },
                  { field: 'Amount', op: 'ge', value: 100000 }
                ],
                expand: ['Rule', 'Customer'],
                orderBy: [{ field: 'Amount', dir: 'DESC' }],
                top: 20,
                skip: 40,
                count: true
              }
            ],
            expected: "https://api.nexustrade.io/odata/v4/TradeAlerts?$select=Amount%2CId%2CStatus&$filter=Counterparty%20eq%20'O''Connor%20Capital'%20and%20Amount%20ge%20100000&$expand=Customer%2CRule&$orderby=Amount%20desc&$top=20&$skip=40&$count=true"
          },
          {
            description: 'Formats contains() predicate cleanly without $count when false',
            input: [
              'https://api.nexustrade.io/odata/v4',
              'Rules',
              {
                filter: [{ field: 'Name', op: 'contains', value: 'AML' }],
                count: false
              }
            ],
            expected: "https://api.nexustrade.io/odata/v4/Rules?$filter=contains(Name%2C'AML')"
          },
          {
            description: 'Returns clean resource URL with no query mark when options are empty',
            input: ['https://api.nexustrade.io/odata/v4/', 'Trades', {}],
            expected: 'https://api.nexustrade.io/odata/v4/Trades'
          }
        ]
      },
      {
        id: 'mx-29',
        title: 'OData v4 $filter AST Parser & Safe Evaluator',
        tier: 'Tier 4: Headless Mendix, OData v4 & Decoupled APIs',
        difficulty: 'Intermediate',
        xp: 180,
        conceptExplanation: `<h4>Parsing OData v4 <code>$filter</code> Expressions Without <code>eval()</code></h4>
<p>When building an in-memory BFF cache, Mock Service Worker (MSW) test double for Headless Mendix OData endpoints, or custom query validator, you must parse and evaluate OData v4 <code>$filter</code> strings safely without ever invoking <code>eval()</code> or <code>new Function()</code> on untrusted query parameters.</p>
<ul>
  <li><strong>Recursive-Descent Grammar:</strong> Tokenize identifiers, single-quoted strings (with OData <code>''</code> unescaping), numbers, booleans/<code>null</code>, and parentheses; then parse precedence properly: <code>or</code> (lowest) &rarr; <code>and</code> &rarr; primary (<code>(...)</code>, <code>contains(field,'str')</code>, or <code>field op literal</code>).</li>
</ul>`,
        mendixRosetta: {
          title: 'OData Filter AST Evaluation vs. MSW Integration Testing for Mendix Frontends',
          explanation: 'A pure recursive-descent OData $filter evaluator lets Vitest / Mock Service Worker (MSW) suites simulate Mendix Published OData filtering behavior locally in Node/Browser with 100% fidelity—no running Studio Pro container required for CI frontend tests.'
        },
        interviewQuestion: {
          targetFirms: 'Deloitte / Capgemini / Barclays Frontend Platform',
          question: 'How do you write fast CI integration tests for a React/Next.js dashboard backed by Headless Mendix OData v4 without spinning up a full Mendix JVM + PostgreSQL server on every PR?',
          whatInterviewerExpects: 'Using Mock Service Worker (MSW) handlers backed by a lightweight OData v4 $filter/$orderby/$top/$skip evaluator over realistic fixture data, plus OpenAPI/OData $metadata contract assertions.',
          trapToAvoid: 'Mocking fetch() blindly with static hardcoded JSON that ignores $filter or $top query strings, letting filter regressions slip to staging.',
          modelAnswer: '<p>Run Vitest + Mock Service Worker (MSW) intercepting the OData endpoint and executing a small pure-JS OData <code>$filter</code> AST parser and paginator over test fixtures. Because the mock actually parses <code>eq</code>, <code>ne</code>, <code>gt</code>, <code>ge</code>, <code>lt</code>, <code>le</code>, <code>and</code>, <code>or</code>, parentheses, and <code>contains()</code>, React integration tests catch malformed OData URLs, missing quote escaping, and pagination bugs in milliseconds inside CI.</p>'
        },
        beginnerGuide: "<h4>Why Build an OData <code>$filter</code> AST Evaluator?</h4>\n      <p>When your React team builds a Trade Blotter backed by Headless Mendix OData v4, waiting for a full Mendix JVM + PostgreSQL server to run on every pull request slows CI tests to a crawl! An in-memory <strong>OData <code>$filter</code> AST Parser &amp; Evaluator</strong> lets Vitest and Mock Service Worker (MSW) simulate Mendix OData filtering in milliseconds—and also lets your BFF validate incoming <code>$filter</code> expressions safely before forwarding them!</p>\n      <h4>What Breaks With Naive Regex OData Parsers?</h4>\n      <ul>\n        <li><strong>Broken Precedence (<code>and</code> vs <code>or</code>):</strong> Splitting strings on <code>and</code> fails completely on nested parentheses like <code>(Status eq 'OPEN' or Status eq 'HOLD') and Amount gt 1000</code>.</li>\n        <li><strong><code>eval()</code> Security Disasters:</strong> Converting OData filters into JavaScript <code>new Function()</code> / <code>eval()</code> opens remote code execution vulnerabilities!</li>\n      </ul>\n      <h4>Step-by-Step Mental Model (Recursive-Descent Parser)</h4>\n      <ol>\n        <li><strong>Tokenize Safely:</strong> Scan parentheses, identifiers, operators (<code>eq</code>, <code>ne</code>, <code>gt</code>, <code>ge</code>, <code>lt</code>, <code>le</code>, <code>and</code>, <code>or</code>, <code>not</code>), string literals (<code>''</code> unescaped), numbers, and booleans.</li>\n        <li><strong>Respect Grammar Precedence:</strong> Parse <code>OR</code> lowest, then <code>AND</code>, then unary <code>NOT</code>, then primary parentheses/functions (<code>contains</code>, <code>startswith</code>, <code>endswith</code>) and comparisons.</li>\n        <li><strong>Evaluate Purely:</strong> Walk the AST against each record cleanly with zero <code>eval()</code>.</li>\n      </ol>",
        mendixComparison: {
          inMendix: "The Mendix Runtime includes a built-in OData v4 <code>$filter</code> parser that compiles expressions into XPath/SQL ASTs executed against PostgreSQL.",
          inFullStack: "In decoupled React/Node testing &amp; BFF gateways, a lightweight recursive-descent OData AST parser powers fast MSW mocks in CI and strict filter validation/rewriting at the BFF edge.",
          mentalBridge: "Writing a pure OData recursive-descent parser gives your React/BFF codebase 100% behavioral parity with Mendix OData v4 without booting a JVM in unit tests."
        },
        realtimeExample: {
          title: "MSW Mock Handler Simulating Mendix OData Filtering in React CI",
          scenario: "NexusTrade runs 400 React DataGrid integration tests in 3 seconds inside GitHub Actions using Mock Service Worker (MSW) backed by evaluateODataFilter()—testing complex parenthesized filters with zero Mendix server dependency.",
          code: "// Vitest + MSW Mock Handler for Mendix OData v4\nconst filtered = evaluateODataFilter(\n  mockTrades,\n  \"(Status eq 'FLAGGED' or Status eq 'REVIEW') and Notional ge 50000 and contains(Symbol, 'NV')\"\n);\n// Evaluates nested OR inside parentheses, AND precedence, numeric comparison, and contains() cleanly!",
          walkthrough: "The tokenizer parses quoted literals and parentheses, the recursive-descent parser enforces <code>() &gt; not &gt; comparison &gt; and &gt; or</code> precedence, and the evaluator filters <code>mockTrades</code> deterministically with zero <code>eval()</code>."
        },
        interviewQuestions: [
          {
            targetFirms: "Deloitte / Capgemini / Barclays Frontend Platform",
            question: "How do you write fast CI integration tests for a React/Next.js dashboard backed by Headless Mendix OData v4 without spinning up a full Mendix JVM + PostgreSQL server on every PR?",
            whatInterviewerExpects: "Using Mock Service Worker (MSW) handlers backed by a lightweight OData v4 $filter/$orderby/$top/$skip evaluator over realistic fixture data, plus OpenAPI/OData $metadata contract assertions.",
            trapToAvoid: "Mocking fetch() blindly with static hardcoded JSON that ignores $filter or $top query strings, letting filter regressions slip to staging.",
            modelAnswer: "<p>Run Vitest + Mock Service Worker (MSW) intercepting the OData endpoint and executing a small pure-JS OData <code>$filter</code> AST parser and paginator over test fixtures. Because the mock actually parses <code>eq</code>, <code>ne</code>, <code>gt</code>, <code>ge</code>, <code>lt</code>, <code>le</code>, <code>and</code>, <code>or</code>, parentheses, and <code>contains()</code>, React integration tests catch malformed OData URLs, missing quote escaping, and pagination bugs in milliseconds inside CI.</p>"
          },
          {
            targetFirms: "Mendix Engineering / Siemens / Microsoft",
            question: "In OData v4, why does \"A or B and C\" evaluate as \"A or (B and C)\" instead of \"(A or B) and C\", and how does a recursive-descent parser model that?",
            whatInterviewerExpects: "Standard boolean operator precedence binds NOT tightest, then AND, then OR; recursive-descent puts parseOr() calling parseAnd() which calls parseNot()/parsePrimary().",
            trapToAvoid: "Evaluating logical operators left-to-right with equal precedence.",
            modelAnswer: "<p>In OData v4 (and SQL), <code>and</code> has higher precedence than <code>or</code>. In a recursive-descent parser, higher-precedence rules sit deeper in the call tree: <code>parseOr()</code> splits on <code>or</code> and delegates each branch to <code>parseAnd()</code>, which splits on <code>and</code> and delegates to <code>parseNot()</code>/<code>parsePrimary()</code>—naturally producing <code>A or (B and C)</code>.</p>"
          },
          {
            targetFirms: "Deloitte / Capgemini",
            question: "How can a BFF gateway reuse an OData $filter AST parser in production before forwarding queries to Mendix?",
            whatInterviewerExpects: "To inspect the parsed AST for security/performance rules: reject disallowed fields, cap maximum predicate depth/OR clauses, and prevent expensive unindexed contains() scans on multi-million-row columns.",
            trapToAvoid: "Saying AST parsing is only useful for frontend unit tests.",
            modelAnswer: "<p>Parsing untrusted client <code>$filter</code> strings into an AST at the BFF lets you enforce governance policies before touching Mendix—such as blocking filters on unindexed columns, rejecting overly complex OR trees, or injecting mandatory tenant predicates cleanly into the AST.</p>"
          }
        ],
        problemStatement: `<p>Implement <code>evaluateODataFilter(records, filterExpr)</code> using a safe lexer + recursive-descent AST evaluator (without <code>eval</code>).</p>
<h4>Supported Grammar</h4>
<ul>
  <li>Logical operators (case-insensitive): <code>or</code> (lower precedence), <code>and</code> (higher precedence), and parentheses <code>( ... )</code>.</li>
  <li>Comparison operators: <code>eq</code>, <code>ne</code>, <code>gt</code>, <code>lt</code>, <code>ge</code>, <code>le</code> between a record field identifier and a literal (<code>'string'</code> with <code>''</code> unescaping, number, <code>true</code>, <code>false</code>, or <code>null</code>).</li>
  <li>Function call: <code>contains(fieldName, 'substring')</code> (case-sensitive substring check on string fields).</li>
  <li>Empty or whitespace-only <code>filterExpr</code> returns a shallow copy of all <code>records</code>.</li>
</ul>
<h4>Example</h4>
<pre><code>evaluateODataFilter(
  [{ Status: 'OPEN', Amount: 120000, Name: 'Apex Bank' }, { Status: 'CLOSED', Amount: 500000, Name: 'Apex Bank' }],
  "(Status eq 'OPEN' or Status eq 'PENDING') and Amount ge 100000 and contains(Name,'Apex')"
);
// [{ Status: 'OPEN', Amount: 120000, Name: 'Apex Bank' }]</code></pre>`,
        functionName: 'evaluateODataFilter',
        starterCode: `/**
 * Parses and evaluates an OData v4 $filter expression safely via recursive-descent AST.
 * @param {Array<Object>} records
 * @param {string} filterExpr
 * @returns {Array<Object>}
 */
function evaluateODataFilter(records, filterExpr) {
  // Implement OData lexer, recursive-descent parser, and row evaluator
}`,
        referenceSolution: `function evaluateODataFilter(records, filterExpr) {
  const safeRecords = (records || []).map(r => ({ ...r }));
  if (!filterExpr || !filterExpr.trim()) return safeRecords;

  const tokenize = (input) => {
    const tokens = [];
    let i = 0;
    const len = input.length;

    while (i < len) {
      const ch = input[i];
      if (ch === ' ' || ch === '\\t' || ch === '\\n' || ch === '\\r') {
        i++;
        continue;
      }
      if (ch === '(' || ch === ')' || ch === ',') {
        tokens.push({ type: ch, value: ch });
        i++;
        continue;
      }
      if (ch === "'") {
        i++;
        let str = '';
        while (i < len) {
          if (input[i] === "'") {
            if (input[i + 1] === "'") {
              str += "'";
              i += 2;
            } else {
              i++;
              break;
            }
          } else {
            str += input[i++];
          }
        }
        tokens.push({ type: 'STRING', value: str });
        continue;
      }
      if (ch === '-' || (ch >= '0' && ch <= '9')) {
        const start = i;
        if (ch === '-') i++;
        while (i < len && ((input[i] >= '0' && input[i] <= '9') || input[i] === '.')) i++;
        tokens.push({ type: 'NUMBER', value: Number(input.slice(start, i)) });
        continue;
      }
      if ((ch >= 'A' && ch <= 'Z') || (ch >= 'a' && ch <= 'z') || ch === '_') {
        const start = i;
        while (i < len && /[A-Za-z0-9_.]/.test(input[i])) i++;
        const word = input.slice(start, i);
        const lower = word.toLowerCase();
        if (lower === 'true' || lower === 'false') {
          tokens.push({ type: 'BOOL', value: lower === 'true' });
        } else if (lower === 'null') {
          tokens.push({ type: 'NULL', value: null });
        } else if (lower === 'and' || lower === 'or') {
          tokens.push({ type: 'LOGIC', value: lower });
        } else if (['eq', 'ne', 'gt', 'lt', 'ge', 'le'].includes(lower)) {
          tokens.push({ type: 'OP', value: lower });
        } else {
          tokens.push({ type: 'IDENT', value: word });
        }
        continue;
      }
      throw new Error('Unexpected character in OData filter: ' + ch);
    }
    return tokens;
  };

  const tokens = tokenize(filterExpr);
  let pos = 0;
  const peek = () => tokens[pos] || null;
  const consume = () => tokens[pos++];

  const parseOr = () => {
    let left = parseAnd();
    while (peek() && peek().type === 'LOGIC' && peek().value === 'or') {
      consume();
      const right = parseAnd();
      left = { kind: 'OR', left, right };
    }
    return left;
  };

  const parseAnd = () => {
    let left = parsePrimary();
    while (peek() && peek().type === 'LOGIC' && peek().value === 'and') {
      consume();
      const right = parsePrimary();
      left = { kind: 'AND', left, right };
    }
    return left;
  };

  const parsePrimary = () => {
    const tok = peek();
    if (!tok) throw new Error('Unexpected end of filter');

    if (tok.type === '(') {
      consume();
      const inner = parseOr();
      if (!peek() || peek().type !== ')') throw new Error('Missing closing parenthesis');
      consume();
      return inner;
    }

    if (tok.type === 'IDENT' && tok.value.toLowerCase() === 'contains' && tokens[pos + 1] && tokens[pos + 1].type === '(') {
      consume(); // contains
      consume(); // (
      const fieldTok = consume();
      const commaTok = consume();
      const valTok = consume();
      const closeTok = consume();
      if (!fieldTok || commaTok.type !== ',' || !valTok || closeTok.type !== ')') {
        throw new Error('Invalid contains() expression');
      }
      return { kind: 'CONTAINS', field: fieldTok.value, value: String(valTok.value) };
    }

    if (tok.type === 'IDENT') {
      const fieldTok = consume();
      const opTok = consume();
      const valTok = consume();
      if (!opTok || opTok.type !== 'OP' || !valTok) {
        throw new Error('Invalid comparison expression');
      }
      return { kind: 'CMP', field: fieldTok.value, op: opTok.value, value: valTok.value };
    }

    throw new Error('Unexpected token: ' + JSON.stringify(tok));
  };

  const ast = parseOr();

  const evalNode = (node, row) => {
    switch (node.kind) {
      case 'OR': return evalNode(node.left, row) || evalNode(node.right, row);
      case 'AND': return evalNode(node.left, row) && evalNode(node.right, row);
      case 'CONTAINS': {
        const fv = row[node.field];
        return typeof fv === 'string' && fv.includes(node.value);
      }
      case 'CMP': {
        const l = row[node.field];
        const r = node.value;
        switch (node.op) {
          case 'eq': return l === r;
          case 'ne': return l !== r;
          case 'gt': return l !== null && l !== undefined && l > r;
          case 'lt': return l !== null && l !== undefined && l < r;
          case 'ge': return l !== null && l !== undefined && l >= r;
          case 'le': return l !== null && l !== undefined && l <= r;
          default: return false;
        }
      }
      default: return false;
    }
  };

  return safeRecords.filter(row => evalNode(ast, row));
}`,
        hints: [
          'Encode operator precedence cleanly with three grammar functions: <code>parseOr()</code> calls <code>parseAnd()</code>, which calls <code>parsePrimary()</code>, and parentheses recurse back into <code>parseOr()</code>.',
          'Handle doubled OData single quotes (<code>\'\'</code>) inside the lexer\'s string loop so values like <code>\'O\'\'Brien\'</code> evaluate as <code>O\'Brien</code>.'
        ],
        tests: [
          {
            description: 'Evaluates nested parentheses, OR/AND precedence, contains(), and numeric ge',
            input: [
              [
                { Status: 'OPEN', Amount: 150000, Counterparty: 'Apex Bank' },
                { Status: 'PENDING', Amount: 80000, Counterparty: 'Apex Bank' },
                { Status: 'CLOSED', Amount: 500000, Counterparty: 'Apex Bank' },
                { Status: 'OPEN', Amount: 200000, Counterparty: 'Other Corp' }
              ],
              "(Status eq 'OPEN' or Status eq 'PENDING') and Amount ge 100000 and contains(Counterparty,'Apex')"
            ],
            expected: [
              { Status: 'OPEN', Amount: 150000, Counterparty: 'Apex Bank' }
            ]
          },
          {
            description: 'Evaluates OData doubled-quote strings, booleans, null checks, and ne/lt',
            input: [
              [
                { Name: "O'Brien", Verified: true, Notes: null, Score: 15 },
                { Name: "O'Brien", Verified: false, Notes: 'ok', Score: 15 }
              ],
              "Name eq 'O''Brien' and Verified eq true and Notes eq null and Score lt 20"
            ],
            expected: [
              { Name: "O'Brien", Verified: true, Notes: null, Score: 15 }
            ]
          },
          {
            description: 'Returns shallow copies of all records when filterExpr is blank',
            input: [
              [{ Id: 1 }, { Id: 2 }],
              '   '
            ],
            expected: [{ Id: 1 }, { Id: 2 }]
          }
        ]
      },
      {
        id: 'mx-30',
        title: 'OData @odata.etag Optimistic Update Guard',
        tier: 'Tier 4: Headless Mendix, OData v4 & Decoupled APIs',
        difficulty: 'Intermediate',
        xp: 180,
        conceptExplanation: `<h4>Enforcing HTTP <code>If-Match</code> Preconditions on Headless Mendix OData Mutations</h4>
<p>When Headless Mendix serves OData v4 resources with optimistic concurrency enabled, every returned entity includes an <code>@odata.etag</code> header/property (for example, <code>W/"v3"</code>). Decoupled React clients calling <code>PATCH</code> or <code>DELETE</code> must pass that exact token in the <code>If-Match</code> header.</p>
<ul>
  <li><strong>Missing <code>If-Match</code> &rarr; <code>428 Precondition Required</code>:</strong> Prevents careless client scripts from bypassing optimistic concurrency.</li>
  <li><strong>Stale <code>If-Match</code> &rarr; <code>412 Precondition Failed</code>:</strong> Indicates another analyst or background Mendix microflow updated the entity since the client fetched it—prompting React Query to invalidate and refetch fresh state.</li>
</ul>`,
        mendixRosetta: {
          title: 'OData @odata.etag If-Match vs. TanStack Query Optimistic Conflict Recovery',
          explanation: 'Pairing Mendix OData @odata.etag headers with HTTP 412 handling in TanStack Query useMutation onError callbacks gives decoupled React SPAs bank-grade lost-update protection without server-side pessimistic locks.'
        },
        interviewQuestion: {
          targetFirms: 'ING / HSBC / Mendix Decoupled UI Architecture',
          question: 'How does Mendix Published OData v4 prevent two React users from overwriting each other\'s PATCH edits, and what HTTP status codes should your React client handle?',
          whatInterviewerExpects: 'Explaining @odata.etag emission on GET, forwarding If-Match on PATCH/DELETE, handling 428 Precondition Required (when header omitted) and 412 Precondition Failed (stale ETag), and prompting/refetching via TanStack Query.',
          trapToAvoid: 'Saying OData automatically locks the database row when a React component renders a form.',
          modelAnswer: '<p>Mendix Published OData uses optimistic concurrency via <code>@odata.etag</code> rather than holding open DB row locks across browser sessions. On <code>GET</code>, the client caches the entity\'s <code>@odata.etag</code> inside its React Query record and sends it back as <code>If-Match</code> on <code>PATCH</code>/<code>DELETE</code>. If omitted when required, the server returns <code>428 Precondition Required</code>; if another workflow already bumped the entity version, Mendix rejects the write with <code>412 Precondition Failed</code>, allowing the React UI to refetch fresh data and surface a conflict merge banner.</p>'
        },
        beginnerGuide: "<h4>What Is <code>@odata.etag</code> and Optimistic Locking?</h4>\n      <p>Every time your React app fetches a TradeAlert from Mendix OData v4, Mendix attaches a version fingerprint called <code>@odata.etag</code> (for example, <code>W/\"v4\"</code> or a hash). When React sends a <code>PATCH</code> request back to update that alert, it includes <code>If-Match: &lt;etag&gt;</code>. If someone else modified the record in the meantime, Mendix refuses the overwrite with <strong><code>412 Precondition Failed</code></strong>!</p>\n      <h4>What Breaks in Decoupled React + Mendix Apps?</h4>\n      <ul>\n        <li><strong>Blind <code>PATCH</code> Overwrites:</strong> Sending <code>PATCH</code> without an <code>If-Match</code> header lets stale browser tabs silently overwrite newer compliance rulings!</li>\n        <li><strong>Missing <code>428</code> vs <code>412</code> Handling:</strong> If your server skips checking for a missing <code>If-Match</code> header (<code>428 Precondition Required</code>), clients that forget the header bypass optimistic locking completely!</li>\n      </ul>\n      <h4>Step-by-Step Mental Model</h4>\n      <ol>\n        <li><strong>Require Precondition Header (<code>428</code>):</strong> Reject any <code>PATCH</code> lacking an <code>If-Match</code> header immediately with <code>428 Precondition Required</code>.</li>\n        <li><strong>Compare ETags (<code>412</code>):</strong> Unless wildcard <code>*</code> is supplied, verify <code>ifMatchHeader === currentEntity.etag</code>—returning <code>412 Precondition Failed</code> on mismatch!</li>\n        <li><strong>Apply Patch &amp; Rotate ETag (<code>200</code>):</strong> Merge changes, increment version/rotate ETag, and return the fresh entity so the client has the new ETag for its next edit.</li>\n      </ol>",
        mendixComparison: {
          inMendix: "Enabling \"Use optimistic locking\" (ETag support) on an entity in Mendix Published OData v4 automatically emits <code>@odata.etag</code> on reads and enforces <code>If-Match</code> checks on <code>PATCH</code>/<code>DELETE</code>.",
          inFullStack: "In React + TanStack Query, your mutation passes <code>If-Match: alert['@odata.etag']</code> and catches HTTP <code>412</code> in <code>onError</code> to show a Conflict Resolution diff modal instead of crashing.",
          mentalBridge: "<code>applyODataEtagPatch()</code> implements the exact HTTP RFC 9110 + OData v4 optimistic concurrency contract between React and Mendix."
        },
        realtimeExample: {
          title: "NexusTrade React TanStack Query Mutation with 412 Conflict Recovery",
          scenario: "Analyst A approves a TradeAlert on her screen while Analyst B already escalated it 10 seconds earlier. Mendix OData rejects Analyst A's stale If-Match header with 412 Precondition Failed, prompting Analyst A to refresh before deciding.",
          code: "// OData PATCH Handler Enforcing 428 / 412 / 200\nconst res = applyODataEtagPatch(\n  { id: 'alt-9', version: 2, etag: '\"v2\"', data: { status: 'ESCALATED', notes: 'Sanctions' } },\n  '\"v1\"', // Stale ETag from Analyst A's React state\n  { status: 'APPROVED' }\n);\n// res => { status: 412, updated: false, error: 'PRECONDITION_FAILED' }\n// React TanStack Query onError(412) invalidates queryKey ['tradeAlert', 'alt-9'] & opens merge modal!",
          walkthrough: "Notice the strict two-gate check: missing <code>If-Match</code> returns <code>428</code> (forcing every client to participate in concurrency control), stale <code>\"v1\"</code> vs <code>\"v2\"</code> returns <code>412</code>, and only a matching ETag commits the patch and advances the ETag to <code>\"v3\"</code>."
        },
        interviewQuestions: [
          {
            targetFirms: "ING / HSBC / Mendix Decoupled UI Architecture",
            question: "How does Mendix Published OData v4 prevent two React users from overwriting each other's PATCH edits, and what HTTP status codes should your React client handle?",
            whatInterviewerExpects: "Explaining @odata.etag emission on GET, forwarding If-Match on PATCH/DELETE, handling 428 Precondition Required (when header omitted) and 412 Precondition Failed (stale ETag), and prompting/refetching via TanStack Query.",
            trapToAvoid: "Saying OData automatically locks the database row when a React component renders a form.",
            modelAnswer: "<p>Mendix Published OData uses optimistic concurrency via <code>@odata.etag</code> rather than holding open DB row locks across browser sessions. On <code>GET</code>, the client caches the entity's <code>@odata.etag</code> inside its React Query record and sends it back as <code>If-Match</code> on <code>PATCH</code>/<code>DELETE</code>. If omitted when required, the server returns <code>428 Precondition Required</code>; if another workflow already bumped the entity version, Mendix rejects the write with <code>412 Precondition Failed</code>, allowing the React UI to refetch fresh data and surface a conflict merge banner.</p>"
          },
          {
            targetFirms: "Siemens / ABN AMRO / Microsoft",
            question: "Why must a successful PATCH response return the newly rotated @odata.etag to the React client (or trigger query invalidation)?",
            whatInterviewerExpects: "If the user edits the same form a second time without reloading, keeping the old ETag causes a self-inflicted 412 Precondition Failed on the very next save!",
            trapToAvoid: "Ignoring the response ETag header after a successful PATCH.",
            modelAnswer: "<p>After a successful <code>PATCH</code>, the server bumps the entity version and generates a new ETag (e.g. <code>\"v2\"</code> &rarr; <code>\"v3\"</code>). If React keeps holding <code>\"v2\"</code> in state and the analyst clicks Save again, Mendix will reject their own next edit with <code>412 Precondition Failed</code>! Always update the TanStack Query cache with the returned ETag or invalidate the query immediately.</p>"
          },
          {
            targetFirms: "Google / Atlassian",
            question: "When should a React BFF allow If-Match: * versus forbidding wildcards on PATCH?",
            whatInterviewerExpects: "Wildcard * asserts only \"resource exists\" and bypasses stale-version protection; disallow * on interactive user edits and permit it only for intentional idempotent admin overwrites if ever.",
            trapToAvoid: "Letting frontend clients hardcode If-Match: * just to silence 428 errors!",
            modelAnswer: "<p>Sending <code>If-Match: *</code> defeats lost-update detection because it matches any current version of an existing row. Production compliance APIs either disallow <code>*</code> on human-edited endpoints or restrict it strictly to automated system overwrite endpoints—interactive React forms must always send the exact <code>@odata.etag</code> they read.</p>"
          }
        ],
        problemStatement: `<p>Implement <code>applyODataEtagPatch(currentEntity, ifMatchHeader, patchBody)</code> enforcing HTTP OData v4 <code>If-Match</code> ETag preconditions.</p>
<h4>Parameters</h4>
<ul>
  <li><code>currentEntity</code>: <code>{ id: string, version: number, etag: string, data: Object }</code>.</li>
  <li><code>ifMatchHeader</code>: String or <code>null</code>/<code>undefined</code>.</li>
  <li><code>patchBody</code>: Object of attributes to merge into <code>data</code>.</li>
</ul>
<h4>Rules</h4>
<ul>
  <li>If <code>ifMatchHeader</code> is missing, <code>null</code>, or blank whitespace: return <code>{ status: 428, updated: false, entity: currentEntity, error: 'PRECONDITION_REQUIRED' }</code>.</li>
  <li>If <code>ifMatchHeader !== '*'</code> and <code>ifMatchHeader !== currentEntity.etag</code>: return <code>{ status: 412, updated: false, entity: currentEntity, error: 'ETAG_MISMATCH' }</code>.</li>
  <li>Otherwise bump <code>nextVersion = currentEntity.version + 1</code>, compute <code>nextEtag = 'W/"v' + nextVersion + '"'</code>, shallow-merge <code>patchBody</code> onto a fresh copy of <code>data</code>, and return <code>{ status: 200, updated: true, entity: { id: currentEntity.id, version: nextVersion, etag: nextEtag, data: mergedData }, error: null }</code>.</li>
</ul>
<h4>Example</h4>
<pre><code>applyODataEtagPatch(
  { id: 'T1', version: 2, etag: 'W/"v2"', data: { status: 'OPEN' } },
  'W/"v2"',
  { status: 'APPROVED' }
);
// status: 200, updated: true, entity.etag: 'W/"v3"'</code></pre>`,
        functionName: 'applyODataEtagPatch',
        starterCode: `/**
 * Enforces OData v4 If-Match @odata.etag preconditions (428 / 412 / 200) on entity PATCH updates.
 * @param {{ id: string, version: number, etag: string, data: Object }} currentEntity
 * @param {string|null|undefined} ifMatchHeader
 * @param {Object} patchBody
 * @returns {{ status: number, updated: boolean, entity: Object, error: string|null }}
 */
function applyODataEtagPatch(currentEntity, ifMatchHeader, patchBody) {
  // Implement ETag precondition validation and version bump
}`,
        referenceSolution: `function applyODataEtagPatch(currentEntity, ifMatchHeader, patchBody) {
  const cloneEntity = {
    ...currentEntity,
    data: { ...(currentEntity.data || {}) }
  };

  if (typeof ifMatchHeader !== 'string' || ifMatchHeader.trim() === '') {
    return {
      status: 428,
      updated: false,
      entity: cloneEntity,
      error: 'PRECONDITION_REQUIRED'
    };
  }

  const trimmed = ifMatchHeader.trim();
  if (trimmed !== '*' && trimmed !== currentEntity.etag) {
    return {
      status: 412,
      updated: false,
      entity: cloneEntity,
      error: 'ETAG_MISMATCH'
    };
  }

  const nextVersion = currentEntity.version + 1;
  return {
    status: 200,
    updated: true,
    entity: {
      id: currentEntity.id,
      version: nextVersion,
      etag: \`W/"v\${nextVersion}"\`,
      data: { ...cloneEntity.data, ...(patchBody || {}) }
    },
    error: null
  };
}`,
        hints: [
          'Check for missing/blank <code>ifMatchHeader</code> first to return <code>428 PRECONDITION_REQUIRED</code> before checking mismatch (<code>412</code>).',
          'Support the HTTP wildcard <code>*</code> as well as exact ETag match, and always return a fresh cloned <code>entity</code> without mutating the input object.'
        ],
        tests: [
          {
            description: 'Commits patch, bumps version, and issues new weak ETag when If-Match matches',
            input: [
              { id: 'TR-1', version: 4, etag: 'W/"v4"', data: { status: 'OPEN', notes: 'Init' } },
              'W/"v4"',
              { status: 'APPROVED' }
            ],
            expected: {
              status: 200,
              updated: true,
              entity: { id: 'TR-1', version: 5, etag: 'W/"v5"', data: { status: 'APPROVED', notes: 'Init' } },
              error: null
            }
          },
          {
            description: 'Returns 412 ETAG_MISMATCH on stale ETag header',
            input: [
              { id: 'TR-1', version: 4, etag: 'W/"v4"', data: { status: 'OPEN' } },
              'W/"v3"',
              { status: 'APPROVED' }
            ],
            expected: {
              status: 412,
              updated: false,
              entity: { id: 'TR-1', version: 4, etag: 'W/"v4"', data: { status: 'OPEN' } },
              error: 'ETAG_MISMATCH'
            }
          },
          {
            description: 'Returns 428 PRECONDITION_REQUIRED when If-Match header is missing',
            input: [
              { id: 'TR-1', version: 1, etag: 'W/"v1"', data: { status: 'OPEN' } },
              null,
              { status: 'CLOSED' }
            ],
            expected: {
              status: 428,
              updated: false,
              entity: { id: 'TR-1', version: 1, etag: 'W/"v1"', data: { status: 'OPEN' } },
              error: 'PRECONDITION_REQUIRED'
            }
          },
          {
            description: 'Accepts wildcard If-Match: * override',
            input: [
              { id: 'TR-2', version: 2, etag: 'W/"v2"', data: { status: 'OPEN' } },
              '*',
              { status: 'FORCE_CLOSED' }
            ],
            expected: {
              status: 200,
              updated: true,
              entity: { id: 'TR-2', version: 3, etag: 'W/"v3"', data: { status: 'FORCE_CLOSED' } },
              error: null
            }
          }
        ]
      },
      {
        id: 'mx-31',
        title: 'Published REST Import Mapping Schema Drift Guard',
        tier: 'Tier 4: Headless Mendix, OData v4 & Decoupled APIs',
        difficulty: 'Hard',
        xp: 220,
        conceptExplanation: `<h4>Defending Mendix Import Mappings Against Upstream DTO Schema Drift</h4>
<p>In decoupled enterprise integrations, upstream microservices occasionally rename fields, widen enums, or pass strings where numbers are expected. Mendix's built-in JSON Import Mappings quietly coerce missing properties to <code>empty</code> (null)—which can silently erase balances or bypass downstream checks unless a strict schema contract gatekeeper validates payloads first.</p>
<ul>
  <li><strong>Strict Gatekeeping:</strong> Reject missing required properties, type mismatches (distinguishing <code>array</code> vs plain <code>object</code>), and unknown enum values with <code>400/422</code> diagnostics, while stripping unmapped unknown fields to prevent mass-assignment pollution.</li>
</ul>`,
        mendixRosetta: {
          title: 'Mendix Import Mapping Contract Guard vs. Zod Strict Strip Parsing',
          explanation: 'Running a contract guard ahead of Mendix JSON Import Mappings replicates Zod z.object(...).strict() / strip parsing in TypeScript BFFs: preventing unexpected types, missing required fields, and mass-assignment fields from reaching core domain persistence.'
        },
        interviewQuestion: {
          targetFirms: 'Deloitte / Accenture Integration Architect / Barclays',
          question: 'An upstream payment service renames "settlementCurrency" to "ccy" without warning, and your Mendix Import Mapping quietly imports empty currency values instead of failing. How do you harden Published REST ingestion against silent schema drift?',
          whatInterviewerExpects: 'Adding explicit contract validation (JSON Schema / OpenAPI validation in BFF or Java Action) before Import Mapping execution, distinguishing required vs optional fields, enforcing enum/type checks, and alerting on stripped unknown fields.',
          trapToAvoid: 'Assuming Mendix Import Mappings automatically throw HTTP 400 when an expected JSON property is missing.',
          modelAnswer: '<p>Mendix JSON Import Mappings map missing JSON keys to <code>empty</code> without raising a validation error on their own. To fail loudly on upstream schema drift, validate incoming JSON against a versioned JSON Schema / OpenAPI contract (in an API Gateway, BFF Zod layer, or pre-mapping Java Action) before mapping into Mendix entities—rejecting missing required properties, type mismatches, and unknown enums with <code>422 Unprocessable Entity</code> while stripping undeclared attributes.</p>'
        },
        beginnerGuide: "<h4>What Is Schema Drift in Published REST Import Mappings?</h4>\n      <p>Imagine an upstream payment partner silently renames a JSON key from <code>currency</code> to <code>ccy</code>—or sends <code>\"1000\"</code> as a string instead of a number. In Mendix, a default JSON Import Mapping quietly skips missing keys and writes <code>null</code> or empty defaults straight into your database without throwing an error!</p>\n      <h4>What Breaks in Monolithic Mendix Apps?</h4>\n      <ul>\n        <li><strong>Silent Null Corruption:</strong> Renamed upstream fields land as <code>empty</code> attributes in production ledgers until reconciliation breaks days later.</li>\n        <li><strong>Mass-Assignment Injection:</strong> Unexpected extra properties in incoming JSON (like <code>isAdminApproved: true</code>) must be stripped before reaching domain entities.</li>\n      </ul>\n      <h4>Step-by-Step Mental Model</h4>\n      <ol>\n        <li><strong>Enforce Required Keys:</strong> Reject any payload missing a key listed in <code>schema.required</code>.</li>\n        <li><strong>Validate Types &amp; Enums:</strong> Check JavaScript types accurately (distinguishing <code>array</code> vs <code>object</code>!) and verify enum values.</li>\n        <li><strong>Strip Unknown Fields:</strong> Emit only declared fields into <code>sanitizedPayload</code> and log removed keys in <code>strippedUnknownFields</code>.</li>\n      </ol>",
        mendixComparison: {
          inMendix: "Visual JSON Structure + Import Mapping silently ignores unmapped JSON keys and maps missing optional attributes to <code>empty</code> unless wrapped in a validation microflow or pre-mapping Java schema guard.",
          inFullStack: "In TypeScript/Node.js BFFs, <strong>Zod</strong> (<code>z.object(...).strip()</code> or <code>.strict()</code>) parses incoming JSON at the HTTP boundary and rejects schema drift with HTTP <code>400</code>/<code>422</code>.",
          mentalBridge: "<code>validateMappingContract()</code> gives Mendix Published REST endpoints a strict Zod-style boundary contract ahead of Import Mapping."
        },
        realtimeExample: {
          title: "NexusTrade Clearinghouse Import Contract Shield",
          scenario: "A clearinghouse partner upgrades their settlement webhook and accidentally renames currency to ccy while adding an unexpected debugFlag field. The schema drift guard rejects the broken contract immediately before Mendix Import Mapping writes empty currency rows.",
          code: "// BFF / REST Ingestion Contract Validator\nconst check = validateMappingContract(\n  {\n    required: ['tradeId', 'currency', 'notional'],\n    fields: {\n      tradeId: { type: 'string' },\n      currency: { type: 'string', enum: ['USD', 'EUR', 'GBP'] },\n      notional: { type: 'number' }\n    }\n  },\n  { tradeId: 'TR-99', ccy: 'USD', notional: 50000, debugFlag: true }\n);\n// check.valid === false (missing 'currency'), strippedUnknownFields: ['ccy', 'debugFlag']",
          walkthrough: "Instead of silently saving an order with an empty currency, <code>validateMappingContract()</code> reports <code>REQUIRED_MISSING</code> on <code>currency</code> and logs <code>ccy</code> and <code>debugFlag</code> in <code>strippedUnknownFields</code> for partner alerting."
        },
        interviewQuestions: [
          {
            targetFirms: "Deloitte / Accenture Integration Architect / Barclays",
            question: "An upstream payment service renames \"settlementCurrency\" to \"ccy\" without warning, and your Mendix Import Mapping quietly imports empty currency values instead of failing. How do you harden Published REST ingestion against silent schema drift?",
            whatInterviewerExpects: "Adding explicit contract validation (JSON Schema / OpenAPI validation in BFF or Java Action) before Import Mapping execution, distinguishing required vs optional fields, enforcing enum/type checks, and alerting on stripped unknown fields.",
            trapToAvoid: "Assuming Mendix Import Mappings automatically throw HTTP 400 when an expected JSON property is missing.",
            modelAnswer: "<p>Mendix JSON Import Mappings map missing JSON keys to <code>empty</code> without raising a validation error on their own. To fail loudly on upstream schema drift, validate incoming JSON against a versioned JSON Schema / OpenAPI contract (in an API Gateway, BFF Zod layer, or pre-mapping Java Action) before mapping into Mendix entities—rejecting missing required properties, type mismatches, and unknown enums with <code>422 Unprocessable Entity</code> while stripping undeclared attributes.</p>"
          },
          {
            targetFirms: "Stripe / Deloitte / Siemens",
            question: "When should a schema validator strip unknown fields silently vs. reject the entire request with 400 Bad Request?",
            whatInterviewerExpects: "Follow Postel's Law / Tolerant Reader for additive optional fields from trusted partners (strip unknown extras safely), while failing fast on missing required fields or type mismatches; reject strict-mode unknown keys on security-critical internal contracts.",
            trapToAvoid: "Saying you should always crash every consumer whenever an upstream partner adds one new optional metadata field.",
            modelAnswer: "<p>Using the <strong>Tolerant Reader</strong> pattern, stripping unmapped additive fields lets upstream partners roll out new optional properties without breaking your integration, while strictly asserting <code>required</code> fields, types, and enums catches breaking renames like <code>currency</code> &rarr; <code>ccy</code> immediately. Use strict unknown-field rejection only for security-sensitive or closed internal contracts.</p>"
          },
          {
            targetFirms: "ABN AMRO / Capgemini",
            question: "Why does JavaScript typeof value === \"object\" cause a classic validation bug if you do not check Array.isArray(value) and value !== null?",
            whatInterviewerExpects: "In JavaScript, typeof null === \"object\" and typeof [] === \"object\"; validators must test Array.isArray and null explicitly.",
            trapToAvoid: "Checking typeof val === \"object\" directly for object fields.",
            modelAnswer: "<p>In JavaScript, both <code>null</code> and arrays report <code>typeof x === \"object\"</code>. A naive check lets <code>null</code> or <code>[1, 2]</code> pass an <code>object</code> schema rule and crash downstream property lookups. Always check <code>Array.isArray()</code> first and guard against <code>null</code>.</p>"
          }
        ],
        problemStatement: `<p>Implement <code>validateMappingContract(schema, payload)</code> to enforce strict DTO types, required fields, enums, and unknown-field stripping.</p>
<h4>Parameters</h4>
<ul>
  <li><code>schema</code>: <code>{ required: string[], fields: { [key: string]: { type: 'string'|'number'|'boolean'|'array'|'object', enum?: any[] } } }</code>.</li>
  <li><code>payload</code>: Incoming plain JSON object.</li>
</ul>
<h4>Rules</h4>
<ul>
  <li>Check every key in <code>schema.required</code> (sorted order or schema order? Sort required keys alphabetically for deterministic error reporting? Wait: check <code>schema.required</code> in array order, and check type/enum across present fields in sorted key order): if <code>payload[k] === undefined || payload[k] === null</code>, push <code>{ field: k, reason: 'REQUIRED_MISSING' }</code>.</li>
  <li>For each key present in <code>payload</code> (sorted alphabetically):
    <ul>
      <li>If not declared in <code>schema.fields</code>: add to <code>strippedUnknownFields</code> and omit from <code>sanitizedPayload</code>.</li>
      <li>If declared: check exact JS type (<code>'array'</code> requires <code>Array.isArray(val)</code>; <code>'object'</code> requires <code>val !== null &amp;&amp; typeof val === 'object' &amp;&amp; !Array.isArray(val)</code>; <code>'number'</code> requires <code>typeof val === 'number' &amp;&amp; Number.isFinite(val)</code>; <code>'string'</code>/<code>'boolean'</code> check <code>typeof</code>). On mismatch, push <code>{ field: k, reason: 'TYPE_MISMATCH' }</code>.</li>
      <li>If type matches and <code>fieldSpec.enum</code> exists and <code>!fieldSpec.enum.includes(val)</code>, push <code>{ field: k, reason: 'ENUM_VIOLATION' }</code>.</li>
      <li>If valid, copy <code>val</code> into <code>sanitizedPayload[k]</code>.</li>
    </ul>
  </li>
  <li>Return <code>{ valid: errors.length === 0, errors, sanitizedPayload, strippedUnknownFields }</code>.</li>
</ul>
<h4>Example</h4>
<pre><code>validateMappingContract(
  { required: ['ccy'], fields: { ccy: { type: 'string', enum: ['USD', 'EUR'] }, amt: { type: 'number' } } },
  { ccy: 'USD', amt: 500, extraHack: true }
);
// { valid: true, errors: [], sanitizedPayload: { ccy: 'USD', amt: 500 }, strippedUnknownFields: ['extraHack'] }</code></pre>`,
        functionName: 'validateMappingContract',
        starterCode: `/**
 * Validates incoming REST DTOs against an Import Mapping schema and strips unknown fields.
 * @param {{ required: string[], fields: Object }} schema
 * @param {Object} payload
 * @returns {{ valid: boolean, errors: Array, sanitizedPayload: Object, strippedUnknownFields: string[] }}
 */
function validateMappingContract(schema, payload) {
  // Implement strict schema validation and unknown-field stripping
}`,
        referenceSolution: `function validateMappingContract(schema, payload) {
  const input = (payload && typeof payload === 'object' && !Array.isArray(payload)) ? payload : {};
  const required = (schema && schema.required) || [];
  const fields = (schema && schema.fields) || {};
  const errors = [];
  const sanitizedPayload = {};
  const strippedUnknownFields = [];

  for (const reqKey of required) {
    if (input[reqKey] === undefined || input[reqKey] === null) {
      errors.push({ field: reqKey, reason: 'REQUIRED_MISSING' });
    }
  }

  const checkType = (val, expectedType) => {
    if (expectedType === 'array') return Array.isArray(val);
    if (expectedType === 'object') return val !== null && typeof val === 'object' && !Array.isArray(val);
    if (expectedType === 'number') return typeof val === 'number' && Number.isFinite(val);
    return typeof val === expectedType;
  };

  for (const key of Object.keys(input).sort()) {
    if (!Object.prototype.hasOwnProperty.call(fields, key)) {
      strippedUnknownFields.push(key);
      continue;
    }

    const val = input[key];
    if (val === undefined || val === null) continue;

    const spec = fields[key];
    if (!checkType(val, spec.type)) {
      errors.push({ field: key, reason: 'TYPE_MISMATCH' });
      continue;
    }

    if (Array.isArray(spec.enum) && !spec.enum.includes(val)) {
      errors.push({ field: key, reason: 'ENUM_VIOLATION' });
      continue;
    }

    sanitizedPayload[key] = val;
  }

  return {
    valid: errors.length === 0,
    errors,
    sanitizedPayload,
    strippedUnknownFields
  };
}`,
        hints: [
          'Notice that in JavaScript <code>typeof [] === "object"</code> and <code>typeof null === "object"</code>, so write an explicit <code>checkType</code> helper distinguishing arrays from plain objects.',
          'Always separate unknown properties into <code>strippedUnknownFields</code> rather than forwarding them into <code>sanitizedPayload</code>.'
        ],
        tests: [
          {
            description: 'Accepts valid payload and strips unknown properties cleanly',
            input: [
              {
                required: ['tradeId', 'ccy'],
                fields: {
                  tradeId: { type: 'string' },
                  ccy: { type: 'string', enum: ['USD', 'EUR', 'AED'] },
                  amount: { type: 'number' },
                  tags: { type: 'array' }
                }
              },
              { tradeId: 'NX-10', ccy: 'AED', amount: 75000, tags: ['VIP'], isAdmin: true }
            ],
            expected: {
              valid: true,
              errors: [],
              sanitizedPayload: { amount: 75000, ccy: 'AED', tags: ['VIP'], tradeId: 'NX-10' },
              strippedUnknownFields: ['isAdmin']
            }
          },
          {
            description: 'Catches missing required field (schema drift), array/object confusion, and enum error',
            input: [
              {
                required: ['ccy'],
                fields: {
                  ccy: { type: 'string', enum: ['USD', 'EUR'] },
                  meta: { type: 'object' },
                  amount: { type: 'number' }
                }
              },
              { settlementCurrency: 'GBP', meta: [1, 2], amount: '500' }
            ],
            expected: {
              valid: false,
              errors: [
                { field: 'ccy', reason: 'REQUIRED_MISSING' },
                { field: 'amount', reason: 'TYPE_MISMATCH' },
                { field: 'meta', reason: 'TYPE_MISMATCH' }
              ],
              sanitizedPayload: {},
              strippedUnknownFields: ['settlementCurrency']
            }
          },
          {
            description: 'Detects enum violations on valid string type',
            input: [
              { required: ['status'], fields: { status: { type: 'string', enum: ['OPEN', 'CLOSED'] } } },
              { status: 'UNKNOWN' }
            ],
            expected: {
              valid: false,
              errors: [{ field: 'status', reason: 'ENUM_VIOLATION' }],
              sanitizedPayload: {},
              strippedUnknownFields: []
            }
          }
        ]
      },
      {
        id: 'mx-32',
        title: 'Headless BFF Deep-Expand & Association Flattener',
        tier: 'Tier 4: Headless Mendix, OData v4 & Decoupled APIs',
        difficulty: 'Hard',
        xp: 240,
        conceptExplanation: `<h4>Normalizing Nested OData <code>$expand</code> Graphs for React State Stores</h4>
<p>Calling a Mendix OData endpoint with <code>$expand=Customer,Lines($expand=Rule)</code> returns deeply nested JSON trees where the same <code>Customer</code> or <code>Rule</code> object is duplicated inline across 500 trades—bloating client memory and forcing cascading React re-renders if stored denormalized.</p>
<ul>
  <li><strong>Normalized Entity Cache (Redux / Zustand / BFF Pattern):</strong> Walk the OData response graph recursively, hoist every nested typed entity (identified by <code>@odata.type</code> and <code>id</code>) into flat <code>entities[entityType][id]</code> lookup tables, and replace nested child objects/arrays with lightweight foreign-key ID references (<code>CustomerId</code> / <code>LinesIds</code>).</li>
</ul>`,
        mendixRosetta: {
          title: 'OData $expand Normalization vs. Normalizr / TanStack Normalized Cache',
          explanation: 'Flattening nested Mendix OData $expand trees into entities[Type][id] maps mirrors normalized state architecture in React/Zustand: updating Customer C1 once updates all 500 referencing Trade rows in O(1) without cloning giant nested trees.'
        },
        interviewQuestion: {
          targetFirms: 'UBS / JPMorgan React Platform / Mendix Headless Lead',
          question: 'When consuming a Mendix OData endpoint with multi-level $expand in a React/Zustand workspace, why is storing the raw nested JSON tree in client state problematic, and how do you normalize it?',
          whatInterviewerExpects: 'Highlighting payload duplication (same expanded Customer/Rule repeated across rows), painful immutable deep updates, and normalizing into flat entities-by-type-and-id dictionaries with foreign-key ID references.',
          trapToAvoid: 'Saying "just keep nested trees and mutate the child property directly in React state."',
          modelAnswer: '<p>Raw <code>$expand</code> responses repeat shared parent/lookup entities (like Customers or Compliance Rules) across dozens of trade records. Updating one Customer attribute in a nested tree requires scanning and deep-cloning every parent record, triggering widespread re-renders. Normalizing the tree in the BFF or client adapter extracts each entity having an <code>@odata.type</code> and <code>id</code> into <code>entities[type][id]</code> while replacing nested children with scalar <code>*Id</code> / <code>*Ids</code> references—yielding <code>O(1)</code> single-source-of-truth updates.</p>'
        },
        beginnerGuide: "<h4>Why Nested OData <code>$expand</code> Trees Hurt React State</h4>\n      <p>Imagine fetching 200 TradeOrders from Mendix OData using <code>$expand=Customer($expand=Country)</code>. If Customer <code>C1</code> (Goldman Sachs) appears on 80 of those 200 trades, the nested JSON embeds 80 duplicate copies of Customer <code>C1</code>! If an analyst edits Goldman Sachs's risk rating on one row, <strong>79 other rows in React state still show the stale copy!</strong></p>\n      <h4>What Breaks in Decoupled React + Mendix Apps?</h4>\n      <ul>\n        <li><strong>Stale Duplicate Entities:</strong> Updating one nested object leaves stale clones scattered across your Zustand/Redux store.</li>\n        <li><strong>O(N) Deep Tree Cloning:</strong> Re-rendering or updating deeply nested trees freezes React grids.</li>\n      </ul>\n      <h4>Step-by-Step Mental Model (Normalization)</h4>\n      <ol>\n        <li><strong>Bucket by <code>@odata.type</code>:</strong> Create flat lookup tables <code>entities[Type][id]</code>.</li>\n        <li><strong>Replace Nested Objects with ID Pointers:</strong> Whenever a property holds a nested entity (or array of entities), normalize the child into <code>entities[ChildType][childId]</code> and replace the field on the parent with <code>child.id</code> (or <code>[childIds]</code>)!</li>\n        <li><strong>Preserve Pagination Metadata:</strong> Keep <code>rootIds</code> in display order along with <code>nextLink</code> for infinite scroll.</li>\n      </ol>",
        mendixComparison: {
          inMendix: "Mendix Client maintains an internal normalized object map keyed by GUID so updating an associated entity refreshes every widget displaying it automatically.",
          inFullStack: "In React/Zustand/Redux, raw REST/OData <code>$expand</code> responses arrive as nested JSON trees—so BFF/frontend adapters normalize them into flat <code>entities[Type][id]</code> tables (like Normalizr or TanStack normalized caches).",
          mentalBridge: "<code>flattenODataExpand()</code> gives your React frontend the exact same single-source-of-truth GUID identity map that Mendix Client uses internally!"
        },
        realtimeExample: {
          title: "Normalizing Deep Mendix OData $expand Feeds into NexusTrade Zustand Store",
          scenario: "NexusTrade fetches 500 TradeOrders expanded with Counterparty and Desk entities. The BFF flattens the nested tree into deduplicated entity tables so updating Counterparty C1 updates every referencing Trade row instantaneously.",
          code: "// Normalizing OData $expand Response Before Storing in React State\nconst normalized = flattenODataExpand({\n  value: [\n    { id: 'tr-1', symbol: 'AAPL', counterparty: { '@odata.type': 'Counterparty', id: 'cp-9', name: 'Citadel' } },\n    { id: 'tr-2', symbol: 'MSFT', counterparty: { '@odata.type': 'Counterparty', id: 'cp-9', name: 'Citadel' } }\n  ]\n}, 'Trade');\n// normalized.entities.Counterparty['cp-9'] stored ONCE!\n// normalized.entities.Trade['tr-1'].counterparty === 'cp-9'",
          walkthrough: "Both <code>tr-1</code> and <code>tr-2</code> store only the pointer <code>\"cp-9\"</code> instead of duplicating Citadel's entire object graph, while <code>entities.Counterparty[\"cp-9\"]</code> acts as the single source of truth."
        },
        interviewQuestions: [
          {
            targetFirms: "UBS / JPMorgan React Platform / Mendix Headless Lead",
            question: "When consuming a Mendix OData endpoint with multi-level $expand in a React/Zustand workspace, why is storing the raw nested JSON tree in client state problematic, and how do you normalize it?",
            whatInterviewerExpects: "Highlighting payload duplication (same expanded Customer/Rule repeated across rows), painful immutable deep updates, and normalizing into flat entities-by-type-and-id dictionaries with foreign-key ID references.",
            trapToAvoid: "Saying \"just keep nested trees and mutate the child property directly in React state.\"",
            modelAnswer: "<p>Raw <code>$expand</code> responses repeat shared parent/lookup entities (like Customers or Compliance Rules) across dozens of trade records. Updating one Customer attribute in a nested tree requires scanning and deep-cloning every parent record, triggering widespread re-renders. Normalizing the tree in the BFF or client adapter extracts each entity having an <code>@odata.type</code> and <code>id</code> into <code>entities[type][id]</code> while replacing nested children with scalar <code>*Id</code> / <code>*Ids</code> references—yielding <code>O(1)</code> single-source-of-truth updates.</p>"
          },
          {
            targetFirms: "Meta / Atlassian / Siemens Frontend",
            question: "When merging newly normalized OData records into an existing Zustand/Redux entities map, why should you shallow-merge fields per entity ID rather than blindly overwriting?",
            whatInterviewerExpects: "Different OData $select queries may fetch different column subsets for the same entity ID; blind overwrite wipes attributes loaded by an earlier view.",
            trapToAvoid: "Replacing entities[Type][id] = newPartialObj when $select projections vary across screens.",
            modelAnswer: "<p>One React view might query <code>$select=id,name</code> while another queries <code>$select=id,creditLimit,tier</code> for the same <code>Counterparty</code>. Merging fields (<code>{ ...existing[id], ...incoming[id] }</code>) preserves previously fetched attributes instead of wiping them out during partial projection updates.</p>"
          },
          {
            targetFirms: "Deloitte / Capgemini",
            question: "When is keeping a denormalized TanStack Query cache per query key simpler and better than maintaining a global normalized entity store?",
            whatInterviewerExpects: "For mostly read-only paginated screens where server state invalidation (invalidateQueries) suffices; global normalization shines when live edits or WebSocket deltas must update dozens of visible references simultaneously.",
            trapToAvoid: "Building a complex global normalized store for simple read-only dashboards.",
            modelAnswer: "<p>For standard CRUD dashboards, TanStack Query's query-key cache plus <code>invalidateQueries()</code> after mutations is far simpler and avoids manual garbage collection. Introduce normalized entity maps when high-frequency WebSocket/SSE trade ticks or inline multi-row edits must reflect across many overlapping views in real time without refetching.</p>"
          }
        ],
        problemStatement: `<p>Implement <code>flattenODataExpand(odataResponse, rootType)</code> to recursively normalize nested OData <code>$expand</code> payloads into flat entity maps.</p>
<h4>Parameters</h4>
<ul>
  <li><code>odataResponse</code>: <code>{ value: Array&lt;Object&gt;, '@odata.nextLink'?: string }</code>.</li>
  <li><code>rootType</code>: Entity type name for top-level records in <code>value</code> (e.g. <code>'Trade'</code>).</li>
</ul>
<h4>Rules</h4>
<ul>
  <li>Every normalized entity has an <code>id</code>. Nested objects representing expanded entities include <code>'@odata.type'</code> (if a top-level item lacks <code>'@odata.type'</code>, use <code>rootType</code>). Strip <code>'@odata.type'</code> from the stored flattened record.</li>
  <li>When traversing an entity's properties:
    <ul>
      <li>If a property <code>prop</code> holds a nested object containing both <code>id</code> and <code>'@odata.type'</code>: recursively normalize that child into <code>entities[childType][child.id]</code>, and store <code>prop + 'Id': child.id</code> on the parent instead of <code>prop</code>.</li>
      <li>If a property <code>prop</code> holds an array of objects containing <code>id</code> and <code>'@odata.type'</code>: recursively normalize each child, and store <code>prop + 'Ids': children.map(c =&gt; c.id)</code> on the parent instead of <code>prop</code>.</li>
      <li>Keep all other scalar/non-entity properties unchanged.</li>
    </ul>
  </li>
  <li>Return <code>{ entities, rootIds, nextLink: odataResponse['@odata.nextLink'] || null }</code>.</li>
</ul>
<h4>Example</h4>
<pre><code>flattenODataExpand({
  value: [{ id: 'T1', amount: 100, Customer: { '@odata.type': 'Customer', id: 'C1', name: 'Apex' } }]
}, 'Trade');
// entities: { Trade: { T1: { id: 'T1', amount: 100, CustomerId: 'C1' } }, Customer: { C1: { id: 'C1', name: 'Apex' } } }</code></pre>`,
        functionName: 'flattenODataExpand',
        starterCode: `/**
 * Recursively normalizes nested OData v4 $expand graphs into flat entities[type][id] maps.
 * @param {{ value: Array<Object>, '@odata.nextLink'?: string }} odataResponse
 * @param {string} rootType
 * @returns {{ entities: Object, rootIds: Array, nextLink: string|null }}
 */
function flattenODataExpand(odataResponse, rootType) {
  // Implement recursive OData $expand normalizer
}`,
        referenceSolution: `function flattenODataExpand(odataResponse, rootType) {
  const entities = {};
  const rootIds = [];

  const isEntityObj = (val) =>
    val !== null && typeof val === 'object' && !Array.isArray(val) &&
    typeof val['@odata.type'] === 'string' && val.id !== undefined;

  const normalizeNode = (node, fallbackType) => {
    const type = typeof node['@odata.type'] === 'string' ? node['@odata.type'] : fallbackType;
    if (!entities[type]) entities[type] = {};

    const flat = {};
    for (const key of Object.keys(node)) {
      if (key === '@odata.type') continue;
      const val = node[key];

      if (isEntityObj(val)) {
        const childId = normalizeNode(val, val['@odata.type']);
        flat[key + 'Id'] = childId;
      } else if (Array.isArray(val) && val.length > 0 && val.every(isEntityObj)) {
        flat[key + 'Ids'] = val.map(child => normalizeNode(child, child['@odata.type']));
      } else {
        flat[key] = val;
      }
    }

    entities[type][node.id] = flat;
    return node.id;
  };

  for (const item of (odataResponse && odataResponse.value) || []) {
    rootIds.push(normalizeNode(item, rootType));
  }

  return {
    entities,
    rootIds,
    nextLink: (odataResponse && odataResponse['@odata.nextLink']) || null
  };
}`,
        hints: [
          'Write a recursive <code>normalizeNode(node, type)</code> helper so arbitrary <code>$expand</code> nesting depths (e.g., <code>Trade -&gt; Lines -&gt; Rule</code>) flatten uniformly.',
          'Always omit <code>@odata.type</code> from flattened record objects and replace expanded object/array keys with <code>key + "Id"</code> and <code>key + "Ids"</code>.'
        ],
        tests: [
          {
            description: 'Flattens 2-level nested $expand objects and arrays and deduplicates shared references',
            input: [
              {
                '@odata.nextLink': 'https://mx.corp/odata/v4/Trades?$skip=50',
                value: [
                  {
                    id: 'T1',
                    notional: 50000,
                    Customer: { '@odata.type': 'Customer', id: 'C1', name: 'Apex' },
                    Lines: [
                      {
                        '@odata.type': 'TradeLine',
                        id: 'L1',
                        qty: 10,
                        Rule: { '@odata.type': 'Rule', id: 'R9', code: 'AML_HIGH' }
                      }
                    ]
                  },
                  {
                    id: 'T2',
                    notional: 75000,
                    Customer: { '@odata.type': 'Customer', id: 'C1', name: 'Apex' },
                    Lines: []
                  }
                ]
              },
              'Trade'
            ],
            expected: {
              entities: {
                Trade: {
                  T1: { id: 'T1', notional: 50000, CustomerId: 'C1', LinesIds: ['L1'] },
                  T2: { id: 'T2', notional: 75000, CustomerId: 'C1', Lines: [] }
                },
                Customer: {
                  C1: { id: 'C1', name: 'Apex' }
                },
                TradeLine: {
                  L1: { id: 'L1', qty: 10, RuleId: 'R9' }
                },
                Rule: {
                  R9: { id: 'R9', code: 'AML_HIGH' }
                }
              },
              rootIds: ['T1', 'T2'],
              nextLink: 'https://mx.corp/odata/v4/Trades?$skip=50'
            }
          },
          {
            description: 'Handles empty value array cleanly',
            input: [{ value: [] }, 'Trade'],
            expected: { entities: {}, rootIds: [], nextLink: null }
          },
          {
            description: 'Preserves non-entity nested scalar arrays untouched',
            input: [
              { value: [{ id: 'T5', tags: ['FX', 'URGENT'] }] },
              'Trade'
            ],
            expected: {
              entities: { Trade: { T5: { id: 'T5', tags: ['FX', 'URGENT'] } } },
              rootIds: ['T5'],
              nextLink: null
            }
          }
        ]
      },
      {
        id: 'mx-33',
        title: 'Mendix Call-REST Circuit Breaker & Decorrelated Jitter Policy',
        tier: 'Tier 4: Headless Mendix, OData v4 & Decoupled APIs',
        difficulty: 'Hard',
        xp: 240,
        conceptExplanation: `<h4>Protecting Mendix Jetty Thread Pools with Stateful Circuit Breakers</h4>
<p>When a downstream KYC/sanctions API hangs for 30 seconds per request and Mendix microflows naively call <em>Call REST</em> with synchronous retries, every available Jetty HTTP worker thread blocks awaiting sockets—taking down the entire Mendix runtime even for unrelated login or UI requests.</p>
<ul>
  <li><strong>3-State Circuit Breaker FSM:</strong>
    <ul>
      <li><code>CLOSED</code>: Traffic flows; consecutive failures increment <code>failureCount</code>. Hitting <code>failureThreshold</code> trips to <code>OPEN</code> and records <code>openedAtMs</code>.</li>
      <li><code>OPEN</code>: Incoming requests fast-fail immediately (<code>allowRequest: false</code>) until <code>nowMs - openedAtMs &gt;= cooldownMs</code>, when a request transitions the circuit to <code>HALF_OPEN</code>.</li>
      <li><code>HALF_OPEN</code>: Probe requests test recovery; <code>halfOpenSuccessThreshold</code> consecutive successes restore <code>CLOSED</code>, whereas a single failure immediately re-opens the circuit.</li>
    </ul>
  </li>
</ul>`,
        mendixRosetta: {
          title: 'Mendix Call-REST Circuit Breaker vs. Resilience4j / Opossum in Node.js',
          explanation: 'Wrapping Mendix Call REST activities (or BFF proxy fetches) inside a CLOSED/OPEN/HALF_OPEN state machine mirrors Resilience4j in Java and Opossum in Node.js—shedding load immediately when a dependency goes brown instead of exhausting Jetty or Node event-loop pools.'
        },
        interviewQuestion: {
          targetFirms: 'Goldman Sachs / Barclays / HSBC Core Integration',
          question: 'Why do synchronous Mendix Call-REST retries during a downstream outage make the outage worse across the entire Mendix app, and how do Circuit Breakers + Jitter prevent cascading collapse?',
          whatInterviewerExpects: 'Explaining Jetty thread-pool exhaustion (blocking threads waiting on 30s timeouts × 3 retries = 90s per user thread), thundering herd retry storms without jitter, and fast-fail load shedding via a CLOSED/OPEN/HALF_OPEN circuit breaker.',
          trapToAvoid: 'Saying "just set Call-REST timeout to 60 seconds and retry 5 times in a loop."',
          modelAnswer: '<p>Each synchronous Mendix <em>Call REST</em> activity ties up a Jetty worker thread until the socket responds or times out. During a brownout, 3 synchronous retries turn a single request into ~90 seconds of thread hold time, rapidly exhausting the container\'s HTTP worker pool and freezing unrelated pages. Placing a stateful Circuit Breaker (<code>CLOSED</code> &rarr; <code>OPEN</code> &rarr; <code>HALF_OPEN</code>) in front of the integration trips to <code>OPEN</code> after threshold failures, fast-failing in &lt;1ms during the cooldown window while recovering smoothly via limited probes—and pairing asynchronous retries with exponential backoff + jitter prevents synchronized thundering herds.</p>'
        },
        beginnerGuide: "<h4>Why Retrying a Dead Downstream API Melts Your Mendix Server</h4>\n      <p>Imagine a Sanctions Screening API is down and takes 30 seconds to time out. Every Mendix microflow calls it and retries 3 times synchronously = <strong>90 seconds per user request!</strong> Within 20 seconds, every Jetty thread in Mendix is stuck waiting on timeouts, and even healthy pages (like login and order viewing) freeze completely!</p>\n      <h4>What Breaks in Monolithic Mendix Apps?</h4>\n      <ul>\n        <li><strong>Thread-Pool Starvation:</strong> Synchronous <code>Call REST</code> loops hold HTTP worker threads hostage until the entire Mendix container becomes unresponsive.</li>\n        <li><strong>Thundering Herd Retries:</strong> When the downstream service barely starts recovering, 500 queued clients retry at the exact same millisecond and knock it back down!</li>\n      </ul>\n      <h4>Step-by-Step Mental Model (3-State Circuit Breaker)</h4>\n      <ol>\n        <li><strong><code>CLOSED</code> (Healthy):</strong> Allow requests through; count consecutive failures. Once <code>failureCount &gt;= failureThreshold</code>, trip to <code>OPEN</code> and record <code>openedAtMs</code>.</li>\n        <li><strong><code>OPEN</code> (Fast-Fail):</strong> Reject requests immediately in 0ms (<code>FAIL_FAST_OPEN</code>) until <code>cooldownMs</code> elapses, freeing Mendix threads!</li>\n        <li><strong><code>HALF_OPEN</code> (Probe):</strong> Allow limited probe traffic; if <code>halfOpenSuccesses</code> hits <code>successThreshold</code>, close the circuit; on any probe failure, snap back to <code>OPEN</code>!</li>\n      </ol>",
        mendixComparison: {
          inMendix: "Mendix Studio Pro <em>Call REST</em> has basic connection/read timeouts and microflow retry loops, so architects wrap unreliable integrations in a persistent state entity or Java <strong>Resilience4j</strong> Circuit Breaker.",
          inFullStack: "Node.js/TypeScript BFF gateways use libraries like <strong>Opossum</strong> or Envoy/Istio circuit breaking paired with decorrelated jitter backoff.",
          mentalBridge: "<code>stepCircuitBreaker()</code> implements the exact <code>CLOSED &rarr; OPEN &rarr; HALF_OPEN</code> finite state machine shared by Java Resilience4j and Node.js Opossum."
        },
        realtimeExample: {
          title: "NexusTrade Sanctions API Circuit Breaker Shielding BFF Threads",
          scenario: "When the external KYC/Sanctions provider degrades past 5 consecutive timeouts, NexusTrade's circuit breaker trips OPEN, returning instant fallback degradation instead of hanging Mendix threads for 30 seconds per trade.",
          code: "// Circuit Breaker Guard Around External KYC Call\nlet cbState = { status: 'CLOSED', failureCount: 0, halfOpenSuccesses: 0, openedAtMs: null };\nconst reqStep = stepCircuitBreaker(cbState, { type: 'REQUEST', nowMs: Date.now() }, { failureThreshold: 5, cooldownMs: 30000, halfOpenSuccessThreshold: 2 });\n\nif (!reqStep.allowRequest) {\n  return { status: 'QUEUED_FOR_ASYNC_KYC', circuit: 'OPEN' }; // Fail fast in < 1ms!\n}",
          walkthrough: "While <code>status === \"OPEN\"</code> and within the 30s cooldown, <code>stepCircuitBreaker()</code> returns <code>allowRequest: false</code> immediately so NexusTrade routes the trade into an async Task Queue instead of exhausting Jetty/Node worker threads."
        },
        interviewQuestions: [
          {
            targetFirms: "Goldman Sachs / Barclays / HSBC Core Integration",
            question: "Why do synchronous Mendix Call-REST retries during a downstream outage make the outage worse across the entire Mendix app, and how do Circuit Breakers + Jitter prevent cascading collapse?",
            whatInterviewerExpects: "Explaining Jetty thread-pool exhaustion (blocking threads waiting on 30s timeouts × 3 retries = 90s per user thread), thundering herd retry storms without jitter, and fast-fail load shedding via a CLOSED/OPEN/HALF_OPEN circuit breaker.",
            trapToAvoid: "Saying \"just set Call-REST timeout to 60 seconds and retry 5 times in a loop.\"",
            modelAnswer: "<p>Each synchronous Mendix <em>Call REST</em> activity ties up a Jetty worker thread until the socket responds or times out. During a brownout, 3 synchronous retries turn a single request into ~90 seconds of thread hold time, rapidly exhausting the container's HTTP worker pool and freezing unrelated pages. Placing a stateful Circuit Breaker (<code>CLOSED</code> &rarr; <code>OPEN</code> &rarr; <code>HALF_OPEN</code>) in front of the integration trips to <code>OPEN</code> after threshold failures, fast-failing in &lt;1ms during the cooldown window while recovering smoothly via limited probes—and pairing asynchronous retries with exponential backoff + jitter prevents synchronized thundering herds.</p>"
          },
          {
            targetFirms: "Amazon / Netflix / JPMorgan",
            question: "Why does adding decorrelated jitter to retry delays prevent a \"thundering herd\" outage during recovery?",
            whatInterviewerExpects: "Fixed or pure exponential backoff causes synchronized retry waves at identical timestamps (1s, 2s, 4s); randomizing delay (jitter) spreads retry load smoothly over time.",
            trapToAvoid: "Saying exponential backoff alone spreads out simultaneous client retries.",
            modelAnswer: "<p>If 1,000 requests fail at <code>t = 0</code> and use pure deterministic exponential backoff (1s, 2s, 4s), all 1,000 clients still wake up in synchronized spikes at <code>t = 1s</code>, <code>t = 2s</code>, and <code>t = 4s</code>—repeatedly crushing the recovering server. Decorrelated jitter randomizes each client's wait window, smoothing traffic into a gentle recovery curve.</p>"
          },
          {
            targetFirms: "Siemens / Deloitte",
            question: "In a multi-pod Mendix or Node BFF cluster, what is the trade-off between per-pod in-memory circuit breakers vs. a shared Redis circuit state?",
            whatInterviewerExpects: "In-memory per-pod breakers have zero network overhead and work even if Redis fails, though each pod probes independently; shared Redis state coordinates faster across pods but adds a dependency.",
            trapToAvoid: "Insisting circuit breakers always require a centralized database.",
            modelAnswer: "<p>Per-pod in-memory circuit breakers (Resilience4j/Opossum) add zero network hop and remain resilient even during Redis glitches—each pod simply needs <code>failureThreshold</code> failures before tripping. Shared Redis state trips all pods simultaneously after fewer global failures, at the cost of extra latency and coupling circuit health to Redis availability.</p>"
          }
        ],
        problemStatement: `<p>Implement <code>stepCircuitBreaker(state, event, config)</code> to drive a 3-state (<code>CLOSED</code>, <code>OPEN</code>, <code>HALF_OPEN</code>) circuit breaker FSM.</p>
<h4>Parameters</h4>
<ul>
  <li><code>state</code>: <code>{ status: 'CLOSED'|'OPEN'|'HALF_OPEN', failureCount: number, halfOpenSuccesses: number, openedAtMs: number|null }</code></li>
  <li><code>event</code>: <code>{ type: 'REQUEST'|'SUCCESS'|'FAILURE', nowMs: number }</code></li>
  <li><code>config</code>: <code>{ failureThreshold: number, cooldownMs: number, halfOpenSuccessThreshold: number }</code></li>
</ul>
<h4>Transitions</h4>
<ul>
  <li>On <code>REQUEST</code>:
    <ul>
      <li><code>CLOSED</code> &rarr; <code>allowRequest: true</code>, <code>circuitAction: 'ALLOW'</code>.</li>
      <li><code>OPEN</code>: if <code>event.nowMs - state.openedAtMs &gt;= config.cooldownMs</code>, transition to <code>HALF_OPEN</code> (<code>halfOpenSuccesses: 0</code>), <code>allowRequest: true</code>, <code>circuitAction: 'PROBE_HALF_OPEN'</code>; else <code>allowRequest: false</code>, <code>circuitAction: 'FAST_FAIL_OPEN'</code>.</li>
      <li><code>HALF_OPEN</code> &rarr; <code>allowRequest: true</code>, <code>circuitAction: 'ALLOW_PROBE'</code>.</li>
    </ul>
  </li>
  <li>On <code>SUCCESS</code>:
    <ul>
      <li><code>CLOSED</code>: reset <code>failureCount = 0</code>, <code>circuitAction: 'SUCCESS_RESET'</code>.</li>
      <li><code>HALF_OPEN</code>: increment <code>halfOpenSuccesses</code>; if <code>&gt;= config.halfOpenSuccessThreshold</code>, transition to <code>CLOSED</code> (<code>failureCount: 0, halfOpenSuccesses: 0, openedAtMs: null</code>), <code>circuitAction: 'RECOVERED_CLOSED'</code>; else <code>circuitAction: 'HALF_OPEN_PROGRESS'</code>.</li>
      <li><code>OPEN</code>: keep <code>OPEN</code>, <code>circuitAction: 'NOOP_OPEN'</code>.</li>
    </ul>
  </li>
  <li>On <code>FAILURE</code>:
    <ul>
      <li><code>HALF_OPEN</code>: trip immediately back to <code>OPEN</code> (<code>openedAtMs: event.nowMs, halfOpenSuccesses: 0</code>), <code>circuitAction: 'REOPENED'</code>.</li>
      <li><code>CLOSED</code>: increment <code>failureCount</code>; if <code>&gt;= config.failureThreshold</code>, trip to <code>OPEN</code> (<code>openedAtMs: event.nowMs</code>), <code>circuitAction: 'TRIPPED_OPEN'</code>; else <code>circuitAction: 'FAILURE_RECORDED'</code>.</li>
      <li><code>OPEN</code>: update <code>openedAtMs: event.nowMs</code>, <code>circuitAction: 'EXTENDED_OPEN'</code>.</li>
    </ul>
  </li>
</ul>
<p>Return <code>{ nextState, allowRequest, circuitAction }</code> (on <code>SUCCESS</code>/<code>FAILURE</code> events, set <code>allowRequest: false</code>).</p>
<h4>Example</h4>
<pre><code>stepCircuitBreaker(
  { status: 'CLOSED', failureCount: 2, halfOpenSuccesses: 0, openedAtMs: null },
  { type: 'FAILURE', nowMs: 5000 },
  { failureThreshold: 3, cooldownMs: 10000, halfOpenSuccessThreshold: 2 }
);
// nextState.status === 'OPEN', circuitAction === 'TRIPPED_OPEN'</code></pre>`,
        functionName: 'stepCircuitBreaker',
        starterCode: `/**
 * Advances a 3-state (CLOSED / OPEN / HALF_OPEN) circuit breaker state machine.
 * @param {{ status: string, failureCount: number, halfOpenSuccesses: number, openedAtMs: number|null }} state
 * @param {{ type: 'REQUEST'|'SUCCESS'|'FAILURE', nowMs: number }} event
 * @param {{ failureThreshold: number, cooldownMs: number, halfOpenSuccessThreshold: number }} config
 * @returns {{ nextState: Object, allowRequest: boolean, circuitAction: string }}
 */
function stepCircuitBreaker(state, event, config) {
  // Implement circuit breaker state transitions
}`,
        referenceSolution: `function stepCircuitBreaker(state, event, config) {
  const nextState = { ...state };

  if (event.type === 'REQUEST') {
    if (nextState.status === 'CLOSED') {
      return { nextState, allowRequest: true, circuitAction: 'ALLOW' };
    }
    if (nextState.status === 'OPEN') {
      if (event.nowMs - nextState.openedAtMs >= config.cooldownMs) {
        nextState.status = 'HALF_OPEN';
        nextState.halfOpenSuccesses = 0;
        return { nextState, allowRequest: true, circuitAction: 'PROBE_HALF_OPEN' };
      }
      return { nextState, allowRequest: false, circuitAction: 'FAST_FAIL_OPEN' };
    }
    return { nextState, allowRequest: true, circuitAction: 'ALLOW_PROBE' };
  }

  if (event.type === 'SUCCESS') {
    if (nextState.status === 'CLOSED') {
      nextState.failureCount = 0;
      return { nextState, allowRequest: false, circuitAction: 'SUCCESS_RESET' };
    }
    if (nextState.status === 'HALF_OPEN') {
      nextState.halfOpenSuccesses += 1;
      if (nextState.halfOpenSuccesses >= config.halfOpenSuccessThreshold) {
        nextState.status = 'CLOSED';
        nextState.failureCount = 0;
        nextState.halfOpenSuccesses = 0;
        nextState.openedAtMs = null;
        return { nextState, allowRequest: false, circuitAction: 'RECOVERED_CLOSED' };
      }
      return { nextState, allowRequest: false, circuitAction: 'HALF_OPEN_PROGRESS' };
    }
    return { nextState, allowRequest: false, circuitAction: 'NOOP_OPEN' };
  }

  if (event.type === 'FAILURE') {
    if (nextState.status === 'HALF_OPEN') {
      nextState.status = 'OPEN';
      nextState.openedAtMs = event.nowMs;
      nextState.halfOpenSuccesses = 0;
      return { nextState, allowRequest: false, circuitAction: 'REOPENED' };
    }
    if (nextState.status === 'CLOSED') {
      nextState.failureCount += 1;
      if (nextState.failureCount >= config.failureThreshold) {
        nextState.status = 'OPEN';
        nextState.openedAtMs = event.nowMs;
        return { nextState, allowRequest: false, circuitAction: 'TRIPPED_OPEN' };
      }
      return { nextState, allowRequest: false, circuitAction: 'FAILURE_RECORDED' };
    }
    nextState.openedAtMs = event.nowMs;
    return { nextState, allowRequest: false, circuitAction: 'EXTENDED_OPEN' };
  }

  return { nextState, allowRequest: false, circuitAction: 'UNKNOWN_EVENT' };
}`,
        hints: [
          'Clone <code>state</code> (<code>{ ...state }</code>) upfront so the caller\'s previous state object stays immutable.',
          'Check cooldown expiry on <code>OPEN</code> during <code>REQUEST</code> using <code>event.nowMs - nextState.openedAtMs &gt;= config.cooldownMs</code>.'
        ],
        tests: [
          {
            description: 'Trips CLOSED -> OPEN once failureCount reaches failureThreshold',
            input: [
              { status: 'CLOSED', failureCount: 2, halfOpenSuccesses: 0, openedAtMs: null },
              { type: 'FAILURE', nowMs: 10000 },
              { failureThreshold: 3, cooldownMs: 30000, halfOpenSuccessThreshold: 2 }
            ],
            expected: {
              nextState: { status: 'OPEN', failureCount: 3, halfOpenSuccesses: 0, openedAtMs: 10000 },
              allowRequest: false,
              circuitAction: 'TRIPPED_OPEN'
            }
          },
          {
            description: 'Fast-fails OPEN requests inside cooldown and promotes to HALF_OPEN after cooldown',
            input: [
              { status: 'OPEN', failureCount: 3, halfOpenSuccesses: 0, openedAtMs: 10000 },
              { type: 'REQUEST', nowMs: 40000 },
              { failureThreshold: 3, cooldownMs: 30000, halfOpenSuccessThreshold: 2 }
            ],
            expected: {
              nextState: { status: 'HALF_OPEN', failureCount: 3, halfOpenSuccesses: 0, openedAtMs: 10000 },
              allowRequest: true,
              circuitAction: 'PROBE_HALF_OPEN'
            }
          },
          {
            description: 'Recovers HALF_OPEN -> CLOSED after threshold consecutive successes',
            input: [
              { status: 'HALF_OPEN', failureCount: 3, halfOpenSuccesses: 1, openedAtMs: 10000 },
              { type: 'SUCCESS', nowMs: 41000 },
              { failureThreshold: 3, cooldownMs: 30000, halfOpenSuccessThreshold: 2 }
            ],
            expected: {
              nextState: { status: 'CLOSED', failureCount: 0, halfOpenSuccesses: 0, openedAtMs: null },
              allowRequest: false,
              circuitAction: 'RECOVERED_CLOSED'
            }
          },
          {
            description: 'Re-opens immediately if HALF_OPEN probe fails',
            input: [
              { status: 'HALF_OPEN', failureCount: 3, halfOpenSuccesses: 1, openedAtMs: 10000 },
              { type: 'FAILURE', nowMs: 42000 },
              { failureThreshold: 3, cooldownMs: 30000, halfOpenSuccessThreshold: 2 }
            ],
            expected: {
              nextState: { status: 'OPEN', failureCount: 3, halfOpenSuccesses: 0, openedAtMs: 42000 },
              allowRequest: false,
              circuitAction: 'REOPENED'
            }
          }
        ]
      },
      {
        id: 'mx-34',
        title: 'HMAC Webhook Signature & Replay-Window Verifier',
        tier: 'Tier 4: Headless Mendix, OData v4 & Decoupled APIs',
        difficulty: 'Hard',
        xp: 240,
        conceptExplanation: `<h4>Defending Inbound Webhooks Against Tampering, Timing Attacks &amp; Replay</h4>
<p>Published REST services and RequestHandlers ingesting webhooks from Stripe, SWIFT, or Kafka bridges must verify three independent security invariants before mutating Mendix domain state:</p>
<ul>
  <li><strong>Timestamp Skew Window:</strong> Reject stale captures older than <code>toleranceMs</code> (e.g., 5 minutes) to restrict replay lifespan.</li>
  <li><strong>Nonce Replay Cache:</strong> Reject previously seen nonces within that tolerance window.</li>
  <li><strong>Constant-Time MAC Verification:</strong> Compare expected vs provided signatures in constant time (XOR accumulator without early <code>===</code> short-circuiting) so attackers cannot recover secret signatures byte-by-byte via response timing side-channels.</li>
</ul>`,
        mendixRosetta: {
          title: 'Mendix Webhook RequestHandler Security vs. Express/Next.js crypto.timingSafeEqual',
          explanation: 'Implementing timestamp tolerance, nonce replay caching, and constant-time digest comparison in a Mendix Java Action (MessageDigest.isEqual) mirrors Node.js crypto.timingSafeEqual webhook verification for Stripe and GitHub webhooks.'
        },
        interviewQuestion: {
          targetFirms: 'Stripe / Standard Chartered / Deloitte Cyber',
          question: 'Why is validating only the HMAC-SHA256 body signature on an inbound Mendix webhook vulnerable, and why do security engineers forbid plain string "===" comparison on signatures?',
          whatInterviewerExpects: 'Explaining replay attacks (valid signed request re-transmitted hours later without timestamp+nonce binding) and timing side-channel attacks (short-circuit string comparison leaks matching prefix byte lengths), solved via signed timestamp+nonce+body, replay window cache, and MessageDigest.isEqual / timingSafeEqual.',
          trapToAvoid: 'Saying "HMAC already prevents replay attacks" or "Java String.equals is fine."',
          modelAnswer: '<p>HMAC alone only proves integrity and authenticity at the moment of signing—an attacker sniffing a valid request can replay that exact signed payload repeatedly unless a signed timestamp (checked against a tight skew tolerance like 300s) and unique nonce cache are bound inside the MAC input. Furthermore, standard string equality (<code>.equals</code> / <code>===</code>) exits on the first mismatched character, creating a measurable timing side-channel; constant-time comparison (<code>MessageDigest.isEqual</code> in Java or <code>crypto.timingSafeEqual</code> in Node.js) compares every byte regardless of mismatch position.</p>'
        },
        beginnerGuide: "<h4>Why Checking Only the HMAC Body Signature Is Not Enough</h4>\n      <p>Suppose a clearinghouse sends a signed webhook: <em>\"Transfer $100,000 to Account X\"</em>. Even if you verify the HMAC signature over the body, an attacker who intercepts that exact HTTP request on the wire can <strong>replay the identical signed packet 50 times</strong>—and every single replay has a valid body signature!</p>\n      <h4>What Breaks in Monolithic Mendix Apps?</h4>\n      <ul>\n        <li><strong>Replay Attacks:</strong> Without binding a timestamp + unique <code>nonce</code> inside the signed HMAC message and tracking seen nonces, attackers or buggy proxies can replay valid webhooks endlessly.</li>\n        <li><strong>Timing Side-Channel Leaks:</strong> Comparing signature strings with <code>===</code> or Java <code>String.equals()</code> returns early on the first mismatched byte—leaking signature bytes via microsecond timing differences!</li>\n      </ul>\n      <h4>Step-by-Step Mental Model</h4>\n      <ol>\n        <li><strong>Check Replay Window:</strong> Reject any envelope whose <code>timestampMs</code> is older (or further in the future) than <code>toleranceMs</code> (e.g., 300 seconds).</li>\n        <li><strong>Check Nonce Uniqueness:</strong> Reject if <code>seenNonces</code> already contains <code>envelope.nonce</code>.</li>\n        <li><strong>Verify Constant-Time MAC:</strong> Recompute the MAC over <code>secret|timestampMs|nonce|payload</code> and compare with fixed-time XOR comparison (<code>constantTimeEqual</code>).</li>\n      </ol>",
        mendixComparison: {
          inMendix: "Built inside a custom Java <code>RequestHandler</code> reading raw HTTP bytes, checking <code>Math.abs(now - ts) &lt;= 300_000</code>, verifying nonces in a unique-indexed entity/cache, and calling <code>MessageDigest.isEqual()</code>.",
          inFullStack: "In Next.js/Express BFF webhook routes, engineers verify Stripe/GitHub signatures using Node.js <code>crypto.createHmac(\"sha256\", secret)</code> + <code>crypto.timingSafeEqual()</code> + Redis nonce TTLs.",
          mentalBridge: "<code>verifyWebhookEnvelope()</code> combines timestamp windowing, nonce replay defense, and constant-time MAC verification into one airtight security gate."
        },
        realtimeExample: {
          title: "NexusTrade Clearing Webhook Anti-Replay Security Gate",
          scenario: "An inbound clearing webhook arrives at /webhook/clearing with X-Timestamp, X-Nonce, and X-Signature headers. The verifier blocks expired packets (>5 min), duplicate nonces, and forged MACs before business logic runs.",
          code: "// Webhook Security Envelope Check (300s Replay Window)\nconst verdict = verifyWebhookEnvelope(\n  { timestampMs: nowMs - 15000, nonce: 'n-88412', payload: '{\"tradeId\":\"T1\"}', signature: validHex },\n  process.env.WEBHOOK_SECRET,\n  seenNonceSet,\n  nowMs,\n  300000 // 5-minute tolerance\n);\n// verdict => { verified: true, reason: 'OK' } — and 'n-88412' is recorded in seenNonceSet!",
          walkthrough: "By binding <code>timestampMs</code> and <code>nonce</code> directly into the signed MAC pre-image, an attacker cannot tamper with the timestamp to extend an old packet's life, and constant-time XOR comparison prevents byte-by-byte timing inference."
        },
        interviewQuestions: [
          {
            targetFirms: "Stripe / Standard Chartered / Deloitte Cyber",
            question: "Why is validating only the HMAC-SHA256 body signature on an inbound Mendix webhook vulnerable, and why do security engineers forbid plain string \"===\" comparison on signatures?",
            whatInterviewerExpects: "Explaining replay attacks (valid signed request re-transmitted hours later without timestamp+nonce binding) and timing side-channel attacks (short-circuit string comparison leaks matching prefix byte lengths), solved via signed timestamp+nonce+body, replay window cache, and MessageDigest.isEqual / timingSafeEqual.",
            trapToAvoid: "Saying \"HMAC already prevents replay attacks\" or \"Java String.equals is fine.\"",
            modelAnswer: "<p>HMAC alone only proves integrity and authenticity at the moment of signing—an attacker sniffing a valid request can replay that exact signed payload repeatedly unless a signed timestamp (checked against a tight skew tolerance like 300s) and unique nonce cache are bound inside the MAC input. Furthermore, standard string equality (<code>.equals</code> / <code>===</code>) exits on the first mismatched character, creating a measurable timing side-channel; constant-time comparison (<code>MessageDigest.isEqual</code> in Java or <code>crypto.timingSafeEqual</code> in Node.js) compares every byte regardless of mismatch position.</p>"
          },
          {
            targetFirms: "Stripe / Goldman Sachs / AppSec",
            question: "Why must a webhook verifier compute the HMAC over the RAW HTTP request body bytes rather than calling JSON.parse() and JSON.stringify() first?",
            whatInterviewerExpects: "Whitespace, key ordering, or number formatting (10.0 vs 10) changes during JSON parse/re-stringify, breaking exact byte MAC verification.",
            trapToAvoid: "Reading parsed req.body in Express/Mendix Import Mapping and re-stringifying it to check HMAC.",
            modelAnswer: "<p>HMAC is sensitive to every single byte—whitespace, key order, and Unicode escaping. Parsing the JSON into an object and calling <code>JSON.stringify()</code> alters byte layout and causes valid signatures to fail unpredictably. Always capture and hash the raw unmodified request body buffer before JSON parsing.</p>"
          },
          {
            targetFirms: "JPMorgan / Deloitte",
            question: "If you enforce a 5-minute timestamp tolerance (300s), how long must you retain seen nonces in Redis or PostgreSQL?",
            whatInterviewerExpects: "At least as long as the timestamp tolerance window (plus slight clock-skew buffer, e.g., 300-360s) so a nonce cannot be replayed while its timestamp is still valid, after which TTL expiry safely prunes it.",
            trapToAvoid: "Keeping nonces forever (unbounded table growth) or expiring nonces after 10 seconds while accepting 5-minute-old timestamps.",
            modelAnswer: "<p>Your nonce TTL must be at least equal to the maximum accepted timestamp age (<code>toleranceMs</code>). If you accept timestamps up to 300 seconds old, retaining each seen nonce for 300–360 seconds guarantees any replay within the valid time window is caught, while automatic TTL expiration prevents unbounded database/Redis growth.</p>"
          }
        ],
        problemStatement: `<p>Implement <code>verifyWebhookEnvelope(envelope, secret, seenNonces, nowMs, toleranceMs)</code> enforcing timestamp tolerance, nonce replay detection, and constant-time MAC verification.</p>
<h4>Deterministic MAC Spec</h4>
<p>Compute the expected 8-char lowercase hex signature using FNV-1a 32-bit over <code>"\${secret}|\${envelope.timestampMs}|\${envelope.nonce}|\${envelope.payload}"</code> (helper skeleton included in starter code):</p>
<ul>
  <li>Initialize <code>hash = 0x811c9dc5</code>; for each UTF-16 code unit <code>c</code>: <code>hash ^= c; hash = Math.imul(hash, 0x01000193);</code> then return <code>(hash >>> 0).toString(16).padStart(8, '0')</code>.</li>
</ul>
<h4>Validation Order</h4>
<ol>
  <li>If <code>Math.abs(nowMs - envelope.timestampMs) &gt; toleranceMs</code> &rarr; <code>{ accepted: false, reason: 'TIMESTAMP_OUT_OF_WINDOW' }</code>.</li>
  <li>If <code>seenNonces.includes(envelope.nonce)</code> &rarr; <code>{ accepted: false, reason: 'REPLAY_DETECTED' }</code>.</li>
  <li>Compare <code>expectedSig</code> and <code>envelope.signature</code> in constant time (accumulate bitwise XOR mismatch across full length without short-circuiting). If length differs or XOR != 0 &rarr; <code>{ accepted: false, reason: 'INVALID_SIGNATURE' }</code>.</li>
  <li>Otherwise &rarr; <code>{ accepted: true, reason: 'VERIFIED' }</code>.</li>
</ol>
<h4>Example</h4>
<pre><code>// Compute signature over "my-secret|10000|n1|{\"ok\":true}" -> fnv1aHex -> "8a1b2c3d"
// Verify within tolerance and unseen nonce -> { accepted: true, reason: 'VERIFIED' }</code></pre>`,
        functionName: 'verifyWebhookEnvelope',
        starterCode: `/**
 * Verifies inbound webhook timestamp window, nonce replay defense, and constant-time MAC signature.
 * @param {{ timestampMs: number, nonce: string, payload: string, signature: string }} envelope
 * @param {string} secret
 * @param {string[]} seenNonces
 * @param {number} nowMs
 * @param {number} toleranceMs
 * @returns {{ accepted: boolean, reason: string }}
 */
function verifyWebhookEnvelope(envelope, secret, seenNonces, nowMs, toleranceMs) {
  const computeMac = (str) => {
    let hash = 0x811c9dc5;
    for (let i = 0; i < str.length; i++) {
      hash ^= str.charCodeAt(i);
      hash = Math.imul(hash, 0x01000193);
    }
    return (hash >>> 0).toString(16).padStart(8, '0');
  };

  // Implement timestamp skew, replay check, and constant-time signature match
}`,
        referenceSolution: `function verifyWebhookEnvelope(envelope, secret, seenNonces, nowMs, toleranceMs) {
  const computeMac = (str) => {
    let hash = 0x811c9dc5;
    for (let i = 0; i < str.length; i++) {
      hash ^= str.charCodeAt(i);
      hash = Math.imul(hash, 0x01000193);
    }
    return (hash >>> 0).toString(16).padStart(8, '0');
  };

  const constantTimeEqual = (a, b) => {
    if (typeof a !== 'string' || typeof b !== 'string') return false;
    const maxLen = Math.max(a.length, b.length);
    let diff = a.length ^ b.length;
    for (let i = 0; i < maxLen; i++) {
      const ca = i < a.length ? a.charCodeAt(i) : 0;
      const cb = i < b.length ? b.charCodeAt(i) : 0;
      diff |= (ca ^ cb);
    }
    return diff === 0;
  };

  if (Math.abs(nowMs - envelope.timestampMs) > toleranceMs) {
    return { accepted: false, reason: 'TIMESTAMP_OUT_OF_WINDOW' };
  }

  if (Array.isArray(seenNonces) && seenNonces.includes(envelope.nonce)) {
    return { accepted: false, reason: 'REPLAY_DETECTED' };
  }

  const canonical = \`\${secret}|\${envelope.timestampMs}|\${envelope.nonce}|\${envelope.payload}\`;
  const expectedSig = computeMac(canonical);

  if (!constantTimeEqual(expectedSig, envelope.signature)) {
    return { accepted: false, reason: 'INVALID_SIGNATURE' };
  }

  return { accepted: true, reason: 'VERIFIED' };
}`,
        hints: [
          'Check timestamp tolerance first, then nonce replay, then constant-time signature match so expired replays cannot pass as valid.',
          'In <code>constantTimeEqual(a, b)</code>, XOR lengths and every character code without returning early inside the loop.'
        ],
        tests: [
          {
            description: 'Accepts authentic webhook within tolerance window and unseen nonce',
            input: [
              { timestampMs: 100000, nonce: 'n-77', payload: '{"trade":"NX-1"}', signature: 'd373a04d' },
              'nexus-secret',
              ['n-75', 'n-76'],
              105000,
              30000
            ],
            expected: { accepted: true, reason: 'VERIFIED' }
          },
          {
            description: 'Rejects stale envelope outside timestamp skew window',
            input: [
              { timestampMs: 10000, nonce: 'n-88', payload: '{}', signature: '00000000' },
              'nexus-secret',
              [],
              100000,
              30000
            ],
            expected: { accepted: false, reason: 'TIMESTAMP_OUT_OF_WINDOW' }
          },
          {
            description: 'Rejects previously seen nonce replay',
            input: [
              { timestampMs: 100000, nonce: 'n-77', payload: '{"trade":"NX-1"}', signature: 'd373a04d' },
              'nexus-secret',
              ['n-77'],
              101000,
              30000
            ],
            expected: { accepted: false, reason: 'REPLAY_DETECTED' }
          },
          {
            description: 'Rejects tampered payload or forged signature',
            input: [
              { timestampMs: 100000, nonce: 'n-99', payload: '{"trade":"TAMPERED"}', signature: 'd373a04d' },
              'nexus-secret',
              [],
              101000,
              30000
            ],
            expected: { accepted: false, reason: 'INVALID_SIGNATURE' }
          }
        ]
      },
      {
        id: 'mx-35',
        title: 'BFF Outbox Relay & Dual-Write Consistency Coordinator',
        tier: 'Tier 4: Headless Mendix, OData v4 & Decoupled APIs',
        difficulty: 'Expert',
        xp: 280,
        conceptExplanation: `<h4>Solving the Dual-Write Problem via Transactional Outbox in Mendix</h4>
<p>Calling Kafka/EventBridge inside a Mendix microflow alongside a local PostgreSQL commit violates atomicity: if the broker call succeeds and the Mendix transaction later rolls back, downstream microservices process ghost events; if DB commits first and the broker crashes, events vanish silently.</p>
<ul>
  <li><strong>Transactional Outbox Pattern:</strong> Persist an <code>OutboxEvent</code> entity inside the <strong>exact same</strong> Mendix <code>IContext</code> ACID transaction as the business entity.</li>
  <li><strong>Idempotent Relay Worker:</strong> A background worker (Scheduled Event / Task Queue / Debezium CDC) relays due <code>PENDING</code> and <code>RETRY_SCHEDULED</code> rows, marking successes <code>PUBLISHED</code>, scheduling exponential backoff on transient failures, and moving exhausted failures to <code>DEAD_LETTER</code>.</li>
</ul>`,
        mendixRosetta: {
          title: 'Mendix OutboxEvent Entity + Relay vs. Prisma + Debezium Transactional Outbox',
          explanation: 'Writing an OutboxEvent row inside the same Mendix Core.commit() transaction as TradeOrder replicates the Transactional Outbox pattern used in Node.js/Prisma + Kafka systems—guaranteeing at-least-once event publishing without distributed 2-phase commit.'
        },
        interviewQuestion: {
          targetFirms: 'Morgan Stanley / JPMorgan / Confluent Kafka Architecture',
          question: 'When NexusTrade settles a trade in Mendix and needs to notify 3 downstream Kafka consumers, why is calling the Kafka producer directly inside the settlement microflow unsafe, and how does Transactional Outbox solve it?',
          whatInterviewerExpects: 'Explaining dual-write failure modes (DB commit + broker outage = lost event; broker publish + DB rollback = phantom event), committing an OutboxEvent row in the same local ACID transaction, and relaying asynchronously with exponential backoff and idempotent consumer keys.',
          trapToAvoid: 'Putting the Kafka HTTP publish inside BeforeCommit or AfterCommit without a durable persisted Outbox table.',
          modelAnswer: '<p>Calling two independent network resources (PostgreSQL + Kafka) without distributed atomic commits causes split-brain dual-write failures whenever one fails or the process crashes in between. Instead, persist an <code>OutboxEvent</code> entity (containing eventId, aggregateId, payload, and <code>PENDING</code> status) inside the <strong>exact same</strong> local database transaction as the <code>TradeOrder</code> update. A background Task Queue relay worker (or Debezium CDC) then polls due rows, publishes idempotently to Kafka, marks rows <code>PUBLISHED</code>, applies exponential backoff on transient failures, and quarantines poisoned messages into <code>DEAD_LETTER</code>.</p>'
        },
        beginnerGuide: "<h4>The Dual-Write Consistency Trap (DB + Kafka)</h4>\n      <p>Suppose your Mendix microflow saves a Settled Trade to PostgreSQL and then calls Kafka/EventBridge to notify downstream services. What if PostgreSQL commits, and <strong>1 millisecond later Kafka times out or the pod crashes</strong>? PostgreSQL thinks the trade settled, but downstream risk and reporting systems never hear about it!</p>\n      <h4>What Breaks in Monolithic Mendix Apps?</h4>\n      <ul>\n        <li><strong>Lost Events on Broker Glitches:</strong> Direct REST/Kafka calls inside microflows drop events permanently during brief network hiccups.</li>\n        <li><strong>Ghost Events on Rollback:</strong> Sending the Kafka event <em>before</em> DB commit means if the DB rolls back afterwards, downstream consumers react to a trade that never existed!</li>\n      </ul>\n      <h4>Step-by-Step Mental Model (Transactional Outbox)</h4>\n      <ol>\n        <li><strong>Atomic Local Write:</strong> Save the <code>TradeOrder</code> AND an <code>OutboxEvent (PENDING)</code> row in the <em>same</em> PostgreSQL ACID transaction.</li>\n        <li><strong>Relay Worker Tick:</strong> A background relay polls due rows (<code>PENDING</code> or <code>RETRY_SCHEDULED</code> whose <code>nextAttemptAtMs &lt;= nowMs</code>).</li>\n        <li><strong>Backoff &amp; DLQ:</strong> Mark successes <code>PUBLISHED</code>; on broker failure, schedule exponential backoff (<code>1000 * 2^(attempts-1)</code>) or escalate to <code>DEAD_LETTER</code> once <code>attempts &gt;= maxRetries</code>!</li>\n      </ol>",
        mendixComparison: {
          inMendix: "Model an <code>OutboxEvent</code> entity written inside the same microflow/Java transaction as the domain entity, then dispatch it asynchronously via a persistent Mendix <strong>Task Queue</strong> or Scheduled Relay.",
          inFullStack: "In Node.js/Prisma + Kafka stacks, write to an SQL <code>outbox_events</code> table in <code>prisma.$transaction()</code> and relay via a worker or <strong>Debezium CDC</strong> log tailer.",
          mentalBridge: "<code>flushTransactionalOutbox()</code> implements the exact retry, exponential backoff, and dead-letter state machine of an enterprise Outbox relay."
        },
        realtimeExample: {
          title: "NexusTrade Guaranteed-Delivery Outbox Relay with DLQ",
          scenario: "After committing TradeOrders + OutboxEvents atomically in Mendix, the Outbox Relay pushes events to Kafka, backing off exponentially on transient broker errors and escalating poison messages to DEAD_LETTER after 5 failed tries.",
          code: "// Outbox Relay Tick Processing Due Events\nconst relay = flushTransactionalOutbox(\n  [\n    { eventId: 'ev-1', status: 'PENDING', attempts: 0, nextAttemptAtMs: null },\n    { eventId: 'ev-2', status: 'RETRY_SCHEDULED', attempts: 4, nextAttemptAtMs: 1000 }\n  ],\n  { 'ev-1': true, 'ev-2': false }, // ev-2 broker fails on 5th attempt\n  5,\n  2000\n);\n// ev-1 => PUBLISHED; ev-2 => DEAD_LETTER (attempts === 5 >= maxRetries)",
          walkthrough: "Notice that future-scheduled rows (<code>nextAttemptAtMs &gt; nowMs</code>) are cleanly skipped without burning retries, <code>ev-1</code> transitions to <code>PUBLISHED</code>, and <code>ev-2</code> moves to <code>DEAD_LETTER</code> for ops replay instead of blocking the queue."
        },
        interviewQuestions: [
          {
            targetFirms: "Morgan Stanley / JPMorgan / Confluent Kafka Architecture",
            question: "When NexusTrade settles a trade in Mendix and needs to notify 3 downstream Kafka consumers, why is calling the Kafka producer directly inside the settlement microflow unsafe, and how does Transactional Outbox solve it?",
            whatInterviewerExpects: "Explaining dual-write failure modes (DB commit + broker outage = lost event; broker publish + DB rollback = phantom event), committing an OutboxEvent row in the same local ACID transaction, and relaying asynchronously with exponential backoff and idempotent consumer keys.",
            trapToAvoid: "Putting the Kafka HTTP publish inside BeforeCommit or AfterCommit without a durable persisted Outbox table.",
            modelAnswer: "<p>Calling two independent network resources (PostgreSQL + Kafka) without distributed atomic commits causes split-brain dual-write failures whenever one fails or the process crashes in between. Instead, persist an <code>OutboxEvent</code> entity (containing eventId, aggregateId, payload, and <code>PENDING</code> status) inside the <strong>exact same</strong> local database transaction as the <code>TradeOrder</code> update. A background Task Queue relay worker (or Debezium CDC) then polls due rows, publishes idempotently to Kafka, marks rows <code>PUBLISHED</code>, applies exponential backoff on transient failures, and quarantines poisoned messages into <code>DEAD_LETTER</code>.</p>"
          },
          {
            targetFirms: "Kafka / Goldman Sachs / Uber",
            question: "Why does the Transactional Outbox pattern provide at-least-once delivery rather than true exactly-once delivery, and what does that require from consumers?",
            whatInterviewerExpects: "If the relay publishes to Kafka and crashes right before updating OutboxEvent.status = PUBLISHED, it will republish on restart—so downstream consumers MUST be idempotent.",
            trapToAvoid: "Claiming Transactional Outbox alone eliminates duplicate message delivery.",
            modelAnswer: "<p>Between the moment Kafka acknowledges the message and the moment the relay commits <code>status = PUBLISHED</code> in PostgreSQL, a crash can still occur—causing the relay to redeliver that event on restart. Therefore Transactional Outbox guarantees <strong>at-least-once</strong> delivery, and downstream consumers must pair it with idempotent deduplication (like <code>mx-24</code>).</p>"
          },
          {
            targetFirms: "Siemens / ABN AMRO",
            question: "How does Debezium Change Data Capture (CDC) improve upon polling SELECT * FROM outbox_events in ultra-high-throughput systems?",
            whatInterviewerExpects: "Debezium tails the PostgreSQL Write-Ahead Log (WAL) directly with sub-second latency and zero polling SELECT load on the primary database.",
            trapToAvoid: "Saying polling every 50ms on PostgreSQL scales effortlessly to 100k events/sec.",
            modelAnswer: "<p>Polling an outbox table every 100ms adds constant query and index-bloat pressure as throughput grows. In ultra-high-scale architectures, Debezium streams inserts straight from PostgreSQL's WAL into Kafka with minimal DB overhead—while for moderate enterprise workloads inside Mendix, a Task Queue + Outbox entity keeps infrastructure simple.</p>"
          }
        ],
        problemStatement: `<p>Implement <code>flushTransactionalOutbox(outboxRows, brokerResults, maxRetries, nowMs)</code> to drive Outbox row state transitions with exponential backoff and DLQ escalation.</p>
<h4>Parameters</h4>
<ul>
  <li><code>outboxRows</code>: Array of <code>{ eventId: string, status: 'PENDING'|'RETRY_SCHEDULED'|'PUBLISHED'|'DEAD_LETTER', attempts: number, nextAttemptAtMs: number|null }</code>.</li>
  <li><code>brokerResults</code>: Map <code>{ [eventId]: { ok: boolean } }</code> representing publish outcomes for attempted rows.</li>
  <li><code>maxRetries</code>: Maximum total attempts allowed before transitioning to <code>'DEAD_LETTER'</code>.</li>
  <li><code>nowMs</code>: Current epoch milliseconds.</li>
</ul>
<h4>Rules</h4>
<ul>
  <li>A row is eligible if <code>(row.status === 'PENDING' || (row.status === 'RETRY_SCHEDULED' &amp;&amp; (row.nextAttemptAtMs || 0) &lt;= nowMs))</code> AND <code>brokerResults[row.eventId]</code> is provided. Otherwise skip it unchanged (<code>skippedCount++</code>).</li>
  <li>If eligible and <code>brokerResults[row.eventId].ok === true</code>: set <code>status: 'PUBLISHED'</code>, <code>attempts: row.attempts + 1</code>, <code>nextAttemptAtMs: null</code> (<code>publishedCount++</code>).</li>
  <li>If eligible and failed: let <code>nextAttempts = row.attempts + 1</code>.
    <ul>
      <li>If <code>nextAttempts &gt;= maxRetries</code>: set <code>status: 'DEAD_LETTER'</code>, <code>attempts: nextAttempts</code>, <code>nextAttemptAtMs: null</code> (<code>deadLetterCount++</code>).</li>
      <li>Else: set <code>status: 'RETRY_SCHEDULED'</code>, <code>attempts: nextAttempts</code>, <code>nextAttemptAtMs: nowMs + 1000 * Math.pow(2, nextAttempts - 1)</code> (<code>retryCount++</code>).</li>
    </ul>
  </li>
  <li>Return <code>{ updatedRows, summary: { publishedCount, retryCount, deadLetterCount, skippedCount } }</code> without mutating input rows.</li>
</ul>
<h4>Example</h4>
<pre><code>flushTransactionalOutbox(
  [{ eventId: 'E1', status: 'PENDING', attempts: 0, nextAttemptAtMs: null }],
  { E1: { ok: false } },
  3,
  5000
);
// E1 transitions to RETRY_SCHEDULED, attempts: 1, nextAttemptAtMs: 6000</code></pre>`,
        functionName: 'flushTransactionalOutbox',
        starterCode: `/**
 * Transitions Transactional Outbox rows across PUBLISHED, RETRY_SCHEDULED (exponential backoff), and DEAD_LETTER.
 * @param {Array<Object>} outboxRows
 * @param {Object} brokerResults
 * @param {number} maxRetries
 * @param {number} nowMs
 * @returns {{ updatedRows: Array<Object>, summary: Object }}
 */
function flushTransactionalOutbox(outboxRows, brokerResults, maxRetries, nowMs) {
  // Implement transactional outbox relay state transitions
}`,
        referenceSolution: `function flushTransactionalOutbox(outboxRows, brokerResults, maxRetries, nowMs) {
  const results = brokerResults || {};
  let publishedCount = 0;
  let retryCount = 0;
  let deadLetterCount = 0;
  let skippedCount = 0;

  const updatedRows = (outboxRows || []).map(row => {
    const isDue =
      row.status === 'PENDING' ||
      (row.status === 'RETRY_SCHEDULED' && (row.nextAttemptAtMs || 0) <= nowMs);

    const res = isDue && Object.prototype.hasOwnProperty.call(results, row.eventId)
      ? results[row.eventId]
      : null;

    if (!res) {
      skippedCount++;
      return { ...row };
    }

    const nextAttempts = row.attempts + 1;
    if (res.ok) {
      publishedCount++;
      return {
        ...row,
        status: 'PUBLISHED',
        attempts: nextAttempts,
        nextAttemptAtMs: null
      };
    }

    if (nextAttempts >= maxRetries) {
      deadLetterCount++;
      return {
        ...row,
        status: 'DEAD_LETTER',
        attempts: nextAttempts,
        nextAttemptAtMs: null
      };
    }

    retryCount++;
    return {
      ...row,
      status: 'RETRY_SCHEDULED',
      attempts: nextAttempts,
      nextAttemptAtMs: nowMs + 1000 * Math.pow(2, nextAttempts - 1)
    };
  });

  return {
    updatedRows,
    summary: { publishedCount, retryCount, deadLetterCount, skippedCount }
  };
}`,
        hints: [
          'Guard retry eligibility using <code>row.nextAttemptAtMs &lt;= nowMs</code> so rows backed off into the future are skipped cleanly.',
          'Backoff formula for attempt <code>1</code> gives <code>1000 * 2^0 = 1000ms</code>, attempt <code>2</code> gives <code>2000ms</code>, and reaching <code>maxRetries</code> moves the event to <code>DEAD_LETTER</code>.'
        ],
        tests: [
          {
            description: 'Publishes pending, schedules exponential retry, escalates DLQ, and skips future/done rows',
            input: [
              [
                { eventId: 'E1', status: 'PENDING', attempts: 0, nextAttemptAtMs: null },
                { eventId: 'E2', status: 'RETRY_SCHEDULED', attempts: 1, nextAttemptAtMs: 9000 },
                { eventId: 'E3', status: 'RETRY_SCHEDULED', attempts: 2, nextAttemptAtMs: 8000 },
                { eventId: 'E4', status: 'RETRY_SCHEDULED', attempts: 1, nextAttemptAtMs: 15000 },
                { eventId: 'E5', status: 'PUBLISHED', attempts: 1, nextAttemptAtMs: null }
              ],
              {
                E1: { ok: true },
                E2: { ok: false },
                E3: { ok: false },
                E4: { ok: true }
              },
              3,
              10000
            ],
            expected: {
              updatedRows: [
                { eventId: 'E1', status: 'PUBLISHED', attempts: 1, nextAttemptAtMs: null },
                { eventId: 'E2', status: 'RETRY_SCHEDULED', attempts: 2, nextAttemptAtMs: 12000 },
                { eventId: 'E3', status: 'DEAD_LETTER', attempts: 3, nextAttemptAtMs: null },
                { eventId: 'E4', status: 'RETRY_SCHEDULED', attempts: 1, nextAttemptAtMs: 15000 },
                { eventId: 'E5', status: 'PUBLISHED', attempts: 1, nextAttemptAtMs: null }
              ],
              summary: { publishedCount: 1, retryCount: 1, deadLetterCount: 1, skippedCount: 2 }
            }
          },
          {
            description: 'Skips all rows when brokerResults is empty',
            input: [
              [{ eventId: 'E1', status: 'PENDING', attempts: 0, nextAttemptAtMs: null }],
              {},
              3,
              1000
            ],
            expected: {
              updatedRows: [{ eventId: 'E1', status: 'PENDING', attempts: 0, nextAttemptAtMs: null }],
              summary: { publishedCount: 0, retryCount: 0, deadLetterCount: 0, skippedCount: 1 }
            }
          }
        ]
      },
      {
        id: 'mx-36',
        title: 'Headless BFF Federated Read Aggregator & Partial-Failure Fallback',
        tier: 'Tier 4: Headless Mendix, OData v4 & Decoupled APIs',
        difficulty: 'Expert',
        xp: 280,
        conceptExplanation: `<h4>Graceful Degradation Across Headless Mendix + Microservice BFF Aggregation</h4>
<p>Enterprise Next.js/Node Backends-for-Frontends (BFFs) compose screens by stitching Headless Mendix OData feeds (core workflow state) with external REST/gRPC enrichment services (real-time FX pricing, historical sanctions scores).</p>
<ul>
  <li><strong>Critical vs. Optional Blast Radius:</strong> Treating every enrichment call with rigid <code>Promise.all()</code> drops the whole dashboard if a non-essential FX tooltip API stalls. Distinguishing <code>requiredSources</code> from optional enrichments enables graceful partial rendering with explicit <code>DEGRADED</code> telemetry banners.</li>
</ul>`,
        mendixRosetta: {
          title: 'BFF Federated Read Composition vs. Promise.allSettled Graceful Degradation',
          explanation: 'Composing Headless Mendix OData primary records with external Node/Postgres microservice enrichments via Promise.allSettled-style fault isolation ensures non-critical enrichment outages degrade gracefully to status DEGRADED instead of crashing mission-critical compliance screens.'
        },
        interviewQuestion: {
          targetFirms: 'UBS / JPMorgan Digital Banking / Emirates NBD',
          question: 'Your React workbench fetches Trade Workflows from Headless Mendix OData, Real-Time Credit Limits from a Risk API, and Analyst Avatars from an HR service. When the HR service fails, the whole trade approval dashboard returns HTTP 500. How do you fix this in the BFF?',
          whatInterviewerExpects: 'Replacing fail-fast Promise.all with Promise.allSettled / explicit required-vs-optional dependency classification, returning degraded payloads with degradedSources metadata so Compliance Officers can still approve trades when optional services fail.',
          trapToAvoid: 'Swallowing failures silently without marking degradedSources in the response envelope or failing when optional sources degrade.',
          modelAnswer: '<p>Classify each upstream dependency explicitly into <strong>required</strong> (Mendix core trade workflow, Risk Credit Limits) versus <strong>optional enrichment</strong> (HR avatars, historical commentary). Execute parallel fan-out using <code>Promise.allSettled</code> with per-service timeouts and circuit breakers: abort with failure only if the primary feed or a required source fails, and otherwise return status <code>DEGRADED</code> with <code>null</code> placeholders for failed enrichments plus a <code>degradedSources</code> array so the React UI shows an explicit partial-data warning without blocking trade approvals.</p>'
        },
        beginnerGuide: "<h4>What Is Federated Read Composition &amp; Graceful Degradation?</h4>\n      <p>In a decoupled architecture, your React screen does not talk to 5 backend services separately—a <strong>Backend-for-Frontend (BFF)</strong> fetches Trade Orders from Headless Mendix OData, Risk Scores from a Python/Go service, and Analyst Avatars from an HR service, stitching them into one clean JSON response.</p>\n      <h4>What Breaks Without Fault Isolation?</h4>\n      <ul>\n        <li><strong>Fragile All-or-Nothing Joins:</strong> Using <code>Promise.all()</code> means if the non-critical HR Avatar service goes down, the <em>entire Trade Approval screen crashes with HTTP 500</em> and blocks traders from working!</li>\n        <li><strong>Silent Missing Data:</strong> Conversely, returning partial data without flagging <code>status: \"DEGRADED\"</code> leaves analysts unaware that Live Risk Scores failed to load.</li>\n      </ul>\n      <h4>Step-by-Step Mental Model</h4>\n      <ol>\n        <li><strong>Check Primary Source:</strong> If the primary Mendix record feed fails, fail cleanly (<code>status: \"FAILED\"</code>).</li>\n        <li><strong>Check Required vs Optional Sources:</strong> Classify enrichment failures: if a <code>requiredSource</code> failed, return <code>FAILED</code>; if an optional source failed, merge what succeeded and mark <code>DEGRADED</code>!</li>\n        <li><strong>Stamp Transparency Metadata:</strong> Attach <code>degradedSources</code> so the React UI can render a non-blocking banner (\"Risk scores temporarily unavailable\") while letting core workflows continue.</li>\n      </ol>",
        mendixComparison: {
          inMendix: "In monolithic Mendix, pages often call synchronous microflows fetching multiple REST integrations sequentially—one failing REST call aborts the whole page load unless wrapped in custom error handling.",
          inFullStack: "In a Next.js/Node BFF, <code>Promise.allSettled()</code> fans out parallel reads to Headless Mendix OData + external microservices, merging available enrichments and downgrading optional failures to <code>DEGRADED</code>.",
          mentalBridge: "<code>aggregateFederatedServices()</code> formalizes the exact <code>Promise.allSettled()</code> graceful-degradation contract of a resilient BFF."
        },
        realtimeExample: {
          title: "NexusTrade BFF Composing Mendix OData + Risk + HR Avatars",
          scenario: "The NexusTrade Compliance Workbench requires Mendix TradeOrders and SanctionsStatus, while HR AnalystAvatars are optional. When the HR service returns 503, the BFF merges Mendix + Sanctions data and returns status: \"DEGRADED\" so compliance reviews continue uninterrupted.",
          code: "// BFF Federated Aggregator using Promise.allSettled Results\nconst viewModel = aggregateFederatedServices(\n  { ok: true, records: [{ id: 'tr-1', symbol: 'NVDA', analystId: 'u-5' }] },\n  {\n    sanctions: { ok: true, byId: { 'tr-1': { cleared: true } } },\n    hrAvatars: { ok: false } // Non-critical service outage!\n  },\n  ['sanctions'] // Only sanctions is required\n);\n// viewModel.status === 'DEGRADED', degradedSources: ['hrAvatars'], items still contain trade + sanctions!",
          walkthrough: "Because <code>hrAvatars</code> is not in <code>requiredSources</code>, its outage flips <code>status</code> from <code>OK</code> to <code>DEGRADED</code> rather than <code>FAILED</code>, letting the React workbench render trades and sanctions flags with a small fallback avatar icon."
        },
        interviewQuestions: [
          {
            targetFirms: "UBS / JPMorgan Digital Banking / Emirates NBD",
            question: "Your React workbench fetches Trade Workflows from Headless Mendix OData, Real-Time Credit Limits from a Risk API, and Analyst Avatars from an HR service. When the HR service fails, the whole trade approval dashboard returns HTTP 500. How do you fix this in the BFF?",
            whatInterviewerExpects: "Replacing fail-fast Promise.all with Promise.allSettled / explicit required-vs-optional dependency classification, returning degraded payloads with degradedSources metadata so Compliance Officers can still approve trades when optional services fail.",
            trapToAvoid: "Swallowing failures silently without marking degradedSources in the response envelope or failing when optional sources degrade.",
            modelAnswer: "<p>Classify each upstream dependency explicitly into <strong>required</strong> (Mendix core trade workflow, Risk Credit Limits) versus <strong>optional enrichment</strong> (HR avatars, historical commentary). Execute parallel fan-out using <code>Promise.allSettled</code> with per-service timeouts and circuit breakers: abort with failure only if the primary feed or a required source fails, and otherwise return status <code>DEGRADED</code> with <code>null</code> placeholders for failed enrichments plus a <code>degradedSources</code> array so the React UI shows an explicit partial-data warning without blocking trade approvals.</p>"
          },
          {
            targetFirms: "Netflix / Spotify / Goldman Sachs",
            question: "In a BFF executing Promise.allSettled() across 3 downstream services, why must every downstream fetch ALSO carry a tight AbortSignal timeout?",
            whatInterviewerExpects: "Promise.allSettled waits for the slowest promise to settle! Without per-call timeouts, a hanging optional service still stalls the entire BFF HTTP response for 30+ seconds.",
            trapToAvoid: "Thinking Promise.allSettled makes slow hanging services fail fast automatically.",
            modelAnswer: "<p><code>Promise.allSettled()</code> handles rejections gracefully, but it still waits until <em>every</em> promise either resolves or rejects. If the optional HR service hangs silently for 60 seconds, the whole BFF response stalls for 60 seconds! Always pair each parallel fetch with a strict per-service <code>AbortSignal.timeout(800)</code> (and circuit breaker) so degraded fallbacks return within your SLA.</p>"
          },
          {
            targetFirms: "Deloitte / Accenture",
            question: "How should the React UI communicate a BFF status: \"DEGRADED\" response to a compliance analyst without blocking their workflow?",
            whatInterviewerExpects: "Render the primary Mendix workspace normally, display a subtle non-blocking warning banner naming the degraded enrichment, and render explicit placeholder states (\"Unavailable\") instead of misleading defaults like 0 or false.",
            trapToAvoid: "Coercing missing risk scores to 0 silently when an enrichment service fails.",
            modelAnswer: "<p>Never substitute silent misleading defaults (like <code>riskScore: 0</code>) when an enrichment fails. Keep the primary trade table interactive, show a clear amber banner listing <code>degradedSources</code>, and render explicit \"Unavailable\" badges in the missing column so analysts never mistake an outage for a safe score.</p>"
          }
        ],
        problemStatement: `<p>Implement <code>aggregateFederatedServices(primaryResponse, enrichments, requiredSources)</code> to merge federated microservice responses with fault-isolated partial degradation.</p>
<h4>Parameters</h4>
<ul>
  <li><code>primaryResponse</code>: <code>{ ok: boolean, records: Array&lt;{ id: string, ... }&gt; }</code>.</li>
  <li><code>enrichments</code>: Object mapping <code>sourceName -&gt; { ok: boolean, byId?: { [id: string]: Object } }</code>.</li>
  <li><code>requiredSources</code>: Array of enrichment source names that must succeed.</li>
</ul>
<h4>Rules</h4>
<ul>
  <li>If <code>!primaryResponse || !primaryResponse.ok</code>: fail immediately with <code>{ status: 'FAILED', items: [], degradedSources: ['primary'], failedRequiredSources: ['primary'] }</code>.</li>
  <li>Iterate sorted keys of <code>enrichments</code>: any source with <code>!enrichments[src].ok</code> goes into <code>degradedSources</code>, and if included in <code>requiredSources</code> also goes into <code>failedRequiredSources</code>. Also if a name in <code>requiredSources</code> is missing from <code>enrichments</code>, add it to both arrays (sorted).</li>
  <li>If <code>failedRequiredSources.length &gt; 0</code>: return <code>{ status: 'FAILED', items: [], degradedSources, failedRequiredSources }</code>.</li>
  <li>Otherwise map each primary record to a merged object containing all primary fields plus, for each enrichment source <code>s</code>, <code>[s]: enrichments[s].ok ? ((enrichments[s].byId &amp;&amp; enrichments[s].byId[rec.id]) || null) : null</code>.</li>
  <li>Return <code>{ status: degradedSources.length &gt; 0 ? 'DEGRADED' : 'OK', items, degradedSources, failedRequiredSources: [] }</code>.</li>
</ul>
<h4>Example</h4>
<pre><code>aggregateFederatedServices(
  { ok: true, records: [{ id: 'T1', amount: 100 }] },
  { risk: { ok: true, byId: { T1: { score: 80 } } }, avatars: { ok: false } },
  ['risk']
);
// status: 'DEGRADED', items: [{ id: 'T1', amount: 100, risk: { score: 80 }, avatars: null }], degradedSources: ['avatars']</code></pre>`,
        functionName: 'aggregateFederatedServices',
        starterCode: `/**
 * Merges Headless Mendix primary feeds with external microservice enrichments and graceful degradation.
 * @param {{ ok: boolean, records: Array<Object> }} primaryResponse
 * @param {Object} enrichments
 * @param {string[]} requiredSources
 * @returns {{ status: 'OK'|'DEGRADED'|'FAILED', items: Array<Object>, degradedSources: string[], failedRequiredSources: string[] }}
 */
function aggregateFederatedServices(primaryResponse, enrichments, requiredSources) {
  // Implement fault-isolated BFF aggregation
}`,
        referenceSolution: `function aggregateFederatedServices(primaryResponse, enrichments, requiredSources) {
  if (!primaryResponse || !primaryResponse.ok) {
    return {
      status: 'FAILED',
      items: [],
      degradedSources: ['primary'],
      failedRequiredSources: ['primary']
    };
  }

  const reqSet = new Set(requiredSources || []);
  const enr = enrichments || {};
  const sourceNames = Array.from(new Set([...Object.keys(enr), ...reqSet])).sort();

  const degradedSources = [];
  const failedRequiredSources = [];

  for (const src of sourceNames) {
    const resp = enr[src];
    if (!resp || !resp.ok) {
      degradedSources.push(src);
      if (reqSet.has(src)) failedRequiredSources.push(src);
    }
  }

  if (failedRequiredSources.length > 0) {
    return {
      status: 'FAILED',
      items: [],
      degradedSources,
      failedRequiredSources
    };
  }

  const items = (primaryResponse.records || []).map(rec => {
    const merged = { ...rec };
    for (const src of Object.keys(enr).sort()) {
      const resp = enr[src];
      merged[src] = resp && resp.ok && resp.byId && resp.byId[rec.id] !== undefined
        ? resp.byId[rec.id]
        : null;
    }
    return merged;
  });

  return {
    status: degradedSources.length > 0 ? 'DEGRADED' : 'OK',
    items,
    degradedSources,
    failedRequiredSources: []
  };
}`,
        hints: [
          'Check <code>primaryResponse.ok</code> first—if the Headless Mendix core feed itself failed, fail fast cleanly.',
          'Remember to verify that every entry in <code>requiredSources</code> exists and succeeded inside <code>enrichments</code> before returning <code>OK</code> or <code>DEGRADED</code>.'
        ],
        tests: [
          {
            description: 'Returns DEGRADED with partial data when optional enrichment fails',
            input: [
              { ok: true, records: [{ id: 'T1', desk: 'FX' }, { id: 'T2', desk: 'EQ' }] },
              {
                risk: { ok: true, byId: { T1: { score: 90 } } },
                avatars: { ok: false }
              },
              ['risk']
            ],
            expected: {
              status: 'DEGRADED',
              items: [
                { id: 'T1', desk: 'FX', avatars: null, risk: { score: 90 } },
                { id: 'T2', desk: 'EQ', avatars: null, risk: null }
              ],
              degradedSources: ['avatars'],
              failedRequiredSources: []
            }
          },
          {
            description: 'Returns FAILED when a required enrichment fails',
            input: [
              { ok: true, records: [{ id: 'T1' }] },
              {
                risk: { ok: false },
                avatars: { ok: false }
              },
              ['risk']
            ],
            expected: {
              status: 'FAILED',
              items: [],
              degradedSources: ['avatars', 'risk'],
              failedRequiredSources: ['risk']
            }
          },
          {
            description: 'Returns OK when primary and all enrichments succeed',
            input: [
              { ok: true, records: [{ id: 'T1', amount: 500 }] },
              { kyc: { ok: true, byId: { T1: { cleared: true } } } },
              ['kyc']
            ],
            expected: {
              status: 'OK',
              items: [{ id: 'T1', amount: 500, kyc: { cleared: true } }],
              degradedSources: [],
              failedRequiredSources: []
            }
          }
        ]
      },
      {
        id: 'mx-37',
        title: 'Pluggable Widget EditableValue Adapter & Validation Guard',
        tier: 'Tier 5: React 18 Pluggable Widgets & Client Bridge',
        difficulty: 'Intermediate',
        xp: 180,
        conceptExplanation: `<h4>How Mendix Pluggable Widgets Manage <code>EditableValue&lt;T&gt;</code> Props</h4>
<p>Modern Mendix 9/10 Pluggable Widgets are built with React 18 + TypeScript using the <code>mendix</code> prop contract instead of legacy Dojo <code>mx.data</code> callbacks. For editable attributes, Mendix passes an <code>EditableValue&lt;T&gt;</code> descriptor containing <code>{ status, value, displayValue, readOnly, validation, setValue }</code>.</p>
<ul>
  <li><strong>Prop Readiness Guard:</strong> Before calling <code>editableProp.setValue(next)</code>, a widget MUST check <code>status === 'available'</code> and <code>!readOnly</code>. Calling <code>setValue</code> while <code>status === 'loading'</code> or on a read-only security-restricted attribute causes runtime console errors and dropped updates.</li>
  <li><strong>Pre-Commit Client Validation:</strong> Enforcing min/max/regex/required rules inside the widget adapter gives sub-millisecond validation feedback before roundtripping to Mendix microflows.</li>
</ul>`,
        mendixRosetta: {
          title: 'Mendix EditableValue<T> vs. React Controlled Form Field Props (React Hook Form)',
          explanation: 'Mendix EditableValue<T> acts like a React Hook Form Controller field wrapped with server security metadata (readOnly, status, validation, setValue): UI widgets never mutate Mendix state directly and must respect async loading and ACL readOnly flags.'
        },
        interviewQuestion: {
          targetFirms: 'Mendix Widget Specialist / Siemens / Accenture Frontend',
          question: 'When authoring a custom React Pluggable Widget for Mendix Studio Pro, what happens if your input calls prop.setValue() immediately on mount before checking ValueStatus or readOnly?',
          whatInterviewerExpects: 'Explaining ValueStatus ("loading", "available", "unavailable") during asynchronous Mendix Client hydration, Entity Access readOnly flags, and why mutating unavailable or read-only EditableValue props fails or corrupts widget validation state.',
          trapToAvoid: 'Treating Mendix widget props like plain static React string/number primitives.',
          modelAnswer: '<p>Mendix passes asynchronous prop wrappers (<code>EditableValue&lt;T&gt;</code>) rather than raw primitives. On initial render or context switches, <code>status</code> can be <code>"loading"</code> or <code>"unavailable"</code>, and Entity Access may mark <code>readOnly: true</code>. Invoking <code>setValue()</code> in those states either throws runtime warnings or is silently rejected by the Mendix Client runtime. A production widget adapter gates rendering on <code>status === "available"</code>, disables editing when <code>readOnly</code> is true, validates constraints locally, and calls <code>setValue()</code> only for valid changes.</p>'
        },
        beginnerGuide: "<h4>How Mendix Pluggable Widget <code>EditableValue&lt;T&gt;</code> Works</h4>\n      <p>In plain React, an <code>&lt;input&gt;</code> takes a simple <code>value</code> string and an <code>onChange</code> callback. In a <strong>Mendix React Pluggable Widget</strong>, Mendix wraps every attribute prop inside an asynchronous controller object called <code>EditableValue&lt;T&gt;</code> containing <code>status</code> (<code>loading</code>, <code>available</code>, <code>unavailable</code>), <code>readOnly</code>, <code>value</code>, <code>validation</code>, and <code>setValue()</code>.</p>\n      <h4>What Breaks When React Developers Ignore Mendix Prop Metadata?</h4>\n      <ul>\n        <li><strong>Mount-Time Crashes:</strong> Calling <code>prop.setValue()</code> while <code>status === \"loading\"</code> or <code>\"unavailable\"</code> fails silently or throws runtime errors during page hydration!</li>\n        <li><strong>Entity Access Violations in UI:</strong> Rendering an editable input when <code>prop.readOnly === true</code> (due to Mendix Entity Access rules) tricks users into typing edits that Mendix discards on save.</li>\n      </ul>\n      <h4>Step-by-Step Mental Model</h4>\n      <ol>\n        <li><strong>Gate on Availability:</strong> Check <code>editableProp.status === \"available\"</code> before allowing edits or reads.</li>\n        <li><strong>Respect Security <code>readOnly</code>:</strong> Block writes immediately if <code>editableProp.readOnly</code> is true.</li>\n        <li><strong>Validate Before Emitting:</strong> Enforce <code>required</code>, <code>min</code>, <code>max</code>, and <code>pattern</code> locally and return <code>{ canWrite, validationMessage, emittedValue }</code> cleanly.</li>\n      </ol>",
        mendixComparison: {
          inMendix: "Mendix Studio Pro passes <code>EditableValue&lt;T&gt;</code> (from <code>mendix</code> package) to Pluggable Widgets, binding Domain Model security (<code>readOnly</code>), async hydration (<code>ValueStatus</code>), and server validation feedback automatically.",
          inFullStack: "In standalone React + React Hook Form, this mirrors wrapping an input in a <code>Controller</code> field with <code>isLoading</code>, <code>disabled</code>, and schema validation state.",
          mentalBridge: "<code>adaptEditableValue()</code> acts as the safety adapter bridging Mendix's async security-aware <code>EditableValue&lt;T&gt;</code> to clean React inputs."
        },
        realtimeExample: {
          title: "NexusTrade Order Limit-Price Pluggable Input Guard",
          scenario: "A custom React Pluggable Widget edits an order's LimitPrice attribute inside Mendix Studio Pro. For ComplianceViewer roles, Mendix marks limitPrice.readOnly = true; during DataView switching, status flips briefly to \"loading\".",
          code: "// Inside NexusTradePriceInput.tsx Pluggable Widget\nconst guard = adaptEditableValue(props.limitPrice, parsedInput, {\n  required: true,\n  min: 0.01,\n  max: 10000000\n});\nif (guard.canWrite) {\n  props.limitPrice.setValue(guard.emittedValue);\n} else {\n  setLocalError(guard.validationMessage);\n}",
          walkthrough: "Only when <code>status === \"available\"</code>, <code>!readOnly</code>, and numeric bounds pass does <code>guard.canWrite</code> become <code>true</code>—guaranteeing the Pluggable Widget never calls <code>setValue()</code> illegally during loading or read-only role sessions."
        },
        interviewQuestions: [
          {
            targetFirms: "Mendix Widget Specialist / Siemens / Accenture Frontend",
            question: "When authoring a custom React Pluggable Widget for Mendix Studio Pro, what happens if your input calls prop.setValue() immediately on mount before checking ValueStatus or readOnly?",
            whatInterviewerExpects: "Explaining ValueStatus (\"loading\", \"available\", \"unavailable\") during asynchronous Mendix Client hydration, Entity Access readOnly flags, and why mutating unavailable or read-only EditableValue props fails or corrupts widget validation state.",
            trapToAvoid: "Treating Mendix widget props like plain static React string/number primitives.",
            modelAnswer: "<p>Mendix passes asynchronous prop wrappers (<code>EditableValue&lt;T&gt;</code>) rather than raw primitives. On initial render or context switches, <code>status</code> can be <code>\"loading\"</code> or <code>\"unavailable\"</code>, and Entity Access may mark <code>readOnly: true</code>. Invoking <code>setValue()</code> in those states either throws runtime warnings or is silently rejected by the Mendix Client runtime. A production widget adapter gates rendering on <code>status === \"available\"</code>, disables editing when <code>readOnly</code> is true, validates constraints locally, and calls <code>setValue()</code> only for valid changes.</p>"
          },
          {
            targetFirms: "Mendix Widget Specialist / Siemens / Accenture",
            question: "In a Mendix Pluggable Widget, what is the difference between EditableValue.validation (server-side) and your React widget's local validation state?",
            whatInterviewerExpects: "prop.validation carries validation feedback set by Mendix microflows (Validation Feedback activity) or domain model rules; local React checks catch instant formatting/range errors before commit, and both should render cleanly together.",
            trapToAvoid: "Overwriting or ignoring props.attr.validation coming from Mendix server microflows.",
            modelAnswer: "<p><code>editableProp.validation</code> holds validation messages pushed down from Mendix domain-model rules or server microflows (e.g., \"Insufficient margin\"). Local widget validation gives instant UX feedback before calling <code>setValue()</code>, while always rendering <code>editableProp.validation</code> ensures server-side business errors remain visible to the user.</p>"
          },
          {
            targetFirms: "Capgemini / Deloitte",
            question: "Why does Mendix set EditableValue.status to \"unavailable\" instead of throwing an exception when a DataView has no context object?",
            whatInterviewerExpects: "When a DataView or conditional container renders before a selection is made (or user lacks read access), Mendix passes an unavailable wrapper gracefully so widgets can render empty/disabled placeholders instead of crashing the React tree.",
            trapToAvoid: "Assuming status === \"unavailable\" means a network outage.",
            modelAnswer: "<p><code>ValueStatus.Unavailable</code> happens normally whenever a parent DataView's object is empty (e.g., no row selected in a master-detail grid) or the user lacks read permission for that attribute. Graceful widgets render a disabled/empty placeholder rather than throwing a React render error.</p>"
          }
        ],
        problemStatement: `<p>Implement <code>adaptEditableValue(editableProp, candidateValue, rules)</code> to safely guard and validate writes to a Mendix Pluggable Widget <code>EditableValue&lt;T&gt;</code> prop.</p>
<h4>Parameters</h4>
<ul>
  <li><code>editableProp</code>: <code>{ status: 'available'|'loading'|'unavailable', value: any, readOnly: boolean }</code></li>
  <li><code>candidateValue</code>: Proposed new value from the React input.</li>
  <li><code>rules</code>: Optional <code>{ required?: boolean, min?: number, max?: number, pattern?: string }</code>.</li>
</ul>
<h4>Rules (evaluate in exact priority order)</h4>
<ol>
  <li>If <code>editableProp.status !== 'available'</code> &rarr; <code>{ canWrite: false, validationMessage: 'Property not available', emittedValue: editableProp.value }</code>.</li>
  <li>If <code>editableProp.readOnly</code> &rarr; <code>{ canWrite: false, validationMessage: 'Property is read-only', emittedValue: editableProp.value }</code>.</li>
  <li>If <code>rules.required</code> and (<code>candidateValue === null || candidateValue === undefined || (typeof candidateValue === 'string' &amp;&amp; candidateValue.trim() === '')</code>) &rarr; <code>{ canWrite: false, validationMessage: 'Value is required', emittedValue: editableProp.value }</code>.</li>
  <li>If <code>typeof candidateValue === 'number'</code>:
    <ul>
      <li>if <code>rules.min !== undefined &amp;&amp; candidateValue &lt; rules.min</code> &rarr; <code>validationMessage: 'Value below minimum ' + rules.min</code></li>
      <li>if <code>rules.max !== undefined &amp;&amp; candidateValue &gt; rules.max</code> &rarr; <code>validationMessage: 'Value exceeds maximum ' + rules.max</code></li>
    </ul>
  </li>
  <li>If <code>rules.pattern !== undefined &amp;&amp; typeof candidateValue === 'string' &amp;&amp; !(new RegExp(rules.pattern).test(candidateValue))</code> &rarr; <code>validationMessage: 'Value does not match pattern'</code>.</li>
  <li>Otherwise &rarr; <code>{ canWrite: true, validationMessage: null, emittedValue: candidateValue }</code>.</li>
</ol>
<h4>Example</h4>
<pre><code>adaptEditableValue(
  { status: 'available', value: 100, readOnly: false },
  250,
  { required: true, min: 10, max: 500 }
);
// { canWrite: true, validationMessage: null, emittedValue: 250 }</code></pre>`,
        functionName: 'adaptEditableValue',
        starterCode: `/**
 * Guards and validates candidate edits against a Mendix EditableValue<T> prop wrapper.
 * @param {{ status: string, value: any, readOnly: boolean }} editableProp
 * @param {any} candidateValue
 * @param {{ required?: boolean, min?: number, max?: number, pattern?: string }} [rules={}]
 * @returns {{ canWrite: boolean, validationMessage: string|null, emittedValue: any }}
 */
function adaptEditableValue(editableProp, candidateValue, rules = {}) {
  // Implement EditableValue<T> status, readOnly, and rule checks
}`,
        referenceSolution: `function adaptEditableValue(editableProp, candidateValue, rules = {}) {
  const safeRules = rules || {};
  const fallback = editableProp ? editableProp.value : null;

  if (!editableProp || editableProp.status !== 'available') {
    return { canWrite: false, validationMessage: 'Property not available', emittedValue: fallback };
  }

  if (editableProp.readOnly) {
    return { canWrite: false, validationMessage: 'Property is read-only', emittedValue: fallback };
  }

  if (
    safeRules.required &&
    (candidateValue === null || candidateValue === undefined || (typeof candidateValue === 'string' && candidateValue.trim() === ''))
  ) {
    return { canWrite: false, validationMessage: 'Value is required', emittedValue: fallback };
  }

  if (typeof candidateValue === 'number') {
    if (safeRules.min !== undefined && candidateValue < safeRules.min) {
      return { canWrite: false, validationMessage: 'Value below minimum ' + safeRules.min, emittedValue: fallback };
    }
    if (safeRules.max !== undefined && candidateValue > safeRules.max) {
      return { canWrite: false, validationMessage: 'Value exceeds maximum ' + safeRules.max, emittedValue: fallback };
    }
  }

  if (safeRules.pattern !== undefined && typeof candidateValue === 'string') {
    const regex = new RegExp(safeRules.pattern);
    if (!regex.test(candidateValue)) {
      return { canWrite: false, validationMessage: 'Value does not match pattern', emittedValue: fallback };
    }
  }

  return {
    canWrite: true,
    validationMessage: null,
    emittedValue: candidateValue
  };
}`,
        hints: [
          'Gate on <code>status !== \'available\'</code> and <code>readOnly</code> before evaluating domain validation rules so unavailable props never emit false form validation errors.',
          'Whenever validation fails, return <code>emittedValue: editableProp.value</code> so the underlying Mendix property retains its previous valid state.'
        ],
        tests: [
          {
            description: 'Allows valid write matching numeric bounds and required constraint',
            input: [
              { status: 'available', value: 1000, readOnly: false },
              50000,
              { required: true, min: 100, max: 100000 }
            ],
            expected: { canWrite: true, validationMessage: null, emittedValue: 50000 }
          },
          {
            description: 'Blocks writes when EditableValue is still loading or readOnly',
            input: [
              { status: 'loading', value: 'NX-1', readOnly: false },
              'NX-2',
              { required: true }
            ],
            expected: { canWrite: false, validationMessage: 'Property not available', emittedValue: 'NX-1' }
          },
          {
            description: 'Blocks readOnly property edits even when value passes rules',
            input: [
              { status: 'available', value: 'APPROVED', readOnly: true },
              'REJECTED',
              {}
            ],
            expected: { canWrite: false, validationMessage: 'Property is read-only', emittedValue: 'APPROVED' }
          },
          {
            description: 'Rejects string failing regex pattern and keeps previous value',
            input: [
              { status: 'available', value: 'USD', readOnly: false },
              'usd-12',
              { required: true, pattern: '^[A-Z]{3}$' }
            ],
            expected: { canWrite: false, validationMessage: 'Value does not match pattern', emittedValue: 'USD' }
          }
        ]
      },
      {
        id: 'mx-38',
        title: 'Pluggable Widget ListValue & ValueStatus State Machine',
        tier: 'Tier 5: React 18 Pluggable Widgets & Client Bridge',
        difficulty: 'Intermediate',
        xp: 180,
        conceptExplanation: `<h4>Eliminating Flicker &amp; Null Crashes Across Mendix <code>ListValue</code> Transitions</h4>
<p>When a Mendix Pluggable Widget consumes a <code>datasource: ListValue</code> alongside <code>ListAttributeValue</code> cell extractors, the datasource cycles through three distinct <code>ValueStatus</code> states (<code>loading</code>, <code>available</code>, <code>unavailable</code>).</p>
<ul>
  <li><strong>Flicker Anti-Pattern:</strong> Checking only <code>if (items.length === 0)</code> renders an "No Records Found" empty state while <code>status === 'loading'</code>, causing jarring layout jumps once rows arrive!</li>
  <li><strong>Cell-Level Availability:</strong> Individual <code>ListAttributeValue.get(item)</code> cells can still be <code>unavailable</code> (e.g., restricted attribute-level security) and must safely fall back to empty display strings.</li>
</ul>`,
        mendixRosetta: {
          title: 'Mendix ListValue Status FSM vs. TanStack Query isLoading / isError / isSuccess',
          explanation: 'Mapping Mendix ListValue status ("loading", "unavailable", "available") into an explicit 4-state UI machine (LOADING | UNAVAILABLE | EMPTY | READY) mirrors TanStack Query status handling in React 18—eliminating "flash of empty state" bugs.'
        },
        interviewQuestion: {
          targetFirms: 'Siemens / Capgemini / Barclays UI Architecture',
          question: 'Users complain your custom Mendix DataGrid Pluggable Widget flashes "No trades found" for half a second before rendering 500 rows, and crashes for Auditor roles who lack access to one column. What caused both bugs?',
          whatInterviewerExpects: 'Diagnosing missing ValueStatus.Loading check before empty-array check (flash of empty state) and unguarded ListAttributeValue.get(item) access when an attribute is unavailable due to Entity Access restrictions.',
          trapToAvoid: 'Checking only list.items?.length === 0 instead of list.status first.',
          modelAnswer: '<p>During initial datasource fetch, Mendix sets <code>listProp.status === "loading"</code> with an empty <code>items</code> array; rendering empty-state UI without gating on <code>status === "available"</code> causes the "No trades found" flash. Second, attribute-level Entity Access can render a specific <code>ListAttributeValue</code> cell <code>"unavailable"</code> for restricted roles, so cell accessors must verify <code>cell.status === "available"</code> before reading <code>displayValue</code>.</p>'
        },
        beginnerGuide: "<h4>Stopping \"Flash of Empty State\" in Mendix Pluggable Grids</h4>\n      <p>Have you ever watched a grid widget flash <em>\"No trades found!\"</em> for half a second right before 500 trades pop onto the screen? That happens when a React Pluggable Widget forgets to check <code>listProp.status === \"loading\"</code> and checks <code>items.length === 0</code> too early!</p>\n      <h4>What Breaks in Monolithic &amp; Pluggable Mendix Widgets?</h4>\n      <ul>\n        <li><strong>Flash of Empty State:</strong> While Mendix fetches the datasource asynchronously, <code>items</code> is temporarily <code>[]</code>—causing naive components to display \"No data\" instead of a loading skeleton.</li>\n        <li><strong>Crashes on Restricted Columns:</strong> When an Auditor role lacks read permission on one column attribute, <code>attrs[colId].status</code> is <code>\"unavailable\"</code>—accessing <code>.displayValue</code> blindly crashes the widget!</li>\n      </ul>\n      <h4>Step-by-Step Mental Model</h4>\n      <ol>\n        <li><strong>Handle Non-Available States First:</strong> Return <code>LOADING</code> when <code>status === \"loading\"</code> and <code>UNAVAILABLE</code> when <code>status === \"unavailable\"</code>.</li>\n        <li><strong>Handle True Empty State:</strong> Only return <code>EMPTY</code> when <code>status === \"available\"</code> AND <code>items.length === 0</code>!</li>\n        <li><strong>Project Columns Safely:</strong> For each cell, check attribute availability; emit <code>displayValue</code> if available, or <code>null</code> if restricted/unavailable.</li>\n      </ol>",
        mendixComparison: {
          inMendix: "Mendix <code>ListValue</code> datasources expose <code>status</code>, <code>items</code> (<code>ObjectItem[]</code>), <code>hasMoreItems</code>, and <code>totalCount</code>—requiring explicit status gating in every custom React Pluggable Widget.",
          inFullStack: "This mirrors TanStack Query's explicit state machine (<code>isPending</code> / <code>isError</code> / <code>data.length === 0</code> / <code>isSuccess</code>) in standalone React SPAs.",
          mentalBridge: "<code>resolveWidgetListState()</code> translates Mendix's asynchronous <code>ListValue</code> prop into an unambiguous 4-state React UI model."
        },
        realtimeExample: {
          title: "NexusTrade Multi-Role Pluggable Grid Cell & Skeleton Mapper",
          scenario: "NexusTrade renders a custom compliance table inside Mendix Studio Pro for both SeniorTraders (full column visibility) and ExternalAuditors (restricted CounterpartyMargin column).",
          code: "// Safe Pluggable Widget ListValue Adapter\nconst view = resolveWidgetListState(props.tradeDatasource, ['symbol', 'notional', 'marginBuffer']);\nif (view.uiState === 'LOADING') return <SkeletonRows />;\nif (view.uiState === 'UNAVAILABLE') return <AccessUnavailableBanner />;\nif (view.uiState === 'EMPTY') return <EmptyTradesState />;\nreturn <TradeRows rows={view.rows} />; // Restricted cells cleanly yield null -> '—'",
          walkthrough: "Checking <code>LOADING</code> and <code>UNAVAILABLE</code> before checking <code>items.length === 0</code> eliminates empty-state flicker completely, and per-cell availability checks render restricted columns as safe placeholders instead of throwing <code>TypeError</code>."
        },
        interviewQuestions: [
          {
            targetFirms: "Siemens / Capgemini / Barclays UI Architecture",
            question: "Users complain your custom Mendix DataGrid Pluggable Widget flashes \"No trades found\" for half a second before rendering 500 rows, and crashes for Auditor roles who lack access to one column. What caused both bugs?",
            whatInterviewerExpects: "Diagnosing missing ValueStatus.Loading check before empty-array check (flash of empty state) and unguarded ListAttributeValue.get(item) access when an attribute is unavailable due to Entity Access restrictions.",
            trapToAvoid: "Checking only list.items?.length === 0 instead of list.status first.",
            modelAnswer: "<p>During initial datasource fetch, Mendix sets <code>listProp.status === \"loading\"</code> with an empty <code>items</code> array; rendering empty-state UI without gating on <code>status === \"available\"</code> causes the \"No trades found\" flash. Second, attribute-level Entity Access can render a specific <code>ListAttributeValue</code> cell <code>\"unavailable\"</code> for restricted roles, so cell accessors must verify <code>cell.status === \"available\"</code> before reading <code>displayValue</code>.</p>"
          },
          {
            targetFirms: "Mendix Frontend Guild / Siemens",
            question: "In Mendix Pluggable Widgets, how do you read an attribute value from an ObjectItem using ListAttributeValue<T> in modern Mendix 9/10 APIs?",
            whatInterviewerExpects: "Calling columnAttr.get(item) which returns an EditableValue/Value wrapper with .status, .value, and .displayValue—NOT accessing item[col] directly as a raw JS property.",
            trapToAvoid: "Indexing ObjectItem like a plain JSON object (item.symbol).",
            modelAnswer: "<p>An <code>ObjectItem</code> is an opaque Mendix row token, not a raw JSON dictionary. In Mendix 9/10 Pluggable Widgets, you bind a <code>ListAttributeValue</code> property in <code>Widget.xml</code> and invoke <code>props.symbolAttr.get(item)</code> inside your render/mapper—then inspect <code>.status</code> and <code>.displayValue</code> on that returned value wrapper.</p>"
          },
          {
            targetFirms: "Accenture / Capgemini",
            question: "Why does Mendix ListValue include hasMoreItems alongside items, and how do you avoid requesting totalCount unnecessarily?",
            whatInterviewerExpects: "hasMoreItems lets you implement infinite scroll / Next Page cleanly without running an expensive SQL COUNT(*) on millions of rows; you only call requestTotalCount(true) when UI actually displays total row counts.",
            trapToAvoid: "Enabling requestTotalCount(true) unconditionally on multi-million-row tables.",
            modelAnswer: "<p>Running <code>SELECT COUNT(*)</code> across millions of XPath-filtered rows in PostgreSQL is expensive. By default, Mendix <code>ListValue</code> fetches <code>limit + 1</code> rows behind the scenes to populate <code>hasMoreItems</code> cheaply without counting the whole table—call <code>requestTotalCount(true)</code> only when the grid genuinely requires an exact total page count.</p>"
          }
        ],
        problemStatement: `<p>Implement <code>resolveWidgetListState(listProp, columnIds)</code> to map Mendix <code>ListValue</code> datasources into a deterministic 4-state React UI model.</p>
<h4>Parameters</h4>
<ul>
  <li><code>listProp</code>: <code>{ status: 'loading'|'available'|'unavailable', items: Array&lt;{ id: string, attrs: Object }&gt;, hasMoreItems?: boolean, totalCount?: number }</code>.</li>
  <li><code>columnIds</code>: Array of column attribute keys to project per row.</li>
</ul>
<h4>Rules</h4>
<ul>
  <li>If <code>listProp.status === 'loading'</code> &rarr; <code>{ uiState: 'LOADING', rows: [], hasMoreItems: false, totalCount: 0 }</code>.</li>
  <li>If <code>listProp.status === 'unavailable'</code> &rarr; <code>{ uiState: 'UNAVAILABLE', rows: [], hasMoreItems: false, totalCount: 0 }</code>.</li>
  <li>If <code>listProp.status === 'available'</code> and <code>items.length === 0</code> &rarr; <code>{ uiState: 'EMPTY', rows: [], hasMoreItems: false, totalCount: listProp.totalCount ?? 0 }</code>.</li>
  <li>Otherwise (<code>uiState: 'READY'</code>): project each item into <code>{ id: item.id, cells }</code> where for each <code>colId</code> in <code>columnIds</code>, <code>cells[colId]</code> is <code>attr.displayValue</code> when <code>attr &amp;&amp; attr.status === 'available'</code>, else <code>''</code>. Return <code>hasMoreItems: Boolean(listProp.hasMoreItems)</code> and <code>totalCount: listProp.totalCount ?? listProp.items.length</code>.</li>
</ul>
<h4>Example</h4>
<pre><code>resolveWidgetListState(
  { status: 'available', items: [{ id: '1', attrs: { desk: { status: 'available', displayValue: 'FX' } } }], hasMoreItems: true, totalCount: 120 },
  ['desk', 'secret']
);
// uiState: 'READY', rows: [{ id: '1', cells: { desk: 'FX', secret: '' } }], hasMoreItems: true, totalCount: 120</code></pre>`,
        functionName: 'resolveWidgetListState',
        starterCode: `/**
 * Converts a Mendix ListValue prop into a deterministic LOADING / UNAVAILABLE / EMPTY / READY UI state.
 * @param {Object} listProp
 * @param {string[]} columnIds
 * @returns {{ uiState: string, rows: Array, hasMoreItems: boolean, totalCount: number }}
 */
function resolveWidgetListState(listProp, columnIds) {
  // Implement ListValue FSM projection
}`,
        referenceSolution: `function resolveWidgetListState(listProp, columnIds) {
  if (!listProp || listProp.status === 'loading') {
    return { uiState: 'LOADING', rows: [], hasMoreItems: false, totalCount: 0 };
  }
  if (listProp.status === 'unavailable') {
    return { uiState: 'UNAVAILABLE', rows: [], hasMoreItems: false, totalCount: 0 };
  }

  const items = Array.isArray(listProp.items) ? listProp.items : [];
  if (items.length === 0) {
    return {
      uiState: 'EMPTY',
      rows: [],
      hasMoreItems: false,
      totalCount: listProp.totalCount !== undefined ? listProp.totalCount : 0
    };
  }

  const rows = items.map(item => {
    const cells = {};
    for (const col of columnIds || []) {
      const attr = item.attrs && item.attrs[col];
      cells[col] = (attr && attr.status === 'available') ? attr.displayValue : '';
    }
    return { id: item.id, cells };
  });

  return {
    uiState: 'READY',
    rows,
    hasMoreItems: Boolean(listProp.hasMoreItems),
    totalCount: listProp.totalCount !== undefined ? listProp.totalCount : items.length
  };
}`,
        hints: [
          'Always evaluate <code>listProp.status</code> (<code>loading</code>, <code>unavailable</code>, <code>available</code>) before inspecting <code>items.length</code>.',
          'Fall back to <code>\'\'</code> whenever an attribute cell is missing or has <code>status !== \'available\'</code>.'
        ],
        tests: [
          {
            description: 'Returns LOADING even if items is empty during initial fetch',
            input: [{ status: 'loading', items: [], hasMoreItems: false }, ['desk']],
            expected: { uiState: 'LOADING', rows: [], hasMoreItems: false, totalCount: 0 }
          },
          {
            description: 'Projects READY rows cleanly and blanks unavailable ACL-restricted cells',
            input: [
              {
                status: 'available',
                items: [
                  {
                    id: 'T1',
                    attrs: {
                      desk: { status: 'available', displayValue: 'FX' },
                      margin: { status: 'unavailable', displayValue: 'HIDDEN' }
                    }
                  }
                ],
                hasMoreItems: true,
                totalCount: 450
              },
              ['desk', 'margin']
            ],
            expected: {
              uiState: 'READY',
              rows: [{ id: 'T1', cells: { desk: 'FX', margin: '' } }],
              hasMoreItems: true,
              totalCount: 450
            }
          },
          {
            description: 'Returns EMPTY when available with zero items and UNAVAILABLE when restricted',
            input: [{ status: 'available', items: [], totalCount: 0 }, ['desk']],
            expected: { uiState: 'EMPTY', rows: [], hasMoreItems: false, totalCount: 0 }
          }
        ]
      },
      {
        id: 'mx-39',
        title: 'Pluggable Widget ActionValue Debounce & In-Flight Lock',
        tier: 'Tier 5: React 18 Pluggable Widgets & Client Bridge',
        difficulty: 'Hard',
        xp: 220,
        conceptExplanation: `<h4>Preventing Double-Execution Races on Mendix <code>ActionValue</code> Microflow Triggers</h4>
<p>In Mendix Pluggable Widgets, <code>ActionValue</code> props (representing attached Nanoflows or Microflows) expose <code>canExecute</code>, <code>isExecuting</code>, and <code>execute()</code>. When an analyst double-clicks a "Submit Compliance Approval" button inside a custom widget:</p>
<ul>
  <li><strong>In-Flight Guard (<code>isExecuting</code>):</strong> Blocks concurrent invocation while Mendix waits for the microflow roundtrip.</li>
  <li><strong>Security Guard (<code>canExecute</code>):</strong> Prevents invocation when the user lacks microflow execution permission or context is incomplete.</li>
  <li><strong>Cooldown Throttle Window:</strong> Protects against rapid sequential clicks immediately after quick microflows settle.</li>
</ul>`,
        mendixRosetta: {
          title: 'Mendix ActionValue.isExecuting vs. TanStack Query useMutation isPending',
          explanation: 'Gating UI dispatch on action.canExecute && !action.isExecuting alongside a sliding cooldown timestamp window matches disabling submit buttons via TanStack useMutation.isPending + client-side click throttling in React SPAs.'
        },
        interviewQuestion: {
          targetFirms: 'JPMorgan / Deloitte / Mendix Enterprise Lead',
          question: 'How does ActionValue expose execution state to a React Pluggable Widget, and why is !action.isExecuting alone sometimes insufficient against rapid double-triggering?',
          whatInterviewerExpects: 'Checking action.canExecute and !action.isExecuting before calling action.execute(), AND recognizing React state/render timing gaps or ultra-fast microflow roundtrips requiring a synchronous ref/cooldown throttle guard.',
          trapToAvoid: 'Calling action.execute() unconditionally inside onClick={() => props.onSubmit?.execute()}.',
          modelAnswer: '<p><code>ActionValue</code> provides <code>canExecute</code> (security/availability gate) and <code>isExecuting</code> (in-flight lock managed by the Mendix Client). However, relying only on <code>!isExecuting</code> can still leak rapid double-clicks between React\'s event handler and the asynchronous prop re-render—or permit immediate re-submission milliseconds after a fast response. Combining <code>canExecute &amp;&amp; !isExecuting</code> with a synchronous cooldown timestamp window makes widget button dispatch strictly idempotent.</p>'
        },
        beginnerGuide: "<h4>Why Double-Clicks Break Mendix <code>ActionValue</code> Triggers</h4>\n      <p>Think of an elevator button: pressing it 5 times rapidly should not dispatch 5 separate elevators! In a Mendix React Pluggable Widget, calling <code>props.onApproveAction.execute()</code> calls a backend microflow asynchronously. If a trader double-clicks or a keyboard key bounces within 200ms—or right after an execution finished—you can fire duplicate trades or approvals!</p>\n      <h4>What Breaks Without Permission + Lock + Cooldown Guards?</h4>\n      <ul>\n        <li><strong>Ignoring <code>canExecute</code>:</strong> Calling <code>execute()</code> when the user lacks microflow execution permission or the action is unbound throws client errors.</li>\n        <li><strong>Race Between <code>isExecuting</code> Flip &amp; Rapid Clicks:</strong> React state updates asynchronously; a second click 30ms later—or a rapid re-click right as a fast microflow completes—still fires twice unless protected by a sliding cooldown window!</li>\n      </ul>\n      <h4>Step-by-Step Mental Model</h4>\n      <ol>\n        <li><strong>Check Permission (<code>canExecute</code>):</strong> Refuse immediately if <code>!actionState.canExecute</code>.</li>\n        <li><strong>Check In-Flight Lock (<code>isExecuting</code>):</strong> Refuse if Mendix reports the microflow is still running.</li>\n        <li><strong>Enforce Sliding Cooldown:</strong> Prune timestamps older than <code>nowMs - cooldownMs</code>; if any recent timestamp remains within the cooldown window, reject as <code>COOLDOWN_ACTIVE</code>; otherwise record <code>nowMs</code> and dispatch!</li>\n      </ol>",
        mendixComparison: {
          inMendix: "Mendix Pluggable Widget <code>ActionValue</code> provides <code>canExecute</code>, <code>isExecuting</code>, and <code>execute()</code>—gating microflow/nanoflow invocation from custom React UI components.",
          inFullStack: "In standalone React SPAs, this matches disabling a submit button via TanStack Query <code>mutation.isPending</code> plus client-side click throttling/debounce refs.",
          mentalBridge: "<code>dispatchWidgetAction()</code> wraps Mendix <code>ActionValue</code> with the exact permission, in-flight mutex, and cooldown guard required for financial submit buttons."
        },
        realtimeExample: {
          title: "NexusTrade \"Execute Trade\" Button Double-Tap Protection",
          scenario: "A trader nervously double-taps \"Execute Settlement\" in the NexusTrade Pluggable Widget. The action dispatcher checks Mendix RBAC (canExecute), in-flight status (isExecuting), and a 1,500ms cooldown window.",
          code: "// Guarding Mendix ActionValue Execution\nconst attempt = dispatchWidgetAction(\n  { canExecute: props.executeTrade.canExecute, isExecuting: props.executeTrade.isExecuting },\n  recentClickTimestamps,\n  Date.now(),\n  1500\n);\nif (attempt.dispatched) {\n  setRecentClickTimestamps(attempt.updatedTimestamps);\n  props.executeTrade.execute();\n}",
          walkthrough: "Notice that <code>dispatchWidgetAction()</code> also prunes stale timestamps outside the <code>cooldownMs</code> window, keeping the history array tiny while rejecting rapid double-clicks with <code>COOLDOWN_ACTIVE</code>."
        },
        interviewQuestions: [
          {
            targetFirms: "JPMorgan / Deloitte / Mendix Enterprise Lead",
            question: "How does ActionValue expose execution state to a React Pluggable Widget, and why is !action.isExecuting alone sometimes insufficient against rapid double-triggering?",
            whatInterviewerExpects: "Checking action.canExecute and !action.isExecuting before calling action.execute(), AND recognizing React state/render timing gaps or ultra-fast microflow roundtrips requiring a synchronous ref/cooldown throttle guard.",
            trapToAvoid: "Calling action.execute() unconditionally inside onClick={() => props.onSubmit?.execute()}.",
            modelAnswer: "<p><code>ActionValue</code> provides <code>canExecute</code> (security/availability gate) and <code>isExecuting</code> (in-flight lock managed by the Mendix Client). However, relying only on <code>!isExecuting</code> can still leak rapid double-clicks between React's event handler and the asynchronous prop re-render—or permit immediate re-submission milliseconds after a fast response. Combining <code>canExecute &amp;&amp; !isExecuting</code> with a synchronous cooldown timestamp window makes widget button dispatch strictly idempotent.</p>"
          },
          {
            targetFirms: "Mendix Specialist / JPMorgan",
            question: "Even with client-side isExecuting + cooldown guards in your React Pluggable Widget, why must the Mendix backend microflow STILL enforce idempotency?",
            whatInterviewerExpects: "Client guards are UX protection only—two browser tabs, network retries, or direct API calls can still hit the server simultaneously, so backend idempotency/locking remains mandatory.",
            trapToAvoid: "Claiming frontend button disabling prevents duplicate backend executions completely.",
            modelAnswer: "<p>Client-side <code>isExecuting</code> and cooldown checks prevent accidental double-clicks from one browser tab, improving UX and cutting wasted requests. However, a user can open two tabs, refresh mid-request, or experience a network retry—so critical Mendix microflows must still enforce server-side idempotency keys or optimistic version locks.</p>"
          },
          {
            targetFirms: "Siemens / Deloitte",
            question: "When can ActionValue.canExecute become false even if the user has role permission to run the microflow?",
            whatInterviewerExpects: "When the action prop is optional and left unconfigured in Studio Pro, or when the widget is bound to an unavailable/empty datasource context object.",
            trapToAvoid: "Assuming canExecute only reflects ModuleRole microflow security.",
            modelAnswer: "<p><code>canExecute</code> evaluates to <code>false</code> whenever the user lacks role access to the configured microflow/nanoflow, when the developer left an optional <code>ActionValue</code> property unbound in Studio Pro, or when the required context object is missing/unavailable. Always guard on <code>canExecute</code> before calling <code>execute()</code>.</p>"
          }
        ],
        problemStatement: `<p>Implement <code>dispatchWidgetAction(actionState, recentTimestamps, nowMs, cooldownMs)</code> to enforce permission, in-flight lock, and sliding cooldown checks on Mendix <code>ActionValue</code> triggers.</p>
<h4>Parameters</h4>
<ul>
  <li><code>actionState</code>: <code>{ canExecute: boolean, isExecuting: boolean }</code>.</li>
  <li><code>recentTimestamps</code>: Sorted array of previous execution timestamps (ms).</li>
  <li><code>nowMs</code>: Current epoch milliseconds.</li>
  <li><code>cooldownMs</code>: Minimum milliseconds required since the most recent execution.</li>
</ul>
<h4>Rules</h4>
<ul>
  <li>If <code>!actionState.canExecute</code> &rarr; <code>{ dispatched: false, reason: 'CANNOT_EXECUTE', updatedTimestamps: [...recentTimestamps] }</code>.</li>
  <li>If <code>actionState.isExecuting</code> &rarr; <code>{ dispatched: false, reason: 'ALREADY_EXECUTING', updatedTimestamps: [...recentTimestamps] }</code>.</li>
  <li>Prune expired timestamps keeping only <code>ts &gt; nowMs - cooldownMs</code> (let's call this <code>active</code>).</li>
  <li>If <code>active.length &gt; 0</code> (meaning the last execution occurred strictly less than <code>cooldownMs</code> ago) &rarr; <code>{ dispatched: false, reason: 'COOLDOWN_ACTIVE', updatedTimestamps: active }</code>.</li>
  <li>Otherwise &rarr; <code>{ dispatched: true, reason: 'EXECUTED', updatedTimestamps: [...active, nowMs] }</code>.</li>
</ul>
<h4>Example</h4>
<pre><code>dispatchWidgetAction({ canExecute: true, isExecuting: false }, [1000], 1200, 500);
// { dispatched: false, reason: 'COOLDOWN_ACTIVE', updatedTimestamps: [1000] }</code></pre>`,
        functionName: 'dispatchWidgetAction',
        starterCode: `/**
 * Guards Mendix ActionValue execution with canExecute, isExecuting, and sliding cooldown window.
 * @param {{ canExecute: boolean, isExecuting: boolean }} actionState
 * @param {number[]} recentTimestamps
 * @param {number} nowMs
 * @param {number} cooldownMs
 * @returns {{ dispatched: boolean, reason: string, updatedTimestamps: number[] }}
 */
function dispatchWidgetAction(actionState, recentTimestamps, nowMs, cooldownMs) {
  // Implement ActionValue execution guard
}`,
        referenceSolution: `function dispatchWidgetAction(actionState, recentTimestamps, nowMs, cooldownMs) {
  const safeHistory = Array.isArray(recentTimestamps) ? recentTimestamps.slice() : [];

  if (!actionState || !actionState.canExecute) {
    return { dispatched: false, reason: 'CANNOT_EXECUTE', updatedTimestamps: safeHistory };
  }

  if (actionState.isExecuting) {
    return { dispatched: false, reason: 'ALREADY_EXECUTING', updatedTimestamps: safeHistory };
  }

  const active = safeHistory.filter(ts => ts > nowMs - cooldownMs);
  if (active.length > 0) {
    return { dispatched: false, reason: 'COOLDOWN_ACTIVE', updatedTimestamps: active };
  }

  return {
    dispatched: true,
    reason: 'EXECUTED',
    updatedTimestamps: [...active, nowMs]
  };
}`,
        hints: [
          'Check <code>canExecute</code> first, then <code>isExecuting</code>, and only then prune timestamps against <code>nowMs - cooldownMs</code>.',
          'Using strict <code>ts &gt; nowMs - cooldownMs</code> ensures that once exactly <code>cooldownMs</code> milliseconds have elapsed, the old timestamp is pruned and execution succeeds.'
        ],
        tests: [
          {
            description: 'Dispatches when allowed, idle, and cooldown window elapsed, pruning stale timestamps',
            input: [{ canExecute: true, isExecuting: false }, [100, 500], 1500, 1000],
            expected: { dispatched: true, reason: 'EXECUTED', updatedTimestamps: [1500] }
          },
          {
            description: 'Blocks rapid double-click during cooldown window',
            input: [{ canExecute: true, isExecuting: false }, [1200], 1500, 500],
            expected: { dispatched: false, reason: 'COOLDOWN_ACTIVE', updatedTimestamps: [1200] }
          },
          {
            description: 'Blocks execution when ALREADY_EXECUTING or CANNOT_EXECUTE',
            input: [{ canExecute: true, isExecuting: true }, [1000], 5000, 500],
            expected: { dispatched: false, reason: 'ALREADY_EXECUTING', updatedTimestamps: [1000] }
          },
          {
            description: 'Rejects with CANNOT_EXECUTE when user lacks action ACL permission',
            input: [{ canExecute: false, isExecuting: false }, [], 5000, 500],
            expected: { dispatched: false, reason: 'CANNOT_EXECUTE', updatedTimestamps: [] }
          }
        ]
      },
      {
        id: 'mx-40',
        title: 'Widget ListExpressionValue & FilterCondition Builder',
        tier: 'Tier 5: React 18 Pluggable Widgets & Client Bridge',
        difficulty: 'Hard',
        xp: 240,
        conceptExplanation: `<h4>Server-Side Pushdown Filtering via <code>mendix/filters/builders</code></h4>
<p>A frequent mistake in custom React DataGrid Pluggable Widgets is setting <code>datasource.setLimit(50000)</code> and running JavaScript <code>Array.filter()</code> inside the browser. Downloading 50,000 Mendix objects kills browser memory and mobile CPUs.</p>
<ul>
  <li><strong>Server Pushdown AST:</strong> Mendix's Pluggable Widgets API lets widgets construct declarative <code>FilterCondition</code> AST nodes (<code>equals</code>, <code>contains</code>, <code>greaterThan</code>, <code>and</code>) and <code>SortInstruction</code> tuples passed to <code>listProp.setFilter(ast)</code> and <code>listProp.setSortOrder([['Attr', 'asc']])</code> so Mendix compiles them straight into SQL <code>WHERE</code> / <code>ORDER BY</code> clauses!</li>
</ul>`,
        mendixRosetta: {
          title: 'Mendix listProp.setFilter() AST vs. React Query Server-Side Filter Params',
          explanation: 'Using mendix/filters/builders to push filter ASTs and sort orders to the Mendix server datasource mirrors passing column filter/sort state as URL parameters into TanStack Table manualFiltering/manualSorting backed by SQL.'
        },
        interviewQuestion: {
          targetFirms: 'Mendix Core Widget Team / ING / Siemens',
          question: 'How does a React Pluggable Widget filter and sort a 100,000-row ListValue datasource efficiently without downloading all rows to the browser?',
          whatInterviewerExpects: 'Enabling filterable/sortable capabilities on ListAttributeValue properties and pushing structured FilterCondition ASTs (via mendix/filters/builders) and SortInstruction arrays to listValue.setFilter() and listValue.setSortOrder() with bounded setLimit()/setOffset().',
          trapToAvoid: 'Suggesting loading all items in useEffect and filtering rows in client React state.',
          modelAnswer: '<p>Never filter massive datasets in browser memory. Instead, enable server pushdown in the widget\'s XML capabilities, construct structured AST nodes via <code>mendix/filters/builders</code> (e.g. <code>and(contains(attr, literal(q)), greaterThan(amtAttr, literal(n)))</code>), validate that every target attribute supports filtering/sorting, and pass the AST + sort tuple to <code>datasource.setFilter()</code> and <code>datasource.setSortOrder()</code> alongside paginated <code>setOffset</code>/<code>setLimit</code>.</p>'
        },
        beginnerGuide: "<h4>Why You Must Push Filters &amp; Sorts to the Mendix Server</h4>\n      <p>Suppose your NexusTrade database holds 100,000 compliance alerts. If your React Pluggable Widget downloads all 100,000 rows to the browser and calls <code>Array.filter()</code> + <code>Array.sort()</code> in JavaScript, the browser tab freezes for 10 seconds! Instead, Mendix Pluggable Widgets build a declarative <strong>Filter AST</strong> (<code>mendix/filters/builders</code>) and call <code>listProp.setFilter()</code> + <code>listProp.setSortOrder()</code> so PostgreSQL does the work via indexes!</p>\n      <h4>What Breaks With Naive Pluggable Widget Filtering?</h4>\n      <ul>\n        <li><strong>Unallowlisted Attribute Crashes:</strong> Passing an arbitrary or non-filterable attribute key to <code>setFilter()</code> breaks runtime XPath compilation.</li>\n        <li><strong>Conflicting Multi-Predicate Joins:</strong> Sending multiple filters without wrapping them in an explicit <code>and(...)</code> AST node drops earlier conditions!</li>\n      </ul>\n      <h4>Step-by-Step Mental Model</h4>\n      <ol>\n        <li><strong>Validate Against Schema:</strong> Only allow attributes listed in <code>schema.filterable</code> (with valid ops) and <code>schema.sortable</code>; track rejected attributes cleanly.</li>\n        <li><strong>Build Filter AST:</strong> Map each valid filter to <code>{ type, attribute, value }</code>; return <code>null</code> for 0 filters, the single node for 1 filter, or <code>{ type: \"and\", children: nodes }</code> for 2+ filters!</li>\n        <li><strong>Emit Sort Tuple:</strong> Compile <code>sortOrder</code> as <code>[[sortSpec.attr, sortSpec.dir]]</code> for <code>listProp.setSortOrder()</code>.</li>\n      </ol>",
        mendixComparison: {
          inMendix: "Mendix <code>ListValue</code> exposes <code>setFilter(FilterCondition)</code> and <code>setSortOrder([[attrId, \"asc\" | \"desc\"]])</code> powered by <code>mendix/filters/builders</code> (<code>equals</code>, <code>contains</code>, <code>greaterThan</code>, <code>and</code>), pushing predicates down to SQL.",
          inFullStack: "In standalone React + TanStack Table, this matches enabling <code>manualFiltering: true</code> and <code>manualSorting: true</code>, compiling column filter state into server API query parameters.",
          mentalBridge: "<code>compileWidgetFilterBuilder()</code> mirrors the exact AST construction behind Mendix's <code>mendix/filters/builders</code> and TanStack Table server-side query builders."
        },
        realtimeExample: {
          title: "NexusTrade 100k-Row Pluggable Grid Server-Pushdown Filter Compiler",
          scenario: "An analyst filters the NexusTrade Pluggable Grid for Symbol containing \"NV\" AND Notional > 50,000 sorted by Notional descending. compileWidgetFilterBuilder() validates schema capability and builds the Mendix filter AST + sort tuple.",
          code: "// Compiling React Filter Bar State into Mendix ListValue Pushdown\nconst compiled = compileWidgetFilterBuilder(\n  [\n    { attr: 'Symbol', op: 'contains', value: 'NV' },\n    { attr: 'Notional', op: 'gt', value: 50000 }\n  ],\n  { attr: 'Notional', dir: 'desc' },\n  { filterable: ['Symbol', 'Notional', 'Status'], sortable: ['Notional', 'CreatedAt'] }\n);\n// compiled.filterAst => { type: 'and', children: [...] }\n// compiled.sortOrder => [['Notional', 'desc']]",
          walkthrough: "Notice how 2 valid filters automatically wrap into an <code>{ type: \"and\", children: [...] }</code> node while any unfilterable/unsortable attribute is cleanly quarantined in <code>rejectedAttributes</code> without crashing Mendix."
        },
        interviewQuestions: [
          {
            targetFirms: "Mendix Core Widget Team / ING / Siemens",
            question: "How does a React Pluggable Widget filter and sort a 100,000-row ListValue datasource efficiently without downloading all rows to the browser?",
            whatInterviewerExpects: "Enabling filterable/sortable capabilities on ListAttributeValue properties and pushing structured FilterCondition ASTs (via mendix/filters/builders) and SortInstruction arrays to listValue.setFilter() and listValue.setSortOrder() with bounded setLimit()/setOffset().",
            trapToAvoid: "Suggesting loading all items in useEffect and filtering rows in client React state.",
            modelAnswer: "<p>Never filter massive datasets in browser memory. Instead, enable server pushdown in the widget's XML capabilities, construct structured AST nodes via <code>mendix/filters/builders</code> (e.g. <code>and(contains(attr, literal(q)), greaterThan(amtAttr, literal(n)))</code>), validate that every target attribute supports filtering/sorting, and pass the AST + sort tuple to <code>datasource.setFilter()</code> and <code>datasource.setSortOrder()</code> alongside paginated <code>setOffset</code>/<code>setLimit</code>.</p>"
          },
          {
            targetFirms: "Mendix Widget Team / Siemens / ABN AMRO",
            question: "In Widget.xml, what attribute property setting must be enabled on a datasource attribute before listProp.setFilter() or setSortOrder() can push it to the Mendix server?",
            whatInterviewerExpects: "The attribute property inside a datasource propertyGroup must be marked filterable=\"true\" / sortable=\"true\" (and attributeTypes compatible), and the underlying Mendix datasource (Database/XPath) must support server filtering—Microflow datasources do NOT push down setFilter() to SQL.",
            trapToAvoid: "Assuming setFilter() pushes down to PostgreSQL even when the Studio Pro developer wired the widget to a Microflow datasource.",
            modelAnswer: "<p>First, in <code>Widget.xml</code> the linked <code>ListAttributeValue</code> must declare <code>filterable</code>/<code>sortable</code> capability; second, the Mendix Studio Pro datasource must be Database or XPath. If the developer wires a <em>Microflow</em> datasource, Mendix cannot push <code>setFilter()</code> down to SQL—meaning either filtering fails or the microflow returns all rows into memory.</p>"
          },
          {
            targetFirms: "Deloitte / Capgemini",
            question: "Why should your React Pluggable Widget debounce text-input filter changes (e.g. 250-350ms) before calling listProp.setFilter()?",
            whatInterviewerExpects: "Calling setFilter() on every keystroke fires rapid sequential database LIKE/contains queries against PostgreSQL, causing query churn and UI jitter.",
            trapToAvoid: "Calling listProp.setFilter() directly inside onChange on every single character typed.",
            modelAnswer: "<p>Every call to <code>listProp.setFilter()</code> triggers an asynchronous server round-trip and SQL query (often an expensive <code>ILIKE '%...%'</code> on <code>contains</code>). Debouncing text inputs by 250–350ms reduces 10 keystroke queries down to 1 clean database query.</p>"
          }
        ],
        problemStatement: `<p>Implement <code>compileWidgetFilterBuilder(filterSpecs, sortSpec, schema)</code> to construct validated server-pushdown Mendix filter ASTs and sort instructions.</p>
<h4>Parameters</h4>
<ul>
  <li><code>filterSpecs</code>: Array of <code>{ attr: string, op: 'equals'|'contains'|'gt'|'lt', value: any }</code>.</li>
  <li><code>sortSpec</code>: <code>{ attr: string, dir: 'asc'|'desc' } | null</code>.</li>
  <li><code>schema</code>: <code>{ filterable: string[], sortable: string[] }</code>.</li>
</ul>
<h4>Rules</h4>
<ul>
  <li>Supported filter ops: <code>'equals'</code>, <code>'contains'</code>, <code>'gt'</code>, <code>'lt'</code>.</li>
  <li>For each filter spec: if <code>schema.filterable.includes(spec.attr)</code> and op is supported, build node <code>{ type: spec.op, attribute: spec.attr, value: spec.value }</code>; else add <code>spec.attr</code> to <code>rejectedAttrs</code>.</li>
  <li><code>filterAst</code>: <code>null</code> if 0 valid nodes; single node directly if 1 valid node; <code>{ type: 'and', conditions: validNodes }</code> if &gt;1 valid nodes.</li>
  <li>For <code>sortSpec</code>: if non-null and <code>schema.sortable.includes(sortSpec.attr)</code>, produce <code>sortOrder: [sortSpec.attr, sortSpec.dir === 'desc' ? 'desc' : 'asc']</code>; if non-null and invalid, add <code>sortSpec.attr</code> to <code>rejectedAttrs</code> and set <code>sortOrder: null</code>.</li>
  <li>Deduplicate <code>rejectedAttrs</code> preserving first-seen order and return <code>{ filterAst, sortOrder, rejectedAttrs }</code>.</li>
</ul>
<h4>Example</h4>
<pre><code>compileWidgetFilterBuilder(
  [{ attr: 'Status', op: 'equals', value: 'OPEN' }, { attr: 'Amount', op: 'gt', value: 1000 }],
  { attr: 'Amount', dir: 'desc' },
  { filterable: ['Status', 'Amount'], sortable: ['Amount'] }
);
// filterAst: { type: 'and', conditions: [...] }, sortOrder: ['Amount', 'desc'], rejectedAttrs: []</code></pre>`,
        functionName: 'compileWidgetFilterBuilder',
        starterCode: `/**
 * Compiles validated Mendix Pluggable Widget FilterCondition ASTs and SortInstruction tuples.
 * @param {Array<{ attr: string, op: string, value: any }>} filterSpecs
 * @param {{ attr: string, dir: string }|null} sortSpec
 * @param {{ filterable: string[], sortable: string[] }} schema
 * @returns {{ filterAst: Object|null, sortOrder: Array|null, rejectedAttrs: string[] }}
 */
function compileWidgetFilterBuilder(filterSpecs, sortSpec, schema) {
  // Implement filter AST & sort pushdown builder
}`,
        referenceSolution: `function compileWidgetFilterBuilder(filterSpecs, sortSpec, schema) {
  const filterableSet = new Set((schema && schema.filterable) || []);
  const sortableSet = new Set((schema && schema.sortable) || []);
  const validOps = new Set(['equals', 'contains', 'gt', 'lt']);

  const nodes = [];
  const rejected = [];
  const rejectedSeen = new Set();

  const addRejected = (attr) => {
    if (!rejectedSeen.has(attr)) {
      rejectedSeen.add(attr);
      rejected.push(attr);
    }
  };

  for (const spec of filterSpecs || []) {
    if (!spec || !filterableSet.has(spec.attr) || !validOps.has(spec.op)) {
      addRejected(spec ? spec.attr : '');
      continue;
    }
    nodes.push({
      type: spec.op,
      attribute: spec.attr,
      value: spec.value
    });
  }

  let filterAst = null;
  if (nodes.length === 1) filterAst = nodes[0];
  else if (nodes.length > 1) filterAst = { type: 'and', conditions: nodes };

  let sortOrder = null;
  if (sortSpec) {
    if (sortableSet.has(sortSpec.attr)) {
      sortOrder = [sortSpec.attr, sortSpec.dir === 'desc' ? 'desc' : 'asc'];
    } else {
      addRejected(sortSpec.attr);
    }
  }

  return {
    filterAst,
    sortOrder,
    rejectedAttrs: rejected
  };
}`,
        hints: [
          'Unwrap single-condition filters directly rather than wrapping a 1-element array inside an <code>and</code> node.',
          'Validate filterability and sortability separately against <code>schema.filterable</code> and <code>schema.sortable</code> (e.g., an attribute like a non-indexed long text field might be filterable via <code>contains</code> but not sortable).'
        ],
        tests: [
          {
            description: 'Builds composite AND AST and DESC sort tuple for valid pushdown columns',
            input: [
              [
                { attr: 'Status', op: 'equals', value: 'OPEN' },
                { attr: 'Counterparty', op: 'contains', value: 'Bank' }
              ],
              { attr: 'Amount', dir: 'desc' },
              { filterable: ['Status', 'Counterparty'], sortable: ['Amount', 'Status'] }
            ],
            expected: {
              filterAst: {
                type: 'and',
                conditions: [
                  { type: 'equals', attribute: 'Status', value: 'OPEN' },
                  { type: 'contains', attribute: 'Counterparty', value: 'Bank' }
                ]
              },
              sortOrder: ['Amount', 'desc'],
              rejectedAttrs: []
            }
          },
          {
            description: 'Returns single filter node directly and rejects non-sortable/non-filterable columns',
            input: [
              [
                { attr: 'Amount', op: 'gt', value: 50000 },
                { attr: 'ComputedNote', op: 'contains', value: 'tax' }
              ],
              { attr: 'ComputedNote', dir: 'asc' },
              { filterable: ['Amount'], sortable: ['Amount'] }
            ],
            expected: {
              filterAst: { type: 'gt', attribute: 'Amount', value: 50000 },
              sortOrder: null,
              rejectedAttrs: ['ComputedNote']
            }
          },
          {
            description: 'Returns null AST and sortOrder when inputs are empty',
            input: [[], null, { filterable: ['Status'], sortable: ['Status'] }],
            expected: { filterAst: null, sortOrder: null, rejectedAttrs: [] }
          }
        ]
      },
      {
        id: 'mx-41',
        title: 'Pluggable Widget XML (package.xml / Widget.xml) Schema Validator',
        tier: 'Tier 5: React 18 Pluggable Widgets & Client Bridge',
        difficulty: 'Hard',
        xp: 240,
        conceptExplanation: `<h4>Preventing Studio Pro <code>.mpk</code> Bundling Failures via <code>Widget.xml</code> Integrity</h4>
<p>Studio Pro bridges low-code page configuration with React TypeScript bundles using a widget's XML manifest (<code>WidgetName.xml</code> inside the <code>.mpk</code> archive). Even if TypeScript compiles cleanly, invalid XML metadata breaks page designer rendering and consistency checks:</p>
<ul>
  <li><strong>Reverse-DNS Widget ID:</strong> Must follow valid reverse-domain notation (e.g., <code>com.nexustrade.widget.tradegrid</code>) with at least 3 dot-separated segments.</li>
  <li><strong><code>pluginWidget="true"</code>:</strong> Mandatory for React Pluggable Widgets (distinct from legacy Dojo widgets).</li>
  <li><strong><code>dataSource</code> Reference Integrity:</strong> Every property declaring <code>dataSource="mySource"</code> (such as a <code>ListAttributeValue</code> or row <code>ActionValue</code>) must reference an existing property of <code>type: "datasource"</code> in the manifest.</li>
</ul>`,
        mendixRosetta: {
          title: 'Mendix Widget.xml Contract vs. JSON Schema / Module Federation Manifest',
          explanation: 'Validating Widget.xml property keys, reverse-DNS widget IDs, and dataSource references in CI mirrors validating Webpack/Vite Module Federation remote manifests or TypeScript prop schemas before publishing shared UI packages.'
        },
        interviewQuestion: {
          targetFirms: 'Mendix Marketplace Partner / Deloitte / Siemens',
          question: 'When building a custom Mendix DataGrid Pluggable Widget with dynamic column attributes and row actions, how does Studio Pro link those properties to the grid\'s ListValue datasource, and what causes consistency errors in Widget.xml?',
          whatInterviewerExpects: 'Explaining dataSource="myGridSource" linkage on attribute/expression/action properties inside Widget.xml, unique property keys, reverse-DNS id format, pluginWidget="true", and why orphaned dataSource references break Studio Pro bundling.',
          trapToAvoid: 'Assuming Studio Pro infers datasource linkages from TypeScript interface names automatically without Widget.xml dataSource attributes.',
          modelAnswer: '<p>Studio Pro reads <code>Widget.xml</code> (not TypeScript types) to generate the designer property panel and runtime prop bindings. Any row-level <code>attribute</code>, <code>expression</code>, or <code>action</code> property inside a list widget must explicitly specify <code>dataSource="sourceKey"</code> matching an existing property of <code>type="datasource"</code>. Duplicate property keys, invalid reverse-DNS widget IDs, missing <code>pluginWidget="true"</code>, or dangling <code>dataSource</code> references cause Studio Pro consistency errors when importing the <code>.mpk</code>.</p>'
        },
        beginnerGuide: "<h4>Why Does <code>Widget.xml</code> Integrity Break Mendix Builds?</h4>\n      <p>Think of <code>Widget.xml</code> as the strict TypeScript interface contract between your custom React code and Mendix Studio Pro. When a Mendix developer drags your React Pluggable Widget onto a page, Studio Pro reads <code>Widget.xml</code> to know which attributes, datasources, expressions, and microflow actions to ask the developer for!</p>\n      <h4>What Breaks When <code>Widget.xml</code> Has Manifest Bugs?</h4>\n      <ul>\n        <li><strong>Unscoped DataSource Links:</strong> An attribute or action inside a repeating grid must reference its parent <code>dataSource</code> key—if it points to a missing datasource key, Studio Pro throws cryptic model consistency errors!</li>\n        <li><strong>Invalid Reverse-DNS IDs &amp; Duplicate Keys:</strong> Malformed widget IDs (like <code>MyWidget</code> instead of <code>com.nexustrade.grid</code>) or duplicate property keys fail <code>.mpk</code> bundling in CI.</li>\n      </ul>\n      <h4>Step-by-Step Mental Model</h4>\n      <ol>\n        <li><strong>Validate Reverse-DNS ID:</strong> Assert lowercase dot-separated ID with at least 3 segments (<code>com.company.widget</code>).</li>\n        <li><strong>Collect Declared DataSources &amp; Keys:</strong> Scan all property groups to detect duplicate keys and index valid <code>datasource</code> keys.</li>\n        <li><strong>Verify Cross-References &amp; Types:</strong> Confirm every property uses an allowed Mendix type and any <code>dataSourceRef</code> points to a declared datasource key!</li>\n      </ol>",
        mendixComparison: {
          inMendix: "Every Pluggable Widget compiles <code>src/WidgetName.xml</code> + <code>package.xml</code> into an <code>.mpk</code> archive loaded by Mendix Studio Pro.",
          inFullStack: "This mirrors validating a shared React component library's <strong>Module Federation manifest</strong> or JSON Schema contract before publishing to npm.",
          mentalBridge: "<code>validateWidgetXmlManifest()</code> acts as a CI linter catching Studio Pro consistency errors before <code>pluggable-widgets-tools</code> builds the <code>.mpk</code>."
        },
        realtimeExample: {
          title: "NexusTrade CI Pre-Build Validator for Pluggable Widget XML",
          scenario: "Before bundling NexusTradeGrid.mpk in GitHub Actions, the pipeline parses Widget.xml into a manifest object and runs validateWidgetXmlManifest() to catch broken dataSourceRef links or invalid property types early.",
          code: "// CI Manifest Sanity Check for NexusTradeGrid.xml\nconst check = validateWidgetXmlManifest({\n  id: 'com.nexustrade.compliancegrid',\n  properties: [\n    { key: 'tradesSource', type: 'datasource', required: true },\n    { key: 'symbolAttr', type: 'attribute', dataSourceRef: 'tradesSource' },\n    { key: 'onApprove', type: 'action', dataSourceRef: 'tradesSource' }\n  ]\n});\n// check.valid === true, check.dataSourceKeys === ['tradesSource']",
          walkthrough: "Notice how <code>symbolAttr</code> and <code>onApprove</code> both reference <code>dataSourceRef: \"tradesSource\"</code>, matching the declared <code>datasource</code> property—guaranteeing Studio Pro binds row-scoped values and actions cleanly."
        },
        interviewQuestions: [
          {
            targetFirms: "Mendix Marketplace Partner / Deloitte / Siemens",
            question: "When building a custom Mendix DataGrid Pluggable Widget with dynamic column attributes and row actions, how does Studio Pro link those properties to the grid's ListValue datasource, and what causes consistency errors in Widget.xml?",
            whatInterviewerExpects: "Explaining dataSource=\"myGridSource\" linkage on attribute/expression/action properties inside Widget.xml, unique property keys, reverse-DNS id format, pluginWidget=\"true\", and why orphaned dataSource references break Studio Pro bundling.",
            trapToAvoid: "Assuming Studio Pro infers datasource linkages from TypeScript interface names automatically without Widget.xml dataSource attributes.",
            modelAnswer: "<p>Studio Pro reads <code>Widget.xml</code> (not TypeScript types) to generate the designer property panel and runtime prop bindings. Any row-level <code>attribute</code>, <code>expression</code>, or <code>action</code> property inside a list widget must explicitly specify <code>dataSource=\"sourceKey\"</code> matching an existing property of <code>type=\"datasource\"</code>. Duplicate property keys, invalid reverse-DNS widget IDs, missing <code>pluginWidget=\"true\"</code>, or dangling <code>dataSource</code> references cause Studio Pro consistency errors when importing the <code>.mpk</code>.</p>"
          },
          {
            targetFirms: "Mendix Pluggable Widgets / Siemens",
            question: "In Widget.xml, what is the practical difference between binding a column via attribute (ListAttributeValue) vs. expression (ListExpressionValue)?",
            whatInterviewerExpects: "ListAttributeValue supports server-side filtering/sorting and two-way EditableValue semantics on a single attribute, whereas ListExpressionValue evaluates read-only Mendix expressions (formatting, combining FirstName + LastName, conditional text) server-side per row without filtering/sorting support.",
            trapToAvoid: "Saying ListExpressionValue supports direct two-way editing and setFilter().",
            modelAnswer: "<p><code>ListAttributeValue</code> binds directly to a single entity attribute—enabling server-side <code>setFilter()</code>, <code>setSortOrder()</code>, and optional editing. <code>ListExpressionValue</code> evaluates a read-only Mendix expression per row (such as formatting currency or combining fields), which is great for display columns but cannot be edited or directly filtered via <code>mendix/filters/builders</code>.</p>"
          },
          {
            targetFirms: "Deloitte / Capgemini",
            question: "Why must you increment the version in package.xml and regenerate widget XML typings cleanly when removing or renaming a property in a live Mendix app?",
            whatInterviewerExpects: "Renaming/removing a Widget.xml property key breaks existing Studio Pro pages using that widget (\"Unknown property\" consistency error); bumping major version / deprecation migration avoids breaking teams upgrading the .mpk.",
            trapToAvoid: "Renaming Widget.xml property keys mid-sprint without migrating Studio Pro page bindings.",
            modelAnswer: "<p>Studio Pro serializes widget property bindings by their exact <code>Widget.xml</code> <code>key</code> inside pages. Renaming or deleting a key causes immediate consistency errors across every page using the widget. Bump the semantic version in <code>package.xml</code> and treat property renames like breaking API schema changes.</p>"
          }
        ],
        problemStatement: `<p>Implement <code>validateWidgetXmlManifest(manifest)</code> to audit Pluggable Widget XML definitions prior to <code>.mpk</code> packaging.</p>
<h4>Parameters</h4>
<ul>
  <li><code>manifest</code>: <code>{ id: string, pluginWidget: boolean, properties: Array&lt;{ key: string, type: string, dataSource?: string }&gt; }</code>.</li>
</ul>
<h4>Rules</h4>
<ul>
  <li>Widget <code>id</code> must match reverse-DNS format <code>/^[a-z][a-z0-9]*(\\.[a-z][a-z0-9-]*){2,}$/</code>; else add error <code>'INVALID_WIDGET_ID'</code>.</li>
  <li><code>manifest.pluginWidget</code> must be strictly <code>true</code>; else add error <code>'MUST_BE_PLUGIN_WIDGET'</code>.</li>
  <li>Allowed property types: <code>'string'</code>, <code>'integer'</code>, <code>'boolean'</code>, <code>'decimal'</code>, <code>'attribute'</code>, <code>'expression'</code>, <code>'action'</code>, <code>'datasource'</code>, <code>'association'</code>, <code>'object'</code>.</li>
  <li>Scan <code>manifest.properties</code> in order:
    <ul>
      <li>Track seen keys: if duplicate key encountered, add <code>'DUPLICATE_PROPERTY_KEY:' + p.key</code>.</li>
      <li>If <code>p.type</code> is not in allowed types, add <code>'INVALID_PROPERTY_TYPE:' + p.key</code>.</li>
    </ul>
  </li>
  <li>Collect all keys of properties whose <code>type === 'datasource'</code>. Then scan properties again: if a property has a non-empty <code>dataSource</code> field whose value is NOT in the datasource key set, add <code>'MISSING_DATASOURCE_REF:' + p.key</code>.</li>
  <li>Return <code>{ valid: errors.length === 0, errors }</code>.</li>
</ul>
<h4>Example</h4>
<pre><code>validateWidgetXmlManifest({
  id: 'com.nexustrade.widget.trade-grid',
  pluginWidget: true,
  properties: [
    { key: 'rows', type: 'datasource' },
    { key: 'amountAttr', type: 'attribute', dataSource: 'rows' }
  ]
});
// { valid: true, errors: [] }</code></pre>`,
        functionName: 'validateWidgetXmlManifest',
        starterCode: `/**
 * Validates Mendix Pluggable Widget XML metadata prior to .mpk bundling.
 * @param {{ id: string, pluginWidget: boolean, properties: Array<{ key: string, type: string, dataSource?: string }> }} manifest
 * @returns {{ valid: boolean, errors: string[] }}
 */
function validateWidgetXmlManifest(manifest) {
  // Implement Widget.xml contract checks
}`,
        referenceSolution: `function validateWidgetXmlManifest(manifest) {
  const errors = [];
  const idRegex = /^[a-z][a-z0-9]*(\\.[a-z][a-z0-9-]*){2,}$/;
  const validTypes = new Set([
    'string', 'integer', 'boolean', 'decimal',
    'attribute', 'expression', 'action', 'datasource', 'association', 'object'
  ]);

  if (!manifest || typeof manifest.id !== 'string' || !idRegex.test(manifest.id)) {
    errors.push('INVALID_WIDGET_ID');
  }

  if (!manifest || manifest.pluginWidget !== true) {
    errors.push('MUST_BE_PLUGIN_WIDGET');
  }

  const props = (manifest && Array.isArray(manifest.properties)) ? manifest.properties : [];
  const seenKeys = new Set();
  const datasourceKeys = new Set();

  for (const p of props) {
    if (seenKeys.has(p.key)) {
      errors.push('DUPLICATE_PROPERTY_KEY:' + p.key);
    } else {
      seenKeys.add(p.key);
    }

    if (!validTypes.has(p.type)) {
      errors.push('INVALID_PROPERTY_TYPE:' + p.key);
    } else if (p.type === 'datasource') {
      datasourceKeys.add(p.key);
    }
  }

  for (const p of props) {
    if (p.dataSource && !datasourceKeys.has(p.dataSource)) {
      errors.push('MISSING_DATASOURCE_REF:' + p.key);
    }
  }

  return {
    valid: errors.length === 0,
    errors
  };
}`,
        hints: [
          'Do two passes over <code>properties</code> (or collect <code>datasourceKeys</code> in pass 1 and validate <code>p.dataSource</code> in pass 2) so a datasource property declared below an attribute property still resolves cleanly.',
          'Enforce lowercase reverse-DNS IDs with at least three segments (for example, <code>com.nexustrade.widget.grid</code>).'
        ],
        tests: [
          {
            description: 'Validates compliant Widget.xml manifest including forward datasource references',
            input: [{
              id: 'com.nexustrade.widget.compliance-grid',
              pluginWidget: true,
              properties: [
                { key: 'onApprove', type: 'action', dataSource: 'tradesSource' },
                { key: 'tradesSource', type: 'datasource' },
                { key: 'notional', type: 'attribute', dataSource: 'tradesSource' }
              ]
            }],
            expected: { valid: true, errors: [] }
          },
          {
            description: 'Flags invalid ID, missing pluginWidget, duplicate key, bad type, and dangling dataSource',
            input: [{
              id: 'BadWidget',
              pluginWidget: false,
              properties: [
                { key: 'col', type: 'attribute', dataSource: 'ghostSource' },
                { key: 'col', type: 'magicType' }
              ]
            }],
            expected: {
              valid: false,
              errors: [
                'INVALID_WIDGET_ID',
                'MUST_BE_PLUGIN_WIDGET',
                'DUPLICATE_PROPERTY_KEY:col',
                'INVALID_PROPERTY_TYPE:col',
                'MISSING_DATASOURCE_REF:col'
              ]
            }
          }
        ]
      },
      {
        id: 'mx-42',
        title: 'Mendix DataGrid2 Virtualized Window & Dynamic Row Height Calculator',
        tier: 'Tier 5: React 18 Pluggable Widgets & Client Bridge',
        difficulty: 'Hard',
        xp: 240,
        conceptExplanation: `<h4>O(log N) Dynamic-Height Virtualization for 100k-Row Pluggable Widgets</h4>
<p>Enterprise compliance grids display variable-height rows (expanded multi-line rule alerts vs compact single-line trades). Rendering 100,000 DOM nodes freezes React layout recalculation; conversely, naive fixed-height division (<code>Math.floor(scrollTop / 40)</code>) breaks scrollbars as soon as rows vary in height.</p>
<ul>
  <li><strong>Prefix-Sum + Binary Search Windowing:</strong> Precompute cumulative offset heights <code>offsets[i]</code> once when rows change, then on every scroll event run two <code>O(log N)</code> binary searches to find exact <code>startIndex</code> and <code>endIndex</code> intersecting <code>[scrollTop, scrollTop + viewportHeight]</code>, pad by <code>overscan</code>, and translate the visible slice via <code>transform: translateY(offsetY)</code>.</li>
</ul>`,
        mendixRosetta: {
          title: 'Mendix Virtualized DataGrid Widget vs. @tanstack/react-virtual',
          explanation: 'Using prefix-sum offset arrays and binary search inside a React Pluggable Widget reproduces the core variable-height measurement engine powering @tanstack/react-virtual—keeping scroll FPS locked at 60Hz even over 100k Mendix records.'
        },
        interviewQuestion: {
          targetFirms: 'Bloomberg / UBS / Atlassian Frontend Systems',
          question: 'How do you virtualize a 100,000-row React Pluggable Widget table when rows have dynamic variable heights (40px to 180px) without dropping below 60 FPS on scroll?',
          whatInterviewerExpects: 'Explaining prefix-sum cumulative offset array construction, O(log N) binary search for startIndex/endIndex on scrollTop, GPU-composited translateY(offsetY) positioning, and overscan buffering to eliminate blank flicker.',
          trapToAvoid: 'Saying "divide scrollTop by average row height" (which drifts progressively down a 100k list!) or scanning all 100k heights linearly on every scroll frame.',
          modelAnswer: '<p>Maintain a cumulative prefix-sum array <code>offsets</code> of length <code>N + 1</code> where <code>offsets[i]</code> is row <code>i</code>\'s top Y position and <code>offsets[N]</code> is <code>totalHeight</code>. On each scroll event, binary search <code>offsets</code> in <code>O(log N)</code> (~17 comparisons for 100,000 rows!) to locate the first row whose bottom exceeds <code>scrollTop</code> and the last row whose top precedes <code>scrollTop + viewportHeight</code>, expand by an <code>overscan</code> buffer, and render only those visible slices positioned at <code>offsets[startIndex]</code> inside a <code>totalHeight</code> spacer container.</p>'
        },
        beginnerGuide: "<h4>Why Rendering 100,000 Rows Crashes the Browser DOM</h4>\n      <p>Creating 100,000 <code>&lt;tr&gt;</code> DOM elements in React consumes hundreds of megabytes of browser RAM and makes every scroll frame recalculate layout across 100,000 nodes—dropping frame rate below 5 FPS! <strong>Virtualization</strong> renders ONLY the ~15 rows currently visible inside the scroll viewport (plus a few <code>overscan</code> buffer rows), while faking the full scroll height with an outer spacer container.</p>\n      <h4>What Breaks When Rows Have Variable Heights (40px to 180px)?</h4>\n      <ul>\n        <li><strong>Fixed-Height Math Drifts:</strong> Dividing <code>scrollTop / 50px</code> fails immediately when compliance notes expand rows to 180px!</li>\n        <li><strong>O(N) Scroll Lag:</strong> Looping through 100,000 row heights on every 60Hz scroll event burns main-thread time.</li>\n      </ul>\n      <h4>Step-by-Step Mental Model (Prefix Sums + Binary Search)</h4>\n      <ol>\n        <li><strong>Precompute Prefix-Sum Offsets:</strong> Build an array <code>offsets[i]</code> storing the exact Y pixel top of row <code>i</code> (and <code>offsets[n] = totalHeight</code>).</li>\n        <li><strong>Binary Search Viewport Bounds in O(log N):</strong> Find the first row whose bottom exceeds <code>scrollTop</code> and last row starting before <code>scrollTop + viewportHeight</code>!</li>\n        <li><strong>Apply Overscan &amp; Transform Offset:</strong> Expand by <code>overscan</code> rows above/below and position the inner list at <code>offsetY = offsets[startIndex]</code>!</li>\n      </ol>",
        mendixComparison: {
          inMendix: "Mendix DataGrid2 supports pagination and virtual scrolling, and custom React Pluggable Widgets implement variable-height virtualization directly via prefix-sum binary search or <code>@tanstack/react-virtual</code>.",
          inFullStack: "Standalone React trading terminals use the exact same prefix-sum offset table + binary search algorithm inside <code>@tanstack/react-virtual</code> or <code>react-window</code> VariableSizeList.",
          mentalBridge: "<code>computeVirtualGridWindow()</code> IS the core math engine inside <code>@tanstack/react-virtual</code>—mapping 100k variable-height rows to ~20 DOM nodes in O(log N) per scroll tick."
        },
        realtimeExample: {
          title: "NexusTrade 100k-Row Compliance Alert Grid (60 FPS Virtualizer)",
          scenario: "Analysts scroll smoothly through 100,000 variable-height trade compliance rows (compact 44px rows mixed with 160px multi-rule violation breakdowns) inside a NexusTrade Pluggable Widget.",
          code: "// Scroll Handler Computing Visible Window in O(log N)\nconst windowSpec = computeVirtualGridWindow(measuredRowHeights, containerScrollTop, 640, 3);\n// Renders ONLY rows[windowSpec.startIndex .. windowSpec.endIndex]\n// Positioned cleanly via: style={{ transform: `translateY(${windowSpec.offsetY}px)` }}",
          walkthrough: "Even with 100,000 rows, binary searching the prefix-sum <code>offsets</code> array takes at most ~17 comparisons per scroll frame, keeping React DOM size under ~25 rows and scroll frame times well under 2ms."
        },
        interviewQuestions: [
          {
            targetFirms: "Bloomberg / UBS / Atlassian Frontend Systems",
            question: "How do you virtualize a 100,000-row React Pluggable Widget table when rows have dynamic variable heights (40px to 180px) without dropping below 60 FPS on scroll?",
            whatInterviewerExpects: "Explaining prefix-sum cumulative offset array construction, O(log N) binary search for startIndex/endIndex on scrollTop, GPU-composited translateY(offsetY) positioning, and overscan buffering to eliminate blank flicker.",
            trapToAvoid: "Saying \"divide scrollTop by average row height\" (which drifts progressively down a 100k list!) or scanning all 100k heights linearly on every scroll frame.",
            modelAnswer: "<p>Maintain a cumulative prefix-sum array <code>offsets</code> of length <code>N + 1</code> where <code>offsets[i]</code> is row <code>i</code>'s top Y position and <code>offsets[N]</code> is <code>totalHeight</code>. On each scroll event, binary search <code>offsets</code> in <code>O(log N)</code> (~17 comparisons for 100,000 rows!) to locate the first row whose bottom exceeds <code>scrollTop</code> and the last row whose top precedes <code>scrollTop + viewportHeight</code>, expand by an <code>overscan</code> buffer, and render only those visible slices positioned at <code>offsets[startIndex]</code> inside a <code>totalHeight</code> spacer container.</p>"
          },
          {
            targetFirms: "Bloomberg / Citadel / TanStack",
            question: "In a real browser where you do not know a row's exact wrapped text height before it renders once, how does variable-height virtualization avoid layout thrashing?",
            whatInterviewerExpects: "Estimate initial height (e.g., 48px), measure rendered DOM rows via ResizeObserver on mount, update a Fenwick tree / prefix-sum cache only for rows whose height changed, and adjust scrollTop delta if rows above viewport changed height.",
            trapToAvoid: "Reading element.offsetHeight inside a tight synchronous loop for all rows on every scroll event.",
            modelAnswer: "<p>Start with an estimated default row height (e.g., 48px) in your offset array, then attach a <code>ResizeObserver</code> to actually mounted row elements. When a row measures differently (say 132px), update its entry and recompute prefix offsets lazily (or via a Fenwick tree for O(log N) updates)—never calling <code>getBoundingClientRect()</code> synchronously inside the scroll loop.</p>"
          },
          {
            targetFirms: "Mendix Widget Team / Siemens",
            question: "How do you combine client-side virtualization with Mendix ListValue server-side paging (setLimit / setOffset) for 100,000 database rows?",
            whatInterviewerExpects: "Use infinite-scroll windowing: Mendix ListValue loads chunks of e.g. 200 items as the user scrolls near the bottom (hasMoreItems), while the React virtualizer renders only the ~20 visible DOM rows from the loaded window.",
            trapToAvoid: "Trying to pass 100,000 ObjectItems into ListValue at initial page load.",
            modelAnswer: "<p>Client-side virtualization protects the browser DOM, while Mendix <code>ListValue</code> pagination protects the server and network. Set an initial <code>setLimit(200)</code> on <code>ListValue</code>, increase the limit (or shift offset) when the virtualizer's <code>endIndex</code> nears the loaded boundary while <code>hasMoreItems</code> is true, and let the virtualizer keep DOM nodes under 30 at all times.</p>"
          }
        ],
        problemStatement: `<p>Implement <code>computeVirtualGridWindow(rowHeights, scrollTop, viewportHeight, overscan = 2)</code> using prefix sums and binary search to compute the visible render window.</p>
<h4>Parameters</h4>
<ul>
  <li><code>rowHeights</code>: Array of positive row heights in pixels.</li>
  <li><code>scrollTop</code>: Current scroll offset in pixels (&ge; 0).</li>
  <li><code>viewportHeight</code>: Visible container height in pixels (&gt; 0).</li>
  <li><code>overscan</code>: Extra rows rendered above and below viewport (default <code>2</code>).</li>
</ul>
<h4>Rules</h4>
<ul>
  <li>If <code>rowHeights.length === 0</code>, return <code>{ startIndex: 0, endIndex: -1, offsetY: 0, totalHeight: 0, visibleCount: 0 }</code>.</li>
  <li>Build prefix sums <code>offsets</code> where <code>offsets[0] = 0</code> and <code>offsets[i + 1] = offsets[i] + rowHeights[i]</code>; <code>totalHeight = offsets[n]</code>.</li>
  <li>Find <code>rawStart</code>: smallest index <code>i</code> where <code>offsets[i + 1] &gt; scrollTop</code> (clamp to <code>n - 1</code> if <code>scrollTop &gt;= totalHeight</code>).</li>
  <li>Find <code>rawEnd</code>: largest index <code>i &gt;= rawStart</code> where <code>offsets[i] &lt; scrollTop + viewportHeight</code> (at least <code>rawStart</code>).</li>
  <li>Apply overscan: <code>startIndex = Math.max(0, rawStart - overscan)</code>, <code>endIndex = Math.min(n - 1, rawEnd + overscan)</code>.</li>
  <li><code>offsetY = offsets[startIndex]</code>, <code>visibleCount = endIndex - startIndex + 1</code>.</li>
</ul>
<h4>Example</h4>
<pre><code>computeVirtualGridWindow([40, 60, 100, 40, 40, 40], 50, 120, 1);
// rawStart=1 (40..100 overlaps 50), rawEnd=2 (top 100 < 170) -> with overscan 1: startIndex=0, endIndex=3</code></pre>`,
        functionName: 'computeVirtualGridWindow',
        starterCode: `/**
 * Computes O(log N) visible slice window for variable-height virtualized Pluggable Widget grids.
 * @param {number[]} rowHeights
 * @param {number} scrollTop
 * @param {number} viewportHeight
 * @param {number} [overscan=2]
 * @returns {{ startIndex: number, endIndex: number, offsetY: number, totalHeight: number, visibleCount: number }}
 */
function computeVirtualGridWindow(rowHeights, scrollTop, viewportHeight, overscan = 2) {
  // Implement prefix sums + binary search windowing
}`,
        referenceSolution: `function computeVirtualGridWindow(rowHeights, scrollTop, viewportHeight, overscan = 2) {
  const n = (rowHeights || []).length;
  if (n === 0) {
    return { startIndex: 0, endIndex: -1, offsetY: 0, totalHeight: 0, visibleCount: 0 };
  }

  const offsets = new Array(n + 1);
  offsets[0] = 0;
  for (let i = 0; i < n; i++) {
    offsets[i + 1] = offsets[i] + rowHeights[i];
  }
  const totalHeight = offsets[n];

  let rawStart = n - 1;
  if (scrollTop < totalHeight) {
    let lo = 0;
    let hi = n - 1;
    while (lo <= hi) {
      const mid = (lo + hi) >> 1;
      if (offsets[mid + 1] > scrollTop) {
        rawStart = mid;
        hi = mid - 1;
      } else {
        lo = mid + 1;
      }
    }
  }

  const viewportBottom = scrollTop + viewportHeight;
  let rawEnd = rawStart;
  let lo = rawStart;
  let hi = n - 1;
  while (lo <= hi) {
    const mid = (lo + hi) >> 1;
    if (offsets[mid] < viewportBottom) {
      rawEnd = mid;
      lo = mid + 1;
    } else {
      hi = mid - 1;
    }
  }

  const startIndex = Math.max(0, rawStart - overscan);
  const endIndex = Math.min(n - 1, rawEnd + overscan);
  const offsetY = offsets[startIndex];
  const visibleCount = endIndex - startIndex + 1;

  return {
    startIndex,
    endIndex,
    offsetY,
    totalHeight,
    visibleCount
  };
}`,
        hints: [
          'Use binary search twice over the monotonic <code>offsets</code> array: once to find the leftmost row whose bottom <code>offsets[mid + 1] &gt; scrollTop</code>, and once to find the rightmost row whose top <code>offsets[mid] &lt; scrollTop + viewportHeight</code>.',
          'Apply <code>overscan</code> only after clamping <code>rawStart</code> and <code>rawEnd</code>, and derive <code>offsetY = offsets[startIndex]</code>.'
        ],
        tests: [
          {
            description: 'Computes exact dynamic-height window and overscan offsetY',
            input: [[40, 60, 100, 40, 40, 40], 50, 120, 1],
            expected: {
              startIndex: 0,
              endIndex: 3,
              offsetY: 0,
              totalHeight: 320,
              visibleCount: 4
            }
          },
          {
            description: 'Translates offsetY cleanly when scrolled deep into variable-height list',
            input: [[50, 50, 100, 80, 60, 40, 40], 210, 90, 0],
            expected: {
              startIndex: 3,
              endIndex: 4,
              offsetY: 200,
              totalHeight: 420,
              visibleCount: 2
            }
          },
          {
            description: 'Handles empty rowHeights gracefully',
            input: [[], 0, 400, 2],
            expected: { startIndex: 0, endIndex: -1, offsetY: 0, totalHeight: 0, visibleCount: 0 }
          }
        ]
      },
      {
        id: 'mx-43',
        title: 'Pluggable Widget ObjectItem Subscription & Stale Closure Guard',
        tier: 'Tier 5: React 18 Pluggable Widgets & Client Bridge',
        difficulty: 'Expert',
        xp: 280,
        conceptExplanation: `<h4>Reconciling Mendix Client Subscriptions Without Churn or Memory Leaks</h4>
<p>Hybrid widgets bridging live Mendix <code>ObjectItem</code> streams or <code>mx.data.subscribe</code> GUID listeners inside React 18 <code>useEffect</code> hooks often make one of two costly errors:</p>
<ul>
  <li><strong>Unsubscribe-All-Resubscribe-All Churn:</strong> Destroying and recreating every row subscription whenever one new item joins a 500-row list triggers 500 listener teardowns and re-registrations on every keystroke or page change.</li>
  <li><strong>Forgotten Cleanup Leaks:</strong> Subscribing to new IDs without unsubscribing removed IDs leaks listener callbacks against unmounted rows.</li>
</ul>
<p><strong>Minimal Set Diff Reconciliation:</strong> Compute exact <code>toUnsubscribe</code> (old \\ new), <code>retainedIds</code> (old &cap; new), and <code>toSubscribe</code> (new \\ old) sets—keeping surviving handles intact without churn.</p>`,
        mendixRosetta: {
          title: 'Mendix ObjectItem Subscription Diffing vs. React Fiber Keyed Effect Cleanup',
          explanation: 'Reconciling Mendix GUID subscriptions via set difference (keep retained, unsubscribe removed, subscribe added) mimics React Fiber keyed reconciliation and WebSocket channel subscription diffing in real-time trading terminals.'
        },
        interviewQuestion: {
          targetFirms: 'Bloomberg / JPMorgan Trading UI / Mendix Client Architect',
          question: 'A real-time Mendix Pluggable Widget tracks live price ticks across 200 ObjectItem rows. When 1 row is added to the list, React useEffect tears down and re-subscribes all 201 rows, causing missed ticks and memory churn. How do you fix this?',
          whatInterviewerExpects: 'Tracking active subscription handles in a useRef Map keyed by ObjectItem GUID, computing set diffs (removed = active \\ next, added = next \\ active, retained untouched), and unsubscribing all remaining handles strictly on unmount.',
          trapToAvoid: 'Putting [items] directly in useEffect and returning () => items.forEach(unsubAll) without diffing.',
          modelAnswer: '<p>Store active <code>itemId -&gt; handle</code> mappings in a persistent <code>useRef(new Map())</code> rather than tearing everything down on every <code>items</code> reference change. On update, compute the set difference: unsubscribe only handles whose <code>itemId</code> disappeared from the next list, leave surviving <code>retainedIds</code> subscriptions undisturbed, and subscribe only newly introduced IDs. Finally, register an unmount-only cleanup effect that drains every handle in the ref map.</p>'
        },
        beginnerGuide: "<h4>The Re-Subscription Churn Bug in Real-Time Widgets</h4>\n      <p>Imagine monitoring 200 live stock tickers in a Mendix grid. One new ticker row arrives, bringing the list to 201 rows. If your React <code>useEffect</code> depends on <code>[items]</code> and runs <code>unsubscribeAll(); subscribeAll()</code> on every change, it tears down and re-subscribes all 200 existing tickers—dropping live price updates in the gap and leaking old listeners if cleanup misses stale closures!</p>\n      <h4>What Breaks in Real-Time Mendix Pluggable Widgets?</h4>\n      <ul>\n        <li><strong>Dropped Live Ticks:</strong> Re-subscribing retained rows creates blind windows every time a grid filters or appends one row.</li>\n        <li><strong>Zombie Listener Memory Leaks:</strong> If an unmounted row's subscription callback still captures stale state or never calls its unsubscribe token, memory leaks monotonically across tab switches!</li>\n      </ul>\n      <h4>Step-by-Step Mental Model (Keyed Set-Difference Reconciliation)</h4>\n      <ol>\n        <li><strong>Compare Active vs Next IDs:</strong> Keys present in <code>activeSubscriptions</code> but absent in <code>nextItemIds</code> go into <code>toUnsubscribe</code> (and call their cleanup!).</li>\n        <li><strong>Keep Retained IDs Untouched:</strong> Keys present in both stay in <code>retainedIds</code> with zero disruption!</li>\n        <li><strong>Subscribe Only New Arrivals:</strong> Keys in <code>nextItemIds</code> not yet in <code>activeSubscriptions</code> go into <code>toSubscribe</code>!</li>\n      </ol>",
        mendixComparison: {
          inMendix: "Mendix Client APIs (<code>mx.data.subscribe</code> / <code>ObjectItem</code> live updates) and WebSocket feeds inside Pluggable Widgets require careful keyed diffing and unmount cleanup inside <code>useEffect</code>.",
          inFullStack: "This matches React Fiber keyed reconciliation and WebSocket channel subscription diffing in real-time React trading terminals.",
          mentalBridge: "<code>reconcileWidgetSubscriptions()</code> turns brute-force \"tear down everything\" effects into O(N) minimal subscription diffs."
        },
        realtimeExample: {
          title: "NexusTrade Live Market-Tick Pluggable Widget Diff Reconciler",
          scenario: "A trader watches 200 symbols in NexusTrade; row #201 (\"TSLA\") streams in while row #4 (\"IBM\") filters out. Only IBM unsubscribes and only TSLA subscribes—the remaining 199 live feeds never flicker or miss a tick.",
          code: "// Inside React useEffect for Live ObjectItem Subscriptions\nconst diff = reconcileWidgetSubscriptions(activeSubsRef.current, visibleItems.map(i => i.id));\ndiff.toUnsubscribe.forEach(id => { activeSubsRef.current[id](); delete activeSubsRef.current[id]; });\ndiff.toSubscribe.forEach(id => { activeSubsRef.current[id] = subscribePriceFeed(id, onTick); });",
          walkthrough: "Notice that retained IDs remain untouched inside <code>activeSubsRef.current</code>. On final widget unmount, iterating remaining keys in <code>activeSubsRef.current</code> guarantees 100% zero-leak cleanup."
        },
        interviewQuestions: [
          {
            targetFirms: "Bloomberg / JPMorgan Trading UI / Mendix Client Architect",
            question: "A real-time Mendix Pluggable Widget tracks live price ticks across 200 ObjectItem rows. When 1 row is added to the list, React useEffect tears down and re-subscribes all 201 rows, causing missed ticks and memory churn. How do you fix this?",
            whatInterviewerExpects: "Tracking active subscription handles in a useRef Map keyed by ObjectItem GUID, computing set diffs (removed = active \\ next, added = next \\ active, retained untouched), and unsubscribing all remaining handles strictly on unmount.",
            trapToAvoid: "Putting [items] directly in useEffect and returning () => items.forEach(unsubAll) without diffing.",
            modelAnswer: "<p>Store active <code>itemId -&gt; handle</code> mappings in a persistent <code>useRef(new Map())</code> rather than tearing everything down on every <code>items</code> reference change. On update, compute the set difference: unsubscribe only handles whose <code>itemId</code> disappeared from the next list, leave surviving <code>retainedIds</code> subscriptions undisturbed, and subscribe only newly introduced IDs. Finally, register an unmount-only cleanup effect that drains every handle in the ref map.</p>"
          },
          {
            targetFirms: "Bloomberg / Jane Street / Meta React",
            question: "How does storing a mutable callback ref (useRef) alongside keyed subscriptions solve the React \"stale closure\" bug without forcing re-subscriptions?",
            whatInterviewerExpects: "Keeping the subscription handler reading from latestHandlerRef.current (updated on render) lets long-lived subscriptions see fresh React state/props without needing to tear down and re-subscribe whenever a handler reference changes.",
            trapToAvoid: "Putting unstable inline callbacks directly in useEffect dependencies so subscriptions reset on every render.",
            modelAnswer: "<p>If your subscription callback closes over React state or props directly and you omit them from <code>useEffect</code> deps, the callback reads stale state forever; if you include them, every render tears down and re-subscribes! Storing the latest callback in a <code>useRef</code> (<code>onTickRef.current = onTick</code>) lets long-lived subscriptions invoke fresh state safely with zero re-subscription churn.</p>"
          },
          {
            targetFirms: "Siemens / Capgemini",
            question: "What happens in React 18 StrictMode during development if your Pluggable Widget forgets to return a cleanup function for ObjectItem/WebSocket subscriptions?",
            whatInterviewerExpects: "React 18 StrictMode intentionally mounts, unmounts, and remounts effects once in dev—immediately exposing missing cleanup by creating duplicate active subscriptions and doubled tick updates.",
            trapToAvoid: "Disabling React StrictMode to \"fix\" duplicate event fires.",
            modelAnswer: "<p>React 18 StrictMode runs mount &rarr; cleanup &rarr; remount in development specifically to catch missing subscription teardown. Without an accurate unmount cleanup iterating <code>activeSubsRef.current</code>, every mount leaks an extra live listener, causing duplicate UI ticks and unbounded memory growth.</p>"
          }
        ],
        problemStatement: `<p>Implement <code>reconcileWidgetSubscriptions(activeSubscriptions, nextItemIds)</code> to compute minimal add/remove subscription diffs while preserving retained handles.</p>
<h4>Parameters</h4>
<ul>
  <li><code>activeSubscriptions</code>: Object mapping currently subscribed <code>itemId -&gt; handle</code>.</li>
  <li><code>nextItemIds</code>: Array of desired <code>itemId</code> strings (may contain duplicates).</li>
</ul>
<h4>Rules</h4>
<ul>
  <li>Deduplicate <code>nextItemIds</code> into a target set.</li>
  <li><code>toUnsubscribe</code>: Sorted (by <code>itemId</code>) array of <code>{ itemId, handle }</code> for IDs present in <code>activeSubscriptions</code> but absent from <code>nextItemIds</code>.</li>
  <li><code>retainedIds</code>: Sorted array of IDs present in both.</li>
  <li><code>toSubscribe</code>: Sorted array of new IDs present in <code>nextItemIds</code> but absent from <code>activeSubscriptions</code>.</li>
  <li><code>nextSubscriptions</code>: Plain object (keys sorted alphabetically) mapping retained IDs to their existing handles and new IDs to deterministic handle <code>'sub_' + itemId</code>.</li>
</ul>
<h4>Example</h4>
<pre><code>reconcileWidgetSubscriptions(
  { 'A': 'h_old_A', 'B': 'h_old_B' },
  ['B', 'C', 'B']
);
// toUnsubscribe: [{ itemId: 'A', handle: 'h_old_A' }], retainedIds: ['B'], toSubscribe: ['C']</code></pre>`,
        functionName: 'reconcileWidgetSubscriptions',
        starterCode: `/**
 * Reconciles active Mendix ObjectItem subscriptions via minimal set diffing without listener churn.
 * @param {Object.<string, string>} activeSubscriptions
 * @param {string[]} nextItemIds
 * @returns {{ toSubscribe: string[], toUnsubscribe: Array<{ itemId: string, handle: string }>, retainedIds: string[], nextSubscriptions: Object }}
 */
function reconcileWidgetSubscriptions(activeSubscriptions, nextItemIds) {
  // Implement minimal subscription diff reconciliation
}`,
        referenceSolution: `function reconcileWidgetSubscriptions(activeSubscriptions, nextItemIds) {
  const active = activeSubscriptions || {};
  const nextSet = new Set(nextItemIds || []);

  const toUnsubscribe = [];
  const retainedIds = [];
  const toSubscribe = [];

  for (const id of Object.keys(active).sort()) {
    if (nextSet.has(id)) {
      retainedIds.push(id);
    } else {
      toUnsubscribe.push({ itemId: id, handle: active[id] });
    }
  }

  for (const id of Array.from(nextSet).sort()) {
    if (!Object.prototype.hasOwnProperty.call(active, id)) {
      toSubscribe.push(id);
    }
  }

  const nextSubscriptions = {};
  for (const id of Array.from(nextSet).sort()) {
    nextSubscriptions[id] = Object.prototype.hasOwnProperty.call(active, id)
      ? active[id]
      : 'sub_' + id;
  }

  return {
    toSubscribe,
    toUnsubscribe,
    retainedIds,
    nextSubscriptions
  };
}`,
        hints: [
          'Preserve existing handles for <code>retainedIds</code> inside <code>nextSubscriptions</code>—only generate <code>\'sub_\' + id</code> for newly added IDs.',
          'Sort keys alphabetically when building <code>toSubscribe</code>, <code>toUnsubscribe</code>, and <code>retainedIds</code> so diffs are deterministic.'
        ],
        tests: [
          {
            description: 'Preserves retained handles, unsubscribes dropped IDs, and subscribes new deduplicated IDs',
            input: [
              { 'item-1': 'tok_1', 'item-2': 'tok_2' },
              ['item-2', 'item-3', 'item-2']
            ],
            expected: {
              toSubscribe: ['item-3'],
              toUnsubscribe: [{ itemId: 'item-1', handle: 'tok_1' }],
              retainedIds: ['item-2'],
              nextSubscriptions: { 'item-2': 'tok_2', 'item-3': 'sub_item-3' }
            }
          },
          {
            description: 'Unsubscribes everything cleanly when nextItemIds is empty (unmount)',
            input: [
              { B: 'hB', A: 'hA' },
              []
            ],
            expected: {
              toSubscribe: [],
              toUnsubscribe: [{ itemId: 'A', handle: 'hA' }, { itemId: 'B', handle: 'hB' }],
              retainedIds: [],
              nextSubscriptions: {}
            }
          }
        ]
      },
      {
        id: 'mx-44',
        title: 'Mendix Client vs React Store State Bridge (Bi-Directional Sync without Echo Loops)',
        tier: 'Tier 5: React 18 Pluggable Widgets & Client Bridge',
        difficulty: 'Expert',
        xp: 280,
        conceptExplanation: `<h4>Breaking Feedback Echo Loops Across React Zustand State &amp; Mendix <code>EditableValue</code></h4>
<p>When embedding a rich React/Zustand workbench inside a Mendix Pluggable Widget, state flows in two directions:</p>
<ol>
  <li><strong>React &rarr; Mendix:</strong> Analyst edits a value in React &rarr; widget calls <code>editableProp.setValue(val)</code>.</li>
  <li><strong>Mendix &rarr; React:</strong> Mendix Client receives that edit and asynchronously re-renders the widget with updated props—or an external On-Change microflow mutates the attribute on the server and pushes a genuinely new prop value down!</li>
</ol>
<p><strong>The Echo Loop Hazard:</strong> If the widget blindly writes every incoming Mendix prop back into Zustand, and Zustand subscribers blindly call <code>setValue()</code> back into Mendix, rapid edits ping-pong endlessly or clobber newer keystrokes with stale echoed props! Tracking a pending origin sequence token suppresses self-originated echoes while still accepting true server updates.</p>`,
        mendixRosetta: {
          title: 'Pluggable Widget Origin-Token Bridge vs. CRDT / Bi-Directional Store Sync',
          explanation: 'Tagging local UI edits with pendingOriginSeq so Mendix prop echoes are suppressed while genuine external microflow updates take effect mirrors bi-directional editor sync (CodeMirror/CRDT local vs remote origin tagging) in modern React apps.'
        },
        interviewQuestion: {
          targetFirms: 'Mendix Principal Frontend / Atlassian / Goldman Sachs',
          question: 'Your React Pluggable Widget syncs a complex JSON rule builder with a Mendix String EditableValue via a Zustand store. When the user types rapidly, old characters suddenly jump back into the input. Why did that happen and how do you eliminate the feedback loop?',
          whatInterviewerExpects: 'Diagnosing asynchronous prop echo / stale roundtrip race where UI_EDIT -> setValue() triggers an async Mendix prop update that overwrites newer local edits, and solving it via origin-tagged sequence tokens / echo suppression + equality barriers.',
          trapToAvoid: 'Using raw useEffect(() => { setLocal(prop.value) }, [prop.value]) alongside setValue(local) without tracking local origin.',
          modelAnswer: '<p>Mendix <code>EditableValue.setValue()</code> asynchronously updates client state and re-renders the widget with the echoed prop. If an analyst types "AB" then "ABC" before the "AB" prop roundtrip finishes, a naive <code>useEffect</code> listening to <code>prop.value</code> sees "AB" arrive and overwrites "ABC" back to "AB"—creating cursor jumps and echo loops. Tagging local edits with a monotonic <code>pendingOriginSeq</code> allows the bridge to suppress matching self-echoes (and clear the pending flag via <code>COMMIT_ACK</code> or matching value echo) while still accepting genuine external microflow mutations.</p>'
        },
        beginnerGuide: "<h4>What Is the Bi-Directional Sync \"Echo Loop\" Bug?</h4>\n      <p>Suppose your React Pluggable Widget holds an interactive JSON rule editor in Zustand, synced to a Mendix <code>EditableValue&lt;string&gt;</code> prop. When the user types <code>\"ABC\"</code>: (1) React emits <code>\"A\"</code> to Mendix; (2) user keeps typing <code>\"AB\"</code>; (3) 50ms later Mendix echoes back its async prop update <code>\"A\"</code>—and your React store blindly overwrites <code>\"AB\"</code> back to <code>\"A\"</code>! The cursor jumps backwards and deletes characters!</p>\n      <h4>What Breaks in Mendix Pluggable Widget Bridges?</h4>\n      <ul>\n        <li><strong>Stale Prop Echo Overwrites:</strong> Async <code>setValue()</code> calls echo back as new React props after the user already typed newer characters.</li>\n        <li><strong>Infinite Ping-Pong Loops:</strong> React updates Mendix &rarr; Mendix re-renders widget &rarr; widget updates Zustand &rarr; Zustand calls <code>setValue()</code> again forever!</li>\n      </ul>\n      <h4>Step-by-Step Mental Model (Origin-Token Revision Bridge)</h4>\n      <ol>\n        <li><strong>Stamp Local Edits with Origin Sequence:</strong> On <code>UI_EDIT</code>, increment <code>revision</code> and set <code>pendingOriginSeq = nextRev</code> while emitting to Mendix.</li>\n        <li><strong>Suppress Matching Echoes:</strong> When <code>MENDIX_PROP_UPDATE</code> arrives with <code>originSeq === pendingOriginSeq</code> (our own echo!), ignore the overwrite and clear <code>pendingOriginSeq</code>!</li>\n        <li><strong>Accept Genuine External Updates:</strong> If Mendix pushes an update with a different/no matching origin (e.g., a server microflow changed the value) AND no local edit is still pending (or external wins), update Zustand cleanly without re-emitting back to Mendix!</li>\n      </ol>",
        mendixComparison: {
          inMendix: "Mendix <code>EditableValue.setValue()</code> updates the Mendix Client asynchronously and triggers a React prop re-render—requiring origin-sequence tracking in complex Pluggable Widget bridges.",
          inFullStack: "This is the exact same local-vs-remote origin-token pattern used in collaborative editors (CodeMirror, Yjs CRDT, Monaco) when syncing local React buffers with external state stores.",
          mentalBridge: "<code>syncBridgeState()</code> stops feedback loops between Mendix Client and Zustand/React state using deterministic origin-sequence tagging."
        },
        realtimeExample: {
          title: "NexusTrade Rule-Builder Widget Zero-Echo Zustand <-> Mendix Bridge",
          scenario: "An analyst types rapidly in NexusTrade's Rule AST Editor Pluggable Widget while Mendix async prop updates and external microflow recalculations arrive concurrently.",
          code: "// Bi-Directional State Bridge Step\n// 1. User types in React UI:\nconst s1 = syncBridgeState(bridge, { type: 'UI_EDIT', value: 'notional > 50000' });\n// s1.emitToMendix === true, pendingOriginSeq === 1\n\n// 2. Async Mendix echo arrives for seq 1:\nconst s2 = syncBridgeState(s1.nextState, { type: 'MENDIX_PROP_UPDATE', value: 'notional > 50000', originSeq: 1 });\n// s2.emitToMendix === false, s2.suppressedEcho === true (No cursor jump!)",
          walkthrough: "Because <code>MENDIX_PROP_UPDATE</code> carries <code>originSeq: 1</code> matching <code>pendingOriginSeq: 1</code>, the bridge recognizes its own echo, clears <code>pendingOriginSeq</code>, and does NOT clobber newer keystrokes or re-trigger <code>setValue()</code>."
        },
        interviewQuestions: [
          {
            targetFirms: "Mendix Principal Frontend / Atlassian / Goldman Sachs",
            question: "Your React Pluggable Widget syncs a complex JSON rule builder with a Mendix String EditableValue via a Zustand store. When the user types rapidly, old characters suddenly jump back into the input. Why did that happen and how do you eliminate the feedback loop?",
            whatInterviewerExpects: "Diagnosing asynchronous prop echo / stale roundtrip race where UI_EDIT -> setValue() triggers an async Mendix prop update that overwrites newer local edits, and solving it via origin-tagged sequence tokens / echo suppression + equality barriers.",
            trapToAvoid: "Using raw useEffect(() => { setLocal(prop.value) }, [prop.value]) alongside setValue(local) without tracking local origin.",
            modelAnswer: "<p>Mendix <code>EditableValue.setValue()</code> asynchronously updates client state and re-renders the widget with the echoed prop. If an analyst types \"AB\" then \"ABC\" before the \"AB\" prop roundtrip finishes, a naive <code>useEffect</code> listening to <code>prop.value</code> sees \"AB\" arrive and overwrites \"ABC\" back to \"AB\"—creating cursor jumps and echo loops. Tagging local edits with a monotonic <code>pendingOriginSeq</code> allows the bridge to suppress matching self-echoes (and clear the pending flag via <code>COMMIT_ACK</code> or matching value echo) while still accepting genuine external microflow mutations.</p>"
          },
          {
            targetFirms: "Mendix Widget Architecture / Notion / Figma",
            question: "What happens if the user types keystroke #2 (pendingOriginSeq = 2) BEFORE Mendix finishes echoing keystroke #1 (originSeq = 1)?",
            whatInterviewerExpects: "Because originSeq (1) !== pendingOriginSeq (2), wait—a naive check must distinguish stale self-echoes (originSeq < pendingOriginSeq from our own older UI edits) vs genuine external server microflow updates!",
            trapToAvoid: "Letting stale earlier self-echoes masquerade as external updates while newer local edits are in flight.",
            modelAnswer: "<p>Great catch: if local revision has already moved to <code>2</code> while an older self-echo with <code>originSeq = 1</code> returns late, comparing equality alone would misclassify <code>1</code> as non-matching if not bounded. You track the highest local emitted sequence (or a set of in-flight local originSeqs) so any returning echo belonging to an older local edit is suppressed until the latest <code>pendingOriginSeq</code> settles, whereas genuine external microflow updates carry <code>originSeq: null</code> (or external source tag).</p>"
          },
          {
            targetFirms: "Siemens / Deloitte",
            question: "Why must a MENDIX_PROP_UPDATE that genuinely updates React state NEVER set emitToMendix: true?",
            whatInterviewerExpects: "Calling setValue() in response to an incoming Mendix prop update creates an infinite render/update cycle (ping-pong loop) and marks the entity dirty unnecessarily.",
            trapToAvoid: "Wiring a React useEffect on props.value that calls props.value.setValue() unconditionally.",
            modelAnswer: "<p>Calling <code>setValue()</code> inside an effect triggered by an incoming <code>MENDIX_PROP_UPDATE</code> bounces the same value right back into Mendix Client—triggering an infinite update loop and falsely marking the <code>IMendixObject</code> dirty even when the user never touched anything. External prop updates only update local UI state (<code>emitToMendix: false</code>).</p>"
          }
        ],
        problemStatement: `<p>Implement <code>syncBridgeState(bridgeState, incomingEvent)</code> to coordinate bi-directional React-to-Mendix state sync without echo loops.</p>
<h4>Parameters</h4>
<ul>
  <li><code>bridgeState</code>: <code>{ value: any, revision: number, pendingOriginSeq: number | null }</code></li>
  <li><code>incomingEvent</code>: <code>{ type: 'UI_EDIT'|'MENDIX_PROP_UPDATE'|'COMMIT_ACK', value?: any, seq?: number }</code></li>
</ul>
<h4>Rules</h4>
<ul>
  <li><code>'UI_EDIT'</code>: bump <code>nextRev = bridgeState.revision + 1</code>, set <code>value: incomingEvent.value</code>, <code>pendingOriginSeq: nextRev</code>, return <code>{ nextState, emitToMendix: true, echoSuppressed: false }</code>.</li>
  <li><code>'MENDIX_PROP_UPDATE'</code>:
    <ul>
      <li>If <code>bridgeState.pendingOriginSeq !== null &amp;&amp; incomingEvent.value === bridgeState.value</code>: our own edit echoed back! Clear <code>pendingOriginSeq: null</code> (keep <code>revision</code> unchanged), return <code>{ nextState, emitToMendix: false, echoSuppressed: true }</code>.</li>
      <li>Else if <code>incomingEvent.value === bridgeState.value</code>: already converged; clear <code>pendingOriginSeq: null</code>, return <code>{ nextState, emitToMendix: false, echoSuppressed: false }</code>.</li>
      <li>Else (genuinely new external Mendix value): bump <code>revision + 1</code>, accept <code>value: incomingEvent.value</code>, clear <code>pendingOriginSeq: null</code>, return <code>{ nextState, emitToMendix: false, echoSuppressed: false }</code>.</li>
    </ul>
  </li>
  <li><code>'COMMIT_ACK'</code>: if <code>incomingEvent.seq === bridgeState.pendingOriginSeq</code>, clear <code>pendingOriginSeq: null</code>; return <code>{ nextState, emitToMendix: false, echoSuppressed: false }</code>.</li>
</ul>
<h4>Example</h4>
<pre><code>syncBridgeState(
  { value: 'DRAFT_2', revision: 5, pendingOriginSeq: 5 },
  { type: 'MENDIX_PROP_UPDATE', value: 'DRAFT_2' }
);
// { nextState: { value: 'DRAFT_2', revision: 5, pendingOriginSeq: null }, emitToMendix: false, echoSuppressed: true }</code></pre>`,
        functionName: 'syncBridgeState',
        starterCode: `/**
 * Coordinates bi-directional React <-> Mendix EditableValue state sync while suppressing echo loops.
 * @param {{ value: any, revision: number, pendingOriginSeq: number|null }} bridgeState
 * @param {{ type: 'UI_EDIT'|'MENDIX_PROP_UPDATE'|'COMMIT_ACK', value?: any, seq?: number }} incomingEvent
 * @returns {{ nextState: Object, emitToMendix: boolean, echoSuppressed: boolean }}
 */
function syncBridgeState(bridgeState, incomingEvent) {
  // Implement origin-tracked bi-directional sync bridge
}`,
        referenceSolution: `function syncBridgeState(bridgeState, incomingEvent) {
  const s = bridgeState || { value: null, revision: 0, pendingOriginSeq: null };

  if (incomingEvent.type === 'UI_EDIT') {
    const nextRev = s.revision + 1;
    return {
      nextState: {
        value: incomingEvent.value,
        revision: nextRev,
        pendingOriginSeq: nextRev
      },
      emitToMendix: true,
      echoSuppressed: false
    };
  }

  if (incomingEvent.type === 'MENDIX_PROP_UPDATE') {
    if (s.pendingOriginSeq !== null && incomingEvent.value === s.value) {
      return {
        nextState: {
          value: s.value,
          revision: s.revision,
          pendingOriginSeq: null
        },
        emitToMendix: false,
        echoSuppressed: true
      };
    }

    if (incomingEvent.value === s.value) {
      return {
        nextState: {
          value: s.value,
          revision: s.revision,
          pendingOriginSeq: null
        },
        emitToMendix: false,
        echoSuppressed: false
      };
    }

    return {
      nextState: {
        value: incomingEvent.value,
        revision: s.revision + 1,
        pendingOriginSeq: null
      },
      emitToMendix: false,
      echoSuppressed: false
    };
  }

  if (incomingEvent.type === 'COMMIT_ACK') {
    return {
      nextState: {
        value: s.value,
        revision: s.revision,
        pendingOriginSeq: incomingEvent.seq === s.pendingOriginSeq ? null : s.pendingOriginSeq
      },
      emitToMendix: false,
      echoSuppressed: false
    };
  }

  return {
    nextState: { ...s },
    emitToMendix: false,
    echoSuppressed: false
  };
}`,
        hints: [
          'Only set <code>emitToMendix: true</code> on <code>UI_EDIT</code>—prop updates arriving from Mendix should NEVER echo back to <code>setValue()</code>.',
          'When <code>MENDIX_PROP_UPDATE</code> matches the current local value while <code>pendingOriginSeq !== null</code>, suppress the echo without bumping <code>revision</code>.'
        ],
        tests: [
          {
            description: 'UI_EDIT emits to Mendix and tags pendingOriginSeq',
            input: [
              { value: 'OPEN', revision: 1, pendingOriginSeq: null },
              { type: 'UI_EDIT', value: 'ESCALATED' }
            ],
            expected: {
              nextState: { value: 'ESCALATED', revision: 2, pendingOriginSeq: 2 },
              emitToMendix: true,
              echoSuppressed: false
            }
          },
          {
            description: 'Suppresses self-echoed MENDIX_PROP_UPDATE and clears pendingOriginSeq',
            input: [
              { value: 'ESCALATED', revision: 2, pendingOriginSeq: 2 },
              { type: 'MENDIX_PROP_UPDATE', value: 'ESCALATED' }
            ],
            expected: {
              nextState: { value: 'ESCALATED', revision: 2, pendingOriginSeq: null },
              emitToMendix: false,
              echoSuppressed: true
            }
          },
          {
            description: 'Accepts genuine external microflow update without re-emitting to Mendix',
            input: [
              { value: 'ESCALATED', revision: 2, pendingOriginSeq: null },
              { type: 'MENDIX_PROP_UPDATE', value: 'SERVER_FROZEN' }
            ],
            expected: {
              nextState: { value: 'SERVER_FROZEN', revision: 3, pendingOriginSeq: null },
              emitToMendix: false,
              echoSuppressed: false
            }
          },
          {
            description: 'Clears matching COMMIT_ACK sequence cleanly',
            input: [
              { value: 'A', revision: 4, pendingOriginSeq: 4 },
              { type: 'COMMIT_ACK', seq: 4 }
            ],
            expected: {
              nextState: { value: 'A', revision: 4, pendingOriginSeq: null },
              emitToMendix: false,
              echoSuppressed: false
            }
          }
        ]
      },
      {
        id: 'mx-45',
        title: 'Mendix Task Queue Scheduler & Concurrency Backpressure',
        tier: 'Tier 6: Task Queues, Governance & Enterprise Compliance',
        difficulty: 'Hard',
        xp: 260,
        conceptExplanation: `<h4>How Mendix 9/10 Persistent Task Queues Scale Across Cluster Nodes</h4>
<p>Legacy Mendix ProcessQueue modules suffered in-memory lock races and single-node bottlenecks. Modern Mendix native <strong>Task Queues</strong> persist jobs into PostgreSQL (<code>System.QueuedTask</code>) and coordinate worker threads across clustered Kubernetes pods using database row-level locking (<code>SELECT ... FOR UPDATE SKIP LOCKED</code>).</p>
<ul>
  <li><strong>Backpressure &amp; Concurrency Caps:</strong> Each named queue enforces a <code>maxConcurrency</code> thread budget across nodes (or per node) so heavy background PDF/compliance runs never starve interactive web HTTP worker pools.</li>
  <li><strong>Deterministic Priority + Delay Scheduling:</strong> Tasks scheduled with a future <code>runAfterMs</code> wait until due, then dispatch highest-priority oldest-queued items first up to available queue capacity.</li>
</ul>`,
        mendixRosetta: {
          title: 'Mendix Persistent Task Queue vs. BullMQ / PostgreSQL SKIP LOCKED Workers',
          explanation: 'Mendix System.QueuedTask backed by PostgreSQL FOR UPDATE SKIP LOCKED and per-queue concurrency caps functions identically to BullMQ/Graphile Worker job queues in Node.js—delivering durable retries, delayed jobs, and thread-pool isolation.'
        },
        interviewQuestion: {
          targetFirms: 'Siemens / ING / Deloitte Cloud Architecture',
          question: 'How do Mendix 10 native Task Queues avoid duplicate execution across 4 application pods without needing Redis, and why should you isolate heavy compliance jobs into separate named Task Queues?',
          whatInterviewerExpects: 'Explaining PostgreSQL-backed System.QueuedTask polling via SELECT ... FOR UPDATE SKIP LOCKED (letting pods claim distinct rows without blocking), cluster-wide concurrency limits, and preventing head-of-line blocking / connection pool starvation by segregating fast notifications from heavy batch queues.',
          trapToAvoid: 'Saying Task Queues run purely in JVM RAM or recommending a single global queue with unlimited threads.',
          modelAnswer: '<p>Mendix Task Queues persist jobs in the relational database (<code>System.QueuedTask</code>) and use <code>FOR UPDATE SKIP LOCKED</code> so multiple pods poll concurrently and claim disjoint tasks without lock contention or Redis dependencies. Segregating workloads into dedicated named queues (e.g., <code>FastAlertsQueue</code> vs <code>HeavyBatchQueue</code> with strict <code>maxConcurrency</code> caps) prevents long-running screening tasks from exhausting all background threads and database connections, eliminating head-of-line starvation.</p>'
        },
        beginnerGuide: "<h4>How Mendix Task Queues Scale Background Work Without Redis</h4>\n      <p>When a user clicks \"Screen 500 Trades\", running everything synchronously freezes their browser and ties up web threads. Mendix 10's native <strong>Task Queues</strong> persist background jobs in PostgreSQL (<code>System.QueuedTask</code>) and run them asynchronously across worker threads with configurable concurrency caps!</p>\n      <h4>What Breaks When Teams Misconfigure Task Queues?</h4>\n      <ul>\n        <li><strong>Head-of-Line Starvation:</strong> Dumping both slow 10-minute PDF reports and urgent 50ms trade alerts into ONE shared queue lets PDF jobs fill all threads and starve critical compliance alerts!</li>\n        <li><strong>Connection Pool Exhaustion:</strong> Setting Task Queue thread concurrency higher than your PostgreSQL connection pool starves live user requests.</li>\n      </ul>\n      <h4>Step-by-Step Mental Model</h4>\n      <ol>\n        <li><strong>Filter Due Tasks:</strong> Select only <code>Idle</code> tasks whose <code>runAfterMs &lt;= nowMs</code> (respecting exponential retry backoff!).</li>\n        <li><strong>Sort by Priority &amp; FIFO:</strong> Process higher <code>priority</code> first, breaking ties by older <code>createdAtMs</code>, then <code>taskId</code>.</li>\n        <li><strong>Respect Per-Queue Capacity:</strong> Check <code>activeCounts[queueName] &lt; maxConcurrency</code> per queue, claim up to available slots (via PostgreSQL <code>FOR UPDATE SKIP LOCKED</code>), and assign a lease expiry!</li>\n      </ol>",
        mendixComparison: {
          inMendix: "Studio Pro lets you create named Task Queues (e.g., <code>ComplianceFastQueue</code>, <code>BulkArchiveQueue</code>) with cluster-wide or per-node thread limits backed by <code>System.QueuedTask</code> and PostgreSQL <code>SKIP LOCKED</code>.",
          inFullStack: "In Node.js/TypeScript backends, this mirrors <strong>BullMQ</strong> (Redis) or <strong>Graphile Worker</strong> (PostgreSQL <code>FOR UPDATE SKIP LOCKED</code>) with named queues, priority, delayed execution, and concurrency caps.",
          mentalBridge: "<code>scheduleTaskQueueTick()</code> implements the exact priority + delay + per-queue backpressure scheduler powering Mendix Task Queues and Graphile Worker."
        },
        realtimeExample: {
          title: "NexusTrade Multi-Queue Priority Scheduler (Fast Alerts vs Heavy Batch)",
          scenario: "NexusTrade isolates urgent SanctionsAlerts (concurrency 4) from BulkMonthlyExports (concurrency 1) so heavy exports never starve live trade screening.",
          code: "// Task Queue Tick Claiming Due Jobs Respecting Queue Caps\nconst tick = scheduleTaskQueueTick(\n  tasks,\n  { FastAlerts: { maxConcurrency: 4 }, BulkExport: { maxConcurrency: 1 } },\n  { FastAlerts: 2, BulkExport: 1 }, // BulkExport already at cap!\n  nowMs,\n  60000\n);\n// BulkExport tasks wait safely in Idle; top-priority FastAlerts claim up to 2 open slots!",
          walkthrough: "Because <code>BulkExport</code> already has <code>1</code> active worker matching <code>maxConcurrency: 1</code>, new export jobs remain queued cleanly while <code>FastAlerts</code> immediately dispatches its 2 highest-priority due tasks with 60-second leases."
        },
        interviewQuestions: [
          {
            targetFirms: "Siemens / ING / Deloitte Cloud Architecture",
            question: "How do Mendix 10 native Task Queues avoid duplicate execution across 4 application pods without needing Redis, and why should you isolate heavy compliance jobs into separate named Task Queues?",
            whatInterviewerExpects: "Explaining PostgreSQL-backed System.QueuedTask polling via SELECT ... FOR UPDATE SKIP LOCKED (letting pods claim distinct rows without blocking), cluster-wide concurrency limits, and preventing head-of-line blocking / connection pool starvation by segregating fast notifications from heavy batch queues.",
            trapToAvoid: "Saying Task Queues run purely in JVM RAM or recommending a single global queue with unlimited threads.",
            modelAnswer: "<p>Mendix Task Queues persist jobs in the relational database (<code>System.QueuedTask</code>) and use <code>FOR UPDATE SKIP LOCKED</code> so multiple pods poll concurrently and claim disjoint tasks without lock contention or Redis dependencies. Segregating workloads into dedicated named queues (e.g., <code>FastAlertsQueue</code> vs <code>HeavyBatchQueue</code> with strict <code>maxConcurrency</code> caps) prevents long-running screening tasks from exhausting all background threads and database connections, eliminating head-of-line starvation.</p>"
          },
          {
            targetFirms: "Siemens / ING / PostgreSQL Architecture",
            question: "Why does PostgreSQL SELECT ... FOR UPDATE SKIP LOCKED make Mendix Task Queue polling scale across multiple pods without lock contention?",
            whatInterviewerExpects: "Instead of Pod 2 blocking while Pod 1 locks row #1, SKIP LOCKED tells Pod 2 to skip locked rows immediately and grab row #2 in a single non-blocking index scan.",
            trapToAvoid: "Assuming multiple pods polling System.QueuedTask block each other waiting on row locks.",
            modelAnswer: "<p>With standard <code>FOR UPDATE</code>, Pod 2 stalls waiting for Pod 1 to release its lock on the top task row. Adding <code>SKIP LOCKED</code> tells PostgreSQL to skip rows currently locked by another worker transaction and return the next unlocked due row immediately—enabling lock-free multi-pod work stealing directly in PostgreSQL.</p>"
          },
          {
            targetFirms: "Deloitte / ABN AMRO",
            question: "How does Mendix Task Queue handle a pod crash (SIGKILL / OOM) mid-execution of a Running task?",
            whatInterviewerExpects: "The worker's lease / heartbeat expires or cluster recovery detects dead pod ownership, resetting the task for retry—which again underscores why Task Queue microflows must be idempotent!",
            trapToAvoid: "Assuming a crashed pod's task is guaranteed to resume from the exact middle activity.",
            modelAnswer: "<p>If a pod is killed mid-task, the database transaction rolls back any uncommitted changes and Mendix's stale-task recovery re-queues the task after lease/heartbeat expiry. Because external side effects before the crash might have fired, every Task Queue microflow should be designed idempotently.</p>"
          }
        ],
        problemStatement: `<p>Implement <code>scheduleTaskQueueTick(queuedTasks, queueConfigs, activeCounts, nowMs, leaseDurationMs)</code> to select and lease due Mendix Task Queue jobs respecting priority and per-queue concurrency limits.</p>
<h4>Parameters</h4>
<ul>
  <li><code>queuedTasks</code>: Array of <code>{ taskId: string, queueName: string, status: 'Idle'|'Running'|'Completed', priority: number, runAfterMs: number, createdAtMs: number }</code>.</li>
  <li><code>queueConfigs</code>: Map <code>{ [queueName]: { maxConcurrency: number } }</code>.</li>
  <li><code>activeCounts</code>: Map <code>{ [queueName]: number }</code> of currently running tasks per queue.</li>
  <li><code>nowMs</code>: Current epoch milliseconds.</li>
  <li><code>leaseDurationMs</code>: Lease duration in milliseconds assigned to newly dispatched tasks.</li>
</ul>
<h4>Rules</h4>
<ul>
  <li>Compute initial remaining capacity per queue in <code>queueConfigs</code>: <code>Math.max(0, maxConcurrency - (activeCounts[q] || 0))</code>.</li>
  <li>Select eligible tasks where <code>status === 'Idle'</code>, <code>runAfterMs &lt;= nowMs</code>, and <code>queueConfigs[queueName]</code> exists.</li>
  <li>Sort eligible tasks by <code>priority</code> descending, then <code>createdAtMs</code> ascending, then <code>taskId</code> ascending.</li>
  <li>Walk sorted eligible tasks: if remaining capacity for <code>task.queueName</code> &gt; 0, pick it (append <code>taskId</code> to <code>dispatchedTaskIds</code> and decrement remaining capacity).</li>
  <li>Return <code>{ dispatchedTaskIds, updatedTasks, remainingCapacityByQueue }</code> preserving original input order in <code>updatedTasks</code> (dispatched tasks transition to <code>status: 'Running'</code> and <code>leasedUntilMs: nowMs + leaseDurationMs</code>).</li>
</ul>
<h4>Example</h4>
<pre><code>scheduleTaskQueueTick(
  [{ taskId: 'T1', queueName: 'Q1', status: 'Idle', priority: 10, runAfterMs: 0, createdAtMs: 100 }],
  { Q1: { maxConcurrency: 2 } },
  { Q1: 1 },
  500,
  10000
);
// dispatchedTaskIds: ['T1'], remainingCapacityByQueue: { Q1: 0 }</code></pre>`,
        functionName: 'scheduleTaskQueueTick',
        starterCode: `/**
 * Schedules due Mendix Task Queue tasks by priority/FIFO while respecting per-queue concurrency caps.
 * @param {Array<Object>} queuedTasks
 * @param {Object} queueConfigs
 * @param {Object} activeCounts
 * @param {number} nowMs
 * @param {number} leaseDurationMs
 * @returns {{ dispatchedTaskIds: string[], updatedTasks: Array<Object>, remainingCapacityByQueue: Object }}
 */
function scheduleTaskQueueTick(queuedTasks, queueConfigs, activeCounts, nowMs, leaseDurationMs) {
  // Implement priority + concurrency-capped task queue tick
}`,
        referenceSolution: `function scheduleTaskQueueTick(queuedTasks, queueConfigs, activeCounts, nowMs, leaseDurationMs) {
  const remainingCapacityByQueue = {};
  for (const q of Object.keys(queueConfigs || {})) {
    const cap = queueConfigs[q].maxConcurrency || 0;
    const active = (activeCounts && activeCounts[q]) || 0;
    remainingCapacityByQueue[q] = Math.max(0, cap - active);
  }

  const eligible = (queuedTasks || [])
    .filter(t => t.status === 'Idle' && t.runAfterMs <= nowMs && Object.prototype.hasOwnProperty.call(remainingCapacityByQueue, t.queueName))
    .slice()
    .sort((a, b) => {
      if (b.priority !== a.priority) return b.priority - a.priority;
      if (a.createdAtMs !== b.createdAtMs) return a.createdAtMs - b.createdAtMs;
      return a.taskId < b.taskId ? -1 : a.taskId > b.taskId ? 1 : 0;
    });

  const dispatchedTaskIds = [];
  const dispatchedSet = new Set();

  for (const t of eligible) {
    if (remainingCapacityByQueue[t.queueName] > 0) {
      remainingCapacityByQueue[t.queueName] -= 1;
      dispatchedTaskIds.push(t.taskId);
      dispatchedSet.add(t.taskId);
    }
  }

  const updatedTasks = (queuedTasks || []).map(t => {
    if (dispatchedSet.has(t.taskId)) {
      return {
        ...t,
        status: 'Running',
        leasedUntilMs: nowMs + leaseDurationMs
      };
    }
    return { ...t };
  });

  return {
    dispatchedTaskIds,
    updatedTasks,
    remainingCapacityByQueue
  };
}`,
        hints: [
          'Sort only the eligible <code>Idle</code> due tasks without mutating <code>queuedTasks</code>, then map back over the original array so task ordering in <code>updatedTasks</code> stays intact.',
          'Check <code>runAfterMs &lt;= nowMs</code> so backoff/delayed tasks stay <code>Idle</code> until their timer expires.'
        ],
        tests: [
          {
            description: 'Dispatches highest-priority FIFO tasks up to per-queue concurrency caps and skips delayed jobs',
            input: [
              [
                { taskId: 'T-low', queueName: 'AML', status: 'Idle', priority: 1, runAfterMs: 0, createdAtMs: 10 },
                { taskId: 'T-delayed', queueName: 'AML', status: 'Idle', priority: 99, runAfterMs: 5000, createdAtMs: 5 },
                { taskId: 'T-high', queueName: 'AML', status: 'Idle', priority: 10, runAfterMs: 100, createdAtMs: 20 },
                { taskId: 'T-fast', queueName: 'NOTIFY', status: 'Idle', priority: 5, runAfterMs: 0, createdAtMs: 15 }
              ],
              { AML: { maxConcurrency: 2 }, NOTIFY: { maxConcurrency: 1 } },
              { AML: 1, NOTIFY: 0 },
              1000,
              30000
            ],
            expected: {
              dispatchedTaskIds: ['T-high', 'T-fast'],
              updatedTasks: [
                { taskId: 'T-low', queueName: 'AML', status: 'Idle', priority: 1, runAfterMs: 0, createdAtMs: 10 },
                { taskId: 'T-delayed', queueName: 'AML', status: 'Idle', priority: 99, runAfterMs: 5000, createdAtMs: 5 },
                { taskId: 'T-high', queueName: 'AML', status: 'Running', priority: 10, runAfterMs: 100, createdAtMs: 20, leasedUntilMs: 31000 },
                { taskId: 'T-fast', queueName: 'NOTIFY', status: 'Running', priority: 5, runAfterMs: 0, createdAtMs: 15, leasedUntilMs: 31000 }
              ],
              remainingCapacityByQueue: { AML: 0, NOTIFY: 0 }
            }
          },
          {
            description: 'Respects zero remaining capacity without dispatching anything',
            input: [
              [{ taskId: 'T1', queueName: 'Q1', status: 'Idle', priority: 5, runAfterMs: 0, createdAtMs: 1 }],
              { Q1: { maxConcurrency: 2 } },
              { Q1: 2 },
              500,
              10000
            ],
            expected: {
              dispatchedTaskIds: [],
              updatedTasks: [{ taskId: 'T1', queueName: 'Q1', status: 'Idle', priority: 5, runAfterMs: 0, createdAtMs: 1 }],
              remainingCapacityByQueue: { Q1: 0 }
            }
          }
        ]
      },
      {
        id: 'mx-46',
        title: 'Zero-Downtime Database Schema Migration Verifier',
        tier: 'Tier 6: Task Queues, Governance & Enterprise Compliance',
        difficulty: 'Hard',
        xp: 260,
        conceptExplanation: `<h4>Expand-and-Contract Migrations in Blue-Green Mendix &amp; PostgreSQL Deployments</h4>
<p>Mendix synchronizes Domain Model DDL automatically on container startup. During Blue-Green zero-downtime rollouts (where old v1 pods continue executing queries against PostgreSQL while new v2 pods boot), destructive DDL changes break live v1 traffic immediately:</p>
<ul>
  <li><strong>Breaking Changes (Forbidden in One Release):</strong> Dropping or renaming an entity/column, changing a column type incompatibly, or adding a <code>NOT NULL</code> constraint with no default value.</li>
  <li><strong>Expand-and-Contract Safe Pattern:</strong> Release 1 <em>expands</em> by adding nullable/defaulted columns while dual-writing; Release 2 backfills historical rows; Release 3 tightens constraints and drops legacy columns only after v1 pods drain completely.</li>
</ul>`,
        mendixRosetta: {
          title: 'Mendix Domain Model Blue-Green DDL vs. Prisma Expand-and-Contract',
          explanation: 'Guarding Mendix Domain Model changes against breaking old running containers follows the exact same Expand-and-Contract DDL discipline required for zero-downtime Prisma Migrate rollouts in Kubernetes.'
        },
        interviewQuestion: {
          targetFirms: 'UBS / Barclays / Deloitte Platform Engineering',
          question: 'During a Blue-Green Mendix deployment, you rename an attribute from RiskTier to ComplianceBand on a 10M-row table and deploy. Why does the live Blue environment start throwing SQL errors immediately?',
          whatInterviewerExpects: 'Explaining that Mendix DDL synchronization drops/replaces the old column name in PostgreSQL while live Blue containers still issue SELECT/UPDATE queries referencing RiskTier, and walking through the 3-step Expand-and-Contract migration strategy.',
          trapToAvoid: 'Saying Blue-Green creates two separate databases automatically or ignoring running v1 SQL compatibility.',
          modelAnswer: '<p>Blue and Green pods share the same backing PostgreSQL database. When the Green container starts up and applies Mendix\'s DDL model sync, dropping or renaming <code>RiskTier</code> deletes the column that live Blue containers are actively querying, causing immediate SQL failures. Safe zero-downtime evolution uses <strong>Expand-and-Contract</strong>: (1) Expand by adding nullable <code>ComplianceBand</code> alongside <code>RiskTier</code> and dual-writing in v2; (2) Backfill historical rows via Task Queue batches; (3) Drop <code>RiskTier</code> in v3 only after all v1/Blue pods have terminated.</p>'
        },
        beginnerGuide: "<h4>Why Renaming a Column Breaks Live Blue-Green Deployments</h4>\n      <p>In a zero-downtime Blue-Green deployment, <strong>v1 (Blue)</strong> and <strong>v2 (Green)</strong> containers run side-by-side sharing the <em>same</em> PostgreSQL database! If v2 deletes or renames <code>RiskTier</code> to <code>ComplianceBand</code> when starting up, live v1 containers still handling user traffic crash immediately with <code>SQL Error: column \"risktier\" does not exist</code>!</p>\n      <h4>What Breaks in Monolithic Mendix Deployments?</h4>\n      <ul>\n        <li><strong>Breaking DDL on Startup:</strong> Deleting entities, dropping attributes, or shrinking types breaks older running pods during rolling/blue-green cutovers.</li>\n        <li><strong>Adding <code>NOT NULL</code> Without Default:</strong> Adding a required column without a default fails inserts from older v1 pods that don't know the new column exists!</li>\n      </ul>\n      <h4>Step-by-Step Mental Model (Expand-and-Contract)</h4>\n      <ol>\n        <li><strong>Check Removals &amp; Type Changes:</strong> Flag any dropped entity, dropped attribute, or changed attribute type as a <code>BREAKING</code> violation!</li>\n        <li><strong>Check New Non-Null Columns:</strong> Adding a <code>nullable: false</code> column without <code>hasDefault</code> is <code>BREAKING</code> (breaks v1 inserts); adding nullable or defaulted columns is <code>SAFE</code>!</li>\n        <li><strong>Flag Backfills:</strong> Newly added attributes often require an async Task Queue backfill before tightening constraints in release v3!</li>\n      </ol>",
        mendixComparison: {
          inMendix: "Mendix automatically runs DDL model synchronization on container startup—so architects enforce Expand-and-Contract across Domain Model releases to keep Blue and Green pods compatible.",
          inFullStack: "In Node.js/Prisma/Flyway Kubernetes pipelines, teams run backward-compatible Prisma migrations (Expand -> Backfill -> Contract) checked by CI schema linters.",
          mentalBridge: "<code>auditSchemaEvolution()</code> automates the exact Blue-Green DDL safety gate used in both Mendix Domain Model CI and Prisma migration checks."
        },
        realtimeExample: {
          title: "NexusTrade CI Zero-Downtime Domain Model Migration Gate",
          scenario: "A developer proposes deleting legacy attribute RiskTier and adding non-nullable ComplianceBand without a default in the same release. The CI gate rejects the PR as BREAKING and prescribes a 3-release Expand-and-Contract path.",
          code: "// CI DDL Safety Audit Comparing v1 vs Proposed v2 Schema\nconst audit = auditSchemaEvolution(\n  { TradeOrder: { RiskTier: { type: 'String', nullable: false } } },\n  { TradeOrder: { ComplianceBand: { type: 'String', nullable: false, hasDefault: false } } }\n);\n// audit.zeroDowntimeSafe === false\n// violations: REMOVED_ATTRIBUTE (RiskTier) + NON_NULL_WITHOUT_DEFAULT (ComplianceBand)",
          walkthrough: "Instead of breaking live Blue pods at cutover, the developer first adds <code>ComplianceBand</code> as nullable (v2), backfills + dual-writes, and only drops <code>RiskTier</code> in v3 after all v1 pods have drained."
        },
        interviewQuestions: [
          {
            targetFirms: "UBS / Barclays / Deloitte Platform Engineering",
            question: "During a Blue-Green Mendix deployment, you rename an attribute from RiskTier to ComplianceBand on a 10M-row table and deploy. Why does the live Blue environment start throwing SQL errors immediately?",
            whatInterviewerExpects: "Explaining that Mendix DDL synchronization drops/replaces the old column name in PostgreSQL while live Blue containers still issue SELECT/UPDATE queries referencing RiskTier, and walking through the 3-step Expand-and-Contract migration strategy.",
            trapToAvoid: "Saying Blue-Green creates two separate databases automatically or ignoring running v1 SQL compatibility.",
            modelAnswer: "<p>Blue and Green pods share the same backing PostgreSQL database. When the Green container starts up and applies Mendix's DDL model sync, dropping or renaming <code>RiskTier</code> deletes the column that live Blue containers are actively querying, causing immediate SQL failures. Safe zero-downtime evolution uses <strong>Expand-and-Contract</strong>: (1) Expand by adding nullable <code>ComplianceBand</code> alongside <code>RiskTier</code> and dual-writing in v2; (2) Backfill historical rows via Task Queue batches; (3) Drop <code>RiskTier</code> in v3 only after all v1/Blue pods have terminated.</p>"
          },
          {
            targetFirms: "UBS / Barclays / Google SRE",
            question: "In PostgreSQL, why can adding a non-nullable column WITH a volatile default (or rewriting a 100M-row table with ALTER COLUMN TYPE) still cause an outage even if backwards-compatible?",
            whatInterviewerExpects: "Certain DDL operations acquire ACCESS EXCLUSIVE locks on the table, blocking all reads and writes while scanning/rewriting 100M rows (though PostgreSQL 11+ makes constant DEFAULT non-null instant, changing column types or adding un-concurrent indexes still locks).",
            trapToAvoid: "Saying adding defaults or changing types in PostgreSQL is always instantaneous regardless of table size.",
            modelAnswer: "<p>Even when backwards-compatible at the app layer, DDL like changing a column type rewrites the entire table under an <code>ACCESS EXCLUSIVE</code> lock, blocking every live <code>SELECT</code> and <code>UPDATE</code> for minutes on a 100M-row table! Always add a new nullable column, backfill in small batches, use <code>CREATE INDEX CONCURRENTLY</code>, and swap in phases.</p>"
          },
          {
            targetFirms: "Deloitte / Mendix Cloud",
            question: "How do you handle a Mendix entity rename cleanly without losing production data or breaking Blue-Green deployments?",
            whatInterviewerExpects: "Never rename directly in one jump if zero downtime is required; create the new entity/column alongside the old one, dual-write + backfill via Task Queue, switch reads in the next release, then remove the old entity.",
            trapToAvoid: "Assuming Mendix model IDs automatically let Blue and Green containers query renamed SQL tables simultaneously.",
            modelAnswer: "<p>Mendix tracks entities internally by model ID, so renaming an entity in Studio Pro renames the physical PostgreSQL table during startup DDL sync—immediately breaking live Blue pods! For true zero-downtime renames, follow Expand-and-Contract: introduce the new entity/column, dual-write &amp; backfill, cut over reads, then drop the legacy schema in a subsequent release.</p>"
          }
        ],
        problemStatement: `<p>Implement <code>auditSchemaEvolution(currentSchema, proposedSchema)</code> to detect breaking DDL changes across Blue-Green releases.</p>
<h4>Parameters</h4>
<ul>
  <li><code>currentSchema</code> &amp; <code>proposedSchema</code>: Nested maps <code>{ [entityName]: { [attrName]: { type: string, nullable: boolean, hasDefault?: boolean } } }</code>.</li>
</ul>
<h4>Classification Rules (iterate entities &amp; attributes in alphabetical order)</h4>
<ul>
  <li>If an entity in <code>currentSchema</code> is absent from <code>proposedSchema</code>: push violation <code>{ entity, attr: '*', classification: 'BREAKING_CONTRACT', reason: 'ENTITY_DROPPED' }</code>.</li>
  <li>If an attribute in <code>currentSchema[entity]</code> is absent from <code>proposedSchema[entity]</code>: push violation <code>{ entity, attr, classification: 'BREAKING_CONTRACT', reason: 'COLUMN_DROPPED' }</code>.</li>
  <li>If attribute <code>type</code> changes: push violation <code>{ entity, attr, classification: 'BREAKING_CONTRACT', reason: 'TYPE_CHANGED' }</code>.</li>
  <li>If <code>oldAttr.nullable === true</code> and <code>newAttr.nullable === false</code>:
    <ul>
      <li>If <code>!newAttr.hasDefault</code>: push violation <code>{ entity, attr, classification: 'BREAKING_CONTRACT', reason: 'NOT_NULL_WITHOUT_DEFAULT' }</code>.</li>
      <li>Else: push <code>{ entity, attr, classification: 'REQUIRES_BACKFILL', reason: 'NULLABLE_TIGHTENED_WITH_DEFAULT' }</code> to <code>backfillRequired</code>.</li>
    </ul>
  </li>
  <li>For any newly added attribute (in a new or existing entity):
    <ul>
      <li>If <code>newAttr.nullable || newAttr.hasDefault</code>: push <code>{ entity, attr, classification: 'SAFE_EXPAND', reason: 'ADDITIVE_NULLABLE_OR_DEFAULTED' }</code> to <code>safeChanges</code>.</li>
      <li>Else: push violation <code>{ entity, attr, classification: 'BREAKING_CONTRACT', reason: 'NEW_REQUIRED_NO_DEFAULT' }</code>.</li>
    </ul>
  </li>
  <li>Return <code>{ deploymentSafe: violations.length === 0, violations, safeChanges, backfillRequired }</code>.</li>
</ul>
<h4>Example</h4>
<pre><code>auditSchemaEvolution(
  { Trade: { amount: { type: 'Decimal', nullable: false } } },
  { Trade: { amount: { type: 'Decimal', nullable: false }, notes: { type: 'String', nullable: true } } }
);
// deploymentSafe: true, safeChanges: [{ entity: 'Trade', attr: 'notes', ... }]</code></pre>`,
        functionName: 'auditSchemaEvolution',
        starterCode: `/**
 * Audits schema diffs for Blue-Green zero-downtime compatibility (Expand-and-Contract).
 * @param {Object} currentSchema
 * @param {Object} proposedSchema
 * @returns {{ deploymentSafe: boolean, violations: Array, safeChanges: Array, backfillRequired: Array }}
 */
function auditSchemaEvolution(currentSchema, proposedSchema) {
  // Implement Expand-and-Contract DDL compatibility audit
}`,
        referenceSolution: `function auditSchemaEvolution(currentSchema, proposedSchema) {
  const curr = currentSchema || {};
  const next = proposedSchema || {};
  const violations = [];
  const safeChanges = [];
  const backfillRequired = [];

  for (const entity of Object.keys(curr).sort()) {
    if (!Object.prototype.hasOwnProperty.call(next, entity)) {
      violations.push({
        entity,
        attr: '*',
        classification: 'BREAKING_CONTRACT',
        reason: 'ENTITY_DROPPED'
      });
      continue;
    }

    const oldAttrs = curr[entity] || {};
    const newAttrs = next[entity] || {};

    for (const attr of Object.keys(oldAttrs).sort()) {
      if (!Object.prototype.hasOwnProperty.call(newAttrs, attr)) {
        violations.push({
          entity,
          attr,
          classification: 'BREAKING_CONTRACT',
          reason: 'COLUMN_DROPPED'
        });
        continue;
      }

      const o = oldAttrs[attr];
      const n = newAttrs[attr];

      if (o.type !== n.type) {
        violations.push({
          entity,
          attr,
          classification: 'BREAKING_CONTRACT',
          reason: 'TYPE_CHANGED'
        });
        continue;
      }

      if (o.nullable === true && n.nullable === false) {
        if (!n.hasDefault) {
          violations.push({
            entity,
            attr,
            classification: 'BREAKING_CONTRACT',
            reason: 'NOT_NULL_WITHOUT_DEFAULT'
          });
        } else {
          backfillRequired.push({
            entity,
            attr,
            classification: 'REQUIRES_BACKFILL',
            reason: 'NULLABLE_TIGHTENED_WITH_DEFAULT'
          });
        }
      }
    }
  }

  for (const entity of Object.keys(next).sort()) {
    const oldAttrs = curr[entity] || {};
    const newAttrs = next[entity] || {};
    for (const attr of Object.keys(newAttrs).sort()) {
      if (!Object.prototype.hasOwnProperty.call(oldAttrs, attr)) {
        const n = newAttrs[attr];
        if (n.nullable || n.hasDefault) {
          safeChanges.push({
            entity,
            attr,
            classification: 'SAFE_EXPAND',
            reason: 'ADDITIVE_NULLABLE_OR_DEFAULTED'
          });
        } else {
          violations.push({
            entity,
            attr,
            classification: 'BREAKING_CONTRACT',
            reason: 'NEW_REQUIRED_NO_DEFAULT'
          });
        }
      }
    }
  }

  return {
    deploymentSafe: violations.length === 0,
    violations,
    safeChanges,
    backfillRequired
  };
}`,
        hints: [
          'Check existing entities/attributes first (drops, type changes, nullability tightening), then scan <code>proposedSchema</code> for newly added attributes across both new and existing entities.',
          'Sort entity and attribute keys alphabetically in both passes so output arrays are completely deterministic.'
        ],
        tests: [
          {
            description: 'Approves additive nullable columns and flags backfill when tightening with default',
            input: [
              { Trade: { status: { type: 'String', nullable: true } } },
              {
                Trade: {
                  status: { type: 'String', nullable: false, hasDefault: true },
                  comment: { type: 'String', nullable: true }
                },
                AuditLog: {
                  tag: { type: 'String', nullable: false, hasDefault: true }
                }
              }
            ],
            expected: {
              deploymentSafe: true,
              violations: [],
              safeChanges: [
                { entity: 'AuditLog', attr: 'tag', classification: 'SAFE_EXPAND', reason: 'ADDITIVE_NULLABLE_OR_DEFAULTED' },
                { entity: 'Trade', attr: 'comment', classification: 'SAFE_EXPAND', reason: 'ADDITIVE_NULLABLE_OR_DEFAULTED' }
              ],
              backfillRequired: [
                { entity: 'Trade', attr: 'status', classification: 'REQUIRES_BACKFILL', reason: 'NULLABLE_TIGHTENED_WITH_DEFAULT' }
              ]
            }
          },
          {
            description: 'Blocks dropped columns, type changes, and non-null additions without default',
            input: [
              {
                Trade: {
                  oldCol: { type: 'String', nullable: true },
                  amount: { type: 'Integer', nullable: false }
                }
              },
              {
                Trade: {
                  amount: { type: 'String', nullable: false },
                  mustHave: { type: 'String', nullable: false }
                }
              }
            ],
            expected: {
              deploymentSafe: false,
              violations: [
                { entity: 'Trade', attr: 'amount', classification: 'BREAKING_CONTRACT', reason: 'TYPE_CHANGED' },
                { entity: 'Trade', attr: 'oldCol', classification: 'BREAKING_CONTRACT', reason: 'COLUMN_DROPPED' },
                { entity: 'Trade', attr: 'mustHave', classification: 'BREAKING_CONTRACT', reason: 'NEW_REQUIRED_NO_DEFAULT' }
              ],
              safeChanges: [],
              backfillRequired: []
            }
          }
        ]
      },
      {
        id: 'mx-47',
        title: 'Multi-Tenant Partitioning & Cross-Tenant Leak Firewall',
        tier: 'Tier 6: Task Queues, Governance & Enterprise Compliance',
        difficulty: 'Expert',
        xp: 300,
        conceptExplanation: `<h4>Preventing IDOR &amp; Cross-Tenant Association Leaks in Shared-Schema Mendix Apps</h4>
<p>When a single Mendix runtime hosts multiple institutional bank tenants (<code>Tenant_A</code>, <code>Tenant_B</code>) in shared PostgreSQL tables, protecting only the top-level entity with <code>[TenantId = $CurrentTenant]</code> is not enough:</p>
<ul>
  <li><strong>Association Graph Traversal Leak:</strong> If a client submits a Trade create/update payload referencing a <code>Counterparty</code> GUID or OData <code>$expand</code> path belonging to <code>Tenant_B</code>, failing to verify tenant parity across <em>every</em> associated entity and foreign-key reference opens an Insecure Direct Object Reference (IDOR) cross-tenant leak!</li>
</ul>`,
        mendixRosetta: {
          title: 'Mendix Multi-Tenant Firewall vs. PostgreSQL Tenant Discriminator + IDOR Guards',
          explanation: 'Auditing root filter constraints alongside every expanded association and incoming foreign-key payload against sessionTenantId mirrors multi-tenant Prisma middleware + PostgreSQL composite tenant foreign keys ((tenant_id, id)).'
        },
        interviewQuestion: {
          targetFirms: 'JPMorgan / Deloitte Cyber / Multi-Tenant SaaS Architect',
          question: 'A multi-tenant Mendix app restricts Trade rows via XPath [Trade_Tenant = $Session/Tenant], yet a penetration tester links their Tenant A trade to a Tenant B BankAccount GUID via a REST POST payload and reads Tenant B\'s account name. How did the leak occur and how do you block it systematically?',
          whatInterviewerExpects: 'Identifying missing tenant-boundary validation on incoming foreign-key / association references and BeforeCommit cross-tenant association checks (and/or entity access XPath rules on every associated entity too), blocking mismatched tenant ownership across the whole object graph.',
          trapToAvoid: 'Assuming putting XPath security on the root Trade entity alone protects associated child/parent GUID references in payloads.',
          modelAnswer: '<p>Even when <code>Trade</code> rows are tenant-filtered, accepting an arbitrary associated GUID (<code>BankAccount</code>) from an API payload without verifying that the referenced object belongs to the caller\'s tenant enables cross-tenant IDOR linking. Every multi-tenant write and expanded query must enforce tenant parity across three layers: (1) explicit root tenant filter matching <code>sessionTenantId</code>, (2) Entity Access XPath constraints on <em>every</em> referenced entity, and (3) a BeforeCommit / BFF boundary firewall verifying all associated entities and payload foreign keys share identical <code>TenantId</code>.</p>'
        },
        beginnerGuide: "<h4>What Is Cross-Tenant IDOR Smuggling?</h4>\n      <p>Even if your Trade entity has strict tenant security (<code>TenantId = 'TenantA'</code>), suppose a Trade links to a <code>BankAccount</code> entity—and a hacker from Tenant A submits a REST POST with <code>bankAccountId = \"GUID-of-TenantB-BankAccount\"</code>! If your backend fails to verify that the linked <code>BankAccount</code> ALSO belongs to Tenant A, or allows an unguarded <code>$expand</code>, <strong>Tenant A just stole Tenant B's private banking details!</strong></p>\n      <h4>What Breaks in Multi-Tenant Mendix &amp; Headless BFF Apps?</h4>\n      <ul>\n        <li><strong>Unguarded Associations:</strong> Securing only the root entity lets <code>$expand</code> or association writes leak or hijack foreign tenants' child records.</li>\n        <li><strong>Client-Spoofed Tenant Filters:</strong> Letting the caller's query filter specify <code>tenantId = \"TenantB\"</code> without matching <code>sessionTenantId</code> opens horizontal privilege escalation!</li>\n      </ul>\n      <h4>Step-by-Step Mental Model</h4>\n      <ol>\n        <li><strong>Verify Session Tenant:</strong> Reject missing/empty <code>sessionTenantId</code> immediately.</li>\n        <li><strong>Enforce Root Tenant Equality:</strong> Require <code>rootFilterTenantId === sessionTenantId</code>.</li>\n        <li><strong>Audit Every Expanded Association &amp; Linked Write FK:</strong> Every expanded association must enforce tenant isolation AND every incoming association target ID in a write payload must belong to <code>sessionTenantId</code>!</li>\n      </ol>",
        mendixComparison: {
          inMendix: "Requires applying Entity Access XPath tenant constraints consistently on <em>every</em> entity (not just root entities) AND validating referenced association owners inside <code>BeforeCommit</code> / REST microflows.",
          inFullStack: "In PostgreSQL + Node/Prisma, engineers enforce composite foreign keys <code>FOREIGN KEY (tenant_id, bank_account_id) REFERENCES bank_accounts(tenant_id, id)</code> plus multi-tenant middleware checks.",
          mentalBridge: "<code>enforceTenantIsolation()</code> acts as a systemic multi-tenant firewall auditing root queries, expanded joins, and incoming foreign-key links together."
        },
        realtimeExample: {
          title: "NexusTrade Multi-Tenant BFF Firewall Blocking Foreign-Tenant GUID Linking",
          scenario: "A Tenant-A user attempts to create a TradeOrder while sneaking a Tenant-B CounterpartyBank GUID into linkedAssociations, and also requests an unguarded $expand.",
          code: "// Multi-Tenant Firewall Audit Before Executing Query / Mutation\nconst audit = enforceTenantIsolation('TENANT_A', {\n  rootFilterTenantId: 'TENANT_A',\n  expandedAssociations: [{ name: 'BankAccount', tenantFilterApplied: true }],\n  linkedAssociations: [{ targetId: 'ba-999', targetTenantId: 'TENANT_B' }]\n});\n// audit.isolated === false\n// audit.violations => ['CROSS_TENANT_ASSOCIATION_LINK:ba-999']",
          walkthrough: "Even though the root filter matched <code>TENANT_A</code>, <code>enforceTenantIsolation()</code> catches the cross-tenant foreign-key reference <code>ba-999</code> belonging to <code>TENANT_B</code> and blocks the mutation before PostgreSQL is touched."
        },
        interviewQuestions: [
          {
            targetFirms: "JPMorgan / Deloitte Cyber / Multi-Tenant SaaS Architect",
            question: "A multi-tenant Mendix app restricts Trade rows via XPath [Trade_Tenant = $Session/Tenant], yet a penetration tester links their Tenant A trade to a Tenant B BankAccount GUID via a REST POST payload and reads Tenant B's account name. How did the leak occur and how do you block it systematically?",
            whatInterviewerExpects: "Identifying missing tenant-boundary validation on incoming foreign-key / association references and BeforeCommit cross-tenant association checks (and/or entity access XPath rules on every associated entity too), blocking mismatched tenant ownership across the whole object graph.",
            trapToAvoid: "Assuming putting XPath security on the root Trade entity alone protects associated child/parent GUID references in payloads.",
            modelAnswer: "<p>Even when <code>Trade</code> rows are tenant-filtered, accepting an arbitrary associated GUID (<code>BankAccount</code>) from an API payload without verifying that the referenced object belongs to the caller's tenant enables cross-tenant IDOR linking. Every multi-tenant write and expanded query must enforce tenant parity across three layers: (1) explicit root tenant filter matching <code>sessionTenantId</code>, (2) Entity Access XPath constraints on <em>every</em> referenced entity, and (3) a BeforeCommit / BFF boundary firewall verifying all associated entities and payload foreign keys share identical <code>TenantId</code>.</p>"
          },
          {
            targetFirms: "Salesforce / AWS SaaS / JPMorgan",
            question: "How do PostgreSQL composite foreign keys ((tenant_id, target_id)) provide defense-in-depth against cross-tenant association bugs even if an application developer forgets an XPath/BFF check?",
            whatInterviewerExpects: "Including tenant_id inside both primary/unique keys and foreign keys makes it physically impossible at the SQL storage layer for a Tenant A row to reference a Tenant B row.",
            trapToAvoid: "Relying solely on application-layer if-checks without DB-level isolation.",
            modelAnswer: "<p>If you rely only on microflow or BFF checks, one forgotten validation in a new endpoint opens a cross-tenant IDOR leak. Defining composite unique keys <code>(tenant_id, id)</code> and composite foreign keys <code>(tenant_id, bank_account_id)</code> (or PostgreSQL RLS policies) enforces tenant boundaries inside PostgreSQL itself as an unbreakable last line of defense.</p>"
          },
          {
            targetFirms: "Deloitte / Accenture",
            question: "Why must multi-tenant caching (Redis / CDN / Mendix static cache) ALWAYS include tenantId in the cache key?",
            whatInterviewerExpects: "Caching a query by user role or URL path alone without tenantId lets Tenant B receive Tenant A's cached JSON response (cross-tenant cache poisoning).",
            trapToAvoid: "Keying Redis caches solely on entity ID or OData query string.",
            modelAnswer: "<p>If a BFF or CDN caches <code>GET /api/rules?active=true</code> without partitioning the cache key by verified <code>tenantId</code>, the first tenant's cached rules get served straight to every subsequent tenant! Always prefix every shared cache key with <code>tenantId</code> (and role/permissions hash) or bypass shared caching with <code>Cache-Control: private</code>.</p>"
          }
        ],
        problemStatement: `<p>Implement <code>enforceTenantIsolation(sessionTenantId, queryPlan)</code> to detect missing session tenants, mismatched root filters, and cross-tenant association or payload references.</p>
<h4>Parameters</h4>
<ul>
  <li><code>sessionTenantId</code>: Active authenticated tenant identifier string.</li>
  <li><code>queryPlan</code>: <code>{ primaryEntity: string, explicitTenantFilter: string|null, associations?: Array&lt;{ entity: string, tenantId: string }&gt;, payloadRefs?: Array&lt;{ entity: string, tenantId: string }&gt; }</code>.</li>
</ul>
<h4>Rules</h4>
<ul>
  <li>If <code>!sessionTenantId || typeof sessionTenantId !== 'string' || !sessionTenantId.trim()</code>: add <code>'INVALID_SESSION_TENANT'</code> and return immediately (<code>isolated: false</code>, <code>enforcedTenantId: null</code>).</li>
  <li>If <code>queryPlan.explicitTenantFilter !== sessionTenantId</code>: add <code>'MISSING_OR_MISMATCHED_ROOT_FILTER'</code>.</li>
  <li>For each item in <code>queryPlan.associations || []</code>: if <code>a.tenantId !== sessionTenantId</code>, add <code>'CROSS_TENANT_ASSOCIATION:' + a.entity</code>.</li>
  <li>For each item in <code>queryPlan.payloadRefs || []</code>: if <code>r.tenantId !== sessionTenantId</code>, add <code>'CROSS_TENANT_PAYLOAD_REF:' + r.entity</code>.</li>
  <li>Return <code>{ isolated: violations.length === 0, violations, enforcedTenantId: sessionTenantId }</code>.</li>
</ul>
<h4>Example</h4>
<pre><code>enforceTenantIsolation('TENANT_A', {
  primaryEntity: 'Trade',
  explicitTenantFilter: 'TENANT_A',
  associations: [{ entity: 'Customer', tenantId: 'TENANT_A' }],
  payloadRefs: [{ entity: 'BankAccount', tenantId: 'TENANT_B' }]
});
// { isolated: false, violations: ['CROSS_TENANT_PAYLOAD_REF:BankAccount'], enforcedTenantId: 'TENANT_A' }</code></pre>`,
        functionName: 'enforceTenantIsolation',
        starterCode: `/**
 * Audits root query filters, expanded associations, and payload FK refs for strict tenant isolation.
 * @param {string} sessionTenantId
 * @param {Object} queryPlan
 * @returns {{ isolated: boolean, violations: string[], enforcedTenantId: string|null }}
 */
function enforceTenantIsolation(sessionTenantId, queryPlan) {
  // Implement cross-tenant firewall checks
}`,
        referenceSolution: `function enforceTenantIsolation(sessionTenantId, queryPlan) {
  if (typeof sessionTenantId !== 'string' || sessionTenantId.trim() === '') {
    return {
      isolated: false,
      violations: ['INVALID_SESSION_TENANT'],
      enforcedTenantId: null
    };
  }

  const violations = [];
  const plan = queryPlan || {};

  if (plan.explicitTenantFilter !== sessionTenantId) {
    violations.push('MISSING_OR_MISMATCHED_ROOT_FILTER');
  }

  for (const a of plan.associations || []) {
    if (a.tenantId !== sessionTenantId) {
      violations.push('CROSS_TENANT_ASSOCIATION:' + a.entity);
    }
  }

  for (const r of plan.payloadRefs || []) {
    if (r.tenantId !== sessionTenantId) {
      violations.push('CROSS_TENANT_PAYLOAD_REF:' + r.entity);
    }
  }

  return {
    isolated: violations.length === 0,
    violations,
    enforcedTenantId: sessionTenantId
  };
}`,
        hints: [
          'Validate <code>sessionTenantId</code> first so an empty/null session tenant can never match a null <code>explicitTenantFilter</code>!',
          'Check both <code>associations</code> (read expansions) and <code>payloadRefs</code> (write foreign keys) against <code>sessionTenantId</code>.'
        ],
        tests: [
          {
            description: 'Approves queryPlan when root filter, associations, and payload refs all match sessionTenantId',
            input: [
              'TENANT_DUBAI',
              {
                primaryEntity: 'Trade',
                explicitTenantFilter: 'TENANT_DUBAI',
                associations: [{ entity: 'Customer', tenantId: 'TENANT_DUBAI' }],
                payloadRefs: [{ entity: 'BankAccount', tenantId: 'TENANT_DUBAI' }]
              }
            ],
            expected: {
              isolated: true,
              violations: [],
              enforcedTenantId: 'TENANT_DUBAI'
            }
          },
          {
            description: 'Detects missing root filter and cross-tenant association + IDOR payload references',
            input: [
              'TENANT_A',
              {
                primaryEntity: 'Trade',
                explicitTenantFilter: null,
                associations: [{ entity: 'ComplianceRule', tenantId: 'TENANT_B' }],
                payloadRefs: [{ entity: 'SettlementAccount', tenantId: 'TENANT_C' }]
              }
            ],
            expected: {
              isolated: false,
              violations: [
                'MISSING_OR_MISMATCHED_ROOT_FILTER',
                'CROSS_TENANT_ASSOCIATION:ComplianceRule',
                'CROSS_TENANT_PAYLOAD_REF:SettlementAccount'
              ],
              enforcedTenantId: 'TENANT_A'
            }
          },
          {
            description: 'Rejects blank sessionTenantId even if explicitTenantFilter is also blank',
            input: [
              '',
              { primaryEntity: 'Trade', explicitTenantFilter: '' }
            ],
            expected: {
              isolated: false,
              violations: ['INVALID_SESSION_TENANT'],
              enforcedTenantId: null
            }
          }
        ]
      },
      {
        id: 'mx-48',
        title: 'Cryptographic Hash-Chain Immutable Compliance Audit Ledger',
        tier: 'Tier 6: Task Queues, Governance & Enterprise Compliance',
        difficulty: 'Expert',
        xp: 300,
        conceptExplanation: `<h4>Tamper-Evident Hash-Chained Audit Trails in Institutional Banking</h4>
<p>Financial regulators (FINRA, DFSA, RBI) require compliance audit trails that detect silent post-hoc SQL edits—even by rogue DBAs modifying a Mendix PostgreSQL table directly! Linking each committed <code>AuditEntry</code> cryptographically to its predecessor makes silent row tampering mathematically detectable:</p>
<ul>
  <li><strong>Hash-Chain Invariant:</strong> Entry <code>1</code> binds <code>prevHash = 'GENESIS'</code>; every subsequent entry embeds <code>prevHash = entries[i - 1].entryHash</code> and sequential <code>seq = prev.seq + 1</code> inside its canonical digest <code>hash(seq|prevHash|actor|action|payloadHash|timestamp)</code>.</li>
  <li><strong>Cascade Invalidation:</strong> Modifying any attribute or deleting a middle row breaks both that row's recomputed digest and every link downstream.</li>
</ul>`,
        mendixRosetta: {
          title: 'Mendix Immutable Audit Hash-Chain vs. Amazon QLDB / Merkle Log Verification',
          explanation: 'Chaining AuditEntry commits in Mendix via sequential prevHash digests implements the same append-only tamper-detection invariant as Amazon QLDB journals or certificate transparency logs—turning an ordinary PostgreSQL table into a verifiable compliance ledger.'
        },
        interviewQuestion: {
          targetFirms: 'Emirates NBD / Goldman Sachs / Regulatory FinTech',
          question: 'Even with Mendix Entity Access forbidding UI deletes on AuditLog, how do you prove to external banking regulators that no DBA or SQL migration silently altered an AuditLog row in PostgreSQL?',
          whatInterviewerExpects: 'Implementing a sequential append-only cryptographic hash chain where each AuditLog embeds prevHash + monotonic seq inside SHA-256/HMAC digest of canonical fields (optionally anchored periodically to WORM/S3 Object Lock), plus an audit verifier detecting the exact broken sequence index.',
          trapToAvoid: 'Saying "PostgreSQL permissions alone or Mendix System.changedBy timestamps prove immutability."',
          modelAnswer: '<p>Mendix Entity Access and <code>System.changedDate</code> are enforced at the application layer—a privileged DBA or SQL script can still alter historical PostgreSQL rows directly. To achieve cryptographic tamper-evidence, assign a monotonic sequence number and link every committed row via <code>entryHash = SHA256(seq + "|" + prevHash + "|" + actor + "|" + action + "|" + payloadHash + "|" + timestamp)</code> (starting from <code>GENESIS</code>, serialized via an atomic tail lock/sequence), and periodically anchor checkpoint hashes to external immutable WORM storage. Any direct database edit immediately fails linear chain verification at the exact altered sequence index.</p>'
        },
        beginnerGuide: "<h4>How Do You Prove Audit Logs Were Never Tampered With?</h4>\n      <p>Even if Mendix Entity Access forbids users from deleting or editing <code>AuditEntry</code> rows in the UI, what if an insider DBA logs directly into PostgreSQL and alters a historical trade approval from <code>\"BLOCKED\"</code> to <code>\"APPROVED\"</code>? Regulators ask: <strong>\"How can you mathematically prove nobody edited your logs?\"</strong></p>\n      <h4>What Breaks in Monolithic Audit Tables?</h4>\n      <ul>\n        <li><strong>Mutable Database Rows:</strong> Plain SQL tables leave zero evidence if someone runs a direct SQL <code>UPDATE</code> or deletes a row in the middle of the table!</li>\n        <li><strong>Missing Sequence Gap Checks:</strong> Checking only row hashes without checking <code>seq === i</code> and <code>prevHash</code> continuity fails to detect deleted rows!</li>\n      </ul>\n      <h4>Step-by-Step Mental Model (Cryptographic Hash-Chain)</h4>\n      <ol>\n        <li><strong>Link Every Entry to Its Predecessor:</strong> Entry 0 starts with <code>prevHash = \"00000000\"</code> (genesis); every entry <code>i</code> sets <code>prevHash = entries[i - 1].entryHash</code>.</li>\n        <li><strong>Compute Deterministic Digest:</strong> Hash <code>seq|prevHash|actor|action|payload|timestamp</code> into <code>entryHash</code>.</li>\n        <li><strong>Verify Full Chain:</strong> Walk from sequence <code>0</code> to <code>N-1</code>; any mismatch in sequence number, <code>prevHash</code> link, or recomputed <code>entryHash</code> pinpoints the exact <code>firstBrokenSeq</code>!</li>\n      </ol>",
        mendixComparison: {
          inMendix: "Implemented in a serialized Mendix Java Action (or Task Queue writer) that locks/reads the latest <code>AuditEntry</code> tail hash and commits the next hash-chained row inside a <code>createSudoClone()</code> transaction.",
          inFullStack: "Matches append-only immutable ledgers like <strong>Amazon QLDB</strong>, Certificate Transparency Merkle logs, or PostgreSQL append-only hash-chain verification jobs.",
          mentalBridge: "<code>verifyAuditHashChain()</code> turns a standard PostgreSQL table in Mendix into a regulator-verifiable tamper-evident ledger."
        },
        realtimeExample: {
          title: "NexusTrade Nightly Regulator Hash-Chain Integrity Auditor",
          scenario: "Every night, NexusTrade's compliance verifier streams the AuditChainEntry ledger and recomputes every entry's FNV/SHA digest and prevHash pointer to certify zero tampering.",
          code: "// Verifying Append-Only Audit Ledger Integrity\nconst audit = verifyAuditHashChain(ledgerEntries);\nif (!audit.intact) {\n  triggerSecurityIncident('TAMPERED_AUDIT_LEDGER', {\n    firstBrokenSeq: audit.firstBrokenSeq,\n    tamperedSeqs: audit.tamperedSeqs\n  });\n}",
          walkthrough: "If someone edits <code>payload</code> on sequence 42, or deletes row 42, <code>verifyAuditHashChain()</code> immediately flags sequence 42 (and downstream broken links) and pinpoints <code>firstBrokenSeq: 42</code>."
        },
        interviewQuestions: [
          {
            targetFirms: "Emirates NBD / Goldman Sachs / Regulatory FinTech",
            question: "Even with Mendix Entity Access forbidding UI deletes on AuditLog, how do you prove to external banking regulators that no DBA or SQL migration silently altered an AuditLog row in PostgreSQL?",
            whatInterviewerExpects: "Implementing a sequential append-only cryptographic hash chain where each AuditLog embeds prevHash + monotonic seq inside SHA-256/HMAC digest of canonical fields (optionally anchored periodically to WORM/S3 Object Lock), plus an audit verifier detecting the exact broken sequence index.",
            trapToAvoid: "Saying \"PostgreSQL permissions alone or Mendix System.changedBy timestamps prove immutability.\"",
            modelAnswer: "<p>Mendix Entity Access and <code>System.changedDate</code> are enforced at the application layer—a privileged DBA or SQL script can still alter historical PostgreSQL rows directly. To achieve cryptographic tamper-evidence, assign a monotonic sequence number and link every committed row via <code>entryHash = SHA256(seq + \"|\" + prevHash + \"|\" + actor + \"|\" + action + \"|\" + payloadHash + \"|\" + timestamp)</code> (starting from <code>GENESIS</code>, serialized via an atomic tail lock/sequence), and periodically anchor checkpoint hashes to external immutable WORM storage. Any direct database edit immediately fails linear chain verification at the exact altered sequence index.</p>"
          },
          {
            targetFirms: "Goldman Sachs / JPMorgan / FinTech Compliance",
            question: "What concurrency bottleneck arises when multiple Mendix threads append to a single global hash-chain simultaneously, and how do you scale it?",
            whatInterviewerExpects: "A single global hash chain serializes all writers on the latest tail row (lock contention); scale by sharding hash chains per TenantId or PartitionKey (e.g. per-account or daily shard) and using deterministic sequence allocation.",
            trapToAvoid: "Suggesting lock-free concurrent reads of max(seq) without serialization—that causes duplicate seq/forked prevHash chains!",
            modelAnswer: "<p>Because entry <code>N</code> depends on entry <code>N-1</code>'s hash, appending to a single global chain forces writes to serialize on the tail row lock. To scale under high throughput while preserving tamper evidence, partition independent hash chains by <code>TenantId</code> or <code>DeskId</code> (or anchor periodic Merkle tree roots to external immutable WORM storage like S3 Object Lock).</p>"
          },
          {
            targetFirms: "Deloitte / Accenture Security",
            question: "If an attacker has full DBA access to PostgreSQL, couldn't they recompute the entire hash chain from sequence 42 to the end? How do you defeat even a full-DB rewrite?",
            whatInterviewerExpects: "Periodically anchor/publish the latest chain tip hash (checkpoint) outside PostgreSQL—such as AWS S3 Object Lock (WORM), an external append-only SIEM, or signed HSM timestamping—so rewriting history in PostgreSQL mismatches the external checkpoint.",
            trapToAvoid: "Claiming an internal database hash chain alone stops a rogue DBA who can rewrite all subsequent rows.",
            modelAnswer: "<p>A rogue DBA who alters row 42 could indeed recompute hashes 42 through <code>N</code> inside PostgreSQL. To defeat even a full database rewrite, periodically publish the latest tip hash (or Merkle root) to an external immutable WORM destination—such as AWS S3 Object Lock in Compliance mode or an isolated SIEM—so any historical rewrite immediately mismatches the anchored checkpoint.</p>"
          }
        ],
        problemStatement: `<p>Implement <code>verifyAuditHashChain(entries)</code> to validate sequence continuity, previous-hash linkage, and deterministic canonical entry digests.</p>
<h4>Canonical Digest Spec</h4>
<p>Use the provided deterministic FNV-1a 32-bit hex helper over the exact canonical string:<br>
<code>\${e.seq}|\${e.prevHash}|\${e.actor}|\${e.action}|\${e.payloadHash}|\${e.timestamp}</code></p>
<h4>Validation Rules</h4>
<ul>
  <li>Empty <code>entries</code> returns <code>{ valid: true, totalVerified: 0, brokenAtIndex: null, tamperedSeqs: [] }</code>.</li>
  <li>For index <code>0</code>: verify <code>e.seq === 1</code>, <code>e.prevHash === 'GENESIS'</code>, and <code>e.entryHash === fnv1aHex(canonical)</code>.</li>
  <li>For index <code>i &gt; 0</code>: verify <code>e.seq === entries[i - 1].seq + 1</code>, <code>e.prevHash === entries[i - 1].entryHash</code>, and <code>e.entryHash === fnv1aHex(canonical)</code>.</li>
  <li>If any check fails for entry <code>i</code>, push <code>e.seq</code> to <code>tamperedSeqs</code> and record <code>brokenAtIndex</code> as the first failing index.</li>
  <li>Return <code>{ valid: tamperedSeqs.length === 0, totalVerified: entries.length, brokenAtIndex, tamperedSeqs }</code>.</li>
</ul>
<h4>Example</h4>
<pre><code>// Chain with entry 1 ('c68266de') -> entry 2 ('b6c894ab') -> entry 3 ('0bb5376a')
// Valid chain -> { valid: true, totalVerified: 3, brokenAtIndex: null, tamperedSeqs: [] }</code></pre>`,
        functionName: 'verifyAuditHashChain',
        starterCode: `/**
 * Verifies sequence continuity, prevHash linkage, and canonical FNV-1a hash integrity across an audit ledger.
 * @param {Array<{ seq: number, prevHash: string, actor: string, action: string, payloadHash: string, timestamp: string, entryHash: string }>} entries
 * @returns {{ valid: boolean, totalVerified: number, brokenAtIndex: number|null, tamperedSeqs: number[] }}
 */
function verifyAuditHashChain(entries) {
  const fnv1aHex = (str) => {
    let hash = 0x811c9dc5;
    for (let i = 0; i < str.length; i++) {
      hash ^= str.charCodeAt(i);
      hash = Math.imul(hash, 0x01000193);
    }
    return (hash >>> 0).toString(16).padStart(8, '0');
  };

  // Implement hash-chain ledger verification
}`,
        referenceSolution: `function verifyAuditHashChain(entries) {
  const fnv1aHex = (str) => {
    let hash = 0x811c9dc5;
    for (let i = 0; i < str.length; i++) {
      hash ^= str.charCodeAt(i);
      hash = Math.imul(hash, 0x01000193);
    }
    return (hash >>> 0).toString(16).padStart(8, '0');
  };

  const list = entries || [];
  const tamperedSeqs = [];
  let brokenAtIndex = null;

  for (let i = 0; i < list.length; i++) {
    const e = list[i];
    const expectedSeq = i === 0 ? 1 : list[i - 1].seq + 1;
    const expectedPrev = i === 0 ? 'GENESIS' : list[i - 1].entryHash;
    const canonical = \`\${e.seq}|\${e.prevHash}|\${e.actor}|\${e.action}|\${e.payloadHash}|\${e.timestamp}\`;
    const expectedHash = fnv1aHex(canonical);

    const isOk = e.seq === expectedSeq && e.prevHash === expectedPrev && e.entryHash === expectedHash;
    if (!isOk) {
      tamperedSeqs.push(e.seq);
      if (brokenAtIndex === null) brokenAtIndex = i;
    }
  }

  return {
    valid: tamperedSeqs.length === 0,
    totalVerified: list.length,
    brokenAtIndex,
    tamperedSeqs
  };
}`,
        hints: [
          'Verify all three conditions on every row: expected sequence number, expected <code>prevHash</code> matching the previous entry\'s stored <code>entryHash</code>, and recomputed digest matching <code>e.entryHash</code>.',
          'Continue scanning after the first failure so all tampered or broken-link sequence IDs appear in <code>tamperedSeqs</code> while keeping <code>brokenAtIndex</code> pinned to the first break.'
        ],
        tests: [
          {
            description: 'Validates intact 3-entry genesis-linked compliance ledger',
            input: [[
              { seq: 1, prevHash: 'GENESIS', actor: 'u1', action: 'CREATE', payloadHash: 'ph1', timestamp: '2026-11-01T00:00:00Z', entryHash: 'c68266de' },
              { seq: 2, prevHash: 'c68266de', actor: 'u2', action: 'APPROVE', payloadHash: 'ph2', timestamp: '2026-11-01T00:01:00Z', entryHash: 'b6c894ab' },
              { seq: 3, prevHash: 'b6c894ab', actor: 'u3', action: 'SETTLE', payloadHash: 'ph3', timestamp: '2026-11-01T00:02:00Z', entryHash: '0bb5376a' }
            ]],
            expected: {
              valid: true,
              totalVerified: 3,
              brokenAtIndex: null,
              tamperedSeqs: []
            }
          },
          {
            description: 'Pinpoints silent actor tampering in entry 2 even when downstream entry 3 prevHash still matches old hash',
            input: [[
              { seq: 1, prevHash: 'GENESIS', actor: 'u1', action: 'CREATE', payloadHash: 'ph1', timestamp: '2026-11-01T00:00:00Z', entryHash: 'c68266de' },
              { seq: 2, prevHash: 'c68266de', actor: 'ROGUE_ADMIN', action: 'APPROVE', payloadHash: 'ph2', timestamp: '2026-11-01T00:01:00Z', entryHash: 'b6c894ab' },
              { seq: 3, prevHash: 'b6c894ab', actor: 'u3', action: 'SETTLE', payloadHash: 'ph3', timestamp: '2026-11-01T00:02:00Z', entryHash: '0bb5376a' }
            ]],
            expected: {
              valid: false,
              totalVerified: 3,
              brokenAtIndex: 1,
              tamperedSeqs: [2]
            }
          },
          {
            description: 'Detects genesis tampering and sequence gap',
            input: [[
              { seq: 1, prevHash: 'FORGED', actor: 'u1', action: 'CREATE', payloadHash: 'ph1', timestamp: '2026-11-01T00:00:00Z', entryHash: 'c68266de' },
              { seq: 3, prevHash: 'c68266de', actor: 'u3', action: 'SETTLE', payloadHash: 'ph3', timestamp: '2026-11-01T00:02:00Z', entryHash: '0bb5376a' }
            ]],
            expected: {
              valid: false,
              totalVerified: 2,
              brokenAtIndex: 0,
              tamperedSeqs: [1, 3]
            }
          }
        ]
      },
      {
        id: 'mx-49',
        title: 'NexusTrade Dynamic Compliance Rule AST Evaluator',
        tier: 'Tier 6: Task Queues, Governance & Enterprise Compliance',
        difficulty: 'Expert',
        xp: 320,
        conceptExplanation: `<h4>Decoupling Regulatory Rules from Mendix <code>.mda</code> Deployments</h4>
<p>Hardcoding AML thresholds, sanctions countries, and desk notional limits inside Studio Pro microflow decision diamonds forces an entire CI/CD build and container restart every time Compliance adjusts a rule.</p>
<ul>
  <li><strong>Data-Driven Rule Engine (NexusTrade Core):</strong> Store declarative JSON Rule ASTs inside a cached Mendix <code>ComplianceRule</code> entity and evaluate incoming trades dynamically through a recursive AST interpreter supporting boolean combinators (<code>all</code>, <code>any</code>, <code>not</code>) and nested dot-path field predicates (<code>counterparty.country</code>).</li>
</ul>`,
        mendixRosetta: {
          title: 'Mendix Dynamic Rule AST Entity vs. Drools / JSONLogic Compliance Engines',
          explanation: 'Replacing brittle hardcoded microflow Decision splits with stored JSON boolean AST trees (all/any/not + field predicates) replicates JSONLogic / Drools rule engines in TypeScript and Java—enabling instant regulatory rule updates via Admin UI.'
        },
        interviewQuestion: {
          targetFirms: 'Goldman Sachs / JPMorgan Compliance Tech / NexusTrade Lead',
          question: 'Compliance officers need to deploy new multi-condition AML trade rules within 5 minutes without waiting for a Mendix Studio Pro release pipeline. How do you architect the rule engine safely without introducing arbitrary eval() code injection?',
          whatInterviewerExpects: 'Designing a constrained declarative JSON Rule AST (all/any/not combinators + allowlisted comparison operators + safe dot-path property lookup) validated at save-time and evaluated purely without script eval.',
          trapToAvoid: 'Suggesting Java Nashorn/GraalJS eval() or dynamic OQL execution of raw user strings.',
          modelAnswer: '<p>Model compliance rules as pure declarative JSON Abstract Syntax Trees stored in Mendix (for instance, recursive <code>all</code>, <code>any</code>, <code>not</code> combinators over typed leaf predicates <code>{ field, op, value }</code>) instead of executable expressions or <code>eval()</code>. Validate schemas and dot-paths at authoring time, cache active rules in memory/Redis, and run a pure recursive AST evaluator inside the compliance Java Action / BFF to score risk and trigger <code>AUTO_APPROVE</code>, <code>MANUAL_REVIEW</code>, or <code>BLOCKED_COMPLIANCE</code> deterministically.</p>'
        },
        beginnerGuide: "<h4>Replacing Hardcoded Microflow Decisions with a Dynamic Rule AST</h4>\n      <p>In a traditional Mendix app, every time regulators add a rule like <em>\"Block BUY orders &gt; $1M in High-Risk jurisdictions unless ComplianceApproved\"</em>, developers have to edit a microflow Decision diamond, commit to Git, build a new <code>.mda</code> package, and wait days for CAB deployment! A <strong>Declarative JSON Rule AST</strong> lets compliance officers store rules as safe data trees (<code>all</code> / <code>any</code> / <code>not</code> + field comparisons) that evaluate instantly without redeploying code!</p>\n      <h4>What Breaks With Naive Dynamic Rules?</h4>\n      <ul>\n        <li><strong><code>eval()</code> / Script Injection:</strong> Allowing admins to type raw JavaScript or Java expressions into a text box creates catastrophic Remote Code Execution!</li>\n        <li><strong>Prototype Pollution &amp; Null Crashes:</strong> Accessing nested fields like <code>counterparty.country</code> without safe traversal crashes on missing objects or leaks <code>__proto__</code>.</li>\n      </ul>\n      <h4>Step-by-Step Mental Model</h4>\n      <ol>\n        <li><strong>Evaluate Safe Leaf Predicates:</strong> Resolve dot-paths safely (<code>getPath(trade, node.field)</code>) and run strictly allowlisted operators (<code>eq</code>, <code>neq</code>, <code>gt</code>, <code>gte</code>, <code>lt</code>, <code>lte</code>, <code>in</code>, <code>contains</code>).</li>\n        <li><strong>Recurse Combinators:</strong> Evaluate <code>all</code> (every child true), <code>any</code> (some child true), and <code>not</code> (negated child).</li>\n        <li><strong>Aggregate Risk &amp; Decision:</strong> Sum risk scores of all triggered rules and map to <code>AUTO_APPROVE</code> (&lt; 40), <code>MANUAL_REVIEW</code> (40–79), or <code>BLOCKED_COMPLIANCE</code> (&gt;= 80)!</li>\n      </ol>",
        mendixComparison: {
          inMendix: "Replaces brittle hardcoded Studio Pro microflow <em>Decision</em> splits with a stored <code>RuleDefinition</code> JSON entity evaluated by a pure Java Action AST engine.",
          inFullStack: "Matches <strong>JSONLogic</strong> or <strong>Drools</strong> declarative rule engines running identically in TypeScript BFFs and Java backend validators.",
          mentalBridge: "<code>evaluateComplianceRules()</code> brings hot-reloadable, injection-proof regulatory compliance scoring to both Headless Mendix and React pre-trade previews."
        },
        realtimeExample: {
          title: "NexusTrade Real-Time Pre-Trade AML Rule AST Engine",
          scenario: "Compliance publishes a new sanctions rule targeting High-Risk countries OR notional > $1M without pre-clearance. Both the React pre-trade checker and the Mendix Java Action evaluate the exact same JSON AST deterministically.",
          code: "// Declarative JSON Rule AST (Zero eval()!)\nconst verdict = evaluateComplianceRules(\n  { notional: 1200000, counterparty: { country: 'CH', preCleared: false } },\n  [{\n    id: 'AML-01',\n    riskScore: 85,\n    condition: {\n      all: [\n        { field: 'notional', op: 'gt', value: 1000000 },\n        { not: { field: 'counterparty.preCleared', op: 'eq', value: true } }\n      ]\n    }\n  }]\n);\n// verdict => { decision: 'BLOCKED_COMPLIANCE', totalRiskScore: 85, triggeredRuleIds: ['AML-01'] }",
          walkthrough: "Notice how <code>evaluateComplianceRules()</code> evaluates nested <code>all</code>/<code>not</code> nodes and dot-path lookups safely in pure code—returning <code>BLOCKED_COMPLIANCE</code> immediately without deploying a single line of new microflow code."
        },
        interviewQuestions: [
          {
            targetFirms: "Goldman Sachs / JPMorgan Compliance Tech / NexusTrade Lead",
            question: "Compliance officers need to deploy new multi-condition AML trade rules within 5 minutes without waiting for a Mendix Studio Pro release pipeline. How do you architect the rule engine safely without introducing arbitrary eval() code injection?",
            whatInterviewerExpects: "Designing a constrained declarative JSON Rule AST (all/any/not combinators + allowlisted comparison operators + safe dot-path property lookup) validated at save-time and evaluated purely without script eval.",
            trapToAvoid: "Suggesting Java Nashorn/GraalJS eval() or dynamic OQL execution of raw user strings.",
            modelAnswer: "<p>Model compliance rules as pure declarative JSON Abstract Syntax Trees stored in Mendix (for instance, recursive <code>all</code>, <code>any</code>, <code>not</code> combinators over typed leaf predicates <code>{ field, op, value }</code>) instead of executable expressions or <code>eval()</code>. Validate schemas and dot-paths at authoring time, cache active rules in memory/Redis, and run a pure recursive AST evaluator inside the compliance Java Action / BFF to score risk and trigger <code>AUTO_APPROVE</code>, <code>MANUAL_REVIEW</code>, or <code>BLOCKED_COMPLIANCE</code> deterministically.</p>"
          },
          {
            targetFirms: "Goldman Sachs / JPMorgan / Adyen",
            question: "How do you safely validate and test a newly authored JSON Compliance Rule BEFORE activating it on live NexusTrade order flow?",
            whatInterviewerExpects: "Schema validation on save (allowlisted fields/ops, max AST depth), shadow-mode / historical backtesting against the last 7 days of trades to measure trigger volume, and four-eyes approval workflow with versioned AuditChain entries.",
            trapToAvoid: "Letting a single compliance user activate an untested rule straight into production blocking all trades.",
            modelAnswer: "<p>First, validate the JSON AST schema at save-time (valid field paths, operators, types, and bounded tree depth). Second, run the draft rule in <strong>shadow/dry-run mode</strong> against historical trades to preview how many orders it would block before go-live. Third, require four-eyes maker-checker approval and log every rule activation in the immutable hash-chained audit ledger.</p>"
          },
          {
            targetFirms: "Deloitte / Siemens",
            question: "Why must a TradeOrder's ComplianceAuditEntry store the exact RuleDefinition version/snapshot that evaluated it rather than just a foreign key to the live RuleDefinition?",
            whatInterviewerExpects: "Rules change dynamically over time; if regulators audit a trade from 6 months ago, you must know the exact rule AST active at trade time, not today's edited version.",
            trapToAvoid: "Linking historical audits only to a mutable RuleDefinition row.",
            modelAnswer: "<p>Because compliance rules update frequently, mutating a rule in-place would rewrite history when regulators inspect past decisions. Store immutable versioned <code>RuleDefinition</code> snapshots (or embed the evaluated rule version + hash inside the <code>AuditEntry</code>) so every past approval or block remains 100% reproducible.</p>"
          }
        ],
        problemStatement: `<p>Implement <code>evaluateComplianceRules(trade, rules)</code> to recursively evaluate declarative NexusTrade compliance rule ASTs and compute risk decisions.</p>
<h4>Parameters</h4>
<ul>
  <li><code>trade</code>: Nested trade JSON object (e.g., <code>{ amount: 250000, counterparty: { country: 'KY', tier: 'HIGH' }, flags: ['PEP'] }</code>).</li>
  <li><code>rules</code>: Array of <code>{ id: string, name: string, weight: number, condition: RuleNode }</code> where <code>RuleNode</code> is:
    <ul>
      <li><code>{ all: RuleNode[] }</code> (logical AND)</li>
      <li><code>{ any: RuleNode[] }</code> (logical OR)</li>
      <li><code>{ not: RuleNode }</code> (logical NOT)</li>
      <li>Leaf: <code>{ field: string, op: 'GT'|'GTE'|'LT'|'LTE'|'EQ'|'NEQ'|'IN'|'CONTAINS', value: any }</code></li>
    </ul>
  </li>
</ul>
<h4>Evaluation Rules</h4>
<ul>
  <li>Resolve dot-path fields safely (return <code>undefined</code> if any segment is missing).</li>
  <li><code>IN</code> checks <code>Array.isArray(cond.value) &amp;&amp; cond.value.includes(actual)</code>; <code>CONTAINS</code> checks <code>(Array.isArray(actual) || typeof actual === 'string') &amp;&amp; actual.includes(cond.value)</code>.</li>
  <li>Numeric inequalities (<code>GT</code>, <code>GTE</code>, <code>LT</code>, <code>LTE</code>) return <code>false</code> if <code>typeof actual !== 'number'</code>.</li>
  <li>Sum <code>rule.weight</code> across all triggered rules into <code>riskScore</code>, collecting <code>triggeredRuleIds</code> in rule input order.</li>
  <li><code>decision</code>: <code>riskScore === 0</code> &rarr; <code>'AUTO_APPROVE'</code>; <code>riskScore &lt; 50</code> &rarr; <code>'MANUAL_REVIEW'</code>; <code>riskScore &gt;= 50</code> &rarr; <code>'BLOCKED_COMPLIANCE'</code>.</li>
  <li>Return <code>{ approved: decision === 'AUTO_APPROVE', riskScore, decision, triggeredRuleIds }</code>.</li>
</ul>
<h4>Example</h4>
<pre><code>evaluateComplianceRules(
  { amount: 500000, counterparty: { country: 'IR' } },
  [{ id: 'R1', name: 'Sanctioned', weight: 80, condition: { all: [{ field: 'amount', op: 'GT', value: 10000 }, { field: 'counterparty.country', op: 'IN', value: ['IR', 'KP'] }] } }]
);
// { approved: false, riskScore: 80, decision: 'BLOCKED_COMPLIANCE', triggeredRuleIds: ['R1'] }</code></pre>`,
        functionName: 'evaluateComplianceRules',
        starterCode: `/**
 * Recursively evaluates declarative NexusTrade compliance rule ASTs against a Trade object.
 * @param {Object} trade
 * @param {Array<{ id: string, name: string, weight: number, condition: Object }>} rules
 * @returns {{ approved: boolean, riskScore: number, decision: string, triggeredRuleIds: string[] }}
 */
function evaluateComplianceRules(trade, rules) {
  // Implement dot-path lookup and recursive compliance AST evaluator
}`,
        referenceSolution: `function evaluateComplianceRules(trade, rules) {
  const getPath = (obj, path) => {
    const parts = (path || '').split('.');
    let curr = obj;
    for (const part of parts) {
      if (curr === null || curr === undefined || typeof curr !== 'object') return undefined;
      curr = curr[part];
    }
    return curr;
  };

  const evalNode = (node) => {
    if (!node) return false;
    if (Array.isArray(node.all)) return node.all.every(evalNode);
    if (Array.isArray(node.any)) return node.any.some(evalNode);
    if (node.not !== undefined) return !evalNode(node.not);

    const actual = getPath(trade, node.field);
    const target = node.value;
    switch (node.op) {
      case 'GT': return typeof actual === 'number' && actual > target;
      case 'GTE': return typeof actual === 'number' && actual >= target;
      case 'LT': return typeof actual === 'number' && actual < target;
      case 'LTE': return typeof actual === 'number' && actual <= target;
      case 'EQ': return actual === target;
      case 'NEQ': return actual !== target;
      case 'IN': return Array.isArray(target) && target.includes(actual);
      case 'CONTAINS': return (Array.isArray(actual) || typeof actual === 'string') && actual.includes(target);
      default: return false;
    }
  };

  let riskScore = 0;
  const triggeredRuleIds = [];

  for (const rule of rules || []) {
    if (evalNode(rule.condition)) {
      riskScore += rule.weight;
      triggeredRuleIds.push(rule.id);
    }
  }

  let decision = 'AUTO_APPROVE';
  if (riskScore >= 50) decision = 'BLOCKED_COMPLIANCE';
  else if (riskScore > 0) decision = 'MANUAL_REVIEW';

  return {
    approved: decision === 'AUTO_APPROVE',
    riskScore,
    decision,
    triggeredRuleIds
  };
}`,
        hints: [
          'Implement <code>getPath(obj, dotPath)</code> safely by checking <code>curr === null || curr === undefined || typeof curr !== \'object\'</code> at every segment.',
          'Check composite combinators (<code>all</code>, <code>any</code>, <code>not</code>) before switching on leaf predicate <code>op</code>.'
        ],
        tests: [
          {
            description: 'Evaluates nested ALL/ANY/NOT rule ASTs and returns BLOCKED_COMPLIANCE when score >= 50',
            input: [
              {
                amount: 250000,
                currency: 'USD',
                counterparty: { country: 'KY', kycVerified: false },
                flags: ['OFFSHORE', 'WIRE']
              },
              [
                {
                  id: 'AML-01',
                  name: 'High-value unverified offshore',
                  weight: 40,
                  condition: {
                    all: [
                      { field: 'amount', op: 'GTE', value: 100000 },
                      { field: 'flags', op: 'CONTAINS', value: 'OFFSHORE' },
                      { not: { field: 'counterparty.kycVerified', op: 'EQ', value: true } }
                    ]
                  }
                },
                {
                  id: 'AML-02',
                  name: 'High-risk jurisdiction',
                  weight: 25,
                  condition: {
                    any: [
                      { field: 'counterparty.country', op: 'IN', value: ['KY', 'VG'] },
                      { field: 'currency', op: 'EQ', value: 'XMR' }
                    ]
                  }
                }
              ]
            ],
            expected: {
              approved: false,
              riskScore: 65,
              decision: 'BLOCKED_COMPLIANCE',
              triggeredRuleIds: ['AML-01', 'AML-02']
            }
          },
          {
            description: 'Routes moderate risk score (< 50) to MANUAL_REVIEW',
            input: [
              { amount: 15000, counterparty: { country: 'US', kycVerified: true }, flags: ['OFFSHORE'] },
              [
                { id: 'AML-01', name: 'Offshore tag', weight: 20, condition: { field: 'flags', op: 'CONTAINS', value: 'OFFSHORE' } }
              ]
            ],
            expected: {
              approved: false,
              riskScore: 20,
              decision: 'MANUAL_REVIEW',
              triggeredRuleIds: ['AML-01']
            }
          },
          {
            description: 'Returns AUTO_APPROVE safely even when optional nested paths are missing',
            input: [
              { amount: 500 },
              [
                { id: 'AML-03', name: 'Missing path check', weight: 60, condition: { field: 'counterparty.country', op: 'EQ', value: 'IR' } }
              ]
            ],
            expected: {
              approved: true,
              riskScore: 0,
              decision: 'AUTO_APPROVE',
              triggeredRuleIds: []
            }
          }
        ]
      },
      {
        id: 'mx-50',
        title: 'Enterprise Mendix + React Architecture Readiness & Bottleneck Gatekeeper',
        tier: 'Tier 6: Task Queues, Governance & Enterprise Compliance',
        difficulty: 'Expert',
        xp: 350,
        conceptExplanation: `<h4>Automated Production Architecture Gatekeeping for Decoupled Mendix Platforms</h4>
<p>Before promoting a decoupled enterprise system like <strong>NexusTrade Enterprise</strong> (Headless Mendix Core + React 18 Pluggable Widgets + BFF) to production, Principal Architects run an automated governance checklist separating <em>hard security/compliance blockers</em> from <em>scored performance &amp; reliability risks</em>:</p>
<ul>
  <li><strong>Zero-Tolerance Blockers:</strong> Unauthenticated custom RequestHandlers, Row-Level Security bypasses, string-concatenated XPath injection vectors, or broken immutable audit hash chains force <code>BLOCKED</code> status regardless of performance scores.</li>
  <li><strong>Weighted Readiness Scoring:</strong> N+1 loop violations, Pluggable Widget listener leaks, missing Transactional Outbox durability, and breaking DDL migrations deduct points—requiring a minimum score of <code>85</code> with zero blockers for <code>PRODUCTION_READY</code> certification.</li>
</ul>`,
        mendixRosetta: {
          title: 'Principal Mendix Architecture Gate vs. Enterprise Production Readiness Reviews (PRR)',
          explanation: 'Encoding security blockers (RequestHandler auth, RLS, XPath parameterization, Audit hash-chains) and performance budgets (N+1 elimination, widget cleanup, Outbox, Expand-Contract DDL) into an automated gatekeeper implements the same CI/CD Production Readiness Review checks used across Tier-1 global banks.'
        },
        interviewQuestion: {
          targetFirms: 'Global Principal Architect / JPMorgan / Siemens / Emirates NBD',
          question: 'Before signing off Go-Live for NexusTrade (a decoupled Headless Mendix + React 18 Pluggable Widget + BFF platform), what are your non-negotiable Go/No-Go production readiness criteria across security, data consistency, and frontend runtime?',
          whatInterviewerExpects: 'Synthesizing the full Track 6 blueprint: zero unauthenticated RequestHandlers or raw concatenated XPath, multi-tenant RLS across associations, ACID Transactional Outbox + Idempotent webhooks + verified Audit hash chains, zero N+1 loops + bounded Task Queues, virtualized Pluggable Widgets with subscription cleanup, and Expand-and-Contract zero-downtime DDL.',
          trapToAvoid: 'Focusing solely on UI smoke tests or unit test coverage percentages while ignoring runtime concurrency, security ACLs, and DDL compatibility.',
          modelAnswer: '<p>A Go-Live sign-off enforces hard security/compliance gates first: 100% authenticated RequestHandlers, verified multi-tenant RLS across root queries and associations, parameterized XPath/OQL only, and an unbroken tamper-evident Audit hash chain. Next come data integrity and resilience: ACID Transactional Outbox for downstream events, idempotency keys + circuit breakers on external calls, and Expand-and-Contract DDL verification. Finally, performance gates require zero N+1 query loops in runtime telemetry, bounded Task Queue concurrency, and verified Pluggable Widget virtualization and subscription teardown.</p>'
        },
        beginnerGuide: "<h4>What Is an Enterprise Production Readiness Gate?</h4>\n      <p>Building features is only half the job of a Senior Decoupled Architect. Before signing off Go-Live for an institutional platform like <strong>NexusTrade</strong>, you run an automated <strong>Architecture Readiness Gate</strong> separating non-negotiable <em>Security/Integrity Blockers</em> from <em>Performance/Resilience Warnings</em>!</p>\n      <h4>What Breaks When Teams Ship Without Automated Readiness Gates?</h4>\n      <ul>\n        <li><strong>Security &amp; Audit Gaps Reach Prod:</strong> One unauthenticated RequestHandler, one raw concatenated XPath query, or one broken audit hash-chain fails regulatory audits immediately!</li>\n        <li><strong>Death by a Thousand Performance Cuts:</strong> Shipping with N+1 loops, missing widget subscription cleanups, or breaking Blue-Green DDL warnings degrades production under market-open load.</li>\n      </ul>\n      <h4>Step-by-Step Mental Model</h4>\n      <ol>\n        <li><strong>Collect Hard Blockers:</strong> Unauthenticated RequestHandlers, RLS bypasses, raw concatenated XPath queries, and unverified audit hash-chains force <code>status = \"BLOCKED\"</code> and <code>score = 0</code>!</li>\n        <li><strong>Collect Operational Warnings &amp; Penalize Score:</strong> N+1 violations (-15), widget cleanup coverage &lt; 95% (-10), disabled Outbox (-15), and unsafe schema changes (-20) deduct from <code>100</code>.</li>\n        <li><strong>Render Final Go/No-Go Status:</strong> Zero blockers with <code>score &gt;= 85</code> earns <code>READY</code>; zero blockers with <code>score &lt; 85</code> yields <code>CONDITIONAL</code>; any blocker forces <code>BLOCKED</code>!</li>\n      </ol>",
        mendixComparison: {
          inMendix: "Combines Mendix Studio Pro Consistency Checks, Quality &amp; Security Management (QSM) / ACR audits, and custom Model SDK CI gates into an automated release check.",
          inFullStack: "Mirrors automated <strong>Production Readiness Reviews (PRR)</strong> in Tier-1 tech/finance organizations integrating SAST, schema linters, APM baselines, and React bundle/memory audits into CI/CD.",
          mentalBridge: "<code>evaluateArchitectureGate()</code> codifies every lesson across Units <code>mx-01</code> to <code>mx-49</code> into one automated Principal Architect Go/No-Go gate."
        },
        realtimeExample: {
          title: "NexusTrade Automated CI/CD Production Go/No-Go Gatekeeper",
          scenario: "Before promoting NexusTrade Release v2.4 to production Kubernetes clusters, GitHub Actions aggregates security scan telemetry, APM N+1 counts, Pluggable Widget cleanup coverage, Outbox status, and Audit hash-chain checks.",
          code: "// Automated Production Readiness Review (PRR) Gate\nconst gate = evaluateArchitectureGate({\n  hasUnauthenticatedRequestHandler: false,\n  hasRlsBypass: false,\n  rawConcatXPathCount: 0,\n  nPlusOneViolations: 0,\n  widgetUnsubscribeCoveragePct: 98,\n  outboxEnabled: true,\n  auditChainVerified: true,\n  zeroDowntimeSchemaSafe: true\n});\n// gate => { status: 'READY', score: 100, blockers: [], warnings: [] }",
          walkthrough: "Notice the strict severity hierarchy: any security or audit-chain blocker immediately forces <code>status: \"BLOCKED\"</code> and <code>score: 0</code>—you can never compensate for a security hole with good widget cleanup coverage!"
        },
        interviewQuestions: [
          {
            targetFirms: "Global Principal Architect / JPMorgan / Siemens / Emirates NBD",
            question: "Before signing off Go-Live for NexusTrade (a decoupled Headless Mendix + React 18 Pluggable Widget + BFF platform), what are your non-negotiable Go/No-Go production readiness criteria across security, data consistency, and frontend runtime?",
            whatInterviewerExpects: "Synthesizing the full Track 6 blueprint: zero unauthenticated RequestHandlers or raw concatenated XPath, multi-tenant RLS across associations, ACID Transactional Outbox + Idempotent webhooks + verified Audit hash chains, zero N+1 loops + bounded Task Queues, virtualized Pluggable Widgets with subscription cleanup, and Expand-and-Contract zero-downtime DDL.",
            trapToAvoid: "Focusing solely on UI smoke tests or unit test coverage percentages while ignoring runtime concurrency, security ACLs, and DDL compatibility.",
            modelAnswer: "<p>A Go-Live sign-off enforces hard security/compliance gates first: 100% authenticated RequestHandlers, verified multi-tenant RLS across root queries and associations, parameterized XPath/OQL only, and an unbroken tamper-evident Audit hash chain. Next come data integrity and resilience: ACID Transactional Outbox for downstream events, idempotency keys + circuit breakers on external calls, and Expand-and-Contract DDL verification. Finally, performance gates require zero N+1 query loops in runtime telemetry, bounded Task Queue concurrency, and verified Pluggable Widget virtualization and subscription teardown.</p>"
          },
          {
            targetFirms: "JPMorgan / Goldman Sachs / Principal Architect Panel",
            question: "If NexusTrade passes the automated readiness gate with status: READY (score 100), what live Day-2 observability signals and runbooks must STILL be active on launch day?",
            whatInterviewerExpects: "OpenTelemetry/APM P95 latency & DB pool saturation alerts, Dead-Letter Queue depth alarms on Outbox/Task Queues, Circuit Breaker state-change metrics, and tested Blue-Green rollback / feature-flag kill switches.",
            trapToAvoid: "Treating pre-release CI gates as sufficient without live production SLO alerting and rollback plans.",
            modelAnswer: "<p>A pre-release gate proves design readiness, not live traffic behavior. On Day 1 in production we wire: (1) P95 latency &amp; PostgreSQL connection-pool saturation alerts; (2) Outbox/Task Queue DLQ depth and age alarms; (3) Circuit Breaker transition telemetry; and (4) tested feature-flag kill switches and backward-compatible Blue-Green rollback procedures.</p>"
          },
          {
            targetFirms: "Siemens / Deloitte / Capgemini",
            question: "When decoupling a large legacy Mendix monolith into React + Headless Mendix OData + BFF, how do you sequence the migration using the Strangler Fig pattern rather than a risky \"big bang\" rewrite?",
            whatInterviewerExpects: "Keep Mendix as the system of record initially; expose clean OData v4 / Outbox contracts behind a BFF; migrate high-UX/high-concurrency screens (like the 100k-row Compliance Grid) to React first while legacy admin screens stay in Mendix until phased out.",
            trapToAvoid: "Proposing a 12-month freeze to rewrite everything from scratch before shipping any decoupled value.",
            modelAnswer: "<p>Use the <strong>Strangler Fig</strong> pattern: keep Mendix as your ACID compliance domain core first, introduce a BFF + Published OData v4 + Transactional Outbox boundary, and migrate the highest-value user surfaces (such as the virtualized React 18 Compliance Workbench) incrementally while legacy back-office screens continue running safely in Mendix.</p>"
          }
        ],
        problemStatement: `<p>Implement <code>evaluateArchitectureGate(systemReport)</code> to compute final production readiness status, numerical score, blockers, and warnings for NexusTrade Enterprise.</p>
<h4>Input Shape</h4>
<pre><code>{
  hasUnauthenticatedRequestHandler: boolean,
  hasRlsBypass: boolean,
  nPlusOneViolations: number,
  rawConcatXPathCount: number,
  widgetUnsubscribeCoveragePct: number,
  outboxEnabled: boolean,
  auditChainVerified: boolean,
  zeroDowntimeSchemaSafe: boolean
}</code></pre>
<h4>Rules</h4>
<ul>
  <li><strong>Hard Blockers</strong> (collect in exact order below):
    <ul>
      <li><code>hasUnauthenticatedRequestHandler</code> &rarr; <code>'SEC_UNAUTH_REQUEST_HANDLER'</code></li>
      <li><code>hasRlsBypass</code> &rarr; <code>'SEC_RLS_BYPASS'</code></li>
      <li><code>rawConcatXPathCount &gt; 0</code> &rarr; <code>'SEC_XPATH_INJECTION_RISK'</code></li>
      <li><code>!auditChainVerified</code> &rarr; <code>'COMP_BROKEN_AUDIT_CHAIN'</code></li>
    </ul>
  </li>
  <li><strong>Warnings</strong> (collect in exact order below):
    <ul>
      <li><code>nPlusOneViolations &gt; 0</code> &rarr; <code>'PERF_N_PLUS_ONE_DETECTED'</code></li>
      <li><code>widgetUnsubscribeCoveragePct &lt; 95</code> &rarr; <code>'WIDGET_MEMORY_LEAK_RISK'</code></li>
      <li><code>!outboxEnabled</code> &rarr; <code>'API_DUAL_WRITE_RISK'</code></li>
      <li><code>!zeroDowntimeSchemaSafe</code> &rarr; <code>'OPS_BREAKING_SCHEMA_CHANGE'</code></li>
    </ul>
  </li>
  <li><strong>Score Calculation</strong> (start at <code>100</code>, clamp minimum at <code>0</code>):
    <ul>
      <li>Subtract <code>Math.min(30, nPlusOneViolations * 10)</code></li>
      <li>Subtract <code>20</code> if <code>widgetUnsubscribeCoveragePct &lt; 95</code></li>
      <li>Subtract <code>15</code> if <code>!outboxEnabled</code></li>
      <li>Subtract <code>15</code> if <code>!zeroDowntimeSchemaSafe</code></li>
      <li>Subtract <code>20</code> if <code>blockers.length &gt; 0</code></li>
    </ul>
  </li>
  <li><strong>Status</strong>: <code>blockers.length &gt; 0</code> &rarr; <code>'BLOCKED'</code>; else if <code>score &gt;= 85</code> &rarr; <code>'PRODUCTION_READY'</code>; else <code>'CONDITIONAL'</code>.</li>
  <li>Return <code>{ status, score, blockers, warnings }</code>.</li>
</ul>
<h4>Example</h4>
<pre><code>evaluateArchitectureGate({
  hasUnauthenticatedRequestHandler: false,
  hasRlsBypass: false,
  nPlusOneViolations: 0,
  rawConcatXPathCount: 0,
  widgetUnsubscribeCoveragePct: 100,
  outboxEnabled: true,
  auditChainVerified: true,
  zeroDowntimeSchemaSafe: true
});
// { status: 'PRODUCTION_READY', score: 100, blockers: [], warnings: [] }</code></pre>`,
        functionName: 'evaluateArchitectureGate',
        starterCode: `/**
 * Evaluates full-stack Mendix + React architecture readiness gates for production deployment.
 * @param {Object} systemReport
 * @returns {{ status: 'PRODUCTION_READY'|'CONDITIONAL'|'BLOCKED', score: number, blockers: string[], warnings: string[] }}
 */
function evaluateArchitectureGate(systemReport) {
  // Implement production readiness gatekeeper
}`,
        referenceSolution: `function evaluateArchitectureGate(systemReport) {
  const r = systemReport || {};
  const blockers = [];
  const warnings = [];

  if (r.hasUnauthenticatedRequestHandler) blockers.push('SEC_UNAUTH_REQUEST_HANDLER');
  if (r.hasRlsBypass) blockers.push('SEC_RLS_BYPASS');
  if ((r.rawConcatXPathCount || 0) > 0) blockers.push('SEC_XPATH_INJECTION_RISK');
  if (!r.auditChainVerified) blockers.push('COMP_BROKEN_AUDIT_CHAIN');

  if ((r.nPlusOneViolations || 0) > 0) warnings.push('PERF_N_PLUS_ONE_DETECTED');
  if ((r.widgetUnsubscribeCoveragePct ?? 0) < 95) warnings.push('WIDGET_MEMORY_LEAK_RISK');
  if (!r.outboxEnabled) warnings.push('API_DUAL_WRITE_RISK');
  if (!r.zeroDowntimeSchemaSafe) warnings.push('OPS_BREAKING_SCHEMA_CHANGE');

  let score = 100;
  score -= Math.min(30, Math.max(0, r.nPlusOneViolations || 0) * 10);
  if ((r.widgetUnsubscribeCoveragePct ?? 0) < 95) score -= 20;
  if (!r.outboxEnabled) score -= 15;
  if (!r.zeroDowntimeSchemaSafe) score -= 15;
  if (blockers.length > 0) score -= 20;
  score = Math.max(0, score);

  let status = 'CONDITIONAL';
  if (blockers.length > 0) status = 'BLOCKED';
  else if (score >= 85) status = 'PRODUCTION_READY';

  return {
    status,
    score,
    blockers,
    warnings
  };
}`,
        hints: [
          'Evaluate hard blockers independently from warnings—a single security blocker always forces <code>status: \'BLOCKED\'</code> even if score stays at <code>80</code>.',
          'Cap the <code>nPlusOneViolations</code> penalty at <code>30</code> and floor the final <code>score</code> at <code>0</code>.'
        ],
        tests: [
          {
            description: 'Certifies PRODUCTION_READY at 100 when all security, integrity, and scale checks pass',
            input: [{
              hasUnauthenticatedRequestHandler: false,
              hasRlsBypass: false,
              nPlusOneViolations: 0,
              rawConcatXPathCount: 0,
              widgetUnsubscribeCoveragePct: 100,
              outboxEnabled: true,
              auditChainVerified: true,
              zeroDowntimeSchemaSafe: true
            }],
            expected: {
              status: 'PRODUCTION_READY',
              score: 100,
              blockers: [],
              warnings: []
            }
          },
          {
            description: 'Certifies PRODUCTION_READY at boundary score 85 with single outbox warning',
            input: [{
              hasUnauthenticatedRequestHandler: false,
              hasRlsBypass: false,
              nPlusOneViolations: 0,
              rawConcatXPathCount: 0,
              widgetUnsubscribeCoveragePct: 98,
              outboxEnabled: false,
              auditChainVerified: true,
              zeroDowntimeSchemaSafe: true
            }],
            expected: {
              status: 'PRODUCTION_READY',
              score: 85,
              blockers: [],
              warnings: ['API_DUAL_WRITE_RISK']
            }
          },
          {
            description: 'Returns CONDITIONAL when zero blockers exist but warnings drop score below 85',
            input: [{
              hasUnauthenticatedRequestHandler: false,
              hasRlsBypass: false,
              nPlusOneViolations: 2,
              rawConcatXPathCount: 0,
              widgetUnsubscribeCoveragePct: 90,
              outboxEnabled: true,
              auditChainVerified: true,
              zeroDowntimeSchemaSafe: true
            }],
            expected: {
              status: 'CONDITIONAL',
              score: 60,
              blockers: [],
              warnings: ['PERF_N_PLUS_ONE_DETECTED', 'WIDGET_MEMORY_LEAK_RISK']
            }
          },
          {
            description: 'Forces BLOCKED when security or audit chain blockers exist',
            input: [{
              hasUnauthenticatedRequestHandler: true,
              hasRlsBypass: false,
              nPlusOneViolations: 5,
              rawConcatXPathCount: 2,
              widgetUnsubscribeCoveragePct: 80,
              outboxEnabled: false,
              auditChainVerified: false,
              zeroDowntimeSchemaSafe: false
            }],
            expected: {
              status: 'BLOCKED',
              score: 0,
              blockers: [
                'SEC_UNAUTH_REQUEST_HANDLER',
                'SEC_XPATH_INJECTION_RISK',
                'COMP_BROKEN_AUDIT_CHAIN'
              ],
              warnings: [
                'PERF_N_PLUS_ONE_DETECTED',
                'WIDGET_MEMORY_LEAK_RISK',
                'API_DUAL_WRITE_RISK',
                'OPS_BREAKING_SCHEMA_CHANGE'
              ]
            }
          }
        ]
      }
    ]
  };

  if (typeof window !== 'undefined') {
    window.TRACK_DATA['track-mendix'] = trackData;
  } else {
    root.TRACK_DATA['track-mendix'] = trackData;
  }
})();
