/**
 * Dataford Full-Stack Enterprise Academy
 * Track 4: Data Storage, Relational Modeling & Caching (50 Units + Capstone 4)
 * Author: Senior Data Storage & Security Architect
 */
window.TRACK_DATA = window.TRACK_DATA || {};

window.TRACK_DATA['track-storage'] = {
  id: 'track-storage',
  title: 'Track 4: Data Storage, Relational Modeling & Caching',
  description: 'PostgreSQL Internals, MVCC, WAL, B-Tree Indexes, Prisma ORM, ACID Row Locks, Redis Caching, Sharding & GDPR Compliance',
  capstone: {
    id: 'capstone-4',
    title: 'Capstone 4: PostgreSQL ACID Ledger & Redis Cache',
    project: 'NexusTrade Enterprise',
    subtitle: 'Double-Entry Multi-Currency Clearing Ledger with Pessimistic Row Locks, Transactional Outbox & Single-Flight Redis Cache',
    overview: 'Architect and implement the core persistence and caching layer for NexusTrade Enterprise. The system processes high-frequency institutional equity settlements where every rupee/cent is tracked in an immutable double-entry ledger, protected against concurrent double-spends via deterministic SELECT FOR UPDATE row-lock ordering, decoupled event emission via a Transactional Outbox, and sub-millisecond portfolio reads backed by a stampede-proof Redis Cache-Aside layer.',
    architectureDiagram: [
      'flowchart TD',
      '    CLIENT["Next.js 15 / React 18 Institutional Dashboard"] -->|HTTPS + Idempotency-Key| GW["API Settlement Gateway"]',
      '    GW -->|1. Read Portfolio Balance| REDIS[("Redis Cluster (Cache-Aside + Single-Flight Lock)")]',
      '    REDIS -->|Cache Miss / Lease| GW',
      '    GW -->|2. BEGIN; SELECT FOR UPDATE ORDER BY account_id ASC| PG[("PostgreSQL Primary (8KB Heap + WAL + MVCC)")]',
      '    PG -->|3. Insert Debit + Credit Entries + Outbox Event| OUTBOX["outbox_events Table (Same ACID Tx)"]',
      '    OUTBOX -->|4. Polling / Debezium CDC| RELAY["Idempotent Event Relay"]',
      '    RELAY -->|5. DEL / Invalidate Cache + Emit Settlement| REDIS',
      '    PG -->|Async Streaming WAL Replication| REPLICA[("PostgreSQL Read Replica (Session LSN Guard)")]'
    ].join('\n'),
    steps: [
      {
        step: 1,
        title: 'Double-Entry Ledger Schema & Fixed-Point Cents Modeling',
        description: 'Design normalized tables (`accounts`, `journal_entries`, `ledger_postings`, `idempotency_keys`) storing all monetary quantities as 64-bit integer minor units (paise/cents) with CHECK constraints and partial unique indexes for soft-deleted accounts.',
        deliverables: ['Prisma/SQL DDL migration using Expand-and-Contract', 'Zero floating-point currency drift guarantee']
      },
      {
        step: 2,
        title: 'Deterministic Row-Lock Ordering & Deadlock Elimination',
        description: 'Wrap multi-account transfers in `BEGIN ... COMMIT` transactions that sort lock target `account_id` values lexicographically before executing `SELECT ... FROM accounts WHERE id = ANY($1) ORDER BY id FOR UPDATE`, preventing AB-BA circular wait deadlocks.',
        deliverables: ['Deadlock-free transfer engine', 'OCC version check fallback for optimistic UI edits']
      },
      {
        step: 3,
        title: 'PostgreSQL Indexing & Query Plan Hardening',
        description: 'Provision composite leftmost-prefix B-Tree indexes `(account_id, created_at DESC) INCLUDE (amount_cents, direction)` to enable Index-Only Scans over hot ledger histories and GIN indexes on JSONB trade metadata.',
        deliverables: ['EXPLAIN (ANALYZE, BUFFERS) verification report', 'Zero sequential scans on >100k row tables']
      },
      {
        step: 4,
        title: 'Transactional Outbox & Idempotency Enforcement',
        description: 'Persist an `idempotency_keys` record and an `outbox_events` row inside the exact same ACID PostgreSQL transaction as the ledger postings so retries never double-charge and downstream Kafka/Redis invalidations are at-least-once reliable.',
        deliverables: ['Atomic commit of postings + outbox', 'Idempotent consumer deduplication']
      },
      {
        step: 5,
        title: 'Stampede-Proof Redis Cache-Aside & Session LSN Read Routing',
        description: 'Implement Redis caching with single-flight request coalescing + probabilistic early expiration (XFetch) to survive hot-key TTL expirations, plus LSN read-your-own-writes routing to read replicas.',
        deliverables: ['Single-flight Redis read wrapper', 'Replication lag-aware read routing']
      },
      {
        step: 6,
        title: 'GDPR Crypto-Shredding & Immutable Audit Compliance',
        description: 'Encrypt PII attributes on ledger KYC profiles using per-user Data Encryption Keys (DEKs) stored in an isolated keyring so GDPR Article 17 erasure shreds the DEK without breaking immutable financial ledger checksums.',
        deliverables: ['Crypto-shredding key vault workflow', 'Intact double-entry balance audit post-erasure']
      }
    ],
    acceptanceCriteria: [
      'Sum of all DEBIT postings equals sum of all CREDIT postings across every committed journal entry (zero orphaned half-transfers).',
      'Concurrent opposing transfers (A -> B and B -> A) complete with zero deadlocks under deterministic sorted lock acquisition.',
      'Replaying an identical Idempotency-Key returns the cached settlement receipt without re-mutating balances.',
      'Cache miss storms (1,000 concurrent reads on expired key) trigger exactly 1 primary database read via single-flight coalescing.',
      'GDPR erasure of a user renders PII unrecoverable (`[CRYPTO_SHREDDED]`) while preserving historical ledger totals.'
    ],
    mendixMigrationBridge: 'Replaces monolithic Mendix Microflow Object Commits and N+1 Association Retrieves with explicit PostgreSQL ACID boundaries, deterministic lock ordering, and Redis cache invalidation—eliminating Mendix Runtime database pool exhaustion under concurrent institutional load.'
  },
  challenges: [
    // =========================================================================
    // TIER 1: RELATIONAL FOUNDATIONS & NORMALIZATION (Units 1-8)
    // =========================================================================
    {
      id: 'storage-01',
      title: '1NF/2NF/3NF Normalization Validator',
      tier: 'Tier 1: Relational Foundations & Normalization',
      difficulty: 'Beginner',
      xp: 100,
      conceptExplanation: `<h4>First-Principles Relational Theory &amp; Functional Dependencies</h4>
<p>Normalization eliminates update, insertion, and deletion anomalies by decomposing tables according to <strong>Functional Dependencies (FDs)</strong> of the form <code>X → Y</code> (attribute set <code>X</code> uniquely determines <code>Y</code>).</p>
<ul>
  <li><strong>1NF (First Normal Form):</strong> Every cell must hold a single atomic scalar value—no nested arrays, CSV strings (<code>"AAPL,MSFT"</code>), or repeating attribute groups.</li>
  <li><strong>2NF (Second Normal Form):</strong> Must satisfy 1NF, and every non-prime attribute must depend on the <em>entire</em> candidate key—no <strong>partial dependencies</strong> where a proper subset of a composite primary key determines a non-key column.</li>
  <li><strong>3NF (Third Normal Form):</strong> Must satisfy 2NF, and no non-prime attribute may depend transitively on a key via another non-prime attribute (<code>Key → A → B</code> where <code>A</code> is non-prime).</li>
</ul>`,
      mendixRosetta: {
        title: 'Mendix Equivalent: Domain Model Normalization vs Denormalized Entities',
        explanation: 'In Mendix Studio Pro, beginners often stuff comma-separated tags into one String attribute (violating 1NF) or copy CustomerCity onto an OrderLine entity (violating 3NF). Using proper 1-* Associations between Order, OrderLine, and Customer enforces 3NF structurally in the Domain Model.'
      },
      interviewQuestion: {
        targetFirms: 'Amazon, Flipkart, Razorpay, Goldman Sachs GCC',
        question: 'When should you intentionally denormalize a 3NF PostgreSQL schema in an enterprise financial or e-commerce system?',
        whatInterviewerExpects: 'Understanding of OLTP write anomalies vs OLAP/read-heavy join latency, snapshot immutability (e.g., invoice unit price at checkout time), and controlled synchronization mechanisms.',
        trapToAvoid: 'Saying "always normalize to 3NF" or "denormalize everywhere for speed" without distinguishing historical snapshots from redundant mutable copies.',
        modelAnswer: '<p>We keep authoritative transactional state in 3NF to prevent update anomalies, and selectively denormalize in two cases: (1) <strong>Temporal Snapshots</strong> like <code>order_items.unit_price_cents</code> so future catalog price changes never rewrite historical invoices (not actually a 3NF violation because price depends on <code>order_id</code> at purchase time), and (2) <strong>Materialized Read Projections</strong> or pre-aggregated counters updated asynchronously via triggers or outbox events when multi-way joins violate p99 read SLAs.</p>'
      },
      beginnerGuide: `<h4>Why Normalization Exists (And What Breaks Without It)</h4>
<p>Imagine storing an entire e-commerce order inside one giant spreadsheet-like table where each row repeats the customer's city, the product's name, and a comma-separated list of tags like <code>"vip,rush"</code>. That convenience quickly creates three classic database bugs called <strong>data anomalies</strong>:</p>
<ul>
  <li><strong>Update Anomaly:</strong> If Warehouse W1 moves from Mumbai to Pune, you must update 50,000 order rows. Miss one row and your database contradicts itself!</li>
  <li><strong>Insertion Anomaly:</strong> You cannot register a brand-new warehouse in the system until at least one order ships from it (because <code>order_id</code> is part of the primary key and cannot be <code>NULL</code>).</li>
  <li><strong>Deletion Anomaly:</strong> Deleting the last order from Warehouse W1 accidentally wipes out your only record that Warehouse W1 ever existed.</li>
</ul>
<h4>Step-by-Step Mental Model: 1NF → 2NF → 3NF</h4>
<p>Normalization fixes this by testing <strong>Functional Dependencies (FDs)</strong>—rules written <code>X → Y</code> meaning "knowing <code>X</code> uniquely tells you <code>Y</code>":</p>
<ol>
  <li><strong>1NF (First Normal Form — Atomic Cells):</strong> Every column holds one single indivisible value. Never store arrays or CSV strings like <code>"AAPL,MSFT"</code> in a relational column if you need to query or join individual items.</li>
  <li><strong>2NF (Second Normal Form — Full Key Dependency):</strong> If your primary key is a <em>composite key</em> like <code>(order_id, product_id)</code>, every other column must depend on <em>both</em> parts together. A column like <code>product_name</code> depends only on <code>product_id</code> (a <strong>partial dependency</strong>), so move it to a <code>products</code> table!</li>
  <li><strong>3NF (Third Normal Form — No Hidden Chains):</strong> No non-key column may depend on another non-key column (a <strong>transitive dependency</strong> like <code>order_id → warehouse_id → warehouse_city</code>). Move <code>warehouse_city</code> into a <code>warehouses</code> table.</li>
</ol>`,
      mendixComparison: {
        inMendix: "In Mendix Studio Pro, beginners sometimes put comma-separated tags into one String attribute (violating 1NF) or copy <code>CustomerCity</code> directly onto an <code>OrderLine</code> entity (violating 3NF). Defining normalized Entities connected by <code>1-*</code> Associations (<code>Order → OrderLine ← Product</code>) enforces 3NF visually in the Domain Model.",
        inFullStack: "In PostgreSQL and Prisma, you enforce 1NF/2NF/3NF explicitly via separate DDL tables, scalar column types, composite <code>PRIMARY KEY (order_id, product_id)</code> constraints, and <code>FOREIGN KEY</code> references so invalid partial or transitive copies cannot drift.",
        mentalBridge: "Every Mendix Entity separation across a 1-* Association is literally 2NF/3NF decomposition—moving attributes onto the Entity whose ID actually owns them."
      },
      realtimeExample: {
        title: "NexusTrade Order & Product Catalog 3NF Schema",
        scenario: "In <strong>NexusTrade Enterprise</strong>, an execution blotter originally stored <code>symbol</code>, <code>exchange_mic</code>, and <code>exchange_timezone</code> on every trade fill. When a clearing venue changed timezone rules, millions of rows drifted. Decomposing into 3NF isolates immutable fill quantities from reference metadata.",
        code: `-- Bad (Violates 1NF tags CSV & 3NF exchange_timezone)
CREATE TABLE bad_trade_fills (
  order_id BIGINT,
  instrument_id BIGINT,
  tags TEXT,              -- "block,darkpool" violates 1NF
  instrument_name TEXT,   -- depends only on instrument_id (violates 2NF)
  venue_id INT,
  venue_timezone TEXT,    -- depends on venue_id (violates 3NF)
  PRIMARY KEY (order_id, instrument_id)
);

-- Clean 3NF Decomposition in PostgreSQL
CREATE TABLE venues (
  id INT PRIMARY KEY,
  timezone TEXT NOT NULL
);

CREATE TABLE instruments (
  id BIGINT PRIMARY KEY,
  symbol TEXT NOT NULL UNIQUE,
  venue_id INT NOT NULL REFERENCES venues(id)
);

CREATE TABLE order_fills (
  order_id BIGINT NOT NULL,
  instrument_id BIGINT NOT NULL REFERENCES instruments(id),
  qty INT NOT NULL CHECK (qty > 0),
  PRIMARY KEY (order_id, instrument_id)
);`,
        walkthrough: "Notice how <code>order_fills</code> holds only facts true about the <code>(order_id, instrument_id)</code> pair (like <code>qty</code>), while <code>symbol</code> lives on <code>instruments</code> (fixing 2NF) and <code>timezone</code> lives on <code>venues</code> (fixing 3NF). Updating a venue timezone now edits exactly 1 row."
      },
      interviewQuestions: [
        {
          targetFirms: "Amazon, Flipkart, Razorpay, Goldman Sachs GCC",
          question: "When should you intentionally denormalize a 3NF PostgreSQL schema in an enterprise financial or e-commerce system?",
          whatInterviewerExpects: "Understanding of OLTP write anomalies vs OLAP/read-heavy join latency, snapshot immutability (e.g., invoice unit price at checkout time), and controlled synchronization mechanisms.",
          trapToAvoid: "Saying \"always normalize to 3NF\" or \"denormalize everywhere for speed\" without distinguishing historical snapshots from redundant mutable copies.",
          modelAnswer: "<p>We keep authoritative transactional state in 3NF to prevent update anomalies, and selectively denormalize in two cases: (1) <strong>Temporal Snapshots</strong> like <code>order_items.unit_price_cents</code> so future catalog price changes never rewrite historical invoices (not actually a 3NF violation because price depends on <code>order_id</code> at purchase time), and (2) <strong>Materialized Read Projections</strong> or pre-aggregated counters updated asynchronously via triggers or outbox events when multi-way joins violate p99 read SLAs.</p>"
        },
        {
          targetFirms: "Uber, Stripe, Atlassian",
          question: "What is the difference between 3NF and BCNF (Boyce-Codd Normal Form), and give a practical example where 3NF is satisfied but BCNF is not?",
          whatInterviewerExpects: "In BCNF, for every non-trivial FD <code>X → Y</code>, <code>X</code> must be a superkey—even when <code>Y</code> is a prime attribute (part of a candidate key).",
          trapToAvoid: "Saying 3NF and BCNF are identical for every table.",
          modelAnswer: "<p>3NF allows a non-superkey determinant <code>X → Y</code> if <code>Y</code> is a prime attribute (part of some candidate key). BCNF forbids even that: <em>every</em> determinant must be a superkey. Example: a tutoring table <code>(student, subject, tutor)</code> where each tutor teaches only one subject (<code>tutor → subject</code>), and each student has one tutor per subject (<code>(student, subject) → tutor</code>). Here <code>subject</code> is prime so 3NF passes, yet <code>tutor → subject</code> violates BCNF and causes deletion anomalies if a student drops out.</p>"
        }
      ],
      problemStatement: `<p>Implement <code>checkNormalization(schemaSpec)</code> to audit a relational table specification for 1NF, 2NF, and 3NF compliance.</p>
<p><code>schemaSpec</code> has shape:</p>
<pre><code>{
  primaryKey: ['orderId', 'productId'],
  columns: ['orderId', 'productId', 'productName', 'qty', 'warehouseId', 'warehouseCity'],
  nonAtomicColumns: [], // columns storing arrays/CSV violating 1NF
  functionalDependencies: [
    { determinant: ['productId'], dependent: 'productName' },
    { determinant: ['warehouseId'], dependent: 'warehouseCity' }
  ]
}</code></pre>
<p>Rules:</p>
<ul>
  <li>If <code>nonAtomicColumns.length > 0</code>, it fails <code>1NF</code> (and thus 2NF &amp; 3NF).</li>
  <li>A dependency violates <code>2NF</code> if <code>determinant</code> is a non-empty proper subset of <code>primaryKey</code> (length &lt; <code>primaryKey.length</code> and every determinant col is in <code>primaryKey</code>) and <code>dependent</code> is NOT in <code>primaryKey</code>.</li>
  <li>A dependency violates <code>3NF</code> if <code>determinant</code> contains NO primary key columns (or is not a superkey: specifically, not all primaryKey cols are in <code>determinant</code> and not a partial-key violation) AND <code>dependent</code> is NOT in <code>primaryKey</code>. (Specifically: if it isn't a superkey—doesn't contain all of <code>primaryKey</code>—and isn't a strict subset of <code>primaryKey</code>, it's a transitive non-key FD violating 3NF).</li>
</ul>
<p>Return <code>{ is1NF, is2NF, is3NF, highestNormalForm, violations }</code> where <code>highestNormalForm</code> is <code>'3NF' | '2NF' | '1NF' | 'UNNORMALIZED'</code> and <code>violations</code> is an array of <code>'1NF:<col>'</code>, <code>'2NF:<dep>'</code>, or <code>'3NF:<dep>'</code> strings.</p>`,
      functionName: 'checkNormalization',
      starterCode: `/**
 * @param {{ primaryKey: string[], columns: string[], nonAtomicColumns?: string[], functionalDependencies?: Array<{determinant: string[], dependent: string}> }} schemaSpec
 * @returns {{ is1NF: boolean, is2NF: boolean, is3NF: boolean, highestNormalForm: string, violations: string[] }}
 */
function checkNormalization(schemaSpec) {
  // Implement 1NF, 2NF, and 3NF functional dependency checks
}`,
      referenceSolution: `function checkNormalization(schemaSpec) {
  const pk = new Set(schemaSpec.primaryKey || []);
  const nonAtomic = schemaSpec.nonAtomicColumns || [];
  const fds = schemaSpec.functionalDependencies || [];
  const violations = [];

  for (const col of nonAtomic) {
    violations.push('1NF:' + col);
  }
  const is1NF = nonAtomic.length === 0;

  let has2NFViolation = false;
  let has3NFViolation = false;

  for (const fd of fds) {
    const det = fd.determinant || [];
    const dep = fd.dependent;
    if (pk.has(dep)) continue;

    const isSuperkey = [...pk].every(k => det.includes(k));
    if (isSuperkey) continue;

    const isProperSubsetOfPk = det.length > 0 && det.length < pk.size && det.every(col => pk.has(col));
    if (isProperSubsetOfPk) {
      has2NFViolation = true;
      violations.push('2NF:' + dep);
    } else {
      has3NFViolation = true;
      violations.push('3NF:' + dep);
    }
  }

  const is2NF = is1NF && !has2NFViolation;
  const is3NF = is2NF && !has3NFViolation;

  let highestNormalForm = 'UNNORMALIZED';
  if (is3NF) highestNormalForm = '3NF';
  else if (is2NF) highestNormalForm = '2NF';
  else if (is1NF) highestNormalForm = '1NF';

  return { is1NF, is2NF, is3NF, highestNormalForm, violations };
}`,
      hints: [
        'First check <code>nonAtomicColumns</code> for 1NF violations. Note that failing 1NF automatically means <code>is2NF</code> and <code>is3NF</code> are <code>false</code>.',
        'For each functional dependency where <code>dependent</code> is not in <code>primaryKey</code> and <code>determinant</code> does not contain the full <code>primaryKey</code>: if every column in <code>determinant</code> belongs to <code>primaryKey</code>, it is a 2NF partial dependency; otherwise it is a 3NF transitive dependency.'
      ],
      tests: [
        {
          description: 'Detects 2NF partial dependency and 3NF transitive dependency in composite-key table',
          input: [{
            primaryKey: ['orderId', 'productId'],
            columns: ['orderId', 'productId', 'productName', 'qty', 'warehouseId', 'warehouseCity'],
            nonAtomicColumns: [],
            functionalDependencies: [
              { determinant: ['productId'], dependent: 'productName' },
              { determinant: ['warehouseId'], dependent: 'warehouseCity' }
            ]
          }],
          expected: {
            is1NF: true,
            is2NF: false,
            is3NF: false,
            highestNormalForm: '1NF',
            violations: ['2NF:productName', '3NF:warehouseCity']
          }
        },
        {
          description: 'Flags non-atomic CSV column as UNNORMALIZED',
          input: [{
            primaryKey: ['userId'],
            columns: ['userId', 'tagsCsv'],
            nonAtomicColumns: ['tagsCsv'],
            functionalDependencies: []
          }],
          expected: {
            is1NF: false,
            is2NF: false,
            is3NF: false,
            highestNormalForm: 'UNNORMALIZED',
            violations: ['1NF:tagsCsv']
          }
        },
        {
          description: 'Passes clean 3NF schema where all non-key columns depend on full primary key',
          input: [{
            primaryKey: ['accountId'],
            columns: ['accountId', 'currency', 'balanceCents'],
            nonAtomicColumns: [],
            functionalDependencies: [
              { determinant: ['accountId'], dependent: 'currency' },
              { determinant: ['accountId'], dependent: 'balanceCents' }
            ]
          }],
          expected: {
            is1NF: true,
            is2NF: true,
            is3NF: true,
            highestNormalForm: '3NF',
            violations: []
          }
        }
      ]
    },
    {
      id: 'storage-02',
      title: 'Foreign Key Referential Integrity (CASCADE & RESTRICT)',
      tier: 'Tier 1: Relational Foundations & Normalization',
      difficulty: 'Beginner',
      xp: 100,
      conceptExplanation: `<h4>Referential Integrity Actions in PostgreSQL</h4>
<p>Foreign keys guarantee that every child row references an existing parent row. When deleting a parent row, PostgreSQL enforces one of several <code>ON DELETE</code> rules inside the database engine (via internal RI triggers):</p>
<ul>
  <li><strong>RESTRICT / NO ACTION:</strong> Rejects the parent deletion if any child row still points to it—critical for financial records where deleting an Account with Ledger Entries must fail loudly.</li>
  <li><strong>CASCADE:</strong> Recursively deletes all child rows (and their descendants) atomically within the same transaction.</li>
  <li><strong>SET NULL:</strong> Nullifies the foreign key column in child rows while keeping the child row intact (e.g., preserving anonymized audit rows).</li>
</ul>`,
      mendixRosetta: {
        title: 'Mendix Equivalent: Association Delete Behavior',
        explanation: 'In Mendix Domain Models, every Association has a "Delete behavior" setting ("Delete parent deletes child", "Keep child / Prevent deletion of parent if child exists"). Configuring "Delete parent only if no child exists" maps directly to SQL ON DELETE RESTRICT.'
      },
      interviewQuestion: {
        targetFirms: 'Stripe, Zerodha, Microsoft GCC',
        question: 'Why do production database teams often avoid ON DELETE CASCADE on core financial tables and prefer soft deletes or RESTRICT?',
        whatInterviewerExpects: 'Understanding of accidental mass-deletion blast radius, lock escalation on thousands of child rows, WAL bloat, and audit compliance requirements.',
        trapToAvoid: 'Claiming CASCADE is only bad because it is slow without mentioning lock amplification and regulatory audit immutability.',
        modelAnswer: '<p><code>ON DELETE CASCADE</code> on high-fanout tables can silently wipe millions of child rows from a single accidental parent delete, acquiring massive numbers of row locks, generating gigabytes of WAL, and destroying financial audit trails. Production ledgers use <code>ON DELETE RESTRICT</code> paired with append-only reversing entries or soft-delete archival flags.</p>'
      },
      beginnerGuide: `<h4>Why Foreign Key Referential Integrity Exists</h4>
<p>Suppose your <code>orders</code> table has a row pointing to <code>customer_id = 42</code>, and someone runs <code>DELETE FROM customers WHERE id = 42</code>. Without a Foreign Key constraint, that order is now an <strong>orphaned record</strong> pointing to a ghost customer! Reports crash with null-pointer errors, invoices disappear from user dashboards, and money becomes untraceable.</p>
<h4>How PostgreSQL Handles Parent Deletions</h4>
<p>When you declare <code>REFERENCES parent(id)</code>, PostgreSQL installs internal system triggers that inspect child rows whenever a parent row is deleted or its key is updated:</p>
<ol>
  <li><strong><code>ON DELETE RESTRICT</code> (or <code>NO ACTION</code>):</strong> Blocks the parent deletion with a foreign-key violation error if even one child row exists. This is the safest default for financial ledgers and invoices.</li>
  <li><strong><code>ON DELETE CASCADE</code>:</strong> Automatically deletes every matching child row (and recursively their grandchildren!) inside the same ACID transaction. Great for owned ephemeral children like <code>user_sessions</code> or <code>order_draft_items</code>.</li>
  <li><strong><code>ON DELETE SET NULL</code>:</strong> Keeps the child row (for example, an anonymized audit log or support ticket) but sets its <code>customer_id</code> column to <code>NULL</code>.</li>
</ol>`,
      mendixComparison: {
        inMendix: "In Mendix Domain Models, clicking an Association opens its <strong>Delete behavior</strong> property: \"Delete [Child] object(s) as well\" corresponds to <code>ON DELETE CASCADE</code>, \"Delete [Parent] only if it has no [Child]\" maps to <code>ON DELETE RESTRICT</code>, and the default \"Keep [Child]\" leaves the FK null/cleared like <code>SET NULL</code>.",
        inFullStack: "In PostgreSQL, Mendix-style delete rules are enforced natively inside the storage engine via <code>ON DELETE RESTRICT | CASCADE | SET NULL</code> clauses on <code>FOREIGN KEY</code> constraints (and mirrored in Prisma schema <code>onDelete: Restrict | Cascade | SetNull</code>).",
        mentalBridge: "Always ask: \"Is this child an owned sub-component (Cascade) or an immutable historical fact (Restrict)?\"—just like configuring Mendix Association Delete Behavior."
      },
      realtimeExample: {
        title: "NexusTrade Ledger Protection vs Ephemeral Session Cleanup",
        scenario: "In <strong>NexusTrade</strong>, deleting an active trader account must NEVER wipe historical <code>ledger_postings</code>, whereas deleting a parent <code>api_session</code> should cleanly purge its child <code>refresh_tokens</code>.",
        code: `-- Financial postings MUST block accidental parent account deletion
CREATE TABLE accounts (
  id UUID PRIMARY KEY,
  owner_email TEXT NOT NULL
);

CREATE TABLE ledger_postings (
  id BIGSERIAL PRIMARY KEY,
  account_id UUID NOT NULL REFERENCES accounts(id) ON DELETE RESTRICT,
  amount_cents BIGINT NOT NULL CHECK (amount_cents > 0)
);

-- Ephemeral auth tokens can safely cascade when a session is revoked
CREATE TABLE auth_sessions (
  id UUID PRIMARY KEY,
  account_id UUID NOT NULL REFERENCES accounts(id) ON DELETE CASCADE
);

CREATE TABLE refresh_tokens (
  id UUID PRIMARY KEY,
  session_id UUID NOT NULL REFERENCES auth_sessions(id) ON DELETE CASCADE,
  token_hash TEXT NOT NULL
);`,
        walkthrough: "Trying to delete an account with existing <code>ledger_postings</code> raises PostgreSQL error <code>23503 (foreign_key_violation)</code> via <code>ON DELETE RESTRICT</code>. Meanwhile, deleting a row in <code>auth_sessions</code> atomically sweeps its <code>refresh_tokens</code> via <code>ON DELETE CASCADE</code>."
      },
      interviewQuestions: [
        {
          targetFirms: "Stripe, Zerodha, Microsoft GCC",
          question: "Why do production database teams often avoid ON DELETE CASCADE on core financial tables and prefer soft deletes or RESTRICT?",
          whatInterviewerExpects: "Understanding of accidental mass-deletion blast radius, lock escalation on thousands of child rows, WAL bloat, and audit compliance requirements.",
          trapToAvoid: "Claiming CASCADE is only bad because it is slow without mentioning lock amplification and regulatory audit immutability.",
          modelAnswer: "<p><code>ON DELETE CASCADE</code> on high-fanout tables can silently wipe millions of child rows from a single accidental parent delete, acquiring massive numbers of row locks, generating gigabytes of WAL, and destroying financial audit trails. Production ledgers use <code>ON DELETE RESTRICT</code> paired with append-only reversing entries or soft-delete archival flags.</p>"
        },
        {
          targetFirms: "Amazon, Shopify, GitLab",
          question: "In PostgreSQL, why should you almost always create a manual B-Tree index on a Foreign Key column in the child table, even though PostgreSQL automatically indexes the parent Primary Key?",
          whatInterviewerExpects: "PostgreSQL does NOT auto-index FK columns on child tables; deleting or updating a parent row triggers a full Sequential Scan on the child table to check/cascade RI!",
          trapToAvoid: "Assuming PostgreSQL automatically creates indexes on <code>REFERENCES</code> columns (MySQL InnoDB does, PostgreSQL does NOT).",
          modelAnswer: "<p>Unlike MySQL InnoDB, PostgreSQL only auto-creates an index on the parent <code>PRIMARY KEY</code> / <code>UNIQUE</code> target—not on the child foreign-key column. Without an index on <code>child(parent_id)</code>, every <code>DELETE</code> on the parent forces PostgreSQL to execute a Sequential Scan on the entire child table to verify <code>RESTRICT</code> or run <code>CASCADE</code>, causing severe latency spikes and table contention.</p>"
        }
      ],
      problemStatement: `<p>Implement <code>executeReferentialOp(dbState, deleteOp)</code> simulating parent deletion under <code>RESTRICT</code>, <code>CASCADE</code>, or <code>SET_NULL</code>.</p>
<p><code>dbState</code> contains <code>{ parents: [{ id }], children: [{ id, parentId }] }</code>. <code>deleteOp</code> is <code>{ parentId, onDelete: 'RESTRICT' | 'CASCADE' | 'SET_NULL' }</code>.</p>
<ul>
  <li>If <code>parentId</code> is not found, return <code>{ ok: false, error: 'PARENT_NOT_FOUND', parents: dbState.parents, children: dbState.children }</code>.</li>
  <li>If <code>onDelete === 'RESTRICT'</code> and any child references <code>parentId</code>, abort and return <code>{ ok: false, error: 'FOREIGN_KEY_VIOLATION', parents: dbState.parents, children: dbState.children }</code>.</li>
  <li>If <code>onDelete === 'CASCADE'</code>, remove the parent and all referencing children.</li>
  <li>If <code>onDelete === 'SET_NULL'</code>, remove the parent and set <code>parentId: null</code> on referencing children.</li>
</ul>
<p>Return <code>{ ok: true, error: null, parents, children }</code> without mutating input arguments.</p>`,
      functionName: 'executeReferentialOp',
      starterCode: `/**
 * @param {{ parents: Array<{id: string}>, children: Array<{id: string, parentId: string|null}> }} dbState
 * @param {{ parentId: string, onDelete: 'RESTRICT'|'CASCADE'|'SET_NULL' }} deleteOp
 */
function executeReferentialOp(dbState, deleteOp) {
  // Implement referential integrity simulation
}`,
      referenceSolution: `function executeReferentialOp(dbState, deleteOp) {
  const parents = dbState.parents.map(p => ({ ...p }));
  const children = dbState.children.map(c => ({ ...c }));
  const exists = parents.some(p => p.id === deleteOp.parentId);

  if (!exists) {
    return { ok: false, error: 'PARENT_NOT_FOUND', parents, children };
  }

  const hasChildren = children.some(c => c.parentId === deleteOp.parentId);
  if (deleteOp.onDelete === 'RESTRICT' && hasChildren) {
    return { ok: false, error: 'FOREIGN_KEY_VIOLATION', parents, children };
  }

  const nextParents = parents.filter(p => p.id !== deleteOp.parentId);
  let nextChildren = children;

  if (deleteOp.onDelete === 'CASCADE') {
    nextChildren = children.filter(c => c.parentId !== deleteOp.parentId);
  } else if (deleteOp.onDelete === 'SET_NULL') {
    nextChildren = children.map(c =>
      c.parentId === deleteOp.parentId ? { ...c, parentId: null } : c
    );
  }

  return { ok: true, error: null, parents: nextParents, children: nextChildren };
}`,
      hints: [
        'Clone arrays and objects first so input <code>dbState</code> is never mutated.',
        'Check <code>PARENT_NOT_FOUND</code> before evaluating child references and <code>onDelete</code> policies.'
      ],
      tests: [
        {
          description: 'Blocks deletion under RESTRICT when referencing child rows exist',
          input: [
            { parents: [{ id: 'acc-1' }, { id: 'acc-2' }], children: [{ id: 'tx-1', parentId: 'acc-1' }] },
            { parentId: 'acc-1', onDelete: 'RESTRICT' }
          ],
          expected: {
            ok: false,
            error: 'FOREIGN_KEY_VIOLATION',
            parents: [{ id: 'acc-1' }, { id: 'acc-2' }],
            children: [{ id: 'tx-1', parentId: 'acc-1' }]
          }
        },
        {
          description: 'Removes parent and referencing children atomically under CASCADE',
          input: [
            { parents: [{ id: 'acc-1' }, { id: 'acc-2' }], children: [{ id: 'tx-1', parentId: 'acc-1' }, { id: 'tx-2', parentId: 'acc-2' }] },
            { parentId: 'acc-1', onDelete: 'CASCADE' }
          ],
          expected: {
            ok: true,
            error: null,
            parents: [{ id: 'acc-2' }],
            children: [{ id: 'tx-2', parentId: 'acc-2' }]
          }
        },
        {
          description: 'Nullifies child foreign keys under SET_NULL while preserving records',
          input: [
            { parents: [{ id: 'acc-1' }], children: [{ id: 'tx-1', parentId: 'acc-1' }] },
            { parentId: 'acc-1', onDelete: 'SET_NULL' }
          ],
          expected: {
            ok: true,
            error: null,
            parents: [],
            children: [{ id: 'tx-1', parentId: null }]
          }
        }
      ]
    },
    {
      id: 'storage-03',
      title: 'SQL Logical Query Execution Order Engine',
      tier: 'Tier 1: Relational Foundations & Normalization',
      difficulty: 'Beginner',
      xp: 100,
      conceptExplanation: `<h4>Lexical vs Logical Execution Order in SQL</h4>
<p>Although engineers write SQL starting with <code>SELECT</code>, the relational engine executes clauses in a strict pipeline:</p>
<ol>
  <li><code>FROM</code> — Acquire base table stream</li>
  <li><code>WHERE</code> — Filter individual tuples <em>before</em> grouping (cannot reference aggregates or SELECT aliases!)</li>
  <li><code>GROUP BY</code> — Partition surviving tuples into buckets by grouping key</li>
  <li><code>HAVING</code> — Filter buckets using aggregate predicates (e.g., <code>SUM(amount) &gt;= 1000</code>)</li>
  <li><code>SELECT</code> — Project computed columns and aliases</li>
  <li><code>ORDER BY</code> — Sort projected rows (can reference SELECT aliases)</li>
  <li><code>LIMIT / OFFSET</code> — Truncate final result stream</li>
</ol>`,
      mendixRosetta: {
        title: 'Mendix Equivalent: OQL Query Engine vs Microflow List Operations',
        explanation: 'In Mendix, chaining Retrieve-by-XPath (WHERE), List Operation Group/Aggregate (GROUP BY), Filter (HAVING), and Sort (ORDER BY) mirrors SQL logical execution order. Putting filter conditions in WHERE instead of post-aggregation avoids loading unnecessary rows into Java heap.'
      },
      interviewQuestion: {
        targetFirms: 'Amazon, Uber, Swiggy, Zoho',
        question: 'Why does PostgreSQL reject a column alias defined in SELECT inside the WHERE clause, yet allow it inside ORDER BY?',
        whatInterviewerExpects: 'Exact explanation of SQL logical evaluation phases: WHERE runs before SELECT projection, whereas ORDER BY runs after SELECT.',
        trapToAvoid: 'Saying "it is just a syntax rule" without explaining the row-filtering vs projection pipeline order.',
        modelAnswer: '<p>In SQL logical evaluation, <code>FROM</code> and <code>WHERE</code> run first on raw base rows before <code>GROUP BY</code> and <code>SELECT</code>. Because expressions and aliases in <code>SELECT</code> do not exist during the <code>WHERE</code> phase, referencing an alias there fails resolution. <code>ORDER BY</code> runs <em>after</em> <code>SELECT</code> produces the output tuple shape, so aliases are already bound.</p>'
      },
      beginnerGuide: `<h4>Why SQL Executes in a Different Order Than You Write It</h4>
<p>First-time SQL learners are almost always surprised when this perfectly reasonable-looking query fails with <code>ERROR: column "net_amount" does not exist</code>:</p>
<pre><code>SELECT account_id, amount - fee AS net_amount
FROM trades
WHERE net_amount &gt; 1000;</code></pre>
<p>Why did it fail? Because SQL is declarative, and the database engine does <strong>not</strong> run top-to-bottom from <code>SELECT</code> down! Instead, it processes clauses in a strict <strong>logical data pipeline</strong>:</p>
<ol>
  <li><strong><code>FROM</code> (and <code>JOIN</code>):</strong> Fetch and combine the source tables.</li>
  <li><strong><code>WHERE</code>:</strong> Filter individual raw rows <em>before</em> any grouping or <code>SELECT</code> expressions exist.</li>
  <li><strong><code>GROUP BY</code>:</strong> Collapse surviving rows into one bucket per group key.</li>
  <li><strong><code>HAVING</code>:</strong> Filter entire buckets using aggregate checks like <code>SUM(amount) &gt;= 5000</code>.</li>
  <li><strong><code>SELECT</code>:</strong> Compute output expressions and assign column aliases (<code>AS net_amount</code>).</li>
  <li><strong><code>ORDER BY</code>:</strong> Sort the projected output rows (aliases work here because <code>SELECT</code> already ran!).</li>
  <li><strong><code>LIMIT / OFFSET</code>:</strong> Slice the final sorted stream.</li>
</ol>
<p>Without understanding this pipeline, beginners write slow <code>HAVING</code> filters where <code>WHERE</code> belongs—forcing the database to group millions of irrelevant rows before throwing them away!</p>`,
      mendixComparison: {
        inMendix: "In Mendix, you manually build this pipeline visually: an XPath Retrieve acts as <code>FROM + WHERE</code>, a List Operation Aggregate/Group acts as <code>GROUP BY</code>, a Microflow Loop filter acts as <code>HAVING</code>, and a List Sort acts as <code>ORDER BY</code>. Putting filters inside the XPath Retrieve instead of a post-loop Java filter mirrors pushing predicates from <code>HAVING</code> up into <code>WHERE</code>.",
        inFullStack: "In PostgreSQL, placing row-level filters in <code>WHERE</code> lets the query planner use B-Tree indexes before <code>GROUP BY</code> runs, while <code>HAVING</code> is reserved strictly for post-aggregation predicates like <code>COUNT(*) &gt; 5</code>.",
        mentalBridge: "Think of SQL as a factory conveyor belt: <code>FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY → LIMIT</code>. Every stage only sees what the previous stage produced."
      },
      realtimeExample: {
        title: "NexusTrade Daily Desk Volume Aggregation Pipeline",
        scenario: "Compliance needs the top 5 high-volume trading desks for settled trades above $100 today. Filtering settled status and minimum trade size in <code>WHERE</code> before <code>GROUP BY</code> cuts memory usage by 90%.",
        code: `SELECT
  desk_id,
  COUNT(*) AS trade_count,
  SUM(notional_cents) AS total_notional_cents
FROM trades
WHERE status = 'SETTLED'
  AND executed_at >= CURRENT_DATE
  AND notional_cents >= 10000        -- Row filter BEFORE grouping
GROUP BY desk_id
HAVING SUM(notional_cents) >= 5000000 -- Group filter AFTER aggregation
ORDER BY total_notional_cents DESC    -- Alias is valid here!
LIMIT 5;`,
        walkthrough: "PostgreSQL first uses an index on <code>(status, executed_at)</code> in <code>WHERE</code> to discard unsettled and historical rows. Only surviving rows enter <code>GROUP BY desk_id</code>. Next, <code>HAVING</code> drops low-volume desks, <code>SELECT</code> names <code>total_notional_cents</code>, and <code>ORDER BY ... LIMIT 5</code> outputs the top 5 desks."
      },
      interviewQuestions: [
        {
          targetFirms: "Amazon, Uber, Swiggy, Zoho",
          question: "Why does PostgreSQL reject a column alias defined in SELECT inside the WHERE clause, yet allow it inside ORDER BY?",
          whatInterviewerExpects: "Exact explanation of SQL logical evaluation phases: WHERE runs before SELECT projection, whereas ORDER BY runs after SELECT.",
          trapToAvoid: "Saying \"it is just a syntax rule\" without explaining the row-filtering vs projection pipeline order.",
          modelAnswer: "<p>In SQL logical evaluation, <code>FROM</code> and <code>WHERE</code> run first on raw base rows before <code>GROUP BY</code> and <code>SELECT</code>. Because expressions and aliases in <code>SELECT</code> do not exist during the <code>WHERE</code> phase, referencing an alias there fails resolution. <code>ORDER BY</code> runs <em>after</em> <code>SELECT</code> produces the output tuple shape, so aliases are already bound.</p>"
        },
        {
          targetFirms: "Flipkart, Databricks, Microsoft",
          question: "Where do SQL Window Functions (<code>OVER (...)</code>) execute in the logical query pipeline, and why can you not filter by <code>ROW_NUMBER()</code> directly inside <code>WHERE</code>?",
          whatInterviewerExpects: "Window functions execute during the <code>SELECT</code> projection phase (after <code>FROM/WHERE/GROUP BY/HAVING</code>, before <code>ORDER BY/LIMIT</code>), so filtering on a window rank requires a CTE or subquery (or <code>QUALIFY</code> in Snowflake/DuckDB).",
          trapToAvoid: "Thinking window functions run during <code>GROUP BY</code> or can be placed inside <code>HAVING</code>.",
          modelAnswer: "<p>Window functions execute conceptually after <code>HAVING</code> and alongside <code>SELECT</code> (before <code>DISTINCT</code> and <code>ORDER BY</code>). Because <code>WHERE</code> and <code>HAVING</code> have already finished before window frames are computed, PostgreSQL rejects <code>WHERE ROW_NUMBER() OVER (...) = 1</code>. You wrap the windowed query in a CTE or subquery and filter on the computed rank column in the outer <code>WHERE</code>.</p>"
        }
      ],
      problemStatement: `<p>Implement <code>executeSqlPipeline(rows, querySpec)</code> honoring SQL's exact logical execution order: <code>WHERE -> GROUP BY -> HAVING -> SELECT -> ORDER BY -> LIMIT</code>.</p>
<p><code>querySpec</code> shape:</p>
<ul>
  <li><code>where</code> (optional): <code>{ field, op: 'eq'|'gt'|'gte'|'lt', value }</code></li>
  <li><code>groupBy</code>: field name string</li>
  <li><code>aggregate</code>: <code>{ fn: 'SUM'|'COUNT', field, alias }</code></li>
  <li><code>having</code> (optional): <code>{ minAliasValue }</code> (filters groups where <code>alias >= minAliasValue</code>)</li>
  <li><code>orderBy</code> (optional): <code>{ field, dir: 'ASC'|'DESC' }</code></li>
  <li><code>limit</code> (optional): positive integer</li>
</ul>
<p>Return an array of projected group objects <code>{ [groupBy]: keyVal, [aggregate.alias]: aggVal }</code>.</p>`,
      functionName: 'executeSqlPipeline',
      starterCode: `/**
 * @param {Array<Object>} rows
 * @param {Object} querySpec
 * @returns {Array<Object>}
 */
function executeSqlPipeline(rows, querySpec) {
  // Implement SQL pipeline: WHERE -> GROUP BY -> HAVING -> SELECT -> ORDER BY -> LIMIT
}`,
      referenceSolution: `function executeSqlPipeline(rows, querySpec) {
  let working = rows.slice();

  // 1. WHERE
  if (querySpec.where) {
    const { field, op, value } = querySpec.where;
    working = working.filter(r => {
      if (op === 'eq') return r[field] === value;
      if (op === 'gt') return r[field] > value;
      if (op === 'gte') return r[field] >= value;
      if (op === 'lt') return r[field] < value;
      return true;
    });
  }

  // 2. GROUP BY + Aggregate
  const groupKey = querySpec.groupBy;
  const agg = querySpec.aggregate;
  const buckets = new Map();

  for (const row of working) {
    const k = row[groupKey];
    if (!buckets.has(k)) buckets.set(k, []);
    buckets.get(k).push(row);
  }

  // 3. SELECT projection with aggregate computation
  let grouped = [];
  for (const [k, groupRows] of buckets.entries()) {
    let aggVal = 0;
    if (agg.fn === 'COUNT') {
      aggVal = groupRows.length;
    } else if (agg.fn === 'SUM') {
      aggVal = groupRows.reduce((s, r) => s + (r[agg.field] || 0), 0);
    }
    grouped.push({ [groupKey]: k, [agg.alias]: aggVal });
  }

  // 4. HAVING
  if (querySpec.having && typeof querySpec.having.minAliasValue === 'number') {
    grouped = grouped.filter(g => g[agg.alias] >= querySpec.having.minAliasValue);
  }

  // 5. ORDER BY
  if (querySpec.orderBy) {
    const { field, dir } = querySpec.orderBy;
    const mult = dir === 'DESC' ? -1 : 1;
    grouped.sort((a, b) => {
      if (a[field] < b[field]) return -1 * mult;
      if (a[field] > b[field]) return 1 * mult;
      return 0;
    });
  }

  // 6. LIMIT
  if (typeof querySpec.limit === 'number') {
    grouped = grouped.slice(0, querySpec.limit);
  }

  return grouped;
}`,
      hints: [
        'Apply <code>where</code> row-by-row first, then group surviving rows into a <code>Map</code> keyed by <code>querySpec.groupBy</code>.',
        'Compute <code>SUM</code> or <code>COUNT</code> per bucket, apply <code>having</code> on the alias value, then sort and slice for <code>limit</code>.'
      ],
      tests: [
        {
          description: 'Executes WHERE, GROUP BY SUM, HAVING, ORDER BY DESC, and LIMIT in exact SQL order',
          input: [
            [
              { desk: 'EQUITY', status: 'SETTLED', amount: 500 },
              { desk: 'EQUITY', status: 'SETTLED', amount: 700 },
              { desk: 'EQUITY', status: 'FAILED', amount: 9000 },
              { desk: 'FX', status: 'SETTLED', amount: 300 },
              { desk: 'BONDS', status: 'SETTLED', amount: 2000 }
            ],
            {
              where: { field: 'status', op: 'eq', value: 'SETTLED' },
              groupBy: 'desk',
              aggregate: { fn: 'SUM', field: 'amount', alias: 'totalVolume' },
              having: { minAliasValue: 1000 },
              orderBy: { field: 'totalVolume', dir: 'DESC' },
              limit: 2
            }
          ],
          expected: [
            { desk: 'BONDS', totalVolume: 2000 },
            { desk: 'EQUITY', totalVolume: 1200 }
          ]
        },
        {
          description: 'Supports COUNT aggregation without WHERE or HAVING clauses',
          input: [
            [
              { region: 'IN', id: 1 },
              { region: 'IN', id: 2 },
              { region: 'AE', id: 3 }
            ],
            {
              groupBy: 'region',
              aggregate: { fn: 'COUNT', field: 'id', alias: 'cnt' },
              orderBy: { field: 'cnt', dir: 'ASC' }
            }
          ],
          expected: [
            { region: 'AE', cnt: 1 },
            { region: 'IN', cnt: 2 }
          ]
        },
        {
          description: 'Returns empty array when all rows are filtered by WHERE',
          input: [
            [{ desk: 'FX', status: 'FAILED', amount: 100 }],
            {
              where: { field: 'status', op: 'eq', value: 'SETTLED' },
              groupBy: 'desk',
              aggregate: { fn: 'SUM', field: 'amount', alias: 'total' }
            }
          ],
          expected: []
        }
      ]
    },
    {
      id: 'storage-04',
      title: 'Hash Join vs Nested Loop Join Engine',
      tier: 'Tier 1: Relational Foundations & Normalization',
      difficulty: 'Beginner',
      xp: 100,
      conceptExplanation: `<h4>Physical Join Algorithms in Relational Engines</h4>
<p>PostgreSQL chooses among three physical join strategies based on table cardinalities and memory (<code>work_mem</code>):</p>
<ul>
  <li><strong>Nested Loop Join:</strong> <code>O(N * M)</code> (or <code>O(N log M)</code> with an inner index). Ideal when the outer input is tiny (e.g., 5 rows) and the inner table has a selective B-Tree index.</li>
  <li><strong>Hash Join:</strong> Builds an in-memory hash table on the smaller relation (<code>O(M)</code>) and probes it in a single linear scan of the larger relation (<code>O(N)</code>), yielding <code>O(N + M)</code> time for equi-joins when inputs fit in <code>work_mem</code>.</li>
  <li><strong>Merge Join:</strong> Scans two pre-sorted streams in lockstep in <code>O(N + M)</code> without hashing overhead.</li>
</ul>`,
      mendixRosetta: {
        title: 'Mendix Equivalent: OQL JOIN vs Microflow Loop Retrieve',
        explanation: 'Retrieving child records inside a Mendix Microflow Loop over 5,000 parent objects forces O(N) separate SQL round-trips (worse than a Nested Loop Join). Writing an OQL JOIN lets PostgreSQL compile an O(N + M) Hash Join in memory.'
      },
      interviewQuestion: {
        targetFirms: 'Oracle, Amazon, Snowflake, Databricks',
        question: 'When does PostgreSQL switch from a Hash Join to a Hash Batched / Disk Spill or Nested Loop Join?',
        whatInterviewerExpects: 'Knowledge of work_mem budget, multi-batch hash partitioning to temp files, and when Nested Loop + Index Scan beats Hash Join for small outer sets.',
        trapToAvoid: 'Saying Hash Join is always faster than Nested Loop Join.',
        modelAnswer: '<p>Hash Join builds a hash table sized against <code>work_mem</code>. If the build relation exceeds <code>work_mem</code>, PostgreSQL splits both inputs into temp disk batches, adding I/O. Conversely, for a <code>LIMIT 10</code> query with a tiny outer relation and a B-Tree index on the inner join column, Nested Loop with Index Scan avoids hashing the entire inner table and returns immediately.</p>'
      },
      beginnerGuide: `<h4>How Databases Actually Join Two Tables</h4>
<p>When you write <code>SELECT * FROM orders JOIN customers ON orders.customer_id = customers.id</code>, SQL describes <em>what</em> you want, not <em>how</em> to find matches. Under the hood, PostgreSQL picks one of three physical join algorithms—and picking the wrong one can turn a 5ms query into a 40-second outage:</p>
<ul>
  <li><strong>Nested Loop Join:</strong> For each row in the outer table, scan (or index-lookup) the inner table. If the outer table has 1,000 rows and the inner table has 100,000 rows <em>without an index</em>, that is <code>100,000,000</code> comparisons! With an inner index and a tiny outer set (say 5 rows), it is blazingly fast.</li>
  <li><strong>Hash Join:</strong> Take the smaller table, build an in-memory hash table keyed by the join column (<code>id → row</code>), then stream the larger table once and do <code>O(1)</code> hash lookups. Total work drops from <code>O(N * M)</code> to linear <code>O(N + M)</code>!</li>
  <li><strong>Merge Join:</strong> If both tables are already sorted by the join key (for instance, from B-Tree index scans), walk two pointers forward side-by-side in <code>O(N + M)</code> with almost zero extra RAM.</li>
</ul>`,
      mendixComparison: {
        inMendix: "In Mendix, iterating over a list of 2,000 Orders in a Microflow Loop and calling Retrieve-over-Association for each Order executes 2,000 separate database round-trips—far worse than even an in-engine Nested Loop Join. Replacing that loop with one OQL <code>JOIN</code> lets PostgreSQL execute an in-memory Hash Join in milliseconds.",
        inFullStack: "In PostgreSQL, the Cost-Based Optimizer inspects row counts and <code>work_mem</code> to automatically select Hash Join, Merge Join, or Indexed Nested Loop Join within a single round-trip.",
        mentalBridge: "Never perform joins in application loops (Java/JS/Microflow Loops); push equi-joins into SQL so the engine can build an O(N + M) Hash Join inside RAM."
      },
      realtimeExample: {
        title: "Hash Join Execution Plan for Trade-to-Instrument Enrichment",
        scenario: "<strong>NexusTrade</strong> enriches 500,000 intraday trades against 12,000 instruments. Building the hash table on the 12k <code>instruments</code> table inside <code>work_mem</code> avoids 500k random index lookups.",
        code: `EXPLAIN (ANALYZE, BUFFERS)
SELECT t.trade_id, t.qty, i.symbol, i.tick_size
FROM trades t
JOIN instruments i ON t.instrument_id = i.id
WHERE t.trade_date = '2026-11-29';

-- Typical Planner Output:
-- Hash Join  (cost=420.00..18500.00 rows=500000)
--   Hash Cond: (t.instrument_id = i.id)
--   -> Seq Scan on trades t (Filter: trade_date = '2026-11-29')
--   -> Hash (Buckets: 16384  Batches: 1  Memory Usage: 960kB)
--        -> Seq Scan on instruments i`,
        walkthrough: "Notice <code>Batches: 1  Memory Usage: 960kB</code>: the entire 12,000-row <code>instruments</code> hash table fits cleanly in RAM (under <code>work_mem</code>), so PostgreSQL scans <code>trades</code> once and probes the hash table in <code>O(1)</code> per row."
      },
      interviewQuestions: [
        {
          targetFirms: "Oracle, Amazon, Snowflake, Databricks",
          question: "When does PostgreSQL switch from a Hash Join to a Hash Batched / Disk Spill or Nested Loop Join?",
          whatInterviewerExpects: "Knowledge of work_mem budget, multi-batch hash partitioning to temp files, and when Nested Loop + Index Scan beats Hash Join for small outer sets.",
          trapToAvoid: "Saying Hash Join is always faster than Nested Loop Join.",
          modelAnswer: "<p>Hash Join builds a hash table sized against <code>work_mem</code>. If the build relation exceeds <code>work_mem</code>, PostgreSQL splits both inputs into temp disk batches, adding I/O. Conversely, for a <code>LIMIT 10</code> query with a tiny outer relation and a B-Tree index on the inner join column, Nested Loop with Index Scan avoids hashing the entire inner table and returns immediately.</p>"
        },
        {
          targetFirms: "Google, Meta, CockroachDB",
          question: "Can a Hash Join execute a non-equi-join like <code>ON a.ts BETWEEN b.start_ts AND b.end_ts</code>? What join algorithm does PostgreSQL use instead?",
          whatInterviewerExpects: "Hash Join only works for equality predicates (<code>=</code>) because hash buckets cannot preserve range ordering; PostgreSQL falls back to Nested Loop Join (or Merge/GiST range index if indexed).",
          trapToAvoid: "Claiming Hash Join handles <code><</code>, <code>></code>, or <code>BETWEEN</code> join predicates.",
          modelAnswer: "<p>Hash tables only support exact equality lookups, so PostgreSQL cannot use Hash Join (or Merge Join) for inequality/range joins like <code>BETWEEN</code> or <code>&lt;</code>. It falls back to a Nested Loop Join—or an Indexed Nested Loop using a GiST index if the interval is modeled as a PostgreSQL <code>tstzrange</code>.</p>"
        }
      ],
      problemStatement: `<p>Implement <code>executeHashJoin(leftRows, rightRows, leftKey, rightKey, joinType)</code> supporting <code>'INNER'</code> and <code>'LEFT'</code> joins.</p>
<p>Each matched pair produces <code>{ left: leftRow, right: rightRow }</code>. For <code>'LEFT'</code> joins, unmatched left rows emit <code>{ left: leftRow, right: null }</code>. Preserve outer <code>leftRows</code> order, and for duplicate matching right keys preserve <code>rightRows</code> order.</p>`,
      functionName: 'executeHashJoin',
      starterCode: `/**
 * @param {Array<Object>} leftRows
 * @param {Array<Object>} rightRows
 * @param {string} leftKey
 * @param {string} rightKey
 * @param {'INNER'|'LEFT'} joinType
 */
function executeHashJoin(leftRows, rightRows, leftKey, rightKey, joinType) {
  // Implement O(N + M) in-memory Hash Join
}`,
      referenceSolution: `function executeHashJoin(leftRows, rightRows, leftKey, rightKey, joinType) {
  const hashTable = new Map();
  for (const r of rightRows) {
    const key = r[rightKey];
    if (key === null || key === undefined) continue;
    if (!hashTable.has(key)) hashTable.set(key, []);
    hashTable.get(key).push(r);
  }

  const results = [];
  for (const l of leftRows) {
    const key = l[leftKey];
    const matches = (key !== null && key !== undefined) ? hashTable.get(key) : undefined;
    if (matches && matches.length > 0) {
      for (const r of matches) {
        results.push({ left: l, right: r });
      }
    } else if (joinType === 'LEFT') {
      results.push({ left: l, right: null });
    }
  }
  return results;
}`,
      hints: [
        'Skip <code>null</code> and <code>undefined</code> join keys in the hash table because SQL <code>NULL = NULL</code> evaluates to UNKNOWN, never TRUE.',
        'Store an array of matching right rows per key in a <code>Map</code> so 1-to-many joins emit all matches in order.'
      ],
      tests: [
        {
          description: 'Performs 1-to-many INNER hash join preserving row order',
          input: [
            [{ id: 1, code: 'ACC1' }, { id: 2, code: 'ACC2' }],
            [{ txId: 'T1', accId: 1 }, { txId: 'T2', accId: 1 }],
            'id',
            'accId',
            'INNER'
          ],
          expected: [
            { left: { id: 1, code: 'ACC1' }, right: { txId: 'T1', accId: 1 } },
            { left: { id: 1, code: 'ACC1' }, right: { txId: 'T2', accId: 1 } }
          ]
        },
        {
          description: 'Emits unmatched left rows with right: null under LEFT join',
          input: [
            [{ id: 1, code: 'ACC1' }, { id: 2, code: 'ACC2' }],
            [{ txId: 'T1', accId: 1 }],
            'id',
            'accId',
            'LEFT'
          ],
          expected: [
            { left: { id: 1, code: 'ACC1' }, right: { txId: 'T1', accId: 1 } },
            { left: { id: 2, code: 'ACC2' }, right: null }
          ]
        },
        {
          description: 'Never joins NULL keys to NULL keys per SQL semantics',
          input: [
            [{ id: null, name: 'Orphan' }],
            [{ txId: 'T9', accId: null }],
            'id',
            'accId',
            'LEFT'
          ],
          expected: [
            { left: { id: null, name: 'Orphan' }, right: null }
          ]
        }
      ]
    },
    {
      id: 'storage-05',
      title: 'Keyset (Cursor) Pagination vs OFFSET Degradation',
      tier: 'Tier 1: Relational Foundations & Normalization',
      difficulty: 'Beginner',
      xp: 100,
      conceptExplanation: `<h4>Why <code>OFFSET 100000</code> Destroys Database Latency</h4>
<p>In SQL, <code>OFFSET N LIMIT K</code> does <em>not</em> jump directly to row <code>N</code>. The executor must fetch, check MVCC visibility for, and discard all <code>N</code> preceding rows—making page 10,000 cost <code>O(N + K)</code> I/O and CPU. Worse, concurrent inserts shift row positions, causing duplicate or skipped rows across pages.</p>
<p><strong>Keyset (Cursor) Pagination</strong> uses a deterministic composite sort key such as <code>(createdAt, id)</code> with an indexed seek predicate: <code>WHERE (created_at, id) &gt; ($lastCreatedAt, $lastId) ORDER BY created_at ASC, id ASC LIMIT K</code>, delivering consistent <code>O(log N + K)</code> performance at any depth.</p>`,
      mendixRosetta: {
        title: 'Mendix Equivalent: DataGrid2 Server-Side Paging vs Custom Cursor Microflows',
        explanation: 'Standard Mendix DataGrid paging generates SQL OFFSET/LIMIT queries that slow down dramatically past page 500. High-volume Mendix REST/OData feeds pass a lastSeenId/lastChangedDate cursor parameter into XPath constraints to achieve constant-time seeking.'
      },
      interviewQuestion: {
        targetFirms: 'Stripe, Meta, Twitter/X, Swiggy',
        question: 'Why must a keyset pagination cursor include a unique tie-breaker column like `id` alongside `created_at`?',
        whatInterviewerExpects: 'Handling non-unique timestamps so rows sharing the exact same millisecond are neither duplicated nor silently skipped at page boundaries.',
        trapToAvoid: 'Using `WHERE created_at > $cursor` alone, which drops records sharing the boundary timestamp.',
        modelAnswer: '<p>If multiple trades occur in the same millisecond, filtering strictly by <code>created_at &gt; $lastTs</code> skips co-timestamped items, while <code>&gt;=</code> duplicates them. Pairing a unique tie-breaker <code>(created_at, id) &gt; ($lastTs, $lastId)</code> creates a strict total ordering backed by a composite B-Tree index.</p>'
      },
      beginnerGuide: `<h4>Why <code>OFFSET</code> Collapses on Deep Pages</h4>
<p>Almost every beginner builds pagination with <code>SELECT * FROM trades ORDER BY created_at DESC LIMIT 20 OFFSET 200000</code>. It looks instant on page 1, so it ships to production. Six months later, page 10,000 takes 4 seconds and spikes database CPU to 100%. Here is why:</p>
<ul>
  <li><strong>Hidden Full Work:</strong> <code>OFFSET 200000</code> does <em>not</em> teleport to row 200,001. PostgreSQL must still scan, check MVCC visibility for, and discard all 200,000 earlier rows before returning 20 rows!</li>
  <li><strong>Row Drift Bugs:</strong> If a new trade is inserted at the top while a user clicks "Next Page", every row shifts down by 1—causing the user to see the exact same row twice or silently skip a row!</li>
</ul>
<h4>The Keyset (Cursor) Mental Model</h4>
<p>Instead of saying "skip 200,000 rows", tell the database <strong>where you left off</strong> using the last seen sort values: <code>WHERE (created_at, id) &gt; ($lastCreatedAt, $lastId)</code>. Backed by a composite B-Tree index on <code>(created_at, id)</code>, the database jumps straight to that spot in <code>O(log N)</code>—so page 10,000 is just as fast as page 1!</p>`,
      mendixComparison: {
        inMendix: "Standard Mendix DataGrid / OData <code>$skip</code> paging compiles to SQL <code>OFFSET / LIMIT</code>, degrading linearly on deep pages. High-scale Mendix feeds pass explicit <code>LastChangedDate</code> and <code>LastId</code> parameters into an XPath Retrieve constraint to implement keyset cursor paging.",
        inFullStack: "In PostgreSQL and Prisma (<code>cursor</code> + <code>take</code>), keyset pagination pairs row-value comparisons <code>(created_at, id) &lt; ($ts, $id)</code> with a matching composite B-Tree index for constant sub-millisecond latency at any scroll depth.",
        mentalBridge: "Replace \"count and skip N rows from the start\" (OFFSET) with \"bookmark the last row key and seek directly from there\" (Keyset Cursor)."
      },
      realtimeExample: {
        title: "NexusTrade Infinite-Scroll Trade Tape With Row-Value Cursor",
        scenario: "An institutional trader scrolls through 5 million historical executions in the <strong>NexusTrade</strong> blotter. Using PostgreSQL tuple comparison syntax guarantees zero skipped trades even when multiple fills share the same millisecond.",
        code: `-- Required Composite Index (matching exact sort direction)
CREATE INDEX idx_trades_acct_cursor
  ON trades (account_id, created_at DESC, id DESC);

-- Page N Query (pass last row's created_at and id as opaque cursor)
SELECT id, symbol, qty, price_cents, created_at
FROM trades
WHERE account_id = $1
  AND (created_at, id) < ($2::timestamptz, $3::bigint)
ORDER BY created_at DESC, id DESC
LIMIT 50;`,
        walkthrough: "PostgreSQL natively supports tuple comparison <code>(created_at, id) &lt; ($2, $3)</code>, which compiles into a direct B-Tree index seek on <code>idx_trades_acct_cursor</code>. It reads only 50 rows instead of scanning and discarding hundreds of thousands of prior rows."
      },
      interviewQuestions: [
        {
          targetFirms: "Stripe, Meta, Twitter/X, Swiggy",
          question: "Why must a keyset pagination cursor include a unique tie-breaker column like `id` alongside `created_at`?",
          whatInterviewerExpects: "Handling non-unique timestamps so rows sharing the exact same millisecond are neither duplicated nor silently skipped at page boundaries.",
          trapToAvoid: "Using `WHERE created_at > $cursor` alone, which drops records sharing the boundary timestamp.",
          modelAnswer: "<p>If multiple trades occur in the same millisecond, filtering strictly by <code>created_at &gt; $lastTs</code> skips co-timestamped items, while <code>&gt;=</code> duplicates them. Pairing a unique tie-breaker <code>(created_at, id) &gt; ($lastTs, $lastId)</code> creates a strict total ordering backed by a composite B-Tree index.</p>"
        },
        {
          targetFirms: "Shopify, Linear, DoorDash",
          question: "What are the UX and product limitations of Keyset Pagination, and how do teams solve \"Jump to Page 47\"?",
          whatInterviewerExpects: "Keyset pagination only supports Next/Previous sequential navigation cleanly (not arbitrary random page jumps without scanning); teams either switch UX to infinite scroll/Load More, use approximate total counts (<code>reltuples</code>), or restrict OFFSET to capped shallow pages.",
          trapToAvoid: "Saying keyset pagination supports instant random jumping to page 5,000 without any trade-offs.",
          modelAnswer: "<p>Keyset pagination cannot jump directly to arbitrary page 5,000 without knowing that page boundary key. In enterprise UIs, we either adopt cursor-based \"Next / Load More\" streams (like Stripe API <code>starting_after</code>), cache page-boundary cursors for the first few pages, or use estimated counts from <code>pg_class.reltuples</code> instead of running expensive <code>SELECT COUNT(*)</code> queries on every page load.</p>"
        }
      ],
      problemStatement: `<p>Implement <code>paginateKeyset(rows, cursor, limit)</code>.</p>
<ul>
  <li>Each row has <code>{ id: string, createdAt: number, payload?: any }</code>.</li>
  <li>Sort deterministically ascending by <code>(createdAt ASC, id ASC)</code>.</li>
  <li>If <code>cursor</code> is <code>null</code>, start from the beginning. Otherwise <code>cursor</code> is <code>{ createdAt: number, id: string }</code>, and return only rows strictly after <code>(cursor.createdAt, cursor.id)</code> lexicographically.</li>
  <li>Fetch up to <code>limit + 1</code> matching rows internally to compute <code>hasMore</code>, then slice to <code>limit</code> items.</li>
</ul>
<p>Return <code>{ items, nextCursor, hasMore }</code> where <code>nextCursor</code> is <code>{ createdAt, id }</code> of the last returned item (or <code>null</code> if empty / no more pages? Specifically: set <code>nextCursor</code> to <code>hasMore ? { createdAt: last.createdAt, id: last.id } : null</code>).</p>`,
      functionName: 'paginateKeyset',
      starterCode: `/**
 * @param {Array<{id: string, createdAt: number}>} rows
 * @param {{createdAt: number, id: string}|null} cursor
 * @param {number} limit
 */
function paginateKeyset(rows, cursor, limit) {
  // Implement composite (createdAt, id) keyset pagination
}`,
      referenceSolution: `function paginateKeyset(rows, cursor, limit) {
  const sorted = rows.slice().sort((a, b) => {
    if (a.createdAt !== b.createdAt) return a.createdAt - b.createdAt;
    return a.id < b.id ? -1 : a.id > b.id ? 1 : 0;
  });

  const filtered = cursor
    ? sorted.filter(r =>
        r.createdAt > cursor.createdAt ||
        (r.createdAt === cursor.createdAt && r.id > cursor.id)
      )
    : sorted;

  const hasMore = filtered.length > limit;
  const items = filtered.slice(0, limit);
  const last = items[items.length - 1];
  const nextCursor = hasMore && last ? { createdAt: last.createdAt, id: last.id } : null;

  return { items, nextCursor, hasMore };
}`,
      hints: [
        'Sort a shallow copy of <code>rows</code> by <code>createdAt</code> first, breaking ties using string comparison on <code>id</code>.',
        'Use the <code>limit + 1</code> trick: if <code>filtered.length &gt; limit</code>, then <code>hasMore</code> is <code>true</code> and <code>nextCursor</code> points to the last item in the returned slice.'
      ],
      tests: [
        {
          description: 'Pages cleanly across tied timestamps using (createdAt, id) tie-breaker',
          input: [
            [
              { id: 'tx-3', createdAt: 100 },
              { id: 'tx-1', createdAt: 100 },
              { id: 'tx-2', createdAt: 100 },
              { id: 'tx-4', createdAt: 200 }
            ],
            { createdAt: 100, id: 'tx-1' },
            2
          ],
          expected: {
            items: [
              { id: 'tx-2', createdAt: 100 },
              { id: 'tx-3', createdAt: 100 }
            ],
            nextCursor: { createdAt: 100, id: 'tx-3' },
            hasMore: true
          }
        },
        {
          description: 'Returns initial page when cursor is null and sets nextCursor null on final page',
          input: [
            [{ id: 'b', createdAt: 20 }, { id: 'a', createdAt: 10 }],
            null,
            5
          ],
          expected: {
            items: [{ id: 'a', createdAt: 10 }, { id: 'b', createdAt: 20 }],
            nextCursor: null,
            hasMore: false
          }
        },
        {
          description: 'Handles cursor past end of dataset cleanly',
          input: [
            [{ id: 'a', createdAt: 10 }],
            { createdAt: 10, id: 'a' },
            2
          ],
          expected: {
            items: [],
            nextCursor: null,
            hasMore: false
          }
        }
      ]
    },
    {
      id: 'storage-06',
      title: 'SQL Three-Valued Logic (3VL) & NULL Trap',
      tier: 'Tier 1: Relational Foundations & Normalization',
      difficulty: 'Beginner',
      xp: 100,
      conceptExplanation: `<h4>Three-Valued Logic: <code>TRUE</code>, <code>FALSE</code>, and <code>UNKNOWN</code></h4>
<p>Unlike JavaScript booleans, SQL uses Kleene three-valued logic. Any comparison with <code>NULL</code> using <code>=</code>, <code>!=</code>, or <code>&lt;&gt;</code> yields <code>UNKNOWN</code> (represented as SQL <code>NULL</code>):</p>
<ul>
  <li><code>TRUE AND UNKNOWN</code> → <code>UNKNOWN</code>; <code>FALSE AND UNKNOWN</code> → <code>FALSE</code></li>
  <li><code>TRUE OR UNKNOWN</code> → <code>TRUE</code>; <code>FALSE OR UNKNOWN</code> → <code>UNKNOWN</code></li>
  <li><code>NOT UNKNOWN</code> → <code>UNKNOWN</code></li>
</ul>
<p>A <code>WHERE</code> clause keeps a row <em>only</em> when the predicate evaluates strictly to <code>TRUE</code>. That is why <code>WHERE col NOT IN (1, 2, NULL)</code> returns <strong>zero rows</strong>: <code>x != 1 AND x != 2 AND x != NULL</code> evaluates to <code>UNKNOWN</code>!</p>`,
      mendixRosetta: {
        title: 'Mendix Equivalent: Empty Value Behavior in XPath Constraints',
        explanation: 'Mendix XPath [Status != \'CLOSED\'] translates to SQL WHERE status <> \'CLOSED\', which silently omits rows where status IS NULL unless you explicitly write [Status != \'CLOSED\' or Status = empty].'
      },
      interviewQuestion: {
        targetFirms: 'Google, Microsoft, Razorpay, Goldman Sachs',
        question: 'Why does `SELECT * FROM users WHERE id NOT IN (SELECT manager_id FROM teams)` suddenly return 0 rows if even one team has a NULL manager_id?',
        whatInterviewerExpects: 'Derivation via De Morgan expansion showing `id != NULL` yields UNKNOWN and collapses the entire AND chain, plus recommending `NOT EXISTS` or `IS NOT NULL`.',
        trapToAvoid: 'Assuming `NOT IN` simply ignores NULL values inside the subquery.',
        modelAnswer: '<p><code>x NOT IN (a, NULL)</code> expands to <code>x &lt;&gt; a AND x &lt;&gt; NULL</code>. Since <code>x &lt;&gt; NULL</code> is <code>UNKNOWN</code>, the conjunction can never be <code>TRUE</code> (only <code>FALSE</code> or <code>UNKNOWN</code>), causing <code>WHERE</code> to reject every row. Using <code>NOT EXISTS</code> avoids 3VL traps and lets the planner use an anti-join.</p>'
      },
      beginnerGuide: `<h4>Why <code>NULL</code> Is Not False (And Breaks Everyday Queries)</h4>
<p>In JavaScript, booleans are simple: <code>true</code> or <code>false</code>. In SQL, every boolean expression actually has <strong>three</strong> possible answers: <code>TRUE</code>, <code>FALSE</code>, or <code>UNKNOWN</code> (meaning "missing / we cannot know").</p>
<p>Whenever you compare anything to <code>NULL</code> using <code>=</code>, <code>!=</code>, or <code>&lt;&gt;</code>—even <code>NULL = NULL</code>!—SQL returns <code>UNKNOWN</code>. And a <code>WHERE</code> filter keeps a row <strong>only when the final result is strictly <code>TRUE</code></strong>.</p>
<h4>The Famous <code>NOT IN (..., NULL)</code> Bug</h4>
<p>Suppose you ask SQL: "Find all users whose ID is <code>NOT IN (1, 2, NULL)</code>." Behind the scenes, SQL expands that into:</p>
<p><code>id &lt;&gt; 1 AND id &lt;&gt; 2 AND id &lt;&gt; NULL</code></p>
<p>Even for user #99, <code>99 &lt;&gt; NULL</code> evaluates to <code>UNKNOWN</code>. Under three-valued logic, <code>TRUE AND TRUE AND UNKNOWN</code> collapses to <code>UNKNOWN</code>—so <strong>zero rows are returned</strong>! Always use <code>IS NULL</code> / <code>IS NOT NULL</code>, <code>IS DISTINCT FROM</code>, or <code>NOT EXISTS</code> to stay immune to <code>NULL</code>.</p>`,
      mendixComparison: {
        inMendix: "Mendix XPath <code>[Status != 'CLOSED']</code> compiles directly to SQL <code>WHERE status &lt;&gt; 'CLOSED'</code>, which silently drops rows where <code>Status</code> is empty (<code>NULL</code>)! In Mendix you must explicitly write <code>[Status != 'CLOSED' or Status = empty]</code>.",
        inFullStack: "In PostgreSQL, you protect nullable comparisons using <code>IS DISTINCT FROM</code> (which treats <code>NULL</code> as a comparable value) and replace <code>NOT IN (subquery)</code> with <code>NOT EXISTS</code>.",
        mentalBridge: "Treat SQL <code>NULL</code> as \"unknown value\" rather than \"empty/false\": any normal <code>=</code> or <code>!=</code> check against unknown produces unknown, never true."
      },
      realtimeExample: {
        title: "Fixing a Silent Zero-Row Anti-Join Bug in Compliance Screening",
        scenario: "A <strong>NexusTrade</strong> compliance query checks which traders are NOT assigned to any restricted desk. Because one desk record had a <code>NULL</code> lead_trader_id, <code>NOT IN</code> returned an empty list and skipped compliance alerts!",
        code: `-- BUGGY: Returns 0 rows if ANY row in restricted_desks has lead_trader_id IS NULL
SELECT id, email
FROM traders
WHERE id NOT IN (SELECT lead_trader_id FROM restricted_desks);

-- SAFE: NOT EXISTS ignores NULLs cleanly and lets Postgres run a fast Hash Anti-Join
SELECT t.id, t.email
FROM traders t
WHERE NOT EXISTS (
  SELECT 1
  FROM restricted_desks d
  WHERE d.lead_trader_id = t.id
);

-- ALSO SAFE for nullable equality checks:
SELECT * FROM orders WHERE reviewer_id IS DISTINCT FROM $1;`,
        walkthrough: "<code>NOT EXISTS</code> tests whether a matching row exists (returning strict <code>TRUE</code> or <code>FALSE</code>, never <code>UNKNOWN</code>). Similarly, <code>IS DISTINCT FROM</code> treats <code>NULL</code> safely so comparing two nullable columns behaves predictably."
      },
      interviewQuestions: [
        {
          targetFirms: "Google, Microsoft, Razorpay, Goldman Sachs",
          question: "Why does `SELECT * FROM users WHERE id NOT IN (SELECT manager_id FROM teams)` suddenly return 0 rows if even one team has a NULL manager_id?",
          whatInterviewerExpects: "Derivation via De Morgan expansion showing `id != NULL` yields UNKNOWN and collapses the entire AND chain, plus recommending `NOT EXISTS` or `IS NOT NULL`.",
          trapToAvoid: "Assuming `NOT IN` simply ignores NULL values inside the subquery.",
          modelAnswer: "<p><code>x NOT IN (a, NULL)</code> expands to <code>x &lt;&gt; a AND x &lt;&gt; NULL</code>. Since <code>x &lt;&gt; NULL</code> is <code>UNKNOWN</code>, the conjunction can never be <code>TRUE</code> (only <code>FALSE</code> or <code>UNKNOWN</code>), causing <code>WHERE</code> to reject every row. Using <code>NOT EXISTS</code> avoids 3VL traps and lets the planner use an anti-join.</p>"
        },
        {
          targetFirms: "Amazon, Snowflake, Stripe",
          question: "How do <code>COUNT(*)</code>, <code>COUNT(col)</code>, and <code>CHECK (balance >= 0)</code> behave when <code>NULL</code> values appear?",
          whatInterviewerExpects: "<code>COUNT(*)</code> counts all rows including NULLs; <code>COUNT(col)</code> skips NULLs; <code>CHECK</code> constraints pass on <code>UNKNOWN</code> (so a NULL <code>balance</code> passes <code>CHECK (balance >= 0)</code> unless <code>NOT NULL</code> is also declared!).",
          trapToAvoid: "Thinking <code>CHECK (balance >= 0)</code> rejects <code>NULL</code> values (in SQL, CHECK only rejects <code>FALSE</code>, NOT <code>UNKNOWN</code>!).",
          modelAnswer: "<p><code>COUNT(*)</code> counts every row regardless of NULLs, whereas <code>COUNT(col)</code> counts only non-NULL values. Critically, SQL <code>CHECK</code> constraints fail <em>only</em> when the predicate evaluates to <code>FALSE</code>—meaning a <code>NULL</code> column passes <code>CHECK (balance &gt;= 0)</code> because <code>NULL &gt;= 0</code> is <code>UNKNOWN</code>! Always pair <code>CHECK</code> constraints with explicit <code>NOT NULL</code>.</p>"
        }
      ],
      problemStatement: `<p>Implement <code>evaluateThreeValuedLogic(records, predicate)</code> returning the matching records filtered strictly by SQL 3VL semantics (only rows evaluating to <code>true</code>, never <code>'UNKNOWN'</code> or <code>false</code>, pass).</p>
<p><code>predicate</code> is an AST node of one of these forms:</p>
<ul>
  <li><code>{ type: 'EQ', field, value }</code> — returns <code>'UNKNOWN'</code> if <code>record[field] == null || value == null</code>, else boolean.</li>
  <li><code>{ type: 'NEQ', field, value }</code> — returns <code>'UNKNOWN'</code> if <code>record[field] == null || value == null</code>, else boolean.</li>
  <li><code>{ type: 'IS_NULL', field }</code> — returns boolean <code>record[field] == null</code> (never UNKNOWN).</li>
  <li><code>{ type: 'NOT_IN', field, list }</code> — equivalent to AND of <code>NEQ</code> against every element in <code>list</code> (if <code>list</code> is empty returns <code>true</code>).</li>
  <li><code>{ type: 'AND' | 'OR', left, right }</code> / <code>{ type: 'NOT', operand }</code> — standard Kleene 3VL truth tables.</li>
</ul>`,
      functionName: 'evaluateThreeValuedLogic',
      starterCode: `/**
 * @param {Array<Object>} records
 * @param {Object} predicate
 * @returns {Array<Object>}
 */
function evaluateThreeValuedLogic(records, predicate) {
  // Implement SQL Three-Valued Logic evaluator
}`,
      referenceSolution: `function evaluateThreeValuedLogic(records, predicate) {
  function evalNode(row, node) {
    switch (node.type) {
      case 'IS_NULL':
        return row[node.field] === null || row[node.field] === undefined;
      case 'EQ': {
        const val = row[node.field];
        if (val === null || val === undefined || node.value === null || node.value === undefined) return 'UNKNOWN';
        return val === node.value;
      }
      case 'NEQ': {
        const val = row[node.field];
        if (val === null || val === undefined || node.value === null || node.value === undefined) return 'UNKNOWN';
        return val !== node.value;
      }
      case 'NOT_IN': {
        if (!node.list || node.list.length === 0) return true;
        let res = true;
        for (const item of node.list) {
          const cmp = evalNode(row, { type: 'NEQ', field: node.field, value: item });
          if (cmp === false) return false;
          if (cmp === 'UNKNOWN') res = 'UNKNOWN';
        }
        return res;
      }
      case 'NOT': {
        const inner = evalNode(row, node.operand);
        return inner === 'UNKNOWN' ? 'UNKNOWN' : !inner;
      }
      case 'AND': {
        const l = evalNode(row, node.left);
        if (l === false) return false;
        const r = evalNode(row, node.right);
        if (r === false) return false;
        return (l === true && r === true) ? true : 'UNKNOWN';
      }
      case 'OR': {
        const l = evalNode(row, node.left);
        if (l === true) return true;
        const r = evalNode(row, node.right);
        if (r === true) return true;
        return (l === false && r === false) ? false : 'UNKNOWN';
      }
      default:
        return false;
    }
  }

  return records.filter(row => evalNode(row, predicate) === true);
}`,
      hints: [
        'Write a recursive <code>evalNode(row, node)</code> returning <code>true</code>, <code>false</code>, or <code>\'UNKNOWN\'</code>.',
        'Remember Kleene rules: <code>false AND UNKNOWN === false</code> and <code>true OR UNKNOWN === true</code>, while <code>NOT UNKNOWN === UNKNOWN</code>.'
      ],
      tests: [
        {
          description: 'Demonstrates classic NOT IN (..., NULL) trap returning 0 rows',
          input: [
            [{ id: 1 }, { id: 2 }, { id: 3 }],
            { type: 'NOT_IN', field: 'id', list: [1, null] }
          ],
          expected: []
        },
        {
          description: 'Keeps rows where TRUE OR UNKNOWN collapses to TRUE',
          input: [
            [{ id: 1, tier: 'VIP', region: null }, { id: 2, tier: 'STD', region: null }],
            {
              type: 'OR',
              left: { type: 'EQ', field: 'tier', value: 'VIP' },
              right: { type: 'EQ', field: 'region', value: 'IN' }
            }
          ],
          expected: [{ id: 1, tier: 'VIP', region: null }]
        },
        {
          description: 'Handles explicit IS_NULL guard alongside NEQ',
          input: [
            [{ id: 1, status: null }, { id: 2, status: 'CLOSED' }, { id: 3, status: 'OPEN' }],
            {
              type: 'OR',
              left: { type: 'IS_NULL', field: 'status' },
              right: { type: 'NEQ', field: 'status', value: 'CLOSED' }
            }
          ],
          expected: [{ id: 1, status: null }, { id: 3, status: 'OPEN' }]
        }
      ]
    },
    {
      id: 'storage-07',
      title: 'Fixed-Point Cents Arithmetic & Penny Allocation',
      tier: 'Tier 1: Relational Foundations & Normalization',
      difficulty: 'Beginner',
      xp: 100,
      conceptExplanation: `<h4>Why IEEE-754 Floats Fail Financial Audits</h4>
<p>In JavaScript (and PostgreSQL <code>REAL</code>/<code>DOUBLE PRECISION</code>), binary floating-point numbers cannot represent base-10 fractions like <code>0.1</code> accurately: <code>0.1 + 0.2 === 0.30000000000000004</code>. Over millions of trades, truncation drift breaks reconciliation.</p>
<p><strong>Enterprise Rule:</strong> Store money as exact <code>NUMERIC(19, 4)</code> or 64-bit integer minor units (<code>BIGINT</code> cents/paise). When splitting amounts across weighted recipients (e.g., splitting ₹100 three ways), use the <strong>Largest Remainder (Hamilton) Method</strong> so the distributed integer shares sum <em>exactly</em> to the original total with zero lost pennies.</p>`,
      mendixRosetta: {
        title: 'Mendix Equivalent: Decimal Data Type vs Float Corruption',
        explanation: 'Mendix enforces java.math.BigDecimal for Decimal attributes rather than Java double. When transitioning to PostgreSQL + Node/TypeScript, storing BIGINT minor units (paise/cents) in Postgres and applying Largest Remainder allocation preserves BigDecimal precision.'
      },
      interviewQuestion: {
        targetFirms: 'Stripe, Razorpay, Adyen, Zerodha',
        question: 'How do you split an invoice of 100 cents across 3 equal or weighted accounts in PostgreSQL/Node without losing or inventing 1 cent?',
        whatInterviewerExpects: 'Integer minor-unit arithmetic plus Largest Remainder allocation (allocating floor shares first, then distributing remainder pennies by highest fractional remainder or deterministic tie-break).',
        trapToAvoid: 'Using Math.round() on each share independently, which produces 33+33+33=99 or 34+34+34=102.',
        modelAnswer: '<p>Using integer minor units, we compute each share\'s integer floor <code>Math.floor((total * weight) / sumWeights)</code> and track the exact remainder numerator <code>(total * weight) % sumWeights</code>. We then distribute the leftover <code>total - sum(floors)</code> pennies one-by-one in descending order of fractional remainder (breaking ties deterministically by index), guaranteeing exact penny conservation.</p>'
      },
      beginnerGuide: `<h4>Why Computers Lose Pennies With Floating-Point Math</h4>
<p>Open any browser console and run <code>0.1 + 0.2</code>. You will get <code>0.30000000000000004</code>! That is not a JavaScript bug—it happens in Python, Java <code>double</code>, and PostgreSQL <code>DOUBLE PRECISION</code> because binary computers cannot represent base-10 fractions like <code>1/10</code> cleanly in IEEE-754 binary floats.</p>
<p>If your ledger stores dollars as floats, millions of trades will silently leak or invent pennies, failing daily bank reconciliation.</p>
<h4>Step-by-Step Mental Model: Integer Cents + Largest Remainder</h4>
<ol>
  <li><strong>Store Minor Units:</strong> Always store money in PostgreSQL as <code>BIGINT</code> integer minor units (cents, paise, satoshis) or exact decimal <code>NUMERIC(19, 4)</code>. <code>10 + 20 === 30</code> is exact forever.</li>
  <li><strong>Split Without Losing Pennies:</strong> When splitting 100 cents 3 ways (<code>100 / 3 = 33.333...</code>), rounding gives <code>33 + 33 + 33 = 99</code> (1 cent disappeared!).</li>
  <li><strong>Hamilton (Largest Remainder) Method:</strong> Give everyone their exact integer floor (<code>33</code> each = <code>99</code>), calculate the leftover pennies (<code>100 - 99 = 1</code>), and hand those leftover pennies out one by one to the shares with the largest unrounded fractional remainder. Result: <code>[34, 33, 33] = 100</code> exact!</li>
</ol>`,
      mendixComparison: {
        inMendix: "Mendix protects developers automatically by backing every <code>Decimal</code> attribute with Java <code>java.math.BigDecimal</code> rather than binary <code>double</code>. However, when passing amounts through JavaScript nanoflows or REST JSON, precision still breaks if converted to JS <code>Number</code> floats.",
        inFullStack: "In PostgreSQL + Node/TypeScript, store currency as 64-bit integer minor units (<code>BIGINT</code> cents/paise) alongside a currency code (e.g., USD has 2 decimal places, JPY has 0), and use integer math + Largest Remainder allocation for splits.",
        mentalBridge: "Replace Mendix <code>BigDecimal</code> with integer minor units (<code>BIGINT</code> cents/paise) in Postgres/Node so arithmetic stays exact without float rounding."
      },
      realtimeExample: {
        title: "NexusTrade Multi-Party Clearing Fee Split in SQL & Node",
        scenario: "When <strong>NexusTrade</strong> collects a 100-paise clearing fee split across Exchange (50%), Clearing House (33%), and Broker Rebate (17%), integer floor division leaves 1 leftover paise that must be conserved accurately.",
        code: `-- PostgreSQL Ledger Schema using 64-bit integer minor units
CREATE TABLE fee_allocations (
  settlement_id UUID NOT NULL,
  recipient TEXT NOT NULL,
  currency CHAR(3) NOT NULL DEFAULT 'INR',
  amount_minor BIGINT NOT NULL CHECK (amount_minor >= 0)
);

-- TypeScript/Node exact split helper (no floats!)
function allocateCents(totalCents, weights) {
  const sumW = weights.reduce((a, b) => a + b, 0);
  const items = weights.map((w, idx) => {
    const num = totalCents * w;
    return { idx, floor: Math.floor(num / sumW), rem: num % sumW };
  });
  let leftover = totalCents - items.reduce((s, x) => s + x.floor, 0);
  const byRem = [...items].sort((a, b) => b.rem - a.rem || a.idx - b.idx);
  for (let i = 0; i < leftover; i++) byRem[i].floor += 1;
  return items.map(x => x.floor);
}`,
        walkthrough: "Notice <code>num % sumW</code> compares exact integer remainders without dividing into floats! That ensures <code>sum(result) === totalCents</code> holds deterministically for any arbitrary weights."
      },
      interviewQuestions: [
        {
          targetFirms: "Stripe, Razorpay, Adyen, Zerodha",
          question: "How do you split an invoice of 100 cents across 3 equal or weighted accounts in PostgreSQL/Node without losing or inventing 1 cent?",
          whatInterviewerExpects: "Integer minor-unit arithmetic plus Largest Remainder allocation (allocating floor shares first, then distributing remainder pennies by highest fractional remainder or deterministic tie-break).",
          trapToAvoid: "Using Math.round() on each share independently, which produces 33+33+33=99 or 34+34+34=102.",
          modelAnswer: "<p>Using integer minor units, we compute each share's integer floor <code>Math.floor((total * weight) / sumWeights)</code> and track the exact remainder numerator <code>(total * weight) % sumWeights</code>. We then distribute the leftover <code>total - sum(floors)</code> pennies one-by-one in descending order of fractional remainder (breaking ties deterministically by index), guaranteeing exact penny conservation.</p>"
        },
        {
          targetFirms: "Wise, PayPal, Coinbase",
          question: "When transferring values in JavaScript/JSON over REST APIs, when can <code>BIGINT</code> minor units overflow <code>Number.MAX_SAFE_INTEGER</code> and how do you handle currencies like JPY or BHD?",
          whatInterviewerExpects: "JS <code>Number</code> loses precision above $2^{53}-1$ (~9 quadrillion); high-denomination currencies or crypto (satoshis/wei) require string-serialized BigInt/Decimal + ISO-4217 exponent lookup (<code>JPY</code> = 0 decimals, <code>USD</code> = 2, <code>BHD</code> = 3).",
          trapToAvoid: "Hardcoding <code>* 100</code> for every currency worldwide.",
          modelAnswer: "<p>JavaScript numbers are 64-bit floats with only 53 bits of integer precision (<code>Number.MAX_SAFE_INTEGER = 9,007,199,254,740,991</code>). For ultra-high-precision units (wei) or large institutional totals, serialize PostgreSQL <code>BIGINT</code>/<code>NUMERIC</code> as strings or JS <code>BigInt</code>. Also, never hardcode <code>100</code>—use an ISO-4217 minor-unit exponent map (0 for JPY, 2 for USD/INR, 3 for BHD/KWD).</p>"
        }
      ],
      problemStatement: `<p>Implement <code>splitAmountProportionally(totalCents, weights)</code> using integer-only Largest Remainder allocation.</p>
<ul>
  <li><code>totalCents</code> is a non-negative integer and <code>weights</code> is a non-empty array of positive integers.</li>
  <li>Compute each bucket's exact floor share using integer division, then distribute leftover remainder cents one by one to the buckets with the highest fractional remainder (break ties by earliest index).</li>
</ul>
<p>Return an array of integer cent allocations whose sum equals <code>totalCents</code>.</p>`,
      functionName: 'splitAmountProportionally',
      starterCode: `/**
 * @param {number} totalCents
 * @param {number[]} weights
 * @returns {number[]}
 */
function splitAmountProportionally(totalCents, weights) {
  // Implement exact penny-conserving Largest Remainder split
}`,
      referenceSolution: `function splitAmountProportionally(totalCents, weights) {
  const totalWeight = weights.reduce((s, w) => s + w, 0);
  if (totalWeight <= 0) throw new Error('Total weight must be positive');

  const allocations = weights.map((w, idx) => {
    const num = totalCents * w;
    return {
      idx,
      floorShare: Math.floor(num / totalWeight),
      remainder: num % totalWeight
    };
  });

  const allocatedSum = allocations.reduce((s, a) => s + a.floorShare, 0);
  let leftover = totalCents - allocatedSum;

  const byRemainder = allocations.slice().sort((a, b) => {
    if (b.remainder !== a.remainder) return b.remainder - a.remainder;
    return a.idx - b.idx;
  });

  for (let i = 0; i < leftover; i++) {
    byRemainder[i].floorShare += 1;
  }

  return allocations.map(a => a.floorShare);
}`,
      hints: [
        'Avoid floating-point division completely by storing <code>num = totalCents * w</code>, <code>floorShare = Math.floor(num / totalWeight)</code>, and <code>remainder = num % totalWeight</code>.',
        'Sort a copy of metadata objects by descending <code>remainder</code> (and ascending <code>idx</code> for ties) and increment the top <code>leftover</code> shares by 1.'
      ],
      tests: [
        {
          description: 'Splits 100 cents across equal weights [1, 1, 1] conserving all pennies',
          input: [100, [1, 1, 1]],
          expected: [34, 33, 33]
        },
        {
          description: 'Distributes remainder to largest fractional remainders [10, 20, 70] on 105 cents',
          input: [105, [10, 20, 70]],
          expected: [11, 21, 73]
        },
        {
          description: 'Handles zero totalCents cleanly',
          input: [0, [3, 5, 2]],
          expected: [0, 0, 0]
        }
      ]
    },
    {
      id: 'storage-08',
      title: 'Double-Entry Ledger Invariant Validator',
      tier: 'Tier 1: Relational Foundations & Normalization',
      difficulty: 'Beginner',
      xp: 100,
      conceptExplanation: `<h4>Double-Entry Bookkeeping as a Database Invariant</h4>
<p>Real financial systems (Stripe, Modern Treasury, NexusTrade) never merely <code>UPDATE accounts SET balance = balance - 100</code>. Single-column mutation destroys history. Instead, every movement is an append-only <strong>Journal Entry</strong> composed of two or more <strong>Postings</strong>:</p>
<ul>
  <li>Every posting specifies an <code>accountId</code>, <code>direction</code> (<code>'DEBIT'</code> or <code>'CREDIT'</code>), and strictly positive integer <code>amountCents &gt; 0</code>.</li>
  <li><strong>Zero-Sum Conservation Law:</strong> Within any journal entry, <code>SUM(DEBIT) === SUM(CREDIT)</code>.</li>
  <li><strong>Immutable Corrections:</strong> Mistakes are never deleted or updated; a compensating reversing journal entry is appended.</li>
</ul>`,
      mendixRosetta: {
        title: 'Mendix Equivalent: Event Microflow vs Direct Balance Attribute Mutation',
        explanation: 'In Mendix, directly changing Account/Balance inside a Save button microflow leaves zero audit trail if a commit fails mid-flow. Modelling a JournalEntry (1-*) Posting sub-entity with a Before-Commit validation microflow guarantees balanced double-entry accounting.'
      },
      interviewQuestion: {
        targetFirms: 'Stripe, PayPal, Wise, Zerodha',
        question: 'How would you design a PostgreSQL ledger schema to guarantee mathematically that money is never created or destroyed?',
        whatInterviewerExpects: 'Append-only journal_entries & postings tables, integer cents, CHECK (amount > 0), signed balance computation, and deferred constraint triggers verifying SUM(debits) = SUM(credits) at transaction COMMIT.',
        trapToAvoid: 'Storing only a mutable `balance` column on the `accounts` table without immutable ledger postings.',
        modelAnswer: '<p>Use an append-only <code>postings</code> table linked to a <code>journal_entries</code> header, enforcing <code>CHECK (amount_cents &gt; 0)</code> and signed direction. A PostgreSQL <code>CONSTRAINT TRIGGER ... DEFERRABLE INITIALLY DEFERRED</code> verifies at commit time that net debits equal credits for every touched journal entry, while materialized account balances are updated atomically under row locks.</p>'
      },
      beginnerGuide: `<h4>Why Real Financial Systems Never Just Update a Balance Column</h4>
<p>When beginners build a wallet app, they create an <code>accounts(id, balance)</code> table and run <code>UPDATE accounts SET balance = balance - 500 WHERE id = 1</code>. What goes wrong in production?</p>
<ul>
  <li><strong>Zero Audit Trail:</strong> If a user asks "Why is my balance $500 lower than yesterday?", an overwritten integer gives zero proof of where the money went.</li>
  <li><strong>Silent Money Creation/Loss:</strong> If your server crashes between debiting Account A and crediting Account B (or a bug forgets the second leg), $500 vanishes into thin air!</li>
</ul>
<h4>The Double-Entry Bookkeeping Mental Model</h4>
<p>Invented 500+ years ago and used by Stripe, Razorpay, and every bank: money never appears or disappears—it only <strong>moves</strong> between accounts inside an immutable <strong>Journal Entry</strong>:</p>
<ol>
  <li>Every movement creates one <code>journal_entry</code> header plus two or more <code>postings</code> rows.</li>
  <li>Each posting has a strictly positive <code>amount_cents &gt; 0</code> and a direction: <code>DEBIT</code> or <code>CREDIT</code>.</li>
  <li><strong>Zero-Sum Conservation Law:</strong> Across every journal entry, <code>SUM(DEBIT) === SUM(CREDIT)</code>.</li>
  <li><strong>Append-Only Corrections:</strong> You never <code>UPDATE</code> or <code>DELETE</code> a posted entry; to refund or fix an error, you append an equal-and-opposite reversing journal entry!</li>
</ol>`,
      mendixComparison: {
        inMendix: "In Mendix, directly changing <code>$Account/Balance</code> inside a Save button microflow overwrites history. Modeling <code>JournalEntry (1-*) Posting</code> entities with a Before-Commit validation microflow enforcing <code>SUM(Debits) == SUM(Credits)</code> creates an immutable financial ledger.",
        inFullStack: "In PostgreSQL, you enforce double-entry invariants using an append-only <code>ledger_postings</code> table with <code>CHECK (amount_cents &gt; 0)</code>, database triggers blocking <code>UPDATE/DELETE</code>, and a <code>DEFERRABLE</code> constraint trigger checking zero-sum balance on <code>COMMIT</code>.",
        mentalBridge: "Stop thinking \"edit a balance number\"; start thinking \"append balanced Debit and Credit legs whose sum is always zero\"."
      },
      realtimeExample: {
        title: "PostgreSQL Immutable Double-Entry Posting Schema With Deferred Balance Trigger",
        scenario: "<strong>NexusTrade</strong> guarantees at the database engine level that no developer bug or partial micro-transaction can ever commit an unbalanced ledger entry.",
        code: `CREATE TABLE journal_entries (
  id UUID PRIMARY KEY,
  reference TEXT NOT NULL UNIQUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE ledger_postings (
  id BIGSERIAL PRIMARY KEY,
  journal_id UUID NOT NULL REFERENCES journal_entries(id) ON DELETE RESTRICT,
  account_id UUID NOT NULL REFERENCES accounts(id) ON DELETE RESTRICT,
  direction TEXT NOT NULL CHECK (direction IN ('DEBIT', 'CREDIT')),
  amount_cents BIGINT NOT NULL CHECK (amount_cents > 0)
);

-- Enforce balanced debits == credits at transaction COMMIT
CREATE OR REPLACE FUNCTION verify_journal_balanced() RETURNS TRIGGER AS $$
DECLARE net BIGINT;
BEGIN
  SELECT COALESCE(SUM(CASE WHEN direction = 'DEBIT' THEN amount_cents ELSE -amount_cents END), 0)
    INTO net FROM ledger_postings WHERE journal_id = NEW.journal_id;
  IF net <> 0 THEN
    RAISE EXCEPTION 'Unbalanced journal entry %: net=%', NEW.journal_id, net;
  END IF;
  RETURN NULL;
END;
$$ LANGUAGE plpgsql;

CREATE CONSTRAINT TRIGGER trg_journal_balanced
  AFTER INSERT ON ledger_postings
  DEFERRABLE INITIALLY DEFERRED
  FOR EACH ROW EXECUTE FUNCTION verify_journal_balanced();`,
        walkthrough: "Because <code>trg_journal_balanced</code> is <code>DEFERRABLE INITIALLY DEFERRED</code>, you can insert the <code>DEBIT</code> row and then the <code>CREDIT</code> row inside one transaction, and PostgreSQL verifies <code>net = 0</code> right before <code>COMMIT</code> completes."
      },
      interviewQuestions: [
        {
          targetFirms: "Stripe, PayPal, Wise, Zerodha",
          question: "How would you design a PostgreSQL ledger schema to guarantee mathematically that money is never created or destroyed?",
          whatInterviewerExpects: "Append-only journal_entries & postings tables, integer cents, CHECK (amount > 0), signed balance computation, and deferred constraint triggers verifying SUM(debits) = SUM(credits) at transaction COMMIT.",
          trapToAvoid: "Storing only a mutable `balance` column on the `accounts` table without immutable ledger postings.",
          modelAnswer: "<p>Use an append-only <code>postings</code> table linked to a <code>journal_entries</code> header, enforcing <code>CHECK (amount_cents &gt; 0)</code> and signed direction. A PostgreSQL <code>CONSTRAINT TRIGGER ... DEFERRABLE INITIALLY DEFERRED</code> verifies at commit time that net debits equal credits for every touched journal entry, while materialized account balances are updated atomically under row locks.</p>"
        },
        {
          targetFirms: "Modern Treasury, Razorpay, Coinbase",
          question: "If a ledger table grows to 5 billion rows, how do you read an account balance in under 2ms without summing all historical postings on every request?",
          whatInterviewerExpects: "Maintaining a materialized current balance row (<code>accounts.settled_balance_cents</code>) updated atomically in the same ACID transaction under row locks, or periodic balance checkpoints/snapshots reconciled asynchronously against postings.",
          trapToAvoid: "Running <code>SELECT SUM(...) FROM ledger_postings WHERE account_id = $1</code> on every single API read at 5B rows.",
          modelAnswer: "<p>While <code>ledger_postings</code> remains the immutable source of truth, we maintain a cached authoritative balance column on the <code>accounts</code> table updated inside the exact same ACID transaction (under sorted <code>SELECT ... FOR UPDATE</code> locks) whenever postings are inserted. Periodically, an offline reconciliation job verifies that <code>accounts.balance_cents</code> equals <code>SUM(postings)</code> from the last checkpoint.</p>"
        }
      ],
      problemStatement: `<p>Implement <code>postJournalEntry(ledgerState, entry)</code> where <code>ledgerState</code> is a map of <code>{ [accountId]: number }</code> (current integer balances) and <code>entry</code> is <code>{ journalId, postings: [{ accountId, direction: 'DEBIT'|'CREDIT', amountCents }] }</code>.</p>
<p>Validation rules:</p>
<ul>
  <li><code>postings</code> must contain at least 2 lines, every <code>amountCents</code> must be a positive integer &gt; 0, and every <code>accountId</code> must exist in <code>ledgerState</code>.</li>
  <li><code>SUM(DEBIT amountCents)</code> must strictly equal <code>SUM(CREDIT amountCents)</code>.</li>
  <li>Assume asset/wallet accounts increase on <code>CREDIT</code> (<code>+amountCents</code>) and decrease on <code>DEBIT</code> (<code>-amountCents</code>). If any account lacks explicit <code>allowNegative: true</code> and its resulting balance would drop below 0, reject with <code>'INSUFFICIENT_FUNDS'</code>.</li>
</ul>
<p>Return <code>{ ok: true, error: null, balances: updatedLedgerState }</code> on success or <code>{ ok: false, error: reasonCode, balances: ledgerState }</code> on failure (without mutating input).</p>`,
      functionName: 'postJournalEntry',
      starterCode: `/**
 * @param {Object<string, number>} ledgerState
 * @param {{ journalId: string, allowNegative?: boolean, postings: Array<{accountId: string, direction: 'DEBIT'|'CREDIT', amountCents: number}> }} entry
 */
function postJournalEntry(ledgerState, entry) {
  // Implement double-entry invariant verification and atomic balance projection
}`,
      referenceSolution: `function postJournalEntry(ledgerState, entry) {
  const snapshot = { ...ledgerState };
  const postings = entry.postings || [];

  if (postings.length < 2) {
    return { ok: false, error: 'INVALID_POSTINGS_COUNT', balances: snapshot };
  }

  let debitSum = 0;
  let creditSum = 0;
  const nextBalances = { ...ledgerState };

  for (const p of postings) {
    if (!Number.isInteger(p.amountCents) || p.amountCents <= 0) {
      return { ok: false, error: 'INVALID_AMOUNT', balances: snapshot };
    }
    if (!Object.prototype.hasOwnProperty.call(nextBalances, p.accountId)) {
      return { ok: false, error: 'UNKNOWN_ACCOUNT', balances: snapshot };
    }
    if (p.direction === 'DEBIT') {
      debitSum += p.amountCents;
      nextBalances[p.accountId] -= p.amountCents;
    } else if (p.direction === 'CREDIT') {
      creditSum += p.amountCents;
      nextBalances[p.accountId] += p.amountCents;
    } else {
      return { ok: false, error: 'INVALID_DIRECTION', balances: snapshot };
    }
  }

  if (debitSum !== creditSum) {
    return { ok: false, error: 'UNBALANCED_JOURNAL', balances: snapshot };
  }

  if (!entry.allowNegative) {
    for (const accId of Object.keys(nextBalances)) {
      if (nextBalances[accId] < 0) {
        return { ok: false, error: 'INSUFFICIENT_FUNDS', balances: snapshot };
      }
    }
  }

  return { ok: true, error: null, balances: nextBalances };
}`,
      hints: [
        'Validate every posting first: integer positive <code>amountCents</code>, valid <code>accountId</code>, and valid direction.',
        'Apply changes to a cloned copy <code>nextBalances</code>, verify <code>debitSum === creditSum</code>, and check negative balances before returning.'
      ],
      tests: [
        {
          description: 'Posts balanced multi-leg split journal entry atomically',
          input: [
            { buyer: 10000, seller: 0, feeVault: 0 },
            {
              journalId: 'JRN-101',
              postings: [
                { accountId: 'buyer', direction: 'DEBIT', amountCents: 2500 },
                { accountId: 'seller', direction: 'CREDIT', amountCents: 2400 },
                { accountId: 'feeVault', direction: 'CREDIT', amountCents: 100 }
              ]
            }
          ],
          expected: {
            ok: true,
            error: null,
            balances: { buyer: 7500, seller: 2400, feeVault: 100 }
          }
        },
        {
          description: 'Rejects unbalanced journal entry leaving original balances intact',
          input: [
            { buyer: 5000, seller: 0 },
            {
              journalId: 'JRN-102',
              postings: [
                { accountId: 'buyer', direction: 'DEBIT', amountCents: 1000 },
                { accountId: 'seller', direction: 'CREDIT', amountCents: 999 }
              ]
            }
          ],
          expected: {
            ok: false,
            error: 'UNBALANCED_JOURNAL',
            balances: { buyer: 5000, seller: 0 }
          }
        },
        {
          description: 'Rejects entry causing negative balance when allowNegative is false',
          input: [
            { buyer: 400, seller: 100 },
            {
              journalId: 'JRN-103',
              postings: [
                { accountId: 'buyer', direction: 'DEBIT', amountCents: 500 },
                { accountId: 'seller', direction: 'CREDIT', amountCents: 500 }
              ]
            }
          ],
          expected: {
            ok: false,
            error: 'INSUFFICIENT_FUNDS',
            balances: { buyer: 400, seller: 100 }
          }
        }
      ]
    },

    // =========================================================================
    // TIER 2: POSTGRESQL STORAGE INTERNALS & INDEXING (Units 9-17)
    // =========================================================================
    {
      id: 'storage-09',
      title: 'Slotted Heap Page Allocator (8KB Page Layout)',
      tier: 'Tier 2: PostgreSQL Storage Internals & Indexing',
      difficulty: 'Intermediate',
      xp: 125,
      conceptExplanation: `<h4>PostgreSQL Slotted Page Architecture</h4>
<p>PostgreSQL stores table rows (tuples) inside fixed <strong>8 KB (8,192-byte) pages</strong> using a <strong>Slotted Page</strong> layout:</p>
<ul>
  <li><strong>PageHeaderData (24 bytes):</strong> Stores <code>pd_lsn</code>, <code>pd_lower</code> (end of line-pointer array, grows downward), and <code>pd_upper</code> (start of tuple space, grows upward).</li>
  <li><strong>Line Pointers (<code>ItemIdData</code>, 4 bytes each):</strong> Array growing downward from byte 24. Because external B-Tree indexes store a tuple ID <code>ctid = (page_id, slot_index)</code> rather than raw byte offsets, VACUUM/HOT can compact tuples inside the page by updating only the 4-byte slot pointer without rewriting every index!</li>
  <li><strong>Tuples:</strong> Grow upward from byte 8192 toward <code>pd_lower</code>. Free space equals <code>pd_upper - pd_lower</code>.</li>
</ul>`,
      mendixRosetta: {
        title: 'Mendix Equivalent: Underlying PostgreSQL Tuple Footprint of Entities',
        explanation: 'Every Mendix persistent entity creates a PostgreSQL table backed by 8KB slotted pages. Adding bloated 2KB string attributes onto frequently updated entities wastes page fillfactor and amplifies HOT update page splits.'
      },
      interviewQuestion: {
        targetFirms: 'Amazon RDS, Databricks, Snowflake, CockroachLabs',
        question: 'Why do PostgreSQL B-Tree indexes reference a (page, slot_index) CTID instead of a direct physical byte offset?',
        whatInterviewerExpects: 'Indirection allows intra-page tuple defragmentation (Page Pruning / HOT updates) to shift tuple bytes without touching any index entry.',
        trapToAvoid: 'Confusing Postgres heap-organized CTID with MySQL InnoDB clustered primary key lookups.',
        modelAnswer: '<p>A CTID identifies a slot index inside an 8KB page, not a raw byte offset. When PostgreSQL prunes dead tuples and compacts free space inside a page, only the 4-byte line pointer in the slot array updates its offset—every B-Tree index pointing to <code>(page, slot)</code> remains valid without expensive index maintenance.</p>'
      },
      beginnerGuide: `<h4>How PostgreSQL Actually Stores Rows Inside 8KB Files</h4>
<p>When you insert a row into PostgreSQL, it does not get saved as an individual file or a JSON blob. PostgreSQL slices every table into fixed <strong>8 KB (8,192-byte) pages</strong> (blocks) on disk and in RAM (<code>shared_buffers</code>).</p>
<p>Inside each 8KB page, PostgreSQL uses a clever layout called a <strong>Slotted Page</strong>:</p>
<ul>
  <li><strong>Header (24 bytes at the top):</strong> Tracks the page's WAL sequence (<code>pd_lsn</code>) and two boundary pointers: <code>pd_lower</code> and <code>pd_upper</code>.</li>
  <li><strong>Line Pointers / Slots (grow downward from top):</strong> Tiny 4-byte pointers saying "Tuple #1 lives at byte offset 8040".</li>
  <li><strong>Tuple Data (grows upward from bottom 8192):</strong> The actual row bytes are packed from the bottom up!</li>
  <li><strong>Free Space:</strong> The gap in the middle between <code>pd_lower</code> and <code>pd_upper</code>.</li>
</ul>
<h4>Why This Indirection Matters</h4>
<p>Every index entry points to a row's <code>ctid = (page_id, slot_number)</code>—never its raw byte address! If PostgreSQL later deletes dead rows and slides surviving rows toward byte 8192 to defragment space, it only updates the 4-byte slot pointer inside that page—saving us from rewriting dozens of B-Tree indexes!</p>`,
      mendixComparison: {
        inMendix: "Every persistent Mendix Entity maps to a PostgreSQL table made of 8KB slotted pages. Adding huge 2KB <code>String</code> attributes onto frequently updated Entities shrinks how many rows fit per 8KB page, causing more disk I/O and preventing intra-page HOT optimizations.",
        inFullStack: "In PostgreSQL, understanding slotted pages explains why wide <code>TEXT/JSONB</code> columns get offloaded to <code>TOAST</code> tables past ~2KB, and why setting <code>fillfactor = 80</code> reserves room on each 8KB page for lock-free HOT updates.",
        mentalBridge: "Picture an 8KB page like a binder where index tabs (slots) grow from the front cover and row pages grow from the back cover until they meet in the middle."
      },
      realtimeExample: {
        title: "Inspecting Physical 8KB Heap Pages & CTIDs With PostgreSQL pageinspect",
        scenario: "A <strong>NexusTrade</strong> SRE investigates why an active <code>order_books</code> table bloated despite having few live rows, checking per-page free space and tuple CTIDs directly.",
        code: `-- View physical (page_number, slot_index) CTID of rows
SELECT ctid, account_id, balance_cents
FROM accounts
LIMIT 5;
-- Example output: (0,1), (0,2), (0,4) -> notice slot 3 was deleted!

-- Inspect 8KB slotted page header using PostgreSQL pageinspect
CREATE EXTENSION IF NOT EXISTS pageinspect;
SELECT lower, upper, pagesize, (upper - lower) AS free_bytes
FROM page_header(get_raw_page('accounts', 0));

-- Reserve 20% free space per 8KB page for HOT updates
ALTER TABLE accounts SET (fillfactor = 80);`,
        walkthrough: "<code>get_raw_page</code> reads the raw 8,192-byte block #0. Watching <code>upper - lower</code> shows exact free space left in the middle of the page; setting <code>fillfactor = 80</code> keeps ~1.6KB open so subsequent balance updates stay on the same 8KB page."
      },
      interviewQuestions: [
        {
          targetFirms: "Amazon RDS, Databricks, Snowflake, CockroachLabs",
          question: "Why do PostgreSQL B-Tree indexes reference a (page, slot_index) CTID instead of a direct physical byte offset?",
          whatInterviewerExpects: "Indirection allows intra-page tuple defragmentation (Page Pruning / HOT updates) to shift tuple bytes without touching any index entry.",
          trapToAvoid: "Confusing Postgres heap-organized CTID with MySQL InnoDB clustered primary key lookups.",
          modelAnswer: "<p>A CTID identifies a slot index inside an 8KB page, not a raw byte offset. When PostgreSQL prunes dead tuples and compacts free space inside a page, only the 4-byte line pointer in the slot array updates its offset—every B-Tree index pointing to <code>(page, slot)</code> remains valid without expensive index maintenance.</p>"
        },
        {
          targetFirms: "Neon, Supabase, Google Cloud SQL",
          question: "What is PostgreSQL TOAST (The Oversized-Attribute Storage Technique), and why does it exist given the 8KB page limit?",
          whatInterviewerExpects: "PostgreSQL tuples cannot span multiple 8KB pages; once a row exceeds ~2KB (<code>TOAST_TUPLE_THRESHOLD</code>), Postgres compresses and/or moves large varlena columns (<code>TEXT</code>, <code>JSONB</code>, <code>BYTEA</code>) out-of-line into a separate TOAST table referenced by an 18-byte pointer.",
          trapToAvoid: "Thinking PostgreSQL splits a single 50KB row inline across seven consecutive heap pages.",
          modelAnswer: "<p>Because a PostgreSQL heap tuple must fit inside a single 8KB page (targeting at least 4 tuples per page), tuples exceeding ~2KB trigger <strong>TOAST</strong>. PostgreSQL first attempts LZ/PGLZ compression; if still too large, it chunks the oversized column into 2KB slices inside a sidecar <code>pg_toast</code> table and leaves a tiny pointer in the main heap row—keeping sequential scans of narrow columns fast.</p>"
        }
      ],
      problemStatement: `<p>Implement <code>allocateHeapTuple(page, tupleBytes)</code> simulating PostgreSQL's slotted 8KB page growth.</p>
<p><code>page</code> has <code>{ pageSize: number, pdLower: number, pdUpper: number, slots: Array<{ slotId: number, offset: number, length: number }> }</code>. Each new slot consumes <code>4</code> bytes at <code>pdLower</code>, and the tuple consumes <code>tupleBytes</code> downward from <code>pdUpper</code>.</p>
<ul>
  <li>Check whether free space <code>(page.pdUpper - page.pdLower) &gt;= 4 + tupleBytes</code>.</li>
  <li>If insufficient, return <code>{ ok: false, error: 'PAGE_FULL', page }</code>.</li>
  <li>Otherwise advance <code>pdLower += 4</code>, decrement <code>pdUpper -= tupleBytes</code>, append slot <code>{ slotId: page.slots.length + 1, offset: newPdUpper, length: tupleBytes }</code>, and return <code>{ ok: true, ctidSlot: newSlotId, freeSpace: newPdUpper - newPdLower, page: updatedPage }</code>.</li>
</ul>`,
      functionName: 'allocateHeapTuple',
      starterCode: `/**
 * @param {{ pageSize: number, pdLower: number, pdUpper: number, slots: Array<Object> }} page
 * @param {number} tupleBytes
 */
function allocateHeapTuple(page, tupleBytes) {
  // Implement slotted page dual-direction pointer allocation
}`,
      referenceSolution: `function allocateHeapTuple(page, tupleBytes) {
  const slotCost = 4;
  const free = page.pdUpper - page.pdLower;
  const clonedPage = {
    ...page,
    slots: page.slots.map(s => ({ ...s }))
  };

  if (tupleBytes <= 0) {
    return { ok: false, error: 'INVALID_TUPLE_SIZE', page: clonedPage };
  }
  if (free < slotCost + tupleBytes) {
    return { ok: false, error: 'PAGE_FULL', page: clonedPage };
  }

  const newPdLower = page.pdLower + slotCost;
  const newPdUpper = page.pdUpper - tupleBytes;
  const newSlotId = clonedPage.slots.length + 1;

  clonedPage.pdLower = newPdLower;
  clonedPage.pdUpper = newPdUpper;
  clonedPage.slots.push({ slotId: newSlotId, offset: newPdUpper, length: tupleBytes });

  return {
    ok: true,
    ctidSlot: newSlotId,
    freeSpace: newPdUpper - newPdLower,
    page: clonedPage
  };
}`,
      hints: [
        'Require <code>pdUpper - pdLower >= 4 + tupleBytes</code> to reserve both the 4-byte line pointer and tuple body.',
        '<code>pdLower</code> advances upward (+4) while <code>pdUpper</code> retreats downward (-tupleBytes).'
      ],
      tests: [
        {
          description: 'Allocates tuple and advances pdLower/pdUpper pointers accurately',
          input: [
            { pageSize: 8192, pdLower: 24, pdUpper: 8192, slots: [] },
            128
          ],
          expected: {
            ok: true,
            ctidSlot: 1,
            freeSpace: 8036,
            page: {
              pageSize: 8192,
              pdLower: 28,
              pdUpper: 8064,
              slots: [{ slotId: 1, offset: 8064, length: 128 }]
            }
          }
        },
        {
          description: 'Rejects allocation with PAGE_FULL when free space cannot cover slot + tuple',
          input: [
            { pageSize: 8192, pdLower: 4000, pdUpper: 4100, slots: [] },
            97
          ],
          expected: {
            ok: false,
            error: 'PAGE_FULL',
            page: { pageSize: 8192, pdLower: 4000, pdUpper: 4100, slots: [] }
          }
        },
        {
          description: 'Succeeds at exact boundary freeSpace == 4 + tupleBytes leaving 0 bytes free',
          input: [
            { pageSize: 8192, pdLower: 4000, pdUpper: 4100, slots: [] },
            96
          ],
          expected: {
            ok: true,
            ctidSlot: 1,
            freeSpace: 0,
            page: {
              pageSize: 8192,
              pdLower: 4004,
              pdUpper: 4004,
              slots: [{ slotId: 1, offset: 4004, length: 96 }]
            }
          }
        }
      ]
    },
    {
      id: 'storage-10',
      title: 'B+Tree Index Lookup & Range Scan Simulator',
      tier: 'Tier 2: PostgreSQL Storage Internals & Indexing',
      difficulty: 'Intermediate',
      xp: 125,
      conceptExplanation: `<h4>How PostgreSQL B-Trees Achieve 3-Hop Lookups Across Billions of Rows</h4>
<p>PostgreSQL indexes default to a modified <strong>Lehman-Yao B+Tree</strong>:</p>
<ul>
  <li><strong>Internal (Branch) Nodes:</strong> Hold routing separator keys and child page pointers—no row data, maximizing fanout (often 200–500 keys per 8KB page).</li>
  <li><strong>Leaf Nodes:</strong> Store sorted <code>(key, ctid)</code> pairs AND a horizontal sibling pointer (<code>nextLeaf</code>) forming a linked list at the bottom level.</li>
  <li><strong>Range Scans:</strong> A query like <code>WHERE amount BETWEEN 100 AND 500</code> traverses the root down to the first leaf containing <code>&gt;= 100</code> in <code>O(log_B N)</code>, then walks horizontally via leaf sibling pointers without re-traversing upper tree levels!</li>
</ul>`,
      mendixRosetta: {
        title: 'Mendix Equivalent: Indexing Entity Attributes for XPath Range Searches',
        explanation: 'Without an Index configured on CreatedDate or OrderAmount in the Mendix Domain Model, every search forces a full PostgreSQL Seq Scan. Adding a B-Tree index lets range filters seek directly to the start leaf and scan sequentially across sibling leaves.'
      },
      interviewQuestion: {
        targetFirms: 'Google, Meta, Microsoft, Flipkart',
        question: 'Why do databases use B+Trees with high fanout instead of Binary Search Trees (AVL/Red-Black) on disk?',
        whatInterviewerExpects: 'Alignment with 4KB/8KB disk/OS pages, minimizing random disk/buffer-pool I/O depth (log_500(10^9) ≈ 3 hops vs log_2(10^9) ≈ 30 hops), and sequential leaf linking for range queries.',
        trapToAvoid: 'Saying "B+Trees are O(log N) and BSTs are O(log N) so they are the same asymptotic speed."',
        modelAnswer: '<p>Big-O hides the base of the logarithm, which determines disk page hops. A binary tree of 1 billion keys has height ~30 (30 separate page fetches), whereas an 8KB-aligned B+Tree with fanout ~300 has height 3–4—and internal levels stay pinned in <code>shared_buffers</code>. Furthermore, leaf sibling pointers let range queries stream sequentially without backtracking up the tree.</p>'
      },
      beginnerGuide: `<h4>How B+Trees Search 1 Billion Rows in Just 3 Hops</h4>
<p>Without an index, finding <code>WHERE order_id = 849201</code> forces PostgreSQL to read every 8KB page from start to finish (a <strong>Sequential Scan</strong>)—taking seconds on large tables. Why doesn't PostgreSQL just use a classic Binary Search Tree (BST)?</p>
<p>Because on disk or in RAM, reading a node means fetching an entire 8KB page! A Binary Tree has only 2 children per node, so 1 billion rows would be 30 levels deep (30 separate page fetches!). A <strong>B+Tree</strong> packs 300–500 sorted keys into every single 8KB page:</p>
<ol>
  <li><strong>Internal (Branch) Nodes:</strong> Store only routing keys and child page numbers—zero actual row data—so hundreds of branches fit in one 8KB page. That keeps a 1-billion-row tree only <strong>3 to 4 levels tall</strong>!</li>
  <li><strong>Leaf Nodes:</strong> Store the sorted keys paired with tuple pointers (<code>ctid</code>), PLUS a horizontal <strong>sibling link (<code>nextLeaf</code>)</strong> connecting every leaf left-to-right.</li>
  <li><strong>Instant Range Scans:</strong> For <code>WHERE price BETWEEN 100 AND 200</code>, PostgreSQL takes 3 hops down to the leaf for <code>100</code>, then simply walks sideways along leaf sibling pointers until <code>200</code>—never climbing back up the tree!</li>
</ol>`,
      mendixComparison: {
        inMendix: "In Mendix Domain Models, adding an <strong>Index</strong> on <code>OrderDate</code> or <code>ReferenceCode</code> instructs PostgreSQL to maintain a B+Tree index for that attribute. Without it, every XPath range retrieve like <code>[OrderDate &gt;= $Start and OrderDate &lt;= $End]</code> scans the entire entity table.",
        inFullStack: "In PostgreSQL, <code>CREATE INDEX</code> builds a Lehman-Yao B+Tree by default, enabling <code>O(log_B N)</code> point lookups and horizontal leaf-linked range scans in sub-millisecond time.",
        mentalBridge: "Picture a B+Tree like a library directory: 3 quick directory hops land you on the exact shelf (leaf page), and then you just read books left-to-right along the shelf."
      },
      realtimeExample: {
        title: "B+Tree Index Range Scan Over Intraday Trade Timestamps",
        scenario: "<strong>NexusTrade</strong> queries all trades placed in a 5-minute market window. A B+Tree index on <code>executed_at</code> seeks directly to the window start and streams leaf pages horizontally.",
        code: `-- Default PostgreSQL index is a Lehman-Yao B+Tree
CREATE INDEX idx_trades_executed_at ON trades (executed_at);

-- Traverses ~3 internal levels to 09:30:00 leaf, then scans sibling leaves to 09:35:00
EXPLAIN (ANALYZE, BUFFERS)
SELECT id, symbol, price_cents
FROM trades
WHERE executed_at >= '2026-11-29T09:30:00Z'
  AND executed_at <  '2026-11-29T09:35:00Z';`,
        walkthrough: "Even on a 500-million-row <code>trades</code> table, the root and intermediate B+Tree levels stay pinned in <code>shared_buffers</code>, so finding the starting timestamp takes ~3 memory lookups followed by contiguous leaf traversal."
      },
      interviewQuestions: [
        {
          targetFirms: "Google, Meta, Microsoft, Flipkart",
          question: "Why do databases use B+Trees with high fanout instead of Binary Search Trees (AVL/Red-Black) on disk?",
          whatInterviewerExpects: "Alignment with 4KB/8KB disk/OS pages, minimizing random disk/buffer-pool I/O depth (log_500(10^9) ≈ 3 hops vs log_2(10^9) ≈ 30 hops), and sequential leaf linking for range queries.",
          trapToAvoid: "Saying \"B+Trees are O(log N) and BSTs are O(log N) so they are the same asymptotic speed.\"",
          modelAnswer: "<p>Big-O hides the base of the logarithm, which determines disk page hops. A binary tree of 1 billion keys has height ~30 (30 separate page fetches), whereas an 8KB-aligned B+Tree with fanout ~300 has height 3–4—and internal levels stay pinned in <code>shared_buffers</code>. Furthermore, leaf sibling pointers let range queries stream sequentially without backtracking up the tree.</p>"
        },
        {
          targetFirms: "Amazon, Databricks, Uber",
          question: "What is the difference between a B-Tree and a B+Tree, and why does PostgreSQL (like almost all RDBMS) prefer B+Tree semantics?",
          whatInterviewerExpects: "In a classic B-Tree, row pointers/data live in internal nodes too, shrinking fanout and complicating range scans; in a B+Tree, all row CTIDs live exclusively in linked leaf nodes, maximizing internal fanout and making range scans linear.",
          trapToAvoid: "Saying PostgreSQL <code>USING btree</code> does not link leaf pages horizontally.",
          modelAnswer: "<p>A classic B-Tree stores data pointers in internal branch nodes as well as leaves, reducing keys per page (increasing tree height) and forcing in-order tree traversal for ranges. A <strong>B+Tree</strong> (which PostgreSQL implements via Lehman-Yao B+Trees despite calling the access method <code>btree</code>) stores payload CTIDs only in leaf nodes and links leaves with sibling pointers—maximizing branch fanout and enabling fast horizontal range scans.</p>"
        }
      ],
      problemStatement: `<p>Implement <code>btreeRangeScan(tree, minKey, maxKey)</code> over a simplified B+Tree representation.</p>
<p><code>tree</code> has:</p>
<ul>
  <li><code>rootId</code>: node ID string</li>
  <li><code>nodes</code>: dictionary keyed by node ID:
    <ul>
      <li>Internal node: <code>{ type: 'internal', keys: number[], children: string[] }</code> (if <code>target &lt; keys[i]</code> follow <code>children[i]</code>; if <code>target &gt;= keys[last]</code> follow <code>children[keys.length]</code>).</li>
      <li>Leaf node: <code>{ type: 'leaf', entries: Array&lt;{ key: number, ctid: string }&gt;, next: string|null }</code>.</li>
    </ul>
  </li>
</ul>
<p>Descend from <code>rootId</code> to the first leaf potentially containing <code>minKey</code>, then follow <code>next</code> pointers until keys exceed <code>maxKey</code>. Return <code>{ visitedNodes: string[], matches: Array&lt;{ key: number, ctid: string }&gt; }</code>.</p>`,
      functionName: 'btreeRangeScan',
      starterCode: `/**
 * @param {{ rootId: string, nodes: Object }} tree
 * @param {number} minKey
 * @param {number} maxKey
 */
function btreeRangeScan(tree, minKey, maxKey) {
  // Implement B+Tree root-to-leaf descent + horizontal leaf scan
}`,
      referenceSolution: `function btreeRangeScan(tree, minKey, maxKey) {
  const visitedNodes = [];
  const matches = [];
  let currId = tree.rootId;

  while (currId) {
    const node = tree.nodes[currId];
    if (!node) break;
    visitedNodes.push(currId);

    if (node.type === 'internal') {
      let childIdx = node.keys.length;
      for (let i = 0; i < node.keys.length; i++) {
        if (minKey < node.keys[i]) {
          childIdx = i;
          break;
        }
      }
      currId = node.children[childIdx];
    } else {
      break;
    }
  }

  // Horizontal scan across leaf chain
  while (currId) {
    const leaf = tree.nodes[currId];
    if (!leaf || leaf.type !== 'leaf') break;
    if (!visitedNodes.includes(currId)) visitedNodes.push(currId);

    let exceeded = false;
    for (const entry of leaf.entries) {
      if (entry.key > maxKey) {
        exceeded = true;
        break;
      }
      if (entry.key >= minKey) {
        matches.push({ key: entry.key, ctid: entry.ctid });
      }
    }
    if (exceeded) break;
    currId = leaf.next;
  }

  return { visitedNodes, matches };
}`,
      hints: [
        'In internal nodes, scan <code>node.keys</code> to find the first separator strictly greater than <code>minKey</code>; that index points to <code>node.children[i]</code>.',
        'Once at the starting leaf, iterate <code>leaf.entries</code> collecting <code>minKey &lt;= key &lt;= maxKey</code>, and follow <code>leaf.next</code> only if <code>maxKey</code> has not been exceeded.'
      ],
      tests: [
        {
          description: 'Traverses root to starting leaf and walks sibling leaf pointer for range scan',
          input: [
            {
              rootId: 'R',
              nodes: {
                R: { type: 'internal', keys: [30, 60], children: ['L1', 'L2', 'L3'] },
                L1: { type: 'leaf', entries: [{ key: 10, ctid: '0,1' }, { key: 25, ctid: '0,2' }], next: 'L2' },
                L2: { type: 'leaf', entries: [{ key: 30, ctid: '0,3' }, { key: 45, ctid: '0,4' }], next: 'L3' },
                L3: { type: 'leaf', entries: [{ key: 60, ctid: '0,5' }, { key: 80, ctid: '0,6' }], next: null }
              }
            },
            25,
            45
          ],
          expected: {
            visitedNodes: ['R', 'L1', 'L2', 'L3'],
            matches: [
              { key: 25, ctid: '0,2' },
              { key: 30, ctid: '0,3' },
              { key: 45, ctid: '0,4' }
            ]
          }
        },
        {
          description: 'Stops immediately at leaf when range exceeds maxKey without visiting trailing leaves',
          input: [
            {
              rootId: 'R',
              nodes: {
                R: { type: 'internal', keys: [50], children: ['L1', 'L2'] },
                L1: { type: 'leaf', entries: [{ key: 10, ctid: '0,1' }, { key: 20, ctid: '0,2' }, { key: 40, ctid: '0,3' }], next: 'L2' },
                L2: { type: 'leaf', entries: [{ key: 50, ctid: '0,4' }], next: null }
              }
            },
            15,
            25
          ],
          expected: {
            visitedNodes: ['R', 'L1'],
            matches: [{ key: 20, ctid: '0,2' }]
          }
        },
        {
          description: 'Routes keys >= last separator to rightmost child leaf',
          input: [
            {
              rootId: 'R',
              nodes: {
                R: { type: 'internal', keys: [30], children: ['L1', 'L2'] },
                L1: { type: 'leaf', entries: [{ key: 10, ctid: '0,1' }], next: 'L2' },
                L2: { type: 'leaf', entries: [{ key: 30, ctid: '0,2' }, { key: 99, ctid: '0,3' }], next: null }
              }
            },
            99,
            120
          ],
          expected: {
            visitedNodes: ['R', 'L2'],
            matches: [{ key: 99, ctid: '0,3' }]
          }
        }
      ]
    },
    {
      id: 'storage-11',
      title: 'B+Tree Leaf Split & Key Promotion Mechanics',
      tier: 'Tier 2: PostgreSQL Storage Internals & Indexing',
      difficulty: 'Intermediate',
      xp: 150,
      conceptExplanation: `<h4>Write Amplification from B-Tree Page Splits &amp; UUIDv4 Fragmentation</h4>
<p>When an indexed column is inserted into a full 8KB B-Tree leaf page, PostgreSQL performs a <strong>50/50 Page Split</strong> (or 90/10 on monotonic right-edge appends):</p>
<ol>
  <li>Insert the new key into sorted order.</li>
  <li>Allocate a new right leaf page, moving the upper half of entries to the right page and linking <code>left.next = right</code>.</li>
  <li>Promote the separator key (the smallest key of the right leaf in a B+Tree) up into the parent internal node.</li>
</ol>
<p>Inserting random <strong>UUIDv4</strong> primary keys hits random leaf pages across the entire tree, destroying buffer cache locality and causing constant 50%-full fragmented pages—whereas time-ordered <strong>UUIDv7</strong> or <code>BIGINT</code> sequences append cleanly to the rightmost leaf.</p>`,
      mendixRosetta: {
        title: 'Mendix Equivalent: AutoNumber vs Random UUID Primary Key Performance',
        explanation: 'Mendix internal object IDs use monotonic sequences per entity, keeping PostgreSQL primary key B-Tree inserts at the rightmost edge. Exposing random UUIDv4 keys as primary indexed identifiers in high-write microservice tables causes severe B-Tree page splitting and WAL amplification.'
      },
      interviewQuestion: {
        targetFirms: 'Uber, Netflix, Shopify, Razorpay',
        question: 'Why does indexing a random UUIDv4 primary key degrade PostgreSQL write throughput compared to UUIDv7 or BIGINT?',
        whatInterviewerExpects: 'Explanation of random leaf page touches, buffer pool cache thrashing (dirtying non-hot pages), 50% fill-factor fragmentation from mid-tree splits, and full-page WAL writes.',
        trapToAvoid: 'Focusing solely on 16-byte vs 8-byte key size without explaining B-Tree insertion locality and page splits.',
        modelAnswer: '<p>Monotonic keys (<code>BIGINT</code>, <code>UUIDv7</code>) always insert into the single rightmost leaf page, which stays hot in <code>shared_buffers</code> and splits cleanly. Random UUIDv4 keys scatter writes uniformly across all leaf pages; once the index exceeds RAM, nearly every insert incurs a random disk read, causes frequent mid-tree 50/50 page splits, and triggers extra WAL full-page images.</p>'
      },
      beginnerGuide: `<h4>Why Random UUID Primary Keys Slow Down Huge Databases</h4>
<p>Every B+Tree leaf page holds at most ~300–500 sorted keys inside 8KB. What happens when a new row arrives and its target leaf page is already 100% full?</p>
<p>PostgreSQL must perform a <strong>Page Split</strong>: it allocates a brand-new 8KB page, moves half the keys to the new right-hand page, links the two leaf pages together, and promotes the smallest key of the right page up into the parent branch node. Now compare two primary key choices:</p>
<ol>
  <li><strong>Monotonic Keys (<code>BIGINT</code> sequence or <code>UUIDv7</code>):</strong> Every new insert goes strictly to the <em>rightmost</em> leaf page. Only that single leaf page needs to stay in RAM (<code>shared_buffers</code>), and when it fills, PostgreSQL does a clean 90/10 split leaving old pages packed densely!</li>
  <li><strong>Random <code>UUIDv4</code>:</strong> Every insert picks a random leaf page somewhere across a 50GB index. Once the index outgrows RAM, almost every single <code>INSERT</code> triggers a random disk read, splits mid-tree pages 50/50 (leaving half-empty bloated pages), and floods the WAL log with full-page writes!</li>
</ol>`,
      mendixComparison: {
        inMendix: "Mendix internal object IDs use monotonic sequences per entity, keeping primary-key inserts cleanly on the rightmost B+Tree leaf page. However, if you add an indexed random <code>UUIDv4</code> external correlation ID on a 100M-row Entity, every commit suffers random B+Tree page splits.",
        inFullStack: "In PostgreSQL 17/18 and Node.js, prefer <code>BIGINT GENERATED ALWAYS AS IDENTITY</code> internally (or time-ordered <code>UUIDv7</code> / ULID for public IDs) so B+Tree inserts remain append-friendly while still being globally unique.",
        mentalBridge: "Monotonic IDs (<code>BIGINT</code> / <code>UUIDv7</code>) act like appending lines to the last page of a notebook; random <code>UUIDv4</code> forces you to rip open random middle pages and tape in extra half-sheets."
      },
      realtimeExample: {
        title: "Migrating High-Write Trade Events From Random UUIDv4 to Time-Ordered UUIDv7",
        scenario: "<strong>NexusTrade</strong> ingests 20,000 order events/second. Switching the primary key default from <code>gen_random_uuid()</code> (UUIDv4) to time-ordered <code>UUIDv7</code> keeps the active rightmost B+Tree leaf pinned in RAM.",
        code: `-- Avoid at high write scale (random B-Tree page splits across entire index):
-- id UUID PRIMARY KEY DEFAULT gen_random_uuid()

-- Prefer BIGINT IDENTITY internally or time-sorted UUIDv7 externally:
CREATE TABLE order_events (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  public_id UUID NOT NULL DEFAULT uuidv7(), -- PG18 native or app-generated UUIDv7
  account_id BIGINT NOT NULL,
  payload JSONB NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE UNIQUE INDEX idx_order_events_public_id ON order_events (public_id);`,
        walkthrough: "Because <code>id</code> and <code>UUIDv7</code> both increase monotonically with time, every incoming insert hits the rightmost leaf page of both indexes, cutting buffer cache misses and WAL full-page image volume dramatically."
      },
      interviewQuestions: [
        {
          targetFirms: "Uber, Netflix, Shopify, Razorpay",
          question: "Why does indexing a random UUIDv4 primary key degrade PostgreSQL write throughput compared to UUIDv7 or BIGINT?",
          whatInterviewerExpects: "Explanation of random leaf page touches, buffer pool cache thrashing (dirtying non-hot pages), 50% fill-factor fragmentation from mid-tree splits, and full-page WAL writes.",
          trapToAvoid: "Focusing solely on 16-byte vs 8-byte key size without explaining B-Tree insertion locality and page splits.",
          modelAnswer: "<p>Monotonic keys (<code>BIGINT</code>, <code>UUIDv7</code>) always insert into the single rightmost leaf page, which stays hot in <code>shared_buffers</code> and splits cleanly. Random UUIDv4 keys scatter writes uniformly across all leaf pages; once the index exceeds RAM, nearly every insert incurs a random disk read, causes frequent mid-tree 50/50 page splits, and triggers extra WAL full-page images.</p>"
        },
        {
          targetFirms: "Stripe, Cloudflare, CockroachDB",
          question: "What is the one distributed-database scenario where monotonic auto-increment keys actually HURT write throughput (the \"Hot-Spot Append\" problem)?",
          whatInterviewerExpects: "In range-sharded distributed stores (Spanner, HBase, TiKV, CockroachDB), strictly monotonic keys route 100% of writes to a single shard/leader range (\"single-range hotspot\"), whereas UUIDv4 or hash-sharding spreads writes across nodes.",
          trapToAvoid: "Claiming monotonic keys are always better in distributed range-partitioned databases too.",
          modelAnswer: "<p>On a single PostgreSQL primary, rightmost-leaf append locality is ideal. However, in <strong>range-sharded distributed databases</strong> (like Google Spanner or CockroachDB), monotonically increasing IDs funnel every single insert onto the exact same rightmost Raft/Paxos range leader, creating a severe write hotspot. There, hash-prefixed keys, bit-reversed sequences, or shard-prefixed UUIDv7s distribute load evenly across all shards.</p>"
        }
      ],
      problemStatement: `<p>Implement <code>btreeInsertAndSplit(leafKeys, newKey, maxLeafKeys)</code> simulating a B+Tree leaf insertion and optional split.</p>
<ul>
  <li>Insert <code>newKey</code> into sorted <code>leafKeys</code> (ignore duplicate insertion or assume distinct keys; keep sorted ascending).</li>
  <li>If resulting length <code>&lt;= maxLeafKeys</code>, return <code>{ split: false, leftKeys: sorted, rightKeys: null, promotedKey: null }</code>.</li>
  <li>If length <code>&gt; maxLeafKeys</code>, split at <code>mid = Math.floor(sorted.length / 2)</code>: <code>leftKeys = sorted.slice(0, mid)</code>, <code>rightKeys = sorted.slice(mid)</code>, and <code>promotedKey = rightKeys[0]</code>.</li>
</ul>`,
      functionName: 'btreeInsertAndSplit',
      starterCode: `/**
 * @param {number[]} leafKeys
 * @param {number} newKey
 * @param {number} maxLeafKeys
 */
function btreeInsertAndSplit(leafKeys, newKey, maxLeafKeys) {
  // Implement sorted leaf insertion and B+Tree split with rightKeys[0] promotion
}`,
      referenceSolution: `function btreeInsertAndSplit(leafKeys, newKey, maxLeafKeys) {
  const sorted = leafKeys.slice();
  if (!sorted.includes(newKey)) {
    sorted.push(newKey);
    sorted.sort((a, b) => a - b);
  }

  if (sorted.length <= maxLeafKeys) {
    return { split: false, leftKeys: sorted, rightKeys: null, promotedKey: null };
  }

  const mid = Math.floor(sorted.length / 2);
  const leftKeys = sorted.slice(0, mid);
  const rightKeys = sorted.slice(mid);
  const promotedKey = rightKeys[0];

  return { split: true, leftKeys, rightKeys, promotedKey };
}`,
      hints: [
        'Clone <code>leafKeys</code>, insert <code>newKey</code>, and sort numerically ascending <code>(a, b) => a - b</code>.',
        'When overflowing <code>maxLeafKeys</code>, divide using <code>Math.floor(sorted.length / 2)</code> and promote the first key of the right leaf (B+Tree convention).'
      ],
      tests: [
        {
          description: 'Inserts without splitting when leaf remains within maxLeafKeys capacity',
          input: [[10, 30, 50], 20, 4],
          expected: { split: false, leftKeys: [10, 20, 30, 50], rightKeys: null, promotedKey: null }
        },
        {
          description: 'Splits overflowing leaf and promotes minimum key of right leaf',
          input: [[10, 20, 40, 50], 30, 4],
          expected: { split: true, leftKeys: [10, 20], rightKeys: [30, 40, 50], promotedKey: 30 }
        },
        {
          description: 'Handles odd capacity overflow cleanly',
          input: [[5, 15, 25], 10, 3],
          expected: { split: true, leftKeys: [5, 10], rightKeys: [15, 25], promotedKey: 15 }
        }
      ]
    },
    {
      id: 'storage-12',
      title: 'Composite Index Leftmost-Prefix Optimizer',
      tier: 'Tier 2: PostgreSQL Storage Internals & Indexing',
      difficulty: 'Intermediate',
      xp: 125,
      conceptExplanation: `<h4>Composite B-Tree Ordering &amp; The Equality-Range-Sort Rule</h4>
<p>A multi-column index on <code>(A, B, C)</code> sorts rows lexicographically: first by <code>A</code>, then by <code>B</code> within equal <code>A</code>, then by <code>C</code> within equal <code>(A, B)</code>.</p>
<ul>
  <li><strong>Leftmost Prefix:</strong> Filtering on <code>B</code> alone cannot seek directly in <code>(A, B, C)</code> because <code>B</code> values repeat across every distinct <code>A</code>.</li>
  <li><strong>Range Cutoff Rule:</strong> Once a column is matched with a range operator (<code>&gt;</code>, <code>&lt;</code>, <code>BETWEEN</code>), subsequent columns in the index are no longer globally contiguous—so equality filters should precede range filters!</li>
  <li><strong>Best Column Order Heuristic (ESR):</strong> <strong>E</strong>quality columns first, <strong>S</strong>ort (<code>ORDER BY</code>) columns next (if equality prefix matches), <strong>R</strong>ange columns last (unless range covers sort directly).</li>
</ul>`,
      mendixRosetta: {
        title: 'Mendix Equivalent: Multi-Attribute Composite Indexes in Domain Model',
        explanation: 'In Mendix Domain Model Entity -> Indexes tab, column ordering inside a multi-attribute index matters critically: putting (TenantId, Status, CreatedDate) accelerates WHERE tenant = X AND status = Y ORDER BY created_date, whereas (CreatedDate, TenantId) defeats equality seeking.'
      },
      interviewQuestion: {
        targetFirms: 'Meta, Amazon, Flipkart, PhonePe',
        question: 'Given `WHERE tenant_id = 5 AND created_at > \'2026-01-01\' AND status = \'ACTIVE\'`, should the composite index be `(tenant_id, created_at, status)` or `(tenant_id, status, created_at)`?',
        whatInterviewerExpects: 'Explaining why equality filters (`tenant_id`, `status`) must precede the range filter (`created_at`) so the B-Tree narrows to one contiguous range slice instead of scanning all statuses.',
        trapToAvoid: 'Saying column order does not matter because the query uses AND.',
        modelAnswer: '<p><code>(tenant_id, status, created_at)</code> is strictly superior. Both <code>tenant_id</code> and <code>status</code> are equality predicates, narrowing the B-Tree to a single sorted contiguous sub-range ordered by <code>created_at</code>. In <code>(tenant_id, created_at, status)</code>, the range scan on <code>created_at</code> spans rows of all statuses and forces the engine to filter <code>status</code> individually across the entire date window.</p>'
      },
      beginnerGuide: `<h4>Why Column Order in a Multi-Column Index Makes or Breaks Speed</h4>
<p>Suppose you create one composite index on <code>(country, city, signup_date)</code>. Think of it like a printed phone book sorted first by Country, then by City within each Country, and finally by Signup Date within each City.</p>
<ul>
  <li><strong>Leftmost Prefix Works:</strong> Looking up <code>country = 'IN' AND city = 'Chennai'</code> jumps straight to India → Chennai. Looking up just <code>country = 'IN'</code> also works!</li>
  <li><strong>Skipping the Leftmost Column Fails:</strong> Looking up <code>city = 'Chennai'</code> <em>without</em> <code>country</code> forces reading the entire phone book, because "Chennai" could appear under multiple sections—it is not grouped globally!</li>
  <li><strong>Range Cutoff Rule:</strong> Once you use a range check (<code>&gt;</code>, <code>&lt;</code>, <code>BETWEEN</code>) on a column, every column to its right is no longer contiguous! So always follow the <strong>ESR Rule</strong>: put <strong>E</strong>quality columns first, <strong>S</strong>ort columns next, and <strong>R</strong>ange columns last!</li>
</ul>`,
      mendixComparison: {
        inMendix: "In Mendix Domain Model Entity → Indexes, adding a multi-attribute index on <code>(CreatedDate, TenantId)</code> instead of <code>(TenantId, CreatedDate)</code> ruins XPath queries filtering <code>[Tenant = $T and CreatedDate &gt; $Start]</code> because the date range spans all tenants.",
        inFullStack: "In PostgreSQL, designing composite indexes with Equality columns before Range columns (<code>(tenant_id, status, created_at)</code>) narrows the B+Tree search to a single contiguous sorted slice.",
        mentalBridge: "A composite index <code>(A, B, C)</code> is a nested sort: equality predicates lock a single folder for <code>A</code> and <code>B</code>, leaving <code>C</code> cleanly sorted for range scans or <code>ORDER BY</code>."
      },
      realtimeExample: {
        title: "Applying the ESR (Equality-Sort-Range) Rule to NexusTrade Orders",
        scenario: "<strong>NexusTrade</strong> dashboards constantly query open orders for a tenant and symbol sorted newest-first after a timestamp. Reordering the composite index cuts query latency from 180ms to 0.4ms.",
        code: `-- Query pattern:
SELECT id, price_cents, qty, created_at
FROM orders
WHERE tenant_id = $1
  AND status = 'OPEN'
  AND created_at >= $2
ORDER BY created_at DESC
LIMIT 50;

-- Optimal Composite Index (Equality columns first, Range/Sort column last):
CREATE INDEX idx_orders_tenant_status_created
  ON orders (tenant_id, status, created_at DESC);

-- Notice: Postgres walks backward/forward directly on the matching leaf slice
-- and stops after 50 rows with ZERO in-memory sort step!`,
        walkthrough: "Both <code>tenant_id</code> and <code>status</code> are equality checks (<code>=</code>), locking the B+Tree to a single contiguous sub-tree where <code>created_at DESC</code> is already pre-sorted—eliminating sorting entirely!"
      },
      interviewQuestions: [
        {
          targetFirms: "Meta, Amazon, Flipkart, PhonePe",
          question: "Given `WHERE tenant_id = 5 AND created_at > '2026-01-01' AND status = 'ACTIVE'`, should the composite index be `(tenant_id, created_at, status)` or `(tenant_id, status, created_at)`?",
          whatInterviewerExpects: "Explaining why equality filters (`tenant_id`, `status`) must precede the range filter (`created_at`) so the B-Tree narrows to one contiguous range slice instead of scanning all statuses.",
          trapToAvoid: "Saying column order does not matter because the query uses AND.",
          modelAnswer: "<p><code>(tenant_id, status, created_at)</code> is strictly superior. Both <code>tenant_id</code> and <code>status</code> are equality predicates, narrowing the B-Tree to a single sorted contiguous sub-range ordered by <code>created_at</code>. In <code>(tenant_id, created_at, status)</code>, the range scan on <code>created_at</code> spans rows of all statuses and forces the engine to filter <code>status</code> individually across the entire date window.</p>"
        },
        {
          targetFirms: "Google, Uber, Razorpay",
          question: "If you already have a composite index on <code>(a, b, c)</code>, do you also need a separate single-column index on <code>(a)</code>? What about <code>(b)</code>?",
          whatInterviewerExpects: "An index on <code>(a)</code> is redundant because <code>(a, b, c)</code> already satisfies queries filtering on <code>(a)</code> or <code>(a, b)</code> via leftmost prefix—saving write/disk overhead; however, queries filtering solely on <code>(b)</code> cannot efficiently seek <code>(a, b, c)</code> unless Postgres does a skip-scan (rare/PG18+) or <code>(b)</code> has its own index.",
          trapToAvoid: "Creating separate <code>(a)</code>, <code>(a, b)</code>, and <code>(a, b, c)</code> indexes simultaneously without realizing the write amplification.",
          modelAnswer: "<p>You do <strong>not</strong> need a separate index on <code>(a)</code> or <code>(a, b)</code>—the composite index <code>(a, b, c)</code> already covers leftmost prefixes, and dropping redundant indexes reduces write amplification and vacuum work. By contrast, filtering on <code>(b)</code> alone generally cannot seek <code>(a, b, c)</code> when <code>a</code> has high cardinality, so <code>(b)</code> may warrant its own index if queried frequently.</p>"
        }
      ],
      problemStatement: `<p>Implement <code>selectBestIndex(indexes, equalityCols, rangeCol)</code> to score candidate composite indexes according to the Leftmost-Prefix + Equality-Before-Range rules.</p>
<ul>
  <li><code>indexes</code>: <code>[{ name: string, columns: string[] }]</code></li>
  <li><code>equalityCols</code>: array of column names filtered by <code>=</code></li>
  <li><code>rangeCol</code>: single optional string column filtered by range (<code>&gt;</code>, <code>&lt;</code>, <code>BETWEEN</code>), or <code>null</code>.</li>
</ul>
<p>Walk each index's <code>columns</code> from index <code>0</code>:</p>
<ul>
  <li>While the current column is in <code>equalityCols</code>, increment <code>matchedEquality</code>.</li>
  <li>The first column NOT in <code>equalityCols</code>: if it equals <code>rangeCol</code>, set <code>matchedRange = true</code> and STOP walking (range cuts off further B-Tree seekable prefix!). Otherwise STOP immediately.</li>
</ul>
<p>Score each index as <code>matchedEquality * 10 + (matchedRange ? 5 : 0)</code>. Return the winning <code>{ indexName, score, matchedEquality, matchedRange }</code> (tie-break by shorter index, then first in input array; if score is 0 for all, return <code>{ indexName: null, score: 0, matchedEquality: 0, matchedRange: false }</code>).</p>`,
      functionName: 'selectBestIndex',
      starterCode: `/**
 * @param {Array<{name: string, columns: string[]}>} indexes
 * @param {string[]} equalityCols
 * @param {string|null} rangeCol
 */
function selectBestIndex(indexes, equalityCols, rangeCol) {
  // Implement Leftmost-Prefix & Equality-Before-Range composite index scoring
}`,
      referenceSolution: `function selectBestIndex(indexes, equalityCols, rangeCol) {
  const eqSet = new Set(equalityCols || []);
  let best = { indexName: null, score: 0, matchedEquality: 0, matchedRange: false, len: Infinity };

  for (const idx of indexes) {
    let matchedEquality = 0;
    let matchedRange = false;

    for (const col of idx.columns) {
      if (eqSet.has(col)) {
        matchedEquality++;
      } else {
        if (rangeCol && col === rangeCol) {
          matchedRange = true;
        }
        break;
      }
    }

    const score = matchedEquality * 10 + (matchedRange ? 5 : 0);
    if (
      score > best.score ||
      (score > 0 && score === best.score && idx.columns.length < best.len)
    ) {
      best = {
        indexName: idx.name,
        score,
        matchedEquality,
        matchedRange,
        len: idx.columns.length
      };
    }
  }

  return {
    indexName: best.indexName,
    score: best.score,
    matchedEquality: best.matchedEquality,
    matchedRange: best.matchedRange
  };
}`,
      hints: [
        'Iterate each index starting from position 0 and break as soon as a column is not in <code>equalityCols</code>.',
        'Only match <code>rangeCol</code> at the exact first non-equality position; columns after a range filter cannot participate in the contiguous B-Tree seek.'
      ],
      tests: [
        {
          description: 'Prefers (tenant_id, status, created_at) over (tenant_id, created_at, status)',
          input: [
            [
              { name: 'idx_bad', columns: ['tenant_id', 'created_at', 'status'] },
              { name: 'idx_good', columns: ['tenant_id', 'status', 'created_at'] }
            ],
            ['tenant_id', 'status'],
            'created_at'
          ],
          expected: {
            indexName: 'idx_good',
            score: 25,
            matchedEquality: 2,
            matchedRange: true
          }
        },
        {
          description: 'Returns null indexName when no index satisfies leftmost prefix',
          input: [
            [{ name: 'idx_a_b', columns: ['a', 'b'] }],
            ['b'],
            null
          ],
          expected: {
            indexName: null,
            score: 0,
            matchedEquality: 0,
            matchedRange: false
          }
        },
        {
          description: 'Tie-breaks identical scores by preferring narrower covering index',
          input: [
            [
              { name: 'idx_wide', columns: ['user_id', 'extra1', 'extra2'] },
              { name: 'idx_narrow', columns: ['user_id'] }
            ],
            ['user_id'],
            null
          ],
          expected: {
            indexName: 'idx_narrow',
            score: 10,
            matchedEquality: 1,
            matchedRange: false
          }
        }
      ]
    },
    {
      id: 'storage-13',
      title: 'Covering Indexes (`INCLUDE`) & Index-Only Scan Visibility Map',
      tier: 'Tier 2: PostgreSQL Storage Internals & Indexing',
      difficulty: 'Intermediate',
      xp: 150,
      conceptExplanation: `<h4>Eliminating Heap Fetches with Covering Indexes &amp; the Visibility Map</h4>
<p>A standard B-Tree index scan still jumps from each leaf <code>ctid</code> back to the 8KB heap page—causing expensive random I/O—for two reasons: (1) to fetch projected columns missing from the index, and (2) to verify MVCC tuple visibility (<code>xmin</code>/<code>xmax</code>), which is NOT stored inside the index!</p>
<p>PostgreSQL achieves a true <strong>Index-Only Scan</strong> (zero heap fetches) only when BOTH hold:</p>
<ol>
  <li>Every column referenced by <code>SELECT</code> and <code>WHERE</code> exists in the index key or its <code>INCLUDE (...)</code> payload.</li>
  <li>The target heap page's bit in the <strong>Visibility Map (VM)</strong> is marked <code>all-visible</code> (maintained by <code>VACUUM</code>), guaranteeing all rows on that heap page are visible to every active snapshot without reading the heap!</li>
</ol>`,
      mendixRosetta: {
        title: 'Mendix Equivalent: Selectively Projecting Columns vs Full Entity Retrieval',
        explanation: 'Retrieving whole Mendix Entity objects forces a SELECT * heap fetch for every matched row. Using OQL or Custom REST SQL with Covering Indexes (`INCLUDE`) fetches only needed fields directly from index pages.'
      },
      interviewQuestion: {
        targetFirms: 'Amazon, Microsoft, Databricks, Zerodha',
        question: 'Why does PostgreSQL sometimes still perform "Heap Fetches" during an Index-Only Scan in EXPLAIN ANALYZE?',
        whatInterviewerExpects: 'Explaining that PostgreSQL indexes do not store MVCC visibility metadata (xmin/xmax), so pages whose Visibility Map bit was cleared by recent writes require heap lookups until VACUUM marks them all-visible again.',
        trapToAvoid: 'Thinking "Index-Only Scan" guarantees zero heap page reads in PostgreSQL.',
        modelAnswer: '<p>PostgreSQL B-Tree entries only hold keys and CTIDs—never MVCC <code>xmin/xmax</code> transaction IDs. During an Index-Only Scan, PostgreSQL checks the <strong>Visibility Map</strong> for the target heap page. If the page is marked <code>all-visible</code>, it skips the heap. If recent INSERT/UPDATE/DELETE operations dirtied that page since the last <code>VACUUM</code>, the VM bit is cleared and PostgreSQL falls back to a heap fetch to check tuple visibility.</p>'
      },
      beginnerGuide: `<h4>Why Even an Indexed Query Still Hits Slow Disk Pages</h4>
<p>Imagine looking up a book in a library card catalog (the B-Tree index). The index card only tells you the shelf location (<code>ctid</code>)—not the book's summary! So for every single matching row, PostgreSQL must jump out of the index to a random 8KB table heap page to grab columns like <code>amount_cents</code> or <code>status</code>. If 5,000 rows match, that is up to 5,000 random heap jumps!</p>
<h4>How Covering Indexes + Visibility Map Achieve Zero-Heap Reads</h4>
<p>PostgreSQL solves this in two steps with an <strong>Index-Only Scan</strong>:</p>
<ol>
  <li><strong>Step 1 (<code>INCLUDE</code> payload):</strong> Add the extra columns you need in <code>SELECT</code> directly inside the index leaf using <code>CREATE INDEX ... ON postings (account_id, created_at) INCLUDE (amount_cents, direction)</code>. Unlike key columns, <code>INCLUDE</code> columns do not bloat internal branch nodes!</li>
  <li><strong>Step 2 (The Visibility Map):</strong> There is one catch—PostgreSQL indexes do <em>not</em> store MVCC transaction IDs (<code>xmin/xmax</code>)! So how does Postgres know a row wasn't just deleted by someone else? It checks a tiny 1-bit-per-page bitmap called the <strong>Visibility Map (VM)</strong>. If <code>VACUUM</code> recently marked that heap page <code>all-visible</code>, Postgres skips the heap completely!</li>
</ol>`,
      mendixComparison: {
        inMendix: "Mendix Entity Retrieves always fetch all attributes (<code>SELECT *</code>), defeating covering indexes because non-indexed columns force heap lookups on every matched row. Using OQL or Custom SQL projections that select only covered attributes allows PostgreSQL Index-Only Scans.",
        inFullStack: "In PostgreSQL, <code>CREATE INDEX ... INCLUDE (col1, col2)</code> combined with regular <code>AUTOVACUUM</code> updates to the Visibility Map enables pure Index-Only Scans with <code>Heap Fetches: 0</code>.",
        mentalBridge: "An <code>INCLUDE</code> covering index writes the needed answer right onto the library index card, and the Visibility Map stamps \"verified up-to-date\" so you never walk to the bookshelf."
      },
      realtimeExample: {
        title: "Zero-Heap Ledger Balance Summary With PostgreSQL INCLUDE Index",
        scenario: "<strong>NexusTrade</strong> sums daily debit/credit totals per account for portfolio widgets. Including <code>amount_cents</code> and <code>direction</code> eliminates thousands of random heap reads.",
        code: `CREATE INDEX idx_postings_acct_cover
  ON ledger_postings (account_id, created_at DESC)
  INCLUDE (amount_cents, direction);

EXPLAIN (ANALYZE, BUFFERS)
SELECT direction, SUM(amount_cents)
FROM ledger_postings
WHERE account_id = $1
  AND created_at >= now() - interval '30 days'
GROUP BY direction;

-- Look for this line in EXPLAIN ANALYZE:
-- -> Index Only Scan using idx_postings_acct_cover ...
--      Heap Fetches: 0`,
        walkthrough: "Because <code>account_id</code>, <code>created_at</code>, <code>amount_cents</code>, and <code>direction</code> all reside inside the index leaf pages—and <code>VACUUM</code> maintains the Visibility Map—PostgreSQL answers the entire query from index pages alone (<code>Heap Fetches: 0</code>)."
      },
      interviewQuestions: [
        {
          targetFirms: "Amazon, Microsoft, Databricks, Zerodha",
          question: "Why does PostgreSQL sometimes still perform \"Heap Fetches\" during an Index-Only Scan in EXPLAIN ANALYZE?",
          whatInterviewerExpects: "Explaining that PostgreSQL indexes do not store MVCC visibility metadata (xmin/xmax), so pages whose Visibility Map bit was cleared by recent writes require heap lookups until VACUUM marks them all-visible again.",
          trapToAvoid: "Thinking \"Index-Only Scan\" guarantees zero heap page reads in PostgreSQL.",
          modelAnswer: "<p>PostgreSQL B-Tree entries only hold keys and CTIDs—never MVCC <code>xmin/xmax</code> transaction IDs. During an Index-Only Scan, PostgreSQL checks the <strong>Visibility Map</strong> for the target heap page. If the page is marked <code>all-visible</code>, it skips the heap. If recent INSERT/UPDATE/DELETE operations dirtied that page since the last <code>VACUUM</code>, the VM bit is cleared and PostgreSQL falls back to a heap fetch to check tuple visibility.</p>"
        },
        {
          targetFirms: "Uber, Shopify, Neon",
          question: "What is the advantage of <code>CREATE INDEX idx ON t (a, b) INCLUDE (c)</code> versus <code>CREATE INDEX idx ON t (a, b, c)</code>?",
          whatInterviewerExpects: "<code>INCLUDE (c)</code> stores <code>c</code> ONLY in leaf pages (not internal branch pages), preserving higher branch fanout and allowing <code>UNIQUE (a, b) INCLUDE (c)</code> without making <code>c</code> part of the uniqueness constraint.",
          trapToAvoid: "Saying <code>INCLUDE (c)</code> is merely syntactic sugar with zero structural difference.",
          modelAnswer: "<p>Putting <code>c</code> inside <code>INCLUDE</code> stores it exclusively in B-Tree leaf nodes, keeping internal branch pages smaller with higher fanout (and supporting types like <code>JSONB</code> or un-sortable columns that lack B-Tree comparison operators!). Even more importantly, <code>CREATE UNIQUE INDEX ... ON t (a, b) INCLUDE (c)</code> enforces uniqueness solely on <code>(a, b)</code> while still covering <code>c</code>.</p>"
        }
      ],
      problemStatement: `<p>Implement <code>planScanStrategy(indexDef, requiredCols, candidatePages, visibilityMap)</code>.</p>
<ul>
  <li><code>indexDef</code>: <code>{ keyCols: string[], includeCols: string[] }</code></li>
  <li><code>requiredCols</code>: all columns needed by query <code>SELECT</code> + <code>WHERE</code></li>
  <li><code>candidatePages</code>: array of heap page IDs returned by the index search (e.g. <code>[10, 11, 12]</code>)</li>
  <li><code>visibilityMap</code>: object mapping <code>{ [pageId]: boolean }</code> (<code>true</code> means <code>all-visible</code>)</li>
</ul>
<p>Rules:</p>
<ul>
  <li>First check if every column in <code>requiredCols</code> is covered by <code>keyCols ∪ includeCols</code>. If NOT, return <code>{ scanType: 'INDEX_SCAN', heapFetches: candidatePages.length, missingCols }</code>.</li>
  <li>If covered, it uses <code>'INDEX_ONLY_SCAN'</code>, and <code>heapFetches</code> equals the count of <code>candidatePages</code> where <code>visibilityMap[pageId] !== true</code>. Return <code>{ scanType: 'INDEX_ONLY_SCAN', heapFetches, missingCols: [] }</code>.</li>
</ul>`,
      functionName: 'planScanStrategy',
      starterCode: `/**
 * @param {{ keyCols: string[], includeCols: string[] }} indexDef
 * @param {string[]} requiredCols
 * @param {number[]} candidatePages
 * @param {Object<string, boolean>} visibilityMap
 */
function planScanStrategy(indexDef, requiredCols, candidatePages, visibilityMap) {
  // Implement Covering Index & Visibility Map heap-fetch analyzer
}`,
      referenceSolution: `function planScanStrategy(indexDef, requiredCols, candidatePages, visibilityMap) {
  const covered = new Set([...(indexDef.keyCols || []), ...(indexDef.includeCols || [])]);
  const missingCols = requiredCols.filter(c => !covered.has(c));

  if (missingCols.length > 0) {
    return {
      scanType: 'INDEX_SCAN',
      heapFetches: candidatePages.length,
      missingCols
    };
  }

  let heapFetches = 0;
  for (const pageId of candidatePages) {
    if (visibilityMap[pageId] !== true) {
      heapFetches++;
    }
  }

  return {
    scanType: 'INDEX_ONLY_SCAN',
    heapFetches,
    missingCols: []
  };
}`,
      hints: [
        'Combine <code>keyCols</code> and <code>includeCols</code> into a <code>Set</code> to identify any <code>missingCols</code>.',
        'Even for <code>INDEX_ONLY_SCAN</code>, any page without <code>visibilityMap[pageId] === true</code> incurs 1 heap fetch for MVCC verification.'
      ],
      tests: [
        {
          description: 'Achieves zero heap fetches when covered and all pages are all-visible in VM',
          input: [
            { keyCols: ['account_id', 'created_at'], includeCols: ['amount_cents'] },
            ['account_id', 'amount_cents'],
            [101, 102, 103],
            { 101: true, 102: true, 103: true }
          ],
          expected: { scanType: 'INDEX_ONLY_SCAN', heapFetches: 0, missingCols: [] }
        },
        {
          description: 'Counts partial heap fetches on dirty pages missing all-visible VM bit',
          input: [
            { keyCols: ['account_id'], includeCols: ['balance'] },
            ['account_id', 'balance'],
            [10, 11, 12, 13],
            { 10: true, 11: false, 12: true }
          ],
          expected: { scanType: 'INDEX_ONLY_SCAN', heapFetches: 2, missingCols: [] }
        },
        {
          description: 'Falls back to INDEX_SCAN when SELECT needs uncovered column',
          input: [
            { keyCols: ['account_id'], includeCols: [] },
            ['account_id', 'iban', 'notes'],
            [1, 2],
            { 1: true, 2: true }
          ],
          expected: { scanType: 'INDEX_SCAN', heapFetches: 2, missingCols: ['iban', 'notes'] }
        }
      ]
    },
    {
      id: 'storage-14',
      title: 'Cost-Based Query Planner (Seq Scan vs Index Scan)',
      tier: 'Tier 2: PostgreSQL Storage Internals & Indexing',
      difficulty: 'Intermediate',
      xp: 125,
      conceptExplanation: `<h4>Why Indexes Can Be Slower Than Sequential Scans</h4>
<p>A common misconception is that the PostgreSQL query planner always prefers an Index Scan when an index exists. In reality, a <strong>Cost-Based Optimizer (CBO)</strong> compares estimated I/O + CPU cost using histogram statistics (<code>pg_statistic</code>):</p>
<ul>
  <li><strong>Sequential Scan:</strong> Reads all <code>totalPages</code> sequentially in large contiguous OS readahead chunks (low per-page cost <code>seqPageCost = 1.0</code>).</li>
  <li><strong>Index Scan:</strong> Walks the B-Tree, then performs random I/O jumps to heap pages for matching rows (higher per-page cost <code>randomPageCost = 4.0</code> on HDD, <code>1.1</code> on NVMe SSD!).</li>
  <li>When predicate <strong>selectivity</strong> is high (many rows match, e.g., &gt;15–20% of the table, such as <code>WHERE status = 'ACTIVE'</code> on a table that is 85% active), touching almost every heap page via random jumps is strictly slower than a single streaming Seq Scan!</li>
</ul>`,
      mendixRosetta: {
        title: 'Mendix Equivalent: Low-Selectivity Boolean Flags & Planner Choices',
        explanation: 'Adding an index on a Boolean attribute like IsActive (where 95% of rows are true) adds write overhead on every commit, yet PostgreSQL intentionally ignores the index and runs a Sequential Scan during queries for IsActive = true.'
      },
      interviewQuestion: {
        targetFirms: 'Amazon, Google, Oracle, Flipkart',
        question: 'Why did `EXPLAIN ANALYZE` choose a Sequential Scan even though there is a valid B-Tree index on the filtered column?',
        whatInterviewerExpects: 'Understanding of selectivity thresholds, random_page_cost vs seq_page_cost, tiny table size fitting in 1 page, or stale pg_statistic requiring ANALYZE.',
        trapToAvoid: 'Saying "the index is broken" or immediately recommending `enable_seqscan = off` in production.',
        modelAnswer: '<p>Either (1) the predicate matches a large fraction of rows (low selectivity), making random heap fetches costlier than sequential streaming under <code>random_page_cost</code>, (2) the table spans only a handful of pages, or (3) table statistics in <code>pg_statistic</code> are stale after bulk loads, which is fixed by running <code>ANALYZE</code> (or tuning <code>random_page_cost = 1.1</code> for SSDs).</p>'
      },
      beginnerGuide: `<h4>Why PostgreSQL Sometimes Ignores Your Brand-New Index</h4>
<p>A common shock for beginners: you create a B-Tree index on <code>orders(status)</code>, run <code>EXPLAIN SELECT * FROM orders WHERE status = 'SETTLED'</code>, and PostgreSQL runs a <strong>Sequential Scan</strong> anyway! Is the index broken? No—PostgreSQL is being smart!</p>
<h4>Sequential vs Random Page Cost</h4>
<ul>
  <li><strong>Sequential Scan:</strong> Reads 8KB table pages straight through from page 0 to page N in big contiguous disk bursts. Very cheap per page (<code>seq_page_cost = 1.0</code>).</li>
  <li><strong>Index Scan:</strong> Walks the B-Tree and then bounces randomly all over the heap table to grab matching rows (<code>random_page_cost = 4.0</code> on spinning disks, ~<code>1.1</code> on NVMe SSDs).</li>
</ul>
<p>If <code>status = 'SETTLED'</code> matches 85% of your table, an Index Scan would touch almost every single heap page <em>anyway</em>—plus pay extra B-Tree traversal and random-jump overhead! PostgreSQL's <strong>Cost-Based Optimizer (CBO)</strong> inspects table histograms (<code>pg_statistic</code>) and switches to a Sequential Scan whenever selectivity is too broad (or the table is tiny).</p>`,
      mendixComparison: {
        inMendix: "Developers often check \"Index\" on a Mendix Boolean attribute like <code>IsActive</code> (where 95% of records are <code>true</code>). PostgreSQL ignores that index on <code>[IsActive = true]</code> via Cost-Based Planning, yet you still pay B-Tree maintenance cost on every Mendix Object Commit!",
        inFullStack: "In PostgreSQL, use <strong>Partial Indexes</strong> (<code>WHERE is_active = false</code>) for skewed low-selectivity values, keep <code>ANALYZE</code> histograms fresh, and tune <code>random_page_cost = 1.1</code> on NVMe SSD cloud instances.",
        mentalBridge: "An index is like looking up words in a book's back-of-book index: awesome for finding 5 mentions of \"MVCC\", terrible if you want every page containing the word \"the\"."
      },
      realtimeExample: {
        title: "Fixing Skewed Status Queries With a Partial Index & SSD Cost Tuning",
        scenario: "In <strong>NexusTrade</strong>, 99.5% of orders are <code>SETTLED</code> and 0.5% are <code>PENDING_REVIEW</code>. A full index on <code>status</code> bloats writes and gets ignored for settled reads; a partial index stays tiny and blazingly fast.",
        code: `-- Bad: Indexes 100M settled rows that nobody seeks selectively
-- CREATE INDEX idx_orders_status ON orders (status);

-- Good: Partial B-Tree index covering ONLY the 0.5% rare pending rows!
CREATE INDEX idx_orders_pending_review
  ON orders (created_at)
  WHERE status = 'PENDING_REVIEW';

-- Tune SSD cost ratio & refresh planner histograms after bulk imports
SET random_page_cost = 1.1;
ANALYZE orders;`,
        walkthrough: "The partial index is ~200x smaller than a full-table index, stays permanently pinned in RAM, and guarantees the Cost-Based Planner chooses an instant Index Scan for <code>WHERE status = 'PENDING_REVIEW'</code> without penalizing settled writes."
      },
      interviewQuestions: [
        {
          targetFirms: "Amazon, Google, Oracle, Flipkart",
          question: "Why did `EXPLAIN ANALYZE` choose a Sequential Scan even though there is a valid B-Tree index on the filtered column?",
          whatInterviewerExpects: "Understanding of selectivity thresholds, random_page_cost vs seq_page_cost, tiny table size fitting in 1 page, or stale pg_statistic requiring ANALYZE.",
          trapToAvoid: "Saying \"the index is broken\" or immediately recommending `enable_seqscan = off` in production.",
          modelAnswer: "<p>Either (1) the predicate matches a large fraction of rows (low selectivity), making random heap fetches costlier than sequential streaming under <code>random_page_cost</code>, (2) the table spans only a handful of pages, or (3) table statistics in <code>pg_statistic</code> are stale after bulk loads, which is fixed by running <code>ANALYZE</code> (or tuning <code>random_page_cost = 1.1</code> for SSDs).</p>"
        },
        {
          targetFirms: "Databricks, Snowflake, Microsoft",
          question: "What is a Bitmap Index Scan in PostgreSQL, and when does the planner choose it between an Index Scan and a Sequential Scan?",
          whatInterviewerExpects: "For medium selectivity (e.g., 2%–15% of rows) or combining multiple indexes (<code>OR</code>/<code>AND</code>), Postgres scans the index(es) first to build an in-memory page bitmap, sorts heap page IDs in physical order to avoid random I/O bouncing, and reads each matching heap page at most once.",
          trapToAvoid: "Confusing PostgreSQL's ephemeral runtime Bitmap Heap Scan with Oracle's persistent on-disk Bitmap Index.",
          modelAnswer: "<p>When too many rows match for random single-row Index Scans yet too few for a full Seq Scan, PostgreSQL uses a <strong>Bitmap Index Scan + Bitmap Heap Scan</strong>. It scans the B-Tree(s) first, sets bits for matching heap pages in a RAM bitmap (even AND/OR-ing multiple indexes together!), and then reads those heap pages in ascending physical disk order—converting random I/O into sequential-like reads while never visiting the same page twice.</p>"
        }
      ],
      problemStatement: `<p>Implement <code>estimatePlanCost(stats, selectivity)</code> to pick the cheaper plan between <code>'SEQ_SCAN'</code> and <code>'INDEX_SCAN'</code>.</p>
<p><code>stats</code> has <code>{ totalRows, totalPages, seqPageCost, randomPageCost, cpuTupleCost }</code>, and <code>selectivity</code> is a fraction in <code>[0, 1]</code>.</p>
<ul>
  <li><code>seqCost = totalPages * seqPageCost + totalRows * cpuTupleCost</code></li>
  <li><code>matchedRows = Math.ceil(totalRows * selectivity)</code></li>
  <li><code>estimatedHeapPages = Math.min(totalPages, matchedRows)</code> (worst-case unclustered random page reads)</li>
  <li><code>indexCost = (3 * randomPageCost) + (estimatedHeapPages * randomPageCost) + (matchedRows * cpuTupleCost * 2)</code> (3 tree-descent I/Os + heap reads + index/heap CPU)</li>
</ul>
<p>Return <code>{ chosenPlan: indexCost < seqCost ? 'INDEX_SCAN' : 'SEQ_SCAN', seqCost, indexCost }</code> rounded to 2 decimal places.</p>`,
      functionName: 'estimatePlanCost',
      starterCode: `/**
 * @param {{ totalRows: number, totalPages: number, seqPageCost: number, randomPageCost: number, cpuTupleCost: number }} stats
 * @param {number} selectivity
 */
function estimatePlanCost(stats, selectivity) {
  // Implement PostgreSQL-inspired CBO plan cost comparison
}`,
      referenceSolution: `function estimatePlanCost(stats, selectivity) {
  const round2 = (n) => Math.round(n * 100) / 100;
  const seqCost = round2(stats.totalPages * stats.seqPageCost + stats.totalRows * stats.cpuTupleCost);

  const matchedRows = Math.ceil(stats.totalRows * selectivity);
  const estimatedHeapPages = Math.min(stats.totalPages, matchedRows);
  const indexCost = round2(
    3 * stats.randomPageCost +
    estimatedHeapPages * stats.randomPageCost +
    matchedRows * stats.cpuTupleCost * 2
  );

  const chosenPlan = indexCost < seqCost ? 'INDEX_SCAN' : 'SEQ_SCAN';
  return { chosenPlan, seqCost, indexCost };
}`,
      hints: [
        'Use <code>Math.ceil(totalRows * selectivity)</code> for <code>matchedRows</code> and cap <code>estimatedHeapPages</code> at <code>totalPages</code>.',
        'Round both costs via <code>Math.round(x * 100) / 100</code> before comparing <code>indexCost &lt; seqCost</code>.'
      ],
      tests: [
        {
          description: 'Selects INDEX_SCAN for highly selective 0.1% point lookup',
          input: [
            { totalRows: 100000, totalPages: 2000, seqPageCost: 1.0, randomPageCost: 4.0, cpuTupleCost: 0.01 },
            0.001
          ],
          expected: { chosenPlan: 'INDEX_SCAN', seqCost: 3000, indexCost: 414 }
        },
        {
          description: 'Selects SEQ_SCAN when 30% of rows match due to random_page_cost amplification',
          input: [
            { totalRows: 100000, totalPages: 2000, seqPageCost: 1.0, randomPageCost: 4.0, cpuTupleCost: 0.01 },
            0.30
          ],
          expected: { chosenPlan: 'SEQ_SCAN', seqCost: 3000, indexCost: 8612 }
        },
        {
          description: 'Switches favorably on fast NVMe SSD (randomPageCost = 1.1) at 5% selectivity',
          input: [
            { totalRows: 100000, totalPages: 5000, seqPageCost: 1.0, randomPageCost: 1.1, cpuTupleCost: 0.01 },
            0.03
          ],
          expected: { chosenPlan: 'INDEX_SCAN', seqCost: 6000, indexCost: 3363.3 }
        }
      ]
    },
    {
      id: 'storage-15',
      title: 'GIN Inverted Index Builder & JSONB Containment (`@>`)',
      tier: 'Tier 2: PostgreSQL Storage Internals & Indexing',
      difficulty: 'Intermediate',
      xp: 150,
      conceptExplanation: `<h4>PostgreSQL GIN (Generalized Inverted Index) Internals</h4>
<p>B-Trees fail when a single column holds composite values such as <code>TEXT[]</code> arrays, full-text <code>tsvector</code> tokens, or nested <code>JSONB</code> documents—because a B-Tree maps <em>one key → one row</em>.</p>
<p>A <strong>GIN Index</strong> inverts the mapping: it builds a B-Tree over individual extracted tokens/elements (<code>"tag:vip"</code>, <code>"tag:kyc"</code>), where each token entry points to a sorted <strong>Posting List</strong> (or Posting Tree for high-frequency tokens) of matching <code>ctid</code> row IDs. Queries like <code>tags @&gt; ARRAY['vip', 'kyc']</code> intersect those sorted posting lists in sub-millisecond time!</p>`,
      mendixRosetta: {
        title: 'Mendix Equivalent: Multi-Tag Filtering vs JSON String Parsing',
        explanation: 'In Mendix, storing JSON strings inside a String attribute forces linear table scans (`LIKE \'%vip%\'`). Migrating flexible metadata into a PostgreSQL JSONB column with a GIN index (`jsonb_path_ops`) enables instant multi-attribute containment queries.'
      },
      interviewQuestion: {
        targetFirms: 'Stripe, Uber, Notion, Atlassian',
        question: 'Compare PostgreSQL default `jsonb_ops` vs `jsonb_path_ops` GIN operator classes, and explain why GIN writes are buffered via `fastupdate`.',
        whatInterviewerExpects: 'Trade-off between supporting key-existence operators (`?`, `?|`) vs smaller hashed path-value footprints (`@>` only), and how the GIN pending list batches expensive inverted tree updates.',
        trapToAvoid: 'Assuming GIN indexes have zero write penalty on JSONB mutations.',
        modelAnswer: '<p>Default <code>jsonb_ops</code> indexes every key and value separately, supporting <code>?</code>, <code>?&amp;</code>, and <code>@&gt;</code> at a larger index footprint. <code>jsonb_path_ops</code> hashes each full root-to-leaf path+value into a single entry, shrinking index size ~3x for <code>@&gt;</code> containment. Because updating dozens of inverted posting lists per row write is costly, GIN buffers new entries in an unordered <strong>pending list</strong> (<code>fastupdate = on</code>) and merges them asynchronously during cleanup or VACUUM.</p>'
      },
      beginnerGuide: `<h4>Why B-Trees Fail on Arrays, Tags &amp; Nested JSON</h4>
<p>A B-Tree sorts one scalar value per row—great for <code>price = 100</code> or <code>created_at &gt; '2026-01-01'</code>. But suppose a trade row stores a <code>JSONB</code> metadata document like <code>{"strategy": "vwap", "flags": ["algo", "vip"]}</code> and you want to find every row containing <code>{"flags": ["vip"]}</code>.</p>
<p>A B-Tree on the JSONB column cannot look inside the JSON! Without a specialized index, PostgreSQL reads and parses every JSON document across millions of rows.</p>
<h4>The GIN Inverted Index Mental Model</h4>
<p>A <strong>GIN (Generalized Inverted Index)</strong> works exactly like the index at the back of a textbook:</p>
<ol>
  <li>Instead of mapping <em>Row → Keywords</em>, it inverts the map to <em>Keyword → Sorted List of Row IDs (Posting List)</em>.</li>
  <li>For example, token <code>"flags:vip"</code> maps to <code>[row 4, row 19, row 88]</code>, and <code>"strategy:vwap"</code> maps to <code>[row 19, row 42]</code>.</li>
  <li>When you query <code>metadata @&gt; '{"strategy":"vwap","flags":["vip"]}'</code>, PostgreSQL intersects those sorted posting lists and instantly finds <code>[row 19]</code> in under 1 millisecond!</li>
</ol>`,
      mendixComparison: {
        inMendix: "Storing raw JSON strings or comma-separated tags inside a Mendix String attribute forces slow <code>contains()</code> / <code>LIKE '%vip%'</code> table scans that bypass all B-Trees. Moving flexible attributes into a PostgreSQL <code>JSONB</code> column with a GIN index gives instant structured containment queries.",
        inFullStack: "In PostgreSQL, combining <code>JSONB</code> columns with <code>CREATE INDEX ... USING GIN (meta jsonb_path_ops)</code> and the containment operator <code>@&gt;</code> accelerates multi-key document filtering by 1,000x.",
        mentalBridge: "A B-Tree indexes whole values like a phone directory; a GIN index breaks documents/arrays into individual tokens and keeps a sorted list of matching rows for each token."
      },
      realtimeExample: {
        title: "Sub-Millisecond JSONB Compliance Tagging With GIN jsonb_path_ops",
        scenario: "<strong>NexusTrade</strong> attaches dynamic regulatory flags and venue metadata in a <code>JSONB</code> column on trade orders. Using <code>jsonb_path_ops</code> shrinks the GIN index ~3x while accelerating <code>@&gt;</code> lookups.",
        code: `CREATE TABLE order_audit (
  id BIGSERIAL PRIMARY KEY,
  metadata JSONB NOT NULL
);

-- jsonb_path_ops hashes full path+value pairs -> smaller & faster for @>
CREATE INDEX idx_order_audit_meta_gin
  ON order_audit USING GIN (metadata jsonb_path_ops);

-- Uses GIN Posting List intersection in < 1ms:
SELECT id, metadata
FROM order_audit
WHERE metadata @> '{"venue": "NSE", "flags": ["darkpool", "algo"]}';`,
        walkthrough: "Notice the <code>@&gt;</code> containment operator! Remember that writing <code>metadata-&gt;&gt;'venue' = 'NSE'</code> does <em>not</em> use a GIN index unless you add an expression B-Tree index; always query GIN indexes with <code>@&gt;</code>, <code>?</code>, or <code>?&amp;</code>."
      },
      interviewQuestions: [
        {
          targetFirms: "Stripe, Uber, Notion, Atlassian",
          question: "Compare PostgreSQL default `jsonb_ops` vs `jsonb_path_ops` GIN operator classes, and explain why GIN writes are buffered via `fastupdate`.",
          whatInterviewerExpects: "Trade-off between supporting key-existence operators (`?`, `?|`) vs smaller hashed path-value footprints (`@>` only), and how the GIN pending list batches expensive inverted tree updates.",
          trapToAvoid: "Assuming GIN indexes have zero write penalty on JSONB mutations.",
          modelAnswer: "<p>Default <code>jsonb_ops</code> indexes every key and value separately, supporting <code>?</code>, <code>?&amp;</code>, and <code>@&gt;</code> at a larger index footprint. <code>jsonb_path_ops</code> hashes each full root-to-leaf path+value into a single entry, shrinking index size ~3x for <code>@&gt;</code> containment. Because updating dozens of inverted posting lists per row write is costly, GIN buffers new entries in an unordered <strong>pending list</strong> (<code>fastupdate = on</code>) and merges them asynchronously during cleanup or VACUUM.</p>"
        },
        {
          targetFirms: "GitLab, Shopify, Supabase",
          question: "Why can <code>fastupdate = on</code> on a GIN index cause sudden latency spikes on random INSERTs, and when should you disable it?",
          whatInterviewerExpects: "When the GIN <code>pending_list</code> exceeds <code>gin_pending_list_limit</code> (default 4MB), the unlucky client connection executing an ordinary INSERT is forced to pause and synchronously flush the entire pending list into the GIN B-Tree.",
          trapToAvoid: "Thinking <code>fastupdate</code> cleanup always runs exclusively in background autovacuum.",
          modelAnswer: "<p>While <code>fastupdate = on</code> makes individual inserts faster by appending to an unordered pending list, once that pending list reaches <code>gin_pending_list_limit</code> (4MB), whichever foreground <code>INSERT/UPDATE</code> crosses the threshold must stop and merge the entire pending list into the main GIN tree—causing unpredictable tail-latency spikes. Latency-sensitive OLTP tables sometimes set <code>fastupdate = off</code> or shrink <code>gin_pending_list_limit</code>.</p>"
        }
      ],
      problemStatement: `<p>Implement <code>queryGinIndex(documents, requiredTags)</code>.</p>
<ul>
  <li><code>documents</code>: <code>Array&lt;{ id: string, tags: string[] }&gt;</code></li>
  <li><code>requiredTags</code>: <code>string[]</code> (containment query: document must contain ALL tags in <code>requiredTags</code>).</li>
</ul>
<p>Build an inverted posting map <code>{ [tag]: sortedDocIds[] }</code> (deduplicating repeated tags within the same document, sorted ascending lexicographically), intersect the posting lists for <code>requiredTags</code> (if <code>requiredTags</code> is empty return all document IDs sorted ascending), and return <code>{ invertedIndex, matchingIds }</code>.</p>`,
      functionName: 'queryGinIndex',
      starterCode: `/**
 * @param {Array<{id: string, tags: string[]}>} documents
 * @param {string[]} requiredTags
 */
function queryGinIndex(documents, requiredTags) {
  // Build inverted posting lists and intersect for @> containment
}`,
      referenceSolution: `function queryGinIndex(documents, requiredTags) {
  const invertedIndex = {};
  const allIds = [];

  for (const doc of documents) {
    allIds.push(doc.id);
    const uniqueTags = new Set(doc.tags || []);
    for (const tag of uniqueTags) {
      if (!invertedIndex[tag]) invertedIndex[tag] = [];
      invertedIndex[tag].push(doc.id);
    }
  }

  for (const tag of Object.keys(invertedIndex)) {
    invertedIndex[tag].sort();
  }
  allIds.sort();

  if (!requiredTags || requiredTags.length === 0) {
    return { invertedIndex, matchingIds: allIds };
  }

  // Intersect posting lists starting with smallest posting list (optimizer heuristic)
  const lists = requiredTags.map(t => invertedIndex[t] || []);
  lists.sort((a, b) => a.length - b.length);

  let intersection = lists[0].slice();
  for (let i = 1; i < lists.length; i++) {
    const nextSet = new Set(lists[i]);
    intersection = intersection.filter(id => nextSet.has(id));
  }

  return { invertedIndex, matchingIds: intersection };
}`,
      hints: [
        'Use a <code>Set</code> per document so duplicate tags inside one document never duplicate IDs in the posting list.',
        'Sort posting lists lexicographically and intersect starting from the shortest posting list for optimal join selectivity.'
      ],
      tests: [
        {
          description: 'Builds sorted inverted index and intersects multi-tag containment query',
          input: [
            [
              { id: 'doc-3', tags: ['equity', 'margin', 'equity'] },
              { id: 'doc-1', tags: ['equity', 'vip', 'margin'] },
              { id: 'doc-2', tags: ['fx', 'vip'] }
            ],
            ['equity', 'margin']
          ],
          expected: {
            invertedIndex: {
              equity: ['doc-1', 'doc-3'],
              margin: ['doc-1', 'doc-3'],
              vip: ['doc-1', 'doc-2'],
              fx: ['doc-2']
            },
            matchingIds: ['doc-1', 'doc-3']
          }
        },
        {
          description: 'Returns empty matchingIds immediately when any required tag has no postings',
          input: [
            [{ id: 'doc-1', tags: ['equity'] }],
            ['equity', 'crypto']
          ],
          expected: {
            invertedIndex: { equity: ['doc-1'] },
            matchingIds: []
          }
        },
        {
          description: 'Returns all sorted document IDs when requiredTags is empty',
          input: [
            [{ id: 'doc-2', tags: ['a'] }, { id: 'doc-1', tags: ['b'] }],
            []
          ],
          expected: {
            invertedIndex: { a: ['doc-2'], b: ['doc-1'] },
            matchingIds: ['doc-1', 'doc-2']
          }
        }
      ]
    },
    {
      id: 'storage-16',
      title: 'Bloom Filter Pre-Check (SSTable & Cache Penetration Guard)',
      tier: 'Tier 2: PostgreSQL Storage Internals & Indexing',
      difficulty: 'Intermediate',
      xp: 150,
      conceptExplanation: `<h4>Space-Efficient Negative Lookup Elimination</h4>
<p>Database engines like RocksDB, Cassandra, and PostgreSQL's <code>bloom</code> extension—as well as Redis Cache-Penetration shields—use a <strong>Bloom Filter</strong> (a compact bit array of length <code>m</code> with <code>k</code> independent hash functions) to test set membership in <code>O(k)</code> time and minimal RAM:</p>
<ul>
  <li><strong>Zero False Negatives:</strong> If any of the <code>k</code> bit positions for a key is <code>0</code>, the key is <strong>100% definitely NOT present</strong>—avoiding an expensive disk SSTable seek or database miss!</li>
  <li><strong>Controlled False Positives:</strong> If all <code>k</code> bits are <code>1</code>, the key <em>might</em> be present (another key set those bits), so the engine proceeds to check the underlying store.</li>
</ul>`,
      mendixRosetta: {
        title: 'Mendix Equivalent: Pre-Filtering Non-Existent Keys Before Expensive OData Calls',
        explanation: 'When external attackers or bots probe random non-existent IDs against a Mendix Published REST service backed by a slow legacy database, putting a Bloom Filter in Redis/Gateway rejects definite misses in sub-milliseconds before waking a Mendix Microflow.'
      },
      interviewQuestion: {
        targetFirms: 'Cloudflare, Google, Meta, Uber',
        question: 'Why cannot a standard Bloom Filter support deletion, and how do you handle cache penetration for keys that do not exist?',
        whatInterviewerExpects: 'Clearing a bit could break overlapping keys (false negatives), requiring Counting Bloom Filters or periodic rebuilds; explaining negative caching vs Bloom filter shields.',
        trapToAvoid: 'Saying you can delete an item from a standard Bloom Filter by flipping its k bits back to 0.',
        modelAnswer: '<p>In a standard Bloom Filter, multiple keys share the same bit indices via hash collisions; resetting a bit to <code>0</code> would corrupt other live keys and violate the zero-false-negative invariant. Deletions require a <strong>Counting Bloom Filter</strong> (small counters per slot) or a <strong>Cuckoo Filter</strong>. To prevent cache penetration on non-existent IDs, either place a Bloom Filter ahead of Redis/DB or cache explicit null tombstones with short TTLs.</p>'
      },
      beginnerGuide: `<h4>Stopping "Cache Penetration" Attacks Before They Hit Disk</h4>
<p>Suppose hackers or buggy bots bombard your API asking for 100,000 random non-existent account IDs per second (<code>GET /accounts/fake-99999</code>). Because those keys do not exist, Redis misses every time—and forwards all 100,000 queries straight to PostgreSQL! That is called <strong>Cache Penetration</strong>.</p>
<h4>Step-by-Step Mental Model: The Bloom Filter Gatekeeper</h4>
<p>A <strong>Bloom Filter</strong> is a tiny bit-array in RAM (say 10 bits per item) paired with <code>k</code> fast hash functions:</p>
<ol>
  <li><strong>Insert:</strong> When inserting a valid ID like <code>"acct-42"</code>, hash it <code>k</code> times to get <code>k</code> bit indices (e.g., bits 3, 17, 51) and set all of them to <code>1</code>.</li>
  <li><strong>Lookup:</strong> When checking <code>"fake-99999"</code>, compute its <code>k</code> bit indices and inspect the array:
    <ul>
      <li>If <strong>ANY</strong> bit is <code>0</code> → <strong>100% DEFINITELY NOT IN SET!</strong> Reject immediately in microseconds without touching Redis or Disk!</li>
      <li>If <strong>ALL</strong> bits are <code>1</code> → It <em>might</em> exist (rarely, other keys collided on those bits—a small controlled <strong>false positive</strong>), so proceed to check the real database/SSTable.</li>
    </ul>
  </li>
</ol>`,
      mendixComparison: {
        inMendix: "If public Mendix Published REST endpoints receive bot traffic probing invalid order numbers, every request wakes up a JVM microflow and hits PostgreSQL with an empty query. Putting a Bloom Filter in Redis or an Edge API Gateway drops 99%+ of bogus lookups before Mendix sees them.",
        inFullStack: "Databases like RocksDB/Cassandra put a Bloom Filter in front of every immutable SSTable file to skip disk reads, while Node/Redis gateways use RedisBloom (<code>BF.EXISTS</code>) to block cache penetration.",
        mentalBridge: "A Bloom Filter says either \"Definitely No\" (100% certain, zero false negatives) or \"Maybe Yes\" (small false positive rate)—for pennies of RAM."
      },
      realtimeExample: {
        title: "RedisBloom Cache Penetration Shield in Front of PostgreSQL",
        scenario: "<strong>NexusTrade</strong> protects its public instrument lookup endpoint against random ticker scraping by checking a Redis Bloom Filter before querying PostgreSQL.",
        code: `// On instrument creation, register symbol in RedisBloom (1% false-positive rate)
await redis.sendCommand(['BF.ADD', 'bf:valid_symbols', 'AAPL']);

// Gateway read path:
async function getInstrumentQuote(symbol) {
  const mightExist = await redis.sendCommand(['BF.EXISTS', 'bf:valid_symbols', symbol]);
  if (!mightExist) {
    // 100% guaranteed non-existent -> zero Postgres load!
    return { status: 404, error: 'Unknown symbol' };
  }
  const cached = await redis.get('quote:' + symbol);
  if (cached) return JSON.parse(cached);
  return await fetchFromPostgresAndCache(symbol);
}`,
        walkthrough: "100 million symbols with a 1% false-positive rate consume only ~115 MB of RAM in a Bloom Filter. Bots probing random strings get instant 404s without touching PostgreSQL."
      },
      interviewQuestions: [
        {
          targetFirms: "Cloudflare, Google, Meta, Uber",
          question: "Why cannot a standard Bloom Filter support deletion, and how do you handle cache penetration for keys that do not exist?",
          whatInterviewerExpects: "Clearing a bit could break overlapping keys (false negatives), requiring Counting Bloom Filters or periodic rebuilds; explaining negative caching vs Bloom filter shields.",
          trapToAvoid: "Saying you can delete an item from a standard Bloom Filter by flipping its k bits back to 0.",
          modelAnswer: "<p>In a standard Bloom Filter, multiple keys share the same bit indices via hash collisions; resetting a bit to <code>0</code> would corrupt other live keys and violate the zero-false-negative invariant. Deletions require a <strong>Counting Bloom Filter</strong> (small counters per slot) or a <strong>Cuckoo Filter</strong>. To prevent cache penetration on non-existent IDs, either place a Bloom Filter ahead of Redis/DB or cache explicit null tombstones with short TTLs.</p>"
        },
        {
          targetFirms: "Amazon, Databricks, RocksDB",
          question: "How do you size a Bloom Filter (number of bits <code>m</code> and hash functions <code>k</code>) for <code>n = 10 million</code> keys at a <code>1%</code> false positive target?",
          whatInterviewerExpects: "Roughly ~9.6 bits per element (~10 bits/item ≈ 12 MB for 10M items) and <code>k = (m/n) * ln(2) ≈ 7</code> hash functions; doubling accuracy (0.1%) only adds ~4.8 bits per element.",
          trapToAvoid: "Thinking reducing false positives 10x requires 10x more memory (it grows logarithmically!).",
          modelAnswer: "<p>From Bloom filter math, <code>m ≈ -n * ln(p) / (ln 2)^2</code> gives ~9.58 bits per item for <code>p = 0.01</code> (1% FP)—so 10M keys need only ~12 MB RAM—and optimal hash count <code>k = (m/n) * ln 2 ≈ 7</code>. Even dropping false positives 10x to <code>0.1%</code> only adds ~4.8 bits per item (~18 MB total).</p>"
        }
      ],
      problemStatement: `<p>Implement <code>evaluateBloomFilter(bitSize, numHashes, insertedKeys, probeKeys)</code> using deterministic double hashing.</p>
<p>Use these two pure deterministic FNV-style 32-bit hashes per string key:</p>
<pre><code>h1(key): start = 2166136261; for each charCode c: h = Math.imul(h ^ c, 16777619) >>> 0
h2(key): start = 5381; for each charCode c: h = ((Math.imul(h, 33) ^ c) >>> 0) | 1</code></pre>
<p>For <code>i = 0 .. numHashes - 1</code>, bit index is <code>((h1 + i * h2) >>> 0) % bitSize</code>.</p>
<p>Insert all <code>insertedKeys</code> into a bit array of length <code>bitSize</code>, then probe each key in <code>probeKeys</code>. Return <code>{ setBitCount, results }</code> where each entry in <code>results</code> is <code>{ key, maybePresent, actuallyInserted, falsePositive }</code>.</p>`,
      functionName: 'evaluateBloomFilter',
      starterCode: `/**
 * @param {number} bitSize
 * @param {number} numHashes
 * @param {string[]} insertedKeys
 * @param {string[]} probeKeys
 */
function evaluateBloomFilter(bitSize, numHashes, insertedKeys, probeKeys) {
  // Implement Bloom Filter with deterministic Kirsch-Mitzenmacher double hashing
}`,
      referenceSolution: `function evaluateBloomFilter(bitSize, numHashes, insertedKeys, probeKeys) {
  function hash1(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) {
      h = Math.imul(h ^ str.charCodeAt(i), 16777619) >>> 0;
    }
    return h;
  }

  function hash2(str) {
    let h = 5381;
    for (let i = 0; i < str.length; i++) {
      h = ((Math.imul(h, 33) ^ str.charCodeAt(i)) >>> 0);
    }
    return (h | 1) >>> 0;
  }

  function getIndices(key) {
    const a = hash1(key);
    const b = hash2(key);
    const idxs = [];
    for (let i = 0; i < numHashes; i++) {
      idxs.push(((a + Math.imul(i, b)) >>> 0) % bitSize);
    }
    return idxs;
  }

  const bits = new Array(bitSize).fill(0);
  const insertedSet = new Set(insertedKeys);

  for (const key of insertedKeys) {
    for (const pos of getIndices(key)) {
      bits[pos] = 1;
    }
  }

  const setBitCount = bits.reduce((s, b) => s + b, 0);
  const results = probeKeys.map(key => {
    const maybePresent = getIndices(key).every(pos => bits[pos] === 1);
    const actuallyInserted = insertedSet.has(key);
    return {
      key,
      maybePresent,
      actuallyInserted,
      falsePositive: maybePresent && !actuallyInserted
    };
  });

  return { setBitCount, results };
}`,
      hints: [
        'Use <code>Math.imul</code> and unsigned right shift <code>&gt;&gt;&gt; 0</code> so 32-bit integer wraparound stays deterministic in JavaScript.',
        'Any inserted key MUST return <code>maybePresent: true</code>; a non-inserted key returning <code>maybePresent: true</code> is flagged <code>falsePositive: true</code>.'
      ],
      tests: [
        {
          description: 'Guarantees zero false negatives for inserted keys and rejects definite misses',
          input: [64, 3, ['AAPL', 'MSFT', 'RELIANCE'], ['AAPL', 'TCS']],
          expected: {
            setBitCount: 9,
            results: [
              { key: 'AAPL', maybePresent: true, actuallyInserted: true, falsePositive: false },
              { key: 'TCS', maybePresent: false, actuallyInserted: false, falsePositive: false }
            ]
          }
        },
        {
          description: 'Produces 100% false positive saturation when bitSize = 1',
          input: [1, 2, ['A'], ['A', 'B']],
          expected: {
            setBitCount: 1,
            results: [
              { key: 'A', maybePresent: true, actuallyInserted: true, falsePositive: false },
              { key: 'B', maybePresent: true, actuallyInserted: false, falsePositive: true }
            ]
          }
        },
        {
          description: 'Handles empty insertedKeys with zero set bits and zero false positives',
          input: [32, 3, [], ['ANY']],
          expected: {
            setBitCount: 0,
            results: [
              { key: 'ANY', maybePresent: false, actuallyInserted: false, falsePositive: false }
            ]
          }
        }
      ]
    },
    {
      id: 'storage-17',
      title: 'Columnar Storage Encoding (Dictionary + Run-Length Encoding)',
      tier: 'Tier 2: PostgreSQL Storage Internals & Indexing',
      difficulty: 'Intermediate',
      xp: 150,
      conceptExplanation: `<h4>OLTP Row-Store vs OLAP Columnar Storage Engines</h4>
<p>PostgreSQL is an <strong>OLTP Row Store</strong>: all columns of row 1 sit contiguously in an 8KB page, making single-row writes and lookups fast. Analytical warehouses (Parquet, ClickHouse, Snowflake, Citus Columnar) store each column separately across millions of rows:</p>
<ul>
  <li><strong>Dictionary Encoding:</strong> Maps repeated low-cardinality strings (e.g., <code>'NYSE'</code>, <code>'NSE'</code>, <code>'LSE'</code>) to tiny integer codes <code>0, 1, 2</code>.</li>
  <li><strong>Run-Length Encoding (RLE):</strong> Compresses sorted runs of identical values into <code>[code, runLength]</code> pairs, shrinking storage 10x–50x and letting analytical queries filter directly on compressed codes!</li>
</ul>`,
      mendixRosetta: {
        title: 'Mendix Equivalent: Operational PostgreSQL Store vs Reporting Data Lake Export',
        explanation: 'Running heavy GROUP BY analytics directly on Mendix operational PostgreSQL tables hammers buffer cache and OLTP locks. Exporting history to Parquet/Snowflake columnar blocks with Dictionary + RLE compression isolates analytical scans from live transactions.'
      },
      interviewQuestion: {
        targetFirms: 'Snowflake, Databricks, ClickHouse, Amazon Redshift',
        question: 'Why does sorting a Parquet/Columnar table by a low-cardinality column like `country` or `exchange` dramatically boost compression ratios?',
        whatInterviewerExpects: 'Sorted low-cardinality columns create massive contiguous runs that compress down to single [value, count] tuples under Run-Length Encoding (RLE) and allow Min/Max zone-map skipping.',
        trapToAvoid: 'Saying compression only comes from gzip/zstd without mentioning RLE + Dictionary encoding synergy.',
        modelAnswer: '<p>Unsorted low-cardinality values break into tiny runs of length 1–2, defeating RLE. Sorting groups identical values together into runs of tens of thousands of rows, so RLE encodes an entire row-group as a few <code>[dictId, count]</code> pairs while simultaneously sharpening Parquet Min/Max column statistics for predicate pushdown skipping.</p>'
      },
      beginnerGuide: `<h4>Why Analytics Databases Flip Tables Sideways (Columnar Storage)</h4>
<p>PostgreSQL is a <strong>Row Store</strong>: all columns of Trade #1 sit together, then all columns of Trade #2. That is awesome when fetching one trader's order—all fields arrive in one 8KB page read! But imagine running an analytics query: <code>SELECT SUM(volume) FROM 1_billion_trades WHERE exchange = 'NSE'</code>.</p>
<p>A Row Store must pull all 30 columns (timestamps, notes, UUIDs, fees) off disk just to read 2 columns! <strong>Columnar Engines</strong> (Parquet, ClickHouse, Snowflake) store every column in its own contiguous file block:</p>
<ol>
  <li><strong>Column Pruning:</strong> To sum <code>volume</code> filtered by <code>exchange</code>, the engine reads <em>only</em> those 2 column files—skipping 93% of disk I/O instantly!</li>
  <li><strong>Dictionary Encoding:</strong> Repeated strings like <code>"NSE"</code>, <code>"NYSE"</code>, <code>"LSE"</code> turn into tiny integers <code>0, 1, 2</code>.</li>
  <li><strong>Run-Length Encoding (RLE):</strong> Once sorted by <code>exchange</code>, 500,000 consecutive <code>0</code>s collapse into a single pair <code>[0, 500000]</code>—shrinking storage 20x and letting CPU SIMD instructions compute sums directly on compressed codes!</li>
</ol>`,
      mendixComparison: {
        inMendix: "Running heavy executive BI aggregations (<code>SUM</code>, <code>GROUP BY</code> over 10 million rows) directly on Mendix operational PostgreSQL tables thrashes the row-store buffer cache and slows live user screens. Offloading historical facts to Parquet / Snowflake / ClickHouse isolates analytical scans cleanly.",
        inFullStack: "Keep operational transactional state in PostgreSQL (OLTP Row Store) and replicate immutable historical events via CDC into Parquet / ClickHouse / DuckDB (OLAP Columnar Store) compressed with Dictionary + RLE encoding.",
        mentalBridge: "Row stores optimize \"give me everything about Order #42\"; Columnar stores optimize \"sum one metric across 100 million orders\"."
      },
      realtimeExample: {
        title: "Parquet Columnar Export & Dictionary + RLE Storage Layout",
        scenario: "<strong>NexusTrade</strong> archives daily 50-million-row market tick history from PostgreSQL into Apache Parquet sorted by <code>(exchange, symbol, ts)</code> for sub-second DuckDB/ClickHouse backtesting.",
        code: `-- Export sorted daily ticks to compressed Parquet via DuckDB / Postgres CDC
COPY (
  SELECT exchange, symbol, price_cents, volume, executed_at
  FROM market_ticks
  WHERE trade_date = '2026-11-29'
  ORDER BY exchange, symbol, executed_at  -- Maximizes RLE run lengths!
) TO 's3://nexustrade-lake/ticks/2026-11-29.parquet'
  (FORMAT PARQUET, COMPRESSION ZSTD, ROW_GROUP_SIZE 100000);

-- Later, analytical query reads ONLY exchange + volume columns (skips price/ts/symbol!):
SELECT exchange, SUM(volume)
FROM read_parquet('s3://nexustrade-lake/ticks/*.parquet')
GROUP BY exchange;`,
        walkthrough: "Sorting by <code>(exchange, symbol, executed_at)</code> before writing Parquet turns millions of repeated <code>\"NSE\"</code> strings into a single Dictionary ID + RLE run, while Parquet zone maps skip entire 100k row groups automatically."
      },
      interviewQuestions: [
        {
          targetFirms: "Snowflake, Databricks, ClickHouse, Amazon Redshift",
          question: "Why does sorting a Parquet/Columnar table by a low-cardinality column like `country` or `exchange` dramatically boost compression ratios?",
          whatInterviewerExpects: "Sorted low-cardinality columns create massive contiguous runs that compress down to single [value, count] tuples under Run-Length Encoding (RLE) and allow Min/Max zone-map skipping.",
          trapToAvoid: "Saying compression only comes from gzip/zstd without mentioning RLE + Dictionary encoding synergy.",
          modelAnswer: "<p>Unsorted low-cardinality values break into tiny runs of length 1–2, defeating RLE. Sorting groups identical values together into runs of tens of thousands of rows, so RLE encodes an entire row-group as a few <code>[dictId, count]</code> pairs while simultaneously sharpening Parquet Min/Max column statistics for predicate pushdown skipping.</p>"
        },
        {
          targetFirms: "Google BigQuery, ClickHouse, DuckDB",
          question: "Why are Columnar stores terrible at single-row <code>UPDATE</code> and <code>DELETE</code> OLTP workloads?",
          whatInterviewerExpects: "Modifying 1 row in a columnar block requires rewriting/splitting immutable column segments across 20+ separate column files (and re-compressing RLE/Dictionary blocks), causing massive write amplification.",
          trapToAvoid: "Claiming columnar databases are strictly faster than row stores for every workload.",
          modelAnswer: "<p>In a columnar layout, the attributes of a single row are scattered across dozens of separate compressed column blocks. Updating or inserting one row means decompressing, patching, and re-encoding RLE/Dictionary vectors across every column file—causing severe write amplification. That is why OLTP systems use row stores (Postgres) and OLAP warehouses batch writes or use LSM/delta tombstones.</p>"
        }
      ],
      problemStatement: `<p>Implement <code>encodeColumnarBlock(columnValues)</code> applying Dictionary Encoding followed by Run-Length Encoding (RLE).</p>
<ul>
  <li>Assign integer dictionary IDs <code>0, 1, 2, ...</code> in order of first appearance (build <code>dictionary</code> array where <code>dictionary[id] === value</code>).</li>
  <li>Encode the mapped ID sequence using RLE pairs <code>[dictId, runLength]</code>.</li>
  <li>Also implement exact count metadata: return <code>{ dictionary, rleRuns, originalLength, compressedPairs: rleRuns.length }</code>.</li>
</ul>`,
      functionName: 'encodeColumnarBlock',
      starterCode: `/**
 * @param {Array<string|number>} columnValues
 */
function encodeColumnarBlock(columnValues) {
  // Implement Dictionary + RLE columnar block compression
}`,
      referenceSolution: `function encodeColumnarBlock(columnValues) {
  const valueToId = new Map();
  const dictionary = [];
  const encodedIds = [];

  for (const val of columnValues) {
    if (!valueToId.has(val)) {
      valueToId.set(val, dictionary.length);
      dictionary.push(val);
    }
    encodedIds.push(valueToId.get(val));
  }

  const rleRuns = [];
  for (const id of encodedIds) {
    if (rleRuns.length > 0 && rleRuns[rleRuns.length - 1][0] === id) {
      rleRuns[rleRuns.length - 1][1] += 1;
    } else {
      rleRuns.push([id, 1]);
    }
  }

  return {
    dictionary,
    rleRuns,
    originalLength: columnValues.length,
    compressedPairs: rleRuns.length
  };
}`,
      hints: [
        'Use a <code>Map</code> to assign sequential dictionary IDs on first occurrence while pushing values to <code>dictionary</code>.',
        'Fold consecutive equal IDs into the trailing <code>[id, count]</code> tuple in <code>rleRuns</code>.'
      ],
      tests: [
        {
          description: 'Compresses sorted exchange column into minimal dictionary + RLE runs',
          input: [['NSE', 'NSE', 'NSE', 'BSE', 'BSE', 'NYSE']],
          expected: {
            dictionary: ['NSE', 'BSE', 'NYSE'],
            rleRuns: [[0, 3], [1, 2], [2, 1]],
            originalLength: 6,
            compressedPairs: 3
          }
        },
        {
          description: 'Handles alternating interleaved values without merging non-adjacent runs',
          input: [['BUY', 'SELL', 'BUY']],
          expected: {
            dictionary: ['BUY', 'SELL'],
            rleRuns: [[0, 1], [1, 1], [0, 1]],
            originalLength: 3,
            compressedPairs: 3
          }
        },
        {
          description: 'Handles empty column block gracefully',
          input: [[]],
          expected: {
            dictionary: [],
            rleRuns: [],
            originalLength: 0,
            compressedPairs: 0
          }
        }
      ]
    },
    // =========================================================================
    // TIER 3: MVCC, WAL, TRANSACTIONS & CONCURRENCY CONTROL (Units 18-27)
    // =========================================================================
    {
      id: 'storage-18',
      title: 'PostgreSQL MVCC Tuple Visibility (`xmin`, `xmax`, Snapshot)',
      tier: 'Tier 3: MVCC, WAL, Transactions & Concurrency Control',
      difficulty: 'Intermediate',
      xp: 150,
      conceptExplanation: `<h4>Multi-Version Concurrency Control: Readers Never Block Writers</h4>
<p>PostgreSQL does not overwrite rows in place on <code>UPDATE</code> or remove them immediately on <code>DELETE</code>. Every physical tuple version stores two 32-bit transaction IDs in its header:</p>
<ul>
  <li><code>t_xmin</code>: The Transaction ID (<code>xid</code>) that inserted this tuple version.</li>
  <li><code>t_xmax</code>: The <code>xid</code> that updated or deleted this tuple version (or <code>null</code>/<code>0</code> if live).</li>
</ul>
<p>When a query begins under <code>REPEATABLE READ</code> (or per-statement under <code>READ COMMITTED</code>), PostgreSQL captures a <strong>Snapshot</strong> <code>(xmin, xmax, xip_list)</code>: the lowest active xid, the next unassigned xid, and all currently in-flight xids. A tuple is visible to your transaction if and only if its <code>t_xmin</code> is visible to your snapshot AND its <code>t_xmax</code> is <em>not</em> visible (e.g., null, aborted, in-flight at snapshot time, or started after snapshot).</p>`,
      mendixRosetta: {
        title: 'Mendix Equivalent: Concurrent Microflow Snapshot Isolation',
        explanation: 'When User A exports a Mendix financial report while User B updates Account balances concurrently, PostgreSQL MVCC guarantees User A reads a consistent point-in-time snapshot without blocking User B\'s microflow writes.'
      },
      interviewQuestion: {
        targetFirms: 'PostgreSQL / Neon, Amazon Aurora, Stripe, Uber',
        question: 'In PostgreSQL MVCC, why does updating a single non-indexed column on a 20-index table still create a brand-new tuple version, and when can HOT updates avoid touching all 20 indexes?',
        whatInterviewerExpects: 'MVCC creates a new tuple version on every UPDATE (`t_xmax` on old, `t_xmin` on new). Heap-Only Tuples (HOT) skip updating all B-Tree indexes ONLY if: (1) no indexed column changed AND (2) enough free space exists on the same 8KB heap page.',
        trapToAvoid: 'Assuming PostgreSQL updates columns in-place like MySQL Undo Logs.',
        modelAnswer: '<p>Because PostgreSQL implements append-only MVCC on heap pages, every <code>UPDATE</code> writes a new physical tuple. Normally every B-Tree index on the table must insert a new CTID pointing to that new tuple (massive write amplification). With <strong>Heap-Only Tuples (HOT)</strong>, if no indexed column changed and the same 8KB page has free space (tuned via <code>fillfactor=80</code>), PostgreSQL links old-tuple → new-tuple via <code>t_ctid</code> inside the page and leaves all 20 indexes untouched.</p>'
      },
      beginnerGuide: `<h4>How PostgreSQL Lets Readers and Writers Run Together Without Blocking</h4>
<p>In primitive databases, if Transaction A runs a 10-second financial report, it locks the table so Transaction B cannot insert a single order until the report finishes! PostgreSQL solves this with <strong>MVCC (Multi-Version Concurrency Control)</strong>: <em>readers never block writers, and writers never block readers!</em></p>
<h4>Step-by-Step Mental Model: Row Birthdays &amp; Deathdays</h4>
<p>PostgreSQL never erases or overwrites a row in place. Instead, every physical tuple version carries two hidden 32-bit Transaction IDs (<code>xid</code>):</p>
<ul>
  <li><code>xmin</code> ("Birthday"): The transaction ID that inserted this version.</li>
  <li><code>xmax</code> ("Deathday"): The transaction ID that updated or deleted this version (or <code>0</code> if still alive).</li>
</ul>
<p>When your query starts, PostgreSQL hands you a <strong>Snapshot</strong> <code>(xmin, xmax, xip_list)</code>: the lowest active xid, the next future xid, and the list of concurrent in-flight transactions. A tuple is visible to you <strong>if and only if</strong>:</p>
<ol>
  <li>Its creator <code>t_xmin</code> committed <em>before</em> your snapshot (not in <code>xip_list</code> and <code>&lt; snapshot.xmax</code>, and not aborted).</li>
  <li>Its deleter <code>t_xmax</code> is <em>absent</em>, aborted, still in-flight at snapshot time, or started <em>after</em> your snapshot!</li>
</ol>`,
      mendixComparison: {
        inMendix: "When User A runs a long Mendix OQL financial export while User B executes an Account Commit microflow simultaneously, PostgreSQL MVCC lets User A read a consistent snapshot of committed balances without User B waiting on read locks.",
        inFullStack: "In PostgreSQL, inspecting <code>SELECT xmin, xmax, ctid, * FROM accounts</code> reveals live MVCC tuple versioning—and explains why <code>UPDATE</code> creates a brand-new row version that later needs <code>VACUUM</code>.",
        mentalBridge: "PostgreSQL rows are immutable snapshots stamped with <code>[created_by_xid, deleted_by_xid)</code> intervals; every query simply filters for versions alive at its snapshot instant."
      },
      realtimeExample: {
        title: "Observing PostgreSQL MVCC Tuple Versions & HOT Updates Live",
        scenario: "A <strong>NexusTrade</strong> engineer verifies that updating an unindexed balance column on a page with spare space performs a Heap-Only Tuple (HOT) chain without touching indexes.",
        code: `-- Inspect hidden MVCC system columns on a live row
SELECT xmin, xmax, ctid, id, balance_cents
FROM accounts
WHERE id = 'acct-101';
-- Before update: xmin=8401, xmax=0, ctid=(0,1)

-- Run UPDATE in Tx 8402:
BEGIN;
UPDATE accounts SET balance_cents = 50000 WHERE id = 'acct-101';
COMMIT;

-- Old version had xmax=8402; new version has xmin=8402, xmax=0, ctid=(0,2)!
-- Check HOT update stats via pg_stat_user_tables:
SELECT relname, n_tup_upd, n_tup_hot_upd
FROM pg_stat_user_tables
WHERE relname = 'accounts';`,
        walkthrough: "Notice <code>ctid</code> moved from <code>(0,1)</code> to <code>(0,2)</code> because PostgreSQL appended a new tuple version rather than overwriting in place. High <code>n_tup_hot_upd / n_tup_upd</code> confirms indexes were spared."
      },
      interviewQuestions: [
        {
          targetFirms: "PostgreSQL / Neon, Amazon Aurora, Stripe, Uber",
          question: "In PostgreSQL MVCC, why does updating a single non-indexed column on a 20-index table still create a brand-new tuple version, and when can HOT updates avoid touching all 20 indexes?",
          whatInterviewerExpects: "MVCC creates a new tuple version on every UPDATE (`t_xmax` on old, `t_xmin` on new). Heap-Only Tuples (HOT) skip updating all B-Tree indexes ONLY if: (1) no indexed column changed AND (2) enough free space exists on the same 8KB heap page.",
          trapToAvoid: "Assuming PostgreSQL updates columns in-place like MySQL Undo Logs.",
          modelAnswer: "<p>Because PostgreSQL implements append-only MVCC on heap pages, every <code>UPDATE</code> writes a new physical tuple. Normally every B-Tree index on the table must insert a new CTID pointing to that new tuple (massive write amplification). With <strong>Heap-Only Tuples (HOT)</strong>, if no indexed column changed and the same 8KB page has free space (tuned via <code>fillfactor=80</code>), PostgreSQL links old-tuple → new-tuple via <code>t_ctid</code> inside the page and leaves all 20 indexes untouched.</p>"
        },
        {
          targetFirms: "Databricks, Google, Shopify",
          question: "How does PostgreSQL MVCC differ fundamentally from MySQL InnoDB MVCC?",
          whatInterviewerExpects: "PostgreSQL stores old and new tuple versions together directly in the heap table (requiring <code>VACUUM</code> later, and making HOT/index maintenance tricky), whereas MySQL InnoDB updates the clustered index row in-place and pushes previous versions into a separate **Undo Log** rollback segment.",
          trapToAvoid: "Claiming both PostgreSQL and MySQL use identical undo-log MVCC internals.",
          modelAnswer: "<p><strong>PostgreSQL</strong> is append-only on heap pages: old and new row versions sit side-by-side in the main table, which makes rollbacks instant (zero undo work) but creates dead-tuple bloat requiring <code>VACUUM</code> and index CTID fanout. <strong>MySQL InnoDB</strong> modifies the clustered primary-key row in place and copies prior versions into a separate <strong>Undo Log</strong>—giving fast in-place updates without heap bloat, at the cost of slower rollbacks and undo-chain traversal on long reads.</p>"
        }
      ],
      problemStatement: `<p>Implement <code>isTupleVisible(tuple, snapshot, committedTxIds)</code> evaluating exact PostgreSQL MVCC tuple visibility.</p>
<ul>
  <li><code>tuple</code>: <code>{ xmin: number, xmax: number | null }</code></li>
  <li><code>snapshot</code>: <code>{ myTxId: number, xmax: number, activeTxIds: number[] }</code></li>
  <li><code>committedTxIds</code>: array of TX IDs that successfully committed.</li>
</ul>
<p>Visibility of any <code>xid</code> to <code>snapshot</code>:</p>
<ol>
  <li>If <code>xid === snapshot.myTxId</code> → visible (transaction sees its own uncommitted inserts/deletes).</li>
  <li>Else if <code>xid</code> is NOT in <code>committedTxIds</code> → NOT visible (aborted or still running elsewhere).</li>
  <li>Else if <code>xid &gt;= snapshot.xmax</code> → NOT visible (committed after snapshot boundary).</li>
  <li>Else if <code>xid</code> is in <code>snapshot.activeTxIds</code> → NOT visible (was still running when snapshot began).</li>
  <li>Else → visible.</li>
</ol>
<p>Return <code>true</code> iff <code>tuple.xmin</code> is visible AND (<code>tuple.xmax === null</code> OR <code>tuple.xmax</code> is NOT visible).</p>`,
      functionName: 'isTupleVisible',
      starterCode: `/**
 * @param {{ xmin: number, xmax: number|null }} tuple
 * @param {{ myTxId: number, xmax: number, activeTxIds: number[] }} snapshot
 * @param {number[]} committedTxIds
 * @returns {boolean}
 */
function isTupleVisible(tuple, snapshot, committedTxIds) {
  // Implement PostgreSQL MVCC snapshot visibility predicate
}`,
      referenceSolution: `function isTupleVisible(tuple, snapshot, committedTxIds) {
  const committed = new Set(committedTxIds);
  const active = new Set(snapshot.activeTxIds || []);

  function isXidVisible(xid) {
    if (xid === snapshot.myTxId) return true;
    if (!committed.has(xid)) return false;
    if (xid >= snapshot.xmax) return false;
    if (active.has(xid)) return false;
    return true;
  }

  const creatorVisible = isXidVisible(tuple.xmin);
  if (!creatorVisible) return false;

  if (tuple.xmax === null || tuple.xmax === 0) return true;
  const deleterVisible = isXidVisible(tuple.xmax);
  return !deleterVisible;
}`,
      hints: [
        'Write a helper <code>isXidVisible(xid)</code> checking <code>myTxId</code> first, then <code>committed</code>, <code>snapshot.xmax</code>, and <code>activeTxIds</code>.',
        'A tuple is alive to the snapshot when <code>isXidVisible(tuple.xmin)</code> is <code>true</code> and either <code>tuple.xmax</code> is null or <code>isXidVisible(tuple.xmax)</code> is <code>false</code>.'
      ],
      tests: [
        {
          description: 'Hides tuple inserted by concurrent active transaction even after it commits',
          input: [
            { xmin: 105, xmax: null },
            { myTxId: 110, xmax: 112, activeTxIds: [105] },
            [100, 105]
          ],
          expected: false
        },
        {
          description: 'Keeps tuple visible when deleting transaction aborted or ran concurrently',
          input: [
            { xmin: 100, xmax: 106 },
            { myTxId: 110, xmax: 112, activeTxIds: [106] },
            [100, 106]
          ],
          expected: true
        },
        {
          description: 'Allows transaction to see its own uncommitted insert and hide its own delete',
          input: [
            { xmin: 110, xmax: null },
            { myTxId: 110, xmax: 112, activeTxIds: [] },
            [100]
          ],
          expected: true
        }
      ]
    },
    {
      id: 'storage-19',
      title: 'Write-Ahead Log (WAL) & ARIES Crash Recovery',
      tier: 'Tier 3: MVCC, WAL, Transactions & Concurrency Control',
      difficulty: 'Hard',
      xp: 175,
      conceptExplanation: `<h4>How PostgreSQL Survives Sudden Power Loss Without Corrupting Data</h4>
<p>Flushing scattered 8KB heap pages on every <code>COMMIT</code> would bottleneck random disk I/O. Instead, databases use a sequential append-only <strong>Write-Ahead Log (WAL)</strong>:</p>
<ol>
  <li><strong>WAL Rule:</strong> Every modification is appended sequentially to the WAL with a monotonically increasing <strong>LSN (Log Sequence Number)</strong> and <code>fsync()</code>'d <em>before</em> returning COMMIT success to the client (and before dirty pages hit disk).</li>
  <li><strong>ARIES Recovery (Redo + Undo):</strong> On crash restart, the engine replays WAL records from the last Checkpoint LSN:
    <ul>
      <li><strong>REDO Phase:</strong> Replays every WAL write whose <code>lsn &gt; page.pageLsn</code> (skipping writes already flushed before the crash for idempotency!).</li>
      <li><strong>UNDO / Commit Filter:</strong> Only effects from transactions with a <code>COMMIT</code> record survive (or in undo-based engines, uncommitted dirty writes are rolled back using <code>prevValue</code>).</li>
    </ul>
  </li>
</ol>`,
      mendixRosetta: {
        title: 'Mendix Equivalent: Microflow Commit Durability vs Crash Recovery',
        explanation: 'When a Mendix Microflow commits an Entity and returns HTTP 200, PostgreSQL has already fsynced the WAL log record to disk. Even if the VM loses power milliseconds before checkpointing dirty shared_buffers to data files, ARIES WAL recovery replays all committed changes.'
      },
      interviewQuestion: {
        targetFirms: 'CockroachDB, Amazon Aurora, Google Spanner, Databricks',
        question: 'What is a Torn Page write and why does PostgreSQL enable `full_page_writes = on` after a checkpoint?',
        whatInterviewerExpects: 'OS writes 8KB Postgres pages as two 4KB disk blocks; a power cut midway leaves half-old/half-new page bytes. Full-Page Images (FPI) in WAL let recovery overwrite the torn page completely.',
        trapToAvoid: 'Thinking WAL only stores logical SQL strings or column deltas.',
        modelAnswer: '<p>PostgreSQL uses 8KB pages, whereas OS filesystems/SSDs write in 4KB sectors. A crash mid-flush can leave a half-written <strong>torn page</strong> where deltas cannot apply cleanly. With <code>full_page_writes = on</code>, the first modification to any page after a checkpoint logs the entire 8KB page image into the WAL, ensuring crash recovery restores an uncorrupted baseline before replaying subsequent LSNs.</p>'
      },
      beginnerGuide: `<h4>How Databases Survive Instant Power Loss Without Losing Committed Money</h4>
<p>Suppose a user deposits $10,000, PostgreSQL updates an 8KB page in RAM (<code>shared_buffers</code>), and 1 millisecond later someone trips over the server power cord before that 8KB page reached the disk! Why don't banks lose money every time a server reboots?</p>
<p>Flushing scattered random 8KB table pages on every single commit would crawl at ~200 writes/sec on disk. Instead, databases obey the <strong>Write-Ahead Log (WAL) Law</strong>:</p>
<ol>
  <li><strong>Sequential WAL Append + <code>fsync()</code>:</strong> Before PostgreSQL ever replies "COMMIT OK" to your app—and before touching any dirty table page on disk—it appends a compact change record stamped with a monotonically increasing <strong>LSN (Log Sequence Number)</strong> to the sequential WAL file and flushes it to durable SSD via <code>fsync()</code>.</li>
  <li><strong>ARIES Crash Recovery on Reboot:</strong> When PostgreSQL restarts after a crash, it scans the WAL forward from the last Checkpoint LSN:
    <ul>
      <li><strong>REDO:</strong> For each WAL record, check the target page's <code>page_lsn</code>. If <code>wal_lsn &gt; page_lsn</code>, re-apply the change (skipping already-flushed pages so recovery is 100% idempotent!).</li>
      <li><strong>Commit Filter / UNDO:</strong> Keep only transactions that actually wrote a <code>COMMIT</code> WAL record (in PostgreSQL MVCC, uncommitted tuples simply stay invisible via <code>clog/pg_xact</code>!).</li>
    </ul>
  </li>
</ol>`,
      mendixComparison: {
        inMendix: "When a Mendix Microflow finishes a Commit activity and returns HTTP 200, PostgreSQL has already <code>fsync()</code>ed the WAL record to disk. Even if the cloud container dies immediately before background Checkpointer flushes dirty heap pages, ARIES WAL replay restores every committed Mendix object.",
        inFullStack: "In PostgreSQL, WAL is the single source of truth for durability, crash recovery, Point-in-Time Recovery (PITR), streaming read replicas, and Debezium CDC streams.",
        mentalBridge: "Think of the WAL as an airline flight recorder (black box) written in strict sequential order; table data files are just a lazily synced cache of that black box."
      },
      realtimeExample: {
        title: "Inspecting WAL LSN Position & Checkpoint Durability Settings",
        scenario: "A <strong>NexusTrade</strong> DBA verifies that synchronous WAL commit is enabled for financial ledger transactions while inspecting live WAL LSN offsets.",
        code: `-- Check current WAL write position (LSN) and verify safe durability settings
SELECT
  pg_current_wal_lsn() AS current_lsn,
  current_setting('synchronous_commit') AS sync_commit,
  current_setting('full_page_writes') AS full_page_writes,
  current_setting('fsync') AS fsync_enabled;

-- Note: For non-critical analytics logs ONLY, a single tx can trade durability for speed:
-- SET LOCAL synchronous_commit = off;
-- NEVER turn off synchronous_commit or fsync for financial ledger writes!`,
        walkthrough: "<code>synchronous_commit = on</code> and <code>fsync = on</code> guarantee PostgreSQL never acknowledges <code>COMMIT</code> until the WAL record at <code>current_lsn</code> is physically persisted on non-volatile storage."
      },
      interviewQuestions: [
        {
          targetFirms: "CockroachDB, Amazon Aurora, Google Spanner, Databricks",
          question: "What is a Torn Page write and why does PostgreSQL enable `full_page_writes = on` after a checkpoint?",
          whatInterviewerExpects: "OS writes 8KB Postgres pages as two 4KB disk blocks; a power cut midway leaves half-old/half-new page bytes. Full-Page Images (FPI) in WAL let recovery overwrite the torn page completely.",
          trapToAvoid: "Thinking WAL only stores logical SQL strings or column deltas.",
          modelAnswer: "<p>PostgreSQL uses 8KB pages, whereas OS filesystems/SSDs write in 4KB sectors. A crash mid-flush can leave a half-written <strong>torn page</strong> where deltas cannot apply cleanly. With <code>full_page_writes = on</code>, the first modification to any page after a checkpoint logs the entire 8KB page image into the WAL, ensuring crash recovery restores an uncorrupted baseline before replaying subsequent LSNs.</p>"
        },
        {
          targetFirms: "Stripe, AWS RDS, Uber",
          question: "How does Group Commit allow PostgreSQL to sustain tens of thousands of durable commits/sec despite <code>fsync()</code> latency?",
          whatInterviewerExpects: "When 50 concurrent client transactions commit within the same sub-millisecond window, PostgreSQL batches all 50 WAL records into a single sequential write + single <code>fsync()</code> syscall, amortizing disk flush latency across the batch.",
          trapToAvoid: "Assuming each transaction triggers an isolated serialized <code>fsync()</code> stall.",
          modelAnswer: "<p>A single NVMe <code>fsync()</code> takes ~100–500 microseconds, which would cap sequential single-threaded commits at ~2,000/sec. With <strong>Group Commit</strong> (tunable via <code>commit_delay</code> / <code>commit_siblings</code>), the WAL writer flushes a shared buffer containing WAL records from dozens of concurrent committing backends in one <code>fsync()</code> call—multiplying throughput while maintaining strict ACID durability.</p>"
        }
      ],
      problemStatement: `<p>Implement <code>recoverFromWal(walRecords, diskPages)</code> simulating idempotent WAL REDO + uncommitted transaction UNDO recovery.</p>
<ul>
  <li><code>diskPages</code>: <code>{ [pageId]: { pageLsn: number, data: Object } }</code> representing pages flushed to disk before crash.</li>
  <li><code>walRecords</code>: ordered array of log records:
    <ul>
      <li><code>{ lsn, txId, type: 'WRITE', pageId, key, newValue }</code></li>
      <li><code>{ lsn, txId, type: 'COMMIT' }</code></li>
      <li><code>{ lsn, txId, type: 'ABORT' }</code></li>
    </ul>
  </li>
</ul>
<p>Recovery rules:</p>
<ol>
  <li>Identify all <code>committedTxIds</code> that have a <code>COMMIT</code> record in <code>walRecords</code>.</li>
  <li>For each <code>WRITE</code> record belonging to a <strong>committed</strong> transaction: if target page does not exist, initialize <code>{ pageLsn: 0, data: {} }</code>; apply the write ONLY IF <code>record.lsn &gt; page.pageLsn</code> (skip already-flushed LSNs!) and update <code>page.pageLsn = record.lsn</code>.</li>
  <li>Return <code>{ committedTxIds, replayedLsns, pages }</code> (sorted <code>committedTxIds</code> ascending, <code>replayedLsns</code> in replay order).</li>
</ol>`,
      functionName: 'recoverFromWal',
      starterCode: `/**
 * @param {Array<Object>} walRecords
 * @param {Object} diskPages
 */
function recoverFromWal(walRecords, diskPages) {
  // Implement idempotent LSN-guarded WAL recovery
}`,
      referenceSolution: `function recoverFromWal(walRecords, diskPages) {
  const pages = {};
  for (const pid of Object.keys(diskPages)) {
    pages[pid] = {
      pageLsn: diskPages[pid].pageLsn,
      data: { ...diskPages[pid].data }
    };
  }

  const committedSet = new Set();
  for (const rec of walRecords) {
    if (rec.type === 'COMMIT') committedSet.add(rec.txId);
  }

  const replayedLsns = [];
  for (const rec of walRecords) {
    if (rec.type !== 'WRITE' || !committedSet.has(rec.txId)) continue;
    if (!pages[rec.pageId]) {
      pages[rec.pageId] = { pageLsn: 0, data: {} };
    }
    const page = pages[rec.pageId];
    if (rec.lsn > page.pageLsn) {
      page.data[rec.key] = rec.newValue;
      page.pageLsn = rec.lsn;
      replayedLsns.push(rec.lsn);
    }
  }

  return {
    committedTxIds: [...committedSet].sort(),
    replayedLsns,
    pages
  };
}`,
      hints: [
        'First scan <code>walRecords</code> to collect the set of transactions that actually emitted a <code>COMMIT</code> record.',
        'Ignore writes from uncommitted/aborted transactions, and skip writes where <code>rec.lsn &lt;= page.pageLsn</code> because disk already persisted them.'
      ],
      tests: [
        {
          description: 'Replays committed writes newer than pageLsn and discards uncommitted crash writes',
          input: [
            [
              { lsn: 10, txId: 'T1', type: 'WRITE', pageId: 'P1', key: 'bal', newValue: 500 },
              { lsn: 11, txId: 'T1', type: 'COMMIT' },
              { lsn: 12, txId: 'T2', type: 'WRITE', pageId: 'P1', key: 'bal', newValue: 9999 },
              { lsn: 13, txId: 'T1', type: 'WRITE', pageId: 'P2', key: 'bal', newValue: 200 }
            ],
            { P1: { pageLsn: 10, data: { bal: 500 } } }
          ],
          expected: {
            committedTxIds: ['T1'],
            replayedLsns: [13],
            pages: {
              P1: { pageLsn: 10, data: { bal: 500 } },
              P2: { pageLsn: 13, data: { bal: 200 } }
            }
          }
        },
        {
          description: 'Skips older LSN write so stale WAL does not overwrite newer flushed page',
          input: [
            [
              { lsn: 5, txId: 'T1', type: 'WRITE', pageId: 'P1', key: 'x', newValue: 'OLD' },
              { lsn: 6, txId: 'T1', type: 'COMMIT' }
            ],
            { P1: { pageLsn: 20, data: { x: 'NEWER' } } }
          ],
          expected: {
            committedTxIds: ['T1'],
            replayedLsns: [],
            pages: { P1: { pageLsn: 20, data: { x: 'NEWER' } } }
          }
        },
        {
          description: 'Handles crash with only aborted transactions cleanly',
          input: [
            [
              { lsn: 1, txId: 'T9', type: 'WRITE', pageId: 'P1', key: 'a', newValue: 1 },
              { lsn: 2, txId: 'T9', type: 'ABORT' }
            ],
            {}
          ],
          expected: {
            committedTxIds: [],
            replayedLsns: [],
            pages: {}
          }
        }
      ]
    },
    {
      id: 'storage-20',
      title: 'VACUUM Dead Tuple Reclaim & XID Wraparound Freeze',
      tier: 'Tier 3: MVCC, WAL, Transactions & Concurrency Control',
      difficulty: 'Hard',
      xp: 175,
      conceptExplanation: `<h4>Table Bloat &amp; The 2-Billion Transaction ID Wraparound Cliff</h4>
<p>Because MVCC keeps dead updated/deleted tuple versions on heap pages until all older snapshots finish, heavy write workloads create <strong>Table Bloat</strong> unless <code>AUTOVACUUM</code> sweeps dead tuples whose <code>xmax &lt; oldestActiveXid</code>.</p>
<p>Even more critical: PostgreSQL transaction IDs are 32-bit unsigned integers modulo $2^{32}$ (~4.29B), using half the ring (~2.14B) for "past" and half for "future". If an ancient tuple's <code>xmin</code> approaches 2 billion transactions old without being <strong>frozen</strong> (<code>FrozenTransactionId</code>), it would suddenly appear to be in the <em>future</em> and vanish from all queries! PostgreSQL triggers emergency shutdown before XID wraparound unless <code>VACUUM FREEZE</code> freezes old tuples past <code>vacuumFreezeMinAge</code>.</p>`,
      mendixRosetta: {
        title: 'Mendix Equivalent: High-Churn Session/Temp Entities Causing Postgres Bloat',
        explanation: 'Mendix queues or transient job entities with rapid insert-update-delete cycles accumulate dead tuples rapidly. Leaving long-running idle Read Transactions open prevents Mendix Cloud\'s PostgreSQL autovacuum from reclaiming dead space, bloating tables 10x.'
      },
      interviewQuestion: {
        targetFirms: 'Sentry, GitLab, Shopify, AWS RDS',
        question: 'How did the famous Sentry/Mailchimp PostgreSQL Transaction ID Wraparound outage happen, and what prevents autovacuum from cleaning dead tuples?',
        whatInterviewerExpects: '32-bit XID modular arithmetic wraparound (~2B transaction horizon), plus long-running open transactions, idle-in-transaction sessions, or orphaned replication slots pinning `oldestActiveXid` (`backend_xmin`).',
        trapToAvoid: 'Saying VACUUM locks the entire table (normal VACUUM does not; only VACUUM FULL takes ACCESS EXCLUSIVE lock).',
        modelAnswer: '<p>PostgreSQL 32-bit XIDs wrap around after ~2 billion transactions; if un-frozen tuples cross the midpoint, they become invisible, forcing Postgres to halt writes. This occurs when autovacuum cannot keep up or when an <strong>idle-in-transaction session</strong> or <strong>abandoned logical replication slot</strong> pins the global <code>xmin</code> horizon, preventing dead tuple reclamation and XID freezing.</p>'
      },
      beginnerGuide: `<h4>Table Bloat &amp; The 2-Billion Transaction Cliff</h4>
<p>Remember from MVCC: every <code>UPDATE</code> or <code>DELETE</code> leaves behind an old dead row version on the 8KB page so active readers don't crash. What cleans up those dead ghosts? <strong><code>AUTOVACUUM</code></strong>!</p>
<p>Without healthy vacuuming, two disasters hit production PostgreSQL:</p>
<ol>
  <li><strong>Table &amp; Index Bloat:</strong> A 100,000-row queue table churned 1,000 times a day swells to 50 GB of mostly dead ghost tuples—slowing every query down 50x!</li>
  <li><strong>The 2-Billion XID Wraparound Cliff:</strong> PostgreSQL stamps every row with a 32-bit unsigned Transaction ID (max ~4.29 billion). Using modular clock math, 2.14 billion IDs ahead count as "future" and 2.14 billion behind count as "past". If an old row sits untouched for 2 billion transactions without being marked <code>Frozen</code>, it suddenly wraps around into the "future"—and vanishes from every <code>SELECT</code>! To prevent silent data loss, PostgreSQL halts all writes in emergency shutdown until you run <code>VACUUM FREEZE</code>!</li>
</ol>
<p><strong>Crucial Trap:</strong> Even a single forgotten <code>idle in transaction</code> tab or abandoned replication slot pins the <code>oldestActiveXid</code> horizon—blocking <code>VACUUM</code> from reclaiming a single dead byte across the entire database!</p>`,
      mendixComparison: {
        inMendix: "High-churn Mendix staging/queue Entities (rapidly inserted and deleted by Scheduled Events) accumulate dead PostgreSQL tuples fast. Worse, a long-running Mendix Microflow holding an open read transaction prevents Mendix Cloud's autovacuum from freeing dead space.",
        inFullStack: "In PostgreSQL, configure aggressive per-table autovacuum thresholds (<code>autovacuum_vacuum_scale_factor = 0.02</code>) on hot queue tables, monitor <code>age(relfrozenxid)</code> against wraparound, and enforce <code>idle_in_transaction_session_timeout</code>.",
        mentalBridge: "Think of MVCC dead rows like uncollected trash bags; an open idle transaction is a parked truck blocking the garbage collector from emptying the street."
      },
      realtimeExample: {
        title: "Monitoring XID Wraparound Age & Aggressive Queue Autovacuum Tuning",
        scenario: "A <strong>NexusTrade</strong> SRE sets aggressive autovacuum on a high-churn <code>outbox_events</code> queue table and checks for wraparound risk and idle-transaction blockers.",
        code: `-- 1. Check tables closest to 2-billion XID wraparound cliff
SELECT relname, age(relfrozenxid) AS xid_age,
       pg_size_pretty(pg_total_relation_size(oid)) AS total_size
FROM pg_class
WHERE relkind = 'r'
ORDER BY age(relfrozenxid) DESC
LIMIT 10;

-- 2. Kill idle transactions pinning the global xmin vacuum horizon
ALTER SYSTEM SET idle_in_transaction_session_timeout = '60s';

-- 3. Trigger autovacuum after 2% dead rows (instead of default 20%) on hot queues
ALTER TABLE outbox_events SET (
  autovacuum_vacuum_scale_factor = 0.02,
  autovacuum_analyze_scale_factor = 0.01
);`,
        walkthrough: "Lowering <code>autovacuum_vacuum_scale_factor</code> from 0.20 to 0.02 ensures a 10M-row queue vacuums every 200k updates instead of waiting for 2M dead rows, while <code>idle_in_transaction_session_timeout</code> kills stalled sessions before they cause bloat."
      },
      interviewQuestions: [
        {
          targetFirms: "Sentry, GitLab, Shopify, AWS RDS",
          question: "How did the famous Sentry/Mailchimp PostgreSQL Transaction ID Wraparound outage happen, and what prevents autovacuum from cleaning dead tuples?",
          whatInterviewerExpects: "32-bit XID modular arithmetic wraparound (~2B transaction horizon), plus long-running open transactions, idle-in-transaction sessions, or orphaned replication slots pinning `oldestActiveXid` (`backend_xmin`).",
          trapToAvoid: "Saying VACUUM locks the entire table (normal VACUUM does not; only VACUUM FULL takes ACCESS EXCLUSIVE lock).",
          modelAnswer: "<p>PostgreSQL 32-bit XIDs wrap around after ~2 billion transactions; if un-frozen tuples cross the midpoint, they become invisible, forcing Postgres to halt writes. This occurs when autovacuum cannot keep up or when an <strong>idle-in-transaction session</strong> or <strong>abandoned logical replication slot</strong> pins the global <code>xmin</code> horizon, preventing dead tuple reclamation and XID freezing.</p>"
        },
        {
          targetFirms: "Supabase, Neon, Datadog",
          question: "Compare <code>VACUUM</code>, <code>VACUUM FULL</code>, and <code>pg_repack</code> when reclaiming 80GB of bloated PostgreSQL table space.",
          whatInterviewerExpects: "<code>VACUUM</code> marks dead space reusable inside existing files without shrinking OS disk size (no table lock); <code>VACUUM FULL</code> compacts and returns disk space to OS but takes an <code>ACCESS EXCLUSIVE</code> lock blocking all reads/writes; <code>pg_repack</code> rebuilds the table online via trigger shadow-copy with minimal brief lock.",
          trapToAvoid: "Running <code>VACUUM FULL</code> on a live production table during business hours.",
          modelAnswer: "<p>Standard <code>VACUUM</code> runs online without blocking reads/writes, updating the Free Space Map so new inserts reuse dead slots—but it rarely shrinks the physical file size on disk. <code>VACUUM FULL</code> rewrites a compact copy and frees OS disk space, yet holds an <code>ACCESS EXCLUSIVE</code> lock for minutes/hours (total downtime!). In production, engineers use <strong><code>pg_repack</code></strong> to clone and swap the table online with only a sub-second lock.</p>"
        }
      ],
      problemStatement: `<p>Implement <code>analyzeVacuumHealth(tuples, oldestActiveXid, currentXid, freezeMinAge)</code>.</p>
<ul>
  <li>Each tuple in <code>tuples</code> is <code>{ id: string, xmin: number, xmax: number|null, frozen: boolean }</code>.</li>
  <li>A tuple is <strong>RECLAIMABLE (dead)</strong> if <code>xmax !== null &amp;&amp; xmax &lt; oldestActiveXid</code>.</li>
  <li>A live (non-reclaimable) tuple must be <strong>FROZEN</strong> if <code>!frozen &amp;&amp; (currentXid - xmin) &gt;= freezeMinAge</code> (and <code>xmin &lt; oldestActiveXid</code>, since only universally committed past tuples can be frozen).</li>
  <li>Remaining live tuples stay <code>LIVE</code>.</li>
</ul>
<p>Return <code>{ reclaimedIds: string[], frozenIds: string[], remainingCount: number, bloatRatioPct: number }</code> where <code>bloatRatioPct = tuples.length ? Math.round((reclaimedIds.length / tuples.length) * 100) : 0</code>.</p>`,
      functionName: 'analyzeVacuumHealth',
      starterCode: `/**
 * @param {Array<{id: string, xmin: number, xmax: number|null, frozen: boolean}>} tuples
 * @param {number} oldestActiveXid
 * @param {number} currentXid
 * @param {number} freezeMinAge
 */
function analyzeVacuumHealth(tuples, oldestActiveXid, currentXid, freezeMinAge) {
  // Implement VACUUM dead tuple reclaim and XID wraparound freeze pass
}`,
      referenceSolution: `function analyzeVacuumHealth(tuples, oldestActiveXid, currentXid, freezeMinAge) {
  const reclaimedIds = [];
  const frozenIds = [];
  let remainingCount = 0;

  for (const t of tuples) {
    if (t.xmax !== null && t.xmax < oldestActiveXid) {
      reclaimedIds.push(t.id);
      continue;
    }

    remainingCount++;
    if (!t.frozen && t.xmin < oldestActiveXid && (currentXid - t.xmin) >= freezeMinAge) {
      frozenIds.push(t.id);
    }
  }

  const bloatRatioPct = tuples.length > 0
    ? Math.round((reclaimedIds.length / tuples.length) * 100)
    : 0;

  return { reclaimedIds, frozenIds, remainingCount, bloatRatioPct };
}`,
      hints: [
        'Check <code>t.xmax !== null && t.xmax &lt; oldestActiveXid</code> first to identify dead tuples safe to reclaim.',
        'For surviving tuples, freeze only if <code>!t.frozen</code>, <code>t.xmin &lt; oldestActiveXid</code>, and age <code>currentXid - t.xmin >= freezeMinAge</code>.'
      ],
      tests: [
        {
          description: 'Reclaims dead tuples older than horizon and freezes aging live tuples',
          input: [
            [
              { id: 't1', xmin: 100, xmax: 500, frozen: false },
              { id: 't2', xmin: 120, xmax: 950, frozen: false },
              { id: 't3', xmin: 200, xmax: null, frozen: false },
              { id: 't4', xmin: 850, xmax: null, frozen: false }
            ],
            900,
            1000,
            500
          ],
          expected: {
            reclaimedIds: ['t1'],
            frozenIds: ['t2', 't3'],
            remainingCount: 3,
            bloatRatioPct: 25
          }
        },
        {
          description: 'Skips already frozen tuples and pins dead tuples newer than long-running tx horizon',
          input: [
            [
              { id: 't1', xmin: 10, xmax: null, frozen: true },
              { id: 't2', xmin: 500, xmax: 600, frozen: false }
            ],
            550,
            2000,
            500
          ],
          expected: {
            reclaimedIds: [],
            frozenIds: ['t2'],
            remainingCount: 2,
            bloatRatioPct: 0
          }
        },
        {
          description: 'Handles empty heap page cleanly',
          input: [[], 100, 200, 50],
          expected: {
            reclaimedIds: [],
            frozenIds: [],
            remainingCount: 0,
            bloatRatioPct: 0
          }
        }
      ]
    },
    {
      id: 'storage-21',
      title: 'SQL Isolation Anomaly Detector (Dirty, Non-Repeatable, Phantom)',
      tier: 'Tier 3: MVCC, WAL, Transactions & Concurrency Control',
      difficulty: 'Intermediate',
      xp: 150,
      conceptExplanation: `<h4>ANSI SQL-92 Isolation Phenomena Explained</h4>
<p>Lower database isolation levels trade strict serializability for higher concurrency, exposing specific anomalies:</p>
<ul>
  <li><strong>Dirty Read:</strong> Reading uncommitted data written by an active concurrent transaction (which might later <code>ABORT</code>). Forbidden in PostgreSQL even at <code>READ COMMITTED</code>!</li>
  <li><strong>Non-Repeatable Read:</strong> Reading the same row twice within one transaction and seeing different values because another transaction committed an update in between. Prevented by <code>REPEATABLE READ</code> (Snapshot Isolation).</li>
  <li><strong>Phantom Read:</strong> Re-executing a range predicate (<code>WHERE dept = 'FIN'</code>) and getting newly inserted matching rows from a concurrent commit. Prevented in PostgreSQL <code>REPEATABLE READ</code>, though allowed by ANSI SQL-92 spec unless <code>SERIALIZABLE</code>.</li>
</ul>`,
      mendixRosetta: {
        title: 'Mendix Equivalent: Default Read Committed Microflow Retries vs Snapshot Safety',
        explanation: 'Mendix runs PostgreSQL transactions in READ COMMITTED by default. Two successive Retrieve activities inside a single long microflow can return different balances if another user commits mid-flow (Non-Repeatable Read).'
      },
      interviewQuestion: {
        targetFirms: 'Amazon, Microsoft, Google, Razorpay',
        question: 'How does PostgreSQL READ COMMITTED differ from REPEATABLE READ when reading the same row twice or performing `UPDATE accounts SET balance = balance - 100` concurrently?',
        whatInterviewerExpects: 'READ COMMITTED acquires a fresh snapshot per statement; REPEATABLE READ freezes one snapshot at the first query and throws `40001 serialization_failure` on concurrent update conflict instead of silently overwriting.',
        trapToAvoid: 'Saying REPEATABLE READ locks all read rows with shared locks (in Postgres MVCC it uses snapshots + first-committer-wins conflict detection).',
        modelAnswer: '<p>In PostgreSQL, <code>READ COMMITTED</code> creates a new snapshot for every individual SQL statement—so two reads in one transaction can observe newly committed rows (non-repeatable read). <code>REPEATABLE READ</code> takes a single transaction-wide snapshot at the first query; if you attempt to <code>UPDATE</code> a row already modified by a concurrent committer, Postgres raises <code>ERROR: could not serialize access due to concurrent update</code> rather than allowing a lost update.</p>'
      },
      beginnerGuide: `<h4>What Happens When Two Users Query and Edit at the Exact Same Time</h4>
<p>If your database runs thousands of transactions concurrently, each transaction could peek at another's half-finished changes—creating bizarre financial bugs. SQL defines <strong>Isolation Levels</strong> to control what anomalies are allowed:</p>
<ol>
  <li><strong>Dirty Read:</strong> Transaction A updates a balance to $0, Transaction B reads $0 and cancels the customer's shipment, then Transaction A rolls back! (PostgreSQL forbids Dirty Reads completely—even at its lowest setting, <code>READ COMMITTED</code>.)</li>
  <li><strong>Non-Repeatable Read:</strong> Inside a single transaction, you read Account #1's balance ($500). A millisecond later, another user commits a $200 deposit. You read Account #1 again inside the <em>same</em> transaction and suddenly see $700—breaking reports whose total no longer equals their line items!</li>
  <li><strong>Phantom Read:</strong> You run <code>SELECT COUNT(*) FROM trades WHERE desk = 'EQ'</code> and get 10. While your transaction is still open, another user inserts an 11th <code>EQ</code> trade and commits. Re-running the exact same query returns 11 ("phantom" new row)!</li>
</ol>
<p>In PostgreSQL: <code>READ COMMITTED</code> gives a fresh snapshot per SQL statement (allowing Non-Repeatable &amp; Phantom reads), whereas <code>REPEATABLE READ</code> freezes ONE snapshot for your entire transaction—eliminating both!</p>`,
      mendixComparison: {
        inMendix: "Mendix runs PostgreSQL connections in <code>READ COMMITTED</code> mode by default. If a long Microflow runs two separate Retrieve activities on the same Entity while another user commits between them, those two retrieves can observe inconsistent totals (Non-Repeatable Read).",
        inFullStack: "In PostgreSQL, explicitly wrapping multi-query reports or consistency-sensitive flows in <code>BEGIN ISOLATION LEVEL REPEATABLE READ</code> guarantees every query inside the transaction sees an identical frozen point-in-time snapshot.",
        mentalBridge: "<code>READ COMMITTED</code> takes a new photo on every single SQL statement; <code>REPEATABLE READ</code> takes one photo at the start of the transaction and reads from that same photo until <code>COMMIT</code>."
      },
      realtimeExample: {
        title: "Preventing Intra-Report Drift With REPEATABLE READ Snapshots",
        scenario: "<strong>NexusTrade</strong> generates an end-of-day reconciliation summary that runs three separate queries (sum of cash, sum of margin holds, count of open orders). Using <code>REPEATABLE READ</code> ensures all three reflect the exact same instant.",
        code: `-- Without REPEATABLE READ, a trade committing between Query 1 and Query 2 breaks totals!
BEGIN ISOLATION LEVEL REPEATABLE READ READ ONLY;

SELECT SUM(balance_cents) AS cash_total FROM accounts;
SELECT SUM(reserved_cents) AS margin_total FROM margin_holds;
SELECT COUNT(*) AS open_orders FROM orders WHERE status = 'OPEN';

COMMIT;`,
        walkthrough: "All three <code>SELECT</code> statements share the single MVCC snapshot captured by the first query. Adding <code>READ ONLY DEFERRABLE</code> on PostgreSQL even lets massive audit reports run lock-free without serialization aborts!"
      },
      interviewQuestions: [
        {
          targetFirms: "Amazon, Microsoft, Google, Razorpay",
          question: "How does PostgreSQL READ COMMITTED differ from REPEATABLE READ when reading the same row twice or performing `UPDATE accounts SET balance = balance - 100` concurrently?",
          whatInterviewerExpects: "READ COMMITTED acquires a fresh snapshot per statement; REPEATABLE READ freezes one snapshot at the first query and throws `40001 serialization_failure` on concurrent update conflict instead of silently overwriting.",
          trapToAvoid: "Saying REPEATABLE READ locks all read rows with shared locks (in Postgres MVCC it uses snapshots + first-committer-wins conflict detection).",
          modelAnswer: "<p>In PostgreSQL, <code>READ COMMITTED</code> creates a new snapshot for every individual SQL statement—so two reads in one transaction can observe newly committed rows (non-repeatable read). <code>REPEATABLE READ</code> takes a single transaction-wide snapshot at the first query; if you attempt to <code>UPDATE</code> a row already modified by a concurrent committer, Postgres raises <code>ERROR: could not serialize access due to concurrent update</code> rather than allowing a lost update.</p>"
        },
        {
          targetFirms: "Stripe, Uber, CockroachDB",
          question: "In PostgreSQL <code>READ COMMITTED</code>, what happens if Transaction A runs <code>UPDATE accounts SET balance = balance - 10 WHERE id = 1</code> right after Transaction B committed an update to row 1 while Transaction A was waiting on row 1's lock?",
          whatInterviewerExpects: "PostgreSQL's <code>EvalPlanQual</code> (EPQ) re-fetches the latest committed version of row 1 after acquiring the lock, re-evaluates the <code>WHERE</code> predicate against it, and applies <code>balance - 10</code> on top of Transaction B's committed value—preventing a Lost Update!",
          trapToAvoid: "Assuming <code>READ COMMITTED</code> blindly overwrites Transaction B's balance using the stale pre-wait tuple.",
          modelAnswer: "<p>When an <code>UPDATE</code> in <code>READ COMMITTED</code> waits on a row lock held by Transaction B, once B commits, PostgreSQL invokes <strong>EvalPlanQual (EPQ)</strong>: it re-reads the freshly committed tuple, checks if the <code>WHERE</code> clause still matches, and computes <code>balance - 10</code> against B's newly committed balance (or skips the row if <code>WHERE balance &gt;= 10</code> is now false). By contrast, <code>REPEATABLE READ</code> cannot jump forward past its frozen snapshot, so it aborts with <code>40001</code>.</p>"
        }
      ],
      problemStatement: `<p>Implement <code>detectIsolationAnomalies(events)</code> over an interleaved execution trace.</p>
<p>Each event in <code>events</code> is one of:</p>
<ul>
  <li><code>{ tx: string, op: 'WRITE', key: string, value: any }</code></li>
  <li><code>{ tx: string, op: 'READ', key: string }</code></li>
  <li><code>{ tx: string, op: 'RANGE_COUNT', predicate: string, count: number }</code></li>
  <li><code>{ tx: string, op: 'COMMIT' }</code> or <code>{ tx: string, op: 'ABORT' }</code></li>
</ul>
<p>Detection rules:</p>
<ul>
  <li><strong>DIRTY_READ:</strong> Transaction <code>T</code> performs <code>READ(k)</code> while another transaction <code>U != T</code> currently has an uncommitted <code>WRITE(k)</code> (not yet committed or aborted).</li>
  <li><strong>NON_REPEATABLE_READ:</strong> Transaction <code>T</code> reads the same <code>key</code> twice, and between those two reads some <code>U != T</code> committed a <code>WRITE(key)</code>.</li>
  <li><strong>PHANTOM_READ:</strong> Transaction <code>T</code> executes <code>RANGE_COUNT</code> for the same <code>predicate</code> twice and observes a different <code>count</code> value.</li>
</ul>
<p>Return unique sorted list of detected anomaly tags (e.g., <code>['DIRTY_READ', 'NON_REPEATABLE_READ']</code>).</p>`,
      functionName: 'detectIsolationAnomalies',
      starterCode: `/**
 * @param {Array<Object>} events
 * @returns {string[]}
 */
function detectIsolationAnomalies(events) {
  // Implement execution trace analyzer for Dirty, Non-Repeatable, and Phantom reads
}`,
      referenceSolution: `function detectIsolationAnomalies(events) {
  const anomalies = new Set();
  const uncommittedWrites = new Map(); // key -> Set of tx
  const readHistory = new Map(); // tx -> Map(key -> committedWriteEpochWhenRead)
  const rangeHistory = new Map(); // tx -> Map(predicate -> firstCount)
  const commitEpoch = new Map(); // key -> integer count of committed writes

  for (const ev of events) {
    if (ev.op === 'WRITE') {
      if (!uncommittedWrites.has(ev.key)) uncommittedWrites.set(ev.key, new Set());
      uncommittedWrites.get(ev.key).add(ev.tx);
    } else if (ev.op === 'COMMIT') {
      for (const [key, txs] of uncommittedWrites.entries()) {
        if (txs.has(ev.tx)) {
          txs.delete(ev.tx);
          commitEpoch.set(key, (commitEpoch.get(key) || 0) + 1);
        }
      }
    } else if (ev.op === 'ABORT') {
      for (const txs of uncommittedWrites.values()) {
        txs.delete(ev.tx);
      }
    } else if (ev.op === 'READ') {
      const writers = uncommittedWrites.get(ev.key);
      if (writers) {
        for (const w of writers) {
          if (w !== ev.tx) anomalies.add('DIRTY_READ');
        }
      }
      if (!readHistory.has(ev.tx)) readHistory.set(ev.tx, new Map());
      const txReads = readHistory.get(ev.tx);
      const currEpoch = commitEpoch.get(ev.key) || 0;
      if (txReads.has(ev.key)) {
        if (txReads.get(ev.key) !== currEpoch) {
          anomalies.add('NON_REPEATABLE_READ');
        }
      } else {
        txReads.set(ev.key, currEpoch);
      }
    } else if (ev.op === 'RANGE_COUNT') {
      if (!rangeHistory.has(ev.tx)) rangeHistory.set(ev.tx, new Map());
      const txRanges = rangeHistory.get(ev.tx);
      if (txRanges.has(ev.predicate)) {
        if (txRanges.get(ev.predicate) !== ev.count) {
          anomalies.add('PHANTOM_READ');
        }
      } else {
        txRanges.set(ev.predicate, ev.count);
      }
    }
  }

  return [...anomalies].sort();
}`,
      hints: [
        'Track per-key <code>uncommittedWrites</code> sets to catch <code>DIRTY_READ</code> whenever another transaction reads an uncommitted key.',
        'Maintain a monotonic <code>commitEpoch</code> counter per key incremented on <code>COMMIT</code> so repeated reads inside the same transaction detect intervening committed writes.'
      ],
      tests: [
        {
          description: 'Detects DIRTY_READ when T2 reads uncommitted write from T1 before ABORT',
          input: [[
            { tx: 'T1', op: 'WRITE', key: 'acc1', value: 500 },
            { tx: 'T2', op: 'READ', key: 'acc1' },
            { tx: 'T1', op: 'ABORT' }
          ]],
          expected: ['DIRTY_READ']
        },
        {
          description: 'Detects NON_REPEATABLE_READ and PHANTOM_READ cleanly',
          input: [[
            { tx: 'T1', op: 'READ', key: 'bal' },
            { tx: 'T1', op: 'RANGE_COUNT', predicate: 'active', count: 4 },
            { tx: 'T2', op: 'WRITE', key: 'bal', value: 900 },
            { tx: 'T2', op: 'COMMIT' },
            { tx: 'T1', op: 'READ', key: 'bal' },
            { tx: 'T1', op: 'RANGE_COUNT', predicate: 'active', count: 5 }
          ]],
          expected: ['NON_REPEATABLE_READ', 'PHANTOM_READ']
        },
        {
          description: 'Returns empty array for clean serial execution',
          input: [[
            { tx: 'T1', op: 'READ', key: 'k' },
            { tx: 'T1', op: 'WRITE', key: 'k', value: 1 },
            { tx: 'T1', op: 'COMMIT' },
            { tx: 'T2', op: 'READ', key: 'k' }
          ]],
          expected: []
        }
      ]
    },
    {
      id: 'storage-22',
      title: 'Write Skew Anomaly & Serializable Snapshot Isolation (SSI)',
      tier: 'Tier 3: MVCC, WAL, Transactions & Concurrency Control',
      difficulty: 'Hard',
      xp: 200,
      conceptExplanation: `<h4>The Hidden Snapshot Isolation Bug: Write Skew</h4>
<p>Many engineers wrongly assume <code>REPEATABLE READ</code> (Snapshot Isolation) prevents all concurrency bugs. In reality, Snapshot Isolation allows <strong>Write Skew</strong> when two concurrent transactions read an overlapping precondition and update <em>disjoint</em> rows!</p>
<p><strong>Classic Example:</strong> Hospital rule requires at least 1 on-call doctor. Currently Alice and Bob are both on-call. T1 reads both rows (2 on-call), updates <em>Alice</em> to off-call. Concurrently T2 reads both rows (2 on-call), updates <em>Bob</em> to off-call. Because they updated disjoint rows, Snapshot Isolation sees zero write-write conflict and commits both—leaving 0 doctors on call!</p>
<p>PostgreSQL <code>SERIALIZABLE</code> implements <strong>SSI (Serializable Snapshot Isolation)</strong>: it tracks <strong>rw-antidependency</strong> edges (<code>T1</code> reads a row overwritten by concurrent <code>T2</code>). A dangerous structure occurs when two consecutive rw-antidependencies form a cycle (or <code>T1 --rw--> T2 --rw--> T3</code>), causing SSI to abort one transaction.</p>`,
      mendixRosetta: {
        title: 'Mendix Equivalent: Disjoint Entity Commits Violating Global Invariants',
        explanation: 'In Mendix, if two approvers simultaneously inspect a multi-row budget cap and each approves a separate Expense row, Snapshot Isolation commits both even though the combined total exceeds the budget. Solving this requires PostgreSQL SERIALIZABLE or explicit parent-row FOR UPDATE locking.'
      },
      interviewQuestion: {
        targetFirms: 'Stripe, CockroachLabs, Google Spanner, Uber',
        question: 'Explain Write Skew under Snapshot Isolation and give two ways to prevent it in PostgreSQL.',
        whatInterviewerExpects: 'Concrete disjoint-write scenario breaking an invariant, plus solutions: (1) `ISOLATION LEVEL SERIALIZABLE` (SSI with retry on 40001) or (2) `SELECT ... FOR UPDATE` on a shared parent/guard row to serialize writes.',
        trapToAvoid: 'Claiming `REPEATABLE READ` prevents Write Skew in PostgreSQL.',
        modelAnswer: '<p>Under <code>REPEATABLE READ</code> (Snapshot Isolation), first-committer-wins only checks write-write conflicts on the <em>same</em> row. When T1 and T2 read the same constraint set and mutate disjoint rows (e.g., two doctors going off-call simultaneously), both commit and break the invariant. Prevention: either run under <code>SERIALIZABLE</code> (SSI detects rw-antidependency cycles and aborts one tx with SQLSTATE <code>40001</code>) or take a pessimistic lock on a shared parent row via <code>SELECT ... FOR UPDATE</code>.</p>'
      },
      beginnerGuide: `<h4>The Subtle Bug That Even <code>REPEATABLE READ</code> Cannot Catch</h4>
<p>Suppose your app runs under strict Snapshot Isolation (<code>REPEATABLE READ</code>). Nobody can overwrite your row without PostgreSQL throwing an error. Are you 100% safe from concurrency bugs? <strong>No!</strong> Meet <strong>Write Skew</strong>:</p>
<p>Imagine a clinic policy: <em>"At least 1 doctor must remain on call."</em> Currently Dr. Alice and Dr. Bob are both on call (count = 2).</p>
<ol>
  <li>At 10:00:00.000, Alice clicks "Go Off-Call". Transaction 1 reads the table, sees 2 doctors on call, and updates <strong>Alice's row</strong> to <code>off_call</code>.</li>
  <li>At 10:00:00.001, Bob clicks "Go Off-Call". Transaction 2 reads its snapshot, sees 2 doctors on call, and updates <strong>Bob's row</strong> to <code>off_call</code>.</li>
  <li>Because T1 updated Alice and T2 updated Bob (<strong>disjoint rows!</strong>), Snapshot Isolation sees zero write-write conflict and commits BOTH—leaving <strong>0 doctors on call</strong>!</li>
</ol>
<h4>How PostgreSQL <code>SERIALIZABLE</code> (SSI) Catches Write Skew</h4>
<p>PostgreSQL's <code>SERIALIZABLE</code> isolation uses <strong>Serializable Snapshot Isolation (SSI)</strong>. It tracks <em>Predicate Locks</em> (SIREAD locks) recording what each transaction read. When T1 reads rows that T2 overwrites AND T2 reads rows that T1 overwrites (a dangerous cycle of <code>rw-antidependencies</code>), SSI aborts one transaction with SQLSTATE <code>40001</code> so your app safely retries!</p>`,
      mendixComparison: {
        inMendix: "If two Mendix approvers inspect a shared Budget cap simultaneously and each commits a separate <code>ExpenseLine</code> object, PostgreSQL Snapshot Isolation commits both disjoint rows and blows past the budget! Preventing this requires either <code>SERIALIZABLE</code> + microflow retry or locking the parent <code>Budget</code> entity row.",
        inFullStack: "In PostgreSQL/Prisma, fix Write Skew either by running with <code>ISOLATION LEVEL SERIALIZABLE</code> (paired with an exponential retry loop on SQLSTATE <code>40001</code>) or by taking a pessimistic lock on a shared parent/guard row via <code>SELECT ... FOR UPDATE</code>.",
        mentalBridge: "Snapshot Isolation only guards against two writers editing the <em>same</em> row; Write Skew happens when two writers read a shared rule and edit <em>different</em> rows."
      },
      realtimeExample: {
        title: "Eliminating Margin-Limit Write Skew With SERIALIZABLE + Retry Loop",
        scenario: "<strong>NexusTrade</strong> enforces a $100,000 aggregate exposure limit across multiple sub-orders in a portfolio. Two parallel sub-orders reading current exposure and inserting separate rows could breach the cap under <code>REPEATABLE READ</code>.",
        code: `async function submitOrderWithSsiRetry(pool, portfolioId, order) {
  for (let attempt = 1; attempt <= 5; attempt++) {
    const client = await pool.connect();
    try {
      await client.query('BEGIN ISOLATION LEVEL SERIALIZABLE');
      const { rows } = await client.query(
        'SELECT COALESCE(SUM(notional_cents), 0) AS used FROM orders WHERE portfolio_id = $1 AND status = $2',
        [portfolioId, 'OPEN']
      );
      if (Number(rows[0].used) + order.notionalCents > 10_000_000) {
        await client.query('ROLLBACK');
        throw new Error('EXPOSURE_LIMIT_EXCEEDED');
      }
      await client.query(
        'INSERT INTO orders (portfolio_id, symbol, notional_cents, status) VALUES ($1, $2, $3, $4)',
        [portfolioId, order.symbol, order.notionalCents, 'OPEN']
      );
      await client.query('COMMIT');
      return { ok: true };
    } catch (err) {
      await client.query('ROLLBACK').catch(() => {});
      if (err.code === '40001' && attempt < 5) continue; // Retry SSI serialization failure
      throw err;
    } finally {
      client.release();
    }
  }
}`,
        walkthrough: "Under <code>SERIALIZABLE</code>, PostgreSQL attaches SIREAD predicate locks to the <code>orders</code> scan for <code>portfolio_id = $1</code>. When two concurrent requests both insert separate rows after reading the same aggregate sum, SSI detects the mutual <code>rw</code> cycle and rejects one with <code>40001</code>—and the retry loop catches the updated sum cleanly!"
      },
      interviewQuestions: [
        {
          targetFirms: "Stripe, CockroachLabs, Google Spanner, Uber",
          question: "Explain Write Skew under Snapshot Isolation and give two ways to prevent it in PostgreSQL.",
          whatInterviewerExpects: "Concrete disjoint-write scenario breaking an invariant, plus solutions: (1) `ISOLATION LEVEL SERIALIZABLE` (SSI with retry on 40001) or (2) `SELECT ... FOR UPDATE` on a shared parent/guard row to serialize writes.",
          trapToAvoid: "Claiming `REPEATABLE READ` prevents Write Skew in PostgreSQL.",
          modelAnswer: "<p>Under <code>REPEATABLE READ</code> (Snapshot Isolation), first-committer-wins only checks write-write conflicts on the <em>same</em> row. When T1 and T2 read the same constraint set and mutate disjoint rows (e.g., two doctors going off-call simultaneously), both commit and break the invariant. Prevention: either run under <code>SERIALIZABLE</code> (SSI detects rw-antidependency cycles and aborts one tx with SQLSTATE <code>40001</code>) or take a pessimistic lock on a shared parent row via <code>SELECT ... FOR UPDATE</code>.</p>"
        },
        {
          targetFirms: "Databricks, Amazon, Meta",
          question: "Why cannot <code>SELECT ... FOR UPDATE</code> alone prevent Write Skew when checking an aggregate over rows that do not exist yet (like double-booking an empty meeting room)?",
          whatInterviewerExpects: "You cannot lock a non-existent row with <code>FOR UPDATE</code>! To lock absence of rows, you either need <code>SERIALIZABLE</code> (predicate SIREAD locks), a <code>FOR UPDATE</code> lock on the parent <code>room</code> row, or a PostgreSQL <code>EXCLUDE USING gist</code> range constraint.",
          trapToAvoid: "Writing <code>SELECT * FROM bookings WHERE room_id = 1 AND overlaps(...) FOR UPDATE</code> and thinking it locks future overlapping inserts.",
          modelAnswer: "<p><code>SELECT ... FOR UPDATE</code> only locks rows that <em>currently exist</em>. When two transactions check for overlapping bookings in an empty time slot, both find 0 rows (nothing locked!) and insert conflicting bookings! You fix this either by locking the parent <code>rooms</code> row (<code>WHERE id = $roomId FOR UPDATE</code>), using <code>SERIALIZABLE</code> (SSI locks the index range predicate), or adding a PostgreSQL <code>EXCLUDE USING gist (room_id WITH =, time_range WITH &amp;&amp;)</code> constraint.</p>"
        }
      ],
      problemStatement: `<p>Implement <code>checkSsiWriteSkew(transactions)</code> to detect Write Skew / rw-antidependency cycles among concurrent transactions.</p>
<p>Each item in <code>transactions</code> is <code>{ id: string, reads: string[], writes: string[] }</code> (all executing concurrently under the same snapshot).</p>
<ul>
  <li>There is a directed <strong>rw-antidependency edge</strong> <code>Ti -> Tj</code> (<code>i !== j</code>) whenever <code>Ti.reads</code> intersects <code>Tj.writes</code> (<code>Ti</code> read a key modified concurrently by <code>Tj</code>).</li>
  <li>Detect whether a directed cycle exists in the rw-antidependency graph (e.g., classic 2-tx Write Skew: <code>T1 -> T2</code> AND <code>T2 -> T1</code>, or a 3-tx cycle).</li>
</ul>
<p>Return <code>{ writeSkewDetected: boolean, edges: string[], cycleInvolvedTxs: string[] }</code> where <code>edges</code> are sorted strings <code>'T1->T2'</code> and <code>cycleInvolvedTxs</code> is the sorted array of unique TX IDs participating in any cycle.</p>`,
      functionName: 'checkSsiWriteSkew',
      starterCode: `/**
 * @param {Array<{id: string, reads: string[], writes: string[]}>} transactions
 */
function checkSsiWriteSkew(transactions) {
  // Build rw-antidependency graph and detect SSI serialization cycles
}`,
      referenceSolution: `function checkSsiWriteSkew(transactions) {
  const adj = new Map();
  const edges = [];

  for (const t of transactions) adj.set(t.id, []);

  for (const ti of transactions) {
    const readSet = new Set(ti.reads || []);
    for (const tj of transactions) {
      if (ti.id === tj.id) continue;
      const conflict = (tj.writes || []).some(w => readSet.has(w));
      if (conflict) {
        adj.get(ti.id).push(tj.id);
        edges.push(ti.id + '->' + tj.id);
      }
    }
  }
  edges.sort();

  // Detect all nodes that belong to at least one cycle (can reach themselves)
  const cycleSet = new Set();
  for (const start of transactions.map(t => t.id)) {
    const visited = new Set();
    const stack = [...(adj.get(start) || [])];
    while (stack.length > 0) {
      const curr = stack.pop();
      if (curr === start) {
        cycleSet.add(start);
        break;
      }
      if (!visited.has(curr)) {
        visited.add(curr);
        for (const nxt of adj.get(curr) || []) stack.push(nxt);
      }
    }
  }

  return {
    writeSkewDetected: cycleSet.size > 0,
    edges,
    cycleInvolvedTxs: [...cycleSet].sort()
  };
}`,
      hints: [
        'Add directed edge <code>Ti -> Tj</code> if <code>Ti.reads</code> shares at least one key with <code>Tj.writes</code> (with <code>Ti !== Tj</code>).',
        'For each node <code>start</code>, run DFS/BFS from its outgoing neighbors to test if <code>start</code> is reachable from itself—any such node sits on a cycle.'
      ],
      tests: [
        {
          description: 'Detects classic 2-transaction on-call doctor Write Skew cycle',
          input: [[
            { id: 'T1', reads: ['alice', 'bob'], writes: ['alice'] },
            { id: 'T2', reads: ['alice', 'bob'], writes: ['bob'] }
          ]],
          expected: {
            writeSkewDetected: true,
            edges: ['T1->T2', 'T2->T1'],
            cycleInvolvedTxs: ['T1', 'T2']
          }
        },
        {
          description: 'Allows acyclic serializable order T2 -> T1 with no cycle',
          input: [[
            { id: 'T1', reads: ['ledger_a'], writes: ['ledger_b'] },
            { id: 'T2', reads: ['ledger_b'], writes: ['ledger_c'] }
          ]],
          expected: {
            writeSkewDetected: false,
            edges: ['T2->T1'],
            cycleInvolvedTxs: []
          }
        },
        {
          description: 'Detects 3-transaction SSI ring cycle',
          input: [[
            { id: 'T1', reads: ['k2'], writes: ['k1'] },
            { id: 'T2', reads: ['k3'], writes: ['k2'] },
            { id: 'T3', reads: ['k1'], writes: ['k3'] }
          ]],
          expected: {
            writeSkewDetected: true,
            edges: ['T1->T2', 'T2->T3', 'T3->T1'],
            cycleInvolvedTxs: ['T1', 'T2', 'T3']
          }
        }
      ]
    },
    {
      id: 'storage-23',
      title: 'Two-Phase Locking (2PL) & `SELECT FOR UPDATE` Queue',
      tier: 'Tier 3: MVCC, WAL, Transactions & Concurrency Control',
      difficulty: 'Hard',
      xp: 175,
      conceptExplanation: `<h4>Pessimistic Row Locks: ` + '`' + `FOR UPDATE` + '`' + `, ` + '`' + `NOWAIT` + '`' + `, and ` + '`' + `SKIP LOCKED` + '`' + `</h4>
<p>For hot inventory or balance rows where optimistic retries cause thrashing, PostgreSQL offers explicit row-level exclusive locks via <code>SELECT ... FOR UPDATE</code>:</p>
<ul>
  <li><strong>Default Wait:</strong> Blocks until the holding transaction commits or rolls back (Strict Two-Phase Locking: locks held until transaction end).</li>
  <li><strong><code>NOWAIT</code>:</strong> Immediately errors out rather than queueing behind a locked row—great for interactive UI checkout locks.</li>
  <li><strong><code>SKIP LOCKED</code>:</strong> Skips already-locked rows and claims the next unlocked available row—the gold-standard pattern for turning a PostgreSQL table into a multi-worker job queue!</li>
</ul>`,
      mendixRosetta: {
        title: 'Mendix Equivalent: Locking Queue Jobs Across Clustered Runtime Instances',
        explanation: 'In clustered Mendix apps, two workers retrieving the top 10 Pending tasks simultaneously will double-process jobs unless protected. Using `SELECT ... FOR UPDATE SKIP LOCKED` in PostgreSQL guarantees each worker claims mutually exclusive rows cleanly.'
      },
      interviewQuestion: {
        targetFirms: 'Shopify, Uber, Stripe, Razorpay',
        question: 'How does `SELECT ... FOR UPDATE SKIP LOCKED` power high-concurrency PostgreSQL job queues or ticket seat booking?',
        whatInterviewerExpects: 'Explaining how SKIP LOCKED prevents head-of-line lock blocking across concurrent worker transactions while guaranteeing zero double-processing.',
        trapToAvoid: 'Suggesting regular `SELECT` followed by `UPDATE` without row locking.',
        modelAnswer: '<p>With regular <code>FOR UPDATE</code>, 50 concurrent workers querying <code>WHERE status = \'PENDING\' LIMIT 1</code> all contend on the same top row and serialize. Adding <code>SKIP LOCKED</code> makes each worker atomically skip rows currently locked by sibling transactions and immediately claim the next free row, achieving parallel queue throughput with strict ACID guarantees.</p>'
      },
      beginnerGuide: `<h4>Why Plain <code>SELECT</code> + <code>UPDATE</code> Loses Inventory &amp; Double-Books Jobs</h4>
<p>Suppose there is 1 concert ticket left (or 1 pending background job). Two users click "Buy" at the exact same time. Both run <code>SELECT * FROM tickets WHERE status = 'AVAILABLE' LIMIT 1</code>, both see Ticket #7, and both execute <code>UPDATE tickets SET status = 'SOLD'</code>. You just sold the same seat to two people!</p>
<h4>How <code>SELECT ... FOR UPDATE</code> (and <code>SKIP LOCKED</code>) Solves It</h4>
<p>Adding <code>FOR UPDATE</code> tells PostgreSQL: <em>"Lock every row I just read with an exclusive write lock until my transaction finishes (Strict Two-Phase Locking)!"</em> PostgreSQL gives you three behaviors when a row is already locked by someone else:</p>
<ol>
  <li><strong>Default (<code>FOR UPDATE</code>):</strong> Worker 2 pauses in line until Worker 1 commits or rolls back.</li>
  <li><strong><code>FOR UPDATE NOWAIT</code>:</strong> Immediately fail with an error instead of waiting—great for API endpoints where you want instant "Seat just taken!" feedback.</li>
  <li><strong><code>FOR UPDATE SKIP LOCKED</code>:</strong> Skip any locked row and immediately grab the next unlocked row! This turns any PostgreSQL table into a blazing-fast, zero-collision multi-worker job queue!</li>
</ol>`,
      mendixComparison: {
        inMendix: "When multiple clustered Mendix runtime pods run a Scheduled Event polling a <code>PendingJob</code> entity via normal XPath Retrieve, two pods frequently grab and execute the exact same job! Using PostgreSQL <code>SELECT ... FOR UPDATE SKIP LOCKED</code> in a custom SQL/Queue action guarantees each pod claims strictly disjoint jobs.",
        inFullStack: "In PostgreSQL/Prisma raw queries, use <code>FOR UPDATE</code> for strict balance serialization, <code>NOWAIT</code> to fail fast under contention, and <code>SKIP LOCKED</code> to scale worker pools concurrently.",
        mentalBridge: "<code>FOR UPDATE</code> is a velvet rope queue; <code>NOWAIT</code> says \"table full, try another\"; <code>SKIP LOCKED</code> says \"skip occupied chairs and sit in the next empty one immediately\"."
      },
      realtimeExample: {
        title: "Zero-Contention PostgreSQL Worker Queue With SKIP LOCKED",
        scenario: "<strong>NexusTrade</strong> runs 32 settlement worker pods pulling pending webhook deliveries from PostgreSQL without Redis or Kafka.",
        code: `BEGIN;

WITH next_job AS (
  SELECT id
  FROM outbox_events
  WHERE status = 'PENDING'
    AND next_attempt_at <= now()
  ORDER BY created_at ASC
  LIMIT 10
  FOR UPDATE SKIP LOCKED   -- Crucial: other 31 workers skip these 10 rows instantly!
)
UPDATE outbox_events e
SET status = 'PROCESSING', locked_at = now()
FROM next_job
WHERE e.id = next_job.id
RETURNING e.*;

COMMIT;`,
        walkthrough: "All 32 worker pods execute the exact same query concurrently. Each worker atomically locks and claims 10 distinct rows with zero lock waiting and zero duplicate job execution."
      },
      interviewQuestions: [
        {
          targetFirms: "Shopify, Uber, Stripe, Razorpay",
          question: "How does `SELECT ... FOR UPDATE SKIP LOCKED` power high-concurrency PostgreSQL job queues or ticket seat booking?",
          whatInterviewerExpects: "Explaining how SKIP LOCKED prevents head-of-line lock blocking across concurrent worker transactions while guaranteeing zero double-processing.",
          trapToAvoid: "Suggesting regular `SELECT` followed by `UPDATE` without row locking.",
          modelAnswer: "<p>With regular <code>FOR UPDATE</code>, 50 concurrent workers querying <code>WHERE status = 'PENDING' LIMIT 1</code> all contend on the same top row and serialize. Adding <code>SKIP LOCKED</code> makes each worker atomically skip rows currently locked by sibling transactions and immediately claim the next free row, achieving parallel queue throughput with strict ACID guarantees.</p>"
        },
        {
          targetFirms: "Amazon, Google, GitLab",
          question: "What is the difference between <code>SELECT ... FOR UPDATE</code> and <code>SELECT ... FOR NO KEY UPDATE</code> in PostgreSQL?",
          whatInterviewerExpects: "<code>FOR UPDATE</code> blocks concurrent <code>FOR KEY SHARE</code> locks acquired by Foreign Key checks in child tables! <code>FOR NO KEY UPDATE</code> (used by normal <code>UPDATE</code> when PK/UK columns are unchanged) allows child Foreign Key inserts to proceed without blocking.",
          trapToAvoid: "Thinking <code>FOR UPDATE</code> only blocks other <code>UPDATE</code>s on the same parent row without affecting child Foreign Key inserts.",
          modelAnswer: "<p>When a child table inserts a row referencing a parent ID, PostgreSQL takes a <code>FOR KEY SHARE</code> lock on the parent row to ensure it is not deleted mid-transaction. <code>SELECT ... FOR UPDATE</code> conflicts with <code>FOR KEY SHARE</code>, unintentionally blocking child inserts! Using the weaker <code>FOR NO KEY UPDATE</code> still serializes updates to non-key columns (like <code>balance_cents</code>) while allowing concurrent child inserts to run freely.</p>"
        }
      ],
      problemStatement: `<p>Implement <code>simulateRowLocking(operations)</code> handling pessimistic exclusive locks with <code>WAIT</code>, <code>NOWAIT</code>, and <code>SKIP_LOCKED</code> modes.</p>
<p>Operations in <code>operations</code>:</p>
<ul>
  <li><code>{ tx, op: 'LOCK', rowId, mode: 'WAIT'|'NOWAIT' }</code>:
    <ul>
      <li>If unlocked or already held by <code>tx</code>, grant immediately → emit <code>{ tx, op: 'LOCK', rowId, status: 'GRANTED' }</code>.</li>
      <li>If locked by another tx and <code>mode === 'NOWAIT'</code> → emit <code>{ tx, op: 'LOCK', rowId, status: 'REJECTED_NOWAIT' }</code>.</li>
      <li>If locked by another tx and <code>mode === 'WAIT'</code> → enqueue <code>tx</code> on <code>rowId</code> wait queue and emit <code>{ tx, op: 'LOCK', rowId, status: 'QUEUED' }</code>.</li>
    </ul>
  </li>
  <li><code>{ tx, op: 'CLAIM_NEXT_FREE', candidates: string[] }</code> (simulating <code>SKIP LOCKED</code>): picks the first row in <code>candidates</code> not locked by another tx, locks it for <code>tx</code>, and emits <code>{ tx, op: 'CLAIM_NEXT_FREE', rowId: claimedIdOrNull, status: claimedId ? 'CLAIMED' : 'NONE_AVAILABLE' }</code>.</li>
  <li><code>{ tx, op: 'COMMIT' }</code>: releases all locks held by <code>tx</code> (in ascending <code>rowId</code> order) and grants each released row to the earliest queued waiter (if any), emitting <code>{ tx, op: 'COMMIT', grantedWaiters: [{ rowId, tx: waiterTx }] }</code>.</li>
</ul>`,
      functionName: 'simulateRowLocking',
      starterCode: `/**
 * @param {Array<Object>} operations
 * @returns {Array<Object>}
 */
function simulateRowLocking(operations) {
  // Implement 2PL exclusive row locking with NOWAIT, wait queue, and SKIP_LOCKED
}`,
      referenceSolution: `function simulateRowLocking(operations) {
  const holders = new Map(); // rowId -> tx
  const queues = new Map();  // rowId -> tx[]
  const trace = [];

  for (const act of operations) {
    if (act.op === 'LOCK') {
      const currentHolder = holders.get(act.rowId);
      if (!currentHolder || currentHolder === act.tx) {
        holders.set(act.rowId, act.tx);
        trace.push({ tx: act.tx, op: 'LOCK', rowId: act.rowId, status: 'GRANTED' });
      } else if (act.mode === 'NOWAIT') {
        trace.push({ tx: act.tx, op: 'LOCK', rowId: act.rowId, status: 'REJECTED_NOWAIT' });
      } else {
        if (!queues.has(act.rowId)) queues.set(act.rowId, []);
        queues.get(act.rowId).push(act.tx);
        trace.push({ tx: act.tx, op: 'LOCK', rowId: act.rowId, status: 'QUEUED' });
      }
    } else if (act.op === 'CLAIM_NEXT_FREE') {
      let claimed = null;
      for (const candidate of act.candidates || []) {
        const holder = holders.get(candidate);
        if (!holder || holder === act.tx) {
          holders.set(candidate, act.tx);
          claimed = candidate;
          break;
        }
      }
      trace.push({
        tx: act.tx,
        op: 'CLAIM_NEXT_FREE',
        rowId: claimed,
        status: claimed ? 'CLAIMED' : 'NONE_AVAILABLE'
      });
    } else if (act.op === 'COMMIT') {
      const releasedRows = [];
      for (const [rowId, holder] of holders.entries()) {
        if (holder === act.tx) releasedRows.push(rowId);
      }
      releasedRows.sort();

      const grantedWaiters = [];
      for (const rowId of releasedRows) {
        holders.delete(rowId);
        const q = queues.get(rowId);
        if (q && q.length > 0) {
          const nextTx = q.shift();
          holders.set(rowId, nextTx);
          grantedWaiters.push({ rowId, tx: nextTx });
        }
      }
      trace.push({ tx: act.tx, op: 'COMMIT', grantedWaiters });
    }
  }

  return trace;
}`,
      hints: [
        'Use a <code>Map</code> for <code>holders</code> (<code>rowId -> tx</code>) and a <code>Map</code> of FIFO arrays for <code>queues</code>.',
        'On <code>COMMIT</code>, release every row held by <code>act.tx</code> in sorted <code>rowId</code> order and immediately transfer ownership to the head of that row\'s wait queue if non-empty.'
      ],
      tests: [
        {
          description: 'Queues WAIT lock, rejects NOWAIT lock, and transfers lock on COMMIT',
          input: [[
            { tx: 'T1', op: 'LOCK', rowId: 'row-1', mode: 'WAIT' },
            { tx: 'T2', op: 'LOCK', rowId: 'row-1', mode: 'NOWAIT' },
            { tx: 'T3', op: 'LOCK', rowId: 'row-1', mode: 'WAIT' },
            { tx: 'T1', op: 'COMMIT' }
          ]],
          expected: [
            { tx: 'T1', op: 'LOCK', rowId: 'row-1', status: 'GRANTED' },
            { tx: 'T2', op: 'LOCK', rowId: 'row-1', status: 'REJECTED_NOWAIT' },
            { tx: 'T3', op: 'LOCK', rowId: 'row-1', status: 'QUEUED' },
            { tx: 'T1', op: 'COMMIT', grantedWaiters: [{ rowId: 'row-1', tx: 'T3' }] }
          ]
        },
        {
          description: 'Claims parallel non-contending rows via SKIP_LOCKED semantics',
          input: [[
            { tx: 'W1', op: 'CLAIM_NEXT_FREE', candidates: ['job-1', 'job-2'] },
            { tx: 'W2', op: 'CLAIM_NEXT_FREE', candidates: ['job-1', 'job-2'] },
            { tx: 'W3', op: 'CLAIM_NEXT_FREE', candidates: ['job-1', 'job-2'] }
          ]],
          expected: [
            { tx: 'W1', op: 'CLAIM_NEXT_FREE', rowId: 'job-1', status: 'CLAIMED' },
            { tx: 'W2', op: 'CLAIM_NEXT_FREE', rowId: 'job-2', status: 'CLAIMED' },
            { tx: 'W3', op: 'CLAIM_NEXT_FREE', rowId: null, status: 'NONE_AVAILABLE' }
          ]
        },
        {
          description: 'Allows re-entrant lock acquisition by the current holder',
          input: [[
            { tx: 'T1', op: 'LOCK', rowId: 'acc-9', mode: 'NOWAIT' },
            { tx: 'T1', op: 'LOCK', rowId: 'acc-9', mode: 'NOWAIT' }
          ]],
          expected: [
            { tx: 'T1', op: 'LOCK', rowId: 'acc-9', status: 'GRANTED' },
            { tx: 'T1', op: 'LOCK', rowId: 'acc-9', status: 'GRANTED' }
          ]
        }
      ]
    },
    {
      id: 'storage-24',
      title: 'Wait-For Graph Deadlock Detector & Victim Selection',
      tier: 'Tier 3: MVCC, WAL, Transactions & Concurrency Control',
      difficulty: 'Hard',
      xp: 200,
      conceptExplanation: `<h4>How PostgreSQL Breaks AB-BA Deadlocks in 1 Second</h4>
<p>When Transaction A holds Row 1 and waits for Row 2, while Transaction B holds Row 2 and waits for Row 1, neither can ever finish—a <strong>Deadlock</strong>. PostgreSQL avoids wasting CPU scanning for deadlocks on every lock wait; instead, a timer (<code>deadlock_timeout = 1s</code>) wakes the deadlock detector to build a directed <strong>Wait-For Graph</strong> (<code>T_waiting → T_holding</code>).</p>
<p>If a cycle exists, PostgreSQL aborts one cycle participant (SQLSTATE <code>40P01</code>)—preferring the youngest/lowest-work transaction to minimize rollback WAL undo cost—letting the survivor commit immediately.</p>`,
      mendixRosetta: {
        title: 'Mendix Equivalent: Microflow Deadlock Error Handling & Retry',
        explanation: 'Two Mendix microflows updating Account and Portfolio in opposite order trigger PostgreSQL SQLSTATE 40P01 deadlocks. Adding an Error Handling path (Rollback + Exponential Retry) or enforcing canonical lock order recovers gracefully.'
      },
      interviewQuestion: {
        targetFirms: 'Amazon, Google, Meta, Goldman Sachs',
        question: 'Why does PostgreSQL wait `deadlock_timeout` (default 1s) before running deadlock detection, and how does it pick a victim?',
        whatInterviewerExpects: 'Running global cycle detection on every brief lock wait would degrade throughput under high lock contention; waiting 1s catches genuine deadlocks cheaply. Victim selection minimizes wasted work (fewest writes/youngest).',
        trapToAvoid: 'Saying Postgres uses global lock timeouts only without Wait-For Graph cycle detection.',
        modelAnswer: '<p>Most row locks release within milliseconds, so running graph cycle detection immediately on every lock wait wastes CPU and acquires lock-manager partition locks. Waiting <code>deadlock_timeout</code> (default 1s) handles normal transient waits with zero overhead; if still blocked after 1s, Postgres constructs the directed Wait-For Graph and aborts a cycle member (<code>40P01</code>) so the remaining cycle finishes.</p>'
      },
      beginnerGuide: `<h4>What a Database Deadlock Actually Looks Like</h4>
<p>Suppose Transaction 1 locks <strong>Account A</strong> and now asks for <strong>Account B</strong>. At the same microsecond, Transaction 2 locked <strong>Account B</strong> and now asks for <strong>Account A</strong>. T1 won't release A until it gets B; T2 won't release B until it gets A. Left alone, both transactions would freeze forever!</p>
<h4>How PostgreSQL Detects and Breaks Deadlocks</h4>
<ol>
  <li><strong>Wait <code>deadlock_timeout</code> (1 second):</strong> Running cycle detection on every microsecond lock wait would kill performance—99.9% of locks release in 1–2ms! So PostgreSQL sets a 1-second timer first.</li>
  <li><strong>Build the Wait-For Graph:</strong> If a transaction is still waiting after 1 second, PostgreSQL draws directed arrows <code>WaitingTx → HoldingTx</code> across lock queues.</li>
  <li><strong>Find Cycle &amp; Abort Victim:</strong> If there is a closed loop (<code>T1 → T2 → T1</code>), PostgreSQL aborts one transaction with error <strong><code>40P01: deadlock detected</code></strong> (typically the newer/cheaper one to minimize rollback work), letting the other transaction finish cleanly!</li>
</ol>`,
      mendixComparison: {
        inMendix: "Two Mendix microflows updating <code>Account</code> and <code>Portfolio</code> in reverse order trigger PostgreSQL <code>SQLSTATE 40P01</code> deadlocks. Always attach an Error Handler (Rollback + Retry) or lock Entities in canonical ascending order.",
        inFullStack: "In PostgreSQL/Node, handle transient <code>err.code === '40P01'</code> with a bounded jittered retry loop—and better yet, eliminate AB-BA deadlocks by sorting lock targets canonically.",
        mentalBridge: "A deadlock is two cars meeting nose-to-nose on a single-lane bridge; PostgreSQL waits 1 second, then forces one car to back off the bridge (<code>40P01</code>) so traffic flows."
      },
      realtimeExample: {
        title: "Diagnosing Deadlock Logs & Implementing Bounded 40P01 Retry Middleware",
        scenario: "When <strong>NexusTrade</strong> catches a rare PostgreSQL deadlock (SQLSTATE <code>40P01</code>), the transaction wrapper safely rolls back and retries with exponential jitter.",
        code: `async function withDeadlockRetry(pool, workFn, maxRetries = 4) {
  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    const client = await pool.connect();
    try {
      await client.query('BEGIN');
      const result = await workFn(client);
      await client.query('COMMIT');
      return result;
    } catch (err) {
      await client.query('ROLLBACK').catch(() => {});
      // 40P01 = deadlock_detected, 40001 = serialization_failure
      const retryable = err.code === '40P01' || err.code === '40001';
      if (!retryable || attempt === maxRetries) throw err;
      await new Promise(r => setTimeout(r, attempt * 15 + Math.random() * 20));
    } finally {
      client.release();
    }
  }
}`,
        walkthrough: "Notice two critical rules: (1) always <code>ROLLBACK</code> before retrying, and (2) add random jitter so two competing transactions do not collide again in lockstep on retry."
      },
      interviewQuestions: [
        {
          targetFirms: "Amazon, Google, Meta, Goldman Sachs",
          question: "Why does PostgreSQL wait `deadlock_timeout` (default 1s) before running deadlock detection, and how does it pick a victim?",
          whatInterviewerExpects: "Running global cycle detection on every brief lock wait would degrade throughput under high lock contention; waiting 1s catches genuine deadlocks cheaply. Victim selection minimizes wasted work (fewest writes/youngest).",
          trapToAvoid: "Saying Postgres uses global lock timeouts only without Wait-For Graph cycle detection.",
          modelAnswer: "<p>Most row locks release within milliseconds, so running graph cycle detection immediately on every lock wait wastes CPU and acquires lock-manager partition locks. Waiting <code>deadlock_timeout</code> (default 1s) handles normal transient waits with zero overhead; if still blocked after 1s, Postgres constructs the directed Wait-For Graph and aborts a cycle member (<code>40P01</code>) so the remaining cycle finishes.</p>"
        },
        {
          targetFirms: "Uber, Stripe, Microsoft",
          question: "Can a deadlock occur even when EVERY transaction updates ONLY a single row per statement (no multi-row transactions)?",
          whatInterviewerExpects: "Yes! A single multi-row <code>UPDATE accounts SET ... WHERE id IN (2, 1)</code> or two concurrent batch <code>UPDATE</code>s scanning rows in different index orders (one via idx_a, one via idx_b) can lock Row 1 and Row 2 in opposite physical orders and deadlock!",
          trapToAvoid: "Saying single-statement SQL queries can never deadlock.",
          modelAnswer: "<p>Yes! A single <code>UPDATE ... WHERE ...</code> locks matching rows one-by-one as the scan finds them. If Tx 1 updates <code>(Row A, Row B)</code> via Index X while Tx 2 updates <code>(Row B, Row A)</code> via Index Y (or via Foreign Key / Trigger side effects), two single-statement queries can still deadlock! Sorting target rows in a subquery with <code>ORDER BY id FOR UPDATE</code> prevents this.</p>"
        }
      ],
      problemStatement: `<p>Implement <code>detectDeadlockVictim(waitEdges, txWorkDone)</code>.</p>
<ul>
  <li><code>waitEdges</code>: array of <code>[waitingTx, holdingTx]</code> pairs.</li>
  <li><code>txWorkDone</code>: object <code>{ [txId]: number }</code> indicating rollback cost (number of mutations performed).</li>
</ul>
<p>Find whether the Wait-For Graph contains a directed cycle. If NO cycle exists, return <code>{ hasDeadlock: false, cycleNodes: [], victimTx: null }</code>.</p>
<p>If a cycle exists, collect all unique <code>cycleNodes</code> belonging to any cycle (sorted ascending), and select <code>victimTx</code> as the node in <code>cycleNodes</code> with the <strong>minimum</strong> <code>txWorkDone[tx]</code> (break ties lexicographically ascending by <code>txId</code>).</p>`,
      functionName: 'detectDeadlockVictim',
      starterCode: `/**
 * @param {Array<[string, string]>} waitEdges
 * @param {Object<string, number>} txWorkDone
 */
function detectDeadlockVictim(waitEdges, txWorkDone) {
  // Implement Wait-For Graph cycle detection and minimum-cost victim selection
}`,
      referenceSolution: `function detectDeadlockVictim(waitEdges, txWorkDone) {
  const adj = new Map();
  const nodes = new Set();

  for (const [waiter, holder] of waitEdges) {
    nodes.add(waiter);
    nodes.add(holder);
    if (!adj.has(waiter)) adj.set(waiter, []);
    adj.get(waiter).push(holder);
  }

  const cycleNodes = [];
  for (const start of nodes) {
    const visited = new Set();
    const stack = [...(adj.get(start) || [])];
    while (stack.length > 0) {
      const curr = stack.pop();
      if (curr === start) {
        cycleNodes.push(start);
        break;
      }
      if (!visited.has(curr)) {
        visited.add(curr);
        for (const nxt of adj.get(curr) || []) stack.push(nxt);
      }
    }
  }

  cycleNodes.sort();
  if (cycleNodes.length === 0) {
    return { hasDeadlock: false, cycleNodes: [], victimTx: null };
  }

  let victimTx = cycleNodes[0];
  for (const tx of cycleNodes) {
    const costTx = txWorkDone[tx] ?? 0;
    const costVic = txWorkDone[victimTx] ?? 0;
    if (costTx < costVic || (costTx === costVic && tx < victimTx)) {
      victimTx = tx;
    }
  }

  return { hasDeadlock: true, cycleNodes, victimTx };
}`,
      hints: [
        'Build an adjacency list from <code>waitEdges</code> (<code>waiter -> holder</code>).',
        'Every transaction reachable from itself via 1+ directed edges belongs to a cycle; choose the minimum-work member as <code>victimTx</code>.'
      ],
      tests: [
        {
          description: 'Detects AB-BA deadlock and picks lower-work transaction as victim',
          input: [
            [['T1', 'T2'], ['T2', 'T1']],
            { T1: 12, T2: 3 }
          ],
          expected: {
            hasDeadlock: true,
            cycleNodes: ['T1', 'T2'],
            victimTx: 'T2'
          }
        },
        {
          description: 'Ignores non-deadlock linear wait chain T1 -> T2 -> T3',
          input: [
            [['T1', 'T2'], ['T2', 'T3']],
            { T1: 1, T2: 2, T3: 3 }
          ],
          expected: {
            hasDeadlock: false,
            cycleNodes: [],
            victimTx: null
          }
        },
        {
          description: 'Excludes non-cycle feeder node T4 from victim selection in T1->T2->T3->T1',
          input: [
            [['T4', 'T1'], ['T1', 'T2'], ['T2', 'T3'], ['T3', 'T1']],
            { T4: 0, T1: 10, T2: 5, T3: 5 }
          ],
          expected: {
            hasDeadlock: true,
            cycleNodes: ['T1', 'T2', 'T3'],
            victimTx: 'T2'
          }
        }
      ]
    },
    {
      id: 'storage-25',
      title: 'Optimistic Concurrency Control (OCC) Version Guard',
      tier: 'Tier 3: MVCC, WAL, Transactions & Concurrency Control',
      difficulty: 'Intermediate',
      xp: 150,
      conceptExplanation: `<h4>Lock-Free Concurrency with Compare-And-Swap Versioning</h4>
<p>Holding database locks across user think-time (e.g., while an analyst edits a trade ticket in a React UI for 30 seconds) starves connection pools and invites deadlocks. <strong>Optimistic Concurrency Control (OCC)</strong> avoids holding locks between read and write:</p>
<ol>
  <li>Read the entity along with its integer <code>version</code> (or <code>etag</code>).</li>
  <li>Submit the mutation via an atomic SQL Compare-And-Swap:
    <pre><code>UPDATE orders SET price = $1, version = version + 1
WHERE id = $2 AND version = $expectedVersion;</code></pre>
  </li>
  <li>If <code>affectedRows === 0</code>, a concurrent user committed first—return <code>409 Conflict</code> so the client refreshes and resolves cleanly!</li>
</ol>`,
      mendixRosetta: {
        title: 'Mendix Equivalent: ChangedDate / Optimistic Locking in Microflows',
        explanation: 'Mendix does not support native OCC out-of-the-box without checking ChangedDate or an integer Version attribute on Commit inside a microflow or exposing an HTTP ETag/If-Match header on Published REST APIs.'
      },
      interviewQuestion: {
        targetFirms: 'Stripe, Figma, Linear, Atlassian',
        question: 'Compare Optimistic Concurrency Control (OCC) vs Pessimistic Locking (`SELECT FOR UPDATE`). When does OCC collapse?',
        whatInterviewerExpects: 'OCC excels when contention is low or spans HTTP think-time; under extreme hot-row contention (e.g., 500 concurrent requests to one flash-sale SKU), OCC suffers high retry/abort rates (livelock), whereas pessimistic queueing wins.',
        trapToAvoid: 'Saying OCC is always faster than pessimistic locks.',
        modelAnswer: '<p>OCC eliminates lock overhead and long-lived connection holding when conflict probability is low (e.g., document/profile edits across HTTP round-trips). However, under heavy hot-key contention (100 concurrent writers hitting one inventory row), 99 of 100 OCC attempts fail and retry, wasting CPU and DB connections; pessimistic <code>FOR UPDATE</code> queues writers cleanly with zero wasted work.</p>'
      },
      beginnerGuide: `<h4>Why You Must NEVER Hold Database Locks Across User Think-Time</h4>
<p>Suppose a trader opens an order ticket in React at 10:00 AM, stares at it for 45 seconds, and clicks "Save". If your backend held a PostgreSQL <code>FOR UPDATE</code> row lock open across those 45 seconds, you would tie up a database connection, block other services, and cause timeouts!</p>
<h4>Optimistic Concurrency Control (OCC): Compare-And-Swap</h4>
<p><strong>Optimistic Locking</strong> assumes conflicts are rare, so it holds <strong>zero locks</strong> while the user thinks:</p>
<ol>
  <li><strong>Read:</strong> Fetch the row along with its integer <code>version</code> (say <code>version = 4</code>).</li>
  <li><strong>User Edits:</strong> Browser sends back the edited fields plus <code>expectedVersion: 4</code>.</li>
  <li><strong>Atomic Compare-And-Swap SQL:</strong> Run <code>UPDATE orders SET price_cents = $1, version = version + 1 WHERE id = $2 AND version = 4</code>.</li>
  <li><strong>Verify:</strong> If <code>rowCount === 1</code>, you won cleanly! If <code>rowCount === 0</code>, someone else already bumped <code>version</code> to 5—return HTTP <code>409 Conflict</code> so the UI refreshes instead of silently overwriting their edit ("Lost Update")!</li>
</ol>`,
      mendixComparison: {
        inMendix: "Mendix does not enforce automatic OCC across UI edits unless you maintain an integer <code>Version</code> attribute (or check <code>ChangedDate</code>) in a Before-Commit/Save Microflow—or validate HTTP <code>If-Match</code> / ETag headers on Published REST updates.",
        inFullStack: "In PostgreSQL and Prisma (<code>prisma.order.updateMany({ where: { id, version } })</code>), OCC implements lock-free Compare-And-Swap updates returning <code>409 Conflict</code> when <code>count === 0</code>.",
        mentalBridge: "Pessimistic locking says \"lock the door before editing\"; Optimistic locking says \"check the version sticker on the door when saving—if someone changed it while you were gone, reload first\"."
      },
      realtimeExample: {
        title: "Atomic Compare-And-Swap OCC Update With HTTP 409 Conflict",
        scenario: "<strong>NexusTrade</strong> prevents two risk analysts from silently overwriting each other's counterparty credit limits in the admin console.",
        code: `// Atomic SQL Compare-And-Swap: zero locks held during UI editing!
const res = await db.query(
  'UPDATE counterparty_limits ' +
  'SET max_exposure_cents = $1, version = version + 1, updated_at = now() ' +
  'WHERE id = $2 AND version = $3 ' +
  'RETURNING id, max_exposure_cents, version',
  [newLimitCents, limitId, expectedVersion]
);

if (res.rowCount === 0) {
  // Either row missing or concurrent admin already incremented version!
  return { status: 409, error: 'STALE_VERSION_CONFLICT' };
}
return { status: 200, data: res.rows[0] };`,
        walkthrough: "Notice the check <code>AND version = $3</code> happens atomically inside PostgreSQL's row-level update lock (lasting microseconds). Two concurrent saves with <code>version = 7</code> cannot both match—exactly one gets <code>rowCount = 1</code> and the loser gets <code>409 Conflict</code>."
      },
      interviewQuestions: [
        {
          targetFirms: "Stripe, Figma, Linear, Atlassian",
          question: "Compare Optimistic Concurrency Control (OCC) vs Pessimistic Locking (`SELECT FOR UPDATE`). When does OCC collapse?",
          whatInterviewerExpects: "OCC excels when contention is low or spans HTTP think-time; under extreme hot-row contention (e.g., 500 concurrent requests to one flash-sale SKU), OCC suffers high retry/abort rates (livelock), whereas pessimistic queueing wins.",
          trapToAvoid: "Saying OCC is always faster than pessimistic locks.",
          modelAnswer: "<p>OCC eliminates lock overhead and long-lived connection holding when conflict probability is low (e.g., document/profile edits across HTTP round-trips). However, under heavy hot-key contention (100 concurrent writers hitting one inventory row), 99 of 100 OCC attempts fail and retry, wasting CPU and DB connections; pessimistic <code>FOR UPDATE</code> queues writers cleanly with zero wasted work.</p>"
        },
        {
          targetFirms: "Amazon, Shopify, Vercel",
          question: "Why is an integer <code>version</code> column safer for OCC than checking an <code>updated_at</code> timestamp?",
          whatInterviewerExpects: "Two writes inside the same millisecond/microsecond (or clock skew/NTP adjustments) can produce identical <code>updated_at</code> timestamps (ABA problem), whereas <code>version = version + 1</code> is strictly monotonic.",
          trapToAvoid: "Claiming <code>WHERE updated_at = $prevUpdatedAt</code> is 100% immune to collisions.",
          modelAnswer: "<p>Timestamps suffer from clock resolution limits and NTP clock drift—two rapid updates within the same millisecond or across server clocks can yield identical <code>updated_at</code> values, bypassing the guard. A monotonically incrementing integer <code>version = version + 1</code> (or PostgreSQL's internal <code>xmin</code> system column) eliminates timestamp collision and ABA bugs completely.</p>"
        }
      ],
      problemStatement: `<p>Implement <code>applyOptimisticUpdates(initialRows, updates)</code>.</p>
<ul>
  <li><code>initialRows</code>: <code>{ [rowId]: { version: number, value: any } }</code></li>
  <li><code>updates</code>: array of <code>{ requestId: string, rowId: string, expectedVersion: number, newValue: any }</code></li>
</ul>
<p>Process updates sequentially: if <code>rowId</code> does not exist, record <code>status: 'NOT_FOUND'</code>. If <code>row.version !== expectedVersion</code>, reject with <code>status: 'VERSION_CONFLICT'</code> (do not mutate row). Otherwise update <code>value = newValue</code>, increment <code>version += 1</code>, and record <code>status: 'APPLIED', newVersion</code>.</p>
<p>Return <code>{ results, finalRows }</code> without mutating <code>initialRows</code>.</p>`,
      functionName: 'applyOptimisticUpdates',
      starterCode: `/**
 * @param {Object} initialRows
 * @param {Array<{requestId: string, rowId: string, expectedVersion: number, newValue: any}>} updates
 */
function applyOptimisticUpdates(initialRows, updates) {
  // Implement CAS version-checked optimistic updates
}`,
      referenceSolution: `function applyOptimisticUpdates(initialRows, updates) {
  const finalRows = {};
  for (const id of Object.keys(initialRows)) {
    finalRows[id] = { ...initialRows[id] };
  }

  const results = [];
  for (const u of updates) {
    const row = finalRows[u.rowId];
    if (!row) {
      results.push({ requestId: u.requestId, status: 'NOT_FOUND', newVersion: null });
      continue;
    }
    if (row.version !== u.expectedVersion) {
      results.push({ requestId: u.requestId, status: 'VERSION_CONFLICT', newVersion: row.version });
      continue;
    }
    row.value = u.newValue;
    row.version += 1;
    results.push({ requestId: u.requestId, status: 'APPLIED', newVersion: row.version });
  }

  return { results, finalRows };
}`,
      hints: [
        'Deep-clone each row entry inside <code>initialRows</code> so original input stays pure.',
        'Only increment <code>row.version</code> when <code>row.version === u.expectedVersion</code>.'
      ],
      tests: [
        {
          description: 'Applies first writer and rejects stale concurrent writer with VERSION_CONFLICT',
          input: [
            { 'ord-1': { version: 1, value: 'DRAFT' } },
            [
              { requestId: 'r1', rowId: 'ord-1', expectedVersion: 1, newValue: 'APPROVED' },
              { requestId: 'r2', rowId: 'ord-1', expectedVersion: 1, newValue: 'CANCELLED' }
            ]
          ],
          expected: {
            results: [
              { requestId: 'r1', status: 'APPLIED', newVersion: 2 },
              { requestId: 'r2', status: 'VERSION_CONFLICT', newVersion: 2 }
            ],
            finalRows: { 'ord-1': { version: 2, value: 'APPROVED' } }
          }
        },
        {
          description: 'Handles sequential version progression and missing row IDs',
          input: [
            { 'ord-1': { version: 3, value: 100 } },
            [
              { requestId: 'r1', rowId: 'ord-1', expectedVersion: 3, newValue: 200 },
              { requestId: 'r2', rowId: 'ord-1', expectedVersion: 4, newValue: 300 },
              { requestId: 'r3', rowId: 'missing', expectedVersion: 1, newValue: 0 }
            ]
          ],
          expected: {
            results: [
              { requestId: 'r1', status: 'APPLIED', newVersion: 4 },
              { requestId: 'r2', status: 'APPLIED', newVersion: 5 },
              { requestId: 'r3', status: 'NOT_FOUND', newVersion: null }
            ],
            finalRows: { 'ord-1': { version: 5, value: 300 } }
          }
        },
        {
          description: 'Handles empty update list cleanly',
          input: [{ a: { version: 1, value: 'x' } }, []],
          expected: { results: [], finalRows: { a: { version: 1, value: 'x' } } }
        }
      ]
    },
    {
      id: 'storage-26',
      title: 'Canonical Lock Ordering & Deadlock-Free Transfers',
      tier: 'Tier 3: MVCC, WAL, Transactions & Concurrency Control',
      difficulty: 'Hard',
      xp: 200,
      conceptExplanation: `<h4>Breaking Coffman's Circular Wait Condition By Construction</h4>
<p>A deadlock requires four Coffman conditions simultaneously: Mutual Exclusion, Hold-and-Wait, No Preemption, and <strong>Circular Wait</strong>. In multi-account financial transfers (<code>A → B</code> alongside <code>B → A</code>), locking <code>from</code> then <code>to</code> creates circular wait.</p>
<p><strong>Architectural Cure:</strong> Sort the target account IDs in canonical ascending order (<code>[first, second] = [from, to].sort()</code>) and acquire <code>SELECT ... FROM accounts WHERE id IN ($1, $2) ORDER BY id ASC FOR UPDATE</code>! Every transaction locks lower IDs before higher IDs, making a cycle mathematically impossible—and PostgreSQL <code>pg_advisory_xact_lock(hashtext(id))</code> uses the exact same total ordering discipline.</p>`,
      mendixRosetta: {
        title: 'Mendix Equivalent: Ordered Lock Acquisition Before Sub-Microflow Ledger Edits',
        explanation: 'In Mendix bank/wallet workflows, sorting the Source and Destination Account IDs alphabetically before acquiring pessimistic locking or executing database updates guarantees zero AB-BA deadlocks under parallel load.'
      },
      interviewQuestion: {
        targetFirms: 'Stripe, PayPal, Wise, Google',
        question: 'How do you eliminate deadlocks completely when transferring funds concurrently between arbitrary pairs of accounts in PostgreSQL?',
        whatInterviewerExpects: 'Total canonical lock ordering (`ORDER BY account_id ASC FOR UPDATE` or single `WHERE id = ANY($1) ORDER BY id FOR UPDATE`), plus verifying self-transfer edge case and sufficient funds after acquiring locks.',
        trapToAvoid: 'Locking `from_account` first and `to_account` second without sorting.',
        modelAnswer: '<p>We break the circular wait condition by enforcing a global total order on lock acquisition: always sort the involved <code>account_id</code> values ascending and lock them in one query <code>SELECT id, balance_cents FROM accounts WHERE id IN ($1, $2) ORDER BY id ASC FOR UPDATE</code>. Because locks are strictly acquired in ascending ID order across all transactions, a wait-for cycle can never form.</p>'
      },
      beginnerGuide: `<h4>Making Deadlocks Mathematically Impossible</h4>
<p>Retry loops recover from deadlocks, which is great—but wouldn't it be even better if deadlocks could <strong>never happen in the first place</strong>?</p>
<p>Computer scientist Edward Coffman proved a deadlock requires 4 conditions, including <strong>Circular Wait</strong> (A waits for B while B waits for A). How do we destroy Circular Wait forever in a financial transfer engine?</p>
<h4>Canonical Lock Ordering (Total Order)</h4>
<ol>
  <li>Suppose Tx 1 transfers from <code>acct-Z</code> to <code>acct-A</code>, while Tx 2 transfers from <code>acct-A</code> to <code>acct-Z</code>.</li>
  <li>Before running <em>any</em> lock or update, sort the participating account IDs alphabetically: <code>['acct-A', 'acct-Z']</code>!</li>
  <li>Execute ONE sorted lock query: <code>SELECT id, balance_cents FROM accounts WHERE id = ANY($1) ORDER BY id ASC FOR UPDATE</code>.</li>
  <li>Now <strong>every</strong> transaction locks <code>acct-A</code> before <code>acct-Z</code>. A cycle is mathematically impossible—zero deadlocks under 10,000 concurrent transfers/sec!</li>
</ol>`,
      mendixComparison: {
        inMendix: "In Mendix wallet/ledger microflows, if Transfer A→B locks/commits Source then Destination, parallel B→A transfers deadlock on PostgreSQL. Sorting Source and Destination IDs lexicographically before acquiring locks or running updates eliminates deadlocks completely.",
        inFullStack: "In PostgreSQL, pair canonical ID sorting with a single <code>SELECT ... WHERE id = ANY($sortedIds) ORDER BY id ASC FOR UPDATE</code> (or <code>pg_advisory_xact_lock</code> in sorted order) so lock acquisition follows a strict global total order.",
        mentalBridge: "If everyone always picks up the left chopstick with the smaller ID first, nobody can ever get stuck holding one chopstick waiting for the other!"
      },
      realtimeExample: {
        title: "Deadlock-Free Multi-Account Settlement Query in PostgreSQL",
        scenario: "<strong>NexusTrade</strong> settles simultaneous bi-directional institutional trades between Trader A, Trader B, and the Clearing Fee Vault with zero <code>40P01</code> deadlocks.",
        code: `-- Always pass sorted unique account IDs: ['acct-101', 'acct-205', 'fee-vault']
BEGIN;

-- Single query acquires row locks in deterministic ascending ID order!
SELECT id, balance_cents
FROM accounts
WHERE id = ANY($1::text[])
ORDER BY id ASC
FOR UPDATE;

-- Now verify balances & apply debits/credits safely with zero deadlock risk
UPDATE accounts SET balance_cents = balance_cents - $2 WHERE id = $3;
UPDATE accounts SET balance_cents = balance_cents + $2 WHERE id = $4;

COMMIT;`,
        walkthrough: "Sorting <code>$1</code> and specifying <code>ORDER BY id ASC FOR UPDATE</code> forces PostgreSQL to lock rows in strict ascending order regardless of who is sender or receiver—breaking Coffman's Circular Wait condition by construction."
      },
      interviewQuestions: [
        {
          targetFirms: "Stripe, PayPal, Wise, Google",
          question: "How do you eliminate deadlocks completely when transferring funds concurrently between arbitrary pairs of accounts in PostgreSQL?",
          whatInterviewerExpects: "Total canonical lock ordering (`ORDER BY account_id ASC FOR UPDATE` or single `WHERE id = ANY($1) ORDER BY id FOR UPDATE`), plus verifying self-transfer edge case and sufficient funds after acquiring locks.",
          trapToAvoid: "Locking `from_account` first and `to_account` second without sorting.",
          modelAnswer: "<p>We break the circular wait condition by enforcing a global total order on lock acquisition: always sort the involved <code>account_id</code> values ascending and lock them in one query <code>SELECT id, balance_cents FROM accounts WHERE id IN ($1, $2) ORDER BY id ASC FOR UPDATE</code>. Because locks are strictly acquired in ascending ID order across all transactions, a wait-for cycle can never form.</p>"
        },
        {
          targetFirms: "Zerodha, Adyen, Coinbase",
          question: "What happens if a single centralized \"House Fee Account\" is included in EVERY transfer lock set under canonical lock ordering?",
          whatInterviewerExpects: "Locking the shared House Fee Account with <code>FOR UPDATE</code> on every transfer serializes ALL transfers across the entire platform down to 1 TPS! Fix by batching/sharding fee credits, using an append-only fee posting without locking the fee account row, or deferred asynchronous netting.",
          trapToAvoid: "Adding <code>fee_vault</code> into <code>SELECT ... FOR UPDATE</code> on every user-to-user payment.",
          modelAnswer: "<p>Including a hot global <code>fee_vault</code> row inside <code>SELECT ... FOR UPDATE</code> creates a global lock bottleneck—serializing every unrelated transfer in the company behind one row! Instead, only lock the sender (to check non-negative funds) and recipient if needed, while appending fee credits as immutable <code>ledger_postings</code> rows (or sharding the fee vault across 64 sub-accounts / aggregating asynchronously).</p>"
        }
      ],
      problemStatement: `<p>Implement <code>executeDeadlockFreeTransfers(balances, transfers)</code>.</p>
<ul>
  <li><code>balances</code>: <code>{ [accountId]: number }</code></li>
  <li><code>transfers</code>: array of <code>{ id: string, from: string, to: string, amountCents: number }</code></li>
</ul>
<p>For each transfer:</p>
<ol>
  <li>Compute canonical sorted lock order <code>lockOrder</code> (unique sorted <code>[from, to]</code>—if <code>from === to</code>, only 1 lock key!).</li>
  <li>Reject if <code>from === to</code> with <code>'SELF_TRANSFER'</code>, if <code>amountCents &lt;= 0</code> with <code>'INVALID_AMOUNT'</code>, if either account missing with <code>'ACCOUNT_NOT_FOUND'</code>, or if <code>balances[from] &lt; amountCents</code> with <code>'INSUFFICIENT_FUNDS'</code>.</li>
  <li>Otherwise apply debit/credit atomically and mark <code>status: 'SETTLED'</code>.</li>
</ol>
<p>Return <code>{ results: Array&lt;{ id, lockOrder, status }&gt;, finalBalances }</code>.</p>`,
      functionName: 'executeDeadlockFreeTransfers',
      starterCode: `/**
 * @param {Object<string, number>} balances
 * @param {Array<{id: string, from: string, to: string, amountCents: number}>} transfers
 */
function executeDeadlockFreeTransfers(balances, transfers) {
  // Implement canonical lock-ordered transfer settlement
}`,
      referenceSolution: `function executeDeadlockFreeTransfers(balances, transfers) {
  const finalBalances = { ...balances };
  const results = [];

  for (const t of transfers) {
    const lockOrder = t.from === t.to ? [t.from] : [t.from, t.to].sort();

    if (t.from === t.to) {
      results.push({ id: t.id, lockOrder, status: 'SELF_TRANSFER' });
      continue;
    }
    if (!Number.isInteger(t.amountCents) || t.amountCents <= 0) {
      results.push({ id: t.id, lockOrder, status: 'INVALID_AMOUNT' });
      continue;
    }
    if (
      !Object.prototype.hasOwnProperty.call(finalBalances, t.from) ||
      !Object.prototype.hasOwnProperty.call(finalBalances, t.to)
    ) {
      results.push({ id: t.id, lockOrder, status: 'ACCOUNT_NOT_FOUND' });
      continue;
    }
    if (finalBalances[t.from] < t.amountCents) {
      results.push({ id: t.id, lockOrder, status: 'INSUFFICIENT_FUNDS' });
      continue;
    }

    finalBalances[t.from] -= t.amountCents;
    finalBalances[t.to] += t.amountCents;
    results.push({ id: t.id, lockOrder, status: 'SETTLED' });
  }

  return { results, finalBalances };
}`,
      hints: [
        'Use <code>[t.from, t.to].sort()</code> when distinct so <code>B -> A</code> and <code>A -> B</code> both report <code>[\'A\', \'B\']</code>.',
        'Validate self-transfers, positive integer amount, account existence, and balance sufficiency before updating <code>finalBalances</code>.'
      ],
      tests: [
        {
          description: 'Acquires identical canonical lock order for opposing transfers A->B and B->A',
          input: [
            { ACC_A: 1000, ACC_B: 500 },
            [
              { id: 't1', from: 'ACC_B', to: 'ACC_A', amountCents: 200 },
              { id: 't2', from: 'ACC_A', to: 'ACC_B', amountCents: 400 }
            ]
          ],
          expected: {
            results: [
              { id: 't1', lockOrder: ['ACC_A', 'ACC_B'], status: 'SETTLED' },
              { id: 't2', lockOrder: ['ACC_A', 'ACC_B'], status: 'SETTLED' }
            ],
            finalBalances: { ACC_A: 800, ACC_B: 700 }
          }
        },
        {
          description: 'Rejects insufficient funds and self-transfers cleanly',
          input: [
            { A: 100, B: 100 },
            [
              { id: 't1', from: 'A', to: 'B', amountCents: 150 },
              { id: 't2', from: 'A', to: 'A', amountCents: 50 }
            ]
          ],
          expected: {
            results: [
              { id: 't1', lockOrder: ['A', 'B'], status: 'INSUFFICIENT_FUNDS' },
              { id: 't2', lockOrder: ['A'], status: 'SELF_TRANSFER' }
            ],
            finalBalances: { A: 100, B: 100 }
          }
        },
        {
          description: 'Detects unknown account without mutating balances',
          input: [
            { A: 500 },
            [{ id: 't1', from: 'A', to: 'UNKNOWN', amountCents: 100 }]
          ],
          expected: {
            results: [{ id: 't1', lockOrder: ['A', 'UNKNOWN'], status: 'ACCOUNT_NOT_FOUND' }],
            finalBalances: { A: 500 }
          }
        }
      ]
    },
    {
      id: 'storage-27',
      title: 'Transactional Outbox Pattern & Idempotent Relay',
      tier: 'Tier 3: MVCC, WAL, Transactions & Concurrency Control',
      difficulty: 'Hard',
      xp: 200,
      conceptExplanation: `<h4>Solving the Dual-Write Problem Across PostgreSQL and Kafka/Redis</h4>
<p>Writing to PostgreSQL and then calling <code>kafka.publish()</code> or <code>redis.del()</code> outside the database transaction creates a fatal <strong>Dual-Write Race</strong>: if the process crashes after PostgreSQL commits (or Kafka fails transiently), the database changes but downstream events are lost forever; conversely, publishing before DB commit leaks phantom events if the DB rolls back!</p>
<p><strong>Transactional Outbox Solution:</strong> Write the business row AND an <code>outbox_events</code> row inside the <em>same</em> PostgreSQL ACID transaction. A background relay (or Debezium WAL CDC) reads unpublished outbox rows, pushes to the message broker with <strong>at-least-once delivery</strong>, and consumers deduplicate via an <code>inbox_processed_ids</code> table for exact-once side effects.</p>`,
      mendixRosetta: {
        title: 'Mendix Equivalent: Persistent Outbox Entity + Scheduled Queue Microflow',
        explanation: 'Never fire synchronous external REST/Kafka calls mid-microflow before database commit finishes. Instead, create an OutboxMessage entity in the same microflow transaction and process it asynchronously via Task Queue / Scheduled Event with an IdempotencyKey.'
      },
      interviewQuestion: {
        targetFirms: 'Uber, Netflix, Stripe, Confluent',
        question: 'Why does Dual-Write (DB Commit + Kafka Produce) fail in distributed systems, and how does Transactional Outbox + Idempotent Consumer achieve effectively-once semantics?',
        whatInterviewerExpects: 'Explaining partial failure windows (crash between commit & publish, or commit rollback after publish), atomic single-DB commit of domain state + outbox table, CDC/polling relay, and consumer-side deduplication.',
        trapToAvoid: 'Suggesting distributed Two-Phase Commit (XA) across PostgreSQL and Kafka (Kafka does not support XA 2PC with Postgres).',
        modelAnswer: '<p>Two independent systems cannot share an atomic commit without slow/blocking XA protocols. Writing both domain state and an <code>outbox_events</code> record into one PostgreSQL ACID transaction guarantees atomicity. An asynchronous relay (Debezium CDC or <code>SKIP LOCKED</code> poller) delivers events at-least-once, and downstream consumers store <code>event_id</code> inside a unique <code>processed_events</code> table within their own transaction to turn at-least-once delivery into effectively-once processing.</p>'
      },
      beginnerGuide: `<h4>The "Dual-Write" Trap That Silently Breaks Distributed Systems</h4>
<p>Suppose when an order settles, your API needs to do two things: (1) save the order in PostgreSQL, and (2) publish an <code>OrderSettled</code> event to Kafka (or delete a Redis key). Beginners write:</p>
<pre><code>await pg.query('COMMIT');
await kafka.send('OrderSettled');</code></pre>
<p>What if the Node pod crashes right between line 1 and line 2, or Kafka blips for 200ms? The money moved in PostgreSQL, yet Kafka <strong>never got the event</strong>—emails never send, caches stay stale forever! Putting <code>kafka.send()</code> <em>before</em> <code>COMMIT</code> is even worse: if Postgres rolls back, Kafka broadcasts a fake phantom settlement!</p>
<h4>The Transactional Outbox Mental Model</h4>
<ol>
  <li><strong>One Atomic Commit:</strong> Insert the business change AND an <code>outbox_events</code> row inside the <em>exact same</em> PostgreSQL <code>BEGIN ... COMMIT</code> transaction. Either both commit or neither commits!</li>
  <li><strong>Asynchronous Relay:</strong> A worker (using <code>FOR UPDATE SKIP LOCKED</code> or Debezium WAL CDC) reads pending rows from <code>outbox_events</code> and pushes them to Kafka/Redis with retries (<strong>at-least-once delivery</strong>).</li>
  <li><strong>Idempotent Consumer:</strong> Since retries can occasionally deliver an event twice, consumers record <code>event_id</code> in a unique <code>processed_events</code> table so duplicates are harmlessly ignored!</li>
</ol>`,
      mendixComparison: {
        inMendix: "Never call external REST or Kafka endpoints synchronously mid-microflow before database commit completes! Instead, create a persistent <code>OutboxMessage</code> entity inside the same Microflow transaction and let a Mendix Task Queue / Scheduled Event deliver it reliably with an <code>IdempotencyKey</code>.",
        inFullStack: "In PostgreSQL + Node/Prisma, write domain mutations and <code>outbox_events</code> atomically in one transaction, stream via Debezium CDC or a <code>SKIP LOCKED</code> relay, and enforce consumer idempotency via unique primary keys.",
        mentalBridge: "Instead of juggling two separate systems (Postgres + Kafka) in one request, make PostgreSQL commit both the state and the \"to-do note\" (Outbox), then deliver the note reliably afterward."
      },
      realtimeExample: {
        title: "Atomic Ledger Posting + Outbox Insertion & Idempotent Consumer",
        scenario: "<strong>NexusTrade</strong> guarantees every committed trade settlement reliably triggers downstream portfolio valuation and Redis invalidation—even across pod crashes.",
        code: `-- Producer Side: ONE atomic PostgreSQL transaction
BEGIN;
  INSERT INTO trades (id, account_id, symbol, amount_cents)
  VALUES ($1, $2, 'AAPL', 250000);

  INSERT INTO outbox_events (event_id, topic, payload)
  VALUES ($3, 'trade.settled', jsonb_build_object('tradeId', $1, 'accountId', $2));
COMMIT;

-- Consumer Side: Idempotent deduplication inside consumer's own DB transaction
BEGIN;
  INSERT INTO processed_events (event_id) VALUES ($eventId)
  ON CONFLICT (event_id) DO NOTHING;
  -- Only apply side-effect if INSERT succeeded (rowCount === 1)!
COMMIT;`,
        walkthrough: "Because both <code>trades</code> and <code>outbox_events</code> share the same PostgreSQL transaction, an event is created if and only if the trade commits. Downstream, <code>ON CONFLICT DO NOTHING</code> converts at-least-once relay retries into exact-once effects."
      },
      interviewQuestions: [
        {
          targetFirms: "Uber, Netflix, Stripe, Confluent",
          question: "Why does Dual-Write (DB Commit + Kafka Produce) fail in distributed systems, and how does Transactional Outbox + Idempotent Consumer achieve effectively-once semantics?",
          whatInterviewerExpects: "Explaining partial failure windows (crash between commit & publish, or commit rollback after publish), atomic single-DB commit of domain state + outbox table, CDC/polling relay, and consumer-side deduplication.",
          trapToAvoid: "Suggesting distributed Two-Phase Commit (XA) across PostgreSQL and Kafka (Kafka does not support XA 2PC with Postgres).",
          modelAnswer: "<p>Two independent systems cannot share an atomic commit without slow/blocking XA protocols. Writing both domain state and an <code>outbox_events</code> record into one PostgreSQL ACID transaction guarantees atomicity. An asynchronous relay (Debezium CDC or <code>SKIP LOCKED</code> poller) delivers events at-least-once, and downstream consumers store <code>event_id</code> inside a unique <code>processed_events</code> table within their own transaction to turn at-least-once delivery into effectively-once processing.</p>"
        },
        {
          targetFirms: "Shopify, DoorDash, Datadog",
          question: "Compare Polling the <code>outbox_events</code> table (<code>SKIP LOCKED</code>) vs Log-Based CDC (Debezium reading PostgreSQL WAL) for the Outbox relay.",
          whatInterviewerExpects: "Polling is simple to deploy with zero extra infra, but adds periodic DB read load and dead-tuple VACUUM churn; Debezium WAL CDC streams commits in near-real-time (<10ms) with zero table polling, at the operational cost of managing Kafka Connect + replication slot lag monitoring.",
          trapToAvoid: "Forgetting that an idle/crashed Debezium replication slot retains PostgreSQL WAL indefinitely until disk fills!",
          modelAnswer: "<p>A <code>SKIP LOCKED</code> poller is simple to ship and easy to operate for moderate throughput, though frequent polling/deleting creates table churn needing aggressive autovacuum. <strong>Debezium CDC</strong> tails the PostgreSQL WAL directly for sub-10ms latency and zero polling queries on the primary—but requires running Kafka Connect and strictly monitoring <code>pg_replication_slots</code> so a stalled consumer does not fill primary disk with unpurged WAL.</p>"
        }
      ],
      problemStatement: `<p>Implement <code>processTransactionalOutbox(commands, initialState)</code> simulating atomic domain + outbox writes followed by idempotent consumer relay.</p>
<ul>
  <li><code>initialState</code>: <code>{ orders: Object, outbox: Array, processedEventIds: string[], downstreamLedger: Array }</code></li>
  <li><code>commands</code>:
    <ul>
      <li><code>{ type: 'CREATE_ORDER', orderId, amount, dbShouldFail?: boolean }</code>: if <code>dbShouldFail</code> is true, rollback completely (neither order nor outbox event is saved). Otherwise insert order AND append <code>{ eventId: 'evt-' + orderId, orderId, amount, published: false }</code> to outbox.</li>
      <li><code>{ type: 'RELAY_BATCH', simulateCrashAfterSendEventIds?: string[] }</code>: for every outbox event where <code>!published</code>: deliver to downstream consumer (only append to <code>downstreamLedger</code> if <code>eventId</code> not already in <code>processedEventIds</code>, then add to <code>processedEventIds</code>). If <code>eventId</code> is in <code>simulateCrashAfterSendEventIds</code>, leave <code>published: false</code> (simulating relay crash before ack!)—subsequent relay retries must NOT duplicate in <code>downstreamLedger</code>!</li>
    </ul>
  </li>
</ul>
<p>Return final <code>{ orders, outbox, processedEventIds, downstreamLedger }</code> without mutating <code>initialState</code>.</p>`,
      functionName: 'processTransactionalOutbox',
      starterCode: `/**
 * @param {Array<Object>} commands
 * @param {{ orders: Object, outbox: Array, processedEventIds: string[], downstreamLedger: Array }} initialState
 */
function processTransactionalOutbox(commands, initialState) {
  // Implement Transactional Outbox + Idempotent Consumer Relay
}`,
      referenceSolution: `function processTransactionalOutbox(commands, initialState) {
  const orders = { ...initialState.orders };
  const outbox = initialState.outbox.map(e => ({ ...e }));
  const processedSet = new Set(initialState.processedEventIds || []);
  const downstreamLedger = initialState.downstreamLedger.map(d => ({ ...d }));

  for (const cmd of commands) {
    if (cmd.type === 'CREATE_ORDER') {
      if (cmd.dbShouldFail) {
        // Atomic rollback: neither order nor outbox event persists
        continue;
      }
      orders[cmd.orderId] = { orderId: cmd.orderId, amount: cmd.amount };
      outbox.push({
        eventId: 'evt-' + cmd.orderId,
        orderId: cmd.orderId,
        amount: cmd.amount,
        published: false
      });
    } else if (cmd.type === 'RELAY_BATCH') {
      const crashSet = new Set(cmd.simulateCrashAfterSendEventIds || []);
      for (const evt of outbox) {
        if (evt.published) continue;
        // At-least-once delivery to consumer (idempotent check)
        if (!processedSet.has(evt.eventId)) {
          processedSet.add(evt.eventId);
          downstreamLedger.push({ eventId: evt.eventId, orderId: evt.orderId, amount: evt.amount });
        }
        if (!crashSet.has(evt.eventId)) {
          evt.published = true;
        }
      }
    }
  }

  return {
    orders,
    outbox,
    processedEventIds: [...processedSet],
    downstreamLedger
  };
}`,
      hints: [
        'If <code>dbShouldFail</code> is true on <code>CREATE_ORDER</code>, neither <code>orders</code> nor <code>outbox</code> changes (preserving atomicity).',
        'On <code>RELAY_BATCH</code>, check <code>processedSet</code> before inserting into <code>downstreamLedger</code> so crashed-before-ACK replays remain idempotent.'
      ],
      tests: [
        {
          description: 'Drops both order and outbox event on DB rollback and deduplicates crashed relay retries',
          input: [
            [
              { type: 'CREATE_ORDER', orderId: 'O1', amount: 500 },
              { type: 'CREATE_ORDER', orderId: 'O2', amount: 900, dbShouldFail: true },
              { type: 'RELAY_BATCH', simulateCrashAfterSendEventIds: ['evt-O1'] },
              { type: 'RELAY_BATCH' }
            ],
            { orders: {}, outbox: [], processedEventIds: [], downstreamLedger: [] }
          ],
          expected: {
            orders: { O1: { orderId: 'O1', amount: 500 } },
            outbox: [{ eventId: 'evt-O1', orderId: 'O1', amount: 500, published: true }],
            processedEventIds: ['evt-O1'],
            downstreamLedger: [{ eventId: 'evt-O1', orderId: 'O1', amount: 500 }]
          }
        },
        {
          description: 'Handles clean batch creation and single relay pass',
          input: [
            [
              { type: 'CREATE_ORDER', orderId: 'O10', amount: 1200 },
              { type: 'CREATE_ORDER', orderId: 'O11', amount: 300 },
              { type: 'RELAY_BATCH' }
            ],
            { orders: {}, outbox: [], processedEventIds: [], downstreamLedger: [] }
          ],
          expected: {
            orders: {
              O10: { orderId: 'O10', amount: 1200 },
              O11: { orderId: 'O11', amount: 300 }
            },
            outbox: [
              { eventId: 'evt-O10', orderId: 'O10', amount: 1200, published: true },
              { eventId: 'evt-O11', orderId: 'O11', amount: 300, published: true }
            ],
            processedEventIds: ['evt-O10', 'evt-O11'],
            downstreamLedger: [
              { eventId: 'evt-O10', orderId: 'O10', amount: 1200 },
              { eventId: 'evt-O11', orderId: 'O11', amount: 300 }
            ]
          }
        },
        {
          description: 'Skips already published outbox entries on subsequent runs',
          input: [
            [{ type: 'RELAY_BATCH' }],
            {
              orders: { O1: { orderId: 'O1', amount: 100 } },
              outbox: [{ eventId: 'evt-O1', orderId: 'O1', amount: 100, published: true }],
              processedEventIds: ['evt-O1'],
              downstreamLedger: [{ eventId: 'evt-O1', orderId: 'O1', amount: 100 }]
            }
          ],
          expected: {
            orders: { O1: { orderId: 'O1', amount: 100 } },
            outbox: [{ eventId: 'evt-O1', orderId: 'O1', amount: 100, published: true }],
            processedEventIds: ['evt-O1'],
            downstreamLedger: [{ eventId: 'evt-O1', orderId: 'O1', amount: 100 }]
          }
        }
      ]
    },

    // =========================================================================
    // TIER 4: ORM ENGINEERING, MIGRATIONS & SCHEMA EVOLUTION (Units 28-34)
    // =========================================================================
    {
      id: 'storage-28',
      title: 'N+1 Query Elimination & Batched DataLoader',
      tier: 'Tier 4: ORM Engineering, Migrations & Schema Evolution',
      difficulty: 'Intermediate',
      xp: 150,
      conceptExplanation: `<h4>The #1 ORM Performance Killer: The N+1 Query Problem</h4>
<p>Fetching 500 Accounts (<code>1</code> query) and then looping in JavaScript/Prisma/GraphQL to fetch each account's Trades individually fires <code>500</code> sequential SQL round-trips (<code>1 + N = 501</code> queries!). Even if each query takes 2ms, 500 sequential round-trips stall the request for 1+ second.</p>
<p><strong>DataLoader / Prisma <code>relationLoadStrategy: 'join'</code> / <code>WHERE id IN (...)</code> Cure:</strong> Collect and deduplicate all parent IDs within the tick, issue <strong>1 batched query</strong> <code>SELECT * FROM trades WHERE account_id = ANY($1)</code>, and regroup child arrays in an <code>O(N)</code> hash map in <strong>exactly the same order</strong> as the requested <code>parentIds</code> (crucial for DataLoader's positional mapping contract!).</p>`,
      mendixRosetta: {
        title: 'Mendix Equivalent: Microflow Loop Association Retrieve vs Single XPath Retrieve',
        explanation: 'Retrieving Account/Account_Trade inside a Mendix Microflow Loop executes N+1 SQL statements. Fetching all Trades for the list in a single XPath Retrieve or OQL JOIN collapses 501 database calls into 1-2 queries.'
      },
      interviewQuestion: {
        targetFirms: 'Shopify, Meta (GraphQL), Prisma, Atlassian',
        question: 'How does GraphQL DataLoader or Prisma solve N+1 queries, and what invariant must a DataLoader batch function strictly preserve?',
        whatInterviewerExpects: 'Microtask batching + per-request memoization collapsing N awaits into `WHERE id IN (...)`, and the strict requirement that the returned array length and element order match the input `keys` array 1-to-1.',
        trapToAvoid: 'Returning SQL `WHERE id IN (...)` rows directly without re-indexing by input key order (SQL does not preserve IN-list ordering!).',
        modelAnswer: '<p>DataLoader accumulates all <code>.load(id)</code> calls triggered within a single event-loop tick using <code>process.nextTick</code>/microtasks, deduplicates keys, and fires one <code>WHERE fk IN (...)</code> SQL batch. Crucially, SQL returns rows in arbitrary order and omits missing keys—so the batch loader must index rows into a <code>Map</code> and emit an array of the exact same length and positional order as the input keys.</p>'
      },
      beginnerGuide: `<h4>The #1 Hidden ORM Performance Killer: N+1 Queries</h4>
<p>Imagine loading a dashboard of 500 accounts and showing each account's recent trades. You write clean-looking code:</p>
<pre><code>const accounts = await db.accounts.findMany(); // 1 query
for (const a of accounts) {
  a.trades = await db.trades.findByAccount(a.id); // 500 queries!
}</code></pre>
<p>That innocent loop fired <strong>501 separate SQL round-trips</strong>! Even if each query takes 2ms over the network, 500 sequential round-trips stall your API for over 1 full second and choke database connection pools.</p>
<h4>How DataLoader &amp; Batching Eliminate N+1</h4>
<ol>
  <li><strong>Collect &amp; Deduplicate:</strong> Gather all requested parent IDs within a single event-loop tick: <code>[101, 102, 103, ...]</code>.</li>
  <li><strong>One Batched Query:</strong> Run a single query: <code>SELECT * FROM trades WHERE account_id = ANY($1)</code>.</li>
  <li><strong>Positional Regrouping (Critical Invariant!):</strong> SQL does <em>not</em> return rows in your input array order and skips keys with 0 matches! So group the results in an <code>O(N)</code> JavaScript <code>Map</code> and emit one array per input ID in the <strong>exact same order and length</strong> as the caller's input list!</li>
</ol>`,
      mendixComparison: {
        inMendix: "Calling Retrieve-over-Association inside a Mendix Microflow Loop over 500 parent Entities creates an exact N+1 SQL storm! Fetching all child records once via XPath or OQL <code>JOIN</code> (or Mendix DataGrid XPath prefetching) collapses 501 queries into 1–2 queries.",
        inFullStack: "In Node/GraphQL/Prisma, eliminate N+1 loops using <code>DataLoader</code> (microtask batching), Prisma <code>include</code> / <code>relationLoadStrategy: 'join'</code>, or SQL <code>WHERE fk = ANY($1)</code> mapped cleanly in memory.",
        mentalBridge: "Never fire a database query inside a <code>for</code> loop; collect all IDs first, fetch in one batch, and stitch them together in a hash map in RAM."
      },
      realtimeExample: {
        title: "Eliminating GraphQL / REST N+1 Queries With a Strict Positional Batch Loader",
        scenario: "<strong>NexusTrade</strong> renders 200 institutional portfolios with their open positions in one API call—collapsing 201 queries down to 2.",
        code: `async function loadTradesByAccountIds(db, accountIds) {
  const uniqueIds = [...new Set(accountIds)];
  const { rows } = await db.query(
    'SELECT * FROM trades WHERE account_id = ANY($1::text[]) ORDER BY created_at DESC',
    [uniqueIds]
  );

  const grouped = new Map();
  for (const id of uniqueIds) grouped.set(id, []);
  for (const row of rows) grouped.get(row.account_id).push(row);

  // DataLoader contract: exact same length & order as accountIds!
  return accountIds.map(id => grouped.get(id) || []);
}`,
        walkthrough: "Notice two subtle details: deduplicating <code>accountIds</code> shrinks the SQL <code>ANY($1)</code> array, and mapping back via <code>accountIds.map(...)</code> guarantees even accounts with zero trades receive <code>[]</code> at their exact positional index."
      },
      interviewQuestions: [
        {
          targetFirms: "Shopify, Meta (GraphQL), Prisma, Atlassian",
          question: "How does GraphQL DataLoader or Prisma solve N+1 queries, and what invariant must a DataLoader batch function strictly preserve?",
          whatInterviewerExpects: "Microtask batching + per-request memoization collapsing N awaits into `WHERE id IN (...)`, and the strict requirement that the returned array length and element order match the input `keys` array 1-to-1.",
          trapToAvoid: "Returning SQL `WHERE id IN (...)` rows directly without re-indexing by input key order (SQL does not preserve IN-list ordering!).",
          modelAnswer: "<p>DataLoader accumulates all <code>.load(id)</code> calls triggered within a single event-loop tick using <code>process.nextTick</code>/microtasks, deduplicates keys, and fires one <code>WHERE fk IN (...)</code> SQL batch. Crucially, SQL returns rows in arbitrary order and omits missing keys—so the batch loader must index rows into a <code>Map</code> and emit an array of the exact same length and positional order as the input keys.</p>"
        },
        {
          targetFirms: "Vercel, Netflix, Uber",
          question: "Why must a DataLoader instance be created PER HTTP REQUEST rather than shared as a global singleton across requests?",
          whatInterviewerExpects: "DataLoader caches resolved promises in memory for the lifetime of the instance (<code>cache: true</code>); sharing one global DataLoader across users would leak stale data and cross-tenant PII across requests and grow memory unboundedly.",
          trapToAvoid: "Instantiating <code>new DataLoader(...)</code> at module top-level for convenience.",
          modelAnswer: "<p>By default, DataLoader memoizes every loaded key in an unbounded in-memory <code>Map</code> for its lifetime so duplicate <code>.load(id)</code> calls inside one GraphQL tree don't re-query. If you instantiate DataLoader globally outside request context, User B sees stale cached data—or even User A's private records—and RAM leaks endlessly. Always instantiate fresh DataLoaders inside the per-request context.</p>"
        }
      ],
      problemStatement: `<p>Implement <code>batchLoadAssociations(parentIds, childRows, foreignKey)</code> modeling a batched ORM / DataLoader relation join.</p>
<ul>
  <li><code>parentIds</code>: array of parent keys (may contain duplicates or keys with zero children!).</li>
  <li><code>childRows</code>: flat array of all rows returned from a single <code>WHERE foreignKey IN (...)</code> SQL query (in arbitrary order!).</li>
  <li><code>foreignKey</code>: property name on each child row linking to parent ID.</li>
</ul>
<p>Return an object <code>{ queryCount: 1, groupedByPosition: Array&lt;Array&lt;Object&gt;&gt; }</code> where <code>groupedByPosition[i]</code> is the array of child rows matching <code>parentIds[i]</code> (empty array <code>[]</code> if none matched), preserving relative order of matching rows from <code>childRows</code>. Note: if <code>parentIds.length === 0</code>, set <code>queryCount: 0</code>.</p>`,
      functionName: 'batchLoadAssociations',
      starterCode: `/**
 * @param {Array<string|number>} parentIds
 * @param {Array<Object>} childRows
 * @param {string} foreignKey
 */
function batchLoadAssociations(parentIds, childRows, foreignKey) {
  // Implement O(N + M) positional grouping for batched IN-query loading
}`,
      referenceSolution: `function batchLoadAssociations(parentIds, childRows, foreignKey) {
  if (!parentIds || parentIds.length === 0) {
    return { queryCount: 0, groupedByPosition: [] };
  }

  const wanted = new Set(parentIds);
  const byParent = new Map();

  for (const row of childRows) {
    const fk = row[foreignKey];
    if (!wanted.has(fk)) continue;
    if (!byParent.has(fk)) byParent.set(fk, []);
    byParent.get(fk).push(row);
  }

  const groupedByPosition = parentIds.map(id => {
    const matches = byParent.get(id);
    return matches ? matches.slice() : [];
  });

  return { queryCount: 1, groupedByPosition };
}`,
      hints: [
        'Group <code>childRows</code> in one pass into a <code>Map</code> keyed by <code>row[foreignKey]</code>.',
        'Map over <code>parentIds</code> positionally so missing parents get <code>[]</code> and duplicate parent IDs each receive their matching group.'
      ],
      tests: [
        {
          description: 'Aligns out-of-order SQL IN-query rows positionally with parentIds including empty misses',
          input: [
            ['A2', 'A1', 'A3'],
            [
              { id: 't1', accId: 'A1', amt: 10 },
              { id: 't2', accId: 'A2', amt: 20 },
              { id: 't3', accId: 'A1', amt: 30 }
            ],
            'accId'
          ],
          expected: {
            queryCount: 1,
            groupedByPosition: [
              [{ id: 't2', accId: 'A2', amt: 20 }],
              [{ id: 't1', accId: 'A1', amt: 10 }, { id: 't3', accId: 'A1', amt: 30 }],
              []
            ]
          }
        },
        {
          description: 'Avoids firing SQL query when parentIds is empty',
          input: [[], [{ id: 't1', accId: 'A1' }], 'accId'],
          expected: { queryCount: 0, groupedByPosition: [] }
        },
        {
          description: 'Handles duplicate keys in parentIds cleanly',
          input: [
            ['A1', 'A1'],
            [{ id: 't1', accId: 'A1' }],
            'accId'
          ],
          expected: {
            queryCount: 1,
            groupedByPosition: [
              [{ id: 't1', accId: 'A1' }],
              [{ id: 't1', accId: 'A1' }]
            ]
          }
        }
      ]
    },
    {
      id: 'storage-29',
      title: 'Prisma Nested Write & Transaction Boundary Compiler',
      tier: 'Tier 4: ORM Engineering, Migrations & Schema Evolution',
      difficulty: 'Intermediate',
      xp: 150,
      conceptExplanation: `<h4>How ORMs Compile Nested Object Graphs Into Atomic SQL Transactions</h4>
<p>When you write <code>prisma.order.create({ data: { total: 500, items: { create: [...] } } })</code>, an ORM cannot send a nested JSON tree to SQL. Instead, it wraps a multi-statement <strong>ACID Transaction</strong> (<code>BEGIN ... COMMIT</code>) in topological dependency order:</p>
<ol>
  <li><code>BEGIN</code></li>
  <li><code>INSERT INTO parent (...) RETURNING id</code> (parents must exist before foreign keys can reference them!)</li>
  <li><code>INSERT INTO child (..., parent_id) VALUES (...)</code></li>
  <li><code>COMMIT</code> (or <code>ROLLBACK</code> if any constraint/check fails inside the boundary).</li>
</ol>`,
      mendixRosetta: {
        title: 'Mendix Equivalent: Commit With Associated Objects vs Explicit Microflow Order',
        explanation: 'In Mendix, committing a new OrderLine referencing an uncommitted Order fails or leaves orphans unless the parent Order is committed or both share one database transaction boundary. Prisma nested writes automatically wrap parent-then-child inserts in a single BEGIN/COMMIT.'
      },
      interviewQuestion: {
        targetFirms: 'Vercel, Prisma, Shopify, ThoughtWorks',
        question: 'What is the danger of mixing interactive transactions (`prisma.$transaction(async tx => ...)`) with external HTTP calls inside the callback?',
        whatInterviewerExpects: 'Holding an open PostgreSQL transaction and connection from the pool across slow external network calls (500ms-5s) exhausts connection pools, holds row locks, and blocks VACUUM.',
        trapToAvoid: 'Thinking `await fetch(...)` inside `$transaction` only slows down that single request.',
        modelAnswer: '<p>An interactive <code>$transaction</code> pins a dedicated PostgreSQL connection and holds row locks plus an active MVCC snapshot for the entire duration of the callback. Putting slow Stripe/webhook HTTP calls inside causes connection pool starvation (exhausting <code>connection_limit</code>), widens deadlock windows, and holds back the MVCC <code>xmin</code> vacuum horizon. Instead, commit DB state + Outbox row first, then execute external HTTP calls outside the transaction.</p>'
      },
      beginnerGuide: `<h4>How ORMs Translate Nested Objects Into Atomic SQL Statements</h4>
<p>In JavaScript or Prisma, you love writing nested objects like "Create this Order AND its 3 OrderItems in one call". But relational SQL tables are flat! You cannot insert an <code>order_item</code> pointing to <code>order_id = 99</code> before row <code>99</code> actually exists in <code>orders</code>—a Foreign Key constraint will reject it!</p>
<h4>Topological Write Order + ACID Boundary</h4>
<ol>
  <li><strong><code>BEGIN</code>:</strong> Open a single PostgreSQL transaction so partial failures roll back completely.</li>
  <li><strong>Parent First (<code>RETURNING id</code>):</strong> Insert the parent <code>orders</code> row first so PostgreSQL generates and returns its primary key.</li>
  <li><strong>Children Second:</strong> Inject that generated <code>parent_id</code> into every child <code>order_items</code> row and insert them cleanly.</li>
  <li><strong><code>COMMIT</code>:</strong> Lock in parent and all children together!</li>
</ol>
<p><strong>Crucial Pitfall:</strong> Never make external HTTP calls (Stripe, webhooks, SendGrid) <em>inside</em> an interactive ORM transaction callback—slow network stalls pin database connections and cause pool exhaustion!</p>`,
      mendixComparison: {
        inMendix: "In Mendix, committing a new child <code>OrderLine</code> referencing an uncommitted parent <code>Order</code> fails or breaks associations unless the parent is committed cleanly within the same Microflow database transaction. Prisma nested writes automate this parent-then-child topological ordering inside <code>BEGIN ... COMMIT</code>.",
        inFullStack: "In Prisma, declarative nested writes execute in a compact internal transaction with zero network round-trip think-time, whereas interactive <code>prisma.$transaction(async tx =&gt; ...)</code> should contain strictly fast SQL queries (never external HTTP calls).",
        mentalBridge: "An ORM nested write compiler performs a topological sort on your object graph: parents before children, all wrapped in one <code>BEGIN ... COMMIT</code> envelope."
      },
      realtimeExample: {
        title: "Prisma Declarative Nested Write vs Safe Transaction Boundaries",
        scenario: "<strong>NexusTrade</strong> creates a multi-leg journal entry with debit/credit postings atomically, keeping Stripe/Kafka network calls strictly outside the transaction.",
        code: `// Declarative Nested Write: Prisma compiles BEGIN -> INSERT parent -> INSERT children -> COMMIT
const entry = await prisma.journalEntry.create({
  data: {
    reference: 'SETTLE-9042',
    postings: {
      create: [
        { accountId: 'acct-A', direction: 'DEBIT',  amountCents: 50000n },
        { accountId: 'acct-B', direction: 'CREDIT', amountCents: 50000n }
      ]
    },
    outboxEvents: {
      create: { topic: 'ledger.settled', payload: { ref: 'SETTLE-9042' } }
    }
  },
  include: { postings: true }
});

// External notification happens AFTER commit (or via Outbox relay), NEVER inside $transaction!`,
        walkthrough: "Prisma inserts <code>journal_entries</code> first, grabs the generated <code>id</code>, and inserts both <code>postings</code> and the <code>outbox_events</code> row inside one fast ACID transaction—holding locks for sub-milliseconds."
      },
      interviewQuestions: [
        {
          targetFirms: "Vercel, Prisma, Shopify, ThoughtWorks",
          question: "What is the danger of mixing interactive transactions (`prisma.$transaction(async tx => ...)`) with external HTTP calls inside the callback?",
          whatInterviewerExpects: "Holding an open PostgreSQL transaction and connection from the pool across slow external network calls (500ms-5s) exhausts connection pools, holds row locks, and blocks VACUUM.",
          trapToAvoid: "Thinking `await fetch(...)` inside `$transaction` only slows down that single request.",
          modelAnswer: "<p>An interactive <code>$transaction</code> pins a dedicated PostgreSQL connection and holds row locks plus an active MVCC snapshot for the entire duration of the callback. Putting slow Stripe/webhook HTTP calls inside causes connection pool starvation (exhausting <code>connection_limit</code>), widens deadlock windows, and holds back the MVCC <code>xmin</code> vacuum horizon. Instead, commit DB state + Outbox row first, then execute external HTTP calls outside the transaction.</p>"
        },
        {
          targetFirms: "Stripe, Amazon, GitLab",
          question: "Why does Prisma set a default interactive transaction timeout (e.g., 5 seconds), and what happens if a query inside <code>$transaction</code> fails and you catch the error in JS without exiting?",
          whatInterviewerExpects: "In PostgreSQL, ANY SQL error inside an open transaction puts the entire transaction into an <code>ABORTED</code> state (<code>25P02: current transaction is aborted</code>); swallowing the error in JS and issuing further <code>tx.query(...)</code> calls will fail until <code>ROLLBACK</code> runs!",
          trapToAvoid: "Trying to catch a unique-constraint error inside <code>$transaction</code> in JS and continue querying without using a <code>SAVEPOINT</code>.",
          modelAnswer: "<p>In PostgreSQL, once any statement inside a transaction errors, the transaction enters an unusable <strong>aborted state</strong> (SQLSTATE <code>25P02</code>)—every subsequent query fails until <code>ROLLBACK</code>! If you intentionally want to catch and recover from an expected SQL error mid-transaction (like a constraint conflict), you must create a <code>SAVEPOINT</code> before the risky query and <code>ROLLBACK TO SAVEPOINT</code> on error (or use <code>INSERT ... ON CONFLICT</code>).</p>"
        }
      ],
      problemStatement: `<p>Implement <code>compileNestedWritePlan(parentModel, nestedInput)</code> to compile a parent+children nested write payload into ordered transactional SQL steps.</p>
<ul>
  <li><code>parentModel</code>: <code>{ table: string, pkCol: string, childTable: string, fkCol: string }</code></li>
  <li><code>nestedInput</code>: <code>{ data: Object, children: Array&lt;Object&gt; }</code> (note: <code>data</code> holds parent attributes; <code>children</code> may be empty).</li>
</ul>
<p>Generate an array of step objects wrapped in <code>BEGIN</code> and <code>COMMIT</code>:</p>
<ul>
  <li>Step 1: <code>{ op: 'BEGIN' }</code></li>
  <li>Step 2: <code>{ op: 'INSERT', table: parentModel.table, values: { ...nestedInput.data }, returning: parentModel.pkCol }</code></li>
  <li>Step 3 (if <code>children.length &gt; 0</code>): <code>{ op: 'INSERT_MANY', table: parentModel.childTable, rows: children.map(c => ({ ...c, [parentModel.fkCol]: '$PARENT_ID' })) }</code></li>
  <li>Final Step: <code>{ op: 'COMMIT' }</code></li>
</ul>
<p>Return <code>{ statementCount: steps.length, atomic: true, steps }</code>.</p>`,
      functionName: 'compileNestedWritePlan',
      starterCode: `/**
 * @param {{ table: string, pkCol: string, childTable: string, fkCol: string }} parentModel
 * @param {{ data: Object, children: Array<Object> }} nestedInput
 */
function compileNestedWritePlan(parentModel, nestedInput) {
  // Compile topological BEGIN -> INSERT parent RETURNING -> INSERT_MANY children -> COMMIT
}`,
      referenceSolution: `function compileNestedWritePlan(parentModel, nestedInput) {
  const steps = [
    { op: 'BEGIN' },
    {
      op: 'INSERT',
      table: parentModel.table,
      values: { ...nestedInput.data },
      returning: parentModel.pkCol
    }
  ];

  const children = nestedInput.children || [];
  if (children.length > 0) {
    steps.push({
      op: 'INSERT_MANY',
      table: parentModel.childTable,
      rows: children.map(c => ({
        ...c,
        [parentModel.fkCol]: '$PARENT_ID'
      }))
    });
  }

  steps.push({ op: 'COMMIT' });

  return {
    statementCount: steps.length,
    atomic: true,
    steps
  };
}`,
      hints: [
        'Parent insert must precede child inserts and specify <code>returning: parentModel.pkCol</code>.',
        'Omit the <code>INSERT_MANY</code> step completely when <code>children</code> is empty.'
      ],
      tests: [
        {
          description: 'Compiles parent+children nested write into 4-step atomic SQL plan',
          input: [
            { table: 'orders', pkCol: 'id', childTable: 'order_items', fkCol: 'order_id' },
            { data: { userId: 'U1', total: 2500 }, children: [{ sku: 'AAPL', qty: 2 }, { sku: 'MSFT', qty: 1 }] }
          ],
          expected: {
            statementCount: 4,
            atomic: true,
            steps: [
              { op: 'BEGIN' },
              { op: 'INSERT', table: 'orders', values: { userId: 'U1', total: 2500 }, returning: 'id' },
              {
                op: 'INSERT_MANY',
                table: 'order_items',
                rows: [
                  { sku: 'AAPL', qty: 2, order_id: '$PARENT_ID' },
                  { sku: 'MSFT', qty: 1, order_id: '$PARENT_ID' }
                ]
              },
              { op: 'COMMIT' }
            ]
          }
        },
        {
          description: 'Skips child batch insert when children array is empty',
          input: [
            { table: 'accounts', pkCol: 'id', childTable: 'postings', fkCol: 'account_id' },
            { data: { currency: 'INR' }, children: [] }
          ],
          expected: {
            statementCount: 3,
            atomic: true,
            steps: [
              { op: 'BEGIN' },
              { op: 'INSERT', table: 'accounts', values: { currency: 'INR' }, returning: 'id' },
              { op: 'COMMIT' }
            ]
          }
        },
        {
          description: 'Does not mutate input objects when injecting foreign key placeholder',
          input: [
            { table: 'j', pkCol: 'jid', childTable: 'p', fkCol: 'j_id' },
            { data: { memo: 'fx' }, children: [{ amt: 10 }] }
          ],
          expected: {
            statementCount: 4,
            atomic: true,
            steps: [
              { op: 'BEGIN' },
              { op: 'INSERT', table: 'j', values: { memo: 'fx' }, returning: 'jid' },
              { op: 'INSERT_MANY', table: 'p', rows: [{ amt: 10, j_id: '$PARENT_ID' }] },
              { op: 'COMMIT' }
            ]
          }
        }
      ]
    },
    {
      id: 'storage-30',
      title: 'Expand-and-Contract Zero-Downtime Migration Linter',
      tier: 'Tier 4: ORM Engineering, Migrations & Schema Evolution',
      difficulty: 'Hard',
      xp: 175,
      conceptExplanation: `<h4>Surviving Rolling Deployments Without Table Locks</h4>
<p>During Kubernetes/Cloud rolling deploys, v1 and v2 app containers simultaneously talk to the <em>same</em> PostgreSQL database. Naive DDL statements cause catastrophic outages:</p>
<ul>
  <li><code>RENAME COLUMN</code> or <code>DROP COLUMN</code> instantly crashes running v1 instances!</li>
  <li><code>CREATE INDEX</code> (without <code>CONCURRENTLY</code>) acquires a <code>SHARE</code> lock blocking all writes for minutes/hours on huge tables.</li>
  <li><code>ALTER TABLE ... ADD COLUMN ... NOT NULL</code> without a safe default or <code>NOT VALID</code> constraint validation rewrites/scans the entire table under an <code>ACCESS EXCLUSIVE</code> lock!</li>
</ul>
<p><strong>Expand-and-Contract Pattern:</strong> (1) Expand by adding nullable new column / <code>CREATE INDEX CONCURRENTLY</code> / dual-write; (2) Backfill in batches; (3) Switch reads to new column; (4) Contract by dropping old column in a later deploy.</p>`,
      mendixRosetta: {
        title: 'Mendix Equivalent: Synchronize Database Blue-Green Deploy Pitfalls',
        explanation: 'Mendix Auto-Synchronize executes destructive DROP COLUMN or TYPE changes on startup if an entity attribute is renamed directly—breaking zero-downtime blue-green pods. Enterprise teams keep old+new attributes during transition deploys (Expand-and-Contract).'
      },
      interviewQuestion: {
        targetFirms: 'Stripe, GitHub, Shopify, Netflix',
        question: 'How do you safely add a `NOT NULL` constraint and a new index on a 200-million-row PostgreSQL table with zero write downtime?',
        whatInterviewerExpects: 'Using `CREATE INDEX CONCURRENTLY` + `ADD CONSTRAINT ... CHECK (col IS NOT NULL) NOT VALID` (instant metadata lock), then `VALIDATE CONSTRAINT` (takes only SHARE UPDATE EXCLUSIVE lock, allowing concurrent reads/writes).',
        trapToAvoid: 'Running `ALTER TABLE ... ALTER COLUMN SET NOT NULL` directly on PostgreSQL <12 or without a pre-validated CHECK constraint.',
        modelAnswer: '<p>To index without blocking writes, run <code>CREATE INDEX CONCURRENTLY</code> (two table scans under <code>SHARE UPDATE EXCLUSIVE</code>). To enforce <code>NOT NULL</code> without locking out writers during a full-table scan, add <code>ALTER TABLE t ADD CONSTRAINT chk_nn CHECK (col IS NOT NULL) NOT VALID;</code> (instant metadata-only <code>ACCESS EXCLUSIVE</code>) followed by <code>ALTER TABLE t VALIDATE CONSTRAINT chk_nn;</code> which scans the table online without blocking reads or writes.</p>'
      },
      beginnerGuide: `<h4>Why Naive Database Migrations Cause Production Outages</h4>
<p>When deploying new code to Kubernetes or AWS ECS, old v1 servers and new v2 servers run side-by-side for several minutes against the <strong>same</strong> PostgreSQL database. Naive schema changes trigger two instant outages:</p>
<ul>
  <li><strong>Code-Schema Mismatch:</strong> If you run <code>ALTER TABLE users RENAME COLUMN name TO full_name</code>, every running v1 server crashes immediately because <code>name</code> vanished!</li>
  <li><strong>Lock Outages:</strong> Running <code>CREATE INDEX idx ON big_table(col)</code> without <code>CONCURRENTLY</code> locks out all writes on <code>big_table</code> for minutes. Even worse, adding a <code>NOT NULL</code> constraint carelessly takes an <code>ACCESS EXCLUSIVE</code> lock blocking ALL reads AND writes while scanning 100 million rows!</li>
</ul>
<h4>The Expand-and-Contract Playbook (Zero Downtime)</h4>
<ol>
  <li><strong>Expand:</strong> Add the new column as <em>nullable</em> (instant metadata update), add indexes with <code>CONCURRENTLY</code>, and deploy app code that dual-writes to both old and new columns.</li>
  <li><strong>Backfill &amp; Validate:</strong> Copy historical rows in small batches, then add <code>CHECK (col IS NOT NULL) NOT VALID</code> followed by <code>VALIDATE CONSTRAINT</code> (which validates online without blocking writes!).</li>
  <li><strong>Switch &amp; Contract:</strong> Point reads to the new column, deploy, and drop the old column only after zero v1 pods remain!</li>
</ol>`,
      mendixComparison: {
        inMendix: "Mendix Auto-Synchronize executes destructive <code>DROP COLUMN</code> or column renames on startup if an Entity attribute is renamed directly—breaking blue-green zero-downtime deployments! Enterprise Mendix teams keep both old and new attributes across transitional releases (Expand-and-Contract).",
        inFullStack: "In PostgreSQL + Prisma/Flyway, enforce migration safety linters (like Squawk/Strong Migrations) requiring <code>CONCURRENTLY</code>, <code>lock_timeout</code>, and <code>NOT VALID</code> constraints during Expand-and-Contract rollouts.",
        mentalBridge: "Never swap a bridge while cars are driving on it: build the second lane alongside (Expand), move traffic over (Switch), then demolish the old lane (Contract)."
      },
      realtimeExample: {
        title: "Zero-Downtime Column Addition, CONCURRENTLY Index & Online NOT NULL",
        scenario: "<strong>NexusTrade</strong> adds a mandatory <code>clearing_venue</code> column and index to a live 200M-row <code>trades</code> table without dropping a single API request.",
        code: `-- Always set lock_timeout so queued DDL never piles up behind a long query and freezes traffic!
SET lock_timeout = '2s';

-- Phase 1 (Expand): Instant metadata-only nullable column
ALTER TABLE trades ADD COLUMN clearing_venue TEXT;

-- Online index creation (allows concurrent reads & writes)
CREATE INDEX CONCURRENTLY idx_trades_clearing_venue ON trades (clearing_venue);

-- Phase 2 (After batched backfill): Online NOT NULL without ACCESS EXCLUSIVE table scan!
ALTER TABLE trades
  ADD CONSTRAINT chk_trades_venue_nn CHECK (clearing_venue IS NOT NULL) NOT VALID;

ALTER TABLE trades VALIDATE CONSTRAINT chk_trades_venue_nn; -- Runs with SHARE UPDATE EXCLUSIVE!`,
        walkthrough: "Notice <code>SET lock_timeout = '2s'</code>: if a long report happens to hold a read lock, an un-timeouted <code>ALTER TABLE</code> waits in line and blocks every subsequent <code>SELECT</code> behind it in the lock queue! Timing out fast keeps production traffic alive."
      },
      interviewQuestions: [
        {
          targetFirms: "Stripe, GitHub, Shopify, Netflix",
          question: "How do you safely add a `NOT NULL` constraint and a new index on a 200-million-row PostgreSQL table with zero write downtime?",
          whatInterviewerExpects: "Using `CREATE INDEX CONCURRENTLY` + `ADD CONSTRAINT ... CHECK (col IS NOT NULL) NOT VALID` (instant metadata lock), then `VALIDATE CONSTRAINT` (takes only SHARE UPDATE EXCLUSIVE lock, allowing concurrent reads/writes).",
          trapToAvoid: "Running `ALTER TABLE ... ALTER COLUMN SET NOT NULL` directly on PostgreSQL <12 or without a pre-validated CHECK constraint.",
          modelAnswer: "<p>To index without blocking writes, run <code>CREATE INDEX CONCURRENTLY</code> (two table scans under <code>SHARE UPDATE EXCLUSIVE</code>). To enforce <code>NOT NULL</code> without locking out writers during a full-table scan, add <code>ALTER TABLE t ADD CONSTRAINT chk_nn CHECK (col IS NOT NULL) NOT VALID;</code> (instant metadata-only <code>ACCESS EXCLUSIVE</code>) followed by <code>ALTER TABLE t VALIDATE CONSTRAINT chk_nn;</code> which scans the table online without blocking reads or writes.</p>"
        },
        {
          targetFirms: "Vercel, Supabase, GitLab",
          question: "Why can even an \"instant metadata-only\" <code>ALTER TABLE ADD COLUMN</code> still cause a 30-second site-wide outage if you forget <code>SET lock_timeout</code>?",
          whatInterviewerExpects: "Lock Queue Starvation! <code>ALTER TABLE</code> needs a brief <code>ACCESS EXCLUSIVE</code> lock. If a 30-second analytics <code>SELECT</code> is currently running, <code>ALTER TABLE</code> blocks waiting for that <code>SELECT</code> to finish—and meanwhile EVERY new fast <code>SELECT</code>/<code>INSERT</code> queues BEHIND the waiting <code>ALTER TABLE</code>!",
          trapToAvoid: "Thinking <code>ACCESS EXCLUSIVE</code> only blocks traffic for the 1ms it takes to execute, ignoring lock wait queues.",
          modelAnswer: "<p>PostgreSQL grants locks in strict FIFO queue order to prevent writer starvation. Even though <code>ALTER TABLE</code> takes only 1ms once acquired, if a slow 30-second <code>SELECT</code> holds an <code>ACCESS SHARE</code> lock, the <code>ALTER TABLE</code> queues behind it for <code>ACCESS EXCLUSIVE</code>—and immediately blocks <em>every new incoming query</em> behind itself for 30 seconds! Setting <code>SET lock_timeout = '2s'</code> makes the migration fail safely instead of piling up traffic.</p>"
        }
      ],
      problemStatement: `<p>Implement <code>validateMigrationSafety(migrationSteps)</code> to lint DDL operations against zero-downtime rules.</p>
<p>Each step in <code>migrationSteps</code> has:</p>
<ul>
  <li><code>{ op: 'CREATE_INDEX', concurrent: boolean }</code> → unsafe if <code>!concurrent</code> (code: <code>'BLOCKING_INDEX_BUILD'</code>)</li>
  <li><code>{ op: 'ADD_COLUMN', nullable: boolean, hasConstantDefault: boolean }</code> → unsafe if <code>!nullable &amp;&amp; !hasConstantDefault</code> (code: <code>'NON_NULL_WITHOUT_DEFAULT'</code>)</li>
  <li><code>{ op: 'ADD_CHECK_CONSTRAINT', notValid: boolean }</code> → unsafe if <code>!notValid</code> (code: <code>'BLOCKING_FULL_TABLE_VALIDATION'</code>)</li>
  <li><code>{ op: 'DROP_COLUMN' | 'RENAME_COLUMN', verifiedNoActiveReaders: boolean }</code> → unsafe if <code>!verifiedNoActiveReaders</code> (code: <code>'BREAKING_ROLLING_DEPLOY_CONTRACT'</code>)</li>
</ul>
<p>Return <code>{ safe: violations.length === 0, violations }</code> where each violation is <code>{ stepIndex, op, code }</code>.</p>`,
      functionName: 'validateMigrationSafety',
      starterCode: `/**
 * @param {Array<Object>} migrationSteps
 */
function validateMigrationSafety(migrationSteps) {
  // Implement Expand-and-Contract PostgreSQL DDL safety linter
}`,
      referenceSolution: `function validateMigrationSafety(migrationSteps) {
  const violations = [];

  migrationSteps.forEach((step, idx) => {
    if (step.op === 'CREATE_INDEX' && !step.concurrent) {
      violations.push({ stepIndex: idx, op: step.op, code: 'BLOCKING_INDEX_BUILD' });
    } else if (step.op === 'ADD_COLUMN' && !step.nullable && !step.hasConstantDefault) {
      violations.push({ stepIndex: idx, op: step.op, code: 'NON_NULL_WITHOUT_DEFAULT' });
    } else if (step.op === 'ADD_CHECK_CONSTRAINT' && !step.notValid) {
      violations.push({ stepIndex: idx, op: step.op, code: 'BLOCKING_FULL_TABLE_VALIDATION' });
    } else if ((step.op === 'DROP_COLUMN' || step.op === 'RENAME_COLUMN') && !step.verifiedNoActiveReaders) {
      violations.push({ stepIndex: idx, op: step.op, code: 'BREAKING_ROLLING_DEPLOY_CONTRACT' });
    }
  });

  return { safe: violations.length === 0, violations };
}`,
      hints: [
        'Inspect each step with its array index using <code>forEach((step, idx) => ...)</code>.',
        'Check all four DDL hazards: non-concurrent index builds, NOT NULL columns missing constant defaults, eager constraint validation without <code>NOT VALID</code>, and unverified DROP/RENAME.'
      ],
      tests: [
        {
          description: 'Approves compliant Expand-and-Contract zero-downtime migration sequence',
          input: [[
            { op: 'ADD_COLUMN', nullable: true, hasConstantDefault: false },
            { op: 'CREATE_INDEX', concurrent: true },
            { op: 'ADD_CHECK_CONSTRAINT', notValid: true }
          ]],
          expected: { safe: true, violations: [] }
        },
        {
          description: 'Flags blocking index and unverified column rename in rolling deploy',
          input: [[
            { op: 'CREATE_INDEX', concurrent: false },
            { op: 'RENAME_COLUMN', verifiedNoActiveReaders: false }
          ]],
          expected: {
            safe: false,
            violations: [
              { stepIndex: 0, op: 'CREATE_INDEX', code: 'BLOCKING_INDEX_BUILD' },
              { stepIndex: 1, op: 'RENAME_COLUMN', code: 'BREAKING_ROLLING_DEPLOY_CONTRACT' }
            ]
          }
        },
        {
          description: 'Catches eager check constraint and non-null column without default',
          input: [[
            { op: 'ADD_COLUMN', nullable: false, hasConstantDefault: false },
            { op: 'ADD_CHECK_CONSTRAINT', notValid: false }
          ]],
          expected: {
            safe: false,
            violations: [
              { stepIndex: 0, op: 'ADD_COLUMN', code: 'NON_NULL_WITHOUT_DEFAULT' },
              { stepIndex: 1, op: 'ADD_CHECK_CONSTRAINT', code: 'BLOCKING_FULL_TABLE_VALIDATION' }
            ]
          }
        }
      ]
    },
    {
      id: 'storage-31',
      title: 'PgBouncer Transaction Pooling & Queue Backpressure',
      tier: 'Tier 4: ORM Engineering, Migrations & Schema Evolution',
      difficulty: 'Hard',
      xp: 175,
      conceptExplanation: `<h4>Why 1,000 Serverless Lambdas Crash PostgreSQL Without PgBouncer</h4>
<p>PostgreSQL spawns an OS process (~5–10MB RAM + shared snapshot contention) per client connection. Accepting 2,000 direct connections from Next.js serverless lambdas or Node workers destroys CPU via context switching.</p>
<p><strong>PgBouncer Transaction Mode Pooling</strong> multiplexes thousands of client requests onto a tight pool of e.g. 20 real Postgres backends—assigning a backend only for the duration of a single transaction, then reclaiming it immediately on <code>COMMIT</code>. However: (1) session-level features like <code>SET LOCAL</code> vs <code>SET</code> or prepared statements require special care, and (2) bounded wait queues must shed load (<code>POOL_TIMEOUT</code>) before memory/latency spirals out of control!</p>`,
      mendixRosetta: {
        title: 'Mendix Equivalent: ConnectionPoolingMaxActive & Wait Timeouts in Mendix Runtime',
        explanation: 'Mendix uses Apache Commons DBCP2 with ConnectionPoolingMaxActive (default ~50). When slow queries stall all 50 connections, waiting microflow threads pile up and crash the JVM unless bounded pool timeouts shed load fast.'
      },
      interviewQuestion: {
        targetFirms: 'Supabase, Neon, Vercel, Amazon RDS',
        question: 'Why do PostgreSQL `PREPARE` statements or session `SET search_path` break under PgBouncer Transaction Pooling, and how does PgBouncer 1.21+ / Prisma handle it?',
        whatInterviewerExpects: 'Transaction pooling reassigns clients to different physical Postgres backends between transactions, losing session-scoped prepared plans/variables unless protocol-level prepared statement tracking or `?pgbouncer=true` is enabled.',
        trapToAvoid: 'Saying PgBouncer transaction pooling works transparently with zero Postgres session caveats.',
        modelAnswer: '<p>In transaction mode, transaction #1 from Client A may hit Backend #4 while transaction #2 hits Backend #9. Session state (<code>SET</code>, temporary tables, <code>LISTEN/NOTIFY</code>, and older unnamed/named prepared statements) lives on Backend #4. Modern PgBouncer (1.21+) tracks named prepared statements across backends automatically, or clients pass <code>pgbouncer=true</code> / <code>prepare_threshold=0</code> and use <code>SET LOCAL</code> scoped to a single transaction.</p>'
      },
      beginnerGuide: `<h4>Why 2,000 Serverless Functions Will Crash PostgreSQL</h4>
<p>Unlike Redis or Node.js, PostgreSQL is <strong>process-per-connection</strong>: every active client connection spawns its own Linux OS backend process consuming ~5–10 MB of RAM and adding contention to PostgreSQL's internal snapshot array. If 2,000 Next.js lambdas or microservices open direct connections at once, your database runs out of RAM and spends 90% of CPU context-switching!</p>
<h4>How PgBouncer Transaction Pooling Fixes It</h4>
<ol>
  <li><strong>Multiplexing:</strong> PgBouncer sits in front of PostgreSQL, accepting 5,000 lightweight client connections and funneling them onto just 25–50 real PostgreSQL backend processes!</li>
  <li><strong>Transaction Mode:</strong> As soon as a client's <code>COMMIT</code> or <code>ROLLBACK</code> finishes, PgBouncer immediately detaches that PostgreSQL backend and hands it to the next waiting client—achieving 100x connection utilization!</li>
  <li><strong>Bounded Backpressure:</strong> If all 50 backends are busy AND the wait queue fills up past <code>pool_timeout</code>, PgBouncer rejects excess requests quickly (shedding load) instead of letting latency spiral to infinity!</li>
</ol>`,
      mendixComparison: {
        inMendix: "Mendix Runtime uses an internal Apache DBCP2 connection pool (<code>ConnectionPoolingMaxActive</code>, typically ~50 per runtime node). Scaling out to 30 stateless app instances without an external PgBouncer proxy risks 30 × 50 = 1,500 connections slamming PostgreSQL.",
        inFullStack: "In serverless Next.js / Prisma / Node clusters, route traffic through PgBouncer in <code>pool_mode = transaction</code> with bounded <code>pool_timeout</code>, and use <code>SET LOCAL</code> (never session <code>SET</code>) for transaction-scoped settings.",
        mentalBridge: "PgBouncer is like an airport taxi stand: 5,000 passengers (lambdas) share 40 continuously circulating taxis (Postgres backends)—each passenger only holds a taxi during one quick ride (transaction)."
      },
      realtimeExample: {
        title: "PgBouncer Transaction Pooling Config & Prisma Connection String",
        scenario: "<strong>NexusTrade</strong> scales to 400 concurrent serverless API workers while keeping PostgreSQL backend connections capped safely at 40.",
        code: `; pgbouncer.ini (Transaction-mode multiplexing)
[pgbouncer]
pool_mode = transaction
max_client_conn = 5000
default_pool_size = 40
reserve_pool_size = 10
query_wait_timeout = 5       ; Fail fast under overload instead of hanging forever!
max_prepared_statements = 200 ; Supported natively in PgBouncer 1.21+

# Application Prisma / Node DATABASE_URL:
# postgresql://app_user:secret@pgbouncer:6432/nexustrade?pgbouncer=true&connection_limit=5`,
        walkthrough: "Notice <code>connection_limit=5</code> per serverless worker plus <code>default_pool_size = 40</code> and <code>query_wait_timeout = 5</code> on PgBouncer. When a brief spike hits, requests wait cleanly up to 5 seconds instead of crashing Postgres with 2,000 forked processes."
      },
      interviewQuestions: [
        {
          targetFirms: "Supabase, Neon, Vercel, Amazon RDS",
          question: "Why do PostgreSQL `PREPARE` statements or session `SET search_path` break under PgBouncer Transaction Pooling, and how does PgBouncer 1.21+ / Prisma handle it?",
          whatInterviewerExpects: "Transaction pooling reassigns clients to different physical Postgres backends between transactions, losing session-scoped prepared plans/variables unless protocol-level prepared statement tracking or `?pgbouncer=true` is enabled.",
          trapToAvoid: "Saying PgBouncer transaction pooling works transparently with zero Postgres session caveats.",
          modelAnswer: "<p>In transaction mode, transaction #1 from Client A may hit Backend #4 while transaction #2 hits Backend #9. Session state (<code>SET</code>, temporary tables, <code>LISTEN/NOTIFY</code>, and older unnamed/named prepared statements) lives on Backend #4. Modern PgBouncer (1.21+) tracks named prepared statements across backends automatically, or clients pass <code>pgbouncer=true</code> / <code>prepare_threshold=0</code> and use <code>SET LOCAL</code> scoped to a single transaction.</p>"
        },
        {
          targetFirms: "Stripe, Uber, Datadog",
          question: "What is the ideal PostgreSQL <code>default_pool_size</code> formula for a 16-vCPU database server, and why does increasing <code>max_connections</code> from 50 to 500 often REDUCE throughput?",
          whatInterviewerExpects: "Rule of thumb from PostgreSQL/HikariCP: roughly <code>(2 * CPU_cores) + effective_spindle_count</code> (~30–60 active connections on 16 cores); oversubscribing connections degrades throughput via OS context-switching, CPU cache thrashing, and <code>ProcArray</code> LWLock contention.",
          trapToAvoid: "Recommending raising <code>max_connections = 2000</code> inside <code>postgresql.conf</code> directly.",
          modelAnswer: "<p>A 16-vCPU database can execute at most ~16–32 runnable threads simultaneously; raising active connections to 500 causes massive OS context-switching, CPU L1/L2 cache eviction, and internal PostgreSQL <code>ProcArrayLock</code> contention on every MVCC snapshot! Optimal pool size is typically ~<code>(2 * cores) + I/O concurrency</code> (around 35–60 active connections), with excess concurrency queued cleanly in PgBouncer.</p>"
        }
      ],
      problemStatement: `<p>Implement <code>simulateConnectionPool(poolSize, maxQueue, requests)</code> simulating discrete-time transaction pooling with bounded queue admission.</p>
<ul>
  <li><code>requests</code>: sorted by <code>arrivalMs</code> ascending, each <code>{ id: string, arrivalMs: number, durationMs: number }</code>.</li>
  <li>At each request's <code>arrivalMs</code>:
    <ol>
      <li>First free any active connections whose <code>freeAtMs &lt;= arrivalMs</code>, and immediately dispatch queued waiting jobs in FIFO order onto newly freed slots (for each queued job dispatched at time <code>t</code>, its completion is <code>t + job.durationMs</code> and wait time is <code>t - job.arrivalMs</code>). Remember to keep advancing/completing queued jobs whose completion is still <code>&lt;= arrivalMs</code>? Wait—simplify cleanly as discrete arrival-event scheduling: process completions up to <code>arrivalMs</code> in chronological order of <code>min(freeAtMs)</code> before handling the new arrival!</li>
      <li>At <code>arrivalMs</code>, if a connection slot is free (<code>active.length &lt; poolSize</code>), assign immediately (<code>waitMs = 0</code>, status <code>'EXECUTED'</code>).</li>
      <li>Else if <code>queue.length &lt; maxQueue</code>, enqueue (status computed when dispatched).</li>
      <li>Else reject immediately with <code>status: 'QUEUE_FULL'</code>!</li>
    </ol>
  </li>
  <li>After all arrivals, drain remaining completions in chronological order.</li>
</ul>
<p>Return <code>{ executedCount, rejectedCount, maxObservedQueue, results }</code> where <code>results</code> is sorted by input order and each item has <code>{ id, status: 'EXECUTED'|'QUEUE_FULL', startMs, finishMs }</code> (for <code>QUEUE_FULL</code>, <code>startMs: null, finishMs: null</code>).</p>`,
      functionName: 'simulateConnectionPool',
      starterCode: `/**
 * @param {number} poolSize
 * @param {number} maxQueue
 * @param {Array<{id: string, arrivalMs: number, durationMs: number}>} requests
 */
function simulateConnectionPool(poolSize, maxQueue, requests) {
  // Implement discrete-event PgBouncer transaction pool + bounded queue simulator
}`,
      referenceSolution: `function simulateConnectionPool(poolSize, maxQueue, requests) {
  const active = []; // { id, finishMs }
  const queue = [];
  const outcome = new Map();
  let maxObservedQueue = 0;

  function drainUntil(limitMs) {
    while (active.length > 0) {
      active.sort((a, b) => a.finishMs - b.finishMs);
      if (active[0].finishMs > limitMs) break;
      const done = active.shift();
      if (queue.length > 0) {
        const nextReq = queue.shift();
        const startMs = done.finishMs;
        const finishMs = startMs + nextReq.durationMs;
        active.push({ id: nextReq.id, finishMs });
        outcome.set(nextReq.id, { id: nextReq.id, status: 'EXECUTED', startMs, finishMs });
      }
    }
  }

  for (const req of requests) {
    drainUntil(req.arrivalMs);
    if (active.length < poolSize) {
      const finishMs = req.arrivalMs + req.durationMs;
      active.push({ id: req.id, finishMs });
      outcome.set(req.id, { id: req.id, status: 'EXECUTED', startMs: req.arrivalMs, finishMs });
    } else if (queue.length < maxQueue) {
      queue.push(req);
      if (queue.length > maxObservedQueue) maxObservedQueue = queue.length;
    } else {
      outcome.set(req.id, { id: req.id, status: 'QUEUE_FULL', startMs: null, finishMs: null });
    }
  }

  drainUntil(Infinity);

  const results = requests.map(r => outcome.get(r.id));
  const executedCount = results.filter(r => r.status === 'EXECUTED').length;
  const rejectedCount = results.length - executedCount;

  return { executedCount, rejectedCount, maxObservedQueue, results };
}`,
      hints: [
        'Write a <code>drainUntil(limitMs)</code> loop that pops the earliest finishing backend slot whenever <code>finishMs &lt;= limitMs</code> and immediately dispatches the head of <code>queue</code> at <code>startMs = done.finishMs</code>.',
        'Call <code>drainUntil(req.arrivalMs)</code> before admitting each request, and <code>drainUntil(Infinity)</code> after the loop ends.'
      ],
      tests: [
        {
          description: 'Queues excess request up to maxQueue and sheds load when queue saturates',
          input: [
            1,
            1,
            [
              { id: 'r1', arrivalMs: 0, durationMs: 100 },
              { id: 'r2', arrivalMs: 10, durationMs: 50 },
              { id: 'r3', arrivalMs: 20, durationMs: 50 },
              { id: 'r4', arrivalMs: 110, durationMs: 20 }
            ]
          ],
          expected: {
            executedCount: 3,
            rejectedCount: 1,
            maxObservedQueue: 1,
            results: [
              { id: 'r1', status: 'EXECUTED', startMs: 0, finishMs: 100 },
              { id: 'r2', status: 'EXECUTED', startMs: 100, finishMs: 150 },
              { id: 'r3', status: 'QUEUE_FULL', startMs: null, finishMs: null },
              { id: 'r4', status: 'EXECUTED', startMs: 150, finishMs: 170 }
            ]
          }
        },
        {
          description: 'Executes parallel arrivals concurrently up to poolSize with zero queueing',
          input: [
            2,
            2,
            [
              { id: 'a', arrivalMs: 0, durationMs: 30 },
              { id: 'b', arrivalMs: 5, durationMs: 30 }
            ]
          ],
          expected: {
            executedCount: 2,
            rejectedCount: 0,
            maxObservedQueue: 0,
            results: [
              { id: 'a', status: 'EXECUTED', startMs: 0, finishMs: 30 },
              { id: 'b', status: 'EXECUTED', startMs: 5, finishMs: 35 }
            ]
          }
        },
        {
          description: 'Handles zero queue capacity (immediate load shedding)',
          input: [
            1,
            0,
            [
              { id: 'a', arrivalMs: 0, durationMs: 50 },
              { id: 'b', arrivalMs: 10, durationMs: 10 }
            ]
          ],
          expected: {
            executedCount: 1,
            rejectedCount: 1,
            maxObservedQueue: 0,
            results: [
              { id: 'a', status: 'EXECUTED', startMs: 0, finishMs: 50 },
              { id: 'b', status: 'QUEUE_FULL', startMs: null, finishMs: null }
            ]
          }
        }
      ]
    },
    {
      id: 'storage-32',
      title: 'Soft Delete (`deleted_at`) & Partial Unique Index Enforcement',
      tier: 'Tier 4: ORM Engineering, Migrations & Schema Evolution',
      difficulty: 'Intermediate',
      xp: 150,
      conceptExplanation: `<h4>Why Soft Deletes Break Standard <code>UNIQUE</code> Constraints</h4>
<p>Suppose a <code>users</code> table has <code>UNIQUE(email)</code> and uses Soft Deletes (<code>deleted_at TIMESTAMPTZ NULL</code>). If Varun deletes his account (<code>deleted_at = '2026-10-01'</code>) and re-registers a month later with the same email, a naive <code>UNIQUE(email)</code> rejects his registration! Conversely, adding <code>UNIQUE(email, deleted_at)</code> fails too because in SQL <code>NULL != NULL</code>—allowing infinite duplicate active users with <code>deleted_at IS NULL</code>!</p>
<p><strong>PostgreSQL Partial Unique Index Solution:</strong></p>
<pre><code>CREATE UNIQUE INDEX uniq_active_user_email
ON users (email)
WHERE deleted_at IS NULL;</code></pre>
<p>This allows unlimited archived soft-deleted rows while mathematically guaranteeing at most one active row per email!</p>`,
      mendixRosetta: {
        title: 'Mendix Equivalent: IsActive Soft-Delete Uniqueness Caveat',
        explanation: 'Mendix Validation Rules checking duplicate Email only look at active objects in microflows unless enforced by a PostgreSQL partial unique index WHERE deleted_at IS NULL—without which concurrent signups create duplicate active accounts.'
      },
      interviewQuestion: {
        targetFirms: 'GitHub, Atlassian, Linear, Swiggy',
        question: 'Why does `UNIQUE(email, deleted_at)` fail to prevent duplicate active users in PostgreSQL, and what is the idiomatic PostgreSQL fix?',
        whatInterviewerExpects: 'SQL NULL distinctness (`NULL != NULL` in standard unique indexes prior to PG15 `NULLS NOT DISTINCT`), vs using a Partial Unique Index `CREATE UNIQUE INDEX ... ON users(email) WHERE deleted_at IS NULL`.',
        trapToAvoid: 'Assuming `UNIQUE(email, deleted_at)` treats `(a@b.com, NULL)` and `(a@b.com, NULL)` as colliding.',
        modelAnswer: '<p>In SQL, two NULLs are not equal, so a composite unique constraint on <code>(email, deleted_at)</code> permits multiple active rows with the same email and <code>deleted_at IS NULL</code>! The idiomatic fix is a <strong>Partial Unique Index</strong>: <code>CREATE UNIQUE INDEX idx_active_email ON users(email) WHERE deleted_at IS NULL</code>, which indexes and enforces uniqueness solely across live non-deleted records (while Postgres 15+ also offers <code>NULLS NOT DISTINCT</code> if you want at most one NULL).</p>'
      },
      beginnerGuide: `<h4>Why "Soft Deletes" Quietly Break Unique Constraints</h4>
<p>Compliance rules forbid hard-deleting user or trade records, so teams add a <code>deleted_at TIMESTAMPTZ NULL</code> column ("Soft Delete"). Then a bug hits immediately:</p>
<p>Varun deletes his account (<code>deleted_at = '2026-11-01'</code>), then tries to sign up again with <code>varun@nexus.io</code>. What happens?</p>
<ul>
  <li><strong>Naive <code>UNIQUE(email)</code>:</strong> Rejects Varun's new signup because his soft-deleted old row still occupies the email!</li>
  <li><strong>Naive <code>UNIQUE(email, deleted_at)</code>:</strong> Fails in the opposite direction! In SQL, <code>NULL != NULL</code>—so two active rows with <code>('varun@nexus.io', NULL)</code> are treated as <em>distinct</em>, letting attackers register 10 duplicate active accounts!</li>
</ul>
<h4>The PostgreSQL Partial Unique Index Fix</h4>
<p>Use a <strong>Partial Unique Index</strong> with a <code>WHERE</code> clause: <code>CREATE UNIQUE INDEX uniq_active_email ON users (email) WHERE deleted_at IS NULL</code>. PostgreSQL indexes <em>only</em> active rows—allowing unlimited historical soft-deleted records while strictly enforcing 1 active account per email!</p>`,
      mendixComparison: {
        inMendix: "Mendix Domain Model uniqueness Validation Rules only check active rows if you guard them in a Before-Commit Microflow—which still suffers race conditions under two concurrent signups! Adding a PostgreSQL Partial Unique Index <code>WHERE deleted_at IS NULL</code> makes active uniqueness race-proof.",
        inFullStack: "In PostgreSQL (and raw SQL migrations alongside Prisma), enforce soft-delete uniqueness using <code>CREATE UNIQUE INDEX ... ON users (email) WHERE deleted_at IS NULL</code> (or PostgreSQL 15+ <code>NULLS NOT DISTINCT</code> when you want at most one NULL).",
        mentalBridge: "A Partial Unique Index tells PostgreSQL: \"Enforce uniqueness ONLY on the live active slice of the table, and ignore archived soft-deleted rows.\""
      },
      realtimeExample: {
        title: "Race-Proof Active Account Uniqueness With Soft Deletes in PostgreSQL",
        scenario: "<strong>NexusTrade</strong> retains closed institutional accounts for 7-year audit compliance while permitting re-onboarding of the same email address later.",
        code: `CREATE TABLE users (
  id UUID PRIMARY KEY,
  email TEXT NOT NULL,
  deleted_at TIMESTAMPTZ NULL
);

-- Enforces uniqueness strictly across active (non-deleted) rows!
CREATE UNIQUE INDEX uniq_users_active_email
  ON users (lower(email))
  WHERE deleted_at IS NULL;

-- Works cleanly:
-- Row 1: ('varun@nexus.io', '2026-10-01') -> archived, ignored by index
-- Row 2: ('varun@nexus.io', NULL)         -> active, allowed!
-- Row 3: ('varun@nexus.io', NULL)         -> REJECTED with 23505 unique_violation!`,
        walkthrough: "Combining <code>lower(email)</code> with <code>WHERE deleted_at IS NULL</code> enforces case-insensitive uniqueness on live accounts, keeps the index tiny, and allows unlimited soft-deleted audit rows."
      },
      interviewQuestions: [
        {
          targetFirms: "GitHub, Atlassian, Linear, Swiggy",
          question: "Why does `UNIQUE(email, deleted_at)` fail to prevent duplicate active users in PostgreSQL, and what is the idiomatic PostgreSQL fix?",
          whatInterviewerExpects: "SQL NULL distinctness (`NULL != NULL` in standard unique indexes prior to PG15 `NULLS NOT DISTINCT`), vs using a Partial Unique Index `CREATE UNIQUE INDEX ... ON users(email) WHERE deleted_at IS NULL`.",
          trapToAvoid: "Assuming `UNIQUE(email, deleted_at)` treats `(a@b.com, NULL)` and `(a@b.com, NULL)` as colliding.",
          modelAnswer: "<p>In SQL, two NULLs are not equal, so a composite unique constraint on <code>(email, deleted_at)</code> permits multiple active rows with the same email and <code>deleted_at IS NULL</code>! The idiomatic fix is a <strong>Partial Unique Index</strong>: <code>CREATE UNIQUE INDEX idx_active_email ON users(email) WHERE deleted_at IS NULL</code>, which indexes and enforces uniqueness solely across live non-deleted records (while Postgres 15+ also offers <code>NULLS NOT DISTINCT</code> if you want at most one NULL).</p>"
        },
        {
          targetFirms: "Stripe, Shopify, Supabase",
          question: "What are the hidden downsides of adding <code>deleted_at</code> soft-deletes to EVERY table in a large PostgreSQL database?",
          whatInterviewerExpects: "Every single query and foreign-key join must remember <code>WHERE deleted_at IS NULL</code>; <code>ON DELETE CASCADE</code> never fires automatically; table sizes grow with dead logical rows unless archived/partitioned; unique constraints need partial indexes.",
          trapToAvoid: "Treating <code>deleted_at</code> as free with zero architectural tax.",
          modelAnswer: "<p>Soft deletes pollute every query, view, and ORM relation with mandatory <code>WHERE deleted_at IS NULL</code> filters—forgetting one leaks deleted records! They also break automatic SQL <code>ON DELETE CASCADE</code> cleanup and accumulate cold deleted rows inside hot OLTP tables. Often a cleaner alternative is moving deleted records into an append-only <code>deleted_archive</code> table (or partition) inside the same delete transaction.</p>"
        }
      ],
      problemStatement: `<p>Implement <code>insertWithPartialUnique(existingRows, newRow, uniqueKey)</code> simulating a PostgreSQL partial unique index <code>ON table (uniqueKey) WHERE deletedAt === null</code>.</p>
<ul>
  <li><code>existingRows</code>: array of objects each having <code>{ id: string, deletedAt: number | null, ... }</code></li>
  <li><code>newRow</code>: new row object with <code>deletedAt: number | null</code></li>
  <li>If <code>newRow.deletedAt === null</code> and any row in <code>existingRows</code> has <code>row.deletedAt === null &amp;&amp; row[uniqueKey] === newRow[uniqueKey]</code>, reject with <code>{ inserted: false, error: 'UNIQUE_ACTIVE_VIOLATION', rows: existingRows }</code>.</li>
  <li>Otherwise append <code>newRow</code> and return <code>{ inserted: true, error: null, rows: updatedRows }</code>.</li>
</ul>`,
      functionName: 'insertWithPartialUnique',
      starterCode: `/**
 * @param {Array<Object>} existingRows
 * @param {Object} newRow
 * @param {string} uniqueKey
 */
function insertWithPartialUnique(existingRows, newRow, uniqueKey) {
  // Implement partial unique index WHERE deletedAt IS NULL enforcement
}`,
      referenceSolution: `function insertWithPartialUnique(existingRows, newRow, uniqueKey) {
  const cloned = existingRows.map(r => ({ ...r }));

  if (newRow.deletedAt === null) {
    const conflict = cloned.some(
      r => r.deletedAt === null && r[uniqueKey] === newRow[uniqueKey]
    );
    if (conflict) {
      return { inserted: false, error: 'UNIQUE_ACTIVE_VIOLATION', rows: cloned };
    }
  }

  cloned.push({ ...newRow });
  return { inserted: true, error: null, rows: cloned };
}`,
      hints: [
        'Only check collisions among existing rows where <code>r.deletedAt === null</code> when <code>newRow.deletedAt === null</code>.',
        'Allow re-registration of an email if all previous records with that email have non-null <code>deletedAt</code> timestamps.'
      ],
      tests: [
        {
          description: 'Allows re-registering email previously soft-deleted with non-null deletedAt',
          input: [
            [{ id: 'u1', email: 'varun@nexustrade.io', deletedAt: 1700000 }],
            { id: 'u2', email: 'varun@nexustrade.io', deletedAt: null },
            'email'
          ],
          expected: {
            inserted: true,
            error: null,
            rows: [
              { id: 'u1', email: 'varun@nexustrade.io', deletedAt: 1700000 },
              { id: 'u2', email: 'varun@nexustrade.io', deletedAt: null }
            ]
          }
        },
        {
          description: 'Rejects second active account sharing the same email',
          input: [
            [{ id: 'u1', email: 'varun@nexustrade.io', deletedAt: null }],
            { id: 'u2', email: 'varun@nexustrade.io', deletedAt: null },
            'email'
          ],
          expected: {
            inserted: false,
            error: 'UNIQUE_ACTIVE_VIOLATION',
            rows: [{ id: 'u1', email: 'varun@nexustrade.io', deletedAt: null }]
          }
        },
        {
          description: 'Allows inserting multiple archived historical records directly',
          input: [
            [{ id: 'u1', email: 'a@b.com', deletedAt: 100 }],
            { id: 'u2', email: 'a@b.com', deletedAt: 200 },
            'email'
          ],
          expected: {
            inserted: true,
            error: null,
            rows: [
              { id: 'u1', email: 'a@b.com', deletedAt: 100 },
              { id: 'u2', email: 'a@b.com', deletedAt: 200 }
            ]
          }
        }
      ]
    },
    {
      id: 'storage-33',
      title: 'PostgreSQL Row-Level Security (RLS) Multi-Tenant Policy Engine',
      tier: 'Tier 4: ORM Engineering, Migrations & Schema Evolution',
      difficulty: 'Hard',
      xp: 175,
      conceptExplanation: `<h4>Database-Enforced Multi-Tenant Isolation Beyond Application ` + '`' + `WHERE` + '`' + ` Clauses</h4>
<p>In B2B SaaS (like NexusTrade Enterprise or Supabase), relying on every developer to remember <code>WHERE tenant_id = $tenantId</code> on 200 SQL queries guarantees an eventual cross-tenant data leak. PostgreSQL <strong>Row-Level Security (RLS)</strong> attaches mandatory filter predicates directly inside the database engine:</p>
<pre><code>ALTER TABLE ledger_entries ENABLE ROW LEVEL SECURITY;
CREATE POLICY tenant_isolation ON ledger_entries
  USING (tenant_id = current_setting('app.current_tenant_id', true));</code></pre>
<p>When the connection sets <code>SET LOCAL app.current_tenant_id = 'acme'</code> inside a transaction (crucial under PgBouncer!), PostgreSQL injects the RLS predicate into every query plan automatically—and ignores table owners only if <code>FORCE ROW LEVEL SECURITY</code> is enabled (and connection is NOT a superuser / <code>BYPASSRLS</code> role).</p>`,
      mendixRosetta: {
        title: 'Mendix Equivalent: Entity Access XPath Constraints `[Tenant = $currentUser/Tenant]`',
        explanation: 'Mendix enforces multi-tenancy natively via Entity Access XPath rules compiled into every Retrieve. In decoupled Node/Prisma + PostgreSQL architectures, PostgreSQL Row-Level Security (RLS) provides that exact database-layer safety net.'
      },
      interviewQuestion: {
        targetFirms: 'Supabase, Vercel, Salesforce, ServiceNow',
        question: 'What are the two most common production bugs when deploying PostgreSQL RLS with PgBouncer and Prisma?',
        whatInterviewerExpects: '(1) Using `SET` instead of `SET LOCAL` leaks tenant context onto pooled PgBouncer connections across requests; (2) connecting as the table owner/superuser silently bypasses RLS unless `FORCE ROW LEVEL SECURITY` and a non-privileged app role are used.',
        trapToAvoid: 'Thinking `ENABLE ROW LEVEL SECURITY` applies to the Postgres superuser or table owner by default.',
        modelAnswer: '<p>First, with connection pooling (PgBouncer transaction mode), setting session GUC variables via <code>SET app.tenant_id</code> persists after the request finishes and leaks to the next tenant—you must wrap queries in a transaction with <code>SET LOCAL app.tenant_id = ...</code>. Second, PostgreSQL table owners bypass RLS by default unless you run <code>ALTER TABLE ... FORCE ROW LEVEL SECURITY</code> and connect via a dedicated non-superuser role without <code>BYPASSRLS</code>.</p>'
      },
      beginnerGuide: `<h4>Database-Enforced Multi-Tenant Isolation (Beyond App <code>WHERE</code> Clauses)</h4>
<p>In a multi-tenant SaaS app like NexusTrade Enterprise, Tenant A's trades and Tenant B's trades share the same PostgreSQL tables. If one junior developer forgets <code>WHERE tenant_id = $1</code> on a single reporting endpoint, Tenant A suddenly sees Tenant B's confidential financial positions!</p>
<h4>How PostgreSQL Row-Level Security (RLS) Works</h4>
<ol>
  <li><strong>Enable &amp; Force RLS:</strong> Turn on RLS on the table—and run <code>FORCE ROW LEVEL SECURITY</code> so even the table owner role cannot bypass it!</li>
  <li><strong>Define Policy:</strong> Attach a rule right on the table: <code>USING (tenant_id = current_setting('app.current_tenant_id', true))</code>.</li>
  <li><strong>Scope Per Transaction (<code>SET LOCAL</code>):</strong> At the start of every request's transaction, execute <code>SET LOCAL app.current_tenant_id = 'acme'</code>. Now even a buggy query without a <code>WHERE</code> clause can <strong>physically never see or edit</strong> another tenant's rows!</li>
</ol>`,
      mendixComparison: {
        inMendix: "Mendix automatically compiles <strong>Entity Access XPath constraints</strong> like <code>[MyModule.Order_Tenant = $currentUser/User_Tenant]</code> into every SQL Retrieve, protecting tenants centrally in the Domain Model. In decoupled Node/Prisma + PostgreSQL apps, PostgreSQL Row-Level Security (RLS) provides that exact database-enforced tenant firewall.",
        inFullStack: "In PostgreSQL (and Supabase/Prisma Client Extensions), combine a non-superuser app role + <code>FORCE ROW LEVEL SECURITY</code> + transaction-scoped <code>SET LOCAL app.current_tenant_id</code> so PgBouncer never leaks tenant context across requests.",
        mentalBridge: "PostgreSQL RLS is the database-native equivalent of Mendix Entity Access XPath rules—impossible for an application SQL bug to bypass."
      },
      realtimeExample: {
        title: "PgBouncer-Safe Multi-Tenant Row-Level Security (RLS) in PostgreSQL",
        scenario: "<strong>NexusTrade</strong> enforces strict tenant isolation at the PostgreSQL engine layer so even ad-hoc BI or ORM queries cannot cross tenant boundaries.",
        code: `ALTER TABLE ledger_postings ENABLE ROW LEVEL SECURITY;
ALTER TABLE ledger_postings FORCE ROW LEVEL SECURITY; -- Crucial: applies to owner too!

CREATE POLICY tenant_isolation ON ledger_postings
  USING (tenant_id = current_setting('app.current_tenant_id', true))
  WITH CHECK (tenant_id = current_setting('app.current_tenant_id', true));

-- Inside every request transaction (PgBouncer safe via SET LOCAL!):
BEGIN;
SELECT set_config('app.current_tenant_id', $1, true); -- true => is_local (resets on COMMIT!)
SELECT id, amount_cents FROM ledger_postings;        -- Auto-filtered by Postgres!
COMMIT;`,
        walkthrough: "Using <code>set_config('app.current_tenant_id', $1, true)</code> (equivalent to <code>SET LOCAL</code>) scopes the tenant ID strictly to the current transaction, preventing cross-request leakage when PgBouncer recycles the backend connection. Adding <code>WITH CHECK</code> also blocks inserting rows under another tenant's ID."
      },
      interviewQuestions: [
        {
          targetFirms: "Supabase, Vercel, Salesforce, ServiceNow",
          question: "What are the two most common production bugs when deploying PostgreSQL RLS with PgBouncer and Prisma?",
          whatInterviewerExpects: "(1) Using `SET` instead of `SET LOCAL` leaks tenant context onto pooled PgBouncer connections across requests; (2) connecting as the table owner/superuser silently bypasses RLS unless `FORCE ROW LEVEL SECURITY` and a non-privileged app role are used.",
          trapToAvoid: "Thinking `ENABLE ROW LEVEL SECURITY` applies to the Postgres superuser or table owner by default.",
          modelAnswer: "<p>First, with connection pooling (PgBouncer transaction mode), setting session GUC variables via <code>SET app.tenant_id</code> persists after the request finishes and leaks to the next tenant—you must wrap queries in a transaction with <code>SET LOCAL app.tenant_id = ...</code>. Second, PostgreSQL table owners bypass RLS by default unless you run <code>ALTER TABLE ... FORCE ROW LEVEL SECURITY</code> and connect via a dedicated non-superuser role without <code>BYPASSRLS</code>.</p>"
        },
        {
          targetFirms: "Amazon, Snowflake, Datadog",
          question: "How can a poorly written PostgreSQL RLS policy degrade query performance on a 100M-row table, and how do you optimize it?",
          whatInterviewerExpects: "Calling volatile functions or un-cached subqueries per row inside <code>USING (...)</code> prevents index usage or evaluates <code>current_setting()</code> repeatedly; wrapping scalar lookups in <code>(SELECT current_setting(...))</code> (InitPlan) and indexing <code>(tenant_id, ...)</code> fixes it.",
          trapToAvoid: "Assuming RLS predicates automatically compile identically to static indexed constants without checking <code>EXPLAIN ANALYZE</code>.",
          modelAnswer: "<p>If an RLS policy runs a correlated subquery or volatile function per row, PostgreSQL may evaluate it millions of times or miss composite index seeks. Best practices: (1) always make <code>tenant_id</code> the leading column of composite indexes, and (2) wrap session lookup calls in a scalar subquery <code>(SELECT current_setting('app.current_tenant_id', true))</code> so the planner evaluates it once per statement as an <code>InitPlan</code> rather than once per row.</p>"
        }
      ],
      problemStatement: `<p>Implement <code>applyTenantRlsFilter(rows, sessionContext)</code> simulating PostgreSQL RLS enforcement.</p>
<ul>
  <li><code>rows</code>: array of <code>{ id: string, tenantId: string, classification: 'PUBLIC'|'CONFIDENTIAL', ... }</code></li>
  <li><code>sessionContext</code>: <code>{ dbRole: 'app_user'|'superuser', rlsForced: boolean, isTableOwner: boolean, currentTenantId: string|null, roleTier: 'ANALYST'|'ADMIN' }</code></li>
</ul>
<p>Rules:</p>
<ol>
  <li><code>superuser</code> ALWAYS bypasses RLS (returns all rows, <code>rlsBypassed: true</code>).</li>
  <li>If <code>isTableOwner &amp;&amp; !rlsForced</code>, table owner ALSO bypasses RLS (<code>rlsBypassed: true</code>).</li>
  <li>Otherwise RLS applies (<code>rlsBypassed: false</code>): if <code>currentTenantId</code> is null/missing, fail closed returning <code>[]</code>! Else keep rows where <code>row.tenantId === sessionContext.currentTenantId</code> AND (<code>sessionContext.roleTier === 'ADMIN'</code> OR <code>row.classification !== 'CONFIDENTIAL'</code>).</li>
</ol>
<p>Return <code>{ rlsBypassed, visibleIds: visibleRows.map(r => r.id) }</code>.</p>`,
      functionName: 'applyTenantRlsFilter',
      starterCode: `/**
 * @param {Array<Object>} rows
 * @param {Object} sessionContext
 */
function applyTenantRlsFilter(rows, sessionContext) {
  // Implement PostgreSQL RLS bypass and fail-closed tenant policy filter
}`,
      referenceSolution: `function applyTenantRlsFilter(rows, sessionContext) {
  if (
    sessionContext.dbRole === 'superuser' ||
    (sessionContext.isTableOwner && !sessionContext.rlsForced)
  ) {
    return { rlsBypassed: true, visibleIds: rows.map(r => r.id) };
  }

  if (!sessionContext.currentTenantId) {
    return { rlsBypassed: false, visibleIds: [] };
  }

  const visibleIds = rows
    .filter(r => {
      if (r.tenantId !== sessionContext.currentTenantId) return false;
      if (sessionContext.roleTier !== 'ADMIN' && r.classification === 'CONFIDENTIAL') return false;
      return true;
    })
    .map(r => r.id);

  return { rlsBypassed: false, visibleIds };
}`,
      hints: [
        'Handle the PostgreSQL table-owner bypass trap explicitly: <code>isTableOwner && !rlsForced</code> bypasses RLS.',
        'Fail closed whenever <code>currentTenantId</code> is null/empty under active RLS.'
      ],
      tests: [
        {
          description: 'Isolates tenant rows and enforces ADMIN vs ANALYST classification policy under RLS',
          input: [
            [
              { id: 'r1', tenantId: 'T-ACME', classification: 'PUBLIC' },
              { id: 'r2', tenantId: 'T-ACME', classification: 'CONFIDENTIAL' },
              { id: 'r3', tenantId: 'T-BETA', classification: 'PUBLIC' }
            ],
            { dbRole: 'app_user', rlsForced: true, isTableOwner: false, currentTenantId: 'T-ACME', roleTier: 'ANALYST' }
          ],
          expected: { rlsBypassed: false, visibleIds: ['r1'] }
        },
        {
          description: 'Fails closed returning zero rows when currentTenantId is unset',
          input: [
            [{ id: 'r1', tenantId: 'T-ACME', classification: 'PUBLIC' }],
            { dbRole: 'app_user', rlsForced: true, isTableOwner: false, currentTenantId: null, roleTier: 'ADMIN' }
          ],
          expected: { rlsBypassed: false, visibleIds: [] }
        },
        {
          description: 'Demonstrates table-owner RLS bypass pitfall when FORCE ROW LEVEL SECURITY is omitted',
          input: [
            [
              { id: 'r1', tenantId: 'T-ACME', classification: 'CONFIDENTIAL' },
              { id: 'r2', tenantId: 'T-BETA', classification: 'PUBLIC' }
            ],
            { dbRole: 'app_user', rlsForced: false, isTableOwner: true, currentTenantId: 'T-ACME', roleTier: 'ANALYST' }
          ],
          expected: { rlsBypassed: true, visibleIds: ['r1', 'r2'] }
        }
      ]
    },
    {
      id: 'storage-34',
      title: 'Event Sourcing Fold & Point-in-Time Snapshot Rebuilder',
      tier: 'Tier 4: ORM Engineering, Migrations & Schema Evolution',
      difficulty: 'Intermediate',
      xp: 150,
      conceptExplanation: `<h4>Immutable Event Logs + Snapshots for Temporal Queries</h4>
<p>Instead of mutating a single current-state row in place, <strong>Event Sourcing</strong> persists every domain transition as an immutable append-only stream (<code>AccountOpened</code>, <code>FundsDeposited</code>, <code>FundsWithdrawn</code>, <code>AccountFrozen</code>).</p>
<ul>
  <li><strong>Time Travel Auditing:</strong> Replaying events up to <code>timestamp &lt;= T</code> reconstructs the exact regulatory state at any historical moment!</li>
  <li><strong>Snapshotting:</strong> To avoid replaying 100,000 events on every load, periodically save a <code>Snapshot(version, state)</code> and only fold delta events where <code>event.version &gt; snapshot.version</code>.</li>
</ul>`,
      mendixRosetta: {
        title: 'Mendix Equivalent: AuditTrail Module vs Pure Event-Sourced Aggregates',
        explanation: 'Mendix AuditTrail logs attribute diffs lazily on commit. Event Sourcing elevates events into the primary source of truth so you can deterministically replay state at any historical point-in-time or materialize brand-new read projections.'
      },
      interviewQuestion: {
        targetFirms: 'Stripe, Coinbase, Capital One, Zerodha',
        question: 'When an Event-Sourced aggregate accumulates 500,000 events, how do you prevent O(N) read latency without sacrificing immutability?',
        whatInterviewerExpects: 'Periodic Aggregate Snapshots (e.g., every 1,000 events) + CQRS Materialized Read Models updated asynchronously via event projections.',
        trapToAvoid: 'Replaying all historical events from version 0 on every API GET request.',
        modelAnswer: '<p>Two mechanisms: (1) for writes/commands, persist a serialized <strong>Snapshot</strong> every K events (e.g., every 500 versions) and replay only events with <code>version &gt; snapshot.version</code>; (2) for reads/queries, project events asynchronously via CQRS into an indexed PostgreSQL read table or Redis view.</p>'
      },
      beginnerGuide: `<h4>Storing History as Facts Instead of Overwriting State</h4>
<p>In a normal CRUD database, when a user deposits $500, withdraws $200, and freezes their account, the database simply overwrites one row—erasing <em>how</em> and <em>when</em> those changes happened. What if regulators ask: "What was this account's exact state at 14:32:10 UTC last Tuesday?"</p>
<h4>Event Sourcing + Snapshots Mental Model</h4>
<ol>
  <li><strong>Immutable Event Stream:</strong> Never overwrite state! Append every domain fact in order: <code>v1: AccountOpened</code> → <code>v2: Deposited(500)</code> → <code>v3: Withdrawn(200)</code>.</li>
  <li><strong>Time-Travel Fold:</strong> To reconstruct state at any timestamp <code>T</code>, simply fold (reduce) all events with <code>timestamp &lt;= T</code> from start to finish!</li>
  <li><strong>Snapshots (Preventing Slow Replay):</strong> If an account has 200,000 events, replaying from event #1 on every request would be slow. Instead, save a <strong>Snapshot</strong> every e.g. 500 versions (<code>version: 199500, state: {...}</code>). On load, start from the latest snapshot at or before <code>T</code> and replay only the tiny tail of newer events!</li>
</ol>`,
      mendixComparison: {
        inMendix: "Mendix's <code>AuditTrail</code> module records passive attribute diffs after commits, whereas pure Event Sourcing makes the immutable event log (<code>AccountEvent</code>) the primary source of truth—enabling deterministic point-in-time reconstruction and brand-new CQRS read views.",
        inFullStack: "In PostgreSQL, store an append-only <code>domain_events</code> table with unique <code>(aggregate_id, version)</code> (for optimistic concurrency!), paired with a <code>snapshots</code> table to bound replay cost to <code>O(delta)</code>.",
        mentalBridge: "CRUD stores only the final bank balance on the receipt; Event Sourcing stores the entire checkbook register plus periodic page subtotals (snapshots)."
      },
      realtimeExample: {
        title: "PostgreSQL Event Store With Optimistic Version Lock & Snapshots",
        scenario: "<strong>NexusTrade</strong> persists immutable account lifecycle events so compliance teams can replay exact account states at any historical market close.",
        code: `CREATE TABLE account_events (
  aggregate_id UUID NOT NULL,
  version INT NOT NULL,
  event_type TEXT NOT NULL,
  payload JSONB NOT NULL,
  occurred_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY (aggregate_id, version) -- Prevents concurrent split-brain writes!
);

CREATE TABLE account_snapshots (
  aggregate_id UUID NOT NULL,
  version INT NOT NULL,
  state JSONB NOT NULL,
  snapshot_at TIMESTAMPTZ NOT NULL,
  PRIMARY KEY (aggregate_id, version)
);

-- Load state at target timestamp T: grab latest snapshot <= T, then fold events > snapshot.version`,
        walkthrough: "Notice <code>PRIMARY KEY (aggregate_id, version)</code>: if two threads concurrently try to append version 42, PostgreSQL rejects the loser with a unique violation—giving free Optimistic Concurrency Control!"
      },
      interviewQuestions: [
        {
          targetFirms: "Stripe, Coinbase, Capital One, Zerodha",
          question: "When an Event-Sourced aggregate accumulates 500,000 events, how do you prevent O(N) read latency without sacrificing immutability?",
          whatInterviewerExpects: "Periodic Aggregate Snapshots (e.g., every 1,000 events) + CQRS Materialized Read Models updated asynchronously via event projections.",
          trapToAvoid: "Replaying all historical events from version 0 on every API GET request.",
          modelAnswer: "<p>Two mechanisms: (1) for writes/commands, persist a serialized <strong>Snapshot</strong> every K events (e.g., every 500 versions) and replay only events with <code>version &gt; snapshot.version</code>; (2) for reads/queries, project events asynchronously via CQRS into an indexed PostgreSQL read table or Redis view.</p>"
        },
        {
          targetFirms: "Uber, Netflix, ThoughtWorks",
          question: "How do you handle Event Schema Evolution (e.g., renaming or splitting a field in <code>OrderPlaced</code> v1 vs v2) when older events in the log are immutable?",
          whatInterviewerExpects: "Upcasting (versioned event deserializers that transform v1 payloads into v2 in memory on read), additive backwards-compatible JSON fields, and never mutating historical event rows in-place.",
          trapToAvoid: "Running <code>UPDATE domain_events</code> across millions of immutable historical rows on every code deploy.",
          modelAnswer: "<p>Historical events must stay immutable. We handle schema evolution via <strong>Event Upcasters</strong>: version every event (e.g., <code>schemaVersion: 1</code>) and register lightweight pure transformation functions in the reader/fold pipeline that upgrade v1 → v2 in memory during replay, while keeping new writes additive wherever possible.</p>"
        }
      ],
      problemStatement: `<p>Implement <code>rebuildEntityAtTimestamp(snapshot, events, targetTimestamp)</code>.</p>
<ul>
  <li><code>snapshot</code> (optional <code>null</code>): <code>{ version: number, timestamp: number, state: { balance: number, status: string } }</code></li>
  <li><code>events</code>: array of <code>{ version: number, timestamp: number, type: 'OPENED'|'DEPOSITED'|'WITHDRAWN'|'FROZEN', amount?: number }</code> (not guaranteed sorted).</li>
</ul>
<p>Sort events ascending by <code>version</code>. If a non-null <code>snapshot</code> exists AND <code>snapshot.timestamp &lt;= targetTimestamp</code>, start from a clone of <code>snapshot.state</code> and replay only events with <code>event.version &gt; snapshot.version &amp;&amp; event.timestamp &lt;= targetTimestamp</code>. Otherwise start from <code>{ balance: 0, status: 'UNOPENED' }</code> and replay all events with <code>event.timestamp &lt;= targetTimestamp</code>.</p>
<p>Event effects: <code>OPENED</code> → <code>status = 'ACTIVE'</code>; <code>DEPOSITED</code> → <code>balance += amount</code>; <code>WITHDRAWN</code> → <code>balance -= amount</code>; <code>FROZEN</code> → <code>status = 'FROZEN'</code>. Return <code>{ appliedVersions: number[], usedSnapshot: boolean, state }</code>.</p>`,
      functionName: 'rebuildEntityAtTimestamp',
      starterCode: `/**
 * @param {{ version: number, timestamp: number, state: { balance: number, status: string } }|null} snapshot
 * @param {Array<Object>} events
 * @param {number} targetTimestamp
 */
function rebuildEntityAtTimestamp(snapshot, events, targetTimestamp) {
  // Implement snapshot-accelerated temporal event fold
}`,
      referenceSolution: `function rebuildEntityAtTimestamp(snapshot, events, targetTimestamp) {
  const sorted = events.slice().sort((a, b) => a.version - b.version);
  const usedSnapshot = Boolean(snapshot && snapshot.timestamp <= targetTimestamp);
  const state = usedSnapshot
    ? { ...snapshot.state }
    : { balance: 0, status: 'UNOPENED' };

  const minVersion = usedSnapshot ? snapshot.version : -Infinity;
  const appliedVersions = [];

  for (const evt of sorted) {
    if (evt.version <= minVersion) continue;
    if (evt.timestamp > targetTimestamp) continue;

    if (evt.type === 'OPENED') state.status = 'ACTIVE';
    else if (evt.type === 'DEPOSITED') state.balance += evt.amount || 0;
    else if (evt.type === 'WITHDRAWN') state.balance -= evt.amount || 0;
    else if (evt.type === 'FROZEN') state.status = 'FROZEN';

    appliedVersions.push(evt.version);
  }

  return { appliedVersions, usedSnapshot, state };
}`,
      hints: [
        'Only use <code>snapshot</code> if <code>snapshot.timestamp &lt;= targetTimestamp</code>; if querying a time BEFORE the snapshot was taken, fall back to replaying from event version 1!',
        'Sort events by <code>version</code> ascending before applying state transitions.'
      ],
      tests: [
        {
          description: 'Accelerates fold using snapshot and applies delta events up to targetTimestamp',
          input: [
            { version: 2, timestamp: 200, state: { balance: 1000, status: 'ACTIVE' } },
            [
              { version: 4, timestamp: 400, type: 'FROZEN' },
              { version: 1, timestamp: 100, type: 'OPENED' },
              { version: 3, timestamp: 300, type: 'WITHDRAWN', amount: 250 },
              { version: 2, timestamp: 200, type: 'DEPOSITED', amount: 1000 }
            ],
            350
          ],
          expected: {
            appliedVersions: [3],
            usedSnapshot: true,
            state: { balance: 750, status: 'ACTIVE' }
          }
        },
        {
          description: 'Ignores future snapshot when time-traveling before snapshot.timestamp',
          input: [
            { version: 3, timestamp: 300, state: { balance: 900, status: 'ACTIVE' } },
            [
              { version: 1, timestamp: 100, type: 'OPENED' },
              { version: 2, timestamp: 200, type: 'DEPOSITED', amount: 500 },
              { version: 3, timestamp: 300, type: 'DEPOSITED', amount: 400 }
            ],
            250
          ],
          expected: {
            appliedVersions: [1, 2],
            usedSnapshot: false,
            state: { balance: 500, status: 'ACTIVE' }
          }
        },
        {
          description: 'Handles null snapshot and empty matching events',
          input: [null, [{ version: 1, timestamp: 500, type: 'OPENED' }], 100],
          expected: {
            appliedVersions: [],
            usedSnapshot: false,
            state: { balance: 0, status: 'UNOPENED' }
          }
        }
      ]
    },
    // =========================================================================
    // TIER 5: REDIS CACHING INTERNALS & DISTRIBUTED PATTERNS (Units 35-42)
    // =========================================================================
    {
      id: 'storage-35',
      title: 'O(1) LRU Cache Eviction Engine (Hash Map + Doubly-Linked Order)',
      tier: 'Tier 5: Redis Caching Internals & Distributed Caching Patterns',
      difficulty: 'Hard',
      xp: 200,
      conceptExplanation: `<h4>How Redis <code>allkeys-lru</code> &amp; O(1) Recency Eviction Work</h4>
<p>Caching bounded memory requires evicting stale items without scanning the entire keyspace. An exact <strong>Least Recently Used (LRU)</strong> cache achieves <code>O(1)</code> <code>get</code> and <code>put</code> by combining two structures:</p>
<ul>
  <li><strong>Hash Map (<code>key → node</code>):</strong> Provides <code>O(1)</code> key lookup.</li>
  <li><strong>Doubly-Linked List (recency order):</strong> Moves accessed/updated nodes to the Most-Recently-Used (MRU) tail in <code>O(1)</code> and evicts from the Least-Recently-Used (LRU) head in <code>O(1)</code> when capacity is exceeded. (In JavaScript, <code>Map</code> preserves insertion order cleanly, so deleting and re-inserting moves a key to MRU in <code>O(1)</code>!).</li>
</ul>
<p><em>Production Nuance:</em> Real Redis actually uses <strong>Approximated LRU</strong> (sampling <code>maxmemory-samples</code> random keys and evicting the oldest idle time) to save 16 bytes of linked-list pointer overhead per key across millions of keys.</p>`,
      mendixRosetta: {
        title: 'Mendix Equivalent: Bounded Object Cache vs Unbounded Static Java Map Leaks',
        explanation: 'Caching FX rates or user permissions in an unbounded Java HashMap inside a Mendix Custom Java Action eventually causes JVM OutOfMemoryError. Enforcing a strict capacity-bounded LRU eviction engine guarantees predictable RAM limits.'
      },
      interviewQuestion: {
        targetFirms: 'Amazon, Google, Meta, Redis Labs',
        question: 'Why does Redis use Approximated LRU (random sampling of 5–10 keys) instead of an exact Hash Map + Doubly Linked List?',
        whatInterviewerExpects: 'Pointer overhead savings (two 64-bit prev/next pointers = 16 bytes per entry * 100M keys = 1.6GB wasted RAM) plus avoiding pointer-chasing cache misses, while sampling 10 keys closely approximates true LRU.',
        trapToAvoid: 'Claiming Redis maintains an exact global doubly-linked list across all keys.',
        modelAnswer: '<p>Exact LRU requires two 8-byte pointers (<code>prev</code>, <code>next</code>) on every cached object—consuming gigabytes of pure pointer overhead at scale. Instead, Redis embeds a 24-bit last-access timestamp inside every <code>robj</code> header and, upon hitting <code>maxmemory</code>, samples <code>maxmemory-samples</code> (default 5, tunable to 10) random keys into an eviction pool, evicting the oldest idle one—getting within ~1% of exact LRU with zero extra per-key RAM.</p>'
      },
      beginnerGuide: `<h4>How Bounded Caches Evict Stale Data in O(1) Constant Time</h4>
<p>RAM is expensive and finite. If Redis or an in-memory cache keeps inserting keys forever without deleting old ones, your server crashes with <strong>Out-Of-Memory (OOM)</strong>! So we set a max capacity and evict the <strong>Least Recently Used (LRU)</strong> item when full.</p>
<p>Why can't we just scan every key to find the oldest timestamp on eviction? Because scanning 1 million keys on every <code>put()</code> is <code>O(N)</code>—far too slow! Instead, exact LRU combines two data structures for guaranteed <strong><code>O(1)</code></strong> speed:</p>
<ol>
  <li><strong>Hash Map (<code>key → node</code>):</strong> Gives instant <code>O(1)</code> lookup to find any item by key.</li>
  <li><strong>Doubly-Linked List (Recency Queue):</strong> Whenever a key is read (<code>get</code>) or updated (<code>put</code>), unlink its node and move it to the "Most Recently Used" tail in <code>O(1)</code>. When capacity overflows, pop the "Least Recently Used" node straight off the head in <code>O(1)</code>! (In JavaScript, the built-in <code>Map</code> already maintains insertion order cleanly!)</li>
</ol>`,
      mendixComparison: {
        inMendix: "Storing cached FX rates or permissions in an unbounded static <code>HashMap</code> inside a Mendix Custom Java Action causes JVM <code>OutOfMemoryError</code> crashes after days in production. Wrapping caches in a strict capacity-bounded LRU structure (like Caffeine/LinkedHashMap or Redis <code>allkeys-lru</code>) caps memory deterministically.",
        inFullStack: "In Node.js, a bounded LRU cache protects process heap; in distributed Redis, <code>maxmemory-policy allkeys-lru</code> uses 24-bit idle timestamps + random sampling to approximate LRU across millions of keys.",
        mentalBridge: "Picture a stack of plates with a lookup index: every time you touch a plate, you move it to the top; when the rack fills up, you always throw out the dusty bottom plate."
      },
      realtimeExample: {
        title: "Redis Memory Cap Configuration & Node O(1) Bounded LRU Cache",
        scenario: "<strong>NexusTrade</strong> configures its Redis quote cluster with <code>allkeys-lru</code> so memory spikes never trigger OOM crashes, paired with a small in-process L1 LRU cache for static instrument metadata.",
        code: `# redis.conf: Bounded memory with Approximated LRU eviction
maxmemory 8gb
maxmemory-policy allkeys-lru
maxmemory-samples 10

// Node.js O(1) L1 LRU using JS Map insertion-order guarantee:
class BoundedLru {
  constructor(cap) { this.cap = cap; this.map = new Map(); }
  get(k) {
    if (!this.map.has(k)) return undefined;
    const v = this.map.get(k);
    this.map.delete(k); this.map.set(k, v); // Promote to MRU in O(1)
    return v;
  }
  put(k, v) {
    if (this.map.has(k)) this.map.delete(k);
    else if (this.map.size >= this.cap) this.map.delete(this.map.keys().next().value);
    this.map.set(k, v);
  }
}`,
        walkthrough: "Notice <code>this.map.keys().next().value</code> grabs the oldest untouched key (LRU head) in <code>O(1)</code>, while deleting and re-inserting promotes accessed keys to the MRU tail in <code>O(1)</code>."
      },
      interviewQuestions: [
        {
          targetFirms: "Amazon, Google, Meta, Redis Labs",
          question: "Why does Redis use Approximated LRU (random sampling of 5–10 keys) instead of an exact Hash Map + Doubly Linked List?",
          whatInterviewerExpects: "Pointer overhead savings (two 64-bit prev/next pointers = 16 bytes per entry * 100M keys = 1.6GB wasted RAM) plus avoiding pointer-chasing cache misses, while sampling 10 keys closely approximates true LRU.",
          trapToAvoid: "Claiming Redis maintains an exact global doubly-linked list across all keys.",
          modelAnswer: "<p>Exact LRU requires two 8-byte pointers (<code>prev</code>, <code>next</code>) on every cached object—consuming gigabytes of pure pointer overhead at scale. Instead, Redis embeds a 24-bit last-access timestamp inside every <code>robj</code> header and, upon hitting <code>maxmemory</code>, samples <code>maxmemory-samples</code> (default 5, tunable to 10) random keys into an eviction pool, evicting the oldest idle one—getting within ~1% of exact LRU with zero extra per-key RAM.</p>"
        },
        {
          targetFirms: "Cloudflare, Uber, Microsoft",
          question: "When should you choose Redis <code>volatile-lru</code> instead of <code>allkeys-lru</code>—and what catastrophic bug happens if you pick <code>volatile-lru</code> carelessly?",
          whatInterviewerExpects: "<code>volatile-lru</code> only evicts keys that have an explicit TTL (<code>EXPIRE</code>) set, protecting permanent keys without TTLs. However, if all keys lack TTLs (or permanent keys fill memory), Redis hits <code>maxmemory</code> and rejects ALL writes with OOM errors!",
          trapToAvoid: "Setting <code>volatile-lru</code> when your application inserts keys without TTLs.",
          modelAnswer: "<p><code>volatile-lru</code> restricts eviction strictly to keys that have an expiration TTL set, letting you mix permanent configuration keys and evictable cache entries in one Redis instance. The danger is that if non-TTL keys grow to fill <code>maxmemory</code> (or you forget to set TTLs), Redis has zero evictable candidates and starts failing every write with <code>OOM command not allowed</code>. For pure caches, <code>allkeys-lru</code> is safer.</p>"
        }
      ],
      problemStatement: `<p>Implement <code>simulateLruCache(capacity, operations)</code>.</p>
<ul>
  <li><code>operations</code>: array of <code>{ op: 'PUT', key: string, value: any }</code> or <code>{ op: 'GET', key: string }</code>.</li>
  <li><code>GET</code>: if key exists, promote it to Most Recently Used and record its value in <code>getResults</code>; if missing, record <code>null</code>.</li>
  <li><code>PUT</code>: insert/update key and promote to MRU. If cache exceeds <code>capacity</code> (and <code>capacity &gt; 0</code>), evict the Least Recently Used key and record the evicted key in <code>evictedKeys</code>. (If <code>capacity &lt;= 0</code>, store nothing.)</li>
</ul>
<p>Return <code>{ getResults, evictedKeys, finalOrderMruToLru }</code> where <code>finalOrderMruToLru</code> lists surviving keys from Most Recently Used to Least Recently Used.</p>`,
      functionName: 'simulateLruCache',
      starterCode: `/**
 * @param {number} capacity
 * @param {Array<{op: 'GET'|'PUT', key: string, value?: any}>} operations
 */
function simulateLruCache(capacity, operations) {
  // Implement O(1) LRU Cache with exact eviction tracking
}`,
      referenceSolution: `function simulateLruCache(capacity, operations) {
  const cache = new Map();
  const getResults = [];
  const evictedKeys = [];

  for (const step of operations) {
    if (step.op === 'GET') {
      if (!cache.has(step.key)) {
        getResults.push(null);
      } else {
        const val = cache.get(step.key);
        cache.delete(step.key);
        cache.set(step.key, val);
        getResults.push(val);
      }
    } else if (step.op === 'PUT') {
      if (capacity <= 0) continue;
      if (cache.has(step.key)) {
        cache.delete(step.key);
      } else if (cache.size >= capacity) {
        const lruKey = cache.keys().next().value;
        cache.delete(lruKey);
        evictedKeys.push(lruKey);
      }
      cache.set(step.key, step.value);
    }
  }

  const finalOrderMruToLru = [...cache.keys()].reverse();
  return { getResults, evictedKeys, finalOrderMruToLru };
}`,
      hints: [
        'Use JavaScript <code>Map</code>: calling <code>cache.delete(k); cache.set(k, v);</code> promotes <code>k</code> to the tail (MRU) in <code>O(1)</code>.',
        'The oldest (LRU) key is always <code>cache.keys().next().value</code>.'
      ],
      tests: [
        {
          description: 'Promotes accessed key on GET and evicts true LRU key on capacity overflow',
          input: [
            2,
            [
              { op: 'PUT', key: 'A', value: 1 },
              { op: 'PUT', key: 'B', value: 2 },
              { op: 'GET', key: 'A' },
              { op: 'PUT', key: 'C', value: 3 },
              { op: 'GET', key: 'B' }
            ]
          ],
          expected: {
            getResults: [1, null],
            evictedKeys: ['B'],
            finalOrderMruToLru: ['C', 'A']
          }
        },
        {
          description: 'Updates existing key value and refreshes recency without spurious eviction',
          input: [
            2,
            [
              { op: 'PUT', key: 'X', value: 10 },
              { op: 'PUT', key: 'Y', value: 20 },
              { op: 'PUT', key: 'X', value: 99 },
              { op: 'PUT', key: 'Z', value: 30 }
            ]
          ],
          expected: {
            getResults: [],
            evictedKeys: ['Y'],
            finalOrderMruToLru: ['Z', 'X']
          }
        },
        {
          description: 'Handles zero-capacity cache gracefully',
          input: [0, [{ op: 'PUT', key: 'A', value: 1 }, { op: 'GET', key: 'A' }]],
          expected: {
            getResults: [null],
            evictedKeys: [],
            finalOrderMruToLru: []
          }
        }
      ]
    },
    {
      id: 'storage-36',
      title: 'LFU Cache with Frequency Buckets (`allkeys-lfu` Mechanics)',
      tier: 'Tier 5: Redis Caching Internals & Distributed Caching Patterns',
      difficulty: 'Hard',
      xp: 225,
      conceptExplanation: `<h4>Solving Scan Pollution With Least Frequently Used (LFU) Eviction</h4>
<p>A critical weakness of LRU is <strong>Cache Pollution from Batch Scans</strong>: if a nightly batch job reads 50,000 cold keys once, LRU pushes hot frequently-used keys (like homepage/FX config) straight out of memory!</p>
<p><strong>LFU Cache (<code>allkeys-lfu</code>):</strong> Tracks access frequency <code>freq</code> per key using <code>O(1)</code> frequency buckets (a <code>Map&lt;freq, Set&lt;key&gt;&gt;</code> + <code>minFreq</code> pointer). On overflow, it evicts the key with the lowest <code>freq</code>—breaking ties by LRU within that frequency bucket! (Redis further stores LFU counts in an 8-bit logarithmic Morris counter with time decay so once-popular old keys eventually cool down.)</p>`,
      mendixRosetta: {
        title: 'Mendix Equivalent: Protecting Hot Reference Data From Nightly Export Pollution',
        explanation: 'When a Mendix Scheduled Event exports 100k historical invoices, an LRU cache flushes active user session caches. Using LFU preserves frequently accessed hot keys while letting single-touch scan entries evict immediately.'
      },
      interviewQuestion: {
        targetFirms: 'Google, Meta, Microsoft, DoorDash',
        question: 'How do you implement an O(1) LFU cache, and why does Redis pair its LFU counter with exponential time decay?',
        whatInterviewerExpects: 'Two hash maps (key->node, freq->OrderedSet/DLL) + minFreq pointer for O(1) ops; time decay prevents historical once-hot keys from squatting forever ("cache fossilization").',
        trapToAvoid: 'Using a min-heap (O(log N)) when O(1) frequency buckets exist, or ignoring stale frequency decay.',
        modelAnswer: '<p>We maintain a <code>keyMap</code> storing <code>{ value, freq }</code> and a <code>freqMap</code> mapping each frequency to an insertion-ordered <code>Set</code> (preserving LRU tie-break), plus <code>minFreq</code>. Every access moves the key from <code>freq</code> to <code>freq+1</code> in <code>O(1)</code>; if <code>freq === minFreq</code> and that bucket empties, <code>minFreq++</code>. New insertions always reset <code>minFreq = 1</code>. In Redis, a probabilistic Morris counter decays with <code>lfu-decay-time</code> so old viral keys do not permanently monopolize cache slots.</p>'
      },
      beginnerGuide: `<h4>Why Batch Jobs Pollute LRU Caches (And How LFU Stops It)</h4>
<p>Suppose your cache holds 1,000 hot user profiles that get hit 10,000 times a minute. At 2:00 AM, a nightly report script reads 5,000 ancient archived accounts <strong>just once</strong>. Under LRU, those 5,000 one-hit-wonder keys look "most recently used"—and kick 100% of your hot profiles straight out of cache! That is called <strong>Scan Pollution</strong>.</p>
<h4>How LFU (Least Frequently Used) Works in O(1)</h4>
<ol>
  <li><strong>Track Hit Counts:</strong> Every key tracks how often it was accessed (<code>freq</code>). New keys enter at <code>freq = 1</code>.</li>
  <li><strong>Frequency Buckets:</strong> Keep a map of <code>freq → OrderedSet(keys)</code> plus a <code>minFreq</code> tracker. When a key is hit, move it from bucket <code>f</code> to <code>f + 1</code> in <code>O(1)</code>!</li>
  <li><strong>Eviction:</strong> When full, evict the oldest key inside bucket <code>minFreq</code>! Those 5,000 nightly scan keys stay trapped at <code>freq = 1</code> and evict each other without ever touching your hot <code>freq = 500</code> keys!</li>
</ol>`,
      mendixComparison: {
        inMendix: "When a Mendix Scheduled Event exports 100,000 historical records overnight, an LRU cache flushes active user session caches. Using LFU protects high-frequency hot reference keys while one-time scan keys immediately evict each other.",
        inFullStack: "In Redis, switching <code>maxmemory-policy</code> to <code>allkeys-lfu</code> uses an 8-bit logarithmic Morris counter with configurable decay (<code>lfu-decay-time</code>) so hot keys survive scans without permanently fossilizing.",
        mentalBridge: "LRU asks \"Who arrived most recently?\"; LFU asks \"Who is actually popular overall?\"—keeping one-time scan tourists from kicking out regular VIPs."
      },
      realtimeExample: {
        title: "Tuning Redis allkeys-lfu With Decay to Prevent Scan Pollution",
        scenario: "<strong>NexusTrade</strong> runs end-of-day full portfolio exports alongside live trading quotes in the same Redis cluster, tuning LFU logarithmic scaling and decay.",
        code: `# redis.conf: Protect hot market quotes from nightly EOD scan pollution
maxmemory 16gb
maxmemory-policy allkeys-lfu

# Logarithmic counter growth factor (higher = harder to saturate 255)
lfu-log-factor 10

# Halve/decrement unused key frequency every N minutes so old viral keys cool down!
lfu-decay-time 15`,
        walkthrough: "Notice <code>lfu-decay-time 15</code>: without decay, a ticker that went viral last month would sit at max frequency <code>255</code> forever (\"cache fossilization\"). Time decay gently cools idle keys down so newly hot tickers can claim slots."
      },
      interviewQuestions: [
        {
          targetFirms: "Google, Meta, Microsoft, DoorDash",
          question: "How do you implement an O(1) LFU cache, and why does Redis pair its LFU counter with exponential time decay?",
          whatInterviewerExpects: "Two hash maps (key->node, freq->OrderedSet/DLL) + minFreq pointer for O(1) ops; time decay prevents historical once-hot keys from squatting forever (\"cache fossilization\").",
          trapToAvoid: "Using a min-heap (O(log N)) when O(1) frequency buckets exist, or ignoring stale frequency decay.",
          modelAnswer: "<p>We maintain a <code>keyMap</code> storing <code>{ value, freq }</code> and a <code>freqMap</code> mapping each frequency to an insertion-ordered <code>Set</code> (preserving LRU tie-break), plus <code>minFreq</code>. Every access moves the key from <code>freq</code> to <code>freq+1</code> in <code>O(1)</code>; if <code>freq === minFreq</code> and that bucket empties, <code>minFreq++</code>. New insertions always reset <code>minFreq = 1</code>. In Redis, a probabilistic Morris counter decays with <code>lfu-decay-time</code> so old viral keys do not permanently monopolize cache slots.</p>"
        },
        {
          targetFirms: "Netflix, Amazon, Caffeine/Java",
          question: "How does modern TinyLFU (used in Java Caffeine / Go Ristretto) improve upon pure LFU for brand-new keys?",
          whatInterviewerExpects: "In naive LFU, a brand-new key enters at <code>freq=1</code> and can immediately be evicted on the very next insert before it ever gets a chance to accumulate hits! TinyLFU uses a tiny **Window Cache** (admission buffer) + Count-Min Sketch frequency comparison before admitting keys into the main cache.",
          trapToAvoid: "Ignoring the cold-start eviction flaw of pure LFU.",
          modelAnswer: "<p>Pure LFU suffers from cold-start starvation: newly inserted keys start at <code>freq = 1</code> and get evicted right away before receiving a second hit. <strong>W-TinyLFU</strong> (used in Caffeine) puts a small ~1% LRU admission window in front of the main segmented cache and uses a compact Count-Min Sketch to compare the incoming candidate's estimated frequency against the eviction victim—only promoting items truly hotter than what they displace.</p>"
        }
      ],
      problemStatement: `<p>Implement <code>simulateLfuCache(capacity, operations)</code> with <code>O(1)</code> frequency-bucket eviction and LRU tie-breaking.</p>
<ul>
  <li><code>operations</code>: array of <code>{ op: 'GET', key }</code> or <code>{ op: 'PUT', key, value }</code>.</li>
  <li>New <code>PUT</code> starts at <code>freq = 1</code>; hitting <code>GET</code> or updating an existing key via <code>PUT</code> increments its <code>freq += 1</code> and promotes it within the new frequency bucket.</li>
  <li>On capacity overflow during a new key insert, evict the key from bucket <code>minFreq</code> that was <strong>least recently touched</strong> within that bucket, recording it in <code>evictedKeys</code>.</li>
</ul>
<p>Return <code>{ getResults, evictedKeys, frequencies }</code> where <code>frequencies</code> maps surviving keys to their final frequency count.</p>`,
      functionName: 'simulateLfuCache',
      starterCode: `/**
 * @param {number} capacity
 * @param {Array<{op: 'GET'|'PUT', key: string, value?: any}>} operations
 */
function simulateLfuCache(capacity, operations) {
  // Implement O(1) LFU Cache with frequency buckets and LRU tie-breaking
}`,
      referenceSolution: `function simulateLfuCache(capacity, operations) {
  const keyMap = new Map();  // key -> { value, freq }
  const freqMap = new Map(); // freq -> Set(keys in LRU->MRU order)
  let minFreq = 0;

  const getResults = [];
  const evictedKeys = [];

  function touch(key) {
    const item = keyMap.get(key);
    const oldFreq = item.freq;
    const newFreq = oldFreq + 1;

    const oldBucket = freqMap.get(oldFreq);
    oldBucket.delete(key);
    if (oldBucket.size === 0) {
      freqMap.delete(oldFreq);
      if (minFreq === oldFreq) minFreq = newFreq;
    }

    item.freq = newFreq;
    if (!freqMap.has(newFreq)) freqMap.set(newFreq, new Set());
    freqMap.get(newFreq).add(key);
  }

  for (const step of operations) {
    if (step.op === 'GET') {
      if (!keyMap.has(step.key)) {
        getResults.push(null);
      } else {
        touch(step.key);
        getResults.push(keyMap.get(step.key).value);
      }
    } else if (step.op === 'PUT') {
      if (capacity <= 0) continue;
      if (keyMap.has(step.key)) {
        keyMap.get(step.key).value = step.value;
        touch(step.key);
      } else {
        if (keyMap.size >= capacity) {
          const minBucket = freqMap.get(minFreq);
          const victim = minBucket.values().next().value;
          minBucket.delete(victim);
          if (minBucket.size === 0) freqMap.delete(minFreq);
          keyMap.delete(victim);
          evictedKeys.push(victim);
        }
        keyMap.set(step.key, { value: step.value, freq: 1 });
        if (!freqMap.has(1)) freqMap.set(1, new Set());
        freqMap.get(1).add(step.key);
        minFreq = 1;
      }
    }
  }

  const frequencies = {};
  for (const [k, v] of keyMap.entries()) {
    frequencies[k] = v.freq;
  }
  return { getResults, evictedKeys, frequencies };
}`,
      hints: [
        'Use a JS <code>Set</code> inside <code>freqMap.get(freq)</code>; deleting and re-adding moves an accessed key to the back (MRU) of its bucket, so <code>bucket.values().next().value</code> is always the LRU tie-breaker!',
        'Only increment <code>minFreq</code> inside <code>touch()</code> when <code>oldFreq === minFreq</code> and the old bucket becomes empty; on brand-new insertion always reset <code>minFreq = 1</code>.'
      ],
      tests: [
        {
          description: 'Protects high-frequency hot key A from eviction even when newly inserted cold key B is more recent',
          input: [
            2,
            [
              { op: 'PUT', key: 'A', value: 1 },
              { op: 'GET', key: 'A' },
              { op: 'GET', key: 'A' },
              { op: 'PUT', key: 'B', value: 2 },
              { op: 'PUT', key: 'C', value: 3 },
              { op: 'GET', key: 'B' },
              { op: 'GET', key: 'A' }
            ]
          ],
          expected: {
            getResults: [1, 1, null, 1],
            evictedKeys: ['B'],
            frequencies: { A: 4, C: 1 }
          }
        },
        {
          description: 'Breaks equal-frequency ties by evicting least recently accessed key',
          input: [
            2,
            [
              { op: 'PUT', key: 'K1', value: 10 },
              { op: 'PUT', key: 'K2', value: 20 },
              { op: 'GET', key: 'K1' },
              { op: 'GET', key: 'K2' },
              { op: 'PUT', key: 'K3', value: 30 }
            ]
          ],
          expected: {
            getResults: [10, 20],
            evictedKeys: ['K1'],
            frequencies: { K2: 2, K3: 1 }
          }
        },
        {
          description: 'Handles zero-capacity cache cleanly',
          input: [0, [{ op: 'PUT', key: 'A', value: 1 }]],
          expected: { getResults: [], evictedKeys: [], frequencies: {} }
        }
      ]
    },
    {
      id: 'storage-37',
      title: 'Cache-Aside vs Write-Through Consistency Simulator',
      tier: 'Tier 5: Redis Caching Internals & Distributed Caching Patterns',
      difficulty: 'Intermediate',
      xp: 150,
      conceptExplanation: `<h4>Comparing Cache-Aside (Lazy Loading) vs Write-Through</h4>
<p>Choosing the wrong cache invalidation strategy causes subtle stale-read bugs:</p>
<ul>
  <li><strong>Cache-Aside (Lazy Load + Invalidate):</strong> Reads check Redis; on miss, fetch DB and populate Redis. Writes update the DB and <code>DEL</code> (invalidate) the cache key—never blind-updating Redis, which risks out-of-order concurrent write races!</li>
  <li><strong>Write-Through:</strong> Writes update the cache and DB synchronously in lockstep so the cache stays warm on read-heavy workloads, paying higher write latency and caching keys that may never be read.</li>
</ul>`,
      mendixRosetta: {
        title: 'Mendix Equivalent: Microflow Cache Invalidation After Entity Commit',
        explanation: 'After a Mendix microflow commits an Account change to PostgreSQL, deleting the Redis key (Cache-Aside DEL) instead of writing the new value directly prevents stale race conditions when two concurrent requests commit out of order.'
      },
      interviewQuestion: {
        targetFirms: 'Meta, Amazon, Netflix, Uber',
        question: 'In Cache-Aside, why is updating the database FIRST and DELETING the Redis key better than updating the cache value or deleting cache before DB write?',
        whatInterviewerExpects: 'Explaining race conditions: (1) updating cache value under concurrent writes leaves stale older value if slow writer finishes cache update last; (2) deleting cache BEFORE DB write lets a concurrent reader repopulate stale pre-commit DB data into Redis.',
        trapToAvoid: 'Saying "delete cache first then update DB is equivalent."',
        modelAnswer: '<p>If you update Redis directly, two concurrent writes A and B can finish DB commits in order A→B but hit Redis in reverse order B→A, leaving A stale in cache until TTL expires. If you delete Redis <em>before</em> DB commit, a concurrent reader hits a cache miss, reads the <em>old</em> uncommitted DB value, and writes stale data back into Redis. Updating the DB first and calling <code>DEL key</code> minimizes the stale window (and pairing with Delayed Double-Delete or CDC eliminates it).</p>'
      },
      beginnerGuide: `<h4>Cache-Aside vs Write-Through (And the Race Condition Beginners Miss)</h4>
<p>When you put Redis in front of PostgreSQL, two copies of data exist. How do you keep them in sync when data changes?</p>
<ul>
  <li><strong>Cache-Aside (Lazy Loading + Invalidate):</strong> On read, check Redis first; on miss, read PostgreSQL and write to Redis. On write, update PostgreSQL FIRST and then <strong><code>DEL</code> (delete)</strong> the Redis key—letting the next reader reload the fresh value lazily!</li>
  <li><strong>Write-Through:</strong> Every write synchronously updates BOTH Redis and PostgreSQL together, keeping the cache always warm at the cost of slower writes and caching cold keys nobody reads.</li>
</ul>
<h4>Why You Must <code>DEL</code> Cache After DB Update (Not Update Cache Value)</h4>
<p>Suppose Request A writes <code>price = 100</code> and Request B writes <code>price = 120</code> simultaneously. Request A commits to Postgres first, then pauses briefly on GC; Request B commits <code>120</code> to Postgres and updates Redis to <code>120</code>; then Request A wakes up and overwrites Redis with stale <code>100</code>! Deleting the key (<code>DEL</code>) after DB commit prevents out-of-order value overwrites.</p>`,
      mendixComparison: {
        inMendix: "After a Mendix microflow commits a changed Entity to PostgreSQL, calling Redis <code>DEL</code> (Cache-Aside invalidation) rather than pushing the object directly into Redis prevents concurrent microflows from leaving stale out-of-order snapshots in cache.",
        inFullStack: "In Node + PostgreSQL + Redis, Cache-Aside uses <code>UPDATE postgres ...</code> followed by <code>await redis.del(key)</code>—and pairs with Transactional Outbox / Debezium CDC invalidation when zero stale windows are tolerated.",
        mentalBridge: "Update the source of truth (PostgreSQL) first, then throw away the sticky note (<code>DEL</code> Redis key) rather than trying to edit the sticky note mid-race."
      },
      realtimeExample: {
        title: "Race-Safe Cache-Aside Read & Post-Commit Invalidation Wrapper",
        scenario: "<strong>NexusTrade</strong> caches trader margin profiles in Redis with Cache-Aside invalidation + short safety TTLs so stale balances never linger.",
        code: `async function getPortfolioCached(accountId) {
  const key = 'portfolio:' + accountId;
  const cached = await redis.get(key);
  if (cached) return JSON.parse(cached);

  const row = await db.query('SELECT * FROM portfolios WHERE account_id = $1', [accountId]);
  if (row.rows[0]) {
    await redis.set(key, JSON.stringify(row.rows[0]), { EX: 60 }); // Safety TTL
  }
  return row.rows[0] || null;
}

async function updatePortfolioMargin(accountId, newLimitCents) {
  // 1. Mutate authoritative DB FIRST
  await db.query('UPDATE portfolios SET margin_limit_cents = $1 WHERE account_id = $2', [newLimitCents, accountId]);
  // 2. Delete cache key (never blind-SET new value under concurrency!)
  await redis.del('portfolio:' + accountId);
}`,
        walkthrough: "Updating PostgreSQL before <code>redis.del()</code> shrinks the stale race window to sub-milliseconds, and setting a 60-second safety TTL (<code>EX: 60</code>) guarantees self-healing even if a pod crashes right before <code>redis.del()</code>."
      },
      interviewQuestions: [
        {
          targetFirms: "Meta, Amazon, Netflix, Uber",
          question: "In Cache-Aside, why is updating the database FIRST and DELETING the Redis key better than updating the cache value or deleting cache before DB write?",
          whatInterviewerExpects: "Explaining race conditions: (1) updating cache value under concurrent writes leaves stale older value if slow writer finishes cache update last; (2) deleting cache BEFORE DB write lets a concurrent reader repopulate stale pre-commit DB data into Redis.",
          trapToAvoid: "Saying \"delete cache first then update DB is equivalent.\"",
          modelAnswer: "<p>If you update Redis directly, two concurrent writes A and B can finish DB commits in order A→B but hit Redis in reverse order B→A, leaving A stale in cache until TTL expires. If you delete Redis <em>before</em> DB commit, a concurrent reader hits a cache miss, reads the <em>old</em> uncommitted DB value, and writes stale data back into Redis. Updating the DB first and calling <code>DEL key</code> minimizes the stale window (and pairing with Delayed Double-Delete or CDC eliminates it).</p>"
        },
        {
          targetFirms: "Stripe, DoorDash, Discord",
          question: "Can \"DB Update First, Then Cache DEL\" STILL produce a stale cache entry under extreme concurrency? How do you close even that rare race window?",
          whatInterviewerExpects: "Yes: Reader misses cache, reads old DB value, pauses; Writer updates DB and deletes (non-existent) cache key; Reader wakes up and writes the old DB value into Redis! Solutions: CDC/WAL tailing invalidation, Redis Lua versioned <code>SET</code> (<code>version > currentVersion</code>), or short read lease tokens.",
          trapToAvoid: "Claiming \"DB first, DEL second\" is 100% race-free in every interleaving.",
          modelAnswer: "<p>Yes—there is one subtle race: Reader R misses cache and reads old value V1 from DB, then pauses. Writer W updates DB to V2 and calls <code>DEL key</code> (no-op since key is empty). Reader R resumes and executes <code>SET key V1</code>—poisoning Redis with stale V1 until TTL! You eliminate this completely using monotonic version checks in a Redis Lua script (only write to cache if <code>incomingVersion &gt; cachedVersion</code>) or CDC-driven invalidation.</p>"
        }
      ],
      problemStatement: `<p>Implement <code>simulateCachePatterns(strategy, initialDb, ops)</code> supporting <code>'CACHE_ASIDE'</code> and <code>'WRITE_THROUGH'</code>.</p>
<ul>
  <li><code>initialDb</code>: <code>{ [key]: value }</code>. Start with an empty <code>cache = {}</code>.</li>
  <li><code>ops</code>: array of <code>{ op: 'READ', key }</code> or <code>{ op: 'WRITE', key, value }</code>.</li>
  <li><strong>CACHE_ASIDE:</strong>
    <ul>
      <li><code>READ</code>: if key in <code>cache</code>, increment <code>cacheHits</code> and push <code>cache[key]</code> to <code>readValues</code>; else increment <code>dbReads</code>, read from <code>db</code> (or <code>null</code>), and if non-null store in <code>cache[key]</code>.</li>
      <li><code>WRITE</code>: increment <code>dbWrites</code>, set <code>db[key] = value</code>, and <code>delete cache[key]</code> (invalidate!).</li>
    </ul>
  </li>
  <li><strong>WRITE_THROUGH:</strong>
    <ul>
      <li><code>READ</code>: same read path as above.</li>
      <li><code>WRITE</code>: increment <code>dbWrites</code>, set <code>db[key] = value</code>, AND immediately set <code>cache[key] = value</code>!</li>
    </ul>
  </li>
</ul>
<p>Return <code>{ cacheHits, dbReads, dbWrites, readValues, cache, db }</code>.</p>`,
      functionName: 'simulateCachePatterns',
      starterCode: `/**
 * @param {'CACHE_ASIDE'|'WRITE_THROUGH'} strategy
 * @param {Object} initialDb
 * @param {Array<{op: 'READ'|'WRITE', key: string, value?: any}>} ops
 */
function simulateCachePatterns(strategy, initialDb, ops) {
  // Implement Cache-Aside (Invalidate) vs Write-Through simulation
}`,
      referenceSolution: `function simulateCachePatterns(strategy, initialDb, ops) {
  const db = { ...initialDb };
  const cache = {};
  let cacheHits = 0;
  let dbReads = 0;
  let dbWrites = 0;
  const readValues = [];

  for (const step of ops) {
    if (step.op === 'READ') {
      if (Object.prototype.hasOwnProperty.call(cache, step.key)) {
        cacheHits++;
        readValues.push(cache[step.key]);
      } else {
        dbReads++;
        const val = Object.prototype.hasOwnProperty.call(db, step.key) ? db[step.key] : null;
        if (val !== null) {
          cache[step.key] = val;
        }
        readValues.push(val);
      }
    } else if (step.op === 'WRITE') {
      dbWrites++;
      db[step.key] = step.value;
      if (strategy === 'CACHE_ASIDE') {
        delete cache[step.key];
      } else if (strategy === 'WRITE_THROUGH') {
        cache[step.key] = step.value;
      }
    }
  }

  return { cacheHits, dbReads, dbWrites, readValues, cache, db };
}`,
      hints: [
        'Use <code>Object.prototype.hasOwnProperty.call(cache, key)</code> so falsy cached values like <code>0</code> or <code>""</code> count as valid cache hits.',
        'On <code>WRITE</code>: <code>CACHE_ASIDE</code> deletes from <code>cache</code>; <code>WRITE_THROUGH</code> populates <code>cache</code> eagerly.'
      ],
      tests: [
        {
          description: 'Invalidates cache on write under CACHE_ASIDE and lazily reloads on subsequent read',
          input: [
            'CACHE_ASIDE',
            { rate: 83 },
            [
              { op: 'READ', key: 'rate' },
              { op: 'READ', key: 'rate' },
              { op: 'WRITE', key: 'rate', value: 84 },
              { op: 'READ', key: 'rate' }
            ]
          ],
          expected: {
            cacheHits: 1,
            dbReads: 2,
            dbWrites: 1,
            readValues: [83, 83, 84],
            cache: { rate: 84 },
            db: { rate: 84 }
          }
        },
        {
          description: 'Warms cache on write under WRITE_THROUGH yielding instant cache hit on next read',
          input: [
            'WRITE_THROUGH',
            { rate: 83 },
            [
              { op: 'WRITE', key: 'rate', value: 85 },
              { op: 'READ', key: 'rate' }
            ]
          ],
          expected: {
            cacheHits: 1,
            dbReads: 0,
            dbWrites: 1,
            readValues: [85],
            cache: { rate: 85 },
            db: { rate: 85 }
          }
        },
        {
          description: 'Does not cache non-existent null DB misses',
          input: [
            'CACHE_ASIDE',
            {},
            [{ op: 'READ', key: 'missing' }, { op: 'READ', key: 'missing' }]
          ],
          expected: {
            cacheHits: 0,
            dbReads: 2,
            dbWrites: 0,
            readValues: [null, null],
            cache: {},
            db: {}
          }
        }
      ]
    },
    {
      id: 'storage-38',
      title: 'Write-Behind (Write-Back) Coalescing Buffer & Dirty Flush',
      tier: 'Tier 5: Redis Caching Internals & Distributed Caching Patterns',
      difficulty: 'Hard',
      xp: 200,
      conceptExplanation: `<h4>High-Throughput Write Coalescing (Like Linux Page Cache &amp; Redis Counters)</h4>
<p>When thousands of telemetry pings, view counts, or stock ticks hit the same key per second, writing every increment directly to PostgreSQL melts disk I/O and lock managers. <strong>Write-Behind (Write-Back)</strong> absorbs mutations in fast memory (Redis/dirty buffer) and flushes coalesced updates asynchronously in batches:</p>
<ul>
  <li><strong>Write Coalescing:</strong> 1,000 rapid updates to <code>user:42:lastSeen</code> in 1 second collapse into <strong>1 final SQL UPDATE</strong>!</li>
  <li><strong>Trade-off:</strong> Extraordinary write throughput and latency, at the risk of losing unflushed buffered writes if the cache node crashes without AOF/replication persistence.</li>
</ul>`,
      mendixRosetta: {
        title: 'Mendix Equivalent: Buffering Telemetry/Click Counters Before Bulk Database Commit',
        explanation: 'Instead of committing a Mendix Entity on every page view or IoT heartbeat, accumulate increments in Redis/memory and flush the coalesced net deltas to PostgreSQL every 5 seconds.'
      },
      interviewQuestion: {
        targetFirms: 'YouTube/Google, Meta, Discord, Zerodha',
        question: 'How does Write-Behind caching scale write-heavy counters (like video views or market tick stats), and when is it unsafe?',
        whatInterviewerExpects: 'Explaining write coalescing / batch amortizing into single DB round-trips, versus durability loss windows making it strictly unsuitable for authoritative financial balances or ACID orders.',
        trapToAvoid: 'Recommending Write-Behind for bank transfers or payment settlements.',
        modelAnswer: '<p>Write-Behind absorbs rapid writes into memory and flushes coalesced deltas or latest values in background batches—turning 10,000 writes/sec on a hot counter into 1 batched DB update/sec. However, because acknowledged writes live only in volatile cache before flush, a cache crash loses recent writes. Therefore it is ideal for analytics/likes/presence, and strictly forbidden for authoritative financial ledgers.</p>'
      },
      beginnerGuide: `<h4>Scaling 100,000 Writes/Sec With Write-Behind (Write-Back) Coalescing</h4>
<p>Imagine tracking live view counts, user "last active" heartbeats, or stock ticker click counters. If 50,000 users hit the same counter every second and you run 50,000 SQL <code>UPDATE</code> statements on PostgreSQL, row lock contention will melt your database!</p>
<h4>Write-Behind Coalescing Mental Model</h4>
<ol>
  <li><strong>Absorb in Fast Memory:</strong> Write every increment or update straight into an in-memory dirty buffer (or Redis <code>HINCRBY</code>), returning to the caller in under 1ms!</li>
  <li><strong>Coalesce Duplicates:</strong> If <code>symbol:AAPL:views</code> is incremented 1,200 times in 5 seconds, those 1,200 writes collapse ("coalesce") into <strong>a single net delta <code>+1200</code></strong> (or latest value)!</li>
  <li><strong>Batch Flush to Disk/DB:</strong> Every N seconds, a background flusher sweeps the dirty keys and sends 1 batched <code>INSERT ... ON CONFLICT DO UPDATE</code> to PostgreSQL.</li>
</ol>
<p><strong>Golden Safety Rule:</strong> Because acknowledged writes live in volatile cache until flushed, <em>never</em> use Write-Behind for bank balances or irreversible payments!</p>`,
      mendixComparison: {
        inMendix: "Committing a Mendix Entity on every API heartbeat or UI page view triggers thousands of PostgreSQL WAL writes and dead MVCC tuples. Accumulating counters in Redis and flushing coalesced deltas via a Scheduled Event reduces PostgreSQL write load by 99%.",
        inFullStack: "Use Write-Behind in Redis/Node for high-churn telemetry, analytics counters, and session timestamps—never for ACID financial balances.",
        mentalBridge: "Instead of mailing 1,000 separate postcards every second, jot tally marks on a whiteboard (Write-Behind) and mail one summary letter every 5 seconds."
      },
      realtimeExample: {
        title: "Write-Behind Dirty Buffer Flush Using PostgreSQL UNNEST Batching",
        scenario: "<strong>NexusTrade</strong> records 40,000 market-feed quote views/sec in memory and flushes coalesced per-symbol deltas to PostgreSQL every 2 seconds in a single SQL statement.",
        code: `// 1. Hot path: O(1) in-memory coalescing
const dirtyDeltas = new Map();
function recordQuoteView(symbol) {
  dirtyDeltas.set(symbol, (dirtyDeltas.get(symbol) || 0) + 1);
}

// 2. Background flusher every 2000ms: 1 batched SQL query for 1,000s of symbols!
async function flushDirtyViews(db) {
  if (dirtyDeltas.size === 0) return;
  const snapshot = Array.from(dirtyDeltas.entries());
  dirtyDeltas.clear();
  const symbols = snapshot.map(([s]) => s);
  const deltas = snapshot.map(([, d]) => d);
  await db.query(
    'INSERT INTO symbol_stats (symbol, view_count) ' +
    'SELECT * FROM UNNEST($1::text[], $2::bigint[]) ' +
    'ON CONFLICT (symbol) DO UPDATE SET view_count = symbol_stats.view_count + EXCLUDED.view_count',
    [symbols, deltas]
  );
}`,
        walkthrough: "Notice <code>dirtyDeltas.clear()</code> swaps the buffer cleanly before awaiting SQL, and PostgreSQL <code>UNNEST($1, $2)</code> updates hundreds of rows in one round-trip and one WAL flush."
      },
      interviewQuestions: [
        {
          targetFirms: "YouTube/Google, Meta, Discord, Zerodha",
          question: "How does Write-Behind caching scale write-heavy counters (like video views or market tick stats), and when is it unsafe?",
          whatInterviewerExpects: "Explaining write coalescing / batch amortizing into single DB round-trips, versus durability loss windows making it strictly unsuitable for authoritative financial balances or ACID orders.",
          trapToAvoid: "Recommending Write-Behind for bank transfers or payment settlements.",
          modelAnswer: "<p>Write-Behind absorbs rapid writes into memory and flushes coalesced deltas or latest values in background batches—turning 10,000 writes/sec on a hot counter into 1 batched DB update/sec. However, because acknowledged writes live only in volatile cache before flush, a cache crash loses recent writes. Therefore it is ideal for analytics/likes/presence, and strictly forbidden for authoritative financial ledgers.</p>"
        },
        {
          targetFirms: "Amazon, Databricks, Linux Kernel",
          question: "If the background Write-Behind flush to PostgreSQL fails transiently, what bug happens if you cleared the dirty buffer blindly before confirming DB commit?",
          whatInterviewerExpects: "Clearing the buffer before SQL succeeds permanently drops all accumulated deltas on DB error; you must merge failed deltas back into the active dirty map (or use a double-buffer swap + Redis RENAME atomic handoff).",
          trapToAvoid: "Dropping dirty entries on SQL catch blocks.",
          modelAnswer: "<p>If you call <code>dirtyDeltas.clear()</code> before the PostgreSQL flush commits and the DB throws a transient error, those metrics vanish forever! Instead, either keep the snapshot and merge its deltas back into <code>dirtyDeltas</code> on failure, or in Redis use atomic <code>RENAME dirty_hash flushing_hash</code> so new writes land in a fresh hash while the flusher deletes <code>flushing_hash</code> only after PostgreSQL <code>COMMIT</code> succeeds.</p>"
        }
      ],
      problemStatement: `<p>Implement <code>coalesceWriteBehind(mutations, batchSize)</code>.</p>
<ul>
  <li><code>mutations</code>: array of <code>{ key: string, op: 'SET'|'INCR', value: number }</code>.</li>
  <li>Maintain in-memory cache state and a dirty key queue (preserving order of when a key <em>first</em> became dirty since last flush).</li>
  <li><code>SET</code> overwrites the key's dirty final value directly (coalescing prior unflushed ops on that key!). <code>INCR</code> increments current value (starting from 0 if unseen).</li>
  <li>Whenever the number of distinct dirty keys reaches <code>batchSize</code>, trigger a flush batch to DB, recording each flushed batch (sorted or dirty-insertion order: use dirty-insertion order of keys!) as <code>{ entries: Array&lt;{ key, value }&gt; }</code> and clearing the dirty set.</li>
  <li>After all mutations finish, if any dirty keys remain unflushed, perform a final flush!</li>
</ul>
<p>Return <code>{ totalMutations: mutations.length, dbBatchCount: batches.length, batches, finalState }</code>.</p>`,
      functionName: 'coalesceWriteBehind',
      starterCode: `/**
 * @param {Array<{key: string, op: 'SET'|'INCR', value: number}>} mutations
 * @param {number} batchSize
 */
function coalesceWriteBehind(mutations, batchSize) {
  // Implement dirty-key coalescing buffer with bounded batch flushes
}`,
      referenceSolution: `function coalesceWriteBehind(mutations, batchSize) {
  const state = {};
  const dirtyOrder = [];
  const dirtySet = new Set();
  const batches = [];

  function flush() {
    if (dirtyOrder.length === 0) return;
    batches.push({
      entries: dirtyOrder.map(k => ({ key: k, value: state[k] }))
    });
    dirtyOrder.length = 0;
    dirtySet.clear();
  }

  for (const m of mutations) {
    if (m.op === 'SET') {
      state[m.key] = m.value;
    } else if (m.op === 'INCR') {
      state[m.key] = (state[m.key] || 0) + m.value;
    }
    if (!dirtySet.has(m.key)) {
      dirtySet.add(m.key);
      dirtyOrder.push(m.key);
    }
    if (dirtyOrder.length >= batchSize) {
      flush();
    }
  }

  flush();

  return {
    totalMutations: mutations.length,
    dbBatchCount: batches.length,
    batches,
    finalState: state
  };
}`,
      hints: [
        'Track <code>dirtyOrder</code> + <code>dirtySet</code> so repeated mutations to the same key coalesce in place without advancing batch count.',
        'Flush as soon as <code>dirtyOrder.length >= batchSize</code>, and call <code>flush()</code> once more at the end for trailing partial batches.'
      ],
      tests: [
        {
          description: 'Coalesces repeated SET and INCR writes on hot keys into minimal batch flushes',
          input: [
            [
              { key: 'views:v1', op: 'INCR', value: 1 },
              { key: 'views:v1', op: 'INCR', value: 1 },
              { key: 'views:v1', op: 'INCR', value: 1 },
              { key: 'price:AAPL', op: 'SET', value: 190 },
              { key: 'price:AAPL', op: 'SET', value: 192 },
              { key: 'views:v2', op: 'INCR', value: 5 },
              { key: 'orders:total', op: 'INCR', value: 10 }
            ],
            3
          ],
          expected: {
            totalMutations: 7,
            dbBatchCount: 2,
            batches: [
              { entries: [{ key: 'views:v1', value: 3 }, { key: 'price:AAPL', value: 192 }, { key: 'views:v2', value: 5 }] },
              { entries: [{ key: 'orders:total', value: 10 }] }
            ],
            finalState: { 'views:v1': 3, 'price:AAPL': 192, 'views:v2': 5, 'orders:total': 10 }
          }
        },
        {
          description: 'Handles single-item batch size gracefully',
          input: [
            [{ key: 'a', op: 'SET', value: 10 }, { key: 'b', op: 'SET', value: 20 }],
            1
          ],
          expected: {
            totalMutations: 2,
            dbBatchCount: 2,
            batches: [
              { entries: [{ key: 'a', value: 10 }] },
              { entries: [{ key: 'b', value: 20 }] }
            ],
            finalState: { a: 10, b: 20 }
          }
        },
        {
          description: 'Handles empty mutation stream',
          input: [[], 5],
          expected: { totalMutations: 0, dbBatchCount: 0, batches: [], finalState: {} }
        }
      ]
    },
    {
      id: 'storage-39',
      title: 'Cache Stampede Single-Flight Coalescing & XFetch Early Refresh',
      tier: 'Tier 5: Redis Caching Internals & Distributed Caching Patterns',
      difficulty: 'Hard',
      xp: 225,
      conceptExplanation: `<h4>Surviving Thundering Herd Cache Expirations</h4>
<p>When a viral cache key (e.g., top-50 stock prices) hits its TTL and expires at second <code>T</code>, 10,000 concurrent API requests simultaneously miss Redis and slam PostgreSQL with the exact same heavy query—a <strong>Cache Stampede (Thundering Herd)</strong> that can knock out the primary database.</p>
<p>Two elite defenses stop stampedes:</p>
<ol>
  <li><strong>Single-Flight Request Coalescing:</strong> Within a server/window, concurrent misses for the same key share <em>one</em> in-flight DB fetch promise while the other 9,999 callers coalesce onto that single result.</li>
  <li><strong>Probabilistic Early Expiration (XFetch):</strong> Before TTL reaches <code>0</code>, if remaining TTL is small enough relative to recompute latency <code>delta * beta * (-ln(random))</code>, <em>one</em> lucky reader proactively refreshes the key in the background while everyone else still receives fast cached data!</li>
</ol>`,
      mendixRosetta: {
        title: 'Mendix Equivalent: Microflow Mutex / Single-Flight Guard on Shared Configuration Cache',
        explanation: 'When a cached exchange-rate table expires at midnight, 500 concurrent Mendix user sessions trigger identical heavy REST/DB microflows simultaneously. Coalescing concurrent misses onto one synchronized refresh protects downstream services.'
      },
      interviewQuestion: {
        targetFirms: 'Cloudflare, Meta, Discord, Netflix',
        question: 'Explain three complementary techniques to prevent Cache Stampedes on hot keys in production.',
        whatInterviewerExpects: '(1) Single-Flight / Mutex Lock coalescing concurrent misses per key, (2) Probabilistic Early Expiration (XFetch) + TTL jittering, and (3) Stale-While-Revalidate serving slightly stale values during async refresh.',
        trapToAvoid: 'Relying only on random TTL jitter (jitter spreads multiple keys apart, NOT 10,000 concurrent reads hitting a single key!).',
        modelAnswer: '<p>TTL jitter prevents synchronized expiration across <em>different</em> keys, but does nothing when 10,000 concurrent readers hit one expired viral key. For single-key hot spots, combine: (1) <strong>Single-Flight / Distributed Lock</strong> so only 1 caller queries Postgres while concurrent callers wait on the shared promise; (2) <strong>XFetch Probabilistic Early Refresh</strong> so one worker refreshes slightly before hard expiration; and (3) <strong>Stale-While-Revalidate</strong> serving warm cached data asynchronously.</p>'
      },
      beginnerGuide: `<h4>Surviving Thundering Herd Cache Stampedes</h4>
<p>Imagine your homepage caches a heavy "Top 50 Movers" query in Redis with a 60-second TTL. Right when that key expires at second 60, <strong>10,000 users</strong> hit the API at the exact same millisecond. Every single one misses Redis and fires the exact same 500ms aggregation query straight at PostgreSQL—crashing your database! That is a <strong>Cache Stampede</strong>.</p>
<h4>Two Elite Stampede Defenses</h4>
<ol>
  <li><strong>Single-Flight Request Coalescing:</strong> Maintain an in-flight Promise map (<code>inFlight.get(key)</code>). When 10,000 requests miss on <code>top_movers</code> at once, only Request #1 queries PostgreSQL; Requests #2 through #10,000 wait on the <em>exact same promise</em> and share the single result!</li>
  <li><strong>XFetch (Probabilistic Early Expiration):</strong> Why wait until TTL hits <code>0</code>? When remaining TTL gets close to expiration, each reader flips a weighted coin based on recompute cost (<code>delta * beta * -ln(random)</code>). One lucky reader refreshes the cache <em>before</em> it expires while everyone else still gets instant cached hits!</li>
</ol>`,
      mendixComparison: {
        inMendix: "When a shared Mendix reference cache expires, 500 concurrent user sessions can trigger 500 identical heavy OQL/REST calls simultaneously. Wrapping cache refreshes in a Single-Flight mutex/promise map collapses 500 backend hits down to 1.",
        inFullStack: "Combine Node <code>singleflight</code> in-process coalescing (and/or Redis <code>SET lock NX EX</code> distributed leases) with XFetch probabilistic early refresh + TTL jitter.",
        mentalBridge: "Single-Flight is carpooling to the database: if 500 people all want the same coffee from the kitchen right now, send 1 person and hand everyone a cup when they return."
      },
      realtimeExample: {
        title: "Node Single-Flight Coalescing + XFetch Probabilistic Refresh",
        scenario: "<strong>NexusTrade</strong> protects its expensive portfolio risk leaderboard against 5,000-RPS thundering herds on cache expiration.",
        code: `const inFlight = new Map();

async function getWithSingleFlightAndXFetch(key, ttlSec, beta, fetchFromDb) {
  const raw = await redis.get(key);
  if (raw) {
    const { val, expMs, deltaMs } = JSON.parse(raw);
    const now = Date.now();
    // XFetch check: probabilistically refresh early before hard expiry!
    const shouldRefreshEarly = now - deltaMs * beta * Math.log(Math.random()) >= expMs;
    if (!shouldRefreshEarly) return val;
  }

  // Coalesce concurrent misses on this key onto ONE in-flight DB promise
  if (!inFlight.has(key)) {
    const p = (async () => {
      const t0 = Date.now();
      const val = await fetchFromDb();
      const deltaMs = Math.max(1, Date.now() - t0);
      await redis.set(key, JSON.stringify({ val, expMs: Date.now() + ttlSec * 1000, deltaMs }), { EX: ttlSec });
      return val;
    })().finally(() => inFlight.delete(key));
    inFlight.set(key, p);
  }
  return inFlight.get(key);
}`,
        walkthrough: "Notice two wins: (1) <code>Math.log(Math.random())</code> is negative, so as <code>now</code> nears <code>expMs</code>, expensive queries (large <code>deltaMs</code>) refresh slightly earlier with zero coordination overhead; (2) <code>inFlight</code> guarantees simultaneous misses collapse into 1 DB call."
      },
      interviewQuestions: [
        {
          targetFirms: "Cloudflare, Meta, Discord, Netflix",
          question: "Explain three complementary techniques to prevent Cache Stampedes on hot keys in production.",
          whatInterviewerExpects: "(1) Single-Flight / Mutex Lock coalescing concurrent misses per key, (2) Probabilistic Early Expiration (XFetch) + TTL jittering, and (3) Stale-While-Revalidate serving slightly stale values during async refresh.",
          trapToAvoid: "Relying only on random TTL jitter (jitter spreads multiple keys apart, NOT 10,000 concurrent reads hitting a single key!).",
          modelAnswer: "<p>TTL jitter prevents synchronized expiration across <em>different</em> keys, but does nothing when 10,000 concurrent readers hit one expired viral key. For single-key hot spots, combine: (1) <strong>Single-Flight / Distributed Lock</strong> so only 1 caller queries Postgres while concurrent callers wait on the shared promise; (2) <strong>XFetch Probabilistic Early Refresh</strong> so one worker refreshes slightly before hard expiration; and (3) <strong>Stale-While-Revalidate</strong> serving warm cached data asynchronously.</p>"
        },
        {
          targetFirms: "Stripe, Uber, Google",
          question: "In a multi-pod Kubernetes cluster, if you only use an in-memory Node <code>inFlight</code> Map, how many DB queries fire when a hot key expires across 100 pods? How do you coordinate across pods?",
          whatInterviewerExpects: "In-process single-flight still allows 1 DB query per pod (100 DB hits). Cross-pod coalescing uses a short-TTL Redis distributed lease (<code>SET lock:key val NX PX 2000</code>) or consistent-hash routing to a specific pod.",
          trapToAvoid: "Claiming an in-process JavaScript Map stops stampedes across 100 separate Node servers.",
          modelAnswer: "<p>Per-process <code>singleflight</code> cuts 10,000 requests down to 1 per pod (100 DB calls across 100 pods). To collapse across the entire fleet, combine local single-flight with a short-lived Redis lease (<code>SET lock:k $id NX PX 2000</code>): one winning pod refreshes Postgres while losing pods either sleep briefly and re-read Redis, or serve a slightly stale value (Stale-While-Revalidate) from a soft-TTL wrapper.</p>"
        }
      ],
      problemStatement: `<p>Implement <code>coalesceCacheStampede(requests, cacheState, dbFetchDurationMs)</code> simulating deterministic single-flight request coalescing + XFetch early expiration.</p>
<ul>
  <li><code>requests</code>: sorted by <code>arrivedAtMs</code>, each <code>{ id: string, key: string, arrivedAtMs: number, randUniform: number }</code> where <code>randUniform</code> is in <code>(0, 1]</code>.</li>
  <li><code>cacheState</code>: <code>{ [key]: { value: any, expiresAtMs: number, deltaMs: number } }</code> (initial cache entries; <code>deltaMs</code> is last compute time).</li>
  <li>Single-flight rule: track <code>inFlight[key] = { completesAtMs }</code>.
    <ul>
      <li>If an in-flight DB fetch exists for <code>key</code> with <code>arrivedAtMs &lt; inFlight[key].completesAtMs</code>: the request <strong>coalesces</strong> onto that single flight (<code>mode: 'COALESCED'</code>, zero new DB fetch!).</li>
      <li>Otherwise check cache entry: if missing OR <code>arrivedAtMs &gt;= entry.expiresAtMs</code>, it's a <strong>MISS</strong> → launch 1 DB fetch (<code>completesAtMs = arrivedAtMs + dbFetchDurationMs</code>, update <code>expiresAtMs = completesAtMs + 1000</code>, <code>mode: 'DB_MISS_FETCH'</code>).</li>
      <li>Else check XFetch early refresh formula: <code>shouldRefresh = (arrivedAtMs - entry.deltaMs * Math.log(req.randUniform)) &gt;= entry.expiresAtMs</code>. Notice <code>-Math.log(rand) &gt;= 0</code>! If true, trigger background refresh (<code>completesAtMs = arrivedAtMs + dbFetchDurationMs</code>, update <code>expiresAtMs = completesAtMs + 1000</code>, <code>mode: 'XFETCH_EARLY_REFRESH'</code>).</li>
      <li>Otherwise it's a normal cache hit (<code>mode: 'CACHE_HIT'</code>).</li>
    </ul>
  </li>
</ul>
<p>Return <code>{ totalDbFetches, coalescedCount, outcomes }</code> where each outcome is <code>{ id, key, mode }</code>.</p>`,
      functionName: 'coalesceCacheStampede',
      starterCode: `/**
 * @param {Array<{id: string, key: string, arrivedAtMs: number, randUniform: number}>} requests
 * @param {Object} cacheState
 * @param {number} dbFetchDurationMs
 */
function coalesceCacheStampede(requests, cacheState, dbFetchDurationMs) {
  // Implement Single-Flight coalescing + XFetch probabilistic early expiration
}`,
      referenceSolution: `function coalesceCacheStampede(requests, cacheState, dbFetchDurationMs) {
  const cache = {};
  for (const k of Object.keys(cacheState)) {
    cache[k] = { ...cacheState[k] };
  }
  const inFlight = {};
  let totalDbFetches = 0;
  let coalescedCount = 0;
  const outcomes = [];

  for (const req of requests) {
    const flight = inFlight[req.key];
    if (flight && req.arrivedAtMs < flight.completesAtMs) {
      coalescedCount++;
      outcomes.push({ id: req.id, key: req.key, mode: 'COALESCED' });
      continue;
    }

    const entry = cache[req.key];
    if (!entry || req.arrivedAtMs >= entry.expiresAtMs) {
      totalDbFetches++;
      const completesAtMs = req.arrivedAtMs + dbFetchDurationMs;
      inFlight[req.key] = { completesAtMs };
      cache[req.key] = {
        value: 'refreshed',
        expiresAtMs: completesAtMs + 1000,
        deltaMs: dbFetchDurationMs
      };
      outcomes.push({ id: req.id, key: req.key, mode: 'DB_MISS_FETCH' });
      continue;
    }

    const xfetchTrigger = req.arrivedAtMs - entry.deltaMs * Math.log(req.randUniform);
    if (xfetchTrigger >= entry.expiresAtMs) {
      totalDbFetches++;
      const completesAtMs = req.arrivedAtMs + dbFetchDurationMs;
      inFlight[req.key] = { completesAtMs };
      cache[req.key] = {
        value: 'refreshed',
        expiresAtMs: completesAtMs + 1000,
        deltaMs: dbFetchDurationMs
      };
      outcomes.push({ id: req.id, key: req.key, mode: 'XFETCH_EARLY_REFRESH' });
    } else {
      outcomes.push({ id: req.id, key: req.key, mode: 'CACHE_HIT' });
    }
  }

  return { totalDbFetches, coalescedCount, outcomes };
}`,
      hints: [
        'Check <code>inFlight[req.key]</code> first so concurrent requests arriving during <code>[start, start + dbFetchDurationMs)</code> coalesce cleanly.',
        'Remember <code>Math.log(randUniform)</code> is negative for <code>0 < randUniform < 1</code>, so subtracting <code>entry.deltaMs * Math.log(randUniform)</code> <em>adds</em> a non-negative lookahead window!'
      ],
      tests: [
        {
          description: 'Coalesces simultaneous thundering-herd misses into 1 DB fetch',
          input: [
            [
              { id: 'r1', key: 'hot', arrivedAtMs: 1000, randUniform: 0.5 },
              { id: 'r2', key: 'hot', arrivedAtMs: 1010, randUniform: 0.5 },
              { id: 'r3', key: 'hot', arrivedAtMs: 1020, randUniform: 0.5 }
            ],
            { hot: { value: 'v1', expiresAtMs: 1000, deltaMs: 50 } },
            50
          ],
          expected: {
            totalDbFetches: 1,
            coalescedCount: 2,
            outcomes: [
              { id: 'r1', key: 'hot', mode: 'DB_MISS_FETCH' },
              { id: 'r2', key: 'hot', mode: 'COALESCED' },
              { id: 'r3', key: 'hot', mode: 'COALESCED' }
            ]
          }
        },
        {
          description: 'Triggers XFetch early refresh before hard expiry when randUniform is tiny',
          input: [
            [
              { id: 'r1', key: 'fx', arrivedAtMs: 900, randUniform: 0.9 },
              { id: 'r2', key: 'fx', arrivedAtMs: 950, randUniform: 0.01 }
            ],
            { fx: { value: 'v1', expiresAtMs: 1000, deltaMs: 50 } },
            50
          ],
          expected: {
            totalDbFetches: 1,
            coalescedCount: 0,
            outcomes: [
              { id: 'r1', key: 'fx', mode: 'CACHE_HIT' },
              { id: 'r2', key: 'fx', mode: 'XFETCH_EARLY_REFRESH' }
            ]
          }
        },
        {
          description: 'Serves cache hit cleanly when randUniform = 1 (zero lookahead)',
          input: [
            [{ id: 'r1', key: 'k', arrivedAtMs: 500, randUniform: 1 }],
            { k: { value: 'v1', expiresAtMs: 1000, deltaMs: 50 } },
            50
          ],
          expected: {
            totalDbFetches: 0,
            coalescedCount: 0,
            outcomes: [{ id: 'r1', key: 'k', mode: 'CACHE_HIT' }]
          }
        }
      ]
    },
    {
      id: 'storage-40',
      title: 'Redis ZSET Sliding Window Rate Limiter',
      tier: 'Tier 5: Redis Caching Internals & Distributed Caching Patterns',
      difficulty: 'Intermediate',
      xp: 175,
      conceptExplanation: `<h4>Exact Sliding Window Rate Limiting With Redis Sorted Sets (<code>ZSET</code>)</h4>
<p>Fixed-window counters (<code>INCR user:1:minute</code>) suffer from the <strong>2x Boundary Burst Bug</strong>: an attacker can send 100 requests at <code>00:59.9</code> and another 100 at <code>01:00.1</code>—200 requests in 200ms!</p>
<p>A <strong>Redis Sorted Set (ZSET)</strong> (implemented internally as a Hash Table + <strong>Skip List</strong> for <code>O(log N)</code> range operations) solves this atomically inside a Lua script:</p>
<ol>
  <li><code>ZREMRANGEBYSCORE key -inf (now - windowMs)</code>: Prune timestamps older than the sliding window.</li>
  <li><code>ZCARD key</code>: Count surviving requests in the active window.</li>
  <li>If <code>count &lt; limit</code>, call <code>ZADD key now memberId</code> and allow; else reject with <code>429 Too Many Requests</code>!</li>
</ol>`,
      mendixRosetta: {
        title: 'Mendix Equivalent: API Gateway Rate Limiting Protecting Microflow Endpoints',
        explanation: 'Exposing Published REST Services directly without Redis ZSET sliding-window limits lets burst traffic exhaust Mendix runtime worker threads. Placing a Redis Lua ZSET limiter at the gateway protects backend pools smoothly.'
      },
      interviewQuestion: {
        targetFirms: 'Stripe, Cloudflare, Uber, Razorpay',
        question: 'Why must a Redis ZSET sliding window rate limiter run inside a Lua script (or Redis Function), and what underlying data structures back Redis ZSETs?',
        whatInterviewerExpects: 'Lua executes atomically on Redis\'s single-threaded command loop (eliminating TOCTOU race between ZCARD and ZADD); ZSETs combine a dict hash table + skip list (or listpack for small sets) for O(log N) range pruning.',
        trapToAvoid: 'Using separate Redis network round-trips (`ZREMRANGEBYSCORE` -> `ZCARD` -> `ZADD`) without Lua/MULTI, or using timestamp alone as ZSET member (collides on same-millisecond requests!).',
        modelAnswer: '<p>Executing <code>ZREMRANGEBYSCORE</code>, <code>ZCARD</code>, and <code>ZADD</code> as separate client calls allows concurrent requests to race past <code>ZCARD</code> before any <code>ZADD</code> runs (TOCTOU). Wrapping them in a <strong>Lua script</strong> executes them atomically in Redis\'s single-threaded engine. Also, each ZSET member must include a unique nonce (<code>nowMs + ":" + reqId</code>) rather than just <code>nowMs</code> so two requests in the same millisecond do not overwrite each other. Internally, Redis backs ZSETs with a hash table + <strong>Skip List</strong> (or compact <code>listpack</code> below <code>zset-max-listpack-entries</code>).</p>'
      },
      beginnerGuide: `<h4>Why Fixed-Window Rate Limiters Allow 2x Traffic Bursts</h4>
<p>Suppose your API limits traders to <strong>100 requests per minute</strong>. A beginner implements this with Redis <code>INCR ratelimit:user1:12:01</code>. Look how easily an attacker breaks it:</p>
<p>They fire 100 requests at <code>12:01:59.9</code> and another 100 requests at <code>12:02:00.1</code>. Both minutes stayed under 100, yet your server just got slammed with <strong>200 requests in 200 milliseconds</strong>!</p>
<h4>Exact Sliding Window With Redis Sorted Sets (<code>ZSET</code>)</h4>
<p>A Redis <code>ZSET</code> (backed internally by a Hash Table + <strong>Skip List</strong>) stores members sorted by numeric timestamp score! Inside an atomic <strong>Lua script</strong>:</p>
<ol>
  <li><code>ZREMRANGEBYSCORE key -inf (now - windowMs)</code>: Delete every request older than 60 seconds ago.</li>
  <li><code>ZCARD key</code>: Count how many requests remain inside the rolling 60-second window.</li>
  <li>If <code>count &lt; limit</code>, call <code>ZADD key now (now + ":" + uniqueId)</code> and set <code>PEXPIRE</code> so idle keys auto-clean! Otherwise return <code>429 Too Many Requests</code>!</li>
</ol>`,
      mendixComparison: {
        inMendix: "Exposing Mendix Published REST services directly without edge rate-limiting leaves Mendix Runtime thread pools vulnerable to burst abuse. Putting a Redis Lua ZSET sliding-window limiter at the API Gateway enforces fair rolling limits in sub-milliseconds.",
        inFullStack: "In Redis + Node, execute <code>ZREMRANGEBYSCORE</code> + <code>ZCARD</code> + <code>ZADD</code> inside one atomic Redis Lua script with unique member IDs (never raw timestamp strings, which overwrite on same-millisecond requests!).",
        mentalBridge: "A fixed window resets a bucket every minute on the clock; a ZSET sliding window is a rolling 60-second conveyor belt dropping old timestamps off the back continuously."
      },
      realtimeExample: {
        title: "Atomic Redis Lua ZSET Sliding Window Rate Limiter",
        scenario: "<strong>NexusTrade</strong> enforces a strict 100 orders / 10 seconds sliding limit per API key without 2x boundary bursts or TOCTOU race conditions.",
        code: `-- Atomic Redis Lua Script (runs single-threaded with zero TOCTOU race!)
local key = KEYS[1]
local now = tonumber(ARGV[1])
local window = tonumber(ARGV[2])
local limit = tonumber(ARGV[3])
local member = ARGV[4] -- Unique: now .. ":" .. uuid

redis.call('ZREMRANGEBYSCORE', key, '-inf', now - window)
local count = redis.call('ZCARD', key)
if count >= limit then
  return {0, count} -- Denied (429)
end

redis.call('ZADD', key, now, member)
redis.call('PEXPIRE', key, window)
return {1, count + 1} -- Allowed`,
        walkthrough: "Notice <code>ARGV[4]</code> is <code>now + \":\" + uuid</code>: if two requests arrive in the exact same millisecond, storing bare <code>now</code> as the ZSET member would overwrite the first entry and miscount! And running via <code>EVALSHA</code> guarantees atomicity."
      },
      interviewQuestions: [
        {
          targetFirms: "Stripe, Cloudflare, Uber, Razorpay",
          question: "Why must a Redis ZSET sliding window rate limiter run inside a Lua script (or Redis Function), and what underlying data structures back Redis ZSETs?",
          whatInterviewerExpects: "Lua executes atomically on Redis's single-threaded command loop (eliminating TOCTOU race between ZCARD and ZADD); ZSETs combine a dict hash table + skip list (or listpack for small sets) for O(log N) range pruning.",
          trapToAvoid: "Using separate Redis network round-trips (`ZREMRANGEBYSCORE` -> `ZCARD` -> `ZADD`) without Lua/MULTI, or using timestamp alone as ZSET member (collides on same-millisecond requests!).",
          modelAnswer: "<p>Executing <code>ZREMRANGEBYSCORE</code>, <code>ZCARD</code>, and <code>ZADD</code> as separate client calls allows concurrent requests to race past <code>ZCARD</code> before any <code>ZADD</code> runs (TOCTOU). Wrapping them in a <strong>Lua script</strong> executes them atomically in Redis's single-threaded engine. Also, each ZSET member must include a unique nonce (<code>nowMs + \":\" + reqId</code>) rather than just <code>nowMs</code> so two requests in the same millisecond do not overwrite each other. Internally, Redis backs ZSETs with a hash table + <strong>Skip List</strong> (or compact <code>listpack</code> below <code>zset-max-listpack-entries</code>).</p>"
        },
        {
          targetFirms: "Cloudflare, Discord, Shopify",
          question: "What is the memory drawback of a ZSET sliding-window rate limiter at very high limits (e.g., 1,000,000 req/min per tenant), and what algorithm replaces it?",
          whatInterviewerExpects: "ZSET stores one entry per allowed request (<code>O(limit)</code> RAM per tenant)! At huge limits, switch to **Sliding Window Counter** (weighted interpolation of current + previous fixed bucket = <code>O(1)</code> RAM) or **Token Bucket / GCRA** (2 integers per key in Lua).",
          trapToAvoid: "Using Redis ZSETs to store 1 million individual request timestamps per customer.",
          modelAnswer: "<p>A ZSET stores every individual request inside the window—so a 1M req/min limit per tenant eats tens of megabytes of Redis RAM per key! For ultra-high limits, use a <strong>Sliding Window Counter</strong> (weighted average of previous and current minute counters) or a Lua <strong>Token Bucket / GCRA</strong>, which stores just two numbers (<code>tokens</code> and <code>last_refill_ms</code>) in <code>O(1)</code> constant memory.</p>"
        }
      ],
      problemStatement: `<p>Implement <code>processSlidingWindowZset(incomingRequests, windowMs, limit)</code> simulating atomic Redis ZSET rate limiting.</p>
<ul>
  <li><code>incomingRequests</code>: array of <code>{ reqId: string, timestampMs: number }</code> in chronological arrival order.</li>
  <li>For each request at <code>t = timestampMs</code>:
    <ol>
      <li>Prune all entries from ZSET whose <code>score &lt;= t - windowMs</code> (strictly older than or at the boundary <code>t - windowMs</code> so window is <code>(t - windowMs, t]</code>).</li>
      <li>If surviving ZSET size <code>&lt; limit</code>: add <code>{ score: t, member: reqId }</code>, mark <code>allowed: true</code>.</li>
      <li>Else mark <code>allowed: false</code> (do NOT add rejected request to ZSET!).</li>
    </ol>
  </li>
</ul>
<p>Return <code>{ results: Array&lt;{ reqId, allowed, activeCountInWindow }&gt;, remainingZsetMembers: string[] }</code>.</p>`,
      functionName: 'processSlidingWindowZset',
      starterCode: `/**
 * @param {Array<{reqId: string, timestampMs: number}>} incomingRequests
 * @param {number} windowMs
 * @param {number} limit
 */
function processSlidingWindowZset(incomingRequests, windowMs, limit) {
  // Implement Redis ZSET sliding-window rate limiter (ZREMRANGEBYSCORE + ZCARD + ZADD)
}`,
      referenceSolution: `function processSlidingWindowZset(incomingRequests, windowMs, limit) {
  let zset = []; // { score, member }
  const results = [];

  for (const req of incomingRequests) {
    const cutoff = req.timestampMs - windowMs;
    zset = zset.filter(item => item.score > cutoff);

    if (zset.length < limit) {
      zset.push({ score: req.timestampMs, member: req.reqId });
      results.push({
        reqId: req.reqId,
        allowed: true,
        activeCountInWindow: zset.length
      });
    } else {
      results.push({
        reqId: req.reqId,
        allowed: false,
        activeCountInWindow: zset.length
      });
    }
  }

  return {
    results,
    remainingZsetMembers: zset.map(z => z.member)
  };
}`,
      hints: [
        'Evict entries with <code>score &lt;= timestampMs - windowMs</code> before checking <code>zset.length &lt; limit</code>.',
        'Do NOT insert rejected requests into the ZSET—otherwise blocked spammers would continuously extend their own lockout!'
      ],
      tests: [
        {
          description: 'Blocks burst exceeding limit within sliding window and admits once oldest expires',
          input: [
            [
              { reqId: 'r1', timestampMs: 100 },
              { reqId: 'r2', timestampMs: 100 },
              { reqId: 'r3', timestampMs: 500 },
              { reqId: 'r4', timestampMs: 1100 }
            ],
            1000,
            2
          ],
          expected: {
            results: [
              { reqId: 'r1', allowed: true, activeCountInWindow: 1 },
              { reqId: 'r2', allowed: true, activeCountInWindow: 2 },
              { reqId: 'r3', allowed: false, activeCountInWindow: 2 },
              { reqId: 'r4', allowed: true, activeCountInWindow: 1 }
            ],
            remainingZsetMembers: ['r4']
          }
        },
        {
          description: 'Preserves unique members sharing the exact same millisecond timestamp',
          input: [
            [
              { reqId: 'a', timestampMs: 500 },
              { reqId: 'b', timestampMs: 500 },
              { reqId: 'c', timestampMs: 500 }
            ],
            1000,
            3
          ],
          expected: {
            results: [
              { reqId: 'a', allowed: true, activeCountInWindow: 1 },
              { reqId: 'b', allowed: true, activeCountInWindow: 2 },
              { reqId: 'c', allowed: true, activeCountInWindow: 3 }
            ],
            remainingZsetMembers: ['a', 'b', 'c']
          }
        },
        {
          description: 'Rejects all requests cleanly when limit is 0',
          input: [[{ reqId: 'x', timestampMs: 10 }], 1000, 0],
          expected: {
            results: [{ reqId: 'x', allowed: false, activeCountInWindow: 0 }],
            remainingZsetMembers: []
          }
        }
      ]
    },
    {
      id: 'storage-41',
      title: 'Redis Streams Consumer Group (`XREADGROUP`, PEL, `XACK`)',
      tier: 'Tier 5: Redis Caching Internals & Distributed Caching Patterns',
      difficulty: 'Hard',
      xp: 200,
      conceptExplanation: `<h4>Reliable At-Least-Once Messaging With Redis Streams &amp; PEL</h4>
<p>Unlike Redis Pub/Sub (fire-and-forget—offline subscribers lose messages permanently!), <strong>Redis Streams</strong> persist an append-only log with <strong>Consumer Groups</strong>:</p>
<ul>
  <li><code>XREADGROUP</code> delivers each unread message to exactly one consumer in the group AND places it into that consumer's <strong>Pending Entries List (PEL)</strong>.</li>
  <li>Only after the consumer finishes processing and sends <code>XACK id</code> is the message removed from the PEL.</li>
  <li>If a worker crashes mid-job, another healthy worker runs <code>XAUTOCLAIM</code> / <code>XCLAIM</code> after <code>minIdleMs</code> to rescue unacknowledged PEL messages!</li>
</ul>`,
      mendixRosetta: {
        title: 'Mendix Equivalent: Persistent Task Queue vs Ephemeral Event Fire-and-Forget',
        explanation: 'Mendix Process Queue / Task Queue persists in-flight jobs until marked Complete. Redis Streams PEL + XACK + XAUTOCLAIM replicates that exact crash-resilient job handoff at sub-millisecond Redis speed.'
      },
      interviewQuestion: {
        targetFirms: 'DoorDash, Discord, Uber, Twitter',
        question: 'Why does Redis Pub/Sub lose messages during worker restarts, and how do Redis Streams PEL + XAUTOCLAIM solve it?',
        whatInterviewerExpects: 'Pub/Sub is stateless fan-out with no persistence or ack tracking; Streams store an append-only radix-tree log, track delivered-but-unacked messages in the Pending Entries List (PEL), and allow healthy consumers to reclaim crashed workers\' PEL entries via XAUTOCLAIM.',
        trapToAvoid: 'Confusing Redis Streams with Redis Lists (`BLPOP`), which drop messages permanently the moment a worker pops and crashes.',
        modelAnswer: '<p>Redis Pub/Sub drops messages whenever a subscriber disconnects, and <code>BLPOP</code> removes the item on read so a worker crash loses the job forever. Redis Streams retain the log and track each delivered message inside the group\'s <strong>Pending Entries List (PEL)</strong> until explicit <code>XACK</code>. If a consumer dies, survivors inspect <code>XPENDING</code> and invoke <code>XAUTOCLAIM</code> for entries idle beyond <code>minIdleMs</code>, guaranteeing zero lost jobs.</p>'
      },
      beginnerGuide: `<h4>Why Redis Pub/Sub &amp; <code>BLPOP</code> Lose Jobs (And Redis Streams Fixes It)</h4>
<p>Beginners often build background worker queues with Redis <code>PUBLISH/SUBSCRIBE</code> or <code>BLPOP</code>. Here is what breaks in production:</p>
<ul>
  <li><strong>Redis Pub/Sub:</strong> Pure fire-and-forget! If a worker restarts for 3 seconds while messages arrive, those messages evaporate forever.</li>
  <li><strong>Redis Lists (<code>LPUSH / BLPOP</code>):</strong> The instant Worker 1 pops a job off the list, it is deleted from Redis. If Worker 1 crashes 10ms later before finishing, that job is gone forever!</li>
</ul>
<h4>How Redis Streams Consumer Groups Guarantee Zero Lost Jobs</h4>
<ol>
  <li><strong>Persistent Append-Only Log (<code>XADD</code>):</strong> Events stay durably stored in the stream (bounded via <code>MAXLEN ~</code>).</li>
  <li><strong>Consumer Group &amp; Pending Entries List (PEL):</strong> Calling <code>XREADGROUP</code> hands each message to one worker AND moves its ID into that worker's <strong>PEL</strong> (an "in-flight unacknowledged" ledger).</li>
  <li><strong>Explicit Ack (<code>XACK</code>) &amp; Crash Rescue (<code>XAUTOCLAIM</code>):</strong> Only when the worker finishes safely does it send <code>XACK</code> to remove the ID from PEL. If a worker dies mid-job, another survivor calls <code>XAUTOCLAIM</code> to rescue any PEL entries idle past <code>minIdleMs</code>!</li>
</ol>`,
      mendixComparison: {
        inMendix: "Mendix Process Queue / Task Queue persists in-flight jobs in the database until marked Complete, automatically surviving pod crashes. Redis Streams (<code>XREADGROUP</code> + <code>PEL</code> + <code>XACK</code> + <code>XAUTOCLAIM</code>) brings that exact crash-resilient task handoff to sub-millisecond Redis speeds.",
        inFullStack: "In Node + Redis, replace ephemeral Pub/Sub with Redis Streams Consumer Groups (<code>XREADGROUP</code>, <code>XACK</code>, <code>XAUTOCLAIM</code>) plus idempotent consumer handlers.",
        mentalBridge: "Pub/Sub is shouting into a room (if you stepped out, you missed it); Redis Streams is a numbered clipboard (<code>PEL</code>) where your name stays checked out until you sign <code>XACK</code>."
      },
      realtimeExample: {
        title: "Crash-Resilient Redis Streams Worker Loop With XAUTOCLAIM",
        scenario: "<strong>NexusTrade</strong> processes trade confirmation webhooks via a Redis Streams consumer group so worker pod restarts never drop an alert.",
        code: `// 1. Rescue orphaned jobs from dead workers idle > 30s
const [, claimed] = await redis.xAutoClaim(
  'stream:trade_events', 'settlement-workers', workerId, 30000, '0-0', { COUNT: 10 }
);

// 2. Otherwise read new unread messages ('>') into this worker's PEL
const fresh = await redis.xReadGroup(
  'settlement-workers', workerId,
  [{ key: 'stream:trade_events', id: '>' }],
  { COUNT: 10, BLOCK: 2000 }
);

// 3. Process idempotently, then XACK to clear from PEL
for (const msg of [...claimed, ...(fresh?.[0]?.messages || [])]) {
  await deliverWebhookIdempotently(msg.id, msg.message);
  await redis.xAck('stream:trade_events', 'settlement-workers', msg.id);
}`,
        walkthrough: "Notice the two-phase loop: first rescue crashed peers' stale PEL entries via <code>xAutoClaim</code>, then pull fresh <code>'&gt;'</code> entries—and only call <code>xAck</code> <em>after</em> processing commits cleanly."
      },
      interviewQuestions: [
        {
          targetFirms: "DoorDash, Discord, Uber, Twitter",
          question: "Why does Redis Pub/Sub lose messages during worker restarts, and how do Redis Streams PEL + XAUTOCLAIM solve it?",
          whatInterviewerExpects: "Pub/Sub is stateless fan-out with no persistence or ack tracking; Streams store an append-only radix-tree log, track delivered-but-unacked messages in the Pending Entries List (PEL), and allow healthy consumers to reclaim crashed workers' PEL entries via XAUTOCLAIM.",
          trapToAvoid: "Confusing Redis Streams with Redis Lists (`BLPOP`), which drop messages permanently the moment a worker pops and crashes.",
          modelAnswer: "<p>Redis Pub/Sub drops messages whenever a subscriber disconnects, and <code>BLPOP</code> removes the item on read so a worker crash loses the job forever. Redis Streams retain the log and track each delivered message inside the group's <strong>Pending Entries List (PEL)</strong> until explicit <code>XACK</code>. If a consumer dies, survivors inspect <code>XPENDING</code> and invoke <code>XAUTOCLAIM</code> for entries idle beyond <code>minIdleMs</code>, guaranteeing zero lost jobs.</p>"
        },
        {
          targetFirms: "Shopify, Confluent, Stripe",
          question: "What is a \"Poison Pill\" message in Redis Streams, and how do you prevent it from looping forever via <code>XAUTOCLAIM</code>?",
          whatInterviewerExpects: "A malformed message that crashes every worker that claims it accumulates high delivery counts in <code>XPENDING</code>; inspect the PEL delivery counter (<code>deliveryCount > maxRetries</code>), move it to a Dead-Letter Stream (<code>DLQ</code>), and <code>XACK</code> the original entry.",
          trapToAvoid: "Letting <code>XAUTOCLAIM</code> blindly retry a crashing payload infinitely across all healthy workers.",
          modelAnswer: "<p>Every time a message is delivered or reclaimed, Redis increments its <code>timesDelivered</code> counter inside the PEL (visible via <code>XPENDING</code>). If a malformed poison-pill payload crashes workers repeatedly, check <code>deliveryCount &gt;= MAX_RETRIES</code> before processing: push it to a Dead-Letter Stream (<code>stream:trade_events:dlq</code>) for manual triage, then <code>XACK</code> the original ID so the consumer group stays healthy.</p>"
        }
      ],
      problemStatement: `<p>Implement <code>processStreamConsumerGroup(streamIds, commands)</code> simulating Redis Streams <code>XREADGROUP</code>, <code>XACK</code>, and <code>XAUTOCLAIM</code>.</p>
<ul>
  <li><code>streamIds</code>: ordered array of message IDs in stream (e.g. <code>['1-0', '2-0', '3-0']</code>).</li>
  <li><code>commands</code>:
    <ul>
      <li><code>{ cmd: 'XREADGROUP', consumer: string, count: number, atMs: number }</code>: delivers up to <code>count</code> next unread messages from the stream to <code>consumer</code>, adding each to PEL <code>{ id, consumer, deliveredAtMs: atMs }</code>.</li>
      <li><code>{ cmd: 'XACK', ids: string[] }</code>: removes matching message IDs from PEL.</li>
      <li><code>{ cmd: 'XAUTOCLAIM', consumer: string, minIdleMs: number, atMs: number }</code>: reclaims all PEL entries where <code>(atMs - entry.deliveredAtMs) &gt;= minIdleMs</code>, reassigning their <code>consumer</code> and updating <code>deliveredAtMs = atMs</code> (sorted by stream order).</li>
    </ul>
  </li>
</ul>
<p>Return <code>{ deliveries: Object<string, string[]>, reclaimedIds: string[], remainingPel: Array&lt;{ id, consumer, deliveredAtMs }&gt; }</code> where <code>deliveries[consumer]</code> tracks IDs delivered via <code>XREADGROUP</code> or reclaimed via <code>XAUTOCLAIM</code> in execution order.</p>`,
      functionName: 'processStreamConsumerGroup',
      starterCode: `/**
 * @param {string[]} streamIds
 * @param {Array<Object>} commands
 */
function processStreamConsumerGroup(streamIds, commands) {
  // Implement Redis Streams XREADGROUP + PEL + XACK + XAUTOCLAIM state machine
}`,
      referenceSolution: `function processStreamConsumerGroup(streamIds, commands) {
  let cursor = 0;
  const pel = new Map(); // id -> { id, consumer, deliveredAtMs }
  const deliveries = {};
  const reclaimedIds = [];

  function recordDelivery(consumer, id) {
    if (!deliveries[consumer]) deliveries[consumer] = [];
    deliveries[consumer].push(id);
  }

  for (const step of commands) {
    if (step.cmd === 'XREADGROUP') {
      const limit = Math.min(cursor + step.count, streamIds.length);
      while (cursor < limit) {
        const id = streamIds[cursor++];
        pel.set(id, { id, consumer: step.consumer, deliveredAtMs: step.atMs });
        recordDelivery(step.consumer, id);
      }
    } else if (step.cmd === 'XACK') {
      for (const id of step.ids || []) {
        pel.delete(id);
      }
    } else if (step.cmd === 'XAUTOCLAIM') {
      for (const id of streamIds) {
        const entry = pel.get(id);
        if (entry && (step.atMs - entry.deliveredAtMs) >= step.minIdleMs) {
          entry.consumer = step.consumer;
          entry.deliveredAtMs = step.atMs;
          reclaimedIds.push(id);
          recordDelivery(step.consumer, id);
        }
      }
    }
  }

  const remainingPel = [];
  for (const id of streamIds) {
    if (pel.has(id)) remainingPel.push({ ...pel.get(id) });
  }

  return { deliveries, reclaimedIds, remainingPel };
}`,
      hints: [
        'Maintain a global stream cursor advancing monotonically on <code>XREADGROUP</code> so two consumers in the same group never get the same fresh message.',
        'Iterate <code>streamIds</code> in order when running <code>XAUTOCLAIM</code> and assembling <code>remainingPel</code> so output ordering is deterministic.'
      ],
      tests: [
        {
          description: 'Rescues stalled worker message via XAUTOCLAIM while preserving acked completion',
          input: [
            ['1-0', '2-0', '3-0'],
            [
              { cmd: 'XREADGROUP', consumer: 'worker-A', count: 2, atMs: 100 },
              { cmd: 'XACK', ids: ['1-0'] },
              { cmd: 'XAUTOCLAIM', consumer: 'worker-B', minIdleMs: 500, atMs: 700 },
              { cmd: 'XREADGROUP', consumer: 'worker-B', count: 2, atMs: 710 },
              { cmd: 'XACK', ids: ['2-0'] }
            ]
          ],
          expected: {
            deliveries: {
              'worker-A': ['1-0', '2-0'],
              'worker-B': ['2-0', '3-0']
            },
            reclaimedIds: ['2-0'],
            remainingPel: [{ id: '3-0', consumer: 'worker-B', deliveredAtMs: 710 }]
          }
        },
        {
          description: 'Does not reclaim messages below minIdleMs threshold',
          input: [
            ['1-0'],
            [
              { cmd: 'XREADGROUP', consumer: 'w1', count: 1, atMs: 100 },
              { cmd: 'XAUTOCLAIM', consumer: 'w2', minIdleMs: 500, atMs: 400 }
            ]
          ],
          expected: {
            deliveries: { w1: ['1-0'] },
            reclaimedIds: [],
            remainingPel: [{ id: '1-0', consumer: 'w1', deliveredAtMs: 100 }]
          }
        },
        {
          description: 'Empties PEL completely when all messages are acknowledged',
          input: [
            ['1-0', '2-0'],
            [
              { cmd: 'XREADGROUP', consumer: 'w1', count: 5, atMs: 10 },
              { cmd: 'XACK', ids: ['1-0', '2-0'] }
            ]
          ],
          expected: {
            deliveries: { w1: ['1-0', '2-0'] },
            reclaimedIds: [],
            remainingPel: []
          }
        }
      ]
    },
    {
      id: 'storage-42',
      title: 'Distributed Lock Lease & Monotonic Fencing Token Guard',
      tier: 'Tier 5: Redis Caching Internals & Distributed Caching Patterns',
      difficulty: 'Hard',
      xp: 225,
      conceptExplanation: `<h4>Martin Kleppmann's Critique of Redlock: Why Leases Need Fencing Tokens</h4>
<p>Suppose Worker 1 acquires a distributed Redis lock with a 5-second TTL, then pauses for 8 seconds due to a JVM/V8 Garbage Collection stop-the-world pause or network delay. Meanwhile, the lock expires, Worker 2 acquires the lock, and writes to storage. Worker 1 wakes up, unaware its lock expired, and overwrites storage—corrupting data!</p>
<p><strong>Fencing Token Defense:</strong> The lock service issues a strictly monotonic integer <strong>Fencing Token</strong> on every grant (<code>token = 33</code>, then <code>34</code>). The storage server tracks the highest seen token per resource and <strong>rejects any stale write</strong> carrying a token <code>&lt; maxTokenSeen</code> (or <code>&lt;=</code> if single write per token—specifically strictly less than <code>maxToken</code> when each lease may issue multiple ordered writes with its token, or rejecting any token older than a newer active token!).</p>`,
      mendixRosetta: {
        title: 'Mendix Equivalent: Fencing Clustered Scheduled Events During Long GC Pauses',
        explanation: 'A Mendix cluster node experiencing a 15-second JVM GC pause after acquiring a Redis/DB lease can wake up and overwrite newer work. Passing a monotonic Fencing Token into the SQL UPDATE WHERE last_fencing_token <= $token makes stale writes harmlessly bounce.'
      },
      interviewQuestion: {
        targetFirms: 'Stripe, Uber, Google, Databricks',
        question: 'Why are Redis TTL-based distributed locks (`SET key val NX PX 5000`) alone insufficient for correctness during GC pauses, and how do Fencing Tokens fix it?',
        whatInterviewerExpects: 'Explaining process pause / clock skew race after TTL expiration, and how storage-side monotonic fencing token validation (`token >= highestTokenSeen`) enforces linearizable safety even if two workers temporarily think they hold the lock.',
        trapToAvoid: 'Claiming Redlock across 5 Redis nodes eliminates the GC-pause stale-write race (it does NOT—only storage-validated fencing tokens do).',
        modelAnswer: '<p>Even with 5-node Redlock quorum, if Worker A pauses (GC stop-the-world or OS scheduling) longer than the lease TTL, Worker B validly acquires a new lock. When Worker A resumes, it still believes it holds the lock and sends a delayed write to PostgreSQL/S3. Adding a strictly increasing <strong>Fencing Token</strong> issued by the lock coordinator and checked atomically by the storage layer (<code>WHERE fencing_token &lt;= $incomingToken</code>, rejecting stale tokens <code>&lt; maxSeen</code>) forces Worker A\'s zombie write to fail safely.</p>'
      },
      beginnerGuide: `<h4>Why Even a Valid Distributed Lock Can Still Corrupt Your Database</h4>
<p>Suppose Worker 1 grabs a Redis distributed lock (<code>SET lock:acct1 tok1 NX PX 5000</code>) with a 5-second lease so only one worker edits Account #1. Right after getting the lock, Worker 1 hits an 8-second Java/Node Garbage Collection pause (or network hang)!</p>
<ol>
  <li>At second 5, the Redis lock expires!</li>
  <li>At second 6, Worker 2 validly acquires the lock and updates Account #1 in PostgreSQL.</li>
  <li>At second 8, Worker 1 wakes up from its pause, <em>thinks it still owns the lock</em>, and fires its stale write into PostgreSQL—overwriting Worker 2's newer data!</li>
</ol>
<h4>The Fencing Token Mental Model</h4>
<p>Redis alone cannot stop a zombie request already in flight! Instead, every time the lock service grants a lock, it issues a strictly increasing number called a <strong>Fencing Token</strong> (Lock #1 → token <code>33</code>, Lock #2 → token <code>34</code>). The database itself records <code>last_fencing_token</code> and executes writes with <code>WHERE last_fencing_token &lt;= $token</code> (rejecting any zombie token <code>&lt; maxSeen</code>)!</p>`,
      mendixComparison: {
        inMendix: "If a clustered Mendix JVM node acquires a scheduled-job lease and then stalls for 15 seconds during a full GC stop-the-world pause, it can wake up and overwrite newer work. Passing a monotonic <code>FencingToken</code> into the PostgreSQL <code>UPDATE ... WHERE last_token &lt;= $tok</code> guarantees stale zombie writes bounce harmlessly.",
        inFullStack: "Pair distributed leases (ZooKeeper/etcd/Postgres advisory/Redis <code>INCR</code> token) with storage-side monotonic fencing verification so correctness depends on the storage engine, never on synchronized wall clocks.",
        mentalBridge: "A lease TTL is like an expired hotel keycard that can't stop someone already inside the room; a Fencing Token is changing the door lock number at the front desk (storage) so old keys physically fail."
      },
      realtimeExample: {
        title: "Monotonic Fencing Token Issuance & PostgreSQL Guard",
        scenario: "<strong>NexusTrade</strong> ensures a paused settlement leader can never overwrite a newly elected leader's end-of-day clearing state.",
        code: `-- Atomic Redis Lua lock + monotonic fencing token (via INCR on separate counter)
-- Step 1: Lock service grants token = 42 to Worker A (expires in 5s)
-- Step 2: Worker A pauses 8s; lock expires; Worker B gets token = 43 and commits!

-- Step 3: Storage Engine (PostgreSQL) enforces monotonic fencing token guard:
UPDATE ledger_checkpoints
SET state_hash = $1,
    last_fencing_token = $2,
    updated_at = now()
WHERE resource_id = $3
  AND last_fencing_token <= $2; -- Zombie Worker A (token 42 < 43) gets rowCount = 0!`,
        walkthrough: "When Zombie Worker A finally sends <code>token = 42</code>, PostgreSQL already stored <code>last_fencing_token = 43</code> from Worker B. The <code>WHERE</code> clause evaluates to false (<code>rowCount === 0</code>), cleanly rejecting the stale write."
      },
      interviewQuestions: [
        {
          targetFirms: "Stripe, Uber, Google, Databricks",
          question: "Why are Redis TTL-based distributed locks (`SET key val NX PX 5000`) alone insufficient for correctness during GC pauses, and how do Fencing Tokens fix it?",
          whatInterviewerExpects: "Explaining process pause / clock skew race after TTL expiration, and how storage-side monotonic fencing token validation (`token >= highestTokenSeen`) enforces linearizable safety even if two workers temporarily think they hold the lock.",
          trapToAvoid: "Claiming Redlock across 5 Redis nodes eliminates the GC-pause stale-write race (it does NOT—only storage-validated fencing tokens do).",
          modelAnswer: "<p>Even with 5-node Redlock quorum, if Worker A pauses (GC stop-the-world or OS scheduling) longer than the lease TTL, Worker B validly acquires a new lock. When Worker A resumes, it still believes it holds the lock and sends a delayed write to PostgreSQL/S3. Adding a strictly increasing <strong>Fencing Token</strong> issued by the lock coordinator and checked atomically by the storage layer (<code>WHERE fencing_token &lt;= $incomingToken</code>, rejecting stale tokens <code>&lt; maxSeen</code>) forces Worker A's zombie write to fail safely.</p>"
        },
        {
          targetFirms: "Amazon, Cloudflare, etcd/Kubernetes",
          question: "When releasing a Redis distributed lock (<code>DEL lock:key</code>), what bug happens if a worker simply runs <code>redis.del(key)</code> after a slow job, and how do you fix it?",
          whatInterviewerExpects: "If Worker A's lock expired and Worker B now holds <code>lock:key</code>, Worker A blindly calling <code>DEL lock:key</code> deletes Worker B's active lock! Fix by storing a unique random owner value in <code>SET key $uuid NX PX 5000</code> and unlocking via an atomic Lua script that checks <code>GET key == $uuid</code> before <code>DEL</code>.",
          trapToAvoid: "Calling bare <code>DEL key</code> or running non-atomic <code>GET</code> followed by <code>DEL</code> in JS.",
          modelAnswer: "<p>If Worker A finishes late after its TTL expired, Worker B already holds <code>lock:key</code>. Running blind <code>DEL lock:key</code> deletes Worker B's lock and lets Worker C enter concurrently! Always set a unique owner token (<code>SET lock:k $ownerUuid NX PX 5000</code>) and release via a Redis Lua script: <code>if redis.call(\"get\", KEYS[1]) == ARGV[1] then return redis.call(\"del\", KEYS[1]) else return 0 end</code>.</p>"
        }
      ],
      problemStatement: `<p>Implement <code>validateFencedStorageWrites(writes, initialMaxToken)</code>.</p>
<ul>
  <li><code>writes</code>: array of <code>{ writeId: string, resourceId: string, fencingToken: number, payload: any }</code></li>
  <li><code>initialMaxToken</code>: <code>{ [resourceId]: number }</code> (default <code>0</code> if absent)</li>
</ul>
<p>For each write in order:</p>
<ul>
  <li>Look up <code>highest = maxTokens[resourceId] ?? 0</code>.</li>
  <li>If <code>write.fencingToken &lt; highest</code>, it is a zombie write from an expired lease → reject with <code>status: 'REJECTED_STALE_TOKEN'</code> (do NOT update storage or <code>maxTokens</code>).</li>
  <li>Otherwise accept write, set <code>maxTokens[resourceId] = write.fencingToken</code>, update <code>storage[resourceId] = write.payload</code>, and emit <code>status: 'ACCEPTED'</code>.</li>
</ul>
<p>Return <code>{ results: Array&lt;{ writeId, status, fencingToken }&gt;, maxTokens, storage }</code>.</p>`,
      functionName: 'validateFencedStorageWrites',
      starterCode: `/**
 * @param {Array<{writeId: string, resourceId: string, fencingToken: number, payload: any}>} writes
 * @param {Object<string, number>} initialMaxToken
 */
function validateFencedStorageWrites(writes, initialMaxToken) {
  // Implement storage-side monotonic Fencing Token validation
}`,
      referenceSolution: `function validateFencedStorageWrites(writes, initialMaxToken) {
  const maxTokens = { ...(initialMaxToken || {}) };
  const storage = {};
  const results = [];

  for (const w of writes) {
    const highest = maxTokens[w.resourceId] ?? 0;
    if (w.fencingToken < highest) {
      results.push({
        writeId: w.writeId,
        status: 'REJECTED_STALE_TOKEN',
        fencingToken: w.fencingToken
      });
    } else {
      maxTokens[w.resourceId] = w.fencingToken;
      storage[w.resourceId] = w.payload;
      results.push({
        writeId: w.writeId,
        status: 'ACCEPTED',
        fencingToken: w.fencingToken
      });
    }
  }

  return { results, maxTokens, storage };
}`,
      hints: [
        'Allow multiple writes under the <em>current</em> highest token (<code>w.fencingToken &gt;= highest</code>) while rejecting any strictly smaller token (<code>w.fencingToken &lt; highest</code>).',
        'Track <code>maxTokens</code> independently per <code>resourceId</code>.'
      ],
      tests: [
        {
          description: 'Blocks delayed zombie write from paused Worker 1 after Worker 2 advances token',
          input: [
            [
              { writeId: 'w1', resourceId: 'ledger-A', fencingToken: 34, payload: 'Worker2-Commit' },
              { writeId: 'w2', resourceId: 'ledger-A', fencingToken: 33, payload: 'Zombie-Worker1' }
            ],
            { 'ledger-A': 32 }
          ],
          expected: {
            results: [
              { writeId: 'w1', status: 'ACCEPTED', fencingToken: 34 },
              { writeId: 'w2', status: 'REJECTED_STALE_TOKEN', fencingToken: 33 }
            ],
            maxTokens: { 'ledger-A': 34 },
            storage: { 'ledger-A': 'Worker2-Commit' }
          }
        },
        {
          description: 'Permits multiple sequential writes under the same active fencing token',
          input: [
            [
              { writeId: 'w1', resourceId: 'res-1', fencingToken: 5, payload: 'step1' },
              { writeId: 'w2', resourceId: 'res-1', fencingToken: 5, payload: 'step2' }
            ],
            {}
          ],
          expected: {
            results: [
              { writeId: 'w1', status: 'ACCEPTED', fencingToken: 5 },
              { writeId: 'w2', status: 'ACCEPTED', fencingToken: 5 }
            ],
            maxTokens: { 'res-1': 5 },
            storage: { 'res-1': 'step2' }
          }
        },
        {
          description: 'Isolates fencing tokens independently per resourceId',
          input: [
            [
              { writeId: 'w1', resourceId: 'R1', fencingToken: 10, payload: 'a' },
              { writeId: 'w2', resourceId: 'R2', fencingToken: 1, payload: 'b' }
            ],
            {}
          ],
          expected: {
            results: [
              { writeId: 'w1', status: 'ACCEPTED', fencingToken: 10 },
              { writeId: 'w2', status: 'ACCEPTED', fencingToken: 1 }
            ],
            maxTokens: { R1: 10, R2: 1 },
            storage: { R1: 'a', R2: 'b' }
          }
        }
      ]
    },

    // =========================================================================
    // TIER 6: DISTRIBUTED STORAGE, SHARDING, REPLICATION & COMPLIANCE (Units 43-50)
    // =========================================================================
    {
      id: 'storage-43',
      title: 'Consistent Hashing Ring With Virtual Nodes',
      tier: 'Tier 6: Distributed Storage, Sharding, Replication & Compliance',
      difficulty: 'Expert',
      xp: 250,
      conceptExplanation: `<h4>Elastic Sharding Without Mass Key Rehashing</h4>
<p>With naive modular sharding (<code>hash(key) % N</code>), adding 1 shard node (from <code>N=4</code> to <code>N=5</code>) changes the destination of ~80% of all keys—causing an instant cache/database stampede!</p>
<p><strong>Consistent Hashing with Virtual Nodes (VNodes):</strong> Maps both shards and keys onto a $32$-bit ring $[0, 2^{32}-1]$. Each physical node registers <code>V</code> virtual tokens (<code>"nodeA#0"</code> .. <code>"nodeA#V-1"</code>) around the ring to guarantee balanced load distribution. A key maps clockwise to the first ring token <code>&gt;= hash(key)</code> (wrapping around to token <code>0</code> if past the largest token). Adding/removing a node only remaps $\approx 1/N$ of keys!</p>`,
      mendixRosetta: {
        title: 'Mendix Equivalent: Horizontal Partitioning Across Sharded PostgreSQL / Redis Clusters',
        explanation: 'As NexusTrade scales beyond one PostgreSQL/Redis server, routing tenant shards through a Consistent Hash Ring with Virtual Nodes lets you add storage nodes cleanly without reshuffling 80% of existing cached keys.'
      },
      interviewQuestion: {
        targetFirms: 'Amazon (Dynamo), Discord, Cassandra, Akamai',
        question: 'Why does Consistent Hashing require Virtual Nodes (VNodes), and how much data moves when adding 1 node to a cluster of N nodes?',
        whatInterviewerExpects: 'Without VNodes, few physical nodes create uneven arc lengths (hotspot skew) and doubling load onto one neighbor on node failure; VNodes balance arc variance and spread rebalancing evenly across all surviving nodes, moving only ~1/(N+1) keys.',
        trapToAvoid: 'Saying adding a node moves 0 keys or 50% of keys.',
        modelAnswer: '<p>With only 4 physical tokens on a 32-bit ring, random hashing creates wildly uneven shard sizes, and losing 1 node dumps 100% of its traffic onto a single clockwise neighbor. Assigning 100–200 <strong>Virtual Nodes</strong> per physical server smooths variance below 5% and distributes failover load across the entire fleet. Adding a new node to an <code>N</code>-node cluster moves only <code>~1/(N+1)</code> of total keys.</p>'
      },
      beginnerGuide: `<h4>Why Modulo Sharding (<code>hash(key) % N</code>) Causes Catastrophic Cache Meltdowns</h4>
<p>Suppose you shard 100 million Redis keys across 4 servers using <code>hash(key) % 4</code>. Server 5 arrives to help with traffic, so you change the formula to <code>hash(key) % 5</code>. What just happened? Almost <strong>80% of all 100 million keys</strong> now hash to a different server! Your cache hit rate plunges to ~20% overnight and floods PostgreSQL!</p>
<h4>Consistent Hashing + Virtual Nodes Mental Model</h4>
<ol>
  <li><strong>The 32-Bit Hash Ring:</strong> Imagine numbers <code>0</code> to <code>2^32 - 1</code> bent into a clock circle.</li>
  <li><strong>Virtual Nodes (VNodes):</strong> Instead of putting each physical server at just 1 spot (which creates lopsided gaps!), place 100–200 "virtual tokens" per server around the clock (<code>"shardA#0"</code>, <code>"shardA#1"</code>...).</li>
  <li><strong>Clockwise Lookup:</strong> Hash a user key onto the clock and walk clockwise until you hit the first server token (binary search in <code>O(log V)</code>).</li>
  <li><strong>Elastic Scaling:</strong> When you add Server 5, it only steals ~<code>1/5</code> of keys evenly from existing servers—leaving <strong>80% of cached keys untouched</strong>!</li>
</ol>`,
      mendixComparison: {
        inMendix: "When NexusTrade outgrows a single PostgreSQL or Redis server, partitioning tenant caches or DB shards via a Consistent Hashing Ring with Virtual Nodes lets you add/remove storage nodes smoothly without reshuffling 80% of existing keys.",
        inFullStack: "Used across Amazon Dynamo, Apache Cassandra, Redis Cluster hash slots (16,384 CRC16 slots = deterministic VNode equivalent), and distributed consistent-hash proxies (Twemproxy/Envoy).",
        mentalBridge: "Instead of renumbering every seat in a stadium when one row is added (<code>% N</code>), place servers along a clock dial so adding one server only takes small slices from its neighbors."
      },
      realtimeExample: {
        title: "Binary-Search Virtual Node Lookup on a 32-Bit Consistent Hash Ring",
        scenario: "<strong>NexusTrade</strong> routes 10M live market-quote keys across an elastic Redis shard pool where adding a 5th shard moves only ~20% of keys.",
        code: `// Ring entries sorted ascending by 32-bit FNV-1a / Murmur hash:
// ring = [{ hash: 104291, node: 'shard-a' }, { hash: 883920, node: 'shard-b' }, ...]

function lookupShard(ring, keyHash) {
  let lo = 0, hi = ring.length - 1, ans = 0; // Wrap around to index 0 if past max hash!
  while (lo <= hi) {
    const mid = (lo + hi) >>> 1;
    if (ring[mid].hash >= keyHash) {
      ans = mid;
      hi = mid - 1;
    } else {
      lo = mid + 1;
    }
  }
  return ring[ans].node;
}`,
        walkthrough: "Notice <code>ans = 0</code> default: if <code>keyHash</code> is larger than the greatest token on the clock, the clockwise walk wraps cleanly past <code>2^32 - 1</code> back to <code>ring[0]</code> in <code>O(log(Nodes * VNodes))</code>!"
      },
      interviewQuestions: [
        {
          targetFirms: "Amazon (Dynamo), Discord, Cassandra, Akamai",
          question: "Why does Consistent Hashing require Virtual Nodes (VNodes), and how much data moves when adding 1 node to a cluster of N nodes?",
          whatInterviewerExpects: "Without VNodes, few physical nodes create uneven arc lengths (hotspot skew) and doubling load onto one neighbor on node failure; VNodes balance arc variance and spread rebalancing evenly across all surviving nodes, moving only ~1/(N+1) keys.",
          trapToAvoid: "Saying adding a node moves 0 keys or 50% of keys.",
          modelAnswer: "<p>With only 4 physical tokens on a 32-bit ring, random hashing creates wildly uneven shard sizes, and losing 1 node dumps 100% of its traffic onto a single clockwise neighbor. Assigning 100–200 <strong>Virtual Nodes</strong> per physical server smooths variance below 5% and distributes failover load across the entire fleet. Adding a new node to an <code>N</code>-node cluster moves only <code>~1/(N+1)</code> of total keys.</p>"
        },
        {
          targetFirms: "Google (Maglev), Meta, Redis Labs",
          question: "How do you handle heterogeneous hardware (e.g., Shard A has 64GB RAM while Shard B has 128GB RAM) AND \"Celebrity Hot Keys\" on a Consistent Hash Ring?",
          whatInterviewerExpects: "Assign proportional Virtual Node counts (2x VNodes for 2x RAM nodes); for single hot keys (e.g., <code>AAPL</code> quote), Consistent Hashing still routes 100% of reads for <code>AAPL</code> to ONE node—requiring L1 local cache or salted sub-keys (<code>AAPL#0..7</code>) + Read Replicas.",
          trapToAvoid: "Assuming Virtual Nodes fix a single ultra-hot key hitting one node.",
          modelAnswer: "<p>For heterogeneous node capacities, weight each physical server's VNode count proportionally to its RAM/CPU (e.g., 100 VNodes vs 200 VNodes). However, note that Consistent Hashing maps each specific key to <em>one</em> owner—so a viral hot key like <code>AAPL</code> still hammers one shard! Fix hot keys via in-process L1 caching, salted key copies (<code>AAPL#0..3</code>), or shard read-replicas.</p>"
        }
      ],
      problemStatement: `<p>Implement <code>routeKeysConsistentHash(nodes, vnodesPerNode, keys)</code> using deterministic FNV-1a 32-bit hashing.</p>
<pre><code>function fnv1a32(str) {
  let h = 2166136261;
  for (let i = 0; i &lt; str.length; i++) h = Math.imul(h ^ str.charCodeAt(i), 16777619) &gt;&gt;&gt; 0;
  return h;
}</code></pre>
<ul>
  <li>For each node in <code>nodes</code> and <code>v = 0 .. vnodesPerNode - 1</code>, compute ring position <code>fnv1a32(node + '#' + v)</code>. Sort ring ascending by <code>position</code> (break exact hash ties by <code>node</code> string ascending).</li>
  <li>For each key in <code>keys</code>, compute <code>h = fnv1a32(key)</code> and binary-search clockwise for the first ring point with <code>position &gt;= h</code> (wrapping to index <code>0</code> if none).</li>
</ul>
<p>Return <code>{ ringSize: ring.length, assignments, distribution }</code> where <code>assignments</code> is <code>{ [key]: nodeId }</code> and <code>distribution</code> counts keys assigned per physical node (initialized to <code>0</code> for all input nodes).</p>`,
      functionName: 'routeKeysConsistentHash',
      starterCode: `/**
 * @param {string[]} nodes
 * @param {number} vnodesPerNode
 * @param {string[]} keys
 */
function routeKeysConsistentHash(nodes, vnodesPerNode, keys) {
  // Implement Consistent Hashing Ring with Binary Search + VNodes
}`,
      referenceSolution: `function routeKeysConsistentHash(nodes, vnodesPerNode, keys) {
  function fnv1a32(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) {
      h = Math.imul(h ^ str.charCodeAt(i), 16777619) >>> 0;
    }
    return h;
  }

  const ring = [];
  const distribution = {};
  for (const n of nodes) {
    distribution[n] = 0;
    for (let v = 0; v < vnodesPerNode; v++) {
      ring.push({ pos: fnv1a32(n + '#' + v), node: n });
    }
  }

  ring.sort((a, b) => (a.pos !== b.pos ? a.pos - b.pos : (a.node < b.node ? -1 : a.node > b.node ? 1 : 0)));

  const assignments = {};
  if (ring.length === 0) {
    return { ringSize: 0, assignments, distribution };
  }

  for (const k of keys) {
    const h = fnv1a32(k);
    let lo = 0;
    let hi = ring.length - 1;
    let targetIdx = 0;
    while (lo <= hi) {
      const mid = (lo + hi) >>> 1;
      if (ring[mid].pos >= h) {
        targetIdx = mid;
        hi = mid - 1;
      } else {
        lo = mid + 1;
      }
    }
    const chosen = ring[targetIdx].node;
    assignments[k] = chosen;
    distribution[chosen]++;
  }

  return { ringSize: ring.length, assignments, distribution };
}`,
      hints: [
        'Use binary search (lower bound <code>ring[mid].pos >= h</code>) initialized with fallback <code>targetIdx = 0</code> so hashes larger than the max ring token wrap around cleanly to index 0.',
        'Initialize <code>distribution[n] = 0</code> for every node upfront so unused nodes still appear with count <code>0</code>.'
      ],
      tests: [
        {
          description: 'Routes keys deterministically around VNode ring with binary search',
          input: [
            ['shard-a', 'shard-b', 'shard-c'],
            32,
            ['session:901', 'order:7742', 'ledger:883', 'quote:NSE:INFY', 'user:varun', 'cache:fx:USD']
          ],
          expected: {
            ringSize: 96,
            assignments: {
              'session:901': 'shard-c',
              'order:7742': 'shard-b',
              'ledger:883': 'shard-b',
              'quote:NSE:INFY': 'shard-a',
              'user:varun': 'shard-a',
              'cache:fx:USD': 'shard-a'
            },
            distribution: { 'shard-a': 3, 'shard-b': 2, 'shard-c': 1 }
          }
        },
        {
          description: 'Preserves consistent placement for 5 of 6 keys when adding shard-d',
          input: [
            ['shard-a', 'shard-b', 'shard-c', 'shard-d'],
            32,
            ['session:901', 'order:7742', 'ledger:883', 'quote:NSE:INFY', 'user:varun', 'cache:fx:USD']
          ],
          expected: {
            ringSize: 128,
            assignments: {
              'session:901': 'shard-c',
              'order:7742': 'shard-b',
              'ledger:883': 'shard-b',
              'quote:NSE:INFY': 'shard-a',
              'user:varun': 'shard-a',
              'cache:fx:USD': 'shard-d'
            },
            distribution: { 'shard-a': 2, 'shard-b': 2, 'shard-c': 1, 'shard-d': 1 }
          }
        },
        {
          description: 'Handles empty cluster gracefully',
          input: [[], 3, ['k1']],
          expected: { ringSize: 0, assignments: {}, distribution: {} }
        }
      ]
    },
    {
      id: 'storage-44',
      title: 'Dynamo Quorum Consistency (`W + R > N`) & Read Repair',
      tier: 'Tier 6: Distributed Storage, Sharding, Replication & Compliance',
      difficulty: 'Expert',
      xp: 250,
      conceptExplanation: `<h4>Tunable Consistency in Leaderless Replicated Stores</h4>
<p>In leaderless Dynamo-style databases (Cassandra, DynamoDB, Riak) storing <code>N</code> replicas of a key:</p>
<ul>
  <li><strong>Write Quorum <code>W</code>:</strong> Minimum replicas that must ack a write (with monotonic <code>version</code>).</li>
  <li><strong>Read Quorum <code>R</code>:</strong> Minimum replicas queried on read; the coordinator selects the value with the highest <code>version</code>.</li>
  <li><strong>Strict Quorum Overlap (<code>W + R &gt; N</code>):</strong> By the Pigeonhole Principle, the read set of size <code>R</code> and write set of size <code>W</code> <em>must overlap</em> in at least 1 replica—guaranteeing the reader always observes the newest committed version!</li>
  <li><strong>Read Repair:</strong> When a read discovers stale lower-version replicas inside the queried set, it asynchronously pushes the winning newest version back to those lagging replicas.</li>
</ul>`,
      mendixRosetta: {
        title: 'Mendix Equivalent: Multi-Region Replicated Session / Reference Caching',
        explanation: 'When scaling read-heavy configuration stores globally across 3 availability zones, configuring W=2, R=2 over N=3 replicas satisfies W+R > N for linearizable reads while surviving any single zone outage.'
      },
      interviewQuestion: {
        targetFirms: 'Amazon, Cassandra / DataStax, Apple, Uber',
        question: 'If N = 3, W = 2, and R = 2 (`W + R > N`), is strict linearizability always guaranteed? What edge cases violate it?',
        whatInterviewerExpects: 'Pigeonhole overlap gives newest-version overlap across non-concurrent operations, but Sloppy Quorums (hinted handoff to fallback nodes during partitions), non-monotonic clock tie-breaking (LWW), or partial failed writes without rollback can still violate strict linearizability.',
        trapToAvoid: 'Saying `W + R > N` alone guarantees 100% linearizability in every failure scenario.',
        modelAnswer: '<p>Normally <code>W + R &gt; N</code> guarantees at least one overlapping node holds the latest written version. However, strict linearizability can still break under: (1) <strong>Sloppy Quorums</strong> writing to temporary non-home nodes during network partitions; (2) <strong>Partial Write Failure</strong> (write lands on 1 node then fails quorum, yet a subsequent read sees and repairs that half-failed value); and (3) <strong>Concurrent Writes</strong> resolved via skewed wall-clock LWW timestamps instead of vector clocks.</p>'
      },
      beginnerGuide: `<h4>How Leaderless Databases Stay Consistent Without a Single Master</h4>
<p>In systems like DynamoDB, Cassandra, and Riak, there is <strong>no single Primary node</strong>—every key is replicated across <code>N</code> servers (say <code>N = 3</code>), and any node can accept writes. How do you stop readers from getting stale data if one replica was slow or temporarily unreachable?</p>
<h4>The Quorum Overlap Formula: <code>W + R &gt; N</code></h4>
<ol>
  <li><strong>Write Quorum (<code>W</code>):</strong> A write succeeds once at least <code>W</code> of the <code>N</code> replicas confirm storing the new value with its monotonic <code>version</code>.</li>
  <li><strong>Read Quorum (<code>R</code>):</strong> A read queries <code>R</code> replicas and picks the value with the <strong>highest <code>version</code></strong>!</li>
  <li><strong>Pigeonhole Guarantee:</strong> If <code>W + R &gt; N</code> (for example <code>N=3, W=2, R=2</code> → <code>2 + 2 = 4 &gt; 3</code>), the write set and read set <em>must overlap in at least 1 replica</em>—so the reader always sees the newest committed version!</li>
  <li><strong>Read Repair:</strong> If one queried replica returned an older stale version, the coordinator immediately sends the winning newest version back to heal that lagging replica in the background!</li>
</ol>`,
      mendixComparison: {
        inMendix: "When scaling read-heavy global configuration or session stores across 3 availability zones outside single-primary PostgreSQL, configuring <code>W = 2, R = 2, N = 3</code> satisfies <code>W + R &gt; N</code> for strong read overlap while surviving any single zone outage.",
        inFullStack: "Leaderless stores (Cassandra <code>QUORUM</code>, DynamoDB) trade tunable <code>W</code>/<code>R</code> latency against consistency—and rely on Read Repair + Anti-Entropy Merkle Trees to heal lagging replicas.",
        mentalBridge: "If 3 friends hold copies of a score and you always tell at least 2 (<code>W=2</code>) while asking at least 2 (<code>R=2</code>), at least 1 friend you ask is guaranteed to know the latest update!"
      },
      realtimeExample: {
        title: "Cassandra Quorum Config & Read-Repair Consistency Trade-Offs",
        scenario: "<strong>NexusTrade</strong> stores regional trading session state across 3 availability zones with strict quorum overlap (<code>W=2, R=2, N=3</code>) so single-AZ failures cause zero stale reads.",
        code: `-- Cassandra Keyspace with N = 3 replicas across Availability Zones
CREATE KEYSPACE nexustrade_sessions
WITH replication = {
  'class': 'NetworkTopologyStrategy',
  'ap-south-1': 3
};

-- Client / Coordinator Policy:
-- W = LOCAL_QUORUM (2 of 3 replicas ack writes)
-- R = LOCAL_QUORUM (2 of 3 replicas queried on reads; W + R = 4 > 3!)
-- If Replica 3 returns v11 while Replica 1 returns v12:
--   -> Client receives v12
--   -> Coordinator issues async Read Repair: UPDATE Replica 3 -> v12`,
        walkthrough: "Notice you can tune for fast writes (<code>W=1, R=3</code>) or fast reads (<code>W=3, R=1</code>) while still keeping <code>W + R &gt; N</code>, though balanced <code>W=2, R=2</code> survives 1 node failure on both reads and writes."
      },
      interviewQuestions: [
        {
          targetFirms: "Amazon, Cassandra / DataStax, Apple, Uber",
          question: "If N = 3, W = 2, and R = 2 (`W + R > N`), is strict linearizability always guaranteed? What edge cases violate it?",
          whatInterviewerExpects: "Pigeonhole overlap gives newest-version overlap across non-concurrent operations, but Sloppy Quorums (hinted handoff to fallback nodes during partitions), non-monotonic clock tie-breaking (LWW), or partial failed writes without rollback can still violate strict linearizability.",
          trapToAvoid: "Saying `W + R > N` alone guarantees 100% linearizability in every failure scenario.",
          modelAnswer: "<p>Normally <code>W + R &gt; N</code> guarantees at least one overlapping node holds the latest written version. However, strict linearizability can still break under: (1) <strong>Sloppy Quorums</strong> writing to temporary non-home nodes during network partitions; (2) <strong>Partial Write Failure</strong> (write lands on 1 node then fails quorum, yet a subsequent read sees and repairs that half-failed value); and (3) <strong>Concurrent Writes</strong> resolved via skewed wall-clock LWW timestamps instead of vector clocks.</p>"
        },
        {
          targetFirms: "Stripe, Discord, Riak/Dynamo",
          question: "How do Cassandra and DynamoDB silently fix replicas that missed writes and are NEVER read again (\"cold stale data\")?",
          whatInterviewerExpects: "Read Repair only fixes keys that are actively read! Cold keys rely on **Anti-Entropy Background Repair** exchanging **Merkle Trees** (hash trees of key ranges) between replicas to locate and sync diverging ranges without transferring entire datasets.",
          trapToAvoid: "Thinking Read Repair alone eventually heals 100% of cold keys.",
          modelAnswer: "<p>Read Repair only heals keys when someone queries them; an inactive key whose replica missed a write stays stale forever unless repaired offline. Leaderless stores run background <strong>Anti-Entropy</strong> using <strong>Merkle Trees</strong> (cryptographic hash trees over key partitions): two replicas compare root hashes in <code>O(1)</code>, walk down only mismatching branches, and stream just the diverging keys.</p>"
        }
      ],
      problemStatement: `<p>Implement <code>evaluateQuorumConsistency(replicas, w, r, writeOp, readReplicaIds)</code>.</p>
<ul>
  <li><code>replicas</code>: <code>{ [nodeId]: { version: number, value: any } }</code> (size <code>N = Object.keys(replicas).length</code>).</li>
  <li><code>writeOp</code> (optional <code>null</code>): <code>{ targetNodes: string[], version: number, value: any }</code>. Write succeeds only if <code>targetNodes.length &gt;= w</code> (apply write to all listed <code>targetNodes</code> only when <code>writeSucceeded</code>—actually in real Dynamo partial nodes might still persist, wait: for clean deterministic modeling: if <code>targetNodes.length &gt;= w</code>, write succeeds and updates those <code>targetNodes</code>; else <code>writeSucceeded = false</code> and no writes apply!).</li>
  <li><code>readReplicaIds</code>: array of node IDs queried for read. Read succeeds only if <code>readReplicaIds.length &gt;= r</code>. Pick the entry with highest <code>version</code> among <code>readReplicaIds</code>, then perform <strong>Read Repair</strong> on any node in <code>readReplicaIds</code> whose <code>version &lt; winner.version</code>!</li>
</ul>
<p>Return <code>{ quorumOverlapGuaranteed: w + r > n, writeSucceeded, readSucceeded, winningValue, winningVersion, repairedNodes, replicas }</code> (sorted <code>repairedNodes</code> ascending).</p>`,
      functionName: 'evaluateQuorumConsistency',
      starterCode: `/**
 * @param {Object} replicas
 * @param {number} w
 * @param {number} r
 * @param {{ targetNodes: string[], version: number, value: any }|null} writeOp
 * @param {string[]} readReplicaIds
 */
function evaluateQuorumConsistency(replicas, w, r, writeOp, readReplicaIds) {
  // Implement W+R>N Quorum Read/Write + Read Repair
}`,
      referenceSolution: `function evaluateQuorumConsistency(replicas, w, r, writeOp, readReplicaIds) {
  const state = {};
  for (const k of Object.keys(replicas)) {
    state[k] = { ...replicas[k] };
  }
  const n = Object.keys(state).length;
  const quorumOverlapGuaranteed = (w + r) > n;

  let writeSucceeded = true;
  if (writeOp) {
    const validTargets = (writeOp.targetNodes || []).filter(id => Object.prototype.hasOwnProperty.call(state, id));
    if (validTargets.length >= w) {
      for (const id of validTargets) {
        if (writeOp.version >= state[id].version) {
          state[id] = { version: writeOp.version, value: writeOp.value };
        }
      }
    } else {
      writeSucceeded = false;
    }
  }

  const queried = (readReplicaIds || []).filter(id => Object.prototype.hasOwnProperty.call(state, id));
  if (queried.length < r || queried.length === 0) {
    return {
      quorumOverlapGuaranteed,
      writeSucceeded,
      readSucceeded: false,
      winningValue: null,
      winningVersion: null,
      repairedNodes: [],
      replicas: state
    };
  }

  let winner = state[queried[0]];
  for (const id of queried) {
    if (state[id].version > winner.version) {
      winner = state[id];
    }
  }

  const repairedNodes = [];
  for (const id of queried) {
    if (state[id].version < winner.version) {
      state[id] = { version: winner.version, value: winner.value };
      repairedNodes.push(id);
    }
  }
  repairedNodes.sort();

  return {
    quorumOverlapGuaranteed,
    writeSucceeded,
    readSucceeded: true,
    winningValue: winner.value,
    winningVersion: winner.version,
    repairedNodes,
    replicas: state
  };
}`,
      hints: [
        'Verify <code>validTargets.length >= w</code> for write quorum and <code>queried.length >= r</code> for read quorum.',
        'After identifying the highest <code>version</code> among queried replicas, update any lagging queried replicas to the winner and record their IDs in <code>repairedNodes</code>.'
      ],
      tests: [
        {
          description: 'Guarantees fresh read under W=2, R=2 over N=3 and repairs lagging replica',
          input: [
            {
              n1: { version: 1, value: 'v1' },
              n2: { version: 1, value: 'v1' },
              n3: { version: 1, value: 'v1' }
            },
            2,
            2,
            { targetNodes: ['n1', 'n2'], version: 2, value: 'v2' },
            ['n2', 'n3']
          ],
          expected: {
            quorumOverlapGuaranteed: true,
            writeSucceeded: true,
            readSucceeded: true,
            winningValue: 'v2',
            winningVersion: 2,
            repairedNodes: ['n3'],
            replicas: {
              n1: { version: 2, value: 'v2' },
              n2: { version: 2, value: 'v2' },
              n3: { version: 2, value: 'v2' }
            }
          }
        },
        {
          description: 'Exposes stale read risk when W + R <= N (W=1, R=1, N=3)',
          input: [
            {
              n1: { version: 1, value: 'old' },
              n2: { version: 1, value: 'old' },
              n3: { version: 1, value: 'old' }
            },
            1,
            1,
            { targetNodes: ['n1'], version: 2, value: 'new' },
            ['n3']
          ],
          expected: {
            quorumOverlapGuaranteed: false,
            writeSucceeded: true,
            readSucceeded: true,
            winningValue: 'old',
            winningVersion: 1,
            repairedNodes: [],
            replicas: {
              n1: { version: 2, value: 'new' },
              n2: { version: 1, value: 'old' },
              n3: { version: 1, value: 'old' }
            }
          }
        },
        {
          description: 'Fails read when fewer than R replicas respond',
          input: [
            { n1: { version: 1, value: 'a' }, n2: { version: 1, value: 'a' } },
            2,
            2,
            null,
            ['n1']
          ],
          expected: {
            quorumOverlapGuaranteed: true,
            writeSucceeded: true,
            readSucceeded: false,
            winningValue: null,
            winningVersion: null,
            repairedNodes: [],
            replicas: { n1: { version: 1, value: 'a' }, n2: { version: 1, value: 'a' } }
          }
        }
      ]
    },
    {
      id: 'storage-45',
      title: 'Replication Lag & Read-Your-Own-Writes LSN Router',
      tier: 'Tier 6: Distributed Storage, Sharding, Replication & Compliance',
      difficulty: 'Hard',
      xp: 225,
      conceptExplanation: `<h4>Solving the Read-Replica Stale Redirect Bug</h4>
<p>In Primary-Replica PostgreSQL clusters (AWS RDS, Aurora, Supabase Read Replicas), WAL streams asynchronously to Read Replicas with 10ms–500ms lag. When a user updates their NexusTrade order on the Primary (generating <code>writeLsn = 4500</code>) and immediately reloads the dashboard hitting a Read Replica lagging at <code>replayLsn = 4480</code>, their new order vanishes—a classic <strong>Read-Your-Own-Writes violation</strong>!</p>
<p><strong>Session LSN Token Routing:</strong> Whenever a user commits a mutation on the Primary, record the returned <code>pg_current_wal_lsn()</code> in their session/cookie/JWT. On subsequent reads, the DB router picks a Read Replica ONLY IF <code>replica.replayLsn &gt;= sessionMinLsn</code> (preferring the lowest-lag healthy replica, or falling back to Primary if every replica lags behind <code>sessionMinLsn</code>).</p>`,
      mendixRosetta: {
        title: 'Mendix Equivalent: Session Sticky Primary Reads vs Stale Replica Data',
        explanation: 'Routing Mendix OData GET requests blindly to a PostgreSQL read replica immediately after a microflow POST causes missing newly-created objects. Attaching the commit WAL LSN to the user session forces replica routing only once caught up.'
      },
      interviewQuestion: {
        targetFirms: 'Shopify, GitHub, Meta, AWS Aurora',
        question: 'How does GitHub / Shopify prevent users from seeing stale data right after a write when offloading 90% of SELECT queries to PostgreSQL/MySQL Read Replicas?',
        whatInterviewerExpects: 'Tracking per-user/session write LSN (or GTID / replication watermark) in a cookie/Redis for a brief window and routing reads either to a replica whose `pg_last_wal_replay_lsn() >= session_lsn` or back to Primary.',
        trapToAvoid: 'Waiting synchronously on the Primary for all replicas to catch up on every single write (turns async replication into high-latency sync bottleneck).',
        modelAnswer: '<p>Instead of penalizing writes with synchronous replication, record the PostgreSQL WAL LSN (<code>pg_current_wal_lsn()</code>) or MySQL GTID returned by the user\'s write into their session cookie/Redis. On subsequent GET requests, the database proxy compares <code>session_lsn</code> against each replica\'s <code>replay_lsn</code>: if a replica has caught up (<code>replay_lsn &gt;= session_lsn</code>), it serves the read; otherwise it routes cleanly to the Primary until replicas catch up.</p>'
      },
      beginnerGuide: `<h4>Why Your New Order Vanishes Right After You Refresh the Page</h4>
<p>To scale reads, teams add PostgreSQL <strong>Read Replicas</strong> (AWS RDS/Aurora/Supabase). Your Primary database handles writes and streams WAL records asynchronously to Read Replicas—usually arriving 20ms to 300ms later.</p>
<p>Now watch what happens to a user:</p>
<ol>
  <li>At <code>10:00:00.000</code>, Varun places a new trade order. The Primary commits it at WAL position <code>LSN = 5000</code>.</li>
  <li>At <code>10:00:00.015</code>, Varun's browser redirects to <code>/orders</code> and hits a Read Replica still lagging at <code>LSN = 4920</code>!</li>
  <li>Varun's brand-new order isn't there yet! He panics and submits the trade a second time!</li>
</ol>
<h4>Session LSN Token Routing (Read-Your-Own-Writes)</h4>
<p>When Varun commits on Primary, save his write position (<code>pg_current_wal_lsn()</code>) into his session/cookie/Redis for a few seconds. On his next <code>GET</code> request, the router checks each replica's <code>pg_last_wal_replay_lsn()</code>: pick the lowest-lag healthy replica where <code>replayLsn &gt;= sessionMinLsn</code>—or fall back cleanly to the Primary if all replicas are still behind!</p>`,
      mendixComparison: {
        inMendix: "Routing Mendix OData/REST <code>GET</code> calls blindly to a read replica right after a Microflow <code>POST</code> commit causes missing newly-created objects. Attaching the commit WAL LSN to the user's session routes subsequent reads to replicas only once they have replayed up to that LSN.",
        inFullStack: "In PostgreSQL + Node/Prisma read-replica routers, track <code>pg_current_wal_lsn()</code> per user write in a short-lived cookie or Redis key and compare against replica <code>pg_last_wal_replay_lsn()</code>.",
        mentalBridge: "Give the user a receipt stamped with page number <code>LSN = 5000</code>; never send them to a library branch whose shelves haven't stocked page 5000 yet!"
      },
      realtimeExample: {
        title: "PostgreSQL LSN-Aware Read-Your-Own-Writes Replica Router",
        scenario: "<strong>NexusTrade</strong> offloads 90% of portfolio reads to AWS Aurora/RDS Read Replicas while guaranteeing traders always see their own just-submitted orders.",
        code: `-- 1. Right after write commit on Primary, capture WAL LSN token:
SELECT pg_current_wal_lsn() AS write_lsn; -- e.g. '0/1A4F820' -> save in session cookie/Redis

-- 2. Health poller checks each Read Replica's current replay watermark:
SELECT pg_last_wal_replay_lsn() AS replay_lsn;

-- 3. App Read Router picks replica ONLY if pg_wal_lsn_diff(replay_lsn, session_lsn) >= 0;
-- Otherwise routes that user's read straight to Primary!`,
        walkthrough: "Users who didn't just write have no <code>session_lsn</code> constraint and hit Read Replicas immediately; users who <em>did</em> just write only read from replicas that have replayed past their exact write LSN, eliminating stale redirects without slowing down writes!"
      },
      interviewQuestions: [
        {
          targetFirms: "Shopify, GitHub, Meta, AWS Aurora",
          question: "How does GitHub / Shopify prevent users from seeing stale data right after a write when offloading 90% of SELECT queries to PostgreSQL/MySQL Read Replicas?",
          whatInterviewerExpects: "Tracking per-user/session write LSN (or GTID / replication watermark) in a cookie/Redis for a brief window and routing reads either to a replica whose `pg_last_wal_replay_lsn() >= session_lsn` or back to Primary.",
          trapToAvoid: "Waiting synchronously on the Primary for all replicas to catch up on every single write (turns async replication into high-latency sync bottleneck).",
          modelAnswer: "<p>Instead of penalizing writes with synchronous replication, record the PostgreSQL WAL LSN (<code>pg_current_wal_lsn()</code>) or MySQL GTID returned by the user's write into their session cookie/Redis. On subsequent GET requests, the database proxy compares <code>session_lsn</code> against each replica's <code>replay_lsn</code>: if a replica has caught up (<code>replay_lsn &gt;= session_lsn</code>), it serves the read; otherwise it routes cleanly to the Primary until replicas catch up.</p>"
        },
        {
          targetFirms: "Datadog, Neon, Google Cloud SQL",
          question: "What is a \"Monotonic Reads\" anomaly across multiple Read Replicas, and how can a user see data appear and then DISAPPEAR across two refreshes?",
          whatInterviewerExpects: "Request 1 hits Replica A (lag = 10ms, sees new order); Request 2 round-robins to Replica B (lag = 400ms, hasn't received the WAL yet), making committed data seemingly vanish! Fixed by pinning session/sticky-LSN watermarks monotonically (<code>maxSeenLsn</code>).",
          trapToAvoid: "Thinking Read-Your-Own-Writes only breaks for the writer (even passive readers jumping between unequally lagging replicas go backward in time!).",
          modelAnswer: "<p>If Load Balancer round-robins a passive reader from Replica A (10ms lag) to Replica B (400ms lag), the reader literally travels backward in time—seeing a trade appear and then vanish on refresh! Solve Monotonic Reads by advancing the client's session watermark to the highest LSN observed so far (<code>maxSeenLsn</code>) and never routing them to any replica behind that watermark.</p>"
        }
      ],
      problemStatement: `<p>Implement <code>routeReplicaRead(primaryId, replicas, sessionMinLsn)</code>.</p>
<ul>
  <li><code>primaryId</code>: primary node ID string (always authoritative!).</li>
  <li><code>replicas</code>: array of <code>{ id: string, healthy: boolean, replayLsn: number, activeLoad: number }</code></li>
  <li><code>sessionMinLsn</code>: integer WAL LSN required by this session (<code>0</code> if no recent write).</li>
</ul>
<p>Select among <code>replicas</code> where <code>healthy === true &amp;&amp; replayLsn &gt;= sessionMinLsn</code>. If one or more eligible replicas exist, pick the one with lowest <code>activeLoad</code> (tie-break by highest <code>replayLsn</code>, then lexicographically ascending <code>id</code>) and return <code>{ targetNode: chosen.id, routedToPrimaryFallback: false }</code>. If NO healthy replica has caught up, fall back to <code>primaryId</code> returning <code>{ targetNode: primaryId, routedToPrimaryFallback: true }</code>.</p>`,
      functionName: 'routeReplicaRead',
      starterCode: `/**
 * @param {string} primaryId
 * @param {Array<{id: string, healthy: boolean, replayLsn: number, activeLoad: number}>} replicas
 * @param {number} sessionMinLsn
 */
function routeReplicaRead(primaryId, replicas, sessionMinLsn) {
  // Implement WAL LSN causal consistency read-replica router
}`,
      referenceSolution: `function routeReplicaRead(primaryId, replicas, sessionMinLsn) {
  const eligible = (replicas || []).filter(
    rep => rep.healthy && rep.replayLsn >= sessionMinLsn
  );

  if (eligible.length === 0) {
    return { targetNode: primaryId, routedToPrimaryFallback: true };
  }

  eligible.sort((a, b) => {
    if (a.activeLoad !== b.activeLoad) return a.activeLoad - b.activeLoad;
    if (b.replayLsn !== a.replayLsn) return b.replayLsn - a.replayLsn;
    return a.id < b.id ? -1 : a.id > b.id ? 1 : 0;
  });

  return { targetNode: eligible[0].id, routedToPrimaryFallback: false };
}`,
      hints: [
        'Filter strictly for <code>rep.healthy && rep.replayLsn >= sessionMinLsn</code>.',
        'Sort eligible replicas by <code>activeLoad</code> ascending, then <code>replayLsn</code> descending, then <code>id</code> ascending.'
      ],
      tests: [
        {
          description: 'Routes to least-loaded healthy replica that caught up past sessionMinLsn',
          input: [
            'pg-primary',
            [
              { id: 'rep-1', healthy: true, replayLsn: 4480, activeLoad: 1 },
              { id: 'rep-2', healthy: true, replayLsn: 4520, activeLoad: 5 },
              { id: 'rep-3', healthy: true, replayLsn: 4500, activeLoad: 2 }
            ],
            4500
          ],
          expected: { targetNode: 'rep-3', routedToPrimaryFallback: false }
        },
        {
          description: 'Falls back to primary when all healthy replicas lag behind sessionMinLsn',
          input: [
            'pg-primary',
            [
              { id: 'rep-1', healthy: true, replayLsn: 4490, activeLoad: 1 },
              { id: 'rep-2', healthy: false, replayLsn: 4600, activeLoad: 0 }
            ],
            4500
          ],
          expected: { targetNode: 'pg-primary', routedToPrimaryFallback: true }
        },
        {
          description: 'Uses load-balanced replica when sessionMinLsn is 0',
          input: [
            'pg-primary',
            [{ id: 'rep-a', healthy: true, replayLsn: 100, activeLoad: 3 }],
            0
          ],
          expected: { targetNode: 'rep-a', routedToPrimaryFallback: false }
        }
      ]
    },
    {
      id: 'storage-46',
      title: 'LSM-Tree SSTable Compaction & Tombstone Purging',
      tier: 'Tier 6: Distributed Storage, Sharding, Replication & Compliance',
      difficulty: 'Expert',
      xp: 250,
      conceptExplanation: `<h4>How RocksDB, Cassandra &amp; PebbleDB Turn Random Writes Into Sequential Disk I/O</h4>
<p>Unlike PostgreSQL's B-Tree + Heap in-place page splits, write-optimized engines use <strong>Log-Structured Merge-Trees (LSM-Trees)</strong>:</p>
<ol>
  <li>Writes append to a WAL + sorted in-memory <strong>MemTable</strong> (SkipList).</li>
  <li>Flushing a full MemTable writes an immutable sorted <strong>SSTable</strong> sequentially to disk—zero random writes!</li>
  <li>Because updates and deletes (represented as special <strong>Tombstone</strong> markers <code>deleted: true</code>) never touch old immutable SSTables, background <strong>Compaction</strong> runs a multi-way merge sort across SSTables: keeping only the highest <code>seq</code> version per key and physically purging tombstones only when compacting all the way down to the bottommost level!</li>
</ol>`,
      mendixRosetta: {
        title: 'Mendix Equivalent: Time-Series Telemetry Storage in RocksDB/ClickHouse vs OLTP Postgres',
        explanation: 'High-volume audit logs and tick streams bottleneck PostgreSQL B-Tree random I/O. Offloading append-heavy event logs to LSM-backed engines like RocksDB/Cassandra converts writes into pure sequential flushes + background compaction.'
      },
      interviewQuestion: {
        targetFirms: 'Meta (RocksDB), ScyllaDB, CockroachDB, Cloudflare',
        question: 'Why must LSM-Tree compaction keep deletion Tombstones in intermediate levels until full bottommost compaction?',
        whatInterviewerExpects: 'Deleting a tombstone prematurely during a mid-level compaction while an older SSTable on a deeper level still holds the pre-deletion key would resurrect deleted data ("zombie key resurrection").',
        trapToAvoid: 'Saying tombstones can be dropped immediately after merging two L1 SSTables.',
        modelAnswer: '<p>Because older immutable SSTables in deeper levels (L2/L3) may still contain earlier versions of a deleted key, dropping the tombstone at L1 would cause reads to fall through to L2 and resurrect the deleted record! A tombstone can only be safely purged when compaction reaches the bottommost level (guaranteeing no older version of that key exists underneath) and exceeds any snapshot/grace TTL.</p>'
      },
      beginnerGuide: `<h4>How Write-Optimized Engines Turn Random Writes Into Fast Sequential Disk I/O</h4>
<p>PostgreSQL's B-Tree mutates random 8KB pages scattered across disk—great for reads, slower under massive append/update storms (like telemetry or key-value stores). Engines like RocksDB, Cassandra, and PebbleDB flip the design upside down with <strong>LSM-Trees (Log-Structured Merge-Trees)</strong>:</p>
<ol>
  <li><strong>MemTable + WAL:</strong> Every write appends sequentially to a WAL and inserts into an in-memory sorted SkipList (<code>MemTable</code>)—taking microseconds!</li>
  <li><strong>Immutable SSTables:</strong> When the MemTable fills up, it flushes sequentially to disk as a sorted, immutable <strong>SSTable</strong> file. Old SSTables are <em>never modified</em>!</li>
  <li><strong>Deletes Are Tombstones:</strong> Since old files are immutable, deleting a key writes a special <strong>Tombstone marker</strong> (<code>key: X, deleted: true, seq: 99</code>) into the newest level!</li>
  <li><strong>Compaction &amp; Tombstone Purging:</strong> Background compaction merge-sorts overlapping SSTables, keeping only the newest <code>seq</code> version per key—and <em>only</em> drops a tombstone when compacting all the way down to the bottommost level so older deep files cannot resurrect deleted keys!</li>
</ol>`,
      mendixComparison: {
        inMendix: "High-volume tick streams, IoT telemetry, or massive audit event streams choke PostgreSQL B-Tree random I/O. Offloading append-heavy event histories to LSM-backed engines (RocksDB/Cassandra/ClickHouse) turns writes into sequential flushes + background compaction.",
        inFullStack: "Choose B-Trees (PostgreSQL) for balanced OLTP reads + ACID point updates, and LSM-Trees (RocksDB/ScyllaDB/Cassandra) for write-heavy time-series, KV ingestion, and sequential SSD endurance.",
        mentalBridge: "B-Tree updates erase and rewrite inside an existing notebook; LSM-Trees only write new pages at the end and periodically staple/merge old pages together."
      },
      realtimeExample: {
        title: "LSM-Tree Compaction & Tombstone Lifecycle Trace",
        scenario: "<strong>NexusTrade</strong> stores 500M real-time order-book depth snapshots in RocksDB, compacting overlapping L0/L1 SSTables without resurrecting canceled order keys.",
        code: `// Conceptual RocksDB L0 -> L1 -> Bottommost Lmax SSTable state:
// L2 (Bottommost SSTable): [ { key: 'ORD-7', val: 'OPEN', seq: 10 } ]
// L0 (Recent Flush):       [ { key: 'ORD-7', deleted: true, seq: 45 } ]  <-- TOMBSTONE!

// Compacting L0 + L1 ONLY (cannot touch L2 yet!):
//   -> MUST KEEP { key: 'ORD-7', deleted: true, seq: 45 }!
//   -> If dropped at L1, a Get('ORD-7') falling through to L2 would resurrect 'OPEN'!

// Compacting down into Bottommost L2:
//   -> Merge sees seq 45 (tombstone) > seq 10 ('OPEN')
//   -> Since NO deeper level exists below L2, BOTH records are safely purged!`,
        walkthrough: "Keeping tombstones until the bottommost level guarantees deleted keys never come back as zombies, while bottommost compaction reclaims the dead disk space cleanly."
      },
      interviewQuestions: [
        {
          targetFirms: "Meta (RocksDB), ScyllaDB, CockroachDB, Cloudflare",
          question: "Why must LSM-Tree compaction keep deletion Tombstones in intermediate levels until full bottommost compaction?",
          whatInterviewerExpects: "Deleting a tombstone prematurely during a mid-level compaction while an older SSTable on a deeper level still holds the pre-deletion key would resurrect deleted data (\"zombie key resurrection\").",
          trapToAvoid: "Saying tombstones can be dropped immediately after merging two L1 SSTables.",
          modelAnswer: "<p>Because older immutable SSTables in deeper levels (L2/L3) may still contain earlier versions of a deleted key, dropping the tombstone at L1 would cause reads to fall through to L2 and resurrect the deleted record! A tombstone can only be safely purged when compaction reaches the bottommost level (guaranteeing no older version of that key exists underneath) and exceeds any snapshot/grace TTL.</p>"
        },
        {
          targetFirms: "Google, Databricks, Amazon DynamoDB",
          question: "Compare B-Trees vs LSM-Trees across the RUM Conjecture: Read Amplification, Write Amplification, and Space Amplification.",
          whatInterviewerExpects: "LSM-Trees win on sequential Write Amplification (until compaction overhead) and Space compactness (no 50%-empty split pages), whereas B-Trees have lower Read Amplification (1 tree vs checking MemTable + L0..Lk SSTables, mitigated by Bloom Filters in LSMs).",
          trapToAvoid: "Claiming LSM-Trees have zero Read Amplification or zero Write Amplification.",
          modelAnswer: "<p><strong>B-Trees</strong> offer low, predictable Read Amplification (one ~3–4 hop tree) at the cost of higher random Write Amplification and ~30–50% Space fragmentation from page splits. <strong>LSM-Trees</strong> achieve fast sequential writes and tight Space packing, at the cost of higher Read Amplification (scanning MemTable + multiple overlapping L0/L1..Ln SSTables, mitigated using per-SSTable Bloom Filters) and background Compaction I/O spikes.</p>"
        }
      ],
      problemStatement: `<p>Implement <code>compactLsmSegments(segments, isBottommostLevel)</code> merging multiple sorted SSTables into one compacted sorted SSTable.</p>
<ul>
  <li><code>segments</code>: array of SSTable arrays; each entry is <code>{ key: string, seq: number, value: any, deleted: boolean }</code>.</li>
  <li>Merge entries across all segments: for duplicate <code>key</code>, keep strictly the entry with the highest <code>seq</code>.</li>
  <li>If <code>isBottommostLevel === true</code>, drop entries whose winning newest record has <code>deleted: true</code> (safe to purge tombstone!). If <code>false</code>, preserve winning tombstones so deeper levels cannot resurrect the deleted key!</li>
</ul>
<p>Return sorted array (ascending by <code>key</code>) of surviving entries.</p>`,
      functionName: 'compactLsmSegments',
      starterCode: `/**
 * @param {Array<Array<{key: string, seq: number, value: any, deleted: boolean}>>} segments
 * @param {boolean} isBottommostLevel
 */
function compactLsmSegments(segments, isBottommostLevel) {
  // Implement LSM-Tree multi-SSTable compaction and tombstone retention rules
}`,
      referenceSolution: `function compactLsmSegments(segments, isBottommostLevel) {
  const latestByKey = new Map();

  for (const seg of segments) {
    for (const entry of seg) {
      const existing = latestByKey.get(entry.key);
      if (!existing || entry.seq > existing.seq) {
        latestByKey.set(entry.key, { ...entry });
      }
    }
  }

  const keys = [...latestByKey.keys()].sort();
  const compacted = [];
  for (const k of keys) {
    const rec = latestByKey.get(k);
    if (isBottommostLevel && rec.deleted) continue;
    compacted.push(rec);
  }
  return compacted;
}`,
      hints: [
        'Use a <code>Map</code> keeping the entry with maximum <code>seq</code> for every key across all input segments.',
        'Drop <code>deleted === true</code> entries ONLY when <code>isBottommostLevel === true</code>.'
      ],
      tests: [
        {
          description: 'Retains tombstones on non-bottommost level to prevent zombie resurrection',
          input: [
            [
              [{ key: 'a', seq: 1, value: 'v1', deleted: false }, { key: 'b', seq: 2, value: 'v2', deleted: false }],
              [{ key: 'a', seq: 5, value: null, deleted: true }, { key: 'c', seq: 4, value: 'v4', deleted: false }]
            ],
            false
          ],
          expected: [
            { key: 'a', seq: 5, value: null, deleted: true },
            { key: 'b', seq: 2, value: 'v2', deleted: false },
            { key: 'c', seq: 4, value: 'v4', deleted: false }
          ]
        },
        {
          description: 'Purges tombstones cleanly when compacting at bottommost level',
          input: [
            [
              [{ key: 'a', seq: 1, value: 'old', deleted: false }],
              [{ key: 'a', seq: 9, value: null, deleted: true }, { key: 'b', seq: 3, value: 'live', deleted: false }]
            ],
            true
          ],
          expected: [
            { key: 'b', seq: 3, value: 'live', deleted: false }
          ]
        },
        {
          description: 'Handles re-insertion after earlier deletion via higher seq number',
          input: [
            [
              [{ key: 'k', seq: 2, value: null, deleted: true }],
              [{ key: 'k', seq: 8, value: 'reborn', deleted: false }]
            ],
            true
          ],
          expected: [
            { key: 'k', seq: 8, value: 'reborn', deleted: false }
          ]
        }
      ]
    },
    {
      id: 'storage-47',
      title: 'Two-Phase Commit (2PC) Atomic Coordinator Protocol',
      tier: 'Tier 6: Distributed Storage, Sharding, Replication & Compliance',
      difficulty: 'Expert',
      xp: 250,
      conceptExplanation: `<h4>Cross-Shard Atomicity &amp; Why 2PC Is a Blocking Protocol</h4>
<p>When a transaction spans two independent database shards (Shard A &amp; Shard B), <strong>Two-Phase Commit (2PC)</strong> enforces all-or-nothing atomicity:</p>
<ul>
  <li><strong>Phase 1 (Prepare / Vote):</strong> Coordinator asks all participants to acquire locks, write undo/redo WAL records, and vote <code>PREPARED</code> (yes) or <code>ABORT</code> (no). Once a participant votes <code>PREPARED</code>, it surrenders local autonomy and <em>cannot unilaterally abort or commit</em>!</li>
  <li><strong>Phase 2 (Commit / Rollback):</strong> If EVERY participant voted <code>PREPARED</code>, Coordinator logs <code>COMMIT</code> and broadcasts commit; if even one voted <code>ABORT</code>, Coordinator broadcasts rollback to all.</li>
  <li><strong>The Fatal Blocking Flaw:</strong> If the Coordinator crashes <em>after</em> participants vote <code>PREPARED</code> and before broadcasting Phase 2, participants remain <strong>IN_DOUBT / BLOCKED</strong> holding locks indefinitely until the coordinator recovers!</li>
</ul>`,
      mendixRosetta: {
        title: 'Mendix Equivalent: Cross-Microservice Consistency Without Distributed XA Locks',
        explanation: 'Coordinating Mendix + external PostgreSQL microservices via XA Two-Phase Commit blocks resources if the coordinator crashes mid-flight. Understanding 2PC blocking explains why modern systems favor Saga + Outbox over XA.'
      },
      interviewQuestion: {
        targetFirms: 'Google Spanner, CockroachDB, Amazon, Oracle',
        question: 'In Two-Phase Commit (2PC), what happens if a participant crashes AFTER voting YES (Prepared), vs if the Coordinator crashes before sending Phase 2?',
        whatInterviewerExpects: 'If a participant crashes after fsyncing PREPARED WAL, it recovers into PREPARED state and asks the coordinator for the decision. If the coordinator crashes before Phase 2, all prepared participants block holding locks until coordinator recovery (unless 2PC runs over a Paxos/Raft consensus group like Spanner!).',
        trapToAvoid: 'Saying 2PC is non-blocking or that participants can safely time out and roll back after voting YES.',
        modelAnswer: '<p>Once a participant votes <code>PREPARED</code>, it has durably logged its intent and promised to obey either outcome—it cannot unilaterally roll back without breaking atomicity (another participant may have committed!). Thus, if the coordinator crashes before broadcasting Phase 2, participants stay blocked holding locks in an <code>IN_DOUBT</code> state. Google Spanner and CockroachDB eliminate this single point of failure by replicating the Coordinator itself over Raft/Paxos consensus.</p>'
      },
      beginnerGuide: `<h4>All-or-Nothing Across Two Separate Databases (And Why 2PC Blocks)</h4>
<p>Suppose a payment must debit <strong>Shard A</strong> (US Postgres) and credit <strong>Shard B</strong> (EU Postgres) atomically: either BOTH commit or BOTH roll back! One database's <code>BEGIN ... COMMIT</code> cannot span two separate servers. <strong>Two-Phase Commit (2PC)</strong> coordinates them in two rounds:</p>
<ol>
  <li><strong>Phase 1 (Prepare / Vote):</strong> The Coordinator asks Shard A and Shard B: <em>"Lock the rows, write your WAL, and promise you can commit!"</em> Each shard replies <code>PREPARED</code> (yes) or <code>ABORT</code> (no). Once a shard says <code>PREPARED</code>, it <strong>surrenders its freedom</strong>—it holds those row locks and cannot change its mind!</li>
  <li><strong>Phase 2 (Commit / Rollback):</strong> Only if <em>every</em> shard voted <code>PREPARED</code> does the Coordinator log <code>COMMIT</code> and tell everyone to commit. If even one voted <code>ABORT</code>, everyone rolls back.</li>
</ol>
<h4>The Fatal Flaw: Blocking Forever</h4>
<p>What if Shard A and Shard B both voted <code>PREPARED</code>, and then the <strong>Coordinator crashes</strong> before sending Phase 2? Neither shard knows whether the other voted yes or no—so both stay frozen in <code>IN_DOUBT</code> holding locks indefinitely until the Coordinator reboots!</p>`,
      mendixComparison: {
        inMendix: "Trying to span distributed XA Two-Phase Commit transactions across a Mendix Runtime database and an external PostgreSQL microservice creates fragile lock-blocking outages whenever the coordinator blips. That is why modern microservice architectures use Transactional Outbox + Sagas instead of XA 2PC.",
        inFullStack: "Avoid classic single-coordinator XA 2PC across independent microservices; use 2PC only inside consensus-backed NewSQL databases (like Google Spanner or CockroachDB) where the coordinator itself is Raft/Paxos replicated.",
        mentalBridge: "2PC is a marriage ceremony: once both participants answer \"I do\" (Phase 1 Prepared), they stand frozen at the altar holding locks until the officiant (Coordinator) pronounces them committed (Phase 2)!"
      },
      realtimeExample: {
        title: "PostgreSQL Native Two-Phase Commit (PREPARE TRANSACTION)",
        scenario: "Observing PostgreSQL's built-in <code>PREPARE TRANSACTION</code> mechanics and why orphaned prepared transactions pin locks and block <code>VACUUM</code> if a coordinator dies.",
        code: `-- Participant Shard A executes Phase 1:
BEGIN;
UPDATE accounts SET balance_cents = balance_cents - 10000 WHERE id = 'acct-us-1';
PREPARE TRANSACTION 'tx_cross_shard_901'; -- Locks held on disk until Phase 2!

-- Inspect IN_DOUBT prepared transactions holding locks on Shard A:
SELECT gid, prepared, owner, database FROM pg_prepared_xacts;

-- Phase 2 (after Coordinator confirms ALL participants prepared):
COMMIT PREPARED 'tx_cross_shard_901';
-- (Or ROLLBACK PREPARED 'tx_cross_shard_901'; if any shard voted ABORT)`,
        walkthrough: "If the Coordinator crashes after <code>PREPARE TRANSACTION</code> runs, that entry sits indefinitely in <code>pg_prepared_xacts</code>—holding row locks AND pinning PostgreSQL's MVCC <code>xmin</code> vacuum horizon until manually resolved or committed!"
      },
      interviewQuestions: [
        {
          targetFirms: "Google Spanner, CockroachDB, Amazon, Oracle",
          question: "In Two-Phase Commit (2PC), what happens if a participant crashes AFTER voting YES (Prepared), vs if the Coordinator crashes before sending Phase 2?",
          whatInterviewerExpects: "If a participant crashes after fsyncing PREPARED WAL, it recovers into PREPARED state and asks the coordinator for the decision. If the coordinator crashes before Phase 2, all prepared participants block holding locks until coordinator recovery (unless 2PC runs over a Paxos/Raft consensus group like Spanner!).",
          trapToAvoid: "Saying 2PC is non-blocking or that participants can safely time out and roll back after voting YES.",
          modelAnswer: "<p>Once a participant votes <code>PREPARED</code>, it has durably logged its intent and promised to obey either outcome—it cannot unilaterally roll back without breaking atomicity (another participant may have committed!). Thus, if the coordinator crashes before broadcasting Phase 2, participants stay blocked holding locks in an <code>IN_DOUBT</code> state. Google Spanner and CockroachDB eliminate this single point of failure by replicating the Coordinator itself over Raft/Paxos consensus.</p>"
        },
        {
          targetFirms: "Stripe, Uber, Netflix",
          question: "Why did Three-Phase Commit (3PC) fail to replace 2PC in real-world distributed databases over asynchronous WAN networks?",
          whatInterviewerExpects: "3PC relies on bounded synchronous network timeouts to avoid blocking, which breaks under network partitions/asynchronous delays—causing split-brain commits (one partition commits while another aborts)! Consensus-backed 2PC (Paxos/Raft + 2PC) solved it properly.",
          trapToAvoid: "Claiming 3PC solves distributed atomic commit safely across arbitrary network partitions.",
          modelAnswer: "<p>Three-Phase Commit adds a <code>PreCommit</code> round so participants can time out and recover without a coordinator—but that timeout safety assumes bounded network latency (a synchronous network). On real asynchronous networks with packet drops or GC pauses, a network partition lets half the nodes time out and abort while the other half commits—violating atomicity! Modern distributed SQL uses <strong>Paxos/Raft-replicated 2PC</strong> instead.</p>"
        }
      ],
      problemStatement: `<p>Implement <code>simulateTwoPhaseCommit(participants, coordinatorCrashBeforePhase2)</code>.</p>
<ul>
  <li><code>participants</code>: array of <code>{ id: string, canPrepare: boolean }</code></li>
  <li><strong>Phase 1:</strong> Collect votes from every participant: <code>'PREPARED'</code> if <code>canPrepare === true</code>, else <code>'VOTE_ABORT'</code>.</li>
  <li>If <code>coordinatorCrashBeforePhase2 === true</code> AND all voted <code>'PREPARED'</code>: participants that voted prepared remain stuck in <code>'IN_DOUBT_BLOCKED'</code>; return <code>{ decision: 'COORDINATOR_CRASHED', participantStates }</code>.</li>
  <li>Otherwise: if ALL voted <code>'PREPARED'</code>, decision is <code>'COMMIT'</code> and all participants transition to <code>'COMMITTED'</code>; if ANY voted <code>'VOTE_ABORT'</code>, decision is <code>'ABORT'</code> and all participants transition to <code>'ABORTED'</code>.</li>
</ul>
<p>Return <code>{ decision, participantStates }</code> where <code>participantStates</code> maps <code>{ [id]: finalState }</code>.</p>`,
      functionName: 'simulateTwoPhaseCommit',
      starterCode: `/**
 * @param {Array<{id: string, canPrepare: boolean}>} participants
 * @param {boolean} coordinatorCrashBeforePhase2
 */
function simulateTwoPhaseCommit(participants, coordinatorCrashBeforePhase2) {
  // Implement 2PC Prepare/Commit protocol with coordinator-crash blocking state
}`,
      referenceSolution: `function simulateTwoPhaseCommit(participants, coordinatorCrashBeforePhase2) {
  const allPrepared = participants.every(p => p.canPrepare);
  const participantStates = {};

  if (!allPrepared) {
    for (const p of participants) {
      participantStates[p.id] = 'ABORTED';
    }
    return { decision: 'ABORT', participantStates };
  }

  if (coordinatorCrashBeforePhase2) {
    for (const p of participants) {
      participantStates[p.id] = 'IN_DOUBT_BLOCKED';
    }
    return { decision: 'COORDINATOR_CRASHED', participantStates };
  }

  for (const p of participants) {
    participantStates[p.id] = 'COMMITTED';
  }
  return { decision: 'COMMIT', participantStates };
}`,
      hints: [
        'Check whether every participant succeeds Phase 1 (<code>p.canPrepare === true</code>).',
        'Only when all prepared AND <code>coordinatorCrashBeforePhase2</code> is true do participants enter <code>IN_DOUBT_BLOCKED</code>.'
      ],
      tests: [
        {
          description: 'Commits atomically across all shards when every participant prepares cleanly',
          input: [[{ id: 'shard-A', canPrepare: true }, { id: 'shard-B', canPrepare: true }], false],
          expected: {
            decision: 'COMMIT',
            participantStates: { 'shard-A': 'COMMITTED', 'shard-B': 'COMMITTED' }
          }
        },
        {
          description: 'Aborts entire transaction when a single participant fails Phase 1',
          input: [[{ id: 'shard-A', canPrepare: true }, { id: 'shard-B', canPrepare: false }], false],
          expected: {
            decision: 'ABORT',
            participantStates: { 'shard-A': 'ABORTED', 'shard-B': 'ABORTED' }
          }
        },
        {
          description: 'Leaves prepared shards IN_DOUBT_BLOCKED on coordinator crash before Phase 2',
          input: [[{ id: 'shard-A', canPrepare: true }, { id: 'shard-B', canPrepare: true }], true],
          expected: {
            decision: 'COORDINATOR_CRASHED',
            participantStates: { 'shard-A': 'IN_DOUBT_BLOCKED', 'shard-B': 'IN_DOUBT_BLOCKED' }
          }
        }
      ]
    },
    {
      id: 'storage-48',
      title: 'Saga Orchestrator With Compensating Transactions',
      tier: 'Tier 6: Distributed Storage, Sharding, Replication & Compliance',
      difficulty: 'Expert',
      xp: 250,
      conceptExplanation: `<h4>Eventual Cross-Service Atomicity Without Distributed Locks</h4>
<p>Because microservices own private databases and cannot hold 2PC locks across network boundaries, distributed business workflows (e.g., <em>ReserveMargin → LockShares → SettleCash → IssueReceipt</em>) use the <strong>Saga Pattern</strong>:</p>
<ul>
  <li>Each forward step $T_i$ commits locally and registers a semantic <strong>Compensating Action</strong> $C_i$ (e.g., <code>ReleaseMargin</code>, <code>UnlockShares</code>).</li>
  <li>If step $T_k$ fails, the orchestrator executes compensating actions in <strong>strict reverse order</strong> ($C_{k-1} \rightarrow \dots \rightarrow C_1$)—remembering that the final step $T_k$ itself failed and did not commit, so only $1 \dots k-1$ are compensated!</li>
  <li><strong>Pivot Transaction:</strong> Steps after a point-of-no-return (like charging an irreversible settlement rail) must be retryable forward (<strong>Backward Recovery vs Forward Recovery</strong>).</li>
</ul>`,
      mendixRosetta: {
        title: 'Mendix Equivalent: Microflow Orchestrator Calling Multiple External REST APIs',
        explanation: 'When a Mendix workflow calls Inventory REST API, Payment API, and Shipping API in sequence, Payment failure cannot SQL-rollback Inventory. An Orchestrator Saga explicitly executes Compensating REST calls in reverse order.'
      },
      interviewQuestion: {
        targetFirms: 'Uber, Netflix, Airbnb, Stripe',
        question: 'Compare Orchestration vs Choreography Sagas, and explain why Saga compensating actions MUST be idempotent and commutative-safe.',
        whatInterviewerExpects: 'Central orchestrator vs event-driven choreography trade-offs, lack of Isolation (dirty reads visible mid-saga unless semantic locks like PENDING_RESERVE are used), and why retries on network timeouts demand idempotent compensations.',
        trapToAvoid: 'Claiming Sagas provide full ACID Isolation (they provide ACD, NOT Isolation!).',
        modelAnswer: '<p><strong>Choreography</strong> decouples services via domain events (great for 2–3 steps, becomes cyclic spaghetti at 8 steps), whereas <strong>Orchestration</strong> centralizes state machine flow and reverse compensations clearly. Crucially, Sagas lack <strong>Isolation</strong>: other requests can see intermediate committed steps (solved via semantic reservations like <code>PENDING</code> status). Every compensating endpoint must be <strong>idempotent</strong> so orchestrator crash-recovery retries never double-refund.</p>'
      },
      beginnerGuide: `<h4>Coordinating Multi-Service Business Flows Without Holding Locks</h4>
<p>Suppose placing an institutional trade touches 3 separate microservices, each with its own database: <strong>1. Margin Service</strong> (reserve $10k) → <strong>2. Custody Service</strong> (lock shares) → <strong>3. Cash Settlement</strong> (wire funds). If Step 3 fails because the bank rail is down, you cannot run a SQL <code>ROLLBACK</code> across three separate APIs!</p>
<h4>The Saga Pattern: Forward Steps + Reverse Compensations</h4>
<ol>
  <li><strong>Forward Local Commits:</strong> Each step <code>T_i</code> commits locally in its own database and defines an explicit undo action <code>C_i</code> (e.g., <code>ReleaseMargin</code>, <code>UnlockShares</code>).</li>
  <li><strong>Strict Reverse Compensation:</strong> If Step 3 fails (never committed!), the Saga Orchestrator walks backward through all <em>completed</em> steps in strict reverse order: <code>C_2 (UnlockShares) → C_1 (ReleaseMargin)</code>!</li>
  <li><strong>No Isolation (Crucial Caveat!):</strong> Unlike ACID, Sagas do <em>not</em> isolate intermediate steps—other users can see Step 1 committed before Step 3 finishes! Use semantic reservation statuses like <code>PENDING_HOLD</code> and make every compensation 100% <strong>idempotent</strong> so crash-recovery retries never double-refund!</li>
</ol>`,
      mendixComparison: {
        inMendix: "When a Mendix Microflow calls external Inventory, Payment, and Shipping REST APIs sequentially, a failure in Shipping cannot SQL-rollback Payment. Modeling an explicit Saga Orchestrator (with persisted <code>SagaState</code> and reverse Compensating REST microflows) keeps cross-system state consistent.",
        inFullStack: "In Temporal / Step Functions / Node Saga Orchestrators, persist saga step state durably, execute compensations in strict reverse order on failure, and guard every forward/compensate handler with idempotency keys.",
        mentalBridge: "A Saga is like booking a trip (Flight → Hotel → Car): if the Car rental sells out, you don't freeze time—you explicitly cancel the Hotel and then cancel the Flight in reverse."
      },
      realtimeExample: {
        title: "Durable Saga State Machine With Idempotent Reverse Compensations",
        scenario: "<strong>NexusTrade</strong> orchestrates a multi-venue settlement workflow where a custody failure automatically triggers idempotent reverse margin release.",
        code: `// Persisted Saga Step Execution Engine
async function runTradeSaga(sagaId, steps) {
  const completed = [];
  for (const step of steps) {
    try {
      await step.execute({ idempotencyKey: sagaId + ':' + step.name });
      completed.push(step);
    } catch (err) {
      // Failed step did NOT commit; compensate completed steps in strict reverse order!
      for (let i = completed.length - 1; i >= 0; i--) {
        const prev = completed[i];
        await prev.compensate({ idempotencyKey: sagaId + ':comp:' + prev.name });
      }
      return { status: 'COMPENSATED', failedAt: step.name };
    }
  }
  return { status: 'COMPLETED' };
}`,
        walkthrough: "Notice two guarantees: (1) the failing step itself is never compensated because it didn't commit (if its failure was an ambiguous network timeout, its idempotent execute/compensate checks status first); (2) reverse order undoes Step 2 before Step 1."
      },
      interviewQuestions: [
        {
          targetFirms: "Uber, Netflix, Airbnb, Stripe",
          question: "Compare Orchestration vs Choreography Sagas, and explain why Saga compensating actions MUST be idempotent and commutative-safe.",
          whatInterviewerExpects: "Central orchestrator vs event-driven choreography trade-offs, lack of Isolation (dirty reads visible mid-saga unless semantic locks like PENDING_RESERVE are used), and why retries on network timeouts demand idempotent compensations.",
          trapToAvoid: "Claiming Sagas provide full ACID Isolation (they provide ACD, NOT Isolation!).",
          modelAnswer: "<p><strong>Choreography</strong> decouples services via domain events (great for 2–3 steps, becomes cyclic spaghetti at 8 steps), whereas <strong>Orchestration</strong> centralizes state machine flow and reverse compensations clearly. Crucially, Sagas lack <strong>Isolation</strong>: other requests can see intermediate committed steps (solved via semantic reservations like <code>PENDING</code> status). Every compensating endpoint must be <strong>idempotent</strong> so orchestrator crash-recovery retries never double-refund.</p>"
        },
        {
          targetFirms: "Temporal, AWS Step Functions, DoorDash",
          question: "What is a \"Pivot Transaction\" in a Saga, and what is the difference between Compensatable, Pivot, and Retryable steps?",
          whatInterviewerExpects: "Compensatable steps (before the point-of-no-return) can be undone via <code>C_i</code>; the Pivot transaction is the irreversible step (e.g., wiring non-reversible funds)—if it succeeds, the Saga commits to **Forward Recovery** (retrying all subsequent Retryable steps until completion).",
          trapToAvoid: "Trying to write a \"compensating transaction\" for an irreversible external wire or email already sent.",
          modelAnswer: "<p>In Saga design, steps before the <strong>Pivot Transaction</strong> are <em>compensatable</em> (like reserving inventory). Once the irreversible Pivot Transaction succeeds (e.g., irreversible bank payout), backward compensation is impossible—every step after the pivot must be <strong>Retryable</strong> (guaranteed to succeed eventually via idempotent retries, known as <strong>Forward Recovery</strong>).</p>"
        }
      ],
      problemStatement: `<p>Implement <code>executeSagaWorkflow(steps)</code>.</p>
<ul>
  <li><code>steps</code>: ordered array of <code>{ name: string, actionName: string, compensateName: string, succeeds: boolean }</code>.</li>
  <li>Execute forward steps in order until either all succeed or the first step with <code>succeeds === false</code> fails.</li>
  <li>If a step fails, roll back by running <code>compensateName</code> for every previously succeeded step in <strong>strict reverse order</strong>.</li>
</ul>
<p>Return <code>{ status: 'COMPLETED'|'COMPENSATED', executedActions: string[], failedStep: string|null, executedCompensations: string[] }</code>.</p>`,
      functionName: 'executeSagaWorkflow',
      starterCode: `/**
 * @param {Array<{name: string, actionName: string, compensateName: string, succeeds: boolean}>} steps
 */
function executeSagaWorkflow(steps) {
  // Implement forward Saga execution and strict reverse-order compensation
}`,
      referenceSolution: `function executeSagaWorkflow(steps) {
  const executedActions = [];
  const completedSteps = [];

  for (const step of steps) {
    executedActions.push(step.actionName);
    if (!step.succeeds) {
      const executedCompensations = [];
      for (let i = completedSteps.length - 1; i >= 0; i--) {
        executedCompensations.push(completedSteps[i].compensateName);
      }
      return {
        status: 'COMPENSATED',
        executedActions,
        failedStep: step.name,
        executedCompensations
      };
    }
    completedSteps.push(step);
  }

  return {
    status: 'COMPLETED',
    executedActions,
    failedStep: null,
    executedCompensations: []
  };
}`,
      hints: [
        'Push each executed <code>actionName</code> when attempted; only push to <code>completedSteps</code> when <code>step.succeeds === true</code>.',
        'On failure, iterate <code>completedSteps</code> backward from <code>length - 1</code> down to <code>0</code> collecting <code>compensateName</code>.'
      ],
      tests: [
        {
          description: 'Compensates succeeded steps in strict reverse order when step 3 fails',
          input: [[
            { name: 'margin', actionName: 'RESERVE_MARGIN', compensateName: 'RELEASE_MARGIN', succeeds: true },
            { name: 'shares', actionName: 'LOCK_SHARES', compensateName: 'UNLOCK_SHARES', succeeds: true },
            { name: 'clearing', actionName: 'SETTLE_BANK', compensateName: 'VOID_BANK', succeeds: false },
            { name: 'receipt', actionName: 'SEND_EMAIL', compensateName: 'NOOP', succeeds: true }
          ]],
          expected: {
            status: 'COMPENSATED',
            executedActions: ['RESERVE_MARGIN', 'LOCK_SHARES', 'SETTLE_BANK'],
            failedStep: 'clearing',
            executedCompensations: ['UNLOCK_SHARES', 'RELEASE_MARGIN']
          }
        },
        {
          description: 'Completes cleanly with zero compensations when all steps succeed',
          input: [[
            { name: 's1', actionName: 'A1', compensateName: 'C1', succeeds: true },
            { name: 's2', actionName: 'A2', compensateName: 'C2', succeeds: true }
          ]],
          expected: {
            status: 'COMPLETED',
            executedActions: ['A1', 'A2'],
            failedStep: null,
            executedCompensations: []
          }
        },
        {
          description: 'Triggers zero compensations when very first step fails',
          input: [[
            { name: 's1', actionName: 'A1', compensateName: 'C1', succeeds: false }
          ]],
          expected: {
            status: 'COMPENSATED',
            executedActions: ['A1'],
            failedStep: 's1',
            executedCompensations: []
          }
        }
      ]
    },
    {
      id: 'storage-49',
      title: 'GDPR Right-to-Erasure Crypto-Shredding & Immutable Ledgers',
      tier: 'Tier 6: Distributed Storage, Sharding, Replication & Compliance',
      difficulty: 'Expert',
      xp: 275,
      conceptExplanation: `<h4>Reconciling GDPR Article 17 Erasure With Immutable Audit Logs</h4>
<p>Financial regulations require immutable 7-year audit logs and double-entry ledgers (plus offline WAL backups and Kafka logs that cannot easily execute <code>DELETE FROM logs WHERE user_id = 42</code>). Meanwhile, <strong>GDPR Article 17</strong> mandates erasing a user's Personal Data upon request!</p>
<p><strong>Crypto-Shredding Pattern:</strong></p>
<ol>
  <li>Assign every user a dedicated Data Encryption Key (<code>DEK</code>) stored in an isolated Keyring table.</li>
  <li>Encrypt PII fields (<code>fullName</code>, <code>email</code>, <code>panNumber</code>) inside immutable ledger records/events using that user's <code>DEK</code>, while keeping non-PII financial amounts (<code>amountCents</code>, <code>currency</code>) in clear form for balance reconciliation.</li>
  <li>On a GDPR erasure request, simply <strong>destroy (shred) the user's DEK</strong> in the keyring! Every historical log, replica, and immutable backup instantly turns into mathematically unrecoverable ciphertext (<code>[CRYPTO_SHREDDED]</code>) without altering a single financial ledger checksum!</li>
</ol>`,
      mendixRosetta: {
        title: 'Mendix Equivalent: Anonymization Microflows vs Per-Subject Key Crypto-Shredding',
        explanation: 'Mendix anonymization microflows only overwrite live DB rows, leaving PII exposed inside older DB snapshots and AuditTrail backups. Crypto-shredding per-user DEKs makes even historical backups permanently unreadable upon key deletion.'
      },
      interviewQuestion: {
        targetFirms: 'Stripe, Wise, Revolut, Deutsche Bank GCC',
        question: 'How do you satisfy GDPR "Right to be Forgotten" on an append-only Event-Sourced ledger or Kafka log without breaking financial totals or immutable backups?',
        whatInterviewerExpects: 'Explaining Crypto-Shredding (encrypting PII payloads with per-subject DEKs stored in a mutable KMS/keyring and destroying the DEK on erasure) while preserving non-PII monetary postings.',
        trapToAvoid: 'Proposing rewriting 7 years of immutable database backups and Kafka topics in place.',
        modelAnswer: '<p>We decouple PII from financial invariants using <strong>Crypto-Shredding</strong>. Every user gets a dedicated AES-256 Data Encryption Key (<code>DEK</code>) in an isolated Key Vault. Event payloads and ledger metadata encrypt PII fields with that user\'s DEK while storing monetary amounts and anonymized <code>subjectId</code> intact. Upon GDPR erasure, deleting the single DEK entry renders all historical copies across Kafka, S3 backups, and audit logs cryptographically unrecoverable while leaving balance sums 100% intact.</p>'
      },
      beginnerGuide: `<h4>The Conflict: Immutable Financial Audits vs GDPR "Right to Be Forgotten"</h4>
<p>Regulators require financial ledgers, Kafka event streams, and offline database backups to stay <strong>100% immutable for 7 years</strong>—you cannot rewrite historical ledger totals or edit S3 snapshots in place! Yet <strong>GDPR Article 17</strong> legally mandates erasing a user's personal data (<code>name</code>, <code>email</code>, <code>tax_id</code>) upon request.</p>
<h4>How Crypto-Shredding Solves Both Laws at Once</h4>
<ol>
  <li><strong>Per-User Encryption Key (<code>DEK</code>):</strong> Give every customer their own unique AES-256 Data Encryption Key stored in a separate mutable Key Vault table.</li>
  <li><strong>Separate PII From Money:</strong> Inside immutable ledger events, encrypt PII fields (<code>fullName</code>, <code>email</code>) using that user's <code>DEK</code>, while keeping non-PII financial numbers (<code>amount_cents</code>, <code>currency</code>, <code>subject_id</code>) intact.</li>
  <li><strong>Instant Cryptographic Erasure:</strong> When GDPR erasure arrives, simply <strong>delete (shred) the user's single <code>DEK</code></strong> from the Key Vault! Instantly, every historical row, Kafka topic, read replica, and 7-year-old backup turns into mathematically unreadable noise (<code>[CRYPTO_SHREDDED]</code>)—with zero broken ledger sums!</li>
</ol>`,
      mendixComparison: {
        inMendix: "Standard Mendix GDPR anonymization microflows only overwrite live columns in the primary database—leaving raw PII exposed inside historical database snapshots and AuditTrail backups. Crypto-shredding per-subject DEKs renders even offline backups permanently unreadable.",
        inFullStack: "Combine Envelope Encryption (per-user DEK wrapped by KMS Master KEK) with immutable PostgreSQL ledgers / Event Sourcing so deleting one row in <code>user_keyring</code> satisfies GDPR Article 17 everywhere simultaneously.",
        mentalBridge: "Instead of hunting down and burning a million photocopies of a locked diary across backups, throw away the diary's one key—every copy everywhere becomes unreadable gibberish instantly!"
      },
      realtimeExample: {
        title: "Per-Subject DEK Crypto-Shredding Across Immutable Ledger Events",
        scenario: "<strong>NexusTrade</strong> retains 7-year double-entry trade audit trails while honoring 24-hour GDPR Article 17 erasure across live databases, Kafka, and cold S3 backups.",
        code: `// Writing an immutable ledger audit record with Envelope Crypto-Shredding
const dek = await kmsVault.getOrCreateSubjectDek(userId);
const encryptedPii = aesGcmEncrypt(dek, JSON.stringify({ name: 'Varun S', pan: 'ABCDE1234F' }));

await db.query(
  'INSERT INTO immutable_audit_log (subject_id, amount_cents, pii_ciphertext) VALUES ($1, $2, $3)',
  [userId, 250000, encryptedPii]
);

// GDPR Article 17 Erasure Request:
// 1. Delete ONLY the subject's DEK from key_vault (never rewrite immutable_audit_log!)
await db.query('DELETE FROM subject_keyring WHERE subject_id = $1', [userId]);
// 2. Any future read sees missing DEK -> returns '[CRYPTO_SHREDDED]' while amount_cents sums stay 100% intact!`,
        walkthrough: "Deleting 1 row in <code>subject_keyring</code> cryptographically erases the user's PII across every historical database backup, Kafka partition, and replica without touching a single immutable <code>amount_cents</code> posting."
      },
      interviewQuestions: [
        {
          targetFirms: "Stripe, Wise, Revolut, Deutsche Bank GCC",
          question: "How do you satisfy GDPR \"Right to be Forgotten\" on an append-only Event-Sourced ledger or Kafka log without breaking financial totals or immutable backups?",
          whatInterviewerExpects: "Explaining Crypto-Shredding (encrypting PII payloads with per-subject DEKs stored in a mutable KMS/keyring and destroying the DEK on erasure) while preserving non-PII monetary postings.",
          trapToAvoid: "Proposing rewriting 7 years of immutable database backups and Kafka topics in place.",
          modelAnswer: "<p>We decouple PII from financial invariants using <strong>Crypto-Shredding</strong>. Every user gets a dedicated AES-256 Data Encryption Key (<code>DEK</code>) in an isolated Key Vault. Event payloads and ledger metadata encrypt PII fields with that user's DEK while storing monetary amounts and anonymized <code>subjectId</code> intact. Upon GDPR erasure, deleting the single DEK entry renders all historical copies across Kafka, S3 backups, and audit logs cryptographically unrecoverable while leaving balance sums 100% intact.</p>"
        },
        {
          targetFirms: "Coinbase, Adyen, Cloudflare",
          question: "What subtle leaks break Crypto-Shredding in practice if engineers are careless (e.g., <code>subject_id = email</code> or shared encryption keys)?",
          whatInterviewerExpects: "Using PII as the <code>subject_id</code>/partition key (like email/SSN instead of opaque random UUID), indexing unencrypted PII fields, caching decrypted PII in Redis without erasure purge, or reusing one global encryption key across all users.",
          trapToAvoid: "Putting <code>email</code> in plain text as the Kafka partition key or <code>subject_id</code> alongside <code>pii_ciphertext</code>.",
          modelAnswer: "<p>Crypto-shredding fails if PII leaks into unencrypted metadata! Common traps: (1) using email or phone as <code>subject_id</code> or Kafka message key instead of an opaque random UUID; (2) logging unencrypted PII into CloudWatch/Datadog; (3) leaving decrypted profiles cached in Redis without purging on erasure; or (4) encrypting multiple users under one shared key instead of strict per-subject DEKs.</p>"
        }
      ],
      problemStatement: `<p>Implement <code>applyGdprCryptoShredding(ledgerRecords, keyring, eraseUserIds)</code>.</p>
<ul>
  <li><code>ledgerRecords</code>: array of <code>{ txId, userId, amountCents, encryptedPii: { cipherText: string, keyId: string } }</code> where deterministic simulation format for readable PII is <code>cipherText = 'ENC(' + keyValue + ')::' + plainText</code> (so if <code>keyring[keyId]</code> exists and matches, you can extract <code>plainText</code>!).</li>
  <li><code>keyring</code>: <code>{ [keyId]: string }</code> mapping key IDs to secret key strings.</li>
  <li><code>eraseUserIds</code>: array of user IDs requesting GDPR deletion.</li>
</ul>
<p>Steps:</p>
<ol>
  <li>For each user in <code>eraseUserIds</code>, delete all <code>keyId</code> entries belonging to records of that user from a cloned keyring (<code>shreddedKeyIds</code> sorted ascending).</li>
  <li>Project every record into an audit view: <code>{ txId, userId, amountCents, piiDisplay }</code> where <code>piiDisplay</code> is the decrypted <code>plainText</code> if <code>keyring[keyId]</code> exists and matches <code>ENC(&lt;keyValue&gt;)::</code>, else <code>'[CRYPTO_SHREDDED]'</code>.</li>
  <li>Also verify financial audit integrity by computing <code>totalVolumeCents = sum(amountCents)</code> across ALL records (proving erasure leaves financial totals intact!).</li>
</ol>
<p>Return <code>{ shreddedKeyIds, remainingKeyring, totalVolumeCents, auditView }</code>.</p>`,
      functionName: 'applyGdprCryptoShredding',
      starterCode: `/**
 * @param {Array<{txId: string, userId: string, amountCents: number, encryptedPii: {cipherText: string, keyId: string}}>} ledgerRecords
 * @param {Object<string, string>} keyring
 * @param {string[]} eraseUserIds
 */
function applyGdprCryptoShredding(ledgerRecords, keyring, eraseUserIds) {
  // Implement GDPR DEK destruction and immutable financial ledger projection
}`,
      referenceSolution: `function applyGdprCryptoShredding(ledgerRecords, keyring, eraseUserIds) {
  const remainingKeyring = { ...keyring };
  const eraseSet = new Set(eraseUserIds || []);
  const shreddedSet = new Set();

  for (const rec of ledgerRecords) {
    if (eraseSet.has(rec.userId) && rec.encryptedPii && rec.encryptedPii.keyId) {
      const kId = rec.encryptedPii.keyId;
      if (Object.prototype.hasOwnProperty.call(remainingKeyring, kId)) {
        delete remainingKeyring[kId];
        shreddedSet.add(kId);
      }
    }
  }

  let totalVolumeCents = 0;
  const auditView = ledgerRecords.map(rec => {
    totalVolumeCents += rec.amountCents;
    const { cipherText, keyId } = rec.encryptedPii || {};
    const keyVal = keyId ? remainingKeyring[keyId] : undefined;
    const prefix = keyVal !== undefined ? 'ENC(' + keyVal + ')::' : null;
    const piiDisplay = prefix && cipherText && cipherText.startsWith(prefix)
      ? cipherText.slice(prefix.length)
      : '[CRYPTO_SHREDDED]';

    return {
      txId: rec.txId,
      userId: rec.userId,
      amountCents: rec.amountCents,
      piiDisplay
    };
  });

  return {
    shreddedKeyIds: [...shreddedSet].sort(),
    remainingKeyring,
    totalVolumeCents,
    auditView
  };
}`,
      hints: [
        'Destroy only the DEK keys in <code>remainingKeyring</code> for users in <code>eraseUserIds</code>; never delete or mutate the immutable <code>ledgerRecords</code> financial amounts!',
        'Verify the prefix <code>\'ENC(\' + keyVal + \')::\'</code> before exposing decrypted PII; otherwise return <code>\'[CRYPTO_SHREDDED]\'</code>.'
      ],
      tests: [
        {
          description: 'Crypto-shreds erased user PII while keeping remaining users readable and totalVolume intact',
          input: [
            [
              { txId: 'TX1', userId: 'U1', amountCents: 5000, encryptedPii: { cipherText: 'ENC(k1sec)::Varun S', keyId: 'dek-u1' } },
              { txId: 'TX2', userId: 'U2', amountCents: 3000, encryptedPii: { cipherText: 'ENC(k2sec)::Priya R', keyId: 'dek-u2' } }
            ],
            { 'dek-u1': 'k1sec', 'dek-u2': 'k2sec' },
            ['U1']
          ],
          expected: {
            shreddedKeyIds: ['dek-u1'],
            remainingKeyring: { 'dek-u2': 'k2sec' },
            totalVolumeCents: 8000,
            auditView: [
              { txId: 'TX1', userId: 'U1', amountCents: 5000, piiDisplay: '[CRYPTO_SHREDDED]' },
              { txId: 'TX2', userId: 'U2', amountCents: 3000, piiDisplay: 'Priya R' }
            ]
          }
        },
        {
          description: 'Preserves all decrypted PII when no erasures are requested',
          input: [
            [{ txId: 'TX9', userId: 'U9', amountCents: 1200, encryptedPii: { cipherText: 'ENC(k9)::Alex K', keyId: 'dek-u9' } }],
            { 'dek-u9': 'k9' },
            []
          ],
          expected: {
            shreddedKeyIds: [],
            remainingKeyring: { 'dek-u9': 'k9' },
            totalVolumeCents: 1200,
            auditView: [{ txId: 'TX9', userId: 'U9', amountCents: 1200, piiDisplay: 'Alex K' }]
          }
        },
        {
          description: 'Handles already-shredded key gracefully without error',
          input: [
            [{ txId: 'TX5', userId: 'U5', amountCents: 900, encryptedPii: { cipherText: 'ENC(gone)::Name', keyId: 'dek-u5' } }],
            {},
            ['U5']
          ],
          expected: {
            shreddedKeyIds: [],
            remainingKeyring: {},
            totalVolumeCents: 900,
            auditView: [{ txId: 'TX5', userId: 'U5', amountCents: 900, piiDisplay: '[CRYPTO_SHREDDED]' }]
          }
        }
      ]
    },
    {
      id: 'storage-50',
      title: 'NexusTrade ACID Ledger + Idempotency + Cache Invalidation Engine',
      tier: 'Tier 6: Distributed Storage, Sharding, Replication & Compliance',
      difficulty: 'Expert',
      xp: 300,
      conceptExplanation: `<h4>Capstone 4 Integration: End-to-End Financial Settlement Architecture</h4>
<p>In production at <strong>NexusTrade Enterprise</strong>, executing an institutional trade settlement unites every storage engineering invariant from Track 4:</p>
<ol>
  <li><strong>Idempotency Key Guard:</strong> Check <code>idempotency_keys</code> first—if an identical key already settled, return the exact cached settlement receipt without re-debiting!</li>
  <li><strong>Deadlock-Free Row Locking:</strong> Sort source, destination, and fee account IDs canonically (<code>ORDER BY id ASC FOR UPDATE</code>) before verifying balances.</li>
  <li><strong>Double-Entry Zero-Sum Posting + Transactional Outbox:</strong> Debit source, credit destination + clearing fee atomically, and append an <code>outbox_events</code> row inside the same ACID commit.</li>
  <li><strong>Cache-Aside Invalidation:</strong> Evict affected portfolio keys from Redis (<code>DEL</code>) on commit so stale cached balances are never served.</li>
</ol>`,
      mendixRosetta: {
        title: 'Mendix Equivalent: Capstone Enterprise Settlement Engine',
        explanation: 'Unifies Mendix-style domain entity integrity with production PostgreSQL row locks, idempotency deduplication, double-entry postings, transactional outbox emission, and Redis cache invalidation in one deterministic ACID unit.'
      },
      interviewQuestion: {
        targetFirms: 'Stripe, Goldman Sachs, Zerodha, Coinbase',
        question: 'Design the full PostgreSQL + Redis settlement path for transferring $10,000 from Trader A to Trader B with a 1% clearing fee, guaranteeing idempotency, zero deadlocks, and fresh reads.',
        whatInterviewerExpects: 'End-to-end architecture covering integer minor units, idempotency_keys deduplication, canonical sorted FOR UPDATE locking, double-entry postings (DEBIT A = CREDIT B + CREDIT FEE), atomic outbox event, and post-commit Redis DEL + session LSN tracking.',
        trapToAvoid: 'Missing idempotency deduplication, using floats, or failing to sort lock acquisition order.',
        modelAnswer: '<p>Inside a single PostgreSQL <code>BEGIN</code> transaction: (1) insert or lookup <code>idempotency_key</code> (returning stored receipt if already committed); (2) lock involved accounts via <code>SELECT ... WHERE id = ANY($sortedIds) ORDER BY id ASC FOR UPDATE</code> to prevent deadlocks; (3) verify integer cent sufficiency and insert balanced double-entry postings (<code>DEBIT A: 1000000</code>, <code>CREDIT B: 990000</code>, <code>CREDIT FEE: 10000</code>); (4) insert <code>outbox_events</code> row and <code>COMMIT</code>; (5) delete affected Redis balance cache keys and advance session LSN.</p>'
      },
      beginnerGuide: `<h4>Capstone Integration: Putting Every Storage Invariant Together</h4>
<p>In real production systems like <strong>NexusTrade Enterprise</strong>, none of these patterns live in isolation—a single institutional money transfer must survive network retries, concurrent opposing transfers, stale caches, and crash failures simultaneously!</p>
<h4>The 5-Step Production Settlement Pipeline</h4>
<ol>
  <li><strong>Idempotency Guard First:</strong> Check <code>idempotency_keys</code> inside the transaction. If the client retried after a Wi-Fi blip, return the exact saved receipt immediately—never double-charge!</li>
  <li><strong>Canonical Sorted Row Locks:</strong> Sort <code>[fromAccount, toAccount, feeAccount]</code> alphabetically and acquire <code>SELECT ... ORDER BY id ASC FOR UPDATE</code> so concurrent opposing transfers can never deadlock!</li>
  <li><strong>Balance Check &amp; Zero-Sum Double-Entry Postings:</strong> Verify integer <code>balance_cents &gt;= grossCents</code>; debit source for <code>grossCents</code>, credit destination for <code>grossCents - feeCents</code>, credit fee vault for <code>feeCents</code> (<code>SUM(DEBIT) === SUM(CREDIT)</code>).</li>
  <li><strong>Transactional Outbox + Receipt Save:</strong> Store the idempotency receipt and append an <code>outbox_events</code> row inside the <em>same</em> PostgreSQL commit!</li>
  <li><strong>Post-Commit Cache Invalidation:</strong> Evict affected portfolio keys from Redis (<code>DEL</code>) after commit so stale balances are never served!</li>
</ol>`,
      mendixComparison: {
        inMendix: "In traditional Mendix, a single Microflow mixes object edits, direct balance mutations, and synchronous REST calls—risking deadlocks, duplicate submits, and stale caches. Capstone 4 orchestrates explicit PostgreSQL ACID boundaries, canonical locks, idempotency, double-entry postings, outbox events, and Redis invalidation into one battle-tested settlement engine.",
        inFullStack: "This architecture mirrors Tier-1 fintech settlement cores (Stripe, Razorpay, Modern Treasury) using PostgreSQL ACID transactions + Redis Cache-Aside invalidation.",
        mentalBridge: "Every piece from Tiers 1–6 locks into place here: Integer Cents + Double-Entry + Sorted 2PL Locks + Transactional Outbox + Redis Cache-Aside DEL."
      },
      realtimeExample: {
        title: "NexusTrade End-to-End ACID Settlement Transaction in PostgreSQL + Redis",
        scenario: "Executing a $20.00 (2,000 cents) institutional settlement with a $0.50 clearing fee atomically under high concurrency and retry storms.",
        code: `BEGIN;
  -- 1. Claim idempotency key (if already committed, return cached receipt & exit!)
  INSERT INTO idempotency_keys (key, status) VALUES ($idemKey, 'IN_PROGRESS')
  ON CONFLICT (key) DO NOTHING;

  -- 2. Deadlock-free canonical sorted row locking
  SELECT id, balance_cents FROM accounts
  WHERE id = ANY($sortedAccountIds) ORDER BY id ASC FOR UPDATE;

  -- 3. Verify integer balance & update + append zero-sum double-entry postings
  --    DEBIT fromAccount (2000) == CREDIT toAccount (1950) + CREDIT feeVault (50)
  INSERT INTO ledger_postings (journal_id, account_id, direction, amount_cents) VALUES ...;
  INSERT INTO outbox_events (topic, payload) VALUES ('settlement.completed', ...);
  UPDATE idempotency_keys SET status = 'COMPLETED', receipt = $receipt WHERE key = $idemKey;
COMMIT;

-- 4. Post-commit Cache-Aside invalidation (never before COMMIT!)
await redis.del(['bal:' + fromAccount, 'bal:' + toAccount, 'bal:' + feeAccount]);`,
        walkthrough: "Notice the exact ordering: Idempotency check → Sorted <code>FOR UPDATE</code> locks → Double-Entry Postings + Outbox inside one <code>COMMIT</code> → Redis <code>DEL</code> only <em>after</em> commit durability is secured."
      },
      interviewQuestions: [
        {
          targetFirms: "Stripe, Goldman Sachs, Zerodha, Coinbase",
          question: "Design the full PostgreSQL + Redis settlement path for transferring $10,000 from Trader A to Trader B with a 1% clearing fee, guaranteeing idempotency, zero deadlocks, and fresh reads.",
          whatInterviewerExpects: "End-to-end architecture covering integer minor units, idempotency_keys deduplication, canonical sorted FOR UPDATE locking, double-entry postings (DEBIT A = CREDIT B + CREDIT FEE), atomic outbox event, and post-commit Redis DEL + session LSN tracking.",
          trapToAvoid: "Missing idempotency deduplication, using floats, or failing to sort lock acquisition order.",
          modelAnswer: "<p>Inside a single PostgreSQL <code>BEGIN</code> transaction: (1) insert or lookup <code>idempotency_key</code> (returning stored receipt if already committed); (2) lock involved accounts via <code>SELECT ... WHERE id = ANY($sortedIds) ORDER BY id ASC FOR UPDATE</code> to prevent deadlocks; (3) verify integer cent sufficiency and insert balanced double-entry postings (<code>DEBIT A: 1000000</code>, <code>CREDIT B: 990000</code>, <code>CREDIT FEE: 10000</code>); (4) insert <code>outbox_events</code> row and <code>COMMIT</code>; (5) delete affected Redis balance cache keys and advance session LSN.</p>"
        },
        {
          targetFirms: "PayPal, Adyen, Razorpay",
          question: "What if the API client retries an identical <code>Idempotency-Key</code> with a DIFFERENT transfer amount (e.g., $200 instead of $100), OR retries while the first request is still mid-flight?",
          whatInterviewerExpects: "Store a SHA-256 request payload hash alongside <code>idempotency_keys</code>: mismatching payload hash with same key MUST return <code>422 Unprocessable Entity</code> (preventing silent parameter tampering); concurrent in-flight duplicate returns <code>409 Conflict</code> (or awaits completion) rather than executing twice.",
          trapToAvoid: "Blindly returning the first cached receipt even when the client changed the transfer amount or recipient.",
          modelAnswer: "<p>An <code>idempotency_keys</code> table should store <code>request_hash</code> (SHA-256 of method, path, and canonical body) and <code>status</code> (<code>IN_PROGRESS | COMPLETED</code>). If a duplicate key arrives while <code>IN_PROGRESS</code>, return <code>409 Conflict</code> with <code>Retry-After</code> (or wait briefly on the lock). If <code>COMPLETED</code> and <code>request_hash</code> matches, replay the stored response; if <code>request_hash</code> differs, fail loudly with <code>422 Unprocessable Entity</code> so bugs or tampering are caught immediately.</p>"
        }
      ],
      problemStatement: `<p>Implement <code>executeNexusLedgerTransfer(state, txRequest)</code> integrating Capstone 4 invariants.</p>
<p><code>state</code> shape:</p>
<pre><code>{
  balances: { [accountId]: number }, // integer cents
  idempotencyStore: { [idemKey]: Object },
  journalEntries: Array,
  outbox: Array,
  redisCache: { [accountId]: number }
}</code></pre>
<p><code>txRequest</code>: <code>{ idempotencyKey, journalId, fromAccount, toAccount, feeAccount, grossCents, feeCents }</code>.</p>
<p>Execution flow (do not mutate input <code>state</code>):</p>
<ol>
  <li><strong>Idempotency:</strong> If <code>idempotencyKey</code> exists in <code>idempotencyStore</code>, immediately return <code>{ status: 'IDEMPOTENT_REPLAY', receipt: idempotencyStore[idempotencyKey], lockOrder: [], state: clonedState }</code>.</li>
  <li><strong>Validation &amp; Canonical Locking:</strong> Compute sorted unique <code>lockOrder</code> across <code>[fromAccount, toAccount, feeAccount]</code>. Reject with <code>status: 'INVALID_REQUEST'</code> if <code>grossCents &lt;= 0</code>, <code>feeCents &lt; 0</code>, <code>feeCents &gt;= grossCents</code>, <code>fromAccount === toAccount</code>, or any account missing from <code>balances</code>. Reject with <code>status: 'INSUFFICIENT_FUNDS'</code> if <code>balances[fromAccount] &lt; grossCents</code>.</li>
  <li><strong>Atomic Settlement:</strong> Compute <code>netCents = grossCents - feeCents</code>. Debit <code>fromAccount</code> by <code>grossCents</code>; credit <code>toAccount</code> by <code>netCents</code>; credit <code>feeAccount</code> by <code>feeCents</code>. Append journal entry <code>{ journalId, totalDebits: grossCents, totalCredits: netCents + feeCents }</code>, append outbox event <code>{ type: 'TRANSFER_SETTLED', journalId, fromAccount, toAccount, grossCents }</code>, delete <code>fromAccount</code>, <code>toAccount</code>, and <code>feeAccount</code> from <code>redisCache</code>, store receipt <code>{ journalId, netCents, feeCents }</code> under <code>idempotencyStore[idempotencyKey]</code>, and return <code>{ status: 'SETTLED', receipt, lockOrder, state: nextState }</code>.</li>
</ol>`,
      functionName: 'executeNexusLedgerTransfer',
      starterCode: `/**
 * @param {{ balances: Object, idempotencyStore: Object, journalEntries: Array, outbox: Array, redisCache: Object }} state
 * @param {{ idempotencyKey: string, journalId: string, fromAccount: string, toAccount: string, feeAccount: string, grossCents: number, feeCents: number }} txRequest
 */
function executeNexusLedgerTransfer(state, txRequest) {
  // Implement NexusTrade Capstone 4 ACID Ledger + Idempotency + Outbox + Cache Invalidation
}`,
      referenceSolution: `function executeNexusLedgerTransfer(state, txRequest) {
  const nextState = {
    balances: { ...state.balances },
    idempotencyStore: { ...state.idempotencyStore },
    journalEntries: state.journalEntries.map(j => ({ ...j })),
    outbox: state.outbox.map(o => ({ ...o })),
    redisCache: { ...state.redisCache }
  };

  if (Object.prototype.hasOwnProperty.call(nextState.idempotencyStore, txRequest.idempotencyKey)) {
    return {
      status: 'IDEMPOTENT_REPLAY',
      receipt: { ...nextState.idempotencyStore[txRequest.idempotencyKey] },
      lockOrder: [],
      state: nextState
    };
  }

  const lockOrder = [...new Set([txRequest.fromAccount, txRequest.toAccount, txRequest.feeAccount])].sort();

  const hasAccounts =
    Object.prototype.hasOwnProperty.call(nextState.balances, txRequest.fromAccount) &&
    Object.prototype.hasOwnProperty.call(nextState.balances, txRequest.toAccount) &&
    Object.prototype.hasOwnProperty.call(nextState.balances, txRequest.feeAccount);

  if (
    !hasAccounts ||
    !Number.isInteger(txRequest.grossCents) ||
    !Number.isInteger(txRequest.feeCents) ||
    txRequest.grossCents <= 0 ||
    txRequest.feeCents < 0 ||
    txRequest.feeCents >= txRequest.grossCents ||
    txRequest.fromAccount === txRequest.toAccount
  ) {
    return { status: 'INVALID_REQUEST', receipt: null, lockOrder, state: nextState };
  }

  if (nextState.balances[txRequest.fromAccount] < txRequest.grossCents) {
    return { status: 'INSUFFICIENT_FUNDS', receipt: null, lockOrder, state: nextState };
  }

  const netCents = txRequest.grossCents - txRequest.feeCents;
  nextState.balances[txRequest.fromAccount] -= txRequest.grossCents;
  nextState.balances[txRequest.toAccount] += netCents;
  nextState.balances[txRequest.feeAccount] += txRequest.feeCents;

  nextState.journalEntries.push({
    journalId: txRequest.journalId,
    totalDebits: txRequest.grossCents,
    totalCredits: netCents + txRequest.feeCents
  });

  nextState.outbox.push({
    type: 'TRANSFER_SETTLED',
    journalId: txRequest.journalId,
    fromAccount: txRequest.fromAccount,
    toAccount: txRequest.toAccount,
    grossCents: txRequest.grossCents
  });

  delete nextState.redisCache[txRequest.fromAccount];
  delete nextState.redisCache[txRequest.toAccount];
  delete nextState.redisCache[txRequest.feeAccount];

  const receipt = {
    journalId: txRequest.journalId,
    netCents,
    feeCents: txRequest.feeCents
  };
  nextState.idempotencyStore[txRequest.idempotencyKey] = receipt;

  return { status: 'SETTLED', receipt, lockOrder, state: nextState };
}`,
      hints: [
        'Check <code>idempotencyStore</code> first before modifying balances or evicting Redis keys.',
        'Sort deduplicated account IDs via <code>[...new Set([...])].sort()</code>, apply balanced postings, push outbox event, and <code>delete</code> touched keys from <code>redisCache</code>.'
      ],
      tests: [
        {
          description: 'Executes atomic double-entry settlement, emits outbox event, and invalidates touched Redis keys',
          input: [
            {
              balances: { traderB: 1000, traderA: 5000, feeVault: 0 },
              idempotencyStore: {},
              journalEntries: [],
              outbox: [],
              redisCache: { traderA: 5000, traderB: 1000, untouched: 999 }
            },
            {
              idempotencyKey: 'idem-001',
              journalId: 'J-1',
              fromAccount: 'traderA',
              toAccount: 'traderB',
              feeAccount: 'feeVault',
              grossCents: 2000,
              feeCents: 50
            }
          ],
          expected: {
            status: 'SETTLED',
            receipt: { journalId: 'J-1', netCents: 1950, feeCents: 50 },
            lockOrder: ['feeVault', 'traderA', 'traderB'],
            state: {
              balances: { traderB: 2950, traderA: 3000, feeVault: 50 },
              idempotencyStore: { 'idem-001': { journalId: 'J-1', netCents: 1950, feeCents: 50 } },
              journalEntries: [{ journalId: 'J-1', totalDebits: 2000, totalCredits: 2000 }],
              outbox: [{ type: 'TRANSFER_SETTLED', journalId: 'J-1', fromAccount: 'traderA', toAccount: 'traderB', grossCents: 2000 }],
              redisCache: { untouched: 999 }
            }
          }
        },
        {
          description: 'Replays cached settlement receipt on duplicate idempotencyKey without double-charging',
          input: [
            {
              balances: { traderA: 3000, traderB: 2950, feeVault: 50 },
              idempotencyStore: { 'idem-001': { journalId: 'J-1', netCents: 1950, feeCents: 50 } },
              journalEntries: [{ journalId: 'J-1', totalDebits: 2000, totalCredits: 2000 }],
              outbox: [],
              redisCache: {}
            },
            {
              idempotencyKey: 'idem-001',
              journalId: 'J-1',
              fromAccount: 'traderA',
              toAccount: 'traderB',
              feeAccount: 'feeVault',
              grossCents: 2000,
              feeCents: 50
            }
          ],
          expected: {
            status: 'IDEMPOTENT_REPLAY',
            receipt: { journalId: 'J-1', netCents: 1950, feeCents: 50 },
            lockOrder: [],
            state: {
              balances: { traderA: 3000, traderB: 2950, feeVault: 50 },
              idempotencyStore: { 'idem-001': { journalId: 'J-1', netCents: 1950, feeCents: 50 } },
              journalEntries: [{ journalId: 'J-1', totalDebits: 2000, totalCredits: 2000 }],
              outbox: [],
              redisCache: {}
            }
          }
        },
        {
          description: 'Rejects insufficient funds atomically without emitting outbox or mutating cache',
          input: [
            {
              balances: { traderA: 100, traderB: 0, feeVault: 0 },
              idempotencyStore: {},
              journalEntries: [],
              outbox: [],
              redisCache: { traderA: 100 }
            },
            {
              idempotencyKey: 'idem-002',
              journalId: 'J-2',
              fromAccount: 'traderA',
              toAccount: 'traderB',
              feeAccount: 'feeVault',
              grossCents: 500,
              feeCents: 10
            }
          ],
          expected: {
            status: 'INSUFFICIENT_FUNDS',
            receipt: null,
            lockOrder: ['feeVault', 'traderA', 'traderB'],
            state: {
              balances: { traderA: 100, traderB: 0, feeVault: 0 },
              idempotencyStore: {},
              journalEntries: [],
              outbox: [],
              redisCache: { traderA: 100 }
            }
          }
        }
      ]
    }
  ]
};
