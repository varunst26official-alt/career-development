/**
 * Dataford Full-Stack Enterprise Academy
 * Track 3: API Architecture, Protocols & Next.js 15 Full-Stack Backend
 * 50 Progressive Units + Capstone 3 (NexusTrade Next.js 15 Decoupled Gateway & Idempotent Order Engine)
 */
window.TRACK_DATA = window.TRACK_DATA || {};

window.TRACK_DATA['track-api'] = {
  id: 'track-api',
  title: 'Track 3: API Architecture, Protocols & Next.js 15 Backend',
  description: 'Master HTTP/2, REST semantics, Distributed Rate Limiting, GraphQL DataLoader, WebSockets/SSE, Next.js 15 RSC & Caching, and Idempotent Gateways.',
  icon: '🌐',
  capstone: {
    id: 'capstone-api-3',
    title: 'Capstone 3: NexusTrade Next.js 15 Decoupled Gateway & Idempotent Order Engine',
    project: 'NexusTrade Enterprise',
    estimatedHours: '16–20 hours',
    summary: 'Design and implement a production-grade Next.js 15 App Router Backend-for-Frontend (BFF) and API Gateway decoupling React 18 UIs from legacy Mendix Headless OData v4 / PostgreSQL services—featuring Edge middleware JWT/RBAC guards, Sliding-Window Redis rate limiting, RSC Flight serialization & PPR streaming, Stripe-grade Idempotency key locking, Transactional Outbox + Saga compensations, and live WebSocket Delta Order-Book fanout.',
    architectureDiagram: `flowchart TD
    CLIENT["React 18 / Next.js 15 Client<br/>(RSC + PPR + WS Order Book)"] -->|HTTPS + HttpOnly JWT + Idempotency-Key| EDGE["Next.js 15 Edge Middleware<br/>(CORS, Auth, Canary Split, W3C traceparent)"]
    EDGE --> RL["API Gateway Pipeline<br/>(Sliding-Window Rate Limit + Singleflight)"]
    RL --> SA["Next.js 15 Server Actions & Route Handlers<br/>(Origin CSRF + Strict Zod DTO + revalidateTag)"]
    SA --> IDEM["Stripe-Grade Idempotency Engine<br/>(IN_PROGRESS 409 / Payload Hash 422 / Replay)"]
    IDEM --> SAGA["Distributed Order Saga + Double-Entry Ledger<br/>(Hold -> Capture -> Compensate)"]
    SAGA --> OUTBOX["Transactional Outbox + CDC Relay"]
    SAGA --> MX["Headless Mendix 10 OData v4 / REST Bridge"]
    OUTBOX --> WS["WebSocket & SSE Delta Fanout<br/>(Snapshot + Sequence Sync)"]`,
    techStack: [
      'Next.js 15 App Router (RSC Flight Protocol, PPR, `after()`, `React.cache()`, `revalidateTag`)',
      'REST / RFC 9457 Problem JSON / Conditional ETags & Keyset Cursor Pagination',
      'Distributed Rate Limiting (Token Bucket & Sliding Window Counter) + `singleflight`',
      'GraphQL `DataLoader` Microtask Batching, AST Complexity Caps, WebSockets & SSE',
      'Stripe-Grade Idempotency State Machine, Transactional Outbox, Sagas & Mendix OData v4 Bridge'
    ],
    steps: [
      {
        step: 1,
        title: 'Edge Gateway Security, CORS, Rate Limiting & W3C Tracing',
        description: 'Build Edge middleware and gateway guards enforcing strict origin CORS (no wildcard with credentials), JWKS key rotation, RBAC/ABAC tenant isolation, Sliding-Window Redis rate limits, and `traceparent` propagation.',
        deliverables: [
          'Zero-trust JWKS verifier with `kid` lookup and revocation checks',
          'RFC 9457 `application/problem+json` error serializer with production stack redaction'
        ]
      },
      {
        step: 2,
        title: 'Next.js 15 App Router, RSC Boundaries & PPR Shell Split',
        description: 'Architect Server Components with `React.cache()` request-scoped memoization, explicit Server-to-Client serialization boundary guards, Next.js 15 uncached-by-default `fetch()` + `revalidateTag()`, and `after()` non-blocking audit logs.',
        deliverables: [
          'Partial Prerendering (PPR) static shell with streamed `<Suspense>` dynamic portfolio holes',
          'CSRF-hardened Server Action pipeline with Zod mass-assignment stripping'
        ]
      },
      {
        step: 3,
        title: 'Stripe-Grade Idempotent Order Engine & Double-Entry Ledger',
        description: 'Implement a persistent Idempotency state machine (`IN_PROGRESS` 409 lock, payload digest mismatch 422, deterministic cached replay) driving a Hold -> Capture -> Release double-entry balance ledger.',
        deliverables: [
          'Zero double-spend under concurrent duplicate `POST /orders` network retries',
          'Order Saga orchestrator executing reverse compensating actions on venue failure'
        ]
      },
      {
        step: 4,
        title: 'Transactional Outbox, Mendix OData v4 Bridge & Delta Order Book',
        description: 'Bridge decoupled Next.js DTOs to Mendix Headless OData v4 endpoints with injection-safe `$filter` compilation, publish domain events reliably via Transactional Outbox, and push live sequence-synced deltas over WebSockets/SSE.',
        deliverables: [
          'Safe OData v4 adapter translating typed client queries to Mendix APIs',
          'WebSocket snapshot + delta sequence synchronizer with `Last-Event-ID` SSE replay'
        ]
      },
      {
        step: 5,
        title: 'SLO Burn-Rate Monitoring & Multi-Tenant Fair Isolation',
        description: 'Protect the gateway from noisy-neighbor tenant bursts with Weighted Fair Queuing and monitor multi-window error-budget burn rates (`5m/1h` and `30m/6h`) for 99.95% SLA compliance.',
        deliverables: [
          'Per-tenant concurrency caps preventing single-tenant traffic storms from degrading peers',
          'Automated fast-burn vs slow-burn SLO alerting dashboard'
        ]
      }
    ],
    acceptanceCriteria: [
      'Duplicate concurrent `POST /api/v1/orders` with identical `Idempotency-Key` returns 409 while in-flight and exact replayed 201 payload once settled—never double-charging.',
      'Reusing an `Idempotency-Key` with a modified order quantity or price deterministically returns `422 Unprocessable Entity`.',
      'Next.js 15 `Server Actions` verify `Origin` vs `Host` headers and strip unpermitted fields (`role`, `balance`) via strict DTO schemas.',
      'No unserializable class instances, functions, or secret tokens cross the RSC Server-to-Client Flight boundary.',
      'Mendix Headless OData v4 bridge escapes all filter literals and enforces tenant isolation on every `$filter` query.',
      'WebSocket order-book clients reconcile initial REST snapshot with buffered deltas cleanly with zero sequence gaps.'
    ],
    mendixComparison: 'Traditional Mendix apps couple UI state, business microflows, and database commits into a single stateful server runtime—making public API rate limiting, SSR streaming, and multi-channel idempotency rigid. This decoupled Next.js 15 + API Gateway architecture treats Mendix cleanly as a headless domain engine behind stateless edge caching, idempotent order locks, and real-time WebSockets.'
  },
  challenges: [
    // =========================================================================
    // TIER 1: HTTP/1.1, HTTP/2, REST Semantics & Input Validation (Units 01–08)
    // =========================================================================
    {
      id: 'api-01',
      title: 'HTTP Content Negotiation (Accept q-Values & 406)',
      tier: 'Tier 1: HTTP & REST Semantics',
      difficulty: 'Beginner',
      xp: 100,
      conceptExplanation: `
        <p>RESTful APIs decouple resource identity (URI) from wire representation (JSON, CSV, Protobuf, HTML) using <strong>Server-Driven Content Negotiation</strong> via the HTTP <code>Accept</code> header defined in RFC 9110.</p>
        <h4>How Quality Factors (q-Values) & Specificity Rank</h4>
        <ul>
          <li>Clients send weighted media ranges such as <code>application/json;q=0.9, text/csv;q=1.0, */*;q=0.1</code> (default <code>q = 1.0</code> when omitted).</li>
          <li>When matching against server-supported types, an exact match (<code>application/json</code>) beats a type wildcard (<code>application/*</code>), which beats a global wildcard (<code>*/*</code>).</li>
          <li>A weight of <code>q=0</code> explicitly forbids that media type! If no supported representation matches with <code>q &gt; 0</code>, the gateway must return <strong><code>406 Not Acceptable</code></strong> rather than silently sending the wrong format.</li>
        </ul>
      `,
      mendixRosetta: {
        title: 'Mendix Equivalent: Published REST Export Mapping Selection',
        explanation: 'Mendix Published REST operations normally hardcode JSON or XML Export Mappings per endpoint. A decoupled Node/Next.js API negotiates Accept headers dynamically across JSON, NDJSON, or CSV exports from one resource URI.'
      },
      interviewQuestion: {
        targetFirms: 'Stripe / Shopify / Amazon',
        question: 'How does an HTTP server resolve `Accept: text/html, application/json;q=0.9, */*;q=0.1` when it only supports `["application/json", "text/csv"]`, and when should it return 406 vs 415?',
        whatInterviewerExpects: 'Precise distinction between `406 Not Acceptable` (server cannot produce any response format matching client `Accept` header) and `415 Unsupported Media Type` (client sent request body in unsupported `Content-Type`), plus `q`-value & specificity ranking.',
        trapToAvoid: 'Confusing 406 (response `Accept` mismatch) with 415 (request `Content-Type` mismatch), or ignoring `q=0` exclusions.',
        modelAnswer: 'First compare <strong>406 vs 415</strong>: <code>415 Unsupported Media Type</code> rejects an incoming request body whose <code>Content-Type</code> the server cannot parse, whereas <code>406 Not Acceptable</code> rejects a request whose <code>Accept</code> header forbids every response format the server can generate. For <code>Accept: text/html, application/json;q=0.9, */*;q=0.1</code> against <code>["application/json", "text/csv"]</code>, <code>application/json</code> matches exactly with <code>q=0.9</code> while <code>text/csv</code> only matches <code>*/*</code> with <code>q=0.1</code>, so the server selects <code>application/json</code> and sets <code>Vary: Accept</code> so CDNs cache each variant separately.'
      },
      beginnerGuide: `
        <h3>Why One URL Should Speak Multiple Data Formats</h3>
              <p>Imagine building an order history endpoint <code>/api/v1/orders</code> for NexusTrade. Your React dashboard wants JSON, your finance team wants a downloadable CSV spreadsheet for Excel, and a legacy partner wants XML. Beginners often invent three separate URLs like <code>/orders.json</code>, <code>/orders.csv</code>, and <code>/orders.xml</code>. HTTP already solves this cleanly through <strong>Content Negotiation</strong>: one resource URI, multiple wire representations negotiated via the <code>Accept</code> request header.</p>
              <h4>What Breaks in APIs Without It</h4>
              <ul>
                <li><strong>Silent Wrong-Format Responses:</strong> Ignoring <code>Accept</code> and always returning JSON causes CSV exporters or strict XML clients to crash with parse errors instead of receiving a clear <code>406 Not Acceptable</code>.</li>
                <li><strong>CDN Cache Poisoning:</strong> Serving JSON and CSV from the same URL without setting <code>Vary: Accept</code> causes Cloudflare or CloudFront to cache the JSON payload and hand it to a client asking for CSV!</li>
              </ul>
              <h4>Step-by-Step Mental Model</h4>
              <ol>
                <li>Parse every comma-separated media range in <code>Accept</code> along with its quality weight <code>q</code> (defaults to <code>1.0</code> if omitted, <code>0</code> means explicitly forbidden).</li>
                <li>Rank matches by <strong>specificity</strong> first: exact match (<code>application/json</code>) beats type wildcard (<code>application/*</code>), which beats global wildcard (<code>*/*</code>).</li>
                <li>Among equal specificity matches, pick the highest <code>q &gt; 0</code>. If none match with <code>q &gt; 0</code>, return <code>406 Not Acceptable</code> and always set <code>Vary: Accept</code> on valid responses.</li>
              </ol>
      `,
      mendixComparison: {
        inMendix: "In Mendix Studio Pro, a Published REST Service operation binds to a single Export Mapping (JSON or XML) chosen at design time. Supporting CSV alongside JSON usually forces you to build a second REST operation or a manual Java Action writing a String response.",
        inFullStack: "In Next.js 15 Route Handlers or Node.js gateways, one endpoint inspects <code>request.headers.get(\"accept\")</code>, negotiates the highest-ranked supported format (JSON, CSV, NDJSON), serializes from one domain query, and sets <code>Content-Type</code> + <code>Vary: Accept</code>.",
        mentalBridge: "Think of HTTP Content Negotiation as choosing the right Mendix Export Mapping dynamically at runtime based on the caller’s <code>Accept</code> header instead of duplicating endpoints."
      },
      realtimeExample: {
        title: "NexusTrade Multi-Format Trade Blotter Export Route (Next.js 15)",
        scenario: "Traders view live fills as JSON in the web terminal while institutional compliance downloads the exact same trade blotter as CSV—handled by one Next.js 15 Route Handler with strict 406 enforcement and CDN-safe Vary headers.",
        code: "// app/api/v1/trades/route.ts\nimport { NextRequest, NextResponse } from 'next/server';\n\nconst SUPPORTED = ['application/json', 'text/csv'] as const;\n\nexport async function GET(req: NextRequest) {\n  const accept = req.headers.get('accept') || '*/*';\n  const best = negotiateAccept(accept, [...SUPPORTED]); // prefers exact > wildcard > q-score\n\n  if (!best) {\n    return NextResponse.json(\n      { error: 'Not Acceptable', supported: SUPPORTED },\n      { status: 406, headers: { Vary: 'Accept' } }\n    );\n  }\n\n  const trades = await fetchUserTrades(req);\n  if (best === 'text/csv') {\n    const csv = ['id,symbol,qty,price', ...trades.map(t => [t.id, t.symbol, t.qty, t.price].join(','))].join('\\n');\n    return new NextResponse(csv, {\n      status: 200,\n      headers: { 'Content-Type': 'text/csv; charset=utf-8', Vary: 'Accept' }\n    });\n  }\n\n  return NextResponse.json({ trades }, { status: 200, headers: { Vary: 'Accept' } });\n}",
        walkthrough: "The handler reads the incoming <code>Accept</code> header once, runs RFC 9110 specificity + quality ranking, and immediately rejects unsupported formats with <code>406</code>. Every response—whether <code>200</code> or <code>406</code>—includes <code>Vary: Accept</code> so edge caches keep JSON and CSV variants isolated."
      },
      interviewQuestions: [
        {
          "targetFirms": "Stripe / Shopify / Amazon",
          "question": "How does an HTTP server resolve `Accept: text/html, application/json;q=0.9, */*;q=0.1` when it only supports `[\"application/json\", \"text/csv\"]`, and when should it return 406 vs 415?",
          "whatInterviewerExpects": "Precise distinction between `406 Not Acceptable` (server cannot produce any response format matching client `Accept` header) and `415 Unsupported Media Type` (client sent request body in unsupported `Content-Type`), plus `q`-value & specificity ranking.",
          "trapToAvoid": "Confusing 406 (response `Accept` mismatch) with 415 (request `Content-Type` mismatch), or ignoring `q=0` exclusions.",
          "modelAnswer": "First compare <strong>406 vs 415</strong>: <code>415 Unsupported Media Type</code> rejects an incoming request body whose <code>Content-Type</code> the server cannot parse, whereas <code>406 Not Acceptable</code> rejects a request whose <code>Accept</code> header forbids every response format the server can generate. For <code>Accept: text/html, application/json;q=0.9, */*;q=0.1</code> against <code>[\"application/json\", \"text/csv\"]</code>, <code>application/json</code> matches exactly with <code>q=0.9</code> while <code>text/csv</code> only matches <code>*/*</code> with <code>q=0.1</code>, so the server selects <code>application/json</code> and sets <code>Vary: Accept</code> so CDNs cache each variant separately."
        },
        {
          "targetFirms": "Cloudflare / Fastly / Vercel",
          "question": "Why must a server using Content Negotiation emit the <code>Vary: Accept</code> response header, and what happens if a client sends <code>Accept: application/json;q=0</code>?",
          "whatInterviewerExpects": "Understanding how CDNs key cached responses by URL plus headers listed in <code>Vary</code>, and recognizing that <code>q=0</code> explicitly forbids a format (even if <code>*/*</code> is present at higher/lower priority depending on specificity).",
          "trapToAvoid": "Saying <code>q=0</code> just means low priority—per RFC 9110, <code>q=0</code> means \"not acceptable\" and disqualifies an exact match!",
          "modelAnswer": "Without <code>Vary: Accept</code>, a CDN caches the first representation (say <code>text/csv</code>) under the bare URL key and serves CSV to subsequent browsers expecting JSON. Additionally, <code>q=0</code> acts as an explicit exclusion rule: if a client sends <code>application/json;q=0, */*;q=0.8</code>, the exact match <code>application/json</code> has <code>q=0</code>, so the server must NOT pick JSON via <code>*/*</code>."
        },
        {
          "targetFirms": "Stripe / Shopify",
          "question": "How should an API handle a client that omits the <code>Accept</code> header completely versus sending an empty string?",
          "whatInterviewerExpects": "RFC 9110 specifies that a missing <code>Accept</code> header means the client accepts any media type (equivalent to <code>*/*</code>), so the server returns its default primary format (usually the first item in <code>supportedTypes</code>).",
          "trapToAvoid": "Returning 406 when <code>Accept</code> is absent—tools like <code>curl</code> or minimal health-checkers may omit it or send <code>*/*</code>.",
          "modelAnswer": "Per RFC 9110, an absent or empty <code>Accept</code> header is treated as <code>*/*</code> with <code>q=1.0</code>, allowing the server to return its preferred default media type (such as <code>application/json</code>) cleanly with <code>200 OK</code>."
        }
      ],
      problemStatement: `
        <p>Implement <code>negotiateHttpResponse(acceptHeader, supportedTypes)</code> per RFC 9110.</p>
        <ul>
          <li><code>acceptHeader</code>: string like <code>"application/json, text/*;q=0.8, */*;q=0.1"</code> (if empty/null, treat as <code>"*/*"</code>).</li>
          <li><code>supportedTypes</code>: ordered array of server MIME types (e.g. <code>['application/json', 'text/csv']</code>).</li>
          <li>For each supported type, find the <strong>most specific</strong> matching range in <code>acceptHeader</code>: specificity <code>3</code> = exact <code>type/subtype</code>, <code>2</code> = <code>type/*</code>, <code>1</code> = <code>*/*</code> (if multiple equal-specificity rules exist, take highest <code>q</code>). That matching rule supplies the candidate's effective <code>q</code>!</li>
          <li>Pick the supported type with highest effective <code>q &gt; 0</code> (tie-break by highest specificity, then earliest position in <code>supportedTypes</code>).</li>
          <li>If none match with <code>q &gt; 0</code>, return <code>{ status: 406, contentType: null, q: 0 }</code>; otherwise return <code>{ status: 200, contentType, q }</code>.</li>
        </ul>
        <pre><code>negotiateHttpResponse('text/html, application/json;q=0.9, */*;q=0.1', ['text/csv', 'application/json'])
// text/csv -> q=0.1 (*/*); application/json -> q=0.9 => { status: 200, contentType: 'application/json', q: 0.9 }</code></pre>
      `,
      functionName: 'negotiateHttpResponse',
      starterCode: `/**
 * Resolves RFC 9110 Accept header content negotiation with specificity and q-value ranking.
 * @param {string} acceptHeader
 * @param {string[]} supportedTypes
 * @returns {{status: number, contentType: string|null, q: number}}
 */
function negotiateHttpResponse(acceptHeader, supportedTypes) {
  // Implement
}`,
      referenceSolution: `function negotiateHttpResponse(acceptHeader, supportedTypes) {
  if (!Array.isArray(supportedTypes) || supportedTypes.length === 0) {
    return { status: 406, contentType: null, q: 0 };
  }

  const raw = !acceptHeader || !acceptHeader.trim() ? '*/*' : acceptHeader;
  const ranges = raw.split(',').map(part => {
    const segs = part.trim().split(';');
    const mime = (segs[0] || '').trim().toLowerCase();
    let q = 1;
    for (let i = 1; i < segs.length; i++) {
      const kv = segs[i].trim().toLowerCase();
      if (kv.startsWith('q=')) {
        const parsed = parseFloat(kv.slice(2));
        if (!Number.isNaN(parsed)) q = Math.max(0, Math.min(1, parsed));
      }
    }
    const slashIdx = mime.indexOf('/');
    const type = slashIdx >= 0 ? mime.slice(0, slashIdx) : mime;
    const subtype = slashIdx >= 0 ? mime.slice(slashIdx + 1) : '*';
    return { type, subtype, q };
  });

  let best = null;
  for (let i = 0; i < supportedTypes.length; i++) {
    const candidate = supportedTypes[i].toLowerCase();
    const slashIdx = candidate.indexOf('/');
    const cType = slashIdx >= 0 ? candidate.slice(0, slashIdx) : candidate;
    const cSub = slashIdx >= 0 ? candidate.slice(slashIdx + 1) : '';

    let bestSpec = 0;
    let bestQ = 0;
    for (let j = 0; j < ranges.length; j++) {
      const r = ranges[j];
      let spec = 0;
      if (r.type === cType && r.subtype === cSub) spec = 3;
      else if (r.type === cType && r.subtype === '*') spec = 2;
      else if (r.type === '*' && r.subtype === '*') spec = 1;

      if (spec > bestSpec || (spec === bestSpec && spec > 0 && r.q > bestQ)) {
        bestSpec = spec;
        bestQ = r.q;
      }
    }

    if (bestSpec > 0 && bestQ > 0) {
      if (!best || bestQ > best.q || (bestQ === best.q && bestSpec > best.spec)) {
        best = { contentType: supportedTypes[i], q: Math.round(bestQ * 1000) / 1000, spec: bestSpec };
      }
    }
  }

  if (!best) {
    return { status: 406, contentType: null, q: 0 };
  }
  return { status: 200, contentType: best.contentType, q: best.q };
}`,
      hints: [
        'For each supported MIME type, find its highest-specificity matching rule in Accept (exact = 3, type/* = 2, */* = 1) before comparing candidates.',
        'Remember that an explicit `q=0` match forbids that type—so if a specific rule says `text/csv;q=0` while `*/*;q=0.5`, specificity 3 wins and sets q=0, disqualifying text/csv!'
      ],
      tests: [
        {
          description: 'Selects application/json (q=0.9) over wildcard text/csv (q=0.1)',
          input: ['text/html, application/json;q=0.9, */*;q=0.1', ['text/csv', 'application/json']],
          expected: { status: 200, contentType: 'application/json', q: 0.9 }
        },
        {
          description: 'Respects explicit q=0 exclusion even when */* wildcard exists',
          input: ['application/xml;q=0, */*;q=0.5', ['application/xml']],
          expected: { status: 406, contentType: null, q: 0 }
        },
        {
          description: 'Treats empty Accept header as */* selecting first server preference',
          input: ['', ['application/json', 'text/plain']],
          expected: { status: 200, contentType: 'application/json', q: 1 }
        }
      ]
    },
    {
      id: 'api-02',
      title: 'Conditional ETags (If-None-Match / If-Match & 412)',
      tier: 'Tier 1: HTTP & REST Semantics',
      difficulty: 'Beginner',
      xp: 100,
      conceptExplanation: `
        <p>HTTP <strong>ETags</strong> solve two critical API problems: saving bandwidth on reads (<code>304 Not Modified</code>) and preventing lost updates during concurrent edits via <strong>Optimistic Concurrency Control</strong> (<code>412 Precondition Failed</code>).</p>
        <h4>Strong vs Weak ETag Comparison Rules (RFC 9110)</h4>
        <ul>
          <li><strong><code>If-None-Match</code> (GET/HEAD reads):</strong> Uses <em>weak comparison</em>—<code>W/"v3"</code> matches <code>"v3"</code> (and comma-separated lists or <code>*</code>). On match, return <code>304 Not Modified</code> with empty body!</li>
          <li><strong><code>If-Match</code> (PUT/PATCH/DELETE mutations):</strong> Uses <em>strong comparison</em>! Weak ETags (prefixed with <code>W/</code>) NEVER match in strong comparison because byte-exact equivalence isn't guaranteed. If the client's <code>If-Match</code> doesn't strongly match the current resource ETag, return <strong><code>412 Precondition Failed</code></strong> so the client reloads before overwriting!</li>
        </ul>
      `,
      mendixRosetta: {
        title: 'Mendix Equivalent: Optimistic Locking via Entity changedDate vs HTTP ETags',
        explanation: 'Mendix OData and REST services use entity version hashes or changedDate timestamps to reject stale concurrent saves. HTTP If-Match + ETag standardizes this optimistic lock right inside standard HTTP semantics without custom payload fields.'
      },
      interviewQuestion: {
        targetFirms: 'Google / Microsoft / Atlassian',
        question: 'How do Strong vs Weak ETags (`W/"..."`) differ between `If-None-Match` on GET and `If-Match` on PATCH/PUT to prevent the Lost Update problem?',
        whatInterviewerExpects: 'Bandwidth optimization (`304`) with weak comparison vs optimistic locking (`412 Precondition Failed`) requiring strong ETag matching.',
        trapToAvoid: 'Allowing weak ETags (`W/"..."`) to pass `If-Match` validation or returning `409` instead of `412` when preconditions fail.',
        modelAnswer: 'For <code>GET</code> caching via <code>If-None-Match</code>, RFC 9110 allows <strong>weak comparison</strong> (stripping <code>W/</code>): if gzip vs brotli yields slightly different compressed bytes for the same semantic payload, returning <code>304 Not Modified</code> is completely safe. For mutations (<code>PUT/PATCH/DELETE</code>) guarded by <code>If-Match</code>, RFC 9110 mandates <strong>strong comparison</strong>—weak ETags never match—and any mismatch between the client’s ETag and the live DB row version rejects the write with <strong><code>412 Precondition Failed</code></strong>, preventing User B from silently overwriting User A’s changes.'
      },
      beginnerGuide: `
        <h3>Preventing Stale Reads and Silent Overwrites with ETags</h3>
              <p>An <strong>ETag (Entity Tag)</strong> is a short fingerprint (version string or content hash like <code>"v42"</code>) representing the exact current state of a resource. HTTP uses ETags for two completely different superpowers: saving bandwidth on reads (<code>304 Not Modified</code>) and stopping two users from overwriting each other’s edits (<code>412 Precondition Failed</code>).</p>
              <h4>What Breaks in APIs Without It</h4>
              <ul>
                <li><strong>Wasted Bandwidth &amp; Slow Dashboards:</strong> Mobile clients re-download 500KB portfolio snapshots every 5 seconds even when nothing changed.</li>
                <li><strong>The Lost Update Problem:</strong> Trader A and Trader B both open Limit Order #101 (qty 10). Trader A changes qty to 20 and saves. Trader B changes price and saves using stale state—silently wiping Trader A’s qty 20 back to 10!</li>
              </ul>
              <h4>Step-by-Step Mental Model</h4>
              <ol>
                <li><strong>Reads (<code>GET</code> / <code>HEAD</code>):</strong> Client sends <code>If-None-Match: "v42"</code>. Server uses <em>weak comparison</em> (<code>W/"v42"</code> counts as matching <code>"v42"</code>). If it matches, return <code>304 Not Modified</code> with zero body bytes!</li>
                <li><strong>Writes (<code>PUT</code> / <code>PATCH</code> / <code>DELETE</code>):</strong> Client sends <code>If-Match: "v42"</code>. Server uses <em>strong comparison</em> (weak <code>W/</code> tags NEVER pass). If the database row is now <code>"v43"</code>, reject immediately with <code>412 Precondition Failed</code>!</li>
              </ol>
      `,
      mendixComparison: {
        inMendix: "Mendix handles optimistic concurrency internally via entity <code>changedDate</code> or custom version attributes checked inside a Microflow before <code>Commit</code>, and usually leaves HTTP caching off on REST responses.",
        inFullStack: "In Next.js Route Handlers and REST APIs, you surface the database row version directly as the standard HTTP <code>ETag</code> header and enforce <code>If-None-Match</code> (304) and <code>If-Match</code> (412) at the HTTP protocol layer.",
        mentalBridge: "An HTTP <code>If-Match</code> header is simply Mendix optimistic entity version checking promoted to a universal REST standard that browsers, CDNs, and SDKs understand automatically."
      },
      realtimeExample: {
        title: "Optimistic Locking on NexusTrade Risk Limits (PATCH with If-Match)",
        scenario: "Two risk officers edit the same institutional margin limit simultaneously. Requiring a strong ETag in If-Match ensures the second save fails loudly with 412 instead of silently clobbering the first officer’s update.",
        code: "// app/api/v1/accounts/[id]/limits/route.ts\nexport async function PATCH(req: Request, { params }: { params: { id: string } }) {\n  const ifMatch = req.headers.get('if-match');\n  if (!ifMatch || ifMatch.startsWith('W/')) {\n    return Response.json({ error: 'Strong If-Match ETag required' }, { status: 428 });\n  }\n\n  const body = await req.json();\n  // Atomic SQL optimistic lock: only updates if version matches ETag\n  const updated = await db.accountLimit.updateMany({\n    where: { accountId: params.id, versionTag: ifMatch.replaceAll('\"', '') },\n    data: { maxLeverage: body.maxLeverage, versionTag: crypto.randomUUID() }\n  });\n\n  if (updated.count === 0) {\n    return Response.json({ error: 'Resource modified by another request' }, { status: 412 });\n  }\n\n  return Response.json({ ok: true }, { status: 200 });\n}",
        walkthrough: "First, the handler rejects missing or weak (<code>W/</code>) ETags before touching the database. Next, the <code>WHERE versionTag = ...</code> clause performs an atomic compare-and-swap in PostgreSQL—guaranteeing zero TOCTOU race conditions between reading the ETag and saving."
      },
      interviewQuestions: [
        {
          "targetFirms": "Google / Microsoft / Atlassian",
          "question": "How do Strong vs Weak ETags (`W/\"...\"`) differ between `If-None-Match` on GET and `If-Match` on PATCH/PUT to prevent the Lost Update problem?",
          "whatInterviewerExpects": "Bandwidth optimization (`304`) with weak comparison vs optimistic locking (`412 Precondition Failed`) requiring strong ETag matching.",
          "trapToAvoid": "Allowing weak ETags (`W/\"...\"`) to pass `If-Match` validation or returning `409` instead of `412` when preconditions fail.",
          "modelAnswer": "For <code>GET</code> caching via <code>If-None-Match</code>, RFC 9110 allows <strong>weak comparison</strong> (stripping <code>W/</code>): if gzip vs brotli yields slightly different compressed bytes for the same semantic payload, returning <code>304 Not Modified</code> is completely safe. For mutations (<code>PUT/PATCH/DELETE</code>) guarded by <code>If-Match</code>, RFC 9110 mandates <strong>strong comparison</strong>—weak ETags never match—and any mismatch between the client’s ETag and the live DB row version rejects the write with <strong><code>412 Precondition Failed</code></strong>, preventing User B from silently overwriting User A’s changes."
        },
        {
          "targetFirms": "Stripe / GitHub / Google",
          "question": "When should an API return <code>428 Precondition Required</code> instead of <code>412 Precondition Failed</code>, and why is an atomic SQL <code>WHERE version = ?</code> better than read-then-check?",
          "whatInterviewerExpects": "<code>428</code> tells a caller that omitted <code>If-Match</code> entirely that optimistic locking is mandatory; atomic <code>UPDATE ... WHERE version = expected</code> eliminates the race window between reading the row and writing.",
          "trapToAvoid": "Doing <code>SELECT version</code>, checking in Node.js, and then running <code>UPDATE</code> without a lock—two concurrent PATCHes both pass the JS check!",
          "modelAnswer": "Return <code>428 Precondition Required</code> when a mutation endpoint mandates <code>If-Match</code> and the client omitted the header completely, versus <code>412 Precondition Failed</code> when the client supplied an ETag that no longer matches. Always enforce the version check atomically inside the database write (<code>UPDATE ... WHERE id = $1 AND etag = $2</code>) so concurrent requests cannot race between read and write."
        },
        {
          "targetFirms": "Cloudflare / Fastly",
          "question": "Why does gzip/brotli compression often convert a strong ETag into a weak ETag (<code>W/\"...\"</code>) at the CDN or reverse proxy?",
          "whatInterviewerExpects": "Strong ETags guarantee byte-for-byte identity; compressing the same JSON with gzip vs brotli produces different byte streams, so proxies downgrade the ETag to weak <code>W/</code>.",
          "trapToAvoid": "Claiming weak ETags are corrupted—they intentionally denote semantic equivalence rather than byte-level identity.",
          "modelAnswer": "Because gzip and brotli produce different raw byte sequences for the identical JSON body, a reverse proxy cannot guarantee byte-for-byte equivalence across encodings. It therefore prefixes <code>W/</code> so <code>GET If-None-Match</code> still gets <code>304</code> bandwidth savings while unsafe <code>If-Match</code> mutations refuse weak tags."
        }
      ],
      problemStatement: `
        <p>Implement <code>evaluateConditionalEtag(method, headerValue, currentEtag)</code> to enforce RFC 9110 ETag rules.</p>
        <ul>
          <li><code>method</code>: <code>'GET' | 'HEAD' | 'PUT' | 'PATCH' | 'DELETE'</code>.</li>
          <li><code>headerValue</code>: for <code>GET/HEAD</code>, this is the <code>If-None-Match</code> header (or <code>null</code>); for <code>PUT/PATCH/DELETE</code>, this is the <code>If-Match</code> header (or <code>null</code>).</li>
          <li>If <code>headerValue</code> is empty/null: allow immediately (<code>{ status: 200, proceed: true, reason: 'NO_PRECONDITION' }</code>).</li>
          <li><code>headerValue</code> may contain comma-separated ETags (e.g. <code>'"v1", W/"v2"'</code>) or <code>'*'</code>.</li>
          <li>For <code>GET/HEAD</code> (<code>If-None-Match</code>, weak comparison): strip optional leading <code>W/</code> on both sides; if any token is <code>'*'</code> or matches <code>currentEtag</code>, return <code>{ status: 304, proceed: false, reason: 'NOT_MODIFIED' }</code>; else <code>{ status: 200, proceed: true, reason: 'ETAG_CHANGED' }</code>.</li>
          <li>For <code>PUT/PATCH/DELETE</code> (<code>If-Match</code>, strong comparison): weak ETags (starting with <code>W/</code>) on EITHER client token or <code>currentEtag</code> NEVER match (unless token is <code>'*'</code> when resource exists). If strongly matched, return <code>{ status: 200, proceed: true, reason: 'PRECONDITION_MET' }</code>; else return <code>{ status: 412, proceed: false, reason: 'PRECONDITION_FAILED' }</code>.</li>
        </ul>
        <pre><code>evaluateConditionalEtag('PATCH', 'W/"v2"', 'W/"v2"')
// Strong comparison rejects weak ETag => { status: 412, proceed: false, reason: 'PRECONDITION_FAILED' }</code></pre>
      `,
      functionName: 'evaluateConditionalEtag',
      starterCode: `/**
 * Evaluates RFC 9110 If-None-Match (weak) and If-Match (strong) conditional ETag headers.
 * @param {'GET'|'HEAD'|'PUT'|'PATCH'|'DELETE'} method
 * @param {string|null} headerValue
 * @param {string} currentEtag
 * @returns {{status: number, proceed: boolean, reason: string}}
 */
function evaluateConditionalEtag(method, headerValue, currentEtag) {
  // Implement
}`,
      referenceSolution: `function evaluateConditionalEtag(method, headerValue, currentEtag) {
  if (!headerValue || !headerValue.trim()) {
    return { status: 200, proceed: true, reason: 'NO_PRECONDITION' };
  }

  const tokens = headerValue.split(',').map(t => t.trim()).filter(Boolean);
  const isRead = method === 'GET' || method === 'HEAD';

  function stripWeak(tag) {
    return tag.startsWith('W/') ? tag.slice(2) : tag;
  }

  if (isRead) {
    const normCurrent = stripWeak(currentEtag);
    for (let i = 0; i < tokens.length; i++) {
      if (tokens[i] === '*' || stripWeak(tokens[i]) === normCurrent) {
        return { status: 304, proceed: false, reason: 'NOT_MODIFIED' };
      }
    }
    return { status: 200, proceed: true, reason: 'ETAG_CHANGED' };
  }

  // Mutation: strong comparison
  const currentIsWeak = currentEtag.startsWith('W/');
  for (let i = 0; i < tokens.length; i++) {
    const tok = tokens[i];
    if (tok === '*' && currentEtag) {
      return { status: 200, proceed: true, reason: 'PRECONDITION_MET' };
    }
    if (!currentIsWeak && !tok.startsWith('W/') && tok === currentEtag) {
      return { status: 200, proceed: true, reason: 'PRECONDITION_MET' };
    }
  }

  return { status: 412, proceed: false, reason: 'PRECONDITION_FAILED' };
}`,
      hints: [
        'For GET/HEAD (`If-None-Match`), strip any `W/` prefix from both sides before comparing.',
        'For mutations (`If-Match`), fail strong comparison automatically if either the client ETag or server `currentEtag` begins with `W/`.'
      ],
      tests: [
        {
          description: 'Weak ETag matches in GET If-None-Match returning 304 Not Modified',
          input: ['GET', '"v1", W/"v2"', '"v2"'],
          expected: { status: 304, proceed: false, reason: 'NOT_MODIFIED' }
        },
        {
          description: 'Strong comparison rejects weak ETag on PATCH returning 412 Precondition Failed',
          input: ['PATCH', 'W/"v2"', 'W/"v2"'],
          expected: { status: 412, proceed: false, reason: 'PRECONDITION_FAILED' }
        },
        {
          description: 'Strong ETag match passes PATCH with PRECONDITION_MET',
          input: ['PUT', '"ord-9"', '"ord-9"'],
          expected: { status: 200, proceed: true, reason: 'PRECONDITION_MET' }
        }
      ]
    },
    {
      id: 'api-03',
      title: 'HTTP Cache-Control, s-maxage, SWR & Vary Keying',
      tier: 'Tier 1: HTTP & REST Semantics',
      difficulty: 'Intermediate',
      xp: 100,
      conceptExplanation: `
        <p>Misconfigured <code>Cache-Control</code> headers are the #1 cause of leaking one user's private dashboard via a CDN edge! Mastering <code>private</code> vs <code>public</code>, <code>s-maxage</code>, <code>stale-while-revalidate</code>, and <code>Vary</code> separates senior backend architects from beginners.</p>
        <h4>CDN Shared Cache Precedence Rules</h4>
        <ul>
          <li><code>no-store</code> forbids caching anywhere (browser or CDN). <code>private</code> forbids shared CDN caching while permitting browser caching.</li>
          <li>On a shared CDN cache, <strong><code>s-maxage</code> overrides <code>max-age</code></strong>!</li>
          <li><code>stale-while-revalidate=N</code> keeps serving cached responses for <code>N</code> extra seconds after TTL expiry while asynchronously refreshing the origin in the background.</li>
          <li><strong><code>Vary: Accept-Encoding, Accept-Language</code></strong> forces the CDN to partition cache keys by those exact request header values so French users never get cached English payloads!</li>
        </ul>
      `,
      mendixRosetta: {
        title: 'Mendix Equivalent: Microflow Response Caching vs Edge CDN Directives',
        explanation: 'Mendix doesn’t emit fine-grained CDN s-maxage / stale-while-revalidate headers out of the box. Putting Next.js / Node edge caching with explicit Vary keys in front of Mendix public catalog data cuts backend DB reads by >90%.'
      },
      interviewQuestion: {
        targetFirms: 'Cloudflare / Vercel / Amazon',
        question: 'Explain the difference between `Cache-Control: public, max-age=60, s-maxage=3600, stale-while-revalidate=300` and why omitting `Vary: Authorization` or `Accept-Encoding` causes catastrophic CDN bugs.',
        whatInterviewerExpects: '`max-age` governs browser cache (60s), `s-maxage` overrides it for shared CDNs (1hr), `SWR` prevents origin latency spikes for 300s after expiry, and missing `Vary` leaks compressed/localized/personalized bodies across users.',
        trapToAvoid: 'Adding `Cache-Control: public` onto authenticated endpoints—even with `Vary: Authorization`, private PII should use `private, no-store`!',
        modelAnswer: 'In that header, browsers hold the response fresh for <strong>60s</strong> (<code>max-age</code>) while shared CDNs (Cloudflare/CloudFront) hold it fresh for <strong>3600s</strong> (<code>s-maxage</code>), giving instant CDN invalidation control without stale browser tabs. After 3600s, for the next <strong>300s</strong> (<code>stale-while-revalidate</code>), the CDN serves the stale copy at 0ms penalty while refreshing asynchronously in the background. Whenever an API response varies by compression or language, omitting <code>Vary: Accept-Encoding</code> causes a CDN to serve raw gzip bytes to a client expecting plain JSON!'
      },
      beginnerGuide: `
        <h3>Controlling Where Responses Live: Browser vs. Shared CDN</h3>
              <p>Every time a user opens NexusTrade, their request may pass through a browser cache, a corporate proxy, and an edge CDN like Cloudflare before hitting your Node.js origin. The <code>Cache-Control</code> header is the traffic controller telling each layer whether it may store the response, for how long, and who is allowed to see it.</p>
              <h4>What Breaks in APIs Without It</h4>
              <ul>
                <li><strong>Cross-User Data Leaks:</strong> Marking an authenticated <code>/api/me</code> response as <code>public</code> or omitting <code>private</code>/<code>no-store</code> lets a CDN cache Alice’s account balance and serve it to Bob!</li>
                <li><strong>Origin Meltdown on Expiry:</strong> Without <code>stale-while-revalidate</code>, when a popular 60s cache expires, hundreds of users hit your database simultaneously instead of getting an instant background refresh.</li>
              </ul>
              <h4>Step-by-Step Mental Model</h4>
              <ol>
                <li>Check privacy first: <code>no-store</code> or <code>private</code> immediately forbids shared CDN caching (<code>BYPASS</code>).</li>
                <li>On a shared CDN, <code>s-maxage</code> overrides <code>max-age</code> as the fresh TTL window.</li>
                <li>If <code>age &lt; ttl</code>, serve <code>HIT_FRESH</code>. If <code>age &lt; ttl + stale-while-revalidate</code>, serve <code>HIT_STALE_REVALIDATING</code> immediately while refreshing asynchronously. Otherwise, <code>MISS_EXPIRED</code>.</li>
                <li>Always build the CDN cache key from the URL plus every header listed in <code>Vary</code> (such as <code>Accept-Encoding</code>).</li>
              </ol>
      `,
      mendixComparison: {
        inMendix: "Mendix Published REST Services focus on dynamic database reads and rarely expose fine-grained CDN directives like <code>s-maxage</code> or <code>stale-while-revalidate</code> natively, often leaving reverse proxies unconfigured.",
        inFullStack: "In Next.js 15 and Edge Gateways, you pair explicit <code>Cache-Control</code> headers on Route Handlers with CDN <code>Vary</code> keys to serve public market catalogs in &lt;15ms at the edge while locking private endpoints to <code>private, no-store</code>.",
        mentalBridge: "Treat <code>s-maxage</code> as your CDN edge TTL, <code>max-age</code> as the user’s browser TTL, and <code>private, no-store</code> as your Mendix session-scoped security boundary."
      },
      realtimeExample: {
        title: "CDN-Accelerated Public Market Instruments vs Private Wallet Policy",
        scenario: "NexusTrade caches public stock/crypto symbol metadata at the Cloudflare edge for 1 hour (with 5-minute background SWR) while forcing user wallet endpoints to bypass all shared caches.",
        code: "// app/api/v1/instruments/route.ts\nexport async function GET() {\n  const instruments = await fetchPublicInstruments();\n  return Response.json(\n    { instruments, updatedAt: Date.now() },\n    {\n      headers: {\n        // Browsers cache 60s; Shared CDN caches 3600s + serves stale for 300s while refreshing\n        'Cache-Control': 'public, max-age=60, s-maxage=3600, stale-while-revalidate=300',\n        'Vary': 'Accept-Encoding, Accept-Language'\n      }\n    }\n  );\n}\n\n// app/api/v1/wallet/route.ts\nexport async function GET_PRIVATE() {\n  return Response.json({ balanceCents: 450000 }, {\n    headers: { 'Cache-Control': 'private, no-store, max-age=0' }\n  });\n}",
        walkthrough: "Public instrument metadata uses <code>s-maxage=3600</code> so Cloudflare shields PostgreSQL from 99% of reads, while browsers revalidate every 60s. Meanwhile, the wallet route explicitly forbids shared caching with <code>private, no-store</code>."
      },
      interviewQuestions: [
        {
          "targetFirms": "Cloudflare / Vercel / Amazon",
          "question": "Explain the difference between `Cache-Control: public, max-age=60, s-maxage=3600, stale-while-revalidate=300` and why omitting `Vary: Authorization` or `Accept-Encoding` causes catastrophic CDN bugs.",
          "whatInterviewerExpects": "`max-age` governs browser cache (60s), `s-maxage` overrides it for shared CDNs (1hr), `SWR` prevents origin latency spikes for 300s after expiry, and missing `Vary` leaks compressed/localized/personalized bodies across users.",
          "trapToAvoid": "Adding `Cache-Control: public` onto authenticated endpoints—even with `Vary: Authorization`, private PII should use `private, no-store`!",
          "modelAnswer": "In that header, browsers hold the response fresh for <strong>60s</strong> (<code>max-age</code>) while shared CDNs (Cloudflare/CloudFront) hold it fresh for <strong>3600s</strong> (<code>s-maxage</code>), giving instant CDN invalidation control without stale browser tabs. After 3600s, for the next <strong>300s</strong> (<code>stale-while-revalidate</code>), the CDN serves the stale copy at 0ms penalty while refreshing asynchronously in the background. Whenever an API response varies by compression or language, omitting <code>Vary: Accept-Encoding</code> causes a CDN to serve raw gzip bytes to a client expecting plain JSON!"
        },
        {
          "targetFirms": "Vercel / Cloudflare / Netflix",
          "question": "Why might an architect set <code>max-age=0, s-maxage=3600</code> instead of <code>max-age=3600</code> on a public pricing endpoint?",
          "whatInterviewerExpects": "Setting <code>max-age=0</code> forces browsers to revalidate with the CDN edge on every navigation, while <code>s-maxage=3600</code> keeps traffic off the origin DB—allowing instant cache purges on the CDN without waiting an hour for users’ local browser caches to expire.",
          "trapToAvoid": "Thinking <code>max-age=0</code> disables the CDN cache—<code>s-maxage</code> explicitly overrides <code>max-age</code> for shared caches!",
          "modelAnswer": "You cannot remotely purge a user’s browser cache. By setting <code>max-age=0, s-maxage=3600</code>, browsers always check the CDN edge, while the CDN absorbs load for 1 hour and can be purged globally in under a second whenever pricing changes."
        },
        {
          "targetFirms": "Amazon / Akamai",
          "question": "What is the danger of putting <code>Vary: User-Agent</code> or <code>Vary: Cookie</code> on a public CDN-cached API endpoint?",
          "whatInterviewerExpects": "High-cardinality headers like <code>User-Agent</code> or <code>Cookie</code> fragment the CDN cache into millions of unique keys, collapsing your cache hit ratio close to 0% and risking origin overload.",
          "trapToAvoid": "Assuming more headers in <code>Vary</code> is harmless—every unique combination creates a separate cached object.",
          "modelAnswer": "<code>Vary</code> multiplies cache cardinality by every distinct header string. Including <code>User-Agent</code> (thousands of browser builds) or <code>Cookie</code> destroys cache hit rates, turning a shared CDN into a pass-through proxy. Normalize headers or only vary on low-cardinality values like <code>Accept-Encoding</code>."
        }
      ],
      problemStatement: `
        <p>Implement <code>computeCacheControlPolicy(cacheControl, ageSeconds, varyHeaders, requestHeaders)</code> for a shared CDN edge cache.</p>
        <ul>
          <li>Parse comma-separated directives in <code>cacheControl</code> (e.g. <code>"public, max-age=60, s-maxage=300, stale-while-revalidate=120"</code>).</li>
          <li>If <code>no-store</code> or <code>private</code> is present, return <code>{ state: 'BYPASS', cacheKey: null, ttlSeconds: 0, staleGraceSeconds: 0 }</code>.</li>
          <li><code>ttlSeconds</code>: use <code>s-maxage</code> if specified, else <code>max-age</code>, else <code>0</code>. <code>staleGraceSeconds</code>: <code>stale-while-revalidate</code> value or <code>0</code>.</li>
          <li>Build deterministic <code>cacheKey</code> by sorting <code>varyHeaders</code> alphabetically (case-preserved header names looked up case-insensitively in <code>requestHeaders</code>, formatted as <code>"Header1=val|Header2=val"</code>, or <code>"DEFAULT"</code> if <code>varyHeaders</code> empty).</li>
          <li>Determine <code>state</code>: if <code>ageSeconds &lt; ttlSeconds</code> &rarr; <code>'FRESH'</code>; else if <code>ageSeconds &lt; ttlSeconds + staleGraceSeconds</code> &rarr; <code>'STALE_REVALIDATE'</code>; else &rarr; <code>'EXPIRED'</code>.</li>
        </ul>
        <pre><code>computeCacheControlPolicy(
  'public, max-age=10, s-maxage=60, stale-while-revalidate=30',
  75,
  ['Accept-Encoding', 'Accept-Language'],
  { 'accept-encoding': 'br', 'Accept-Language': 'en-US' }
)
// => { state: 'STALE_REVALIDATE', cacheKey: 'Accept-Encoding=br|Accept-Language=en-US', ttlSeconds: 60, staleGraceSeconds: 30 }</code></pre>
      `,
      functionName: 'computeCacheControlPolicy',
      starterCode: `/**
 * Evaluates shared CDN Cache-Control directives (s-maxage, SWR) and builds Vary cache keys.
 * @param {string} cacheControl
 * @param {number} ageSeconds
 * @param {string[]} varyHeaders
 * @param {Record<string, string>} requestHeaders
 * @returns {{state: 'BYPASS'|'FRESH'|'STALE_REVALIDATE'|'EXPIRED', cacheKey: string|null, ttlSeconds: number, staleGraceSeconds: number}}
 */
function computeCacheControlPolicy(cacheControl, ageSeconds, varyHeaders, requestHeaders) {
  // Implement
}`,
      referenceSolution: `function computeCacheControlPolicy(cacheControl, ageSeconds, varyHeaders, requestHeaders) {
  const parts = (cacheControl || '').split(',').map(p => p.trim().toLowerCase()).filter(Boolean);
  let bypass = false;
  let maxAge = null;
  let sMaxAge = null;
  let swr = 0;

  for (let i = 0; i < parts.length; i++) {
    const p = parts[i];
    if (p === 'no-store' || p === 'private') {
      bypass = true;
    } else if (p.startsWith('max-age=')) {
      maxAge = parseInt(p.slice(8), 10) || 0;
    } else if (p.startsWith('s-maxage=')) {
      sMaxAge = parseInt(p.slice(9), 10) || 0;
    } else if (p.startsWith('stale-while-revalidate=')) {
      swr = parseInt(p.slice(23), 10) || 0;
    }
  }

  if (bypass) {
    return { state: 'BYPASS', cacheKey: null, ttlSeconds: 0, staleGraceSeconds: 0 };
  }

  const lowerReq = {};
  const reqKeys = Object.keys(requestHeaders || {});
  for (let i = 0; i < reqKeys.length; i++) {
    lowerReq[reqKeys[i].toLowerCase()] = requestHeaders[reqKeys[i]];
  }

  const sortedVary = (varyHeaders || []).slice().sort();
  const cacheKey = sortedVary.length === 0
    ? 'DEFAULT'
    : sortedVary.map(h => h + '=' + (lowerReq[h.toLowerCase()] || '')).join('|');

  const ttlSeconds = sMaxAge !== null ? sMaxAge : (maxAge !== null ? maxAge : 0);
  let state = 'EXPIRED';
  if (ageSeconds < ttlSeconds) {
    state = 'FRESH';
  } else if (ageSeconds < ttlSeconds + swr) {
    state = 'STALE_REVALIDATE';
  }

  return { state, cacheKey, ttlSeconds, staleGraceSeconds: swr };
}`,
      hints: [
        'For shared CDN caches, always prefer `s-maxage` over `max-age` when both directives are present.',
        'Lowercase requestHeaders keys once into a lookup map so Vary headers match case-insensitively.'
      ],
      tests: [
        {
          description: 'Applies s-maxage over max-age, hits STALE_REVALIDATE window, and builds sorted Vary key',
          input: [
            'public, max-age=10, s-maxage=60, stale-while-revalidate=30',
            75,
            ['Accept-Language', 'Accept-Encoding'],
            { 'accept-encoding': 'br', 'Accept-Language': 'en-US' }
          ],
          expected: {
            state: 'STALE_REVALIDATE',
            cacheKey: 'Accept-Encoding=br|Accept-Language=en-US',
            ttlSeconds: 60,
            staleGraceSeconds: 30
          }
        },
        {
          description: 'Bypasses shared CDN caching completely when private or no-store is present',
          input: ['private, max-age=300', 5, ['Accept'], { Accept: 'application/json' }],
          expected: { state: 'BYPASS', cacheKey: null, ttlSeconds: 0, staleGraceSeconds: 0 }
        },
        {
          description: 'Returns EXPIRED once age exceeds ttlSeconds + staleGraceSeconds',
          input: ['public, max-age=30', 30, [], {}],
          expected: { state: 'EXPIRED', cacheKey: 'DEFAULT', ttlSeconds: 30, staleGraceSeconds: 0 }
        }
      ]
    },
    {
      id: 'api-04',
      title: 'Browser CORS Policy & Credentials Preflight Engine',
      tier: 'Tier 1: HTTP & REST Semantics',
      difficulty: 'Beginner',
      xp: 100,
      conceptExplanation: `
        <p><strong>Cross-Origin Resource Sharing (CORS)</strong> is enforced strictly by the browser (not curl or Postman!) to prevent malicious tabs from reading authenticated cross-origin APIs. When sending custom headers like <code>Authorization</code> or <code>Idempotency-Key</code>, browsers first fire an <code>OPTIONS</code> <strong>Preflight</strong> check.</p>
        <h4>The Fatal Wildcard + Credentials Rule</h4>
        <ul>
          <li>If your backend uses <code>HttpOnly</code> cookies (<code>credentials: true</code> / <code>Access-Control-Allow-Credentials: true</code>), browsers <strong>FORBID</strong> returning <code>Access-Control-Allow-Origin: *</code>!</li>
          <li>Instead, the API gateway must validate the incoming <code>Origin</code> against an explicit allowlist, echo ONLY that exact origin, and ALWAYS emit <code>Vary: Origin</code> so a CDN never serves Site A's CORS header to Site B!</li>
        </ul>
      `,
      mendixRosetta: {
        title: 'Mendix Equivalent: Published REST Service CORS Settings',
        explanation: 'Mendix Studio Pro lets you configure Allowed Origins for Published REST Services globally. In decoupled Next.js / Node gateways handling HttpOnly session cookies, you enforce per-origin allowlists dynamically with exact Vary: Origin headers and preflight method/header checks.'
      },
      interviewQuestion: {
        targetFirms: 'Stripe / Google / PayPal',
        question: 'Why does returning `Access-Control-Allow-Origin: *` fail when `fetch(..., { credentials: "include" })` is used, and why is echoing `req.headers.origin` blindly without an allowlist a critical security vulnerability?',
        whatInterviewerExpects: 'Browser spec blocks `*` alongside `Allow-Credentials: true`; blindly reflecting arbitrary `Origin` lets any phishing site read authenticated victim responses; must validate exact allowlist and emit `Vary: Origin`.',
        trapToAvoid: 'Thinking CORS stops attackers from hitting your API with curl—CORS is solely a browser enforcement mechanism protecting user cookies/sessions, NOT an authentication layer!',
        modelAnswer: 'The Fetch specification forbids <code>Access-Control-Allow-Origin: *</code> whenever <code>Access-Control-Allow-Credentials: true</code> is present, forcing servers to specify an explicit origin. However, writing middleware that blindly echoes <code>res.setHeader("Access-Control-Allow-Origin", req.headers.origin)</code> completely disables Same-Origin Policy protection—allowing any malicious website visited by a logged-in user to execute authenticated requests and read the JSON responses! You must check <code>origin</code> against a strict allowlist (and include <code>Vary: Origin</code> for CDNs).'
      },
      beginnerGuide: `
        <h3>Understanding Browser CORS and Preflight Checks</h3>
              <p><strong>CORS (Cross-Origin Resource Sharing)</strong> is a browser safety lock—not a server firewall! If a user visits <code>https://evil.com</code> in Tab 1 while logged into <code>https://api.nexustrade.com</code> in Tab 2, CORS stops <code>evil.com</code> JavaScript from reading their private NexusTrade data using their cookies. Tools like <code>curl</code> and Postman ignore CORS completely because they are not browsers.</p>
              <h4>What Breaks in APIs Without It</h4>
              <ul>
                <li><strong>Broken Authenticated Requests:</strong> Returning <code>Access-Control-Allow-Origin: *</code> alongside <code>Access-Control-Allow-Credentials: true</code> causes browsers to block the response immediately by specification.</li>
                <li><strong>Account Takeover via Reflected Origin:</strong> Copy-pasting <code>req.headers.origin</code> straight into <code>Access-Control-Allow-Origin</code> without an allowlist lets <em>any</em> phishing site read authenticated API responses!</li>
              </ul>
              <h4>Step-by-Step Mental Model</h4>
              <ol>
                <li>If <code>Origin</code> is absent (same-origin or server-to-server call), allow cleanly without CORS headers.</li>
                <li>Check <code>Origin</code> against an exact, strict allowlist. If unmatched, deny with <code>403</code> and emit zero <code>Allow-Origin</code> headers.</li>
                <li>On <code>OPTIONS</code> preflight requests, verify both the requested method and every requested custom header (case-insensitive) before returning <code>204 No Content</code>.</li>
                <li>Always attach <code>Vary: Origin</code> so a CDN never serves Site A’s CORS headers to Site B!</li>
              </ol>
      `,
      mendixComparison: {
        inMendix: "Mendix Studio Pro lets you configure CORS settings on a Published REST Service globally via an allowed-origins list, which the Mendix Runtime checks automatically before running your microflow.",
        inFullStack: "In Next.js 15 Edge Middleware or Node gateways, you explicitly code the origin allowlist check, handle <code>OPTIONS</code> preflight method/header negotiation, set <code>Access-Control-Allow-Credentials: true</code> only for trusted domains, and attach <code>Vary: Origin</code>.",
        mentalBridge: "Mendix’s CORS Allowed Origins tab hides the exact same HTTP <code>OPTIONS</code> preflight and <code>Vary: Origin</code> handshake you enforce explicitly in Next.js middleware."
      },
      realtimeExample: {
        title: "Zero-Trust CORS Middleware for Next.js 15 Gateway",
        scenario: "NexusTrade serves its web app on app.nexustrade.com and partner portal on partners.nexustrade.com using HttpOnly session cookies and custom Idempotency-Key headers, requiring strict preflight validation.",
        code: "// middleware/cors.ts\nconst ALLOWED_ORIGINS = new Set([\n  'https://app.nexustrade.com',\n  'https://partners.nexustrade.com'\n]);\n\nexport function applyCors(req: Request, resHeaders: Headers): Response | null {\n  const origin = req.headers.get('origin');\n  if (!origin) return null; // Server-to-server or same-origin\n\n  if (!ALLOWED_ORIGINS.has(origin)) {\n    return new Response(JSON.stringify({ error: 'CORS Origin Forbidden' }), { status: 403 });\n  }\n\n  resHeaders.set('Access-Control-Allow-Origin', origin);\n  resHeaders.set('Access-Control-Allow-Credentials', 'true');\n  resHeaders.set('Vary', 'Origin');\n\n  if (req.method === 'OPTIONS') {\n    resHeaders.set('Access-Control-Allow-Methods', 'GET, POST, PATCH, DELETE, OPTIONS');\n    resHeaders.set('Access-Control-Allow-Headers', 'Content-Type, Authorization, Idempotency-Key');\n    resHeaders.set('Access-Control-Max-Age', '86400');\n    return new Response(null, { status: 204, headers: resHeaders });\n  }\n  return null;\n}",
        walkthrough: "The helper verifies <code>origin</code> against a strict <code>Set</code> (never echoing arbitrary origins or using <code>*</code> with credentials), appends <code>Vary: Origin</code> for CDN safety, and caches preflight responses for 24 hours via <code>Access-Control-Max-Age</code> to cut redundant <code>OPTIONS</code> round-trips."
      },
      interviewQuestions: [
        {
          "targetFirms": "Stripe / Google / PayPal",
          "question": "Why does returning `Access-Control-Allow-Origin: *` fail when `fetch(..., { credentials: \"include\" })` is used, and why is echoing `req.headers.origin` blindly without an allowlist a critical security vulnerability?",
          "whatInterviewerExpects": "Browser spec blocks `*` alongside `Allow-Credentials: true`; blindly reflecting arbitrary `Origin` lets any phishing site read authenticated victim responses; must validate exact allowlist and emit `Vary: Origin`.",
          "trapToAvoid": "Thinking CORS stops attackers from hitting your API with curl—CORS is solely a browser enforcement mechanism protecting user cookies/sessions, NOT an authentication layer!",
          "modelAnswer": "The Fetch specification forbids <code>Access-Control-Allow-Origin: *</code> whenever <code>Access-Control-Allow-Credentials: true</code> is present, forcing servers to specify an explicit origin. However, writing middleware that blindly echoes <code>res.setHeader(\"Access-Control-Allow-Origin\", req.headers.origin)</code> completely disables Same-Origin Policy protection—allowing any malicious website visited by a logged-in user to execute authenticated requests and read the JSON responses! You must check <code>origin</code> against a strict allowlist (and include <code>Vary: Origin</code> for CDNs)."
        },
        {
          "targetFirms": "Stripe / PayPal / Okta",
          "question": "Does CORS protect your API against CSRF attacks on state-changing <code>POST</code> requests, or can an attacker still mutate data without reading the response?",
          "whatInterviewerExpects": "Understanding that for \"simple requests\" (e.g., HTML form POST with <code>application/x-www-form-urlencoded</code>), the browser sends the request BEFORE checking CORS—CORS only blocks reading the response, so CSRF still requires <code>SameSite</code> cookies or custom header/Origin checks!",
          "trapToAvoid": "Saying \"CORS stops all cross-origin POSTs\"—simple form POSTs bypass preflight and execute on the server unless you enforce Origin/CSRF checks!",
          "modelAnswer": "CORS alone does NOT stop simple cross-origin CSRF mutations: a malicious page can submit a hidden HTML form POST, and your server executes it before the browser hides the response. Sending custom JSON headers triggers a preflight, and pairing <code>SameSite=Lax/Strict</code> cookies with server-side <code>Origin</code> verification blocks the mutation before execution."
        },
        {
          "targetFirms": "Google / Shopify",
          "question": "Why do browsers allow <code>Access-Control-Max-Age</code> on preflight responses, and what limits do browsers cap it at?",
          "whatInterviewerExpects": "Caching preflight results avoids firing two round-trips (<code>OPTIONS</code> + <code>POST</code>) on every API call; browsers cap max-age internally (e.g. 2 hours in Chrome, 24 hours in Firefox) to limit stale policy exposure.",
          "trapToAvoid": "Assuming setting <code>Access-Control-Max-Age: 31536000</code> caches preflights for a full year across all browsers.",
          "modelAnswer": "<code>Access-Control-Max-Age</code> caches preflight permissions so subsequent requests skip the <code>OPTIONS</code> round-trip, cutting latency in half. However, browsers enforce upper bounds (Chrome caps at 7200s / 2 hours) so revoked origins do not remain trusted indefinitely."
        }
      ],
      problemStatement: `
        <p>Implement <code>enforceCorsPreflight(req, config)</code> to evaluate CORS requests and preflights.</p>
        <ul>
          <li><code>req</code>: <code>{ method: string, origin: string | null, requestMethod?: string, requestHeaders?: string[] }</code>.</li>
          <li><code>config</code>: <code>{ allowedOrigins: string[], allowedMethods: string[], allowedHeaders: string[], allowCredentials: boolean, maxAgeSec: number }</code>.</li>
          <li>If <code>!req.origin</code> (same-origin or server-to-server): allow cleanly with <code>{ status: 200, allowed: true, headers: {} }</code>.</li>
          <li>Determine origin match: if <code>allowedOrigins</code> includes <code>req.origin</code>, <code>matchedOrigin = req.origin</code>; else if <code>!config.allowCredentials &amp;&amp; allowedOrigins.includes('*')</code>, <code>matchedOrigin = '*'</code>; else reject with <code>{ status: 403, allowed: false, headers: {} }</code>.</li>
          <li>Base headers: <code>'Access-Control-Allow-Origin': matchedOrigin</code>, plus <code>'Vary': 'Origin'</code> if <code>matchedOrigin !== '*'</code>, plus <code>'Access-Control-Allow-Credentials': 'true'</code> if <code>config.allowCredentials</code>.</li>
          <li>If <code>req.method === 'OPTIONS'</code>: validate <code>req.requestMethod</code> is in <code>allowedMethods</code> and every header (case-insensitive) in <code>req.requestHeaders || []</code> is in <code>allowedHeaders</code> (lowercased). If invalid, return <code>403</code>; if valid, return <code>status: 204</code> adding <code>'Access-Control-Allow-Methods'</code>, <code>'Access-Control-Allow-Headers'</code>, and <code>'Access-Control-Max-Age': String(config.maxAgeSec)</code>.</li>
        </ul>
        <pre><code>enforceCorsPreflight(
  { method: 'OPTIONS', origin: 'https://app.nexustrade.io', requestMethod: 'POST', requestHeaders: ['Idempotency-Key'] },
  { allowedOrigins: ['https://app.nexustrade.io'], allowedMethods: ['GET', 'POST'], allowedHeaders: ['Content-Type', 'Idempotency-Key'], allowCredentials: true, maxAgeSec: 600 }
)
// => status: 204, allowed: true, headers with echoed Origin + Vary + Allow-Credentials</code></pre>
      `,
      functionName: 'enforceCorsPreflight',
      starterCode: `/**
 * Validates browser CORS origins, credentials safety, and OPTIONS preflight rules.
 * @param {{method: string, origin: string|null, requestMethod?: string, requestHeaders?: string[]}} req
 * @param {{allowedOrigins: string[], allowedMethods: string[], allowedHeaders: string[], allowCredentials: boolean, maxAgeSec: number}} config
 * @returns {{status: number, allowed: boolean, headers: Record<string, string>}}
 */
function enforceCorsPreflight(req, config) {
  // Implement
}`,
      referenceSolution: `function enforceCorsPreflight(req, config) {
  if (!req.origin) {
    return { status: 200, allowed: true, headers: {} };
  }

  let matchedOrigin = null;
  if (config.allowedOrigins.includes(req.origin)) {
    matchedOrigin = req.origin;
  } else if (!config.allowCredentials && config.allowedOrigins.includes('*')) {
    matchedOrigin = '*';
  }

  if (!matchedOrigin) {
    return { status: 403, allowed: false, headers: {} };
  }

  const headers = {
    'Access-Control-Allow-Origin': matchedOrigin
  };
  if (matchedOrigin !== '*') {
    headers['Vary'] = 'Origin';
  }
  if (config.allowCredentials) {
    headers['Access-Control-Allow-Credentials'] = 'true';
  }

  if (req.method === 'OPTIONS') {
    const reqMethod = (req.requestMethod || '').toUpperCase();
    const allowedMethodsUpper = config.allowedMethods.map(m => m.toUpperCase());
    if (!allowedMethodsUpper.includes(reqMethod)) {
      return { status: 403, allowed: false, headers: {} };
    }

    const allowedHeadersLower = new Set(config.allowedHeaders.map(h => h.toLowerCase()));
    const reqHdrs = req.requestHeaders || [];
    for (let i = 0; i < reqHdrs.length; i++) {
      if (!allowedHeadersLower.has(reqHdrs[i].toLowerCase())) {
        return { status: 403, allowed: false, headers: {} };
      }
    }

    headers['Access-Control-Allow-Methods'] = config.allowedMethods.join(', ');
    headers['Access-Control-Allow-Headers'] = config.allowedHeaders.join(', ');
    headers['Access-Control-Max-Age'] = String(config.maxAgeSec);
    return { status: 204, allowed: true, headers };
  }

  return { status: 200, allowed: true, headers };
}`,
      hints: [
        'Never permit wildcard `*` when `config.allowCredentials` is true.',
        'Validate `Access-Control-Request-Headers` case-insensitively against `config.allowedHeaders` during OPTIONS preflight.'
      ],
      tests: [
        {
          description: 'Approves OPTIONS preflight for allowlisted origin with credentials and Vary header',
          input: [
            { method: 'OPTIONS', origin: 'https://app.nexustrade.io', requestMethod: 'POST', requestHeaders: ['idempotency-key'] },
            { allowedOrigins: ['https://app.nexustrade.io'], allowedMethods: ['GET', 'POST'], allowedHeaders: ['Content-Type', 'Idempotency-Key'], allowCredentials: true, maxAgeSec: 600 }
          ],
          expected: {
            status: 204,
            allowed: true,
            headers: {
              'Access-Control-Allow-Origin': 'https://app.nexustrade.io',
              'Vary': 'Origin',
              'Access-Control-Allow-Credentials': 'true',
              'Access-Control-Allow-Methods': 'GET, POST',
              'Access-Control-Allow-Headers': 'Content-Type, Idempotency-Key',
              'Access-Control-Max-Age': '600'
            }
          }
        },
        {
          description: 'Rejects wildcard origin when allowCredentials is true',
          input: [
            { method: 'GET', origin: 'https://evil.com' },
            { allowedOrigins: ['*'], allowedMethods: ['GET'], allowedHeaders: [], allowCredentials: true, maxAgeSec: 600 }
          ],
          expected: { status: 403, allowed: false, headers: {} }
        },
        {
          description: 'Rejects OPTIONS preflight requesting unpermitted header',
          input: [
            { method: 'OPTIONS', origin: 'https://app.nexustrade.io', requestMethod: 'POST', requestHeaders: ['X-Internal-Secret'] },
            { allowedOrigins: ['https://app.nexustrade.io'], allowedMethods: ['POST'], allowedHeaders: ['Content-Type'], allowCredentials: false, maxAgeSec: 300 }
          ],
          expected: { status: 403, allowed: false, headers: {} }
        }
      ]
    },
    {
      id: 'api-05',
      title: 'Strict Zod-Style DTO Validation & Mass-Assignment Strip',
      tier: 'Tier 1: HTTP & REST Semantics',
      difficulty: 'Beginner',
      xp: 100,
      conceptExplanation: `
        <p>Trusting raw <code>req.body</code> JSON directly in <code>prisma.user.update({ data: req.body })</code> leads to <strong>Mass-Assignment (BOLA/BOPLA)</strong> vulnerabilities: an attacker adds <code>"role": "ADMIN"</code> or <code>"accountBalance": 999999</code> into a profile update request!</p>
        <h4>Zero-Trust Schema Parsing (Zod Pattern)</h4>
        <ul>
          <li>Always validate incoming payloads through a strict allowlist schema declaring exact types, ranges, and required flags.</li>
          <li><strong>Strip Unknown Keys:</strong> Never pass unknown properties downstream; either discard them into a tracked audit list or fail strictly.</li>
          <li>Reject <code>NaN</code>, <code>null</code> where non-nullable, wrong types (<code>typeof val</code> / <code>Number.isFinite</code>), and out-of-range numbers before touching business logic or SQL.</li>
        </ul>
      `,
      mendixRosetta: {
        title: 'Mendix Equivalent: Import Mapping Allowlist vs Exposed Entity Attributes',
        explanation: 'Mendix Import Mappings protect entities by mapping only explicitly chosen JSON fields onto Non-Persistent DTOs before updating persistent tables. Zod schemas in Node/Next.js enforce that identical explicit allowlist boundary at runtime.'
      },
      interviewQuestion: {
        targetFirms: 'Shopify / Vercel / Coinbase',
        question: 'Explain the Mass-Assignment (OWASP API3) vulnerability in Node.js/TypeScript APIs and why TypeScript interfaces alone do NOT prevent it at runtime.',
        whatInterviewerExpects: 'TypeScript types vanish at compile time; runtime validation (Zod/Valibot) with explicit field allowlisting/stripping is mandatory before passing DTOs to ORM `.create()` / `.update()`.',
        trapToAvoid: 'Saying `const body = req.body as UpdateUserDto` protects you—TypeScript type assertions perform zero runtime validation!',
        modelAnswer: 'TypeScript interfaces are completely erased during compilation to JavaScript; an attacker sending <code>{"name":"Alex","role":"ADMIN","verified":true}</code> in JSON still populates <code>req.body.role</code> at runtime. If your route passes <code>req.body</code> into <code>prisma.user.update({ data: req.body })</code>, you suffer an OWASP API3 Mass-Assignment escalation. Always parse inputs through a runtime schema validator like <strong>Zod</strong> (which strips unknown keys by default via <code>z.object(...).parse()</code> or rejects them via <code>.strict()</code>) and pass only the validated output DTO downstream.'
      },
      beginnerGuide: `
        <h3>Why Runtime DTO Validation Stops Mass-Assignment Hacks</h3>
              <p>When a user updates their display name, your React form sends <code>{ "name": "Varun" }</code>. But an attacker using <code>curl</code> can easily send <code>{ "name": "Varun", "role": "ADMIN", "balance": 1000000 }</code>. If your backend forwards <code>req.body</code> straight into an ORM <code>update()</code> call, the attacker just promoted themselves to Admin! This is <strong>Mass-Assignment (OWASP API3)</strong>.</p>
              <h4>What Breaks in APIs Without It</h4>
              <ul>
                <li><strong>TypeScript Illusion:</strong> Writing <code>const dto = req.body as ProfileDto</code> does NOTHING at runtime—TypeScript types are deleted during compilation!</li>
                <li><strong>NaN &amp; Type Confusion Bugs:</strong> Passing <code>"qty": "100"</code> or <code>NaN</code> into financial math can silently corrupt ledger calculations or bypass range checks.</li>
              </ul>
              <h4>Step-by-Step Mental Model</h4>
              <ol>
                <li>Define an explicit allowlist schema declaring exact allowed fields, types, required flags, and numeric bounds.</li>
                <li>Check every incoming key: if it is NOT in the schema, strip it (or reject strictly) and record it in <code>strippedFields</code> for security auditing.</li>
                <li>Validate types strictly (reject <code>NaN</code>, <code>Infinity</code>, wrong primitives) and range constraints before returning a clean <code>sanitized</code> DTO.</li>
              </ol>
      `,
      mendixComparison: {
        inMendix: "Mendix Import Mappings act as a built-in allowlist: only JSON keys explicitly mapped to attributes on a Non-Persistent Entity (NPE) are extracted, while extra keys like <code>\"role\": \"ADMIN\"</code> are ignored automatically.",
        inFullStack: "In TypeScript/Next.js backends, compile-time interfaces vanish at runtime, so you use a runtime schema parser like <strong>Zod</strong> (or a strict DTO validator) to achieve the exact same allowlist boundary before touching Prisma/PostgreSQL.",
        mentalBridge: "A Zod schema parsing into a clean DTO object is the exact full-stack equivalent of mapping JSON onto a Mendix Non-Persistent Input Entity."
      },
      realtimeExample: {
        title: "Strict Zod DTO Validation Inside a Next.js Order Route",
        scenario: "NexusTrade validates incoming limit orders with Zod so unknown privilege fields (like feeOverride or accountStatus) are stripped and invalid quantities/NaN values fail fast with 400 before hitting PostgreSQL.",
        code: "// app/api/v1/orders/schema.ts\nimport { z } from 'zod';\n\n// By default z.object strips unknown keys; use .strict() to reject them outright\nexport const CreateOrderDto = z.object({\n  symbol: z.string().min(1).max(12),\n  side: z.enum(['BUY', 'SELL']),\n  qty: z.number().int().positive().max(100000),\n  limitPriceCents: z.number().int().positive()\n});\n\nexport async function handleCreateOrder(rawBody: unknown) {\n  const parsed = CreateOrderDto.safeParse(rawBody);\n  if (!parsed.success) {\n    return { status: 400, errors: parsed.error.flatten() };\n  }\n  // parsed.data is guaranteed clean—zero chance of \"role\" or \"balance\" sneaking into DB\n  return createOrderInDb(parsed.data);\n}",
        walkthrough: "<code>CreateOrderDto.safeParse(rawBody)</code> validates types, integer constraints, and bounds at runtime while discarding any extra attacker-injected keys before <code>createOrderInDb</code> ever sees the object."
      },
      interviewQuestions: [
        {
          "targetFirms": "Shopify / Vercel / Coinbase",
          "question": "Explain the Mass-Assignment (OWASP API3) vulnerability in Node.js/TypeScript APIs and why TypeScript interfaces alone do NOT prevent it at runtime.",
          "whatInterviewerExpects": "TypeScript types vanish at compile time; runtime validation (Zod/Valibot) with explicit field allowlisting/stripping is mandatory before passing DTOs to ORM `.create()` / `.update()`.",
          "trapToAvoid": "Saying `const body = req.body as UpdateUserDto` protects you—TypeScript type assertions perform zero runtime validation!",
          "modelAnswer": "TypeScript interfaces are completely erased during compilation to JavaScript; an attacker sending <code>{\"name\":\"Alex\",\"role\":\"ADMIN\",\"verified\":true}</code> in JSON still populates <code>req.body.role</code> at runtime. If your route passes <code>req.body</code> into <code>prisma.user.update({ data: req.body })</code>, you suffer an OWASP API3 Mass-Assignment escalation. Always parse inputs through a runtime schema validator like <strong>Zod</strong> (which strips unknown keys by default via <code>z.object(...).parse()</code> or rejects them via <code>.strict()</code>) and pass only the validated output DTO downstream."
        },
        {
          "targetFirms": "Shopify / Coinbase / Vercel",
          "question": "When should a Zod schema strip unknown fields silently versus rejecting the entire request with <code>.strict()</code>?",
          "whatInterviewerExpects": "Stripping unknown fields tolerates harmless client additions (backward compatibility), whereas <code>.strict()</code> is ideal for high-security financial/webhook APIs or catching client typos (<code>limtPrice</code>) early.",
          "trapToAvoid": "Saying <code>.passthrough()</code> is safe—<code>.passthrough()</code> lets unknown keys flow straight through into your ORM!",
          "modelAnswer": "Never use <code>.passthrough()</code> before database writes. Default stripping works well when evolving UI forms so older clients don’t break on extra metadata, while <code>.strict()</code> protects critical financial APIs by catching field typos (like <code>quantty</code>) and signaling potential tampering attempts immediately with <code>400</code>."
        },
        {
          "targetFirms": "Stripe / Amazon",
          "question": "Why does <code>typeof val === \"number\"</code> fail as a sufficient check in JavaScript DTO validation?",
          "whatInterviewerExpects": "Both <code>NaN</code> and <code>Infinity</code> have <code>typeof val === \"number\"</code> in JavaScript; you must use <code>Number.isFinite(val)</code> to reject them.",
          "trapToAvoid": "Forgetting that <code>NaN &lt; 0</code> and <code>NaN &gt; 100</code> both evaluate to <code>false</code>, slipping straight past naive min/max guards!",
          "modelAnswer": "In JavaScript, <code>typeof NaN === \"number\"</code> and comparisons like <code>NaN &lt; min</code> evaluate to <code>false</code>, letting <code>NaN</code> sneak past naive range checks. Always guard numeric inputs with <code>Number.isFinite(val)</code> first."
        }
      ],
      problemStatement: `
        <p>Implement <code>validateStrictDto(payload, schema)</code> to validate inputs and strip unknown mass-assignment properties.</p>
        <ul>
          <li><code>schema</code>: object mapping allowed field names to <code>{ type: 'string' | 'number' | 'boolean', required?: boolean, min?: number, max?: number }</code>.</li>
          <li>Check <code>payload</code> keys: any key NOT in <code>schema</code> goes into <code>strippedFields</code> (sorted or in input order—preserve input order) and MUST NOT appear in <code>sanitized</code>.</li>
          <li>For each field in <code>schema</code>:
            <ul>
              <li>If missing or <code>undefined</code> or <code>null</code>: if <code>required</code>, push <code>field + ':REQUIRED'</code> to <code>errors</code>; else skip.</li>
              <li>Validate type strictly: for <code>'number'</code> require <code>typeof val === 'number' && Number.isFinite(val)</code>; for <code>'string'</code>/<code>'boolean'</code> require exact <code>typeof val === rule.type</code>. On mismatch push <code>field + ':INVALID_TYPE'</code>.</li>
              <li>For <code>'string'</code> check <code>val.length</code> against optional <code>min</code> / <code>max</code>; for <code>'number'</code> check <code>val</code> against optional <code>min</code> / <code>max</code>. If below <code>min</code> push <code>field + ':MIN'</code>; if above <code>max</code> push <code>field + ':MAX'</code>.</li>
              <li>If valid, copy into <code>sanitized[field] = val</code>.</li>
            </ul>
          </li>
          <li>Return <code>{ valid: errors.length === 0, sanitized, strippedFields, errors }</code>.</li>
        </ul>
        <pre><code>validateStrictDto(
  { symbol: 'AAPL', qty: 10, role: 'ADMIN' },
  { symbol: { type: 'string', required: true, min: 1 }, qty: { type: 'number', required: true, min: 1 } }
)
// => { valid: true, sanitized: { symbol: 'AAPL', qty: 10 }, strippedFields: ['role'], errors: [] }</code></pre>
      `,
      functionName: 'validateStrictDto',
      starterCode: `/**
 * Validates incoming API payloads against a strict DTO schema and strips unknown fields.
 * @param {Record<string, any>} payload
 * @param {Record<string, {type: 'string'|'number'|'boolean', required?: boolean, min?: number, max?: number}>} schema
 * @returns {{valid: boolean, sanitized: Record<string, any>, strippedFields: string[], errors: string[]}}
 */
function validateStrictDto(payload, schema) {
  // Implement
}`,
      referenceSolution: `function validateStrictDto(payload, schema) {
  const input = payload && typeof payload === 'object' ? payload : {};
  const strippedFields = [];
  const sanitized = {};
  const errors = [];

  const inKeys = Object.keys(input);
  for (let i = 0; i < inKeys.length; i++) {
    if (!Object.prototype.hasOwnProperty.call(schema, inKeys[i])) {
      strippedFields.push(inKeys[i]);
    }
  }

  const schemaKeys = Object.keys(schema);
  for (let i = 0; i < schemaKeys.length; i++) {
    const field = schemaKeys[i];
    const rule = schema[field];
    const val = input[field];

    if (val === undefined || val === null) {
      if (rule.required) errors.push(field + ':REQUIRED');
      continue;
    }

    const typeOk = rule.type === 'number'
      ? (typeof val === 'number' && Number.isFinite(val))
      : (typeof val === rule.type);

    if (!typeOk) {
      errors.push(field + ':INVALID_TYPE');
      continue;
    }

    const metric = rule.type === 'string' ? val.length : val;
    if (rule.min !== undefined && metric < rule.min) {
      errors.push(field + ':MIN');
      continue;
    }
    if (rule.max !== undefined && metric > rule.max) {
      errors.push(field + ':MAX');
      continue;
    }

    sanitized[field] = val;
  }

  return { valid: errors.length === 0, sanitized, strippedFields, errors };
}`,
      hints: [
        'Use `Number.isFinite(val)` alongside `typeof val === "number"` so NaN or Infinity never slip through as numbers.',
        'Record unknown payload properties into `strippedFields` without copying them to `sanitized`.'
      ],
      tests: [
        {
          description: 'Strips mass-assignment role field while validating allowed DTO fields',
          input: [
            { symbol: 'AAPL', qty: 10, role: 'ADMIN', balance: 999999 },
            { symbol: { type: 'string', required: true, min: 1 }, qty: { type: 'number', required: true, min: 1 } }
          ],
          expected: { valid: true, sanitized: { symbol: 'AAPL', qty: 10 }, strippedFields: ['role', 'balance'], errors: [] }
        },
        {
          description: 'Reports required, type, and bounds validation errors deterministically',
          input: [
            { price: '100', qty: 0 },
            { symbol: { type: 'string', required: true }, price: { type: 'number', required: true }, qty: { type: 'number', min: 1 } }
          ],
          expected: { valid: false, sanitized: {}, strippedFields: [], errors: ['symbol:REQUIRED', 'price:INVALID_TYPE', 'qty:MIN'] }
        },
        {
          description: 'Allows omitted optional fields cleanly',
          input: [
            { symbol: 'NVDA' },
            { symbol: { type: 'string', required: true }, note: { type: 'string', required: false, max: 50 } }
          ],
          expected: { valid: true, sanitized: { symbol: 'NVDA' }, strippedFields: [], errors: [] }
        }
      ]
    },
    {
      id: 'api-06',
      title: 'RFC 9457 / 7807 Problem JSON & Stack Trace Redaction',
      tier: 'Tier 1: HTTP & REST Semantics',
      difficulty: 'Beginner',
      xp: 100,
      conceptExplanation: `
        <p>Inconsistent API errors (<code>{ error: "bad" }</code> vs <code>{ msg: ... }</code>) force frontend teams to write fragile error parsers, while returning raw <code>err.stack</code> or PostgreSQL SQL constraint messages in production exposes table schemas and library versions to attackers!</p>
        <h4>RFC 9457 (formerly RFC 7807) Problem Details</h4>
        <ul>
          <li>Standardizes error envelopes with <code>Content-Type: application/problem+json</code> and canonical fields: <code>type</code>, <code>title</code>, <code>status</code>, <code>detail</code>, and <code>instance</code>.</li>
          <li>Always attach a correlation <code>traceId</code> so support can look up full internal stack traces in observability logs (Datadog/OTel).</li>
          <li><strong>Environment Guard:</strong> In <code>production</code>, 5xx internal error details and stack traces MUST be redacted to a safe generic message!</li>
        </ul>
      `,
      mendixRosetta: {
        title: 'Mendix Equivalent: Custom REST Error Handling vs Default 500 Leakage',
        explanation: 'Catching exceptions cleanly in a Mendix Error Handling microflow prevents internal Java stack traces from leaking to end users. RFC 9457 Problem JSON provides that same consistent contract across decoupled REST and Next.js Route Handlers.'
      },
      interviewQuestion: {
        targetFirms: 'Atlassian / Stripe / PayPal',
        question: 'Why should REST APIs adopt RFC 9457 (`application/problem+json`) instead of ad-hoc `{ error }` objects, and how do you avoid leaking internal DB details while preserving debuggability?',
        whatInterviewerExpects: 'Standard machine-readable `type` URI + `status` + `detail` + `instance` + correlation `traceId`; redacting 5xx internal SQL/stack fields in production while logging full error keyed by `traceId`.',
        trapToAvoid: 'Redacting helpful 4xx client validation messages—only internal 5xx details/stack traces should be masked!',
        modelAnswer: 'RFC 9457 defines a cross-service contract (<code>type</code>, <code>title</code>, <code>status</code>, <code>detail</code>, <code>instance</code>) with MIME type <code>application/problem+json</code> so clients and gateways parse errors uniformly. To protect security without blinding engineers, 5xx errors in production strip <code>stack</code> and replace raw SQL/filesystem messages with a safe message plus a unique <code>traceId</code> (which links to full unredacted structured logs internally), while explicit 4xx domain validation errors retain clear actionable <code>detail</code> feedback.'
      },
      beginnerGuide: `
        <h3>Standardizing Error Envelopes Without Leaking Secrets</h3>
              <p>In many beginner backends, one route returns <code>{ "error": "bad" }</code>, another returns <code>{ "message": "failed" }</code>, and an unhandled crash dumps a raw PostgreSQL stack trace straight to the browser. That frustrates frontend engineers AND hands attackers your database table names and library versions.</p>
              <h4>What Breaks in APIs Without It</h4>
              <ul>
                <li><strong>Schema &amp; Path Leakage:</strong> Returning raw <code>err.stack</code> or SQL errors like <code>duplicate key value violates unique constraint "users_ssn_key"</code> in production exposes internal architecture to attackers.</li>
                <li><strong>Un-debuggable 500s:</strong> If you hide the error without attaching a <code>traceId</code>, support engineers cannot find which log line caused the user’s failure.</li>
              </ul>
              <h4>Step-by-Step Mental Model</h4>
              <ol>
                <li>Normalize HTTP status into the valid <code>400–599</code> error range (defaulting invalid/missing statuses to <code>500</code>).</li>
                <li>Return an <strong>RFC 9457</strong> envelope (<code>Content-Type: application/problem+json</code>) with canonical keys: <code>type</code>, <code>title</code>, <code>status</code>, <code>detail</code>, <code>instance</code>, and <code>traceId</code>.</li>
                <li>In <code>production</code>, redact internal details and strip <code>stack</code> on <code>5xx</code> server errors while keeping helpful validation <code>detail</code> on <code>4xx</code> client errors.</li>
              </ol>
      `,
      mendixComparison: {
        inMendix: "Mendix Studio Pro uses Custom Error Handlers on Microflow activities (and a global REST error handler) to log full Java stack traces internally while returning a sanitized JSON message to callers.",
        inFullStack: "In Next.js and Node.js APIs, you wrap handlers with an RFC 9457 serializer that logs the full error + stack internally under a <code>traceId</code> while sending a standard <code>application/problem+json</code> payload to the client.",
        mentalBridge: "RFC 9457 Problem JSON is the standardized HTTP contract version of a Mendix global REST Exception Handler paired with a correlation Log Node."
      },
      realtimeExample: {
        title: "Centralized RFC 9457 Error Wrapper for Next.js Route Handlers",
        scenario: "Every NexusTrade Route Handler delegates caught exceptions to a single wrapper that logs full stack traces to Datadog keyed by traceId while returning clean Problem JSON to the UI.",
        code: "// lib/http/problem.ts\nexport function toProblemResponse(err: any, traceId: string, instance: string) {\n  const status = err?.status >= 400 && err?.status <= 599 ? err.status : 500;\n  const isProd = process.env.NODE_ENV === 'production';\n  const is5xx = status >= 500;\n\n  if (is5xx) {\n    console.error(JSON.stringify({ level: 'error', traceId, instance, msg: err?.message, stack: err?.stack }));\n  }\n\n  const body: Record<string, unknown> = {\n    type: 'https://api.nexustrade.com/problems/' + (err?.code || 'internal-error').toLowerCase(),\n    title: err?.title || (is5xx ? 'Internal Server Error' : 'Bad Request'),\n    status,\n    detail: isProd && is5xx ? 'An unexpected server error occurred. Reference traceId.' : (err?.detail || err?.message),\n    instance,\n    traceId\n  };\n\n  if (!isProd && err?.stack) body.stack = err.stack;\n  return new Response(JSON.stringify(body), {\n    status,\n    headers: { 'Content-Type': 'application/problem+json' }\n  });\n}",
        walkthrough: "Notice the split: <code>5xx</code> errors log full diagnostics with <code>traceId</code> on the server while stripping <code>stack</code> and internal SQL messages in production. Client <code>4xx</code> errors preserve actionable validation details so the React UI can highlight the exact bad field."
      },
      interviewQuestions: [
        {
          "targetFirms": "Atlassian / Stripe / PayPal",
          "question": "Why should REST APIs adopt RFC 9457 (`application/problem+json`) instead of ad-hoc `{ error }` objects, and how do you avoid leaking internal DB details while preserving debuggability?",
          "whatInterviewerExpects": "Standard machine-readable `type` URI + `status` + `detail` + `instance` + correlation `traceId`; redacting 5xx internal SQL/stack fields in production while logging full error keyed by `traceId`.",
          "trapToAvoid": "Redacting helpful 4xx client validation messages—only internal 5xx details/stack traces should be masked!",
          "modelAnswer": "RFC 9457 defines a cross-service contract (<code>type</code>, <code>title</code>, <code>status</code>, <code>detail</code>, <code>instance</code>) with MIME type <code>application/problem+json</code> so clients and gateways parse errors uniformly. To protect security without blinding engineers, 5xx errors in production strip <code>stack</code> and replace raw SQL/filesystem messages with a safe message plus a unique <code>traceId</code> (which links to full unredacted structured logs internally), while explicit 4xx domain validation errors retain clear actionable <code>detail</code> feedback."
        },
        {
          "targetFirms": "Stripe / Atlassian / Twilio",
          "question": "Why does RFC 9457 use a URI in the <code>type</code> field (e.g. <code>https://api.example.com/probs/insufficient-margin</code>) instead of just a numeric code?",
          "whatInterviewerExpects": "A URI namespaces error types globally across teams/vendors without collisions and doubles as human-readable documentation when dereferenced, while remaining machine-matchable.",
          "trapToAvoid": "Saying the client must fetch the <code>type</code> URL at runtime on every error—clients treat <code>type</code> as an opaque identifier string!",
          "modelAnswer": "RFC 9457 uses a URI as a globally unique, collision-free error identifier that frontend SDKs switch on cleanly, while optionally pointing developers to docs explaining how to remediate that exact error."
        },
        {
          "targetFirms": "Datadog / PayPal",
          "question": "What is the difference between <code>traceId</code> and <code>instance</code> in an RFC 9457 Problem JSON response?",
          "whatInterviewerExpects": "<code>instance</code> identifies the specific occurrence or failing resource path (e.g. <code>/orders/ord_123</code>), whereas <code>traceId</code> correlates the HTTP response with distributed telemetry spans and server logs.",
          "trapToAvoid": "Conflating <code>type</code> (the class of error) with <code>instance</code> (this specific failing occurrence).",
          "modelAnswer": "<code>type</code> classifies the kind of error (like insufficient funds), <code>instance</code> identifies the specific failing URI or occurrence, and <code>traceId</code> links the client’s error report straight to your backend logs and OpenTelemetry traces."
        }
      ],
      problemStatement: `
        <p>Implement <code>buildRfc7807Problem(err, env, traceId)</code> to serialize standardized error responses.</p>
        <ul>
          <li><code>err</code>: <code>{ status?: number, code?: string, title?: string, detail?: string, instance?: string, stack?: string }</code>.</li>
          <li>Normalize <code>status = err.status && err.status >= 400 && err.status <= 599 ? err.status : 500</code>.</li>
          <li><code>isServerErr = status >= 500</code>; <code>isProd = env === 'production'</code>.</li>
          <li>Build envelope:
            <ul>
              <li><code>contentType: 'application/problem+json'</code></li>
              <li><code>type: 'https://api.nexustrade.io/errors/' + (err.code || (isServerErr ? 'internal-error' : 'bad-request'))</code></li>
              <li><code>title: err.title || (isServerErr ? 'Internal Server Error' : 'Request Failed')</code></li>
              <li><code>status</code></li>
              <li><code>detail: (isProd && isServerErr) ? 'An internal error occurred. Reference traceId for support.' : (err.detail || 'Unexpected error')</code></li>
              <li><code>instance: err.instance || '/'</code></li>
              <li><code>traceId</code></li>
              <li>Include <code>debugStack: err.stack</code> ONLY if <code>!isProd && err.stack</code> (omit key entirely otherwise).</li>
            </ul>
          </li>
        </ul>
        <pre><code>buildRfc7807Problem(
  { status: 500, code: 'db-timeout', detail: 'PG role password invalid on 10.0.1.9', instance: '/v1/orders', stack: 'Error...' },
  'production',
  'tr-991'
)
// Redacts SQL detail and omits debugStack!</code></pre>
      `,
      functionName: 'buildRfc7807Problem',
      starterCode: `/**
 * Formats an RFC 9457 / 7807 Problem JSON envelope with production stack & detail redaction.
 * @param {{status?: number, code?: string, title?: string, detail?: string, instance?: string, stack?: string}} err
 * @param {'production'|'development'|'staging'} env
 * @param {string} traceId
 * @returns {Record<string, any>}
 */
function buildRfc7807Problem(err, env, traceId) {
  // Implement
}`,
      referenceSolution: `function buildRfc7807Problem(err, env, traceId) {
  const e = err || {};
  const status = (e.status && e.status >= 400 && e.status <= 599) ? e.status : 500;
  const isServerErr = status >= 500;
  const isProd = env === 'production';

  const result = {
    contentType: 'application/problem+json',
    type: 'https://api.nexustrade.io/errors/' + (e.code || (isServerErr ? 'internal-error' : 'bad-request')),
    title: e.title || (isServerErr ? 'Internal Server Error' : 'Request Failed'),
    status,
    detail: (isProd && isServerErr)
      ? 'An internal error occurred. Reference traceId for support.'
      : (e.detail || 'Unexpected error'),
    instance: e.instance || '/',
    traceId
  };

  if (!isProd && e.stack) {
    result.debugStack = e.stack;
  }

  return result;
}`,
      hints: [
        'Only redact `detail` when BOTH `env === "production"` AND `status >= 500` so client 4xx validation messages remain helpful.',
        'Do not attach `debugStack: undefined` in production—omit the property completely unless `!isProd && e.stack`.'
      ],
      tests: [
        {
          description: 'Redacts sensitive 500 database details and omits stack in production',
          input: [
            { status: 500, code: 'db-timeout', title: 'Database Error', detail: 'PG 10.0.1.9 timeout', instance: '/v1/orders', stack: 'Error at pg.js:42' },
            'production',
            'tr-991'
          ],
          expected: {
            contentType: 'application/problem+json',
            type: 'https://api.nexustrade.io/errors/db-timeout',
            title: 'Database Error',
            status: 500,
            detail: 'An internal error occurred. Reference traceId for support.',
            instance: '/v1/orders',
            traceId: 'tr-991'
          }
        },
        {
          description: 'Preserves 422 validation details in production without exposing stack',
          input: [
            { status: 422, code: 'invalid-qty', title: 'Validation Failed', detail: 'qty must be > 0', instance: '/v1/orders', stack: 'ValErr' },
            'production',
            'tr-102'
          ],
          expected: {
            contentType: 'application/problem+json',
            type: 'https://api.nexustrade.io/errors/invalid-qty',
            title: 'Validation Failed',
            status: 422,
            detail: 'qty must be > 0',
            instance: '/v1/orders',
            traceId: 'tr-102'
          }
        },
        {
          description: 'Includes debugStack and raw detail in development mode',
          input: [
            { status: 503, detail: 'Redis down', stack: 'StackLine1' },
            'development',
            'tr-dev'
          ],
          expected: {
            contentType: 'application/problem+json',
            type: 'https://api.nexustrade.io/errors/internal-error',
            title: 'Internal Server Error',
            status: 503,
            detail: 'Redis down',
            instance: '/',
            traceId: 'tr-dev',
            debugStack: 'StackLine1'
          }
        }
      ]
    },
    {
      id: 'api-07',
      title: 'Keyset (Cursor) Pagination vs Offset Drift',
      tier: 'Tier 1: HTTP & REST Semantics',
      difficulty: 'Beginner',
      xp: 100,
      conceptExplanation: `
        <p>Using <code>OFFSET 100000 LIMIT 20</code> in SQL forces PostgreSQL to scan and discard 100,000 rows on every request—degrading linearly to <code>O(N)</code>! Worse, in a live NexusTrade ledger where new trades insert every second, <code>OFFSET</code> pagination causes <strong>duplicate or skipped rows</strong> when items shift between Page 1 and Page 2.</p>
        <h4>Composite Keyset (Cursor) Pagination</h4>
        <ul>
          <li>Order rows deterministically by a unique composite key like <code>(createdAt DESC, id DESC)</code> so ties on identical timestamps never skip rows!</li>
          <li>Instead of an offset integer, pass an opaque cursor <code>"&lt;createdAt&gt;|&lt;id&gt;"</code> representing the last item seen.</li>
          <li>Fetch <code>limit + 1</code> rows matching <code>(createdAt &lt; cTime) OR (createdAt === cTime &amp;&amp; id &lt; cId)</code> in <code>O(log N)</code> index seek time: if <code>limit + 1</code> rows exist, <code>hasMore = true</code>!</li>
        </ul>
      `,
      mendixRosetta: {
        title: 'Mendix Equivalent: XPath Offset/Limit Grid vs Indexed Cursor Paging',
        explanation: 'Standard Mendix Data Grids emit SQL OFFSET/LIMIT queries that slow down dramatically past page 500 and duplicate rows on live feeds. Keyset cursor pagination uses composite `(createdAt, id)` index seeks for constant-speed scrolling across millions of rows.'
      },
      interviewQuestion: {
        targetFirms: 'Slack / Twitter / Amazon',
        question: 'Why does `OFFSET / LIMIT` pagination break on real-time feeds and degrade at deep pages, and why must cursor pagination include a unique tie-breaker column like `id`?',
        whatInterviewerExpects: 'O(N) discarded row scan in OFFSET + row-drift duplication on inserts; O(1)/O(log N) B-Tree index seek with cursor `(ts, id)` preventing skipped rows when multiple records share identical millisecond timestamps.',
        trapToAvoid: 'Paginating on `createdAt < cursorTs` alone—in high-frequency systems, 100 orders share the exact same millisecond timestamp, so `createdAt < cursorTs` skips up to 99 rows!',
        modelAnswer: '<code>OFFSET K LIMIT N</code> forces the database to walk and discard <code>K</code> index entries on every page, turning page 5,000 into a multi-second scan, and any new insert at the top shifts row offsets downward so Page 2 repeats items already shown on Page 1. <strong>Keyset (Cursor) Pagination</strong> seeks directly via a composite B-Tree index <code>(createdAt DESC, id DESC)</code> using <code>(createdAt &lt; cTime) OR (createdAt = cTime AND id &lt; cId)</code>—giving constant-time lookups, zero insert drift, and deterministic handling of identical timestamps via the unique <code>id</code> tie-breaker.'
      },
      beginnerGuide: `
        <h3>Why OFFSET Pagination Slows Down and Duplicates Rows</h3>
              <p>Most tutorials teach <code>SELECT * FROM trades ORDER BY created_at DESC LIMIT 20 OFFSET 40</code>. That works great for 100 rows—and falls apart completely on a real trading ledger. With <code>OFFSET 100000</code>, PostgreSQL still has to scan and throw away 100,000 rows before returning 20. Even worse, if a new trade arrives while a user clicks "Next Page", every row shifts down by 1, so Page 2 shows a trade they already saw on Page 1!</p>
              <h4>What Breaks in APIs Without It</h4>
              <ul>
                <li><strong>Linear O(N) Latency Collapse:</strong> Deep page numbers trigger multi-second database scans and CPU spikes.</li>
                <li><strong>Row Drift (Duplicates &amp; Skips):</strong> Live inserts or deletes shift numeric offsets mid-scroll, breaking financial audit tables.</li>
              </ul>
              <h4>Step-by-Step Mental Model</h4>
              <ol>
                <li>Sort rows deterministically using a composite key with a unique tie-breaker: <code>(createdAt DESC, id DESC)</code>.</li>
                <li>Pass the last seen item’s composite values as an opaque cursor (<code>"1700000500|ord_99"</code>) instead of a page number.</li>
                <li>Seek directly to rows strictly after that tuple: <code>(createdAt &lt; cTime) OR (createdAt === cTime &amp;&amp; id &lt; cId)</code>.</li>
                <li>Fetch <code>limit + 1</code> rows: if row <code>limit + 1</code> exists, you know <code>hasMore = true</code> without running an expensive <code>COUNT(*)</code>!</li>
              </ol>
      `,
      mendixComparison: {
        inMendix: "Standard Mendix Data Grids emit <code>OFFSET / LIMIT</code> SQL queries automatically, which slow down on deep pages unless you build custom Microflow data sources passing the last row’s timestamp/ID in an XPath constraint.",
        inFullStack: "In PostgreSQL + Next.js APIs, you pair a composite B-Tree index <code>(created_at DESC, id DESC)</code> with keyset cursor queries fetching <code>limit + 1</code> rows for constant-speed infinite scrolling.",
        mentalBridge: "Keyset pagination replaces Mendix Data Grid’s fragile numeric page offset with an indexed bookmark pointing to the exact last record you read."
      },
      realtimeExample: {
        title: "Zero-Drift PostgreSQL Keyset Pagination for NexusTrade Ledger",
        scenario: "Thousands of trades execute per minute while compliance analysts scroll through the live audit blotter. Fetching limit + 1 via a composite (createdAt, id) index guarantees zero duplicate rows and sub-5ms queries even at row 5 million.",
        code: "// lib/db/trades-cursor.ts\nexport async function fetchTradesPage(cursor: string | null, limit = 25) {\n  let cTime: number | null = null;\n  let cId: string | null = null;\n\n  if (cursor) {\n    const [rawTs, rawId] = Buffer.from(cursor, 'base64url').toString('utf8').split('|');\n    cTime = Number(rawTs);\n    cId = rawId;\n  }\n\n  // Uses composite index: CREATE INDEX idx_trades_keyset ON trades (created_at DESC, id DESC)\n  const rows = await db.$queryRaw`\n    SELECT id, symbol, created_at, amount_cents\n    FROM trades\n    WHERE ($1::bigint IS NULL OR created_at < $1 OR (created_at = $1 AND id < $2))\n    ORDER BY created_at DESC, id DESC\n    LIMIT $3\n  `, cTime, cId, limit + 1;\n\n  const hasMore = rows.length > limit;\n  const items = hasMore ? rows.slice(0, limit) : rows;\n  const last = items[items.length - 1];\n  const nextCursor = hasMore && last ? Buffer.from(last.created_at + '|' + last.id).toString('base64url') : null;\n\n  return { items, nextCursor, hasMore };\n}",
        walkthrough: "Notice the base64url encoding so clients treat the cursor as opaque, the composite <code>OR</code> predicate handling identical timestamps cleanly, and <code>LIMIT limit + 1</code> proving <code>hasMore</code> with zero <code>COUNT(*)</code> overhead."
      },
      interviewQuestions: [
        {
          "targetFirms": "Slack / Twitter / Amazon",
          "question": "Why does `OFFSET / LIMIT` pagination break on real-time feeds and degrade at deep pages, and why must cursor pagination include a unique tie-breaker column like `id`?",
          "whatInterviewerExpects": "O(N) discarded row scan in OFFSET + row-drift duplication on inserts; O(1)/O(log N) B-Tree index seek with cursor `(ts, id)` preventing skipped rows when multiple records share identical millisecond timestamps.",
          "trapToAvoid": "Paginating on `createdAt < cursorTs` alone—in high-frequency systems, 100 orders share the exact same millisecond timestamp, so `createdAt < cursorTs` skips up to 99 rows!",
          "modelAnswer": "<code>OFFSET K LIMIT N</code> forces the database to walk and discard <code>K</code> index entries on every page, turning page 5,000 into a multi-second scan, and any new insert at the top shifts row offsets downward so Page 2 repeats items already shown on Page 1. <strong>Keyset (Cursor) Pagination</strong> seeks directly via a composite B-Tree index <code>(createdAt DESC, id DESC)</code> using <code>(createdAt &lt; cTime) OR (createdAt = cTime AND id &lt; cId)</code>—giving constant-time lookups, zero insert drift, and deterministic handling of identical timestamps via the unique <code>id</code> tie-breaker."
        },
        {
          "targetFirms": "Slack / Twitter / Stripe",
          "question": "Why do production APIs encode cursors in Base64URL rather than exposing raw <code>1700000500|ord_99</code> strings in query parameters?",
          "whatInterviewerExpects": "Opaque cursors prevent clients from coupling to internal column names/sort keys, let you evolve the underlying cursor format safely, and avoid URL-delimiter bugs (though they are NOT encryption—never put secrets inside a cursor!).",
          "trapToAvoid": "Thinking Base64URL encrypts or signs the cursor—if tampering matters, pair it with an HMAC or validate types strictly!",
          "modelAnswer": "Base64URL treats the cursor as an opaque token so frontend code doesn’t parse or hardcode internal column names, letting the backend change indexes later without breaking clients. Always remember Base64URL is encoding, not security—validate decoded parts strictly (or sign with HMAC if tenant context is embedded)."
        },
        {
          "targetFirms": "Amazon / Notion",
          "question": "What is the main product/UX trade-off of Keyset Pagination compared to Offset Pagination?",
          "whatInterviewerExpects": "Keyset pagination cannot jump directly to an arbitrary \"Page 47\" without scanning, making it ideal for infinite scroll and Next/Prev cursors rather than numbered page bars.",
          "trapToAvoid": "Claiming keyset pagination supports instant random jumps to Page 500 with O(1) cost.",
          "modelAnswer": "The trade-off is losing arbitrary random page jumping (e.g. clicking \"Page 47\" directly), because the database needs the boundary key from Page 46 to seek. For live feeds, mobile infinite scroll, and Next/Prev APIs, keyset’s O(log N) speed and zero row drift far outweigh numbered page buttons."
        }
      ],
      problemStatement: `
        <p>Implement <code>paginateCursorSet(rows, cursor, limit)</code> over a live dataset ordered descending by <code>(createdAt DESC, id DESC)</code>.</p>
        <ul>
          <li><code>rows</code>: array of <code>{ id: string, createdAt: number, amount: number }</code> (unsorted—sort deterministically by <code>createdAt</code> desc, then <code>id</code> desc lexicographically!).</li>
          <li><code>cursor</code>: <code>null</code> (start from top) or string <code>"&lt;createdAt&gt;|&lt;id&gt;"</code>.</li>
          <li>Filter rows strictly after cursor: <code>row.createdAt &lt; cTime || (row.createdAt === cTime &amp;&amp; row.id &lt; cId)</code>.</li>
          <li>Take up to <code>limit</code> rows into <code>items</code>; <code>hasMore = filtered.length &gt; limit</code>.</li>
          <li><code>nextCursor = (hasMore &amp;&amp; items.length &gt; 0) ? (last.createdAt + '|' + last.id) : null</code>.</li>
          <li>Return <code>{ items, nextCursor, hasMore }</code>.</li>
        </ul>
        <pre><code>paginateCursorSet([
  { id: 'b', createdAt: 100, amount: 1 },
  { id: 'a', createdAt: 100, amount: 2 },
  { id: 'c', createdAt: 90, amount: 3 }
], '100|b', 1)
// Sorted order: (100,b), (100,a), (90,c). After '100|b' => item (100,a), hasMore: true, nextCursor: '100|a'</code></pre>
      `,
      functionName: 'paginateCursorSet',
      starterCode: `/**
 * Performs deterministic composite keyset (createdAt DESC, id DESC) cursor pagination.
 * @param {Array<{id: string, createdAt: number, amount: number}>} rows
 * @param {string|null} cursor
 * @param {number} limit
 * @returns {{items: Array<{id: string, createdAt: number, amount: number}>, nextCursor: string|null, hasMore: boolean}}
 */
function paginateCursorSet(rows, cursor, limit) {
  // Implement
}`,
      referenceSolution: `function paginateCursorSet(rows, cursor, limit) {
  const sorted = rows.slice().sort((a, b) => {
    if (b.createdAt !== a.createdAt) return b.createdAt - a.createdAt;
    return b.id < a.id ? -1 : b.id > a.id ? 1 : 0;
  });

  let filtered = sorted;
  if (cursor) {
    const sep = cursor.indexOf('|');
    const cTime = Number(cursor.slice(0, sep));
    const cId = cursor.slice(sep + 1);
    filtered = sorted.filter(r => r.createdAt < cTime || (r.createdAt === cTime && r.id < cId));
  }

  const safeLimit = Math.max(0, limit);
  const items = filtered.slice(0, safeLimit);
  const hasMore = filtered.length > safeLimit;
  const nextCursor = hasMore && items.length > 0
    ? items[items.length - 1].createdAt + '|' + items[items.length - 1].id
    : null;

  return { items, nextCursor, hasMore };
}`,
      hints: [
        'Sort rows descending by `createdAt`, then descending by `id` string comparison (`b.id < a.id ? -1 : ...`).',
        'Parse `cursor` at the first `|` separator and apply the strict composite comparison `(createdAt < cTime || (createdAt === cTime && id < cId))`.'
      ],
      tests: [
        {
          description: 'Breaks identical createdAt ties cleanly using id without skipping rows',
          input: [
            [
              { id: 'b', createdAt: 100, amount: 1 },
              { id: 'a', createdAt: 100, amount: 2 },
              { id: 'c', createdAt: 90, amount: 3 }
            ],
            '100|b',
            1
          ],
          expected: {
            items: [{ id: 'a', createdAt: 100, amount: 2 }],
            nextCursor: '100|a',
            hasMore: true
          }
        },
        {
          description: 'Returns first page from null cursor and stops hasMore cleanly on final page',
          input: [
            [
              { id: 'o1', createdAt: 50, amount: 10 },
              { id: 'o2', createdAt: 60, amount: 20 }
            ],
            null,
            5
          ],
          expected: {
            items: [
              { id: 'o2', createdAt: 60, amount: 20 },
              { id: 'o1', createdAt: 50, amount: 10 }
            ],
            nextCursor: null,
            hasMore: false
          }
        },
        {
          description: 'Handles empty dataset safely',
          input: [[], null, 10],
          expected: { items: [], nextCursor: null, hasMore: false }
        }
      ]
    },
    {
      id: 'api-08',
      title: 'REST Batch Multi-Status (207) & RFC 8288 Link Headers',
      tier: 'Tier 1: HTTP & REST Semantics',
      difficulty: 'Beginner',
      xp: 100,
      conceptExplanation: `
        <p>Enterprise clients frequently submit bulk order cancellations or batch portfolio updates in one HTTP call. Returning a blunt <code>200 OK</code> when 3 of 10 items failed—or a <code>400 Bad Request</code> hiding which 7 succeeded—forces ugly ad-hoc client retries.</p>
        <h4>WebDAV/REST 207 Multi-Status & RFC 8288 Hypermedia Links</h4>
        <ul>
          <li>When ALL batch items succeed &rarr; <code>200 OK</code>.</li>
          <li>When ALL batch items fail &rarr; <code>422 Unprocessable Entity</code>.</li>
          <li>When SOME succeed and SOME fail &rarr; <strong><code>207 Multi-Status</code></strong> with per-item status codes so clients retry only failed IDs!</li>
          <li>For paginated endpoints, RFC 8288 standardizes machine-readable <code>Link</code> headers (<code>&lt;url?page=2&gt;; rel="next", &lt;url?page=1&gt;; rel="prev"</code>) decoupling clients from URL construction!</li>
        </ul>
      `,
      mendixRosetta: {
        title: 'Mendix Equivalent: Bulk Microflow Error Aggregation List',
        explanation: 'Mendix batch import Microflows accumulate per-row validation objects instead of rolling back the entire file on one bad row. Returning HTTP 207 Multi-Status gives REST clients that same per-item success/failure visibility alongside RFC 8288 pagination links.'
      },
      interviewQuestion: {
        targetFirms: 'Stripe / Salesforce / Atlassian',
        question: 'How should a bulk REST endpoint (`POST /v1/orders/batch`) report partial failures where 8 of 10 items succeed and 2 fail validation?',
        whatInterviewerExpects: 'HTTP `207 Multi-Status` (vs `200` all-ok / `422` all-fail) with item-level status/errors and clear non-atomic vs atomic transaction semantics.',
        trapToAvoid: 'Returning HTTP 200 with `{ errors: [...] }`—monitoring/ALB metrics and client HTTP libraries treat 200 as 100% healthy!',
        modelAnswer: 'First clarify atomicity: if the batch is all-or-nothing, roll back the DB transaction and return <code>422</code>. For independent partial-success batches, return <strong><code>207 Multi-Status</code></strong> (or <code>200</code> when 100% succeed, <code>422</code> when 100% fail) containing an array of per-item results <code>{ id, status, error? }</code> so callers retry only the failed IDs using idempotency keys without re-executing succeeded items.'
      },
      beginnerGuide: `
        <h3>Reporting Partial Batch Outcomes and Hypermedia Page Links</h3>
              <p>Suppose an institutional trader selects 10 open orders and clicks "Cancel All". Order #1 through #8 cancel cleanly, but Order #9 already filled and Order #10 has an invalid ID. If your API returns <code>200 OK</code>, monitoring dashboards think nothing failed; if it returns <code>400 Bad Request</code>, the client retries all 10 orders blindly. HTTP gives us <strong><code>207 Multi-Status</code></strong> for partial batch outcomes, plus <strong>RFC 8288 <code>Link</code> headers</strong> so pagination clients don’t have to guess next/prev URLs.</p>
              <h4>What Breaks in APIs Without It</h4>
              <ul>
                <li><strong>Masked Failures in Monitoring:</strong> Returning <code>200 OK</code> with <code>errors: [...]</code> hides partial outages from HTTP 4xx/5xx SLO metrics.</li>
                <li><strong>Fragile Client URL Building:</strong> Hardcoding <code>?page=2</code> string concatenation on every frontend breaks whenever query params evolve.</li>
              </ul>
              <h4>Step-by-Step Mental Model</h4>
              <ol>
                <li>Count successes and failures across all batch outcomes.</li>
                <li>All succeeded &rarr; <code>200 OK</code>. All failed &rarr; <code>422 Unprocessable Entity</code>. Mixed &rarr; <code>207 Multi-Status</code> with per-item statuses.</li>
                <li>For paginated collections, build RFC 8288 <code>Link</code> relations (<code>prev</code>, <code>next</code>) only when valid adjacent pages exist.</li>
              </ol>
      `,
      mendixComparison: {
        inMendix: "Mendix batch import Microflows loop through items, wrap each step in custom error handling, and collect a Non-Persistent list of row errors—often returning a custom 200 wrapper unless you explicitly override the <code>HttpResponse</code> statusCode variable.",
        inFullStack: "In REST/Next.js APIs, you map non-atomic batch results straight to standard HTTP codes (<code>200</code> / <code>207</code> / <code>422</code>) and emit RFC 8288 <code>Link</code> headers understood natively by standard HTTP clients.",
        mentalBridge: "HTTP 207 Multi-Status turns your Mendix batch error-collection list into a first-class REST status code that both API gateways and retry SDKs understand."
      },
      realtimeExample: {
        title: "Bulk Order Cancellation Endpoint Returning 207 Multi-Status",
        scenario: "NexusTrade’s desk blotter lets traders cancel up to 50 orders in one batch call, returning per-order outcomes alongside standard 200/207/422 status classification.",
        code: "// app/api/v1/orders/batch-cancel/route.ts\nexport async function POST(req: Request) {\n  const { orderIds } = await req.json();\n  const results = await Promise.all(\n    orderIds.map(async (id: string) => {\n      try {\n        await cancelOrderIfOpen(id);\n        return { id, ok: true, status: 200 };\n      } catch (err: any) {\n        return { id, ok: false, status: err.status || 409, error: err.message };\n      }\n    })\n  );\n\n  const okCount = results.filter(r => r.ok).length;\n  const httpStatus = okCount === results.length ? 200 : okCount === 0 ? 422 : 207;\n  return Response.json({ results, okCount, failedCount: results.length - okCount }, { status: httpStatus });\n}",
        walkthrough: "Each cancellation runs independently and captures its own status. Returning <code>207</code> on partial success lets the UI keep the 8 cancelled rows green while prompting the user only on the 2 that already filled."
      },
      interviewQuestions: [
        {
          "targetFirms": "Stripe / Salesforce / Atlassian",
          "question": "How should a bulk REST endpoint (`POST /v1/orders/batch`) report partial failures where 8 of 10 items succeed and 2 fail validation?",
          "whatInterviewerExpects": "HTTP `207 Multi-Status` (vs `200` all-ok / `422` all-fail) with item-level status/errors and clear non-atomic vs atomic transaction semantics.",
          "trapToAvoid": "Returning HTTP 200 with `{ errors: [...] }`—monitoring/ALB metrics and client HTTP libraries treat 200 as 100% healthy!",
          "modelAnswer": "First clarify atomicity: if the batch is all-or-nothing, roll back the DB transaction and return <code>422</code>. For independent partial-success batches, return <strong><code>207 Multi-Status</code></strong> (or <code>200</code> when 100% succeed, <code>422</code> when 100% fail) containing an array of per-item results <code>{ id, status, error? }</code> so callers retry only the failed IDs using idempotency keys without re-executing succeeded items."
        },
        {
          "targetFirms": "Stripe / Salesforce / GitHub",
          "question": "When should a bulk API choose an all-or-nothing database transaction (<code>422</code>) versus a best-effort <code>207 Multi-Status</code>?",
          "whatInterviewerExpects": "Financial double-entry legs (debit A + credit B) MUST be atomic in one transaction; independent operations (cancelling 10 separate limit orders or updating 50 catalog SKUs) benefit from partial <code>207</code> progress.",
          "trapToAvoid": "Using partial <code>207</code> semantics for two legs of a single balanced ledger transfer—leaving one side debited without the credit breaks accounting invariants!",
          "modelAnswer": "Use atomic all-or-nothing transactions whenever items depend on each other (like multi-leg transfers or parent-child order brackets). Use non-atomic <code>207 Multi-Status</code> for independent batch operations (like bulk cancellations or notifications) where partial progress is valuable and callers can retry failed IDs."
        },
        {
          "targetFirms": "GitHub / Atlassian",
          "question": "How does GitHub’s REST API use RFC 8288 <code>Link</code> headers, and why is it safer than returning a raw <code>totalPages</code> count?",
          "whatInterviewerExpects": "RFC 8288 <code>Link</code> headers give clients exact opaque <code>rel=\"next\"</code> / <code>rel=\"prev\"</code> URLs (even cursor-based URLs) without forcing the database to compute expensive <code>COUNT(*)</code> totals.",
          "trapToAvoid": "Assuming <code>Link</code> headers only work with <code>?page=N</code> integers—they work equally well with opaque cursor URLs like <code>?cursor=abc&amp;rel=\"next\"</code>.",
          "modelAnswer": "RFC 8288 <code>Link</code> headers decouple clients from pagination mechanics: whether the server uses numeric pages or opaque keyset cursors, the client simply follows <code>rel=\"next\"</code>, avoiding both brittle URL assembly and costly <code>COUNT(*)</code> queries."
        }
      ],
      problemStatement: `
        <p>Implement <code>normalizeRestBatchResult(outcomes, baseUrl, page, totalPages)</code> to classify batch status and build RFC 8288 <code>Link</code> header strings.</p>
        <ul>
          <li><code>outcomes</code>: array of <code>{ id: string, ok: boolean, status: number, error?: string }</code>.</li>
          <li>Count <code>succeededCount</code> and <code>failedCount</code>. Determine <code>httpStatus</code>: if empty or all <code>ok</code> &rarr; <code>200</code>; if all failed &rarr; <code>422</code>; if mixed &rarr; <code>207</code>.</li>
          <li>Build RFC 8288 <code>linkParts</code> in order: if <code>page &lt; totalPages</code> push <code>'&lt;' + baseUrl + '?page=' + (page + 1) + '&gt;; rel="next"'</code>; if <code>page &gt; 1 &amp;&amp; page &lt;= totalPages</code> push <code>'&lt;' + baseUrl + '?page=' + (page - 1) + '&gt;; rel="prev"'</code>. Join with <code>', '</code> into <code>linkHeader</code> (or <code>null</code> if empty).</li>
          <li>Return <code>{ httpStatus, succeededCount, failedCount, linkHeader }</code>.</li>
        </ul>
        <pre><code>normalizeRestBatchResult(
  [{ id: '1', ok: true, status: 201 }, { id: '2', ok: false, status: 400 }],
  '/v1/batches', 2, 5
)
// => { httpStatus: 207, succeededCount: 1, failedCount: 1, linkHeader: '</v1/batches?page=3>; rel="next", </v1/batches?page=1>; rel="prev"' }</code></pre>
      `,
      functionName: 'normalizeRestBatchResult',
      starterCode: `/**
 * Computes HTTP 200/207/422 batch status codes and builds RFC 8288 Link pagination headers.
 * @param {Array<{id: string, ok: boolean, status: number, error?: string}>} outcomes
 * @param {string} baseUrl
 * @param {number} page
 * @param {number} totalPages
 * @returns {{httpStatus: number, succeededCount: number, failedCount: number, linkHeader: string|null}}
 */
function normalizeRestBatchResult(outcomes, baseUrl, page, totalPages) {
  // Implement
}`,
      referenceSolution: `function normalizeRestBatchResult(outcomes, baseUrl, page, totalPages) {
  let succeededCount = 0;
  let failedCount = 0;

  for (let i = 0; i < outcomes.length; i++) {
    if (outcomes[i].ok) succeededCount++;
    else failedCount++;
  }

  let httpStatus = 200;
  if (outcomes.length > 0) {
    if (failedCount === 0) httpStatus = 200;
    else if (succeededCount === 0) httpStatus = 422;
    else httpStatus = 207;
  }

  const linkParts = [];
  if (page < totalPages) {
    linkParts.push('<' + baseUrl + '?page=' + (page + 1) + '>; rel="next"');
  }
  if (page > 1 && page <= totalPages) {
    linkParts.push('<' + baseUrl + '?page=' + (page - 1) + '>; rel="prev"');
  }

  return {
    httpStatus,
    succeededCount,
    failedCount,
    linkHeader: linkParts.length > 0 ? linkParts.join(', ') : null
  };
}`,
      hints: [
        'Handle partial success strictly with `207` only when both `succeededCount > 0` and `failedCount > 0`.',
        'Format RFC 8288 link parts as `<URL>; rel="next"` and `<URL>; rel="prev"`, returning `null` when no links apply.'
      ],
      tests: [
        {
          description: 'Emits 207 Multi-Status and both next/prev RFC 8288 Link relations',
          input: [[{ id: '1', ok: true, status: 201 }, { id: '2', ok: false, status: 400 }], '/v1/batches', 2, 5],
          expected: {
            httpStatus: 207,
            succeededCount: 1,
            failedCount: 1,
            linkHeader: '</v1/batches?page=3>; rel="next", </v1/batches?page=1>; rel="prev"'
          }
        },
        {
          description: 'Emits 422 when all items fail and omits next link on final page',
          input: [[{ id: '1', ok: false, status: 400 }], '/v1/batches', 3, 3],
          expected: {
            httpStatus: 422,
            succeededCount: 0,
            failedCount: 1,
            linkHeader: '</v1/batches?page=2>; rel="prev"'
          }
        },
        {
          description: 'Emits 200 and null linkHeader on single-page all-success batch',
          input: [[{ id: '1', ok: true, status: 200 }], '/v1/batches', 1, 1],
          expected: { httpStatus: 200, succeededCount: 1, failedCount: 0, linkHeader: null }
        }
      ]
    },

    // =========================================================================
    // TIER 2: API Security, Rate Limiting & Resilience Middleware (Units 09–17)
    // =========================================================================
    {
      id: 'api-09',
      title: 'Distributed Token Bucket API Rate Limiter',
      tier: 'Tier 2: API Security & Rate Limiting',
      difficulty: 'Intermediate',
      xp: 150,
      conceptExplanation: `
        <p>Every public API gateway protects origin databases from abuse and accidental client infinite loops using a <strong>Rate Limiter</strong>. In distributed gateways (Node.js + Redis Lua scripts), the <strong>Token Bucket</strong> algorithm is the gold standard for allowing clean micro-bursts while enforcing sustained rate limits.</p>
        <h4>API Rate-Limit Headers (RFC Draft / Standard)</h4>
        <ul>
          <li>A client bucket starts at <code>capacity</code> tokens and refills at <code>refillPerSec</code> tokens/second on every check using elapsed wall-clock time (zero background cron timers needed!).</li>
          <li>When allowed, deduct cost and return <code>X-RateLimit-Remaining: Math.floor(tokens)</code>.</li>
          <li>When exhausted, reject with <strong><code>429 Too Many Requests</code></strong> and exact <code>Retry-After</code> seconds so respectful SDKs back off cleanly!</li>
        </ul>
      `,
      mendixRosetta: {
        title: 'Mendix Equivalent: API Management Gateway Quota Policy',
        explanation: 'Mendix developers typically rely on external API Management proxies (Apigee/Kong) because maintaining synchronized per-tenant rate counters inside a Mendix Microflow database table introduces lock contention. Redis-backed Token Buckets enforce atomic sub-millisecond rate limits at the Node/Next.js gateway.'
      },
      interviewQuestion: {
        targetFirms: 'Stripe / Cloudflare / Uber',
        question: 'Why must a Redis-backed Token Bucket rate limiter execute inside an atomic Lua script rather than `GET` -> compute in Node -> `SET`?',
        whatInterviewerExpects: 'Eliminating classic TOCTOU read-modify-write race conditions across multiple API gateway replicas where concurrent requests both read `tokens = 1` and both pass!',
        trapToAvoid: 'Using Redis `MULTI/EXEC` without `WATCH` (doesn’t guard conditional `if tokens >= cost` branching!) or locking per user with distributed mutexes (too slow).',
        modelAnswer: 'If two API gateway pods simultaneously run <code>GET user:tokens</code> when 1 token remains, both read <code>1</code>, both compute <code>0</code>, and both allow the request—violating the quota! Redis <code>MULTI/EXEC</code> cannot run conditional logic based on the read value without optimistic <code>WATCH</code> retries. Running a tiny <strong>Redis Lua script</strong> executes the timestamp refill, conditional <code>if tokens &gt;= cost</code> deduction, TTL expiry, and <code>Retry-After</code> calculation atomically inside Redis’s single-threaded command loop in one network round-trip.'
      },
      beginnerGuide: `
        <h3>Smoothing Traffic Bursts Safely with Token Buckets</h3>
              <p>Imagine an API client has a bug in a <code>useEffect</code> loop and fires 10,000 requests per second at your order endpoint. Without rate limiting, one misbehaving client knocks down PostgreSQL for every other user. The <strong>Token Bucket</strong> algorithm lets legitimate users make short, snappy bursts (like loading 5 dashboard widgets at once) while capping their sustained rate over time.</p>
              <h4>What Breaks in APIs Without It</h4>
              <ul>
                <li><strong>Database Exhaustion:</strong> Connection pools saturate under runaway client loops or credential-stuffing bots.</li>
                <li><strong>No Backoff Signal:</strong> Returning generic <code>500</code> errors instead of <code>429 Too Many Requests</code> + <code>Retry-After</code> causes smart SDKs to retry immediately and worsen the flood!</li>
              </ul>
              <h4>Step-by-Step Mental Model</h4>
              <ol>
                <li>Think of a bucket holding up to <code>capacity</code> tokens (the max burst size).</li>
                <li>Instead of a background timer refilling buckets every second, refill <strong>lazily</strong> on arrival: add <code>(elapsedSec * refillPerSec)</code> capped at <code>capacity</code>.</li>
                <li>If <code>tokens &gt;= cost</code>, subtract <code>cost</code> and allow the request with <code>X-RateLimit-Remaining</code>.</li>
                <li>Otherwise, reject with <code>429</code> and compute exact wait seconds: <code>Math.ceil((cost - tokens) / refillPerSec)</code>.</li>
              </ol>
      `,
      mendixComparison: {
        inMendix: "Mendix apps rarely implement rate limiting inside Microflows because storing per-request timestamps in the Mendix database causes row locks; teams typically rely on external gateways (Apigee, Kong, AWS WAF).",
        inFullStack: "In Node.js/Next.js gateways, you run an atomic Redis Lua Token Bucket script right at the Edge/API layer so rate checks finish in ~1ms with zero database load.",
        mentalBridge: "Lazy timestamp refill turns a continuous timer you would never want in Mendix into a tiny O(1) arithmetic formula stored in Redis."
      },
      realtimeExample: {
        title: "Atomic Redis Lua Token Bucket for NexusTrade Order API",
        scenario: "Every API key gets a burst capacity of 20 orders and refills at 5 orders/sec. Using a single Redis Lua script guarantees that 10 parallel API pods never double-spend the last token.",
        code: "// lib/ratelimit/token-bucket.lua (executed via redis.eval)\nconst TOKEN_BUCKET_LUA = [\n  'local key = KEYS[1]',\n  'local capacity = tonumber(ARGV[1])',\n  'local refillPerSec = tonumber(ARGV[2])',\n  'local nowMs = tonumber(ARGV[3])',\n  'local cost = tonumber(ARGV[4])',\n  'local data = redis.call(\"HMGET\", key, \"tokens\", \"lastMs\")',\n  'local tokens = tonumber(data[1]) or capacity',\n  'local lastMs = tonumber(data[2]) or nowMs',\n  'local elapsed = math.max(0, nowMs - lastMs) / 1000',\n  'tokens = math.min(capacity, tokens + elapsed * refillPerSec)',\n  'if tokens >= cost then',\n  '  tokens = tokens - cost',\n  '  redis.call(\"HMSET\", key, \"tokens\", tokens, \"lastMs\", nowMs)',\n  '  redis.call(\"PEXPIRE\", key, math.ceil((capacity / refillPerSec) * 1000) + 1000)',\n  '  return {1, math.floor(tokens), 0}',\n  'end',\n  'local retryAfter = math.ceil((cost - tokens) / refillPerSec)',\n  'return {0, math.floor(tokens), retryAfter}'\n].join('\\n');",
        walkthrough: "Because Redis runs Lua scripts atomically in a single thread, reading the bucket, lazily refilling based on <code>nowMs - lastMs</code>, and conditionally deducting <code>cost</code> happen in one indivisible operation with an automatic TTL cleanup."
      },
      interviewQuestions: [
        {
          "targetFirms": "Stripe / Cloudflare / Uber",
          "question": "Why must a Redis-backed Token Bucket rate limiter execute inside an atomic Lua script rather than `GET` -> compute in Node -> `SET`?",
          "whatInterviewerExpects": "Eliminating classic TOCTOU read-modify-write race conditions across multiple API gateway replicas where concurrent requests both read `tokens = 1` and both pass!",
          "trapToAvoid": "Using Redis `MULTI/EXEC` without `WATCH` (doesn’t guard conditional `if tokens >= cost` branching!) or locking per user with distributed mutexes (too slow).",
          "modelAnswer": "If two API gateway pods simultaneously run <code>GET user:tokens</code> when 1 token remains, both read <code>1</code>, both compute <code>0</code>, and both allow the request—violating the quota! Redis <code>MULTI/EXEC</code> cannot run conditional logic based on the read value without optimistic <code>WATCH</code> retries. Running a tiny <strong>Redis Lua script</strong> executes the timestamp refill, conditional <code>if tokens &gt;= cost</code> deduction, TTL expiry, and <code>Retry-After</code> calculation atomically inside Redis’s single-threaded command loop in one network round-trip."
        },
        {
          "targetFirms": "Stripe / Cloudflare / AWS",
          "question": "How does Token Bucket differ from Leaky Bucket in how they handle bursty legitimate traffic?",
          "whatInterviewerExpects": "Token Bucket permits controlled bursts up to <code>capacity</code> instantaneously (great for API UX), whereas Leaky Bucket (as a queue) smooths output to a strict constant drip rate, delaying bursts.",
          "trapToAvoid": "Confusing the two—Token Bucket allows immediate bursts while tokens are available; Leaky Bucket forces uniform pacing.",
          "modelAnswer": "A Token Bucket accumulates unused capacity up to <code>capacity</code>, letting a user burst 10 dashboard calls instantly with zero artificial queuing delay while bounding long-term average rate. A Leaky Bucket queues and drains requests at a fixed constant rate, smoothing downstream spikes at the cost of added latency for bursts."
        },
        {
          "targetFirms": "Uber / Discord",
          "question": "What happens if Redis briefly goes unreachable during a rate-limit check on your API Gateway: should you fail-open or fail-closed?",
          "whatInterviewerExpects": "Depends on endpoint criticality: fail-open (with local in-memory fallback limiter) for core checkout/login so a Redis hiccup doesn’t cause a 100% outage, vs fail-closed for expensive unauthenticated abuse targets (SMS OTPs, AI generation).",
          "trapToAvoid": "Saying \"always fail-closed\" or \"always fail-open\" without weighing availability vs cost/security risk.",
          "modelAnswer": "Critical revenue endpoints (like order placement) usually fail-open with a tight per-pod in-memory fallback limiter so a brief Redis failover doesn’t take down trading. High-cost or abuse-prone endpoints (password reset emails, SMS OTPs, LLM inference) should fail-closed to prevent unbounded financial or brute-force damage."
        }
      ],
      problemStatement: `
        <p>Implement <code>checkTokenBucketLimit(requests, capacity, refillPerSec)</code> to evaluate incoming API requests against a lazy-refilling Token Bucket.</p>
        <ul>
          <li><code>requests</code>: chronological array of <code>{ id: string, atMs: number, cost: number }</code>.</li>
          <li>Bucket starts full: <code>tokens = capacity</code> at <code>lastMs = requests.length ? requests[0].atMs : 0</code>.</li>
          <li>For each request: replenish <code>tokens = Math.min(capacity, tokens + ((req.atMs - lastMs) / 1000) * refillPerSec)</code>, set <code>lastMs = req.atMs</code>.</li>
          <li>If <code>tokens &gt;= req.cost</code>: deduct <code>req.cost</code>, push <code>{ id: req.id, allowed: true, status: 200, remaining: Math.floor(tokens), retryAfterSec: 0 }</code>.</li>
          <li>Else: compute <code>retryAfterSec = Math.ceil((req.cost - tokens) / refillPerSec)</code>, push <code>{ id: req.id, allowed: false, status: 429, remaining: Math.floor(tokens), retryAfterSec }</code>.</li>
          <li>Return <code>{ results, allowedCount, rejectedCount }</code>.</li>
        </ul>
        <pre><code>checkTokenBucketLimit([
  { id: 'r1', atMs: 0, cost: 3 },
  { id: 'r2', atMs: 0, cost: 2 },
  { id: 'r3', atMs: 500, cost: 2 }
], 4, 2)
// r1: 4->1 (200); r2: 1<2 (429, retryAfter=1s); r3 at 500ms: 1+1=2->0 (200)</code></pre>
      `,
      functionName: 'checkTokenBucketLimit',
      starterCode: `/**
 * Evaluates API requests using a lazy-refilling Token Bucket emitting 200/429 and Retry-After.
 * @param {Array<{id: string, atMs: number, cost: number}>} requests
 * @param {number} capacity
 * @param {number} refillPerSec
 * @returns {{results: Array<{id: string, allowed: boolean, status: number, remaining: number, retryAfterSec: number}>, allowedCount: number, rejectedCount: number}}
 */
function checkTokenBucketLimit(requests, capacity, refillPerSec) {
  // Implement
}`,
      referenceSolution: `function checkTokenBucketLimit(requests, capacity, refillPerSec) {
  if (!Array.isArray(requests) || requests.length === 0) {
    return { results: [], allowedCount: 0, rejectedCount: 0 };
  }

  let tokens = capacity;
  let lastMs = requests[0].atMs;
  const results = [];
  let allowedCount = 0;
  let rejectedCount = 0;

  for (let i = 0; i < requests.length; i++) {
    const req = requests[i];
    const elapsedSec = Math.max(0, req.atMs - lastMs) / 1000;
    tokens = Math.min(capacity, tokens + elapsedSec * refillPerSec);
    lastMs = req.atMs;

    if (tokens >= req.cost) {
      tokens -= req.cost;
      allowedCount++;
      results.push({
        id: req.id,
        allowed: true,
        status: 200,
        remaining: Math.floor(tokens),
        retryAfterSec: 0
      });
    } else {
      rejectedCount++;
      const retryAfterSec = Math.ceil((req.cost - tokens) / refillPerSec);
      results.push({
        id: req.id,
        allowed: false,
        status: 429,
        remaining: Math.floor(tokens),
        retryAfterSec
      });
    }
  }

  return { results, allowedCount, rejectedCount };
}`,
      hints: [
        'Convert millisecond deltas to seconds via `(req.atMs - lastMs) / 1000` before multiplying by `refillPerSec`.',
        'Use `Math.floor(tokens)` for `remaining` and `Math.ceil((req.cost - tokens) / refillPerSec)` for HTTP `Retry-After` integer seconds.'
      ],
      tests: [
        {
          description: 'Enforces capacity, calculates Retry-After on 429, and refills lazily by elapsed ms',
          input: [[
            { id: 'r1', atMs: 0, cost: 3 },
            { id: 'r2', atMs: 0, cost: 2 },
            { id: 'r3', atMs: 500, cost: 2 }
          ], 4, 2],
          expected: {
            results: [
              { id: 'r1', allowed: true, status: 200, remaining: 1, retryAfterSec: 0 },
              { id: 'r2', allowed: false, status: 429, remaining: 1, retryAfterSec: 1 },
              { id: 'r3', allowed: true, status: 200, remaining: 0, retryAfterSec: 0 }
            ],
            allowedCount: 2,
            rejectedCount: 1
          }
        },
        {
          description: 'Caps accumulated tokens at capacity after extended idle period',
          input: [[
            { id: 'a', atMs: 0, cost: 5 },
            { id: 'b', atMs: 60000, cost: 6 }
          ], 5, 10],
          expected: {
            results: [
              { id: 'a', allowed: true, status: 200, remaining: 0, retryAfterSec: 0 },
              { id: 'b', allowed: false, status: 429, remaining: 5, retryAfterSec: 1 }
            ],
            allowedCount: 1,
            rejectedCount: 1
          }
        },
        {
          description: 'Handles empty request list cleanly',
          input: [[], 10, 5],
          expected: { results: [], allowedCount: 0, rejectedCount: 0 }
        }
      ]
    },
    {
      id: 'api-10',
      title: 'Sliding Window Counter Rate Limiter (2x Burst Fix)',
      tier: 'Tier 2: API Security & Rate Limiting',
      difficulty: 'Intermediate',
      xp: 150,
      conceptExplanation: `
        <p>A naive <strong>Fixed-Window Counter</strong> (<code>INCR rate:user:minute_12</code>) suffers from a notorious boundary bug: if your limit is 100 req/min, a user can blast 100 requests at <code>00:59</code> and another 100 requests at <code>01:01</code>—sending <strong>200 requests in 2 seconds</strong> (double the allowed limit)!</p>
        <h4>Sliding Window Counter Hybrid</h4>
        <ul>
          <li>A <strong>Sliding Window Log</strong> storing every request timestamp in a Redis Sorted Set fixes this accurately, yet uses <code>O(limit)</code> RAM per user.</li>
          <li>The <strong>Sliding Window Counter</strong> (used by Cloudflare!) achieves ~99.99% accuracy in just <strong>two integers</strong> of memory: <code>estimated = prevCount * (1 - elapsedRatio) + currCount</code>!</li>
        </ul>
      `,
      mendixRosetta: {
        title: 'Mendix Equivalent: Per-Minute Scheduled Counter vs Rolling Window Guard',
        explanation: 'Resetting an API quota integer on the top of every minute in a Mendix database lets callers double-spend right across the :59/:01 boundary. Sliding Window Counter weighting blends the prior and current buckets smoothly using two O(1) Redis counters.'
      },
      interviewQuestion: {
        targetFirms: 'Cloudflare / Figma / Amazon',
        question: 'Compare Fixed Window, Sliding Window Log, and Sliding Window Counter rate limiters across memory cost and boundary burst protection.',
        whatInterviewerExpects: 'Fixed Window = O(1) RAM but 2x boundary spike; Sliding Log = exact but O(R) memory per active user; Sliding Window Counter = O(1) RAM (2 integers) approximating the rolling window accurately.',
        trapToAvoid: 'Saying Sliding Window Counter needs to store every timestamp—the whole innovation is approximating the overlap ratio using only two bucket counters!',
        modelAnswer: '<strong>Fixed Window</strong> uses just 1 integer per user-bucket, but allows 2x bursts straddling window boundaries. <strong>Sliding Window Log</strong> stores every timestamp in a Redis ZSET, giving exact rolling behavior at high <code>O(Requests)</code> RAM cost. <strong>Sliding Window Counter</strong> stores only the current and previous fixed-bucket counts (<code>O(1)</code> memory) and estimates the rolling count via <code>prevCount * (1 - elapsedFraction) + currCount</code>—eliminating 2x boundary spikes at practically zero memory footprint.'
      },
      beginnerGuide: `
        <h3>Fixing the 2x Boundary Spike with Sliding Window Counters</h3>
              <p>Suppose your rate limit is 60 requests per minute. With a naive fixed-minute counter (<code>12:00</code>, <code>12:01</code>), a clever bot sends 60 requests at <code>12:00:58</code> and 60 more at <code>12:01:02</code>. Each minute bucket sees only 60—yet your backend just absorbed <strong>120 requests in 4 seconds</strong>! The <strong>Sliding Window Counter</strong> stops this 2x burst with almost zero memory.</p>
              <h4>What Breaks in APIs Without It</h4>
              <ul>
                <li><strong>Boundary Stampedes:</strong> Synchronized cron jobs firing at <code>:00</code> plus tail traffic at <code>:59</code> double your peak database load every minute.</li>
                <li><strong>Redis RAM Exhaustion:</strong> Storing every individual timestamp in a Redis Sorted Set (Sliding Window Log) eats gigabytes of RAM at scale.</li>
              </ul>
              <h4>Step-by-Step Mental Model</h4>
              <ol>
                <li>Keep just two tiny integer counters per user: <code>prevWindowCount</code> and <code>currWindowCount</code>.</li>
                <li>Measure how far we are into the current window: <code>windowElapsedRatio</code> (between <code>0</code> and <code>1</code>).</li>
                <li>Estimate the rolling window count by weighting the leftover overlap of the previous window: <code>prevWindowCount * (1 - ratio) + currWindowCount</code>.</li>
                <li>Admit the request only if <code>weightedCount + 1 &lt;= limit</code>.</li>
              </ol>
      `,
      mendixComparison: {
        inMendix: "If you track API quotas in a Mendix entity resetting every minute via a Scheduled Event, callers can double-spend right across the reset tick and database updates serialize concurrent calls.",
        inFullStack: "In Cloudflare/Redis gateways, Sliding Window Counter blends just two O(1) expiring integer keys (<code>rl:user:min_12</code> and <code>rl:user:min_13</code>) to approximate a smooth rolling window cleanly.",
        mentalBridge: "Instead of keeping an audit log of every request timestamp or resetting a Mendix counter abruptly every 60s, Sliding Window Counter smoothly fades out last minute’s count as this minute progresses."
      },
      realtimeExample: {
        title: "Cloudflare-Style Sliding Window Counter in Redis",
        scenario: "NexusTrade limits public market-quote API keys to 120 requests per 60-second rolling window using only two Redis integer keys per minute bucket.",
        code: "// lib/ratelimit/sliding-counter.ts\nexport async function allowSlidingWindow(redis: any, userId: string, limit = 120, windowMs = 60000) {\n  const now = Date.now();\n  const currBucket = Math.floor(now / windowMs);\n  const prevBucket = currBucket - 1;\n  const elapsedRatio = (now % windowMs) / windowMs;\n\n  const [prevRaw, currRaw] = await redis.mget(\n    'rl:' + userId + ':' + prevBucket,\n    'rl:' + userId + ':' + currBucket\n  );\n  const prevCount = Number(prevRaw || 0);\n  const currCount = Number(currRaw || 0);\n  const weighted = prevCount * (1 - elapsedRatio) + currCount;\n\n  if (weighted + 1 > limit) {\n    return { allowed: false, weighted: Math.round(weighted * 100) / 100, remaining: 0 };\n  }\n\n  const nextCurr = await redis.incr('rl:' + userId + ':' + currBucket);\n  if (nextCurr === 1) await redis.pexpire('rl:' + userId + ':' + currBucket, windowMs * 2);\n  return { allowed: true, weighted: Math.round(weighted * 100) / 100, remaining: Math.floor(limit - (weighted + 1)) };\n}",
        walkthrough: "At 25% into the current minute, the gateway weights 75% of the previous minute’s count plus 100% of the current minute’s count. Note that setting TTL to <code>windowMs * 2</code> ensures the prior bucket stays alive long enough to be read during the next window."
      },
      interviewQuestions: [
        {
          "targetFirms": "Cloudflare / Figma / Amazon",
          "question": "Compare Fixed Window, Sliding Window Log, and Sliding Window Counter rate limiters across memory cost and boundary burst protection.",
          "whatInterviewerExpects": "Fixed Window = O(1) RAM but 2x boundary spike; Sliding Log = exact but O(R) memory per active user; Sliding Window Counter = O(1) RAM (2 integers) approximating the rolling window accurately.",
          "trapToAvoid": "Saying Sliding Window Counter needs to store every timestamp—the whole innovation is approximating the overlap ratio using only two bucket counters!",
          "modelAnswer": "<strong>Fixed Window</strong> uses just 1 integer per user-bucket, but allows 2x bursts straddling window boundaries. <strong>Sliding Window Log</strong> stores every timestamp in a Redis ZSET, giving exact rolling behavior at high <code>O(Requests)</code> RAM cost. <strong>Sliding Window Counter</strong> stores only the current and previous fixed-bucket counts (<code>O(1)</code> memory) and estimates the rolling count via <code>prevCount * (1 - elapsedFraction) + currCount</code>—eliminating 2x boundary spikes at practically zero memory footprint."
        },
        {
          "targetFirms": "Cloudflare / Figma / Stripe",
          "question": "In high-concurrency production systems, why should the <code>MGET</code> check + <code>INCR</code> in Sliding Window Counter also be wrapped in a Redis Lua script, and when is the small approximation error acceptable?",
          "whatInterviewerExpects": "Wrapping check + increment in Lua prevents TOCTOU race overshoots under parallel requests; the tiny approximation error (assuming uniform distribution in the prior window) is ~0.003% in Cloudflare benchmarks and totally acceptable for API rate protection.",
          "trapToAvoid": "Claiming Sliding Window Counter is 100% exact to the millisecond—it approximates the prior window linearly in exchange for O(1) memory.",
          "modelAnswer": "Without Lua, concurrent requests read the same <code>currCount</code> and overshoot the limit during spikes; a short Lua script makes the check-and-increment atomic. Its linear overlap formula assumes last window’s traffic was evenly spaced, which trades negligible edge approximation for O(1) memory (2 ints vs thousands of timestamps)."
        },
        {
          "targetFirms": "Amazon / Datadog",
          "question": "Which standard HTTP rate-limit headers should you return on both allowed and <code>429</code> responses so enterprise SDKs behave gracefully?",
          "whatInterviewerExpects": "<code>X-RateLimit-Limit</code> (or IETF <code>RateLimit-Limit</code>), <code>X-RateLimit-Remaining</code>, <code>X-RateLimit-Reset</code>, and mandatory <code>Retry-After</code> on 429 responses.",
          "trapToAvoid": "Returning 429 without <code>Retry-After</code>—clients either give up or hammer immediately in a tight retry loop.",
          "modelAnswer": "Return <code>X-RateLimit-Limit</code> and <code>X-RateLimit-Remaining</code> on healthy responses so well-behaved clients throttle proactively, and always attach <code>Retry-After</code> (in seconds) on <code>429</code> responses so SDKs back off cleanly."
        }
      ],
      problemStatement: `
        <p>Implement <code>checkSlidingWindowCounter(prevWindowCount, currWindowCount, windowElapsedRatio, limit)</code> for an incoming request.</p>
        <ul>
          <li>Compute <code>weightedCount = Math.round((prevWindowCount * (1 - windowElapsedRatio) + currWindowCount) * 100) / 100</code>.</li>
          <li>Allow if admitting this incoming request stays within quota: <code>allowed = weightedCount + 1 &lt;= limit</code>.</li>
          <li>Compute <code>remaining = allowed ? Math.max(0, Math.floor(limit - (weightedCount + 1))) : 0</code>.</li>
          <li>Return <code>{ allowed, status: allowed ? 200 : 429, weightedCount, remaining }</code>.</li>
        </ul>
        <pre><code>checkSlidingWindowCounter(80, 30, 0.75, 100)
// weighted = 80 * 0.25 + 30 = 50; 50 + 1 <= 100 => allowed: true, status: 200, remaining: 49</code></pre>
      `,
      functionName: 'checkSlidingWindowCounter',
      starterCode: `/**
 * Evaluates a Sliding Window Counter approximation blending previous and current fixed buckets.
 * @param {number} prevWindowCount
 * @param {number} currWindowCount
 * @param {number} windowElapsedRatio
 * @param {number} limit
 * @returns {{allowed: boolean, status: number, weightedCount: number, remaining: number}}
 */
function checkSlidingWindowCounter(prevWindowCount, currWindowCount, windowElapsedRatio, limit) {
  // Implement
}`,
      referenceSolution: `function checkSlidingWindowCounter(prevWindowCount, currWindowCount, windowElapsedRatio, limit) {
  const clampedRatio = Math.max(0, Math.min(1, windowElapsedRatio));
  const raw = prevWindowCount * (1 - clampedRatio) + currWindowCount;
  const weightedCount = Math.round(raw * 100) / 100;
  const allowed = weightedCount + 1 <= limit;
  const remaining = allowed
    ? Math.max(0, Math.floor(limit - (weightedCount + 1)))
    : 0;

  return {
    allowed,
    status: allowed ? 200 : 429,
    weightedCount,
    remaining
  };
}`,
      hints: [
        'Weight the previous window count by `(1 - windowElapsedRatio)` and add `currWindowCount`.',
        'Compare `weightedCount + 1 <= limit` so admitting the current request never breaches the rolling limit.'
      ],
      tests: [
        {
          description: 'Allows request cleanly when weighted rolling estimate + 1 is within limit',
          input: [80, 30, 0.75, 100],
          expected: { allowed: true, status: 200, weightedCount: 50, remaining: 49 }
        },
        {
          description: 'Blocks boundary burst early in new window when previous bucket was saturated',
          input: [100, 5, 0.05, 100],
          expected: { allowed: false, status: 429, weightedCount: 100, remaining: 0 }
        },
        {
          description: 'Drops expired previous window weight completely at elapsed ratio 1.0',
          input: [100, 99, 1, 100],
          expected: { allowed: true, status: 200, weightedCount: 99, remaining: 0 }
        }
      ]
    },
    {
      id: 'api-11',
      title: 'Webhook HMAC Verification & Constant-Time Anti-Replay',
      tier: 'Tier 2: API Security & Rate Limiting',
      difficulty: 'Intermediate',
      xp: 150,
      conceptExplanation: `
        <p>Payment and brokerage webhooks (Stripe, Razorpay, Exchange Fills) arrive on unauthenticated public URLs. Accepting unverified payloads lets attackers forge fake <code>"payment.succeeded"</code> events! Hardening webhooks requires <strong>three layers</strong>:</p>
        <h4>Three Mandatory Webhook Guards</h4>
        <ul>
          <li><strong>1. Signed Payload Binding (<code>t + "." + rawBody</code>):</strong> Always hash the <em>raw unparsed bytes</em> (not re-serialized <code>JSON.stringify(req.body)</code>, which breaks whitespace/key ordering!).</li>
          <li><strong>2. Timestamp Anti-Replay Window:</strong> Reject requests whose timestamp <code>t</code> is older (or future-skewed) beyond <code>toleranceSec</code> (e.g. 300s) so captured valid requests can't be replayed days later.</li>
          <li><strong>3. Constant-Time Comparison (<code>crypto.timingSafeEqual</code>):</strong> Normal <code>===</code> exits on the first mismatching character, leaking valid hex prefix bytes via microsecond timing side-channels! Constant-time comparison XOR-accumulates EVERY character unconditionally.</li>
        </ul>
      `,
      mendixRosetta: {
        title: 'Mendix Equivalent: Webhook Java Action Raw-Body Hashing',
        explanation: 'Mendix Import Mappings deserialize JSON before your Microflow runs, destroying the original whitespace needed for HMAC verification. You must verify signatures on the raw HTTP request string with constant-time comparison before parsing JSON.'
      },
      interviewQuestion: {
        targetFirms: 'Stripe / Razorpay / Coinbase',
        question: 'Why do webhook signatures break if you verify `JSON.stringify(req.body)`, why do you include timestamp `t` inside the HMAC payload, and why must you use `crypto.timingSafeEqual`?',
        whatInterviewerExpects: 'Re-stringifying mutates formatting/escaping breaking signature parity; `t` inside HMAC binds timestamp against attacker tampering for anti-replay; `timingSafeEqual` prevents timing side-channel signature recovery.',
        trapToAvoid: 'Checking `Math.abs(now - t) < 300` when `t` was NOT included inside the signed HMAC message—an attacker could just overwrite `t=` in the header!',
        modelAnswer: 'First, middleware like <code>express.json()</code> alters whitespace and key ordering, so computing HMAC over <code>JSON.stringify(req.body)</code> fails against the sender’s raw-byte signature—you must capture raw body bytes first. Second, binding timestamp <code>t</code> directly inside the signed string (<code>t + "." + rawBody</code>) ensures an attacker cannot forge a fresh timestamp onto an old intercepted webhook, neutralizing replay attacks outside <code>toleranceSec</code>. Third, <code>crypto.timingSafeEqual()</code> runs in constant time over equal-length buffers, preventing timing attacks from guessing the HMAC byte-by-byte.'
      },
      beginnerGuide: `
        <h3>Authenticating Webhooks Without Breaking JSON or Leaking Signatures</h3>
              <p>When Stripe or an exchange settlement engine calls your webhook URL <code>POST /api/webhooks/fill</code>, there is no logged-in user browser cookie. Anyone on the internet can discover that URL and send fake JSON saying <code>"status": "PAID"</code>! To prove a webhook genuinely came from your partner, you verify an <strong>HMAC cryptographic signature</strong> built from a shared secret.</p>
              <h4>What Breaks in APIs Without It</h4>
              <ul>
                <li><strong>Forged Payments &amp; Trades:</strong> Missing or skipped signature verification lets attackers credit their own accounts with fake webhook POSTs.</li>
                <li><strong>Re-Stringify Signature Mismatch:</strong> Parsing JSON into an object and calling <code>JSON.stringify(req.body)</code> alters spaces/indentation, causing valid signatures to fail!</li>
                <li><strong>Replay &amp; Timing Attacks:</strong> Without checking the signed timestamp <code>t</code>, an attacker can replay yesterday’s valid webhook 100 times; using <code>===</code> leaks hex bytes via microsecond timing!</li>
              </ul>
              <h4>Step-by-Step Mental Model</h4>
              <ol>
                <li>Read the <strong>raw UTF-8 body string</strong> before any JSON parser touches it.</li>
                <li>Parse <code>t</code> (timestamp) and <code>v1</code> (signature) from the header; check <code>Math.abs(nowSec - t) &lt;= toleranceSec</code>.</li>
                <li>Compute HMAC over <code>t + "." + rawBody</code> (binding timestamp to body) and compare with <strong>constant-time XOR</strong> across every byte.</li>
              </ol>
      `,
      mendixComparison: {
        inMendix: "Mendix Published REST Services automatically deserialize the HTTP body through an Import Mapping before your Microflow runs, destroying raw formatting. Verifying Stripe-style HMACs in Mendix requires receiving a raw String parameter or writing a custom Java Action using <code>MessageDigest.isEqual()</code>.",
        inFullStack: "In Next.js 15 Route Handlers, you call <code>await req.text()</code> directly to grab the exact raw wire payload, verify timestamp tolerance, run <code>crypto.timingSafeEqual()</code>, and only then call <code>JSON.parse(rawBody)</code>.",
        mentalBridge: "Calling <code>await req.text()</code> before <code>JSON.parse()</code> is the Next.js equivalent of bypassing a Mendix Import Mapping to hash the untouched raw HTTP string first."
      },
      realtimeExample: {
        title: "Stripe-Style Raw-Body Webhook Verifier in Next.js 15 App Router",
        scenario: "NexusTrade receives trade settlement webhooks from its clearing broker and verifies raw-body HMAC + 5-minute anti-replay tolerance before updating any ledger table.",
        code: "// app/api/webhooks/clearing/route.ts\nimport crypto from 'node:crypto';\n\nexport async function POST(req: Request) {\n  const rawBody = await req.text(); // MUST read raw text before JSON.parse!\n  const sigHeader = req.headers.get('x-clearing-signature') || '';\n  const parts = Object.fromEntries(sigHeader.split(',').map(p => p.split('=')));\n  const ts = Number(parts.t);\n  const v1 = parts.v1 || '';\n\n  if (!Number.isFinite(ts) || Math.abs(Math.floor(Date.now() / 1000) - ts) > 300) {\n    return Response.json({ error: 'Timestamp expired or missing' }, { status: 401 });\n  }\n\n  const expected = crypto\n    .createHmac('sha256', process.env.CLEARING_WEBHOOK_SECRET!)\n    .update(ts + '.' + rawBody)\n    .digest('hex');\n\n  const a = Buffer.from(expected, 'utf8');\n  const b = Buffer.from(v1, 'utf8');\n  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {\n    return Response.json({ error: 'Invalid webhook signature' }, { status: 401 });\n  }\n\n  const event = JSON.parse(rawBody);\n  await processClearingEventIdempotently(event);\n  return Response.json({ received: true }, { status: 200 });\n}",
        walkthrough: "Reading <code>req.text()</code> preserves every byte of whitespace. Binding <code>ts</code> inside the HMAC input stops attackers from editing the timestamp header, and <code>crypto.timingSafeEqual</code> prevents timing side-channel leaks."
      },
      interviewQuestions: [
        {
          "targetFirms": "Stripe / Razorpay / Coinbase",
          "question": "Why do webhook signatures break if you verify `JSON.stringify(req.body)`, why do you include timestamp `t` inside the HMAC payload, and why must you use `crypto.timingSafeEqual`?",
          "whatInterviewerExpects": "Re-stringifying mutates formatting/escaping breaking signature parity; `t` inside HMAC binds timestamp against attacker tampering for anti-replay; `timingSafeEqual` prevents timing side-channel signature recovery.",
          "trapToAvoid": "Checking `Math.abs(now - t) < 300` when `t` was NOT included inside the signed HMAC message—an attacker could just overwrite `t=` in the header!",
          "modelAnswer": "First, middleware like <code>express.json()</code> alters whitespace and key ordering, so computing HMAC over <code>JSON.stringify(req.body)</code> fails against the sender’s raw-byte signature—you must capture raw body bytes first. Second, binding timestamp <code>t</code> directly inside the signed string (<code>t + \".\" + rawBody</code>) ensures an attacker cannot forge a fresh timestamp onto an old intercepted webhook, neutralizing replay attacks outside <code>toleranceSec</code>. Third, <code>crypto.timingSafeEqual()</code> runs in constant time over equal-length buffers, preventing timing attacks from guessing the HMAC byte-by-byte."
        },
        {
          "targetFirms": "Stripe / Razorpay / Shopify",
          "question": "If an attacker replays a legitimately signed webhook 30 seconds after it was sent (still inside the 5-minute tolerance window), how do you prevent duplicate side-effects?",
          "whatInterviewerExpects": "HMAC + timestamp only shrinks the replay window to 300s; true exactly-once processing within that window requires deduplicating on <code>event.id</code> in a database/Redis inbox table.",
          "trapToAvoid": "Assuming timestamp verification prevents same-minute replays—it does not!",
          "modelAnswer": "Timestamp checking only narrows the replay window (say 5 minutes). Inside that window, you MUST also store each processed <code>event.id</code> in a PostgreSQL unique constraint or Redis deduplication table so duplicate deliveries return <code>200 OK</code> as harmless no-ops."
        },
        {
          "targetFirms": "Cloudflare / Coinbase",
          "question": "How do you rotate a compromised or expiring webhook signing secret with zero downtime?",
          "whatInterviewerExpects": "Dual-signature headers (<code>v1=sigWithNew,v1=sigWithOld</code>) during a grace period, where the receiver verifies against an array of active secrets until old keys expire.",
          "trapToAvoid": "Swapping the secret abruptly—in-flight queued webhooks signed with the old key will fail with 401!",
          "modelAnswer": "Support multiple active secrets during rotation windows: the sender emits signatures for both old and new secrets (or receiver tests against <code>[currentSecret, previousSecret]</code>) until all in-flight retries drain, then retire the old secret."
        }
      ],
      problemStatement: `
        <p>Implement <code>verifyWebhookHmacSignature(sigHeader, rawBody, secret, nowSec, toleranceSec)</code> using constant-time comparison.</p>
        <ul>
          <li><code>sigHeader</code> format: <code>"t=&lt;unixSec&gt;,v1=&lt;8-hex-digest&gt;"</code>. If malformed or missing <code>t</code> / <code>v1</code>, return <code>{ verified: false, status: 401, reason: 'MALFORMED_HEADER', constantTimeChecked: false }</code>.</li>
          <li>Check timestamp tolerance: if <code>Math.abs(nowSec - ts) &gt; toleranceSec</code>, return <code>{ verified: false, status: 401, reason: 'TIMESTAMP_EXPIRED', constantTimeChecked: false }</code>.</li>
          <li>Compute expected deterministic 8-char hex digest of <code>ts + '.' + rawBody + '.' + secret</code> using FNV-1a 32-bit formatted as zero-padded lowercase 8-char hex (<code>(h >>> 0).toString(16).padStart(8, '0')</code>).</li>
          <li>Compare <code>v1</code> and <code>expected</code> via a constant-time XOR loop over all characters (recording <code>constantTimeChecked: true</code>; return mismatch if lengths differ after checking or XOR accumulator !== 0).</li>
          <li>Return <code>{ verified, status: verified ? 200 : 401, reason: verified ? 'VERIFIED' : 'INVALID_SIGNATURE', constantTimeChecked: true }</code>.</li>
        </ul>
        <pre><code>// Deterministic FNV-1a digest of "1000.{}.sec" verified in constant time</code></pre>
      `,
      functionName: 'verifyWebhookHmacSignature',
      starterCode: `/**
 * Verifies signed webhook timestamp tolerance and digest using constant-time XOR comparison.
 * @param {string} sigHeader
 * @param {string} rawBody
 * @param {string} secret
 * @param {number} nowSec
 * @param {number} toleranceSec
 * @returns {{verified: boolean, status: number, reason: string, constantTimeChecked: boolean}}
 */
function verifyWebhookHmacSignature(sigHeader, rawBody, secret, nowSec, toleranceSec) {
  // Implement
}`,
      referenceSolution: `function verifyWebhookHmacSignature(sigHeader, rawBody, secret, nowSec, toleranceSec) {
  if (!sigHeader || typeof sigHeader !== 'string') {
    return { verified: false, status: 401, reason: 'MALFORMED_HEADER', constantTimeChecked: false };
  }

  let ts = null;
  let v1 = null;
  const parts = sigHeader.split(',');
  for (let i = 0; i < parts.length; i++) {
    const eq = parts[i].indexOf('=');
    if (eq > 0) {
      const k = parts[i].slice(0, eq).trim();
      const v = parts[i].slice(eq + 1).trim();
      if (k === 't') ts = Number(v);
      else if (k === 'v1') v1 = v.toLowerCase();
    }
  }

  if (ts === null || !Number.isFinite(ts) || !v1) {
    return { verified: false, status: 401, reason: 'MALFORMED_HEADER', constantTimeChecked: false };
  }

  if (Math.abs(nowSec - ts) > toleranceSec) {
    return { verified: false, status: 401, reason: 'TIMESTAMP_EXPIRED', constantTimeChecked: false };
  }

  const signedPayload = ts + '.' + rawBody + '.' + secret;
  let h = 0x811c9dc5;
  for (let i = 0; i < signedPayload.length; i++) {
    h ^= signedPayload.charCodeAt(i);
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  const expected = h.toString(16).padStart(8, '0');

  let diff = v1.length ^ expected.length;
  const maxLen = Math.max(v1.length, expected.length);
  for (let i = 0; i < maxLen; i++) {
    const a = i < v1.length ? v1.charCodeAt(i) : 0;
    const b = i < expected.length ? expected.charCodeAt(i) : 0;
    diff |= (a ^ b);
  }

  const verified = diff === 0;
  return {
    verified,
    status: verified ? 200 : 401,
    reason: verified ? 'VERIFIED' : 'INVALID_SIGNATURE',
    constantTimeChecked: true
  };
}`,
      hints: [
        'Parse `t=` and `v1=` using `indexOf("=")` so any extra characters in signature fields stay intact.',
        'In the constant-time check, XOR `v1.length ^ expected.length` and iterate over `Math.max(v1.length, expected.length)` without `break` or early return.'
      ],
      tests: [
        {
          description: 'Verifies authentic webhook digest within tolerance window via constant-time comparison',
          input: [
            (() => {
              const s = '1000.{"evt":"fill"}.whsec_1';
              let h = 0x811c9dc5;
              for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; }
              return 't=1000,v1=' + h.toString(16).padStart(8, '0');
            })(),
            '{"evt":"fill"}',
            'whsec_1',
            1150,
            300
          ],
          expected: { verified: true, status: 200, reason: 'VERIFIED', constantTimeChecked: true }
        },
        {
          description: 'Rejects expired replay outside toleranceSec before digest comparison',
          input: ['t=100,v1=deadbeef', '{}', 'sec', 1000, 300],
          expected: { verified: false, status: 401, reason: 'TIMESTAMP_EXPIRED', constantTimeChecked: false }
        },
        {
          description: 'Rejects forged signature cleanly with constantTimeChecked true',
          input: ['t=1000,v1=00000000', '{"evt":"fill"}', 'whsec_1', 1050, 300],
          expected: { verified: false, status: 401, reason: 'INVALID_SIGNATURE', constantTimeChecked: true }
        }
      ]
    },
    {
      id: 'api-12',
      title: 'RBAC + ABAC Ownership & Multi-Tenant IDOR Guard',
      tier: 'Tier 2: API Security & Rate Limiting',
      difficulty: 'Intermediate',
      xp: 150,
      conceptExplanation: `
        <p>Checking only <code>if (!req.user) return 401</code> or <code>if (req.user.role === 'TRADER')</code> leaves APIs wide open to the #1 API vulnerability in OWASP Top 10: <strong>Broken Object Level Authorization (BOLA / IDOR)</strong>—where Trader A passes <code>GET /orders/order_of_trader_B</code> and reads or cancels someone else's trades!</p>
        <h4>Defense-in-Depth: 401 vs 403 & RBAC + ABAC</h4>
        <ul>
          <li><strong>401 Unauthorized:</strong> Caller lacks valid identity (unauthenticated).</li>
          <li><strong>403 Forbidden:</strong> Caller IS authenticated, yet lacks permission, crosses a tenant boundary, or fails attribute ownership!</li>
          <li>Combining <strong>RBAC</strong> (role capability matrix) with <strong>ABAC</strong> (<code>user.tenantId === resource.tenantId</code> and <code>user.id === resource.ownerId</code> for <code>:own</code> scopes) defeats IDOR cleanly.</li>
        </ul>
      `,
      mendixRosetta: {
        title: 'Mendix Equivalent: Entity XPath Access Rules ([System.owner = $currentUser])',
        explanation: 'Mendix enforces row-level authorization automatically via Entity Access XPath constraints on User Roles. In decoupled Node/Next.js APIs, you must explicitly enforce both role capabilities (RBAC) and tenant/owner resource predicates (ABAC) in authorization middleware.'
      },
      interviewQuestion: {
        targetFirms: 'Amazon / PayPal / Atlassian',
        question: 'Distinguish HTTP `401` vs `403`, and explain why RBAC alone fails to prevent BOLA/IDOR vulnerabilities in multi-tenant APIs.',
        whatInterviewerExpects: '401 = unauthenticated; 403 = authenticated but unauthorized; RBAC checks capability (`TRADER` can read orders) without checking instance ownership (`resource.ownerId` / `resource.tenantId`), requiring ABAC.',
        trapToAvoid: 'Returning `401` when a logged-in user lacks permission—401 triggers browser/client re-login loops instead of indicating forbidden access (403).',
        modelAnswer: '<code>401 Unauthorized</code> means authentication failed or is missing; <code>403 Forbidden</code> means the server verified who the caller is, yet denies access to the requested action or object. <strong>RBAC alone fails</strong> because knowing a user holds role <code>TRADER</code> only proves they can view orders—NOT that they can view <em>Order #9982 belonging to Tenant B or another user</em>. Adding <strong>ABAC</strong> predicates (verifying <code>user.tenantId === resource.tenantId</code> and <code>resource.ownerId === user.id</code> unless elevated admin scope applies) eliminates IDOR/BOLA leaks.'
      },
      beginnerGuide: `
        <h3>Stopping IDOR / BOLA Leaks with Layered RBAC + ABAC</h3>
              <p>Suppose Alice logs into NexusTrade with role <code>TRADER</code>. Your endpoint checks "Is user logged in? Yes. Is role TRADER? Yes." Then Alice changes the URL from <code>/api/orders/ord_alice</code> to <code>/api/orders/ord_bob</code>—and sees Bob’s private trades! That bug is called <strong>IDOR / BOLA (Broken Object Level Authorization)</strong> and it is the #1 API security vulnerability on the internet.</p>
              <h4>What Breaks in APIs Without It</h4>
              <ul>
                <li><strong>Cross-Tenant Data Exposure:</strong> Checking roles without checking <code>resource.tenantId</code> and <code>resource.ownerId</code> lets any authenticated user enumerate sequential IDs across customers.</li>
                <li><strong>401 vs 403 Redirect Loops:</strong> Returning <code>401 Unauthorized</code> when a logged-in user lacks permission triggers infinite OAuth login redirects in frontend apps instead of showing an Access Denied screen (<code>403</code>).</li>
              </ul>
              <h4>Step-by-Step Mental Model</h4>
              <ol>
                <li><strong>Authentication (<code>401</code>):</strong> No valid user session &rarr; reject <code>401</code>.</li>
                <li><strong>Tenant Boundary (<code>403</code>):</strong> Unless elevated global scope applies, verify <code>user.tenantId === resource.tenantId</code>.</li>
                <li><strong>RBAC + ABAC (<code>403</code>):</strong> Check whether the user’s role holds global scope (<code>orders:read:any</code>) OR ownership scope (<code>orders:read:own</code> paired with <code>user.id === resource.ownerId</code>).</li>
              </ol>
      `,
      mendixComparison: {
        inMendix: "Mendix Entity Access Rules automatically attach XPath constraints like <code>[System.owner = $currentUser]</code> or <code>[Tenant = $currentUser/Tenant]</code> onto database retrieves across Microflows and Pages.",
        inFullStack: "In Next.js/Node APIs, SQL ORMs (Prisma, Drizzle) do NOT inject owner/tenant filters automatically—you must enforce explicit RBAC + ABAC policy checks and always scope queries by <code>WHERE id = $1 AND tenant_id = $2</code>.",
        mentalBridge: "RBAC + ABAC ownership guards in your API middleware replace Mendix Entity Access XPath constraints—never trust a database lookup by raw ID alone."
      },
      realtimeExample: {
        title: "Tenant-Isolated Order Authorization Guard in Next.js Data Access Layer",
        scenario: "Every order lookup or cancellation passes through a centralized policy helper that enforces both Tenant isolation and :own vs :any RBAC permissions before returning data.",
        code: "// lib/auth/authorize-order.ts\nconst ROLE_PERMS: Record<string, string[]> = {\n  TRADER: ['orders:read:own', 'orders:cancel:own'],\n  DESK_ADMIN: ['orders:read:any', 'orders:cancel:any']\n};\n\nexport function canAccessOrder(\n  user: { id: string; role: string; tenantId: string } | null,\n  order: { id: string; ownerId: string; tenantId: string },\n  verb: 'read' | 'cancel'\n) {\n  if (!user) return { allowed: false, status: 401, reason: 'UNAUTHENTICATED' };\n  if (user.tenantId !== order.tenantId) return { allowed: false, status: 403, reason: 'TENANT_MISMATCH' };\n\n  const perms = ROLE_PERMS[user.role] || [];\n  if (perms.includes('orders:' + verb + ':any')) return { allowed: true, status: 200 };\n  if (perms.includes('orders:' + verb + ':own') && order.ownerId === user.id) return { allowed: true, status: 200 };\n\n  return { allowed: false, status: 403, reason: 'FORBIDDEN' };\n}",
        walkthrough: "Notice the strict ordering: missing user yields <code>401</code>; cross-tenant mismatch yields immediate <code>403</code>; then <code>:any</code> beats <code>:own</code> ownership verification. Even a <code>DESK_ADMIN</code> of Tenant A can never touch Tenant B’s orders."
      },
      interviewQuestions: [
        {
          "targetFirms": "Amazon / PayPal / Atlassian",
          "question": "Distinguish HTTP `401` vs `403`, and explain why RBAC alone fails to prevent BOLA/IDOR vulnerabilities in multi-tenant APIs.",
          "whatInterviewerExpects": "401 = unauthenticated; 403 = authenticated but unauthorized; RBAC checks capability (`TRADER` can read orders) without checking instance ownership (`resource.ownerId` / `resource.tenantId`), requiring ABAC.",
          "trapToAvoid": "Returning `401` when a logged-in user lacks permission—401 triggers browser/client re-login loops instead of indicating forbidden access (403).",
          "modelAnswer": "<code>401 Unauthorized</code> means authentication failed or is missing; <code>403 Forbidden</code> means the server verified who the caller is, yet denies access to the requested action or object. <strong>RBAC alone fails</strong> because knowing a user holds role <code>TRADER</code> only proves they can view orders—NOT that they can view <em>Order #9982 belonging to Tenant B or another user</em>. Adding <strong>ABAC</strong> predicates (verifying <code>user.tenantId === resource.tenantId</code> and <code>resource.ownerId === user.id</code> unless elevated admin scope applies) eliminates IDOR/BOLA leaks."
        },
        {
          "targetFirms": "Amazon / PayPal / Okta",
          "question": "When a user requests an object ID belonging to another tenant, should your API return <code>403 Forbidden</code> or <code>404 Not Found</code>?",
          "whatInterviewerExpects": "Trade-off: <code>403</code> is clear for internal/enterprise UX, whereas <code>404</code> hides whether the resource ID even exists (preventing ID enumeration attacks when IDs are guessable).",
          "trapToAvoid": "Leaking object details in the 403 error message (e.g. \"Order #104 belongs to Acme Corp\")!",
          "modelAnswer": "In multi-tenant or public-facing APIs with guessable IDs, returning <code>404 Not Found</code> (or querying with <code>WHERE id = $1 AND tenant_id = $2</code> directly) prevents attackers from confirming whether an ID exists in another tenant. Inside trusted enterprise admin UIs where existence isn’t secret, <code>403 Forbidden</code> aids supportability."
        },
        {
          "targetFirms": "Atlassian / Stripe",
          "question": "Why are UUIDv4 or ULID identifiers insufficient by themselves to prevent BOLA/IDOR vulnerabilities?",
          "whatInterviewerExpects": "UUIDs are \"security by obscurity\"—they leak through browser history, referer headers, shared screenshots, or analytics logs. Explicit server-side authorization checks are always mandatory.",
          "trapToAvoid": "Saying \"we use random UUIDv4s so nobody can guess another user’s order ID\".",
          "modelAnswer": "Relying on unguessable UUIDs without ownership checks fails the moment an ID leaks via logs, browser URLs, or shared links. True authorization always verifies <code>user.tenantId</code> and <code>resource.ownerId</code> server-side on every read and mutation."
        }
      ],
      problemStatement: `
        <p>Implement <code>evaluateRbacAbacPolicy(user, resource, action, rolePerms)</code> to enforce layered authorization.</p>
        <ul>
          <li><code>user</code>: <code>null</code> or <code>{ id: string, role: string, tenantId: string }</code>.</li>
          <li><code>resource</code>: <code>{ id: string, ownerId: string, tenantId: string }</code>.</li>
          <li><code>rolePerms</code>: map <code>{ [role]: string[] }</code> (e.g. <code>{ TRADER: ['order:read:own'], ADMIN: ['order:read:any'] }</code>).</li>
          <li>Rule 1: If <code>!user || !user.id</code> &rarr; <code>{ status: 401, allowed: false, reason: 'UNAUTHENTICATED' }</code>.</li>
          <li>Rule 2 (Tenant Boundary): If <code>user.tenantId !== resource.tenantId</code> &rarr; <code>{ status: 403, allowed: false, reason: 'TENANT_ISOLATION_VIOLATION' }</code>.</li>
          <li>Rule 3 (Capability + Ownership): Let <code>perms = rolePerms[user.role] || []</code>.
            <ul>
              <li>If <code>perms.includes(action + ':any')</code> &rarr; allow (<code>{ status: 200, allowed: true, reason: 'ALLOWED_ANY' }</code>).</li>
              <li>Else if <code>perms.includes(action + ':own')</code>: if <code>resource.ownerId === user.id</code> &rarr; allow (<code>{ status: 200, allowed: true, reason: 'ALLOWED_OWNER' }</code>); else reject (<code>{ status: 403, allowed: false, reason: 'IDOR_OWNERSHIP_DENIED' }</code>).</li>
              <li>Else reject (<code>{ status: 403, allowed: false, reason: 'ROLE_FORBIDDEN' }</code>).</li>
            </ul>
          </li>
        </ul>
        <pre><code>evaluateRbacAbacPolicy(
  { id: 'u1', role: 'TRADER', tenantId: 't1' },
  { id: 'ord9', ownerId: 'u2', tenantId: 't1' },
  'order:read',
  { TRADER: ['order:read:own'], ADMIN: ['order:read:any'] }
)
// => { status: 403, allowed: false, reason: 'IDOR_OWNERSHIP_DENIED' }</code></pre>
      `,
      functionName: 'evaluateRbacAbacPolicy',
      starterCode: `/**
 * Evaluates 401 authentication, multi-tenant isolation, RBAC capability, and ABAC ownership.
 * @param {{id: string, role: string, tenantId: string}|null} user
 * @param {{id: string, ownerId: string, tenantId: string}} resource
 * @param {string} action
 * @param {Record<string, string[]>} rolePerms
 * @returns {{status: number, allowed: boolean, reason: string}}
 */
function evaluateRbacAbacPolicy(user, resource, action, rolePerms) {
  // Implement
}`,
      referenceSolution: `function evaluateRbacAbacPolicy(user, resource, action, rolePerms) {
  if (!user || !user.id) {
    return { status: 401, allowed: false, reason: 'UNAUTHENTICATED' };
  }

  if (user.tenantId !== resource.tenantId) {
    return { status: 403, allowed: false, reason: 'TENANT_ISOLATION_VIOLATION' };
  }

  const perms = (rolePerms && rolePerms[user.role]) || [];
  if (perms.includes(action + ':any')) {
    return { status: 200, allowed: true, reason: 'ALLOWED_ANY' };
  }

  if (perms.includes(action + ':own')) {
    if (resource.ownerId === user.id) {
      return { status: 200, allowed: true, reason: 'ALLOWED_OWNER' };
    }
    return { status: 403, allowed: false, reason: 'IDOR_OWNERSHIP_DENIED' };
  }

  return { status: 403, allowed: false, reason: 'ROLE_FORBIDDEN' };
}`,
      hints: [
        'Enforce tenant isolation (`user.tenantId !== resource.tenantId`) even BEFORE checking `:any` role permissions so a tenant admin cannot jump across tenants!',
        'Check `:any` capability prior to `:own` so admins holding both work smoothly.'
      ],
      tests: [
        {
          description: 'Blocks IDOR cross-user access even when role holds :own permission',
          input: [
            { id: 'u1', role: 'TRADER', tenantId: 't1' },
            { id: 'ord9', ownerId: 'u2', tenantId: 't1' },
            'order:read',
            { TRADER: ['order:read:own'], ADMIN: ['order:read:any'] }
          ],
          expected: { status: 403, allowed: false, reason: 'IDOR_OWNERSHIP_DENIED' }
        },
        {
          description: 'Blocks tenant admin from accessing resource in another tenant',
          input: [
            { id: 'adm1', role: 'ADMIN', tenantId: 'tenantA' },
            { id: 'ord9', ownerId: 'adm1', tenantId: 'tenantB' },
            'order:read',
            { ADMIN: ['order:read:any'] }
          ],
          expected: { status: 403, allowed: false, reason: 'TENANT_ISOLATION_VIOLATION' }
        },
        {
          description: 'Returns 401 when user is unauthenticated and 200 for legitimate owner',
          input: [
            null,
            { id: 'ord1', ownerId: 'u1', tenantId: 't1' },
            'order:read',
            { TRADER: ['order:read:own'] }
          ],
          expected: { status: 401, allowed: false, reason: 'UNAUTHENTICATED' }
        }
      ]
    },
    {
      id: 'api-13',
      title: 'Structured API Log & PII/Secret Redaction Engine',
      tier: 'Tier 2: API Security & Rate Limiting',
      difficulty: 'Intermediate',
      xp: 150,
      conceptExplanation: `
        <p>Logging raw request objects directly in Pino/Winston middleware often writes plaintext <code>Authorization: Bearer eyJ...</code> headers, user passwords, cookies, and PAN/tax numbers straight into centralized Datadog/CloudWatch logs—turning an observability tool into a catastrophic compliance breach!</p>
        <h4>Recursive Non-Mutating Redaction</h4>
        <ul>
          <li>Audit middleware must deep-clone objects recursively so redacting for logs <strong>never mutates</strong> the live <code>req.headers</code> or <code>req.body</code> needed by downstream handlers!</li>
          <li>Match sensitive keys case-insensitively and handle nested objects and arrays cleanly.</li>
        </ul>
      `,
      mendixRosetta: {
        title: 'Mendix Equivalent: REST Log Node Suppression vs Custom Sanitized JSON Logging',
        explanation: 'Enabling TRACE logging on Mendix REST Consume nodes dumps full Authorization headers into log files. Structured Node.js redaction middleware masks secret keys recursively at the boundary without mutating runtime request objects.'
      },
      interviewQuestion: {
        targetFirms: 'Datadog / Stripe / Goldman Sachs',
        question: 'How do you prevent secrets and PII from leaking into structured JSON logs across dozens of microservices without breaking downstream request processing?',
        whatInterviewerExpects: 'Centralized Pino/logger `redact` paths + non-mutating recursive sanitizer middleware inspecting nested headers/bodies case-insensitively before serialization.',
        trapToAvoid: 'Mutating `req.body.password = "[REDACTED]"` in logging middleware—that destroys the password before the login handler even hashes it!',
        modelAnswer: 'Never mutate live request objects in logging middleware; instead clone into a redacted copy (or use fast key-path redaction built into Pino). Walk objects and arrays recursively matching sensitive field patterns (<code>password</code>, <code>token</code>, <code>secret</code>, <code>authorization</code>, <code>cookie</code>, <code>pan</code>) case-insensitively and replacing values with <code>"[REDACTED]"</code> while tracking depth/cycles so malicious deep payloads cannot crash the logger.'
      },
      beginnerGuide: `
        <h3>Keeping Passwords, Tokens, and PII Out of Production Logs</h3>
              <p>Centralized logging tools (Datadog, CloudWatch, Splunk) are awesome for debugging—until a developer writes <code>console.log(req)</code> and ships plaintext passwords, <code>Authorization: Bearer ...</code> JWTs, and credit-card numbers into log buckets readable by dozens of engineers! Even worse, if your logger mutates <code>req.body.password = "[REDACTED]"</code> directly, the login route fails because the password was erased before hashing!</p>
              <h4>What Breaks in APIs Without It</h4>
              <ul>
                <li><strong>SOC2 / GDPR / PCI Compliance Violations:</strong> Unmasked tokens and PII inside third-party log aggregators allow session hijacking from log search.</li>
                <li><strong>Heisenbugs from Mutating Middleware:</strong> Replacing properties in-place on <code>req.body</code> corrupts business handlers downstream.</li>
              </ul>
              <h4>Step-by-Step Mental Model</h4>
              <ol>
                <li>Clone inputs recursively into a brand-new sanitized copy—never mutate the original request object.</li>
                <li>Inspect every object key case-insensitively against sensitive patterns (<code>password</code>, <code>token</code>, <code>secret</code>, <code>authorization</code>, <code>cookie</code>, <code>pan</code>).</li>
                <li>Replace matching values with <code>"[REDACTED]"</code> while recursively traversing nested objects and arrays safely (guarding against circular references!).</li>
              </ol>
      `,
      mendixComparison: {
        inMendix: "Setting Mendix Log Levels like <code>REST Consume</code> to <code>TRACE</code> writes full HTTP Authorization headers and raw JSON payloads straight into runtime logs unless suppressed in production.",
        inFullStack: "In Node.js/Next.js services, structured loggers like <strong>Pino</strong> or custom recursive redaction serializers clone and mask sensitive keys automatically before emitting JSON lines to stdout.",
        mentalBridge: "A non-mutating recursive log redactor acts as an automatic privacy filter between your API request objects and Datadog/CloudWatch."
      },
      realtimeExample: {
        title: "Non-Mutating Pino Redaction & Recursive Audit Sanitizer",
        scenario: "NexusTrade logs incoming API requests for compliance audits while guaranteeing Authorization headers, API secrets, and nested customer tokens are masked cleanly without touching req.body.",
        code: "// lib/logging/audit-logger.ts\nimport pino from 'pino';\n\nexport const logger = pino({\n  redact: {\n    paths: ['req.headers.authorization', 'req.headers.cookie', '*.password', '*.apiSecret', '*.token'],\n    censor: '[REDACTED]'\n  }\n});\n\nexport function auditRequest(reqId: string, headers: Record<string, string>, body: unknown) {\n  const safeCopy = sanitizeDeep(body, ['password', 'secret', 'token', 'pan', 'ssn']);\n  logger.info({ reqId, headers: sanitizeDeep(headers, ['authorization', 'cookie']), body: safeCopy }, 'api_audit');\n}",
        walkthrough: "Pino’s built-in <code>redact</code> paths handle fast top-level fields, while <code>sanitizeDeep</code> recursively clones arbitrary nested payloads so user passwords stay intact for <code>argon2.verify()</code> yet never hit log storage."
      },
      interviewQuestions: [
        {
          "targetFirms": "Datadog / Stripe / Goldman Sachs",
          "question": "How do you prevent secrets and PII from leaking into structured JSON logs across dozens of microservices without breaking downstream request processing?",
          "whatInterviewerExpects": "Centralized Pino/logger `redact` paths + non-mutating recursive sanitizer middleware inspecting nested headers/bodies case-insensitively before serialization.",
          "trapToAvoid": "Mutating `req.body.password = \"[REDACTED]\"` in logging middleware—that destroys the password before the login handler even hashes it!",
          "modelAnswer": "Never mutate live request objects in logging middleware; instead clone into a redacted copy (or use fast key-path redaction built into Pino). Walk objects and arrays recursively matching sensitive field patterns (<code>password</code>, <code>token</code>, <code>secret</code>, <code>authorization</code>, <code>cookie</code>, <code>pan</code>) case-insensitively and replacing values with <code>\"[REDACTED]\"</code> while tracking depth/cycles so malicious deep payloads cannot crash the logger."
        },
        {
          "targetFirms": "Datadog / Stripe / Goldman Sachs",
          "question": "How can an attacker crash a naive recursive JSON log sanitizer using a specially crafted payload, and how do you defend against it?",
          "whatInterviewerExpects": "Deeply nested JSON (5,000 levels) causes V8 stack overflow in recursion, or in-memory circular JS objects cause infinite loops. Fix with a <code>WeakSet</code> cycle guard and a max recursion depth cap.",
          "trapToAvoid": "Writing unbounded recursion without a <code>depth &gt; MAX_DEPTH</code> or <code>seen = new WeakSet()</code> check.",
          "modelAnswer": "An in-memory circular object triggers an infinite loop and a <code>RangeError: Maximum call stack size exceeded</code> crash, while ultra-deep objects blow the stack. Track visited object references in a <code>WeakSet</code> and cap recursion at a safe <code>maxDepth</code> (e.g. 20), emitting <code>\"[TRUNCATED]\"</code> beyond that depth."
        },
        {
          "targetFirms": "Cloudflare / PayPal",
          "question": "Why might PII or JWT tokens still leak into logs even when you redact <code>req.headers.authorization</code> and <code>req.body</code>?",
          "whatInterviewerExpects": "URL query strings (e.g. <code>?token=abc</code> or <code>?apiKey=...</code>) get logged automatically by NGINX/ALB access logs and <code>req.url</code>! Never put secrets in query params, or scrub query strings too.",
          "trapToAvoid": "Forgetting access-log URL lines outside application middleware!",
          "modelAnswer": "Load balancers, NGINX, and browser histories log full URL query strings in plaintext. Passing tokens in <code>?access_token=...</code> bypasses body/header redaction completely—always send credentials in headers and strip sensitive query parameters before logging URLs."
        }
      ],
      problemStatement: `
        <p>Implement <code>sanitizeLogAndAuditPayload(payload, sensitiveKeywords)</code> to recursively mask sensitive fields without mutating the input.</p>
        <ul>
          <li><code>sensitiveKeywords</code>: array of lowercase keyword substrings (e.g. <code>['password', 'token', 'secret', 'authorization', 'cookie']</code>).</li>
          <li>For plain objects: return a new object where any property whose <code>key.toLowerCase()</code> contains any keyword in <code>sensitiveKeywords</code> has its value replaced with <code>'[REDACTED]'</code> (even if the value was a nested object/array!). Other properties are recursively sanitized.</li>
          <li>For arrays: recursively sanitize every element.</li>
          <li>Primitives and <code>null</code> return unchanged.</li>
        </ul>
        <pre><code>sanitizeLogAndAuditPayload(
  { headers: { Authorization: 'Bearer xyz', Host: 'api.local' }, user: { name: 'Varun', apiSecret: 's1' } },
  ['authorization', 'secret']
)
// => { headers: { Authorization: '[REDACTED]', Host: 'api.local' }, user: { name: 'Varun', apiSecret: '[REDACTED]' } }</code></pre>
      `,
      functionName: 'sanitizeLogAndAuditPayload',
      starterCode: `/**
 * Non-mutating recursive PII and credential redactor for structured API telemetry logs.
 * @param {any} payload
 * @param {string[]} sensitiveKeywords
 * @returns {any}
 */
function sanitizeLogAndAuditPayload(payload, sensitiveKeywords) {
  // Implement
}`,
      referenceSolution: `function sanitizeLogAndAuditPayload(payload, sensitiveKeywords) {
  const keywords = (sensitiveKeywords || []).map(k => k.toLowerCase());

  function isSensitiveKey(key) {
    const lower = key.toLowerCase();
    for (let i = 0; i < keywords.length; i++) {
      if (lower.includes(keywords[i])) return true;
    }
    return false;
  }

  function walk(node) {
    if (node === null || typeof node !== 'object') {
      return node;
    }
    if (Array.isArray(node)) {
      return node.map(item => walk(item));
    }
    const out = {};
    const keys = Object.keys(node);
    for (let i = 0; i < keys.length; i++) {
      const k = keys[i];
      if (isSensitiveKey(k)) {
        out[k] = '[REDACTED]';
      } else {
        out[k] = walk(node[k]);
      }
    }
    return out;
  }

  return walk(payload);
}`,
      hints: [
        'Use `Array.isArray(node)` before checking `typeof node === "object"` so arrays map cleanly instead of turning into plain objects.',
        'Check `isSensitiveKey(key)` before recursing into `node[k]` so an entire nested `tokenBundle` object redacts cleanly to `"[REDACTED]"`.'
      ],
      tests: [
        {
          description: 'Masks nested headers and secrets case-insensitively while preserving safe fields',
          input: [
            { headers: { Authorization: 'Bearer xyz', Host: 'api.local' }, user: { name: 'Varun', apiSecret: 's1' } },
            ['authorization', 'secret']
          ],
          expected: { headers: { Authorization: '[REDACTED]', Host: 'api.local' }, user: { name: 'Varun', apiSecret: '[REDACTED]' } }
        },
        {
          description: 'Sanitizes objects inside arrays cleanly',
          input: [
            [{ id: 1, accessToken: 'abc' }, { id: 2, passwordHash: 'xyz' }],
            ['token', 'password']
          ],
          expected: [{ id: 1, accessToken: '[REDACTED]' }, { id: 2, passwordHash: '[REDACTED]' }]
        },
        {
          description: 'Returns primitive and null values safely without crashing',
          input: [null, ['token']],
          expected: null
        }
      ]
    },
    {
      id: 'api-14',
      title: 'Gateway Request Bounds & Downstream Deadline Propagation',
      tier: 'Tier 2: API Security & Rate Limiting',
      difficulty: 'Intermediate',
      xp: 150,
      conceptExplanation: `
        <p>Without strict gateway ingress limits, a single attacker sending a 500MB payload or a 5,000-level deeply nested JSON body (<code>{"a":{"a":...}}</code>) locks up V8's synchronous <code>JSON.parse</code> or exhausts RAM in one request! Meanwhile, missing <strong>Deadline Propagation</strong> lets downstream microservices keep doing heavy SQL queries long after the client already timed out!</p>
        <h4>Gateway Ingress & Timeout Budgets</h4>
        <ul>
          <li><strong><code>431 Request Header Fields Too Large</code>:</strong> Exceeding <code>maxHeaderBytes</code> (guards cookie bloat / header smuggling).</li>
          <li><strong><code>413 Content Too Large</code>:</strong> Exceeding <code>maxBodyBytes</code> before reading into memory.</li>
          <li><strong><code>400 Bad Request</code>:</strong> Exceeding <code>maxJsonDepth</code> protecting parser stack.</li>
          <li><strong><code>504 Gateway Timeout</code>:</strong> Subtracting <code>gatewayOverheadMs</code> from <code>upstreamDeadlineMs</code>—if remaining budget &le; 0, abort immediately rather than starting doomed downstream work!</li>
        </ul>
      `,
      mendixRosetta: {
        title: 'Mendix Equivalent: Nginx Max Body Size + Microflow Transaction Timeout Budget',
        explanation: 'Mendix deployments rely on reverse proxies for payload size caps yet often launch downstream REST calls with static 30s timeouts regardless of caller deadline. Propagating remaining deadline headers prevents cascading microservice queue pileups.'
      },
      interviewQuestion: {
        targetFirms: 'Google / Uber / Amazon',
        question: 'Why does Google/Uber SRE design mandate Deadline Propagation (`x-deadline-ms`) across microservice hops instead of fixed 30s per-service timeouts?',
        whatInterviewerExpects: 'Preventing zombie downstream work after the upstream caller has already timed out and disconnected, eliminating wasted DB/CPU load under tail latency.',
        trapToAvoid: 'Giving every hop a fresh 30-second timeout—a 4-hop chain then takes up to 120s and keeps burning resources on hops 3 and 4 after the user gave up at 5s!',
        modelAnswer: 'If a client gives up after <code>2,000ms</code> while Hop 1 spent <code>1,800ms</code> and Hop 2 still starts a <code>5,000ms</code> SQL query with a hardcoded 30s timeout, the entire backend wastes CPU and connection locks computing an answer nobody will ever read. Propagating remaining deadline budget (<code>remaining = incomingDeadline - hopElapsed</code>) lets downstream gateways abort immediately with <code>504</code> whenever remaining time hits <code>&lt;= 0</code> (or below minimum downstream cost), stopping retry/timeout storms.'
      },
      beginnerGuide: `
        <h3>Protecting Memory and Stopping Zombie Microservice Work</h3>
              <p>Two silent killers take down Node.js gateways under load: huge/malicious payloads and uncoordinated timeouts. If an attacker uploads a 500MB JSON body nested 5,000 objects deep, <code>JSON.parse()</code> freezes the single Node event loop and blows up RAM. Meanwhile, if the user’s browser times out after 2 seconds, yet Service A gives Service B a fresh 30-second timeout, your database keeps churning on queries whose results nobody will ever read!</p>
              <h4>What Breaks in APIs Without It</h4>
              <ul>
                <li><strong>Event Loop Freeze &amp; OOM Crashes:</strong> Uncapped header sizes, multi-hundred-megabyte bodies, or deeply nested JSON lock up V8 threads.</li>
                <li><strong>Cascading Queue Pileups:</strong> Without propagating remaining deadline time downstream, timed-out requests keep consuming database connections across 4 microservice hops.</li>
              </ul>
              <h4>Step-by-Step Mental Model</h4>
              <ol>
                <li>Check header bytes first &rarr; reject with <code>431 Request Header Fields Too Large</code>.</li>
                <li>Check body bytes before buffering into RAM &rarr; reject with <code>413 Content Too Large</code>.</li>
                <li>Check JSON nesting depth &rarr; reject with <code>400 Bad Request</code>.</li>
                <li>Subtract gateway processing time from the incoming deadline: if <code>remainingDeadlineMs &lt;= 0</code>, abort early with <code>504 Gateway Timeout</code> instead of calling downstream services!</li>
              </ol>
      `,
      mendixComparison: {
        inMendix: "Mendix relies on the cloud router/Nginx for body size limits and uses static timeouts (e.g. 10s or 30s) on Consumed REST calls—which ignore how much time the user’s request has already spent upstream.",
        inFullStack: "In Node.js/Next.js gateways, you enforce ingress size/depth bounds cleanly and propagate a single shrinking <code>x-deadline-ms</code> budget via <code>AbortSignal.timeout(remainingMs)</code> across every downstream hop.",
        mentalBridge: "Instead of giving every Mendix Consumed REST call a blind 30-second timer, Deadline Propagation passes a shrinking stopwatch from hop to hop so work stops the instant the user’s budget expires."
      },
      realtimeExample: {
        title: "Ingress Guard & Shrinking Deadline Propagation in Next.js BFF",
        scenario: "NexusTrade’s BFF caps request sizes before parsing and forwards only the remaining millisecond budget to the downstream Risk Engine via AbortSignal.timeout.",
        code: "// lib/gateway/ingress-guard.ts\nexport async function forwardWithDeadline(req: Request, targetUrl: string) {\n  const contentLen = Number(req.headers.get('content-length') || 0);\n  if (contentLen > 256 * 1024) {\n    return Response.json({ error: 'Payload exceeds 256KB limit' }, { status: 413 });\n  }\n\n  const incomingDeadline = Number(req.headers.get('x-deadline-ms') || 3000);\n  const startedAt = Date.now();\n  const payload = await req.json(); // also validate depth in custom parser if untrusted\n\n  const elapsed = Date.now() - startedAt;\n  const remainingMs = incomingDeadline - elapsed;\n  if (remainingMs <= 50) {\n    return Response.json({ error: 'Upstream deadline exhausted' }, { status: 504 });\n  }\n\n  return fetch(targetUrl, {\n    method: 'POST',\n    headers: { 'Content-Type': 'application/json', 'x-deadline-ms': String(remainingMs) },\n    body: JSON.stringify(payload),\n    signal: AbortSignal.timeout(remainingMs)\n  });\n}",
        walkthrough: "Notice two defenses working together: checking <code>content-length</code> before buffering avoids RAM spikes, and passing <code>AbortSignal.timeout(remainingMs)</code> tears down the socket immediately if the downstream Risk Engine lags."
      },
      interviewQuestions: [
        {
          "targetFirms": "Google / Uber / Amazon",
          "question": "Why does Google/Uber SRE design mandate Deadline Propagation (`x-deadline-ms`) across microservice hops instead of fixed 30s per-service timeouts?",
          "whatInterviewerExpects": "Preventing zombie downstream work after the upstream caller has already timed out and disconnected, eliminating wasted DB/CPU load under tail latency.",
          "trapToAvoid": "Giving every hop a fresh 30-second timeout—a 4-hop chain then takes up to 120s and keeps burning resources on hops 3 and 4 after the user gave up at 5s!",
          "modelAnswer": "If a client gives up after <code>2,000ms</code> while Hop 1 spent <code>1,800ms</code> and Hop 2 still starts a <code>5,000ms</code> SQL query with a hardcoded 30s timeout, the entire backend wastes CPU and connection locks computing an answer nobody will ever read. Propagating remaining deadline budget (<code>remaining = incomingDeadline - hopElapsed</code>) lets downstream gateways abort immediately with <code>504</code> whenever remaining time hits <code>&lt;= 0</code> (or below minimum downstream cost), stopping retry/timeout storms."
        },
        {
          "targetFirms": "Google / Uber / Amazon",
          "question": "Why shouldn’t an API rely solely on the HTTP <code>Content-Length</code> header to enforce body size limits?",
          "whatInterviewerExpects": "Chunked transfer encoding (<code>Transfer-Encoding: chunked</code>) omits <code>Content-Length</code>, or a malicious client can spoof it; you must count actual streamed bytes as chunks arrive and abort mid-stream once <code>maxBodyBytes</code> is exceeded.",
          "trapToAvoid": "Checking <code>req.headers[\"content-length\"]</code> and then calling <code>await req.text()</code> blindly.",
          "modelAnswer": "Clients using <code>Transfer-Encoding: chunked</code> omit <code>Content-Length</code> entirely. Always enforce a hard byte counter while reading the request stream and destroy the stream immediately the moment accumulated bytes cross <code>maxBodyBytes</code>."
        },
        {
          "targetFirms": "Cloudflare / Stripe",
          "question": "Why is propagating a relative duration (<code>x-deadline-ms: 1500</code>) slightly less accurate than an absolute epoch timestamp or subtracting network RTT?",
          "whatInterviewerExpects": "Relative durations ignore network transit RTT between hops (though they avoid clock-skew issues between servers); absolute deadlines require NTP clock sync but capture transit time.",
          "trapToAvoid": "Ignoring clock skew when comparing absolute timestamps across distributed servers.",
          "modelAnswer": "Relative budgets (like gRPC <code>grpc-timeout</code>) avoid clock-skew bugs across machines, though they don’t subtract wire transit latency unless padded. Either subtract a small safety margin for network RTT or use tightly NTP-synced absolute deadline timestamps."
        }
      ],
      problemStatement: `
        <p>Implement <code>enforceRequestSizeAndTimeout(req, limits)</code> enforcing ingress bounds and deadline propagation.</p>
        <ul>
          <li><code>req</code>: <code>{ headerBytes: number, bodyBytes: number, jsonDepth: number, incomingDeadlineMs: number, gatewayOverheadMs: number }</code>.</li>
          <li><code>limits</code>: <code>{ maxHeaderBytes: number, maxBodyBytes: number, maxJsonDepth: number }</code>.</li>
          <li>Evaluate in strict order:
            <ol>
              <li>If <code>req.headerBytes &gt; limits.maxHeaderBytes</code> &rarr; <code>{ status: 431, allowed: false, remainingDeadlineMs: 0, reason: 'HEADERS_TOO_LARGE' }</code>.</li>
              <li>If <code>req.bodyBytes &gt; limits.maxBodyBytes</code> &rarr; <code>{ status: 413, allowed: false, remainingDeadlineMs: 0, reason: 'PAYLOAD_TOO_LARGE' }</code>.</li>
              <li>If <code>req.jsonDepth &gt; limits.maxJsonDepth</code> &rarr; <code>{ status: 400, allowed: false, remainingDeadlineMs: 0, reason: 'JSON_DEPTH_EXCEEDED' }</code>.</li>
              <li>Compute <code>remaining = req.incomingDeadlineMs - req.gatewayOverheadMs</code>. If <code>remaining &lt;= 0</code> &rarr; <code>{ status: 504, allowed: false, remainingDeadlineMs: 0, reason: 'DEADLINE_EXHAUSTED' }</code>.</li>
            </ol>
          </li>
          <li>Otherwise return <code>{ status: 200, allowed: true, remainingDeadlineMs: remaining, reason: 'ADMITTED' }</code>.</li>
        </ul>
        <pre><code>enforceRequestSizeAndTimeout(
  { headerBytes: 1024, bodyBytes: 2048, jsonDepth: 4, incomingDeadlineMs: 500, gatewayOverheadMs: 35 },
  { maxHeaderBytes: 8192, maxBodyBytes: 1048576, maxJsonDepth: 16 }
)
// => { status: 200, allowed: true, remainingDeadlineMs: 465, reason: 'ADMITTED' }</code></pre>
      `,
      functionName: 'enforceRequestSizeAndTimeout',
      starterCode: `/**
 * Validates HTTP header/body/depth limits and propagates remaining deadline budget.
 * @param {{headerBytes: number, bodyBytes: number, jsonDepth: number, incomingDeadlineMs: number, gatewayOverheadMs: number}} req
 * @param {{maxHeaderBytes: number, maxBodyBytes: number, maxJsonDepth: number}} limits
 * @returns {{status: number, allowed: boolean, remainingDeadlineMs: number, reason: string}}
 */
function enforceRequestSizeAndTimeout(req, limits) {
  // Implement
}`,
      referenceSolution: `function enforceRequestSizeAndTimeout(req, limits) {
  if (req.headerBytes > limits.maxHeaderBytes) {
    return { status: 431, allowed: false, remainingDeadlineMs: 0, reason: 'HEADERS_TOO_LARGE' };
  }
  if (req.bodyBytes > limits.maxBodyBytes) {
    return { status: 413, allowed: false, remainingDeadlineMs: 0, reason: 'PAYLOAD_TOO_LARGE' };
  }
  if (req.jsonDepth > limits.maxJsonDepth) {
    return { status: 400, allowed: false, remainingDeadlineMs: 0, reason: 'JSON_DEPTH_EXCEEDED' };
  }

  const remaining = req.incomingDeadlineMs - req.gatewayOverheadMs;
  if (remaining <= 0) {
    return { status: 504, allowed: false, remainingDeadlineMs: 0, reason: 'DEADLINE_EXHAUSTED' };
  }

  return {
    status: 200,
    allowed: true,
    remainingDeadlineMs: remaining,
    reason: 'ADMITTED'
  };
}`,
      hints: [
        'Check headerBytes (431), bodyBytes (413), and jsonDepth (400) strictly before checking deadline budget (504).',
        'Reject with 504 when `remaining <= 0` so zero or negative upstream deadlines never forward.'
      ],
      tests: [
        {
          description: 'Propagates remaining upstream deadline after subtracting gateway overhead',
          input: [
            { headerBytes: 1024, bodyBytes: 2048, jsonDepth: 4, incomingDeadlineMs: 500, gatewayOverheadMs: 35 },
            { maxHeaderBytes: 8192, maxBodyBytes: 1048576, maxJsonDepth: 16 }
          ],
          expected: { status: 200, allowed: true, remainingDeadlineMs: 465, reason: 'ADMITTED' }
        },
        {
          description: 'Aborts with 504 DEADLINE_EXHAUSTED when gateway overhead consumes deadline',
          input: [
            { headerBytes: 512, bodyBytes: 100, jsonDepth: 2, incomingDeadlineMs: 40, gatewayOverheadMs: 40 },
            { maxHeaderBytes: 8192, maxBodyBytes: 1048576, maxJsonDepth: 16 }
          ],
          expected: { status: 504, allowed: false, remainingDeadlineMs: 0, reason: 'DEADLINE_EXHAUSTED' }
        },
        {
          description: 'Rejects oversized payloads with 413 and deep JSON with 400',
          input: [
            { headerBytes: 512, bodyBytes: 2000000, jsonDepth: 2, incomingDeadlineMs: 500, gatewayOverheadMs: 10 },
            { maxHeaderBytes: 8192, maxBodyBytes: 1048576, maxJsonDepth: 16 }
          ],
          expected: { status: 413, allowed: false, remainingDeadlineMs: 0, reason: 'PAYLOAD_TOO_LARGE' }
        }
      ]
    },
    {
      id: 'api-15',
      title: 'HTTP/2 Multiplexed Stream Priority Scheduler',
      tier: 'Tier 2: API Security & Rate Limiting',
      difficulty: 'Intermediate',
      xp: 150,
      conceptExplanation: `
        <p>HTTP/1.1 limits browsers to ~6 TCP connections per domain and forces strict sequential responses per socket (<strong>HTTP Head-of-Line Blocking</strong>). <strong>HTTP/2</strong> eliminates HTTP HoL blocking via binary stream multiplexing over ONE TCP connection, governed by <code>SETTINGS_MAX_CONCURRENT_STREAMS</code> and stream weights!</p>
        <h4>Weighted Frame Multiplexing</h4>
        <ul>
          <li>A client opens up to <code>maxConcurrentStreams</code> active logical streams concurrently; extra streams wait in a queued backlog until active streams finish.</li>
          <li>During each transport scheduling round of <code>roundBudgetBytes</code>, active streams share bandwidth proportionally to their priority weight (<code>weight / totalActiveWeight</code>)—preventing a huge 5MB image stream from starving tiny 2KB JSON API calls!</li>
        </ul>
      `,
      mendixRosetta: {
        title: 'Mendix Equivalent: HTTP/1.1 Connector Pool vs HTTP/2 Multiplexed BFF',
        explanation: 'Traditional Mendix apps hit browser 6-connection domain limits when loading widgets and REST calls simultaneously. Serving Next.js 15 & API responses over HTTP/2 multiplexes dozens of parallel streams over a single TLS handshake with weighted prioritization.'
      },
      interviewQuestion: {
        targetFirms: 'Cloudflare / Google / Vercel',
        question: 'How does HTTP/2 multiplexing solve HTTP/1.1 Head-of-Line blocking, and why do modern HTTP/2 + HTTP/3 gateways still cap `MAX_CONCURRENT_STREAMS` (e.g. 100)?',
        whatInterviewerExpects: 'Interleaved binary DATA frames across concurrent Stream IDs over 1 connection; capping `MAX_CONCURRENT_STREAMS` defends against HTTP/2 Rapid Reset (CVE-2023-44487) and unbounded per-stream state exhaustion.',
        trapToAvoid: 'Saying HTTP/2 fixes TCP packet loss blocking—HTTP/2 fixes application-layer HTTP HoL blocking, whereas transport TCP HoL blocking still stalls until QUIC (HTTP/3)!',
        modelAnswer: 'In HTTP/1.1, a slow response on socket #1 stalls every pipelined request queued behind it on that socket. HTTP/2 splits payloads into tagged binary <code>DATA</code> frames (each carrying a <code>Stream ID</code>) interleaved over one TLS connection so fast JSON responses overtake slow downloads instantaneously. Gateways enforce strict <code>SETTINGS_MAX_CONCURRENT_STREAMS</code> (typically 100–256) so malicious clients cannot open millions of half-finished streams—or execute CVE-2023-44487 Rapid Reset floods—to exhaust gateway RAM and CPU.'
      },
      beginnerGuide: `
        <h3>How HTTP/2 Multiplexes Parallel Streams Without Starvation</h3>
              <p>In older HTTP/1.1, a browser could only open ~6 TCP connections to your server, and each connection had to finish sending response #1 completely before response #2 could start. If a slow 5MB report hogged a socket, tiny 1KB button-click API calls waited behind it! <strong>HTTP/2</strong> fixes this by chopping messages into tiny binary frames tagged with a <code>Stream ID</code> and interleaving them over <strong>one shared TCP connection</strong>.</p>
              <h4>What Breaks in APIs Without It</h4>
              <ul>
                <li><strong>Head-of-Line Stalls:</strong> Slow analytics queries block fast quote/order calls on HTTP/1.1 connection pools.</li>
                <li><strong>Rapid Reset / Stream Floods (CVE-2023-44487):</strong> Without capping <code>MAX_CONCURRENT_STREAMS</code>, attackers open millions of streams over one socket and crash gateway RAM!</li>
              </ul>
              <h4>Step-by-Step Mental Model</h4>
              <ol>
                <li>Admit up to <code>maxConcurrentStreams</code> active streams; place extra streams into a waiting backlog.</li>
                <li>In each scheduling round, split <code>roundBudgetBytes</code> across active streams proportionally by their priority <code>weight</code> (high-weight critical JSON gets bigger slices than low-weight images).</li>
                <li>Cap each stream’s allocation at its <code>remainingBytes</code> so completed streams free bandwidth cleanly.</li>
              </ol>
      `,
      mendixComparison: {
        inMendix: "Traditional Mendix client pages suffer HTTP/1.1 6-connection browser stalls when dozens of widgets and REST calls fire simultaneously unless fronted by an HTTP/2 reverse proxy.",
        inFullStack: "Next.js 15 + modern Node/CDN edges serve RSC streams, CSS, and API calls over HTTP/2 (and HTTP/3 QUIC) multiplexing—using stream limits and weights to prioritize critical interactive payloads.",
        mentalBridge: "HTTP/2 multiplexing is like upgrading a single-lane toll road (HTTP/1.1) into a multi-lane expressway inside one TLS tunnel where VIP ambulances (high-weight API JSON) overtake heavy freight (images)."
      },
      realtimeExample: {
        title: "Node.js HTTP/2 Server Configuration with Concurrent Stream Limits",
        scenario: "NexusTrade’s internal BFF gateway configures HTTP/2 server settings explicitly to cap concurrent streams against Rapid Reset attacks while multiplexing parallel market feeds.",
        code: "// server/http2-gateway.ts\nimport http2 from 'node:http2';\nimport fs from 'node:fs';\n\nconst server = http2.createSecureServer({\n  key: fs.readFileSync('tls.key'),\n  cert: fs.readFileSync('tls.crt'),\n  settings: {\n    maxConcurrentStreams: 100, // Protects against stream flood / Rapid Reset DoS\n    initialWindowSize: 65535\n  }\n});\n\nserver.on('stream', (stream, headers) => {\n  const path = headers[':path'];\n  stream.respond({ ':status': 200, 'content-type': 'application/json' });\n  stream.end(JSON.stringify({ ok: true, path, streamId: stream.id }));\n});",
        walkthrough: "Notice <code>settings.maxConcurrentStreams: 100</code> right inside <code>http2.createSecureServer</code>. All 100 concurrent API streams share one TLS handshake while the gateway safely queues or refuses excess streams."
      },
      interviewQuestions: [
        {
          "targetFirms": "Cloudflare / Google / Vercel",
          "question": "How does HTTP/2 multiplexing solve HTTP/1.1 Head-of-Line blocking, and why do modern HTTP/2 + HTTP/3 gateways still cap `MAX_CONCURRENT_STREAMS` (e.g. 100)?",
          "whatInterviewerExpects": "Interleaved binary DATA frames across concurrent Stream IDs over 1 connection; capping `MAX_CONCURRENT_STREAMS` defends against HTTP/2 Rapid Reset (CVE-2023-44487) and unbounded per-stream state exhaustion.",
          "trapToAvoid": "Saying HTTP/2 fixes TCP packet loss blocking—HTTP/2 fixes application-layer HTTP HoL blocking, whereas transport TCP HoL blocking still stalls until QUIC (HTTP/3)!",
          "modelAnswer": "In HTTP/1.1, a slow response on socket #1 stalls every pipelined request queued behind it on that socket. HTTP/2 splits payloads into tagged binary <code>DATA</code> frames (each carrying a <code>Stream ID</code>) interleaved over one TLS connection so fast JSON responses overtake slow downloads instantaneously. Gateways enforce strict <code>SETTINGS_MAX_CONCURRENT_STREAMS</code> (typically 100–256) so malicious clients cannot open millions of half-finished streams—or execute CVE-2023-44487 Rapid Reset floods—to exhaust gateway RAM and CPU."
        },
        {
          "targetFirms": "Cloudflare / Google / Fastly",
          "question": "Explain the HTTP/2 Rapid Reset attack (CVE-2023-44487) and why <code>MAX_CONCURRENT_STREAMS</code> alone isn’t always enough to stop it.",
          "whatInterviewerExpects": "Clients open 100 streams, send <code>HEADERS</code>, and immediately send <code>RST_STREAM</code>—freeing the stream slot instantly so they stay under <code>MAX_CONCURRENT_STREAMS = 100</code> while forcing the server to spawn thousands of backend tasks per second!",
          "trapToAvoid": "Thinking <code>MAX_CONCURRENT_STREAMS = 100</code> caps requests per second—if clients cancel streams immediately, concurrency stays low while request rate hits millions/sec!",
          "modelAnswer": "In Rapid Reset, an attacker opens 100 streams, sends requests, and immediately cancels them with <code>RST_STREAM</code>. Because cancelled streams no longer count toward <code>MAX_CONCURRENT_STREAMS</code>, the attacker repeats this loop millions of times per second on one connection while backend workers still process the aborted tasks. Mitigation requires rate-limiting stream creation/resets per connection and closing abusive TCP sockets."
        },
        {
          "targetFirms": "Vercel / Meta",
          "question": "Why does HTTP/3 (QUIC over UDP) outperform HTTP/2 on lossy mobile cellular networks?",
          "whatInterviewerExpects": "Even though HTTP/2 multiplexes streams at the HTTP layer, all streams still share one TCP stream—so a single lost TCP packet stalls EVERY HTTP/2 stream (TCP HoL blocking). QUIC gives independent UDP streams so one lost packet only pauses its own stream.",
          "trapToAvoid": "Saying HTTP/2 has zero Head-of-Line blocking—it still suffers TCP-layer HoL blocking!",
          "modelAnswer": "HTTP/2 eliminates application-layer HTTP HoL blocking, yet all streams still ride inside one OS TCP byte stream. When 1% of packets drop on 4G/5G, TCP freezes every HTTP/2 stream waiting for retransmission. HTTP/3 runs over QUIC (UDP), isolating packet loss to the single affected stream."
        }
      ],
      problemStatement: `
        <p>Implement <code>manageHttp2StreamScheduler(streams, maxConcurrentStreams, roundBudgetBytes)</code> to simulate weighted HTTP/2 frame multiplexing.</p>
        <ul>
          <li><code>streams</code>: ordered array of <code>{ id: string, weight: number, remainingBytes: number }</code>.</li>
          <li>Admit up to <code>maxConcurrentStreams</code> streams with <code>remainingBytes &gt; 0</code> into <code>active</code>; put remaining positive-byte streams into <code>queuedIds</code>.</li>
          <li>Execute ONE scheduling round across <code>active</code> streams:
            <ul>
              <li>Compute <code>totalWeight = sum(s.weight)</code> across active streams.</li>
              <li>For each active stream <code>s</code>, compute bandwidth share <code>share = Math.max(1, Math.floor((roundBudgetBytes * s.weight) / totalWeight))</code>, transmit <code>sent = Math.min(s.remainingBytes, share)</code>, and record <code>{ streamId: s.id, bytesSent: sent }</code> in <code>framesSent</code>.</li>
              <li>Any stream reaching <code>remainingBytes - sent === 0</code> moves to <code>completedIds</code>; otherwise stays in <code>stillActiveIds</code>.</li>
            </ul>
          </li>
          <li>Return <code>{ framesSent, completedIds, stillActiveIds, queuedIds }</code>.</li>
        </ul>
        <pre><code>manageHttp2StreamScheduler([
  { id: 'api', weight: 3, remainingBytes: 50 },
  { id: 'img', weight: 1, remainingBytes: 100 },
  { id: 'bg', weight: 1, remainingBytes: 40 }
], 2, 80)
// active: api (share=60 -> sends 50, done!), img (share=20 -> sends 20, 80 left); bg queued!</code></pre>
      `,
      functionName: 'manageHttp2StreamScheduler',
      starterCode: `/**
 * Multiplexes weighted HTTP/2 streams within maxConcurrentStreams and roundBudgetBytes.
 * @param {Array<{id: string, weight: number, remainingBytes: number}>} streams
 * @param {number} maxConcurrentStreams
 * @param {number} roundBudgetBytes
 * @returns {{framesSent: Array<{streamId: string, bytesSent: number}>, completedIds: string[], stillActiveIds: string[], queuedIds: string[]}}
 */
function manageHttp2StreamScheduler(streams, maxConcurrentStreams, roundBudgetBytes) {
  // Implement
}`,
      referenceSolution: `function manageHttp2StreamScheduler(streams, maxConcurrentStreams, roundBudgetBytes) {
  const nonEmpty = streams.filter(s => s.remainingBytes > 0);
  const active = nonEmpty.slice(0, maxConcurrentStreams);
  const queuedIds = nonEmpty.slice(maxConcurrentStreams).map(s => s.id);

  if (active.length === 0) {
    return { framesSent: [], completedIds: [], stillActiveIds: [], queuedIds };
  }

  let totalWeight = 0;
  for (let i = 0; i < active.length; i++) {
    totalWeight += active[i].weight;
  }

  const framesSent = [];
  const completedIds = [];
  const stillActiveIds = [];

  for (let i = 0; i < active.length; i++) {
    const s = active[i];
    const share = Math.max(1, Math.floor((roundBudgetBytes * s.weight) / totalWeight));
    const sent = Math.min(s.remainingBytes, share);
    framesSent.push({ streamId: s.id, bytesSent: sent });
    if (s.remainingBytes - sent === 0) {
      completedIds.push(s.id);
    } else {
      stillActiveIds.push(s.id);
    }
  }

  return { framesSent, completedIds, stillActiveIds, queuedIds };
}`,
      hints: [
        'Slice the first `maxConcurrentStreams` non-empty streams as `active` and keep the remainder as `queuedIds`.',
        'Give each active stream `Math.max(1, Math.floor((roundBudgetBytes * s.weight) / totalWeight))` bytes capped at `s.remainingBytes`.'
      ],
      tests: [
        {
          description: 'Prioritizes weighted active streams, completes short API call, and queues excess stream',
          input: [[
            { id: 'api', weight: 3, remainingBytes: 50 },
            { id: 'img', weight: 1, remainingBytes: 100 },
            { id: 'bg', weight: 1, remainingBytes: 40 }
          ], 2, 80],
          expected: {
            framesSent: [
              { streamId: 'api', bytesSent: 50 },
              { streamId: 'img', bytesSent: 20 }
            ],
            completedIds: ['api'],
            stillActiveIds: ['img'],
            queuedIds: ['bg']
          }
        },
        {
          description: 'Completes multiple equal-weight small streams in one round',
          input: [[
            { id: 's1', weight: 1, remainingBytes: 10 },
            { id: 's2', weight: 1, remainingBytes: 10 }
          ], 4, 40],
          expected: {
            framesSent: [{ streamId: 's1', bytesSent: 10 }, { streamId: 's2', bytesSent: 10 }],
            completedIds: ['s1', 's2'],
            stillActiveIds: [],
            queuedIds: []
          }
        },
        {
          description: 'Handles empty stream array safely',
          input: [[], 4, 100],
          expected: { framesSent: [], completedIds: [], stillActiveIds: [], queuedIds: [] }
        }
      ]
    },
    {
      id: 'api-16',
      title: 'API Versioning Router (URI, Header, Deprecation & Sunset)',
      tier: 'Tier 2: API Security & Rate Limiting',
      difficulty: 'Intermediate',
      xp: 150,
      conceptExplanation: `
        <p>Enterprise APIs cannot break existing mobile apps or Mendix integrations overnight. Clean API lifecycle evolution supports explicit versioning (URI path <code>/v1/orders</code> or Stripe-style version headers <code>Accept: application/vnd.nexustrade.v2+json</code>) paired with RFC 8594 <strong><code>Deprecation</code></strong> and <strong><code>Sunset</code></strong> headers!</p>
        <h4>Lifecycle States</h4>
        <ul>
          <li><strong><code>ACTIVE</code>:</strong> Serves <code>200 OK</code> cleanly.</li>
          <li><strong><code>DEPRECATED</code>:</strong> Still serves <code>200 OK</code> for backward compatibility, yet attaches <code>Deprecation: true</code> and <code>Sunset: &lt;RFC1123-date&gt;</code> so client telemetry warns engineering teams ahead of cutover!</li>
          <li><strong><code>RETIRED</code>:</strong> Terminated permanently—returns <strong><code>410 Gone</code></strong> (never 404, distinguishing intentional retirement from typo URLs!).</li>
        </ul>
      `,
      mendixRosetta: {
        title: 'Mendix Equivalent: Published REST Service Parallel Version Paths (/v1 vs /v2)',
        explanation: 'In Mendix, breaking contract changes require publishing a parallel `/rest/orders/v2` endpoint while keeping `/v1` alive for legacy consumers. Adding gateway Deprecation/Sunset headers and 410 Gone responses standardizes retirement safely.'
      },
      interviewQuestion: {
        targetFirms: 'Stripe / Twilio / Salesforce',
        question: 'Compare URI versioning (`/v1/orders`) vs Header/Date versioning (`Stripe-Version: 2026-01-01`), and explain when an API should return `410 Gone` instead of `404 Not Found`.',
        whatInterviewerExpects: 'Tradeoffs of explicit cacheability/browser-debuggability (URI) vs clean single canonical resource URIs + internal request/response transformers (Header/Date); `410` signals intentional permanent API sunset.',
        trapToAvoid: 'Saying URI versioning requires duplicating all business logic—versions should converge on one canonical domain handler via thin adapter mappers!',
        modelAnswer: '<strong>URI versioning</strong> (<code>/v1/</code>, <code>/v2/</code>) is trivial to inspect, cache on CDNs without complex <code>Vary</code> rules, and test in browsers. <strong>Header/Date versioning</strong> keeps resource URLs pure and models changes as backward-compatible DTO transformation gates (like Stripe’s dated adapters) around one core service. During migration, deprecated versions emit <code>Deprecation: true</code> and RFC 8594 <code>Sunset</code> headers; once retired, returning <strong><code>410 Gone</code></strong> tells integrators the version was intentionally decommissioned rather than a broken route (<code>404</code>).'
      },
      beginnerGuide: `
        <h3>Evolving Public APIs Gracefully Without Breaking Existing Clients</h3>
              <p>Once mobile apps, trading bots, and partner Mendix integrations depend on your JSON shape, renaming <code>price</code> to <code>priceCents</code> overnight breaks production customers! Safe <strong>API Versioning</strong> lets <code>v1</code> and <code>v2</code> run side by side while clearly signaling upcoming retirements via HTTP standard headers.</p>
              <h4>What Breaks in APIs Without It</h4>
              <ul>
                <li><strong>Silent Breaking Changes:</strong> Mutating field names in place crashes older iOS/Android builds that take weeks to update via app stores.</li>
                <li><strong>Ambiguous Shutdowns:</strong> Deleting an old endpoint with <code>404 Not Found</code> leaves integrators debugging typos instead of knowing the version was retired (<code>410 Gone</code>).</li>
              </ul>
              <h4>Step-by-Step Mental Model</h4>
              <ol>
                <li>Extract requested version in clear precedence: URI prefix (<code>/v2/...</code>) first, vendor media header (<code>Accept: application/vnd.nexustrade.v2+json</code>) second, else default version.</li>
                <li>Look up lifecycle status in the version registry: if unknown, return <code>400</code>/<code>404</code>; if <code>RETIRED</code>, return <code>410 Gone</code>.</li>
                <li>If <code>ACTIVE</code>, serve <code>200</code>; if <code>DEPRECATED</code>, still serve <code>200</code> while attaching <code>Deprecation: true</code> and RFC 8594 <code>Sunset: &lt;date&gt;</code> headers!</li>
              </ol>
      `,
      mendixComparison: {
        inMendix: "Mendix teams publish separate REST Service version paths (<code>/rest/orders/v1</code> and <code>/rest/orders/v2</code>) manually inside Studio Pro, often duplicating microflow logic and lacking automated Sunset headers.",
        inFullStack: "In Next.js/Node gateways, a version middleware resolves URI or vendor-header versions, injects standard <code>Deprecation</code>/<code>Sunset</code> headers automatically, and adapts both versions to one shared core domain service.",
        mentalBridge: "Instead of cloning Mendix Microflows for v1 and v2, modern APIs route both version adapters into one core service and announce retirement dates via standard <code>Sunset</code> headers."
      },
      realtimeExample: {
        title: "Stripe-Style Version Adapter & Sunset Header Middleware",
        scenario: "NexusTrade keeps v1 orders running for legacy partners until its scheduled Sunset date while emitting telemetry-friendly Deprecation headers on every v1 response.",
        code: "// lib/api/version-router.ts\nconst VERSIONS = {\n  v1: { status: 'DEPRECATED', sunset: 'Wed, 01 Jul 2026 00:00:00 GMT' },\n  v2: { status: 'ACTIVE' }\n} as const;\n\nexport function resolveVersion(path: string, acceptHeader = '') {\n  const match = path.match(/^\\/(v\\d+)(\\/|$)/i) || acceptHeader.match(/vnd\\.nexustrade\\.(v\\d+)\\+json/i);\n  const ver = (match ? match[1].toLowerCase() : 'v2') as keyof typeof VERSIONS;\n  const meta = VERSIONS[ver];\n\n  if (!meta) return { ok: false, status: 404, headers: {} };\n  if (meta.status === 'RETIRED') return { ok: false, status: 410, headers: {} };\n\n  const headers: Record<string, string> = { 'X-API-Version': ver };\n  if (meta.status === 'DEPRECATED') {\n    headers['Deprecation'] = 'true';\n    headers['Sunset'] = meta.sunset;\n  }\n  return { ok: true, status: 200, version: ver, headers };\n}",
        walkthrough: "Notice the deterministic order: URI wins over vendor <code>Accept</code> header, retired versions return <code>410 Gone</code> cleanly, and deprecated versions keep working while signaling their exact <code>Sunset</code> cutoff timestamp."
      },
      interviewQuestions: [
        {
          "targetFirms": "Stripe / Twilio / Salesforce",
          "question": "Compare URI versioning (`/v1/orders`) vs Header/Date versioning (`Stripe-Version: 2026-01-01`), and explain when an API should return `410 Gone` instead of `404 Not Found`.",
          "whatInterviewerExpects": "Tradeoffs of explicit cacheability/browser-debuggability (URI) vs clean single canonical resource URIs + internal request/response transformers (Header/Date); `410` signals intentional permanent API sunset.",
          "trapToAvoid": "Saying URI versioning requires duplicating all business logic—versions should converge on one canonical domain handler via thin adapter mappers!",
          "modelAnswer": "<strong>URI versioning</strong> (<code>/v1/</code>, <code>/v2/</code>) is trivial to inspect, cache on CDNs without complex <code>Vary</code> rules, and test in browsers. <strong>Header/Date versioning</strong> keeps resource URLs pure and models changes as backward-compatible DTO transformation gates (like Stripe’s dated adapters) around one core service. During migration, deprecated versions emit <code>Deprecation: true</code> and RFC 8594 <code>Sunset</code> headers; once retired, returning <strong><code>410 Gone</code></strong> tells integrators the version was intentionally decommissioned rather than a broken route (<code>404</code>)."
        },
        {
          "targetFirms": "Stripe / Twilio / Salesforce",
          "question": "How does Stripe avoid maintaining 50 separate codebases while supporting dozens of dated API versions (<code>2020-08-27</code>, <code>2024-06-20</code>, etc.)?",
          "whatInterviewerExpects": "The core domain logic always runs on the latest canonical version; thin composable request/response compatibility gates (\"Compatibility Modules\") transform older payloads up on ingress and transform responses back down on egress.",
          "trapToAvoid": "Saying Stripe runs 50 separate server deployments or copies business logic per version.",
          "modelAnswer": "Stripe runs one canonical core engine on the latest schema. Each historical date version is just a lightweight chain of bidirectional compatibility transforms: incoming requests are upgraded step-by-step to current format, processed once by core logic, and downgraded back to the caller’s requested date shape."
        },
        {
          "targetFirms": "Amazon / PayPal",
          "question": "Which API changes are considered backward-compatible (non-breaking) vs breaking in REST and JSON?",
          "whatInterviewerExpects": "Additive optional response fields and optional request params are usually non-breaking; removing/renaming fields, tightening validation, changing types (string to int), or adding new required inputs are breaking.",
          "trapToAvoid": "Assuming adding a new enum value in a response is always harmless—strict typed SDKs/Mendix Import Mappings may crash on unknown enum values unless designed as open enums!",
          "modelAnswer": "Adding new optional properties to JSON responses or adding optional request parameters is generally backward-compatible. Renaming/deleting fields, changing field data types, adding required request fields, or altering error semantics are breaking changes requiring a new API version."
        }
      ],
      problemStatement: `
        <p>Implement <code>resolveApiVersioningStrategy(req, versionsRegistry, defaultVersion)</code> to route versioned API requests.</p>
        <ul>
          <li><code>req</code>: <code>{ path: string, acceptHeader?: string }</code>. Extract version in priority:
            <ol>
              <li>URI prefix <code>/^\\/(v\\d+)(\\/|$)/</code> (e.g. <code>'/v1/orders'</code> &rarr; <code>'v1'</code>).</li>
              <li>Vendor header regex <code>/vnd\\.nexustrade\\.(v\\d+)\\+json/i</code> in <code>req.acceptHeader</code>.</li>
              <li>Fallback to <code>defaultVersion</code>.</li>
            </ol>
          </li>
          <li>Look up version in <code>versionsRegistry</code> (map <code>{ [ver]: { status: 'ACTIVE'|'DEPRECATED'|'RETIRED', sunsetDate?: string, handler: string } }</code>).</li>
          <li>If missing &rarr; <code>{ status: 404, resolvedVersion: version, handler: null, headers: {} }</code>.</li>
          <li>If <code>'RETIRED'</code> &rarr; <code>{ status: 410, resolvedVersion: version, handler: null, headers: entry.sunsetDate ? { Sunset: entry.sunsetDate } : {} }</code>.</li>
          <li>If <code>'DEPRECATED'</code> &rarr; <code>{ status: 200, resolvedVersion: version, handler: entry.handler, headers: { Deprecation: 'true', ...(entry.sunsetDate ? { Sunset: entry.sunsetDate } : {}) } }</code>.</li>
          <li>If <code>'ACTIVE'</code> &rarr; <code>{ status: 200, resolvedVersion: version, handler: entry.handler, headers: {} }</code>.</li>
        </ul>
        <pre><code>resolveApiVersioningStrategy(
  { path: '/v1/orders' },
  { v1: { status: 'DEPRECATED', sunsetDate: '2026-12-31', handler: 'ordersV1' }, v2: { status: 'ACTIVE', handler: 'ordersV2' } },
  'v2'
)
// => { status: 200, resolvedVersion: 'v1', handler: 'ordersV1', headers: { Deprecation: 'true', Sunset: '2026-12-31' } }</code></pre>
      `,
      functionName: 'resolveApiVersioningStrategy',
      starterCode: `/**
 * Resolves API version via URI or vendor Accept header and emits RFC 8594 Sunset headers.
 * @param {{path: string, acceptHeader?: string}} req
 * @param {Record<string, {status: 'ACTIVE'|'DEPRECATED'|'RETIRED', sunsetDate?: string, handler: string}>} versionsRegistry
 * @param {string} defaultVersion
 * @returns {{status: number, resolvedVersion: string, handler: string|null, headers: Record<string, string>}}
 */
function resolveApiVersioningStrategy(req, versionsRegistry, defaultVersion) {
  // Implement
}`,
      referenceSolution: `function resolveApiVersioningStrategy(req, versionsRegistry, defaultVersion) {
  let version = defaultVersion;
  const uriMatch = (req.path || '').match(/^\\/(v\\d+)(\\/|$)/i);
  if (uriMatch) {
    version = uriMatch[1].toLowerCase();
  } else if (req.acceptHeader) {
    const hdrMatch = req.acceptHeader.match(/vnd\\.nexustrade\\.(v\\d+)\\+json/i);
    if (hdrMatch) {
      version = hdrMatch[1].toLowerCase();
    }
  }

  const entry = versionsRegistry[version];
  if (!entry) {
    return { status: 404, resolvedVersion: version, handler: null, headers: {} };
  }

  if (entry.status === 'RETIRED') {
    const headers = entry.sunsetDate ? { Sunset: entry.sunsetDate } : {};
    return { status: 410, resolvedVersion: version, handler: null, headers };
  }

  if (entry.status === 'DEPRECATED') {
    const headers = { Deprecation: 'true' };
    if (entry.sunsetDate) headers.Sunset = entry.sunsetDate;
    return { status: 200, resolvedVersion: version, handler: entry.handler, headers };
  }

  return { status: 200, resolvedVersion: version, handler: entry.handler, headers: {} };
}`,
      hints: [
        'Check URI path prefix first before falling back to the `vnd.nexustrade.vN+json` Accept header or `defaultVersion`.',
        'Return `410 Gone` for RETIRED versions and `200` with `Deprecation: "true"` + `Sunset` for DEPRECATED versions.'
      ],
      tests: [
        {
          description: 'Routes deprecated URI version v1 with Deprecation and Sunset headers',
          input: [
            { path: '/v1/orders' },
            { v1: { status: 'DEPRECATED', sunsetDate: '2026-12-31', handler: 'ordersV1' }, v2: { status: 'ACTIVE', handler: 'ordersV2' } },
            'v2'
          ],
          expected: { status: 200, resolvedVersion: 'v1', handler: 'ordersV1', headers: { Deprecation: 'true', Sunset: '2026-12-31' } }
        },
        {
          description: 'Resolves vendor Accept header when URI has no version prefix',
          input: [
            { path: '/orders', acceptHeader: 'application/vnd.nexustrade.v2+json' },
            { v2: { status: 'ACTIVE', handler: 'ordersV2' } },
            'v1'
          ],
          expected: { status: 200, resolvedVersion: 'v2', handler: 'ordersV2', headers: {} }
        },
        {
          description: 'Returns 410 Gone for retired API version',
          input: [
            { path: '/v0/orders' },
            { v0: { status: 'RETIRED', sunsetDate: '2025-01-01', handler: 'old' } },
            'v2'
          ],
          expected: { status: 410, resolvedVersion: 'v0', handler: null, headers: { Sunset: '2025-01-01' } }
        }
      ]
    },
    {
      id: 'api-17',
      title: 'Cache-Stampede Prevention (Singleflight Coalescing)',
      tier: 'Tier 2: API Security & Rate Limiting',
      difficulty: 'Intermediate',
      xp: 150,
      conceptExplanation: `
        <p>When a popular Redis cache key (e.g. <code>market:nifty50:summary</code>) expires under 5,000 req/sec, all 5,000 requests simultaneously suffer a cache miss and stampede the underlying PostgreSQL database with identical expensive <code>SELECT</code> queries—crashing the DB!</p>
        <h4>The Singleflight Pattern</h4>
        <ul>
          <li>Maintain an in-memory map of <strong>in-flight Promises</strong> keyed by cache key (<code>inflight.get(key)</code>).</li>
          <li>When Request #1 misses cache, it registers an inflight entry finishing at <code>readyAt = arriveMs + fetchDurationMs</code> and fires ONE upstream query.</li>
          <li>Requests #2..#500 arriving before <code>readyAt</code> see the active <code>inflight</code> entry and <code>await</code> that exact shared result (<code>coalescedHits++</code>) instead of hammering the database!</li>
          <li>Once <code>readyAt</code> completes, the result populates the cache for <code>cacheTtlMs</code> and the inflight lock clears.</li>
        </ul>
      `,
      mendixRosetta: {
        title: 'Mendix Equivalent: Microflow Concurrent Cache-Miss Stampede vs Singleflight',
        explanation: 'In Mendix, multiple concurrent users refreshing an expired dashboard microflow simultaneously execute duplicate heavy XPath aggregations against PostgreSQL. Coalescing concurrent identical misses via Singleflight in Node/Next.js reduces origin DB load from N queries down to 1.'
      },
      interviewQuestion: {
        targetFirms: 'Netflix / Uber / Discord',
        question: 'Explain the Thundering Herd Cache Stampede problem and how the `singleflight` pattern (plus probabilistic early expiration / SWR) prevents it.',
        whatInterviewerExpects: 'In-flight Promise deduplication sharing one backend fetch across N concurrent cache-miss callers, plus awareness of cloning shared response objects so callers don’t mutate shared memory and cleaning up `inflight` on error in `finally`.',
        trapToAvoid: 'Forgetting to delete the `inflight` key inside a `finally` block—a single transient DB timeout would poison every future caller forever!',
        modelAnswer: 'When a hot key expires under high concurrency, thousands of simultaneous misses slam PostgreSQL simultaneously (Cache Stampede). With <strong>Singleflight</strong>, the first miss stores its pending Promise in an <code>inflight</code> Map by key; concurrent misses for the same key attach to and await that identical Promise, collapsing 1,000 DB queries into 1! Crucially, always clear <code>inflight.delete(key)</code> inside a <code>finally</code> block so failures don’t cache errors forever, and pair Singleflight with Stale-While-Revalidate so callers don’t even wait on refresh.'
      },
      beginnerGuide: `
        <h3>Stopping Thundering Herd Cache Stampedes with Singleflight</h3>
              <p>Imagine 2,000 traders watching the Nifty 50 summary endpoint, cached in Redis for 30 seconds. At second 30.000, the cache key expires. Within the next 50 milliseconds—before any query finishes—100 requests arrive, all 100 see a cache miss, and all 100 slam PostgreSQL with the exact same heavy aggregation query! That pileup is called a <strong>Cache Stampede (Thundering Herd)</strong>.</p>
              <h4>What Breaks in APIs Without It</h4>
              <ul>
                <li><strong>Database CPU Spikes &amp; Lockouts:</strong> 100x duplicate heavy queries choke connection pools right when traffic is highest.</li>
                <li><strong>Poisoned Promises on Error:</strong> If you store a pending Promise in memory and forget to delete it in a <code>finally</code> block, one temporary DB blip breaks every future caller forever!</li>
              </ul>
              <h4>Step-by-Step Mental Model</h4>
              <ol>
                <li>Check the cache first: if fresh, return immediately (<code>CACHE_HIT</code>).</li>
                <li>If missed, check an in-memory <code>inflight</code> map by key. If another caller already started fetching this key, attach to that pending Promise (<code>COALESCED</code>)!</li>
                <li>If you are the first miss, register the Promise in <code>inflight</code>, run the single DB query, write the cache on success, and ALWAYS delete the <code>inflight</code> entry inside <code>finally</code>.</li>
              </ol>
      `,
      mendixComparison: {
        inMendix: "When multiple Mendix users open a dashboard concurrently after a cache entity expires, each user’s Microflow thread independently hits PostgreSQL with identical XPath aggregations unless you build custom Java synchronization.",
        inFullStack: "In Node.js/Next.js servers, a 15-line <code>inflight = new Map&lt;string, Promise&gt;()</code> (Singleflight) collapses 1,000 concurrent cache misses in one pod into 1 DB query automatically.",
        mentalBridge: "Singleflight turns Node.js’s single-threaded shared memory into a free traffic funnel—letting 1 request fetch the data while 999 peers wait on the same Promise."
      },
      realtimeExample: {
        title: "Production Singleflight Wrapper with Safe Error Cleanup & Cloning",
        scenario: "NexusTrade coalesces concurrent market-summary refreshes per pod so PostgreSQL executes only one query per TTL expiry while isolating caller errors cleanly.",
        code: "// lib/cache/singleflight.ts\nconst inflight = new Map<string, Promise<any>>();\nconst memCache = new Map<string, { value: any; expiresAt: number }>();\n\nexport async function singleflight<T>(key: string, ttlMs: number, fetcher: () => Promise<T>): Promise<T> {\n  const cached = memCache.get(key);\n  if (cached && Date.now() < cached.expiresAt) {\n    return structuredClone(cached.value);\n  }\n\n  let promise = inflight.get(key);\n  if (!promise) {\n    promise = (async () => {\n      try {\n        const val = await fetcher();\n        memCache.set(key, { value: val, expiresAt: Date.now() + ttlMs });\n        return val;\n      } finally {\n        inflight.delete(key); // Crucial: never leave rejected/stale promises stuck!\n      }\n    })();\n    inflight.set(key, promise);\n  }\n\n  return structuredClone(await promise);\n}",
        walkthrough: "Notice two subtle production details: <code>finally { inflight.delete(key); }</code> prevents a failed DB fetch from poisoning future callers, and <code>structuredClone()</code> stops Caller A from accidentally mutating the cached object seen by Caller B."
      },
      interviewQuestions: [
        {
          "targetFirms": "Netflix / Uber / Discord",
          "question": "Explain the Thundering Herd Cache Stampede problem and how the `singleflight` pattern (plus probabilistic early expiration / SWR) prevents it.",
          "whatInterviewerExpects": "In-flight Promise deduplication sharing one backend fetch across N concurrent cache-miss callers, plus awareness of cloning shared response objects so callers don’t mutate shared memory and cleaning up `inflight` on error in `finally`.",
          "trapToAvoid": "Forgetting to delete the `inflight` key inside a `finally` block—a single transient DB timeout would poison every future caller forever!",
          "modelAnswer": "When a hot key expires under high concurrency, thousands of simultaneous misses slam PostgreSQL simultaneously (Cache Stampede). With <strong>Singleflight</strong>, the first miss stores its pending Promise in an <code>inflight</code> Map by key; concurrent misses for the same key attach to and await that identical Promise, collapsing 1,000 DB queries into 1! Crucially, always clear <code>inflight.delete(key)</code> inside a <code>finally</code> block so failures don’t cache errors forever, and pair Singleflight with Stale-While-Revalidate so callers don’t even wait on refresh."
        },
        {
          "targetFirms": "Netflix / Uber / Discord",
          "question": "In a multi-pod cluster of 20 Node.js servers behind a load balancer, how does Singleflight behave and what complements it across pods?",
          "whatInterviewerExpects": "In-memory Singleflight collapses misses per-pod (turning 2,000 queries into at most 20—already a 100x win!). To collapse across pods too, pair with consistent hashing at the LB, Redis distributed locks, or Probabilistic Early Expiration / SWR.",
          "trapToAvoid": "Assuming a Node <code>Map</code> shares inflight Promises across separate Docker containers!",
          "modelAnswer": "An in-memory <code>Map</code> coalesces requests within each Node pod (already slashing 1,000 misses/pod down to 1/pod). Across 20 pods, combine it with Stale-While-Revalidate (so only 1 async background refresh runs while stale data serves) or consistent-hash routing by cache key so the same key lands on the same pod."
        },
        {
          "targetFirms": "Cloudflare / Google",
          "question": "What is Probabilistic Early Expiration (XFetch) and how does it eliminate cache stampedes without distributed locks?",
          "whatInterviewerExpects": "When a hot key approaches expiration, workers probabilistically recompute it slightly early (proportional to compute time and remaining TTL) so one lucky worker refreshes Redis before it ever expires!",
          "trapToAvoid": "Confusing XFetch with fixed jitter—XFetch weights recompute cost against remaining TTL mathematically.",
          "modelAnswer": "Probabilistic Early Expiration lets each reader decide via a randomized threshold (weighted by how expensive the query was to compute) whether to refresh the cache slightly before TTL hits 0. As expiry nears, one reader triggers an early refresh cleanly with zero locking overhead."
        }
      ],
      problemStatement: `
        <p>Implement <code>coalesceSingleflightRequests(requests, cacheTtlMs)</code> to trace cache hits, coalesced hits, and upstream fetches.</p>
        <ul>
          <li><code>requests</code>: chronological array of <code>{ id: string, key: string, arriveMs: number, fetchDurationMs: number }</code>.</li>
          <li>Per key, track cached entry <code>{ validFrom, expiresAt }</code> and active inflight entry <code>{ ownerId, readyAt }</code>.</li>
          <li>For each request at <code>arriveMs</code>:
            <ol>
              <li>If an inflight fetch exists for <code>key</code> and <code>arriveMs &lt; inflight.readyAt</code>: coalesce onto it! Increment <code>coalescedHits</code>, push <code>{ id: req.id, outcome: 'COALESCED', servedBy: inflight.ownerId }</code>.</li>
              <li>Else: if an inflight fetch finished (<code>arriveMs &gt;= inflight.readyAt</code>), materialize its cache entry <code>{ validFrom: inflight.readyAt, expiresAt: inflight.readyAt + cacheTtlMs }</code> and clear inflight!</li>
              <li>Now check cache: if cached entry exists and <code>arriveMs &lt; cache.expiresAt</code>: increment <code>cacheHits</code>, push <code>{ id: req.id, outcome: 'CACHE_HIT', servedBy: 'cache' }</code>.</li>
              <li>Otherwise (cache miss): increment <code>upstreamCalls</code>, register <code>inflight = { ownerId: req.id, readyAt: req.arriveMs + req.fetchDurationMs }</code>, push <code>{ id: req.id, outcome: 'UPSTREAM_FETCH', servedBy: req.id }</code>.</li>
            </ol>
          </li>
          <li>Return <code>{ upstreamCalls, cacheHits, coalescedHits, trace }</code>.</li>
        </ul>
        <pre><code>coalesceSingleflightRequests([
  { id: 'r1', key: 'k', arriveMs: 0, fetchDurationMs: 50 },
  { id: 'r2', key: 'k', arriveMs: 10, fetchDurationMs: 50 },
  { id: 'r3', key: 'k', arriveMs: 60, fetchDurationMs: 50 }
], 100)
// r1 fetches (0..50); r2 at t=10 coalesces; r3 at t=60 (< 150) hits cache!</code></pre>
      `,
      functionName: 'coalesceSingleflightRequests',
      starterCode: `/**
 * Deduplicates concurrent cache-miss bursts using Singleflight in-flight request coalescing.
 * @param {Array<{id: string, key: string, arriveMs: number, fetchDurationMs: number}>} requests
 * @param {number} cacheTtlMs
 * @returns {{upstreamCalls: number, cacheHits: number, coalescedHits: number, trace: Array<{id: string, outcome: string, servedBy: string}>}}
 */
function coalesceSingleflightRequests(requests, cacheTtlMs) {
  // Implement
}`,
      referenceSolution: `function coalesceSingleflightRequests(requests, cacheTtlMs) {
  const inflight = {};
  const cache = {};
  const trace = [];
  let upstreamCalls = 0;
  let cacheHits = 0;
  let coalescedHits = 0;

  for (let i = 0; i < requests.length; i++) {
    const req = requests[i];
    const active = inflight[req.key];
    if (active) {
      if (req.arriveMs < active.readyAt) {
        coalescedHits++;
        trace.push({ id: req.id, outcome: 'COALESCED', servedBy: active.ownerId });
        continue;
      }
      cache[req.key] = {
        validFrom: active.readyAt,
        expiresAt: active.readyAt + cacheTtlMs
      };
      delete inflight[req.key];
    }

    const cached = cache[req.key];
    if (cached && req.arriveMs < cached.expiresAt) {
      cacheHits++;
      trace.push({ id: req.id, outcome: 'CACHE_HIT', servedBy: 'cache' });
      continue;
    }

    upstreamCalls++;
    inflight[req.key] = {
      ownerId: req.id,
      readyAt: req.arriveMs + req.fetchDurationMs
    };
    trace.push({ id: req.id, outcome: 'UPSTREAM_FETCH', servedBy: req.id });
  }

  return { upstreamCalls, cacheHits, coalescedHits, trace };
}`,
      hints: [
        'Materialize a completed inflight request into `cache` once `req.arriveMs >= active.readyAt` before checking cache expiry.',
        'Coalesce only when `req.arriveMs < active.readyAt` (meaning the upstream fetch is still in progress).'
      ],
      tests: [
        {
          description: 'Collapses concurrent misses into 1 upstream fetch and serves post-completion request from cache',
          input: [[
            { id: 'r1', key: 'k', arriveMs: 0, fetchDurationMs: 50 },
            { id: 'r2', key: 'k', arriveMs: 10, fetchDurationMs: 50 },
            { id: 'r3', key: 'k', arriveMs: 60, fetchDurationMs: 50 }
          ], 100],
          expected: {
            upstreamCalls: 1,
            cacheHits: 1,
            coalescedHits: 1,
            trace: [
              { id: 'r1', outcome: 'UPSTREAM_FETCH', servedBy: 'r1' },
              { id: 'r2', outcome: 'COALESCED', servedBy: 'r1' },
              { id: 'r3', outcome: 'CACHE_HIT', servedBy: 'cache' }
            ]
          }
        },
        {
          description: 'Triggers fresh upstream fetch after TTL expires',
          input: [[
            { id: 'a', key: 'x', arriveMs: 0, fetchDurationMs: 20 },
            { id: 'b', key: 'x', arriveMs: 120, fetchDurationMs: 20 }
          ], 100],
          expected: {
            upstreamCalls: 2,
            cacheHits: 0,
            coalescedHits: 0,
            trace: [
              { id: 'a', outcome: 'UPSTREAM_FETCH', servedBy: 'a' },
              { id: 'b', outcome: 'UPSTREAM_FETCH', servedBy: 'b' }
            ]
          }
        },
        {
          description: 'Keeps separate keys independent during concurrent stampedes',
          input: [[
            { id: 'k1', key: 'AAPL', arriveMs: 0, fetchDurationMs: 30 },
            { id: 'k2', key: 'NVDA', arriveMs: 5, fetchDurationMs: 30 },
            { id: 'k3', key: 'AAPL', arriveMs: 10, fetchDurationMs: 30 }
          ], 100],
          expected: {
            upstreamCalls: 2,
            cacheHits: 0,
            coalescedHits: 1,
            trace: [
              { id: 'k1', outcome: 'UPSTREAM_FETCH', servedBy: 'k1' },
              { id: 'k2', outcome: 'UPSTREAM_FETCH', servedBy: 'k2' },
              { id: 'k3', outcome: 'COALESCED', servedBy: 'k1' }
            ]
          }
        }
      ]
    },
    {
      id: 'api-18',
      title: 'GraphQL DataLoader Tick Batching & Positional Alignment',
      tier: 'Tier 3: GraphQL, WebSockets, SSE & Real-Time',
      difficulty: 'Intermediate',
      xp: 150,
      conceptExplanation: `
        <p>GraphQL field resolvers run per returned parent object. Rendering 50 orders where each order resolves <code>order.account { name }</code> fires <code>1 + 50 = 51</code> SQL round-trips—the classic <strong>N+1 Query Explosion</strong>!</p>
        <h4>Facebook DataLoader Invariant</h4>
        <ul>
          <li>Collect every key requested during the current event-loop microtask tick via <code>load(key)</code>.</li>
          <li><strong>Deduplicate</strong> keys into ONE batched query (<code>SELECT * FROM accounts WHERE id IN (...)</code>).</li>
          <li><strong>Strict Positional Contract:</strong> The returned array MUST have the exact same length and positional index correspondence as the requested key list, placing <code>null</code> (or an Error) for any missing ID!</li>
        </ul>
      `,
      mendixRosetta: {
        title: 'Mendix Equivalent: Loop Retrieve over Association vs Prefetched Hash Join',
        explanation: 'Triggering a Database Retrieve inside a Mendix Microflow Loop executes N+1 SQL queries sequentially against PostgreSQL. GraphQL DataLoader automatically accumulates all association IDs from a single microtask tick, queries once via IN (...), and aligns results per caller.'
      },
      interviewQuestion: {
        targetFirms: 'Meta / Netflix / Shopify',
        question: 'How does DataLoader eliminate GraphQL N+1 queries in a single microtask tick, and why should you instantiate a fresh DataLoader per HTTP request instead of globally?',
        whatInterviewerExpects: 'Microtask queue batching (`process.nextTick`), key deduplication, strict output array length/order alignment with input keys, and request-scoped isolation preventing cross-tenant cache leaks and stale reads.',
        trapToAvoid: 'Returning raw SQL `IN (...)` rows directly without re-indexing by input key order—databases return matching rows in arbitrary disk order and silently omit missing IDs!',
        modelAnswer: 'DataLoader enqueues every <code>load(id)</code> call made synchronously or across parallel resolvers in the same tick and dispatches ONE batched function via <code>process.nextTick</code>. Inside <code>batchFn(keys)</code>, you query with deduplicated IDs, index returned rows into a <code>Map(id -> row)</code>, and return <code>keys.map(k => map.get(k) ?? null)</code> so every caller receives its exact element (including <code>null</code> for missing rows). Always construct DataLoaders per GraphQL request context—a singleton global DataLoader leaks private records across users and caches stale mutations forever.'
      },
      beginnerGuide: `
        <h3>Solving the GraphQL N+1 Query Explosion with DataLoader</h3>
              <p>Suppose a GraphQL query asks for 50 recent orders and each order’s account name: <code>orders { id account { name } }</code>. First GraphQL runs 1 SQL query to fetch 50 orders. Then the <code>Order.account</code> field resolver runs <strong>50 separate times</strong>—firing 50 individual <code>SELECT * FROM accounts WHERE id = ?</code> queries! That <code>1 + 50</code> explosion is the infamous <strong>N+1 Query Problem</strong>.</p>
              <h4>What Breaks in APIs Without It</h4>
              <ul>
                <li><strong>Database Round-Trip Latency:</strong> 50 sequential or concurrent small queries saturate DB connection pools and multiply p99 latency.</li>
                <li><strong>Positional Misalignment &amp; Tenant Leaks:</strong> Returning raw SQL <code>WHERE id IN (...)</code> rows directly breaks callers when SQL returns rows out of order or omits missing IDs; sharing one global DataLoader across HTTP requests leaks private user data!</li>
              </ul>
              <h4>Step-by-Step Mental Model</h4>
              <ol>
                <li>Every resolver calls <code>accountLoader.load(order.accountId)</code> instead of hitting SQL directly.</li>
                <li>DataLoader collects all keys requested during that single JavaScript microtask tick and deduplicates them.</li>
                <li>Your batch function runs <strong>one</strong> query (<code>WHERE id IN (...)</code>), puts rows into a <code>Map(id &rarr; row)</code>, and returns <code>keys.map(id =&gt; map.get(id) ?? null)</code> in exact positional alignment!</li>
              </ol>
      `,
      mendixComparison: {
        inMendix: "Calling a Database Retrieve inside a Mendix Microflow Loop executes N+1 SQL queries sequentially against PostgreSQL unless you prefetch associations or use an OQL join.",
        inFullStack: "In GraphQL/Node backends, creating a fresh <strong>DataLoader</strong> instance per HTTP request automatically batches nested resolver lookups from the same tick into a single <code>IN (...)</code> query with per-request caching.",
        mentalBridge: "DataLoader automates the exact hash-join prefetching pattern you have to hand-wire in Mendix whenever you pull a Database Retrieve out of a Microflow Loop."
      },
      realtimeExample: {
        title: "Request-Scoped GraphQL Account DataLoader in Apollo / Next.js",
        scenario: "When NexusTrade’s GraphQL API resolves 100 trades and their trader accounts, a per-request DataLoader batches all unique account IDs into one PostgreSQL query and maps missing IDs safely to null.",
        code: "// graphql/loaders/create-loaders.ts\nimport DataLoader from 'dataloader';\n\nexport function createRequestLoaders(db: any, tenantId: string) {\n  return {\n    accountById: new DataLoader<string, any>(async (ids) => {\n      const uniqueIds = [...new Set(ids)];\n      const rows = await db.account.findMany({\n        where: { id: { in: uniqueIds }, tenantId } // tenant-scoped!\n      });\n\n      const byId = new Map(rows.map((r: any) => [r.id, r]));\n      // Strict DataLoader invariant: exact same length and order as input ids!\n      return ids.map(id => byId.get(id) ?? null);\n    })\n  };\n}",
        walkthrough: "Notice <code>createRequestLoaders</code> is invoked per HTTP request inside GraphQL context creation—preventing cross-tenant cache leaks—and <code>ids.map(id =&gt; byId.get(id) ?? null)</code> guarantees strict positional alignment even if SQL returns fewer rows in arbitrary order."
      },
      interviewQuestions: [
        {
          "targetFirms": "Meta / Netflix / Shopify",
          "question": "How does DataLoader eliminate GraphQL N+1 queries in a single microtask tick, and why should you instantiate a fresh DataLoader per HTTP request instead of globally?",
          "whatInterviewerExpects": "Microtask queue batching (`process.nextTick`), key deduplication, strict output array length/order alignment with input keys, and request-scoped isolation preventing cross-tenant cache leaks and stale reads.",
          "trapToAvoid": "Returning raw SQL `IN (...)` rows directly without re-indexing by input key order—databases return matching rows in arbitrary disk order and silently omit missing IDs!",
          "modelAnswer": "DataLoader enqueues every <code>load(id)</code> call made synchronously or across parallel resolvers in the same tick and dispatches ONE batched function via <code>process.nextTick</code>. Inside <code>batchFn(keys)</code>, you query with deduplicated IDs, index returned rows into a <code>Map(id -> row)</code>, and return <code>keys.map(k => map.get(k) ?? null)</code> so every caller receives its exact element (including <code>null</code> for missing rows). Always construct DataLoaders per GraphQL request context—a singleton global DataLoader leaks private records across users and caches stale mutations forever."
        },
        {
          "targetFirms": "Meta / Netflix / Shopify",
          "question": "What happens if a DataLoader batch function returns an array of length 4 when 5 keys were passed in, or returns rows sorted alphabetically by name?",
          "whatInterviewerExpects": "Returning wrong length throws an internal DataLoader <code>TypeError</code> failing all 5 callers; returning wrong order silently hands Alice’s account object to Bob’s order (catastrophic data corruption!).",
          "trapToAvoid": "Assuming SQL <code>WHERE id IN (a, b, c)</code> returns rows in the order <code>a, b, c</code>—PostgreSQL returns rows in physical/index scan order!",
          "modelAnswer": "DataLoader strictly requires the output array length and index order to match the input keys array. Returning a different length rejects the entire batch, and returning SQL rows in arbitrary scan order silently mismatches accounts onto the wrong orders! Always build a lookup <code>Map</code> by key and project <code>keys.map(...)</code>."
        },
        {
          "targetFirms": "GitHub / Apollo",
          "question": "Why does DataLoader wait for <code>process.nextTick</code> (or <code>Promise.resolve().then</code>) instead of <code>setTimeout(fn, 10)</code> to dispatch its batch?",
          "whatInterviewerExpects": "Microtasks drain immediately at the end of the current JS synchronous/promise turn with sub-millisecond overhead (0ms artificial wait), batching all sibling resolvers triggered in the same GraphQL execution level.",
          "trapToAvoid": "Thinking DataLoader waits 10ms across multiple HTTP users—it only batches within one server microtask tick (usually per-request)!",
          "modelAnswer": "DataLoader schedules dispatch on the microtask queue (<code>process.nextTick</code>) so all sibling GraphQL resolvers running in the same execution wave coalesce immediately with zero artificial timer delay."
        }
      ],
      problemStatement: `
        <p>Implement <code>batchDataLoaderKeys(requestedKeys, dbRowsById)</code> enforcing DataLoader batch deduplication and strict positional alignment.</p>
        <ul>
          <li><code>requestedKeys</code>: array of string keys (may contain duplicates and missing IDs).</li>
          <li><code>dbRowsById</code>: lookup map <code>{ [id]: object }</code>.</li>
          <li>Build <code>uniqueBatchKeys</code> containing unique keys in first-seen order.</li>
          <li>Compute <code>dbQueriesExecuted = uniqueBatchKeys.length > 0 ? 1 : 0</code>.</li>
          <li>Map every entry in <code>requestedKeys</code> (preserving duplicates and order!) to its corresponding row from <code>dbRowsById</code> or <code>null</code> if missing, stored in <code>results</code>.</li>
          <li>Return <code>{ uniqueBatchKeys, dbQueriesExecuted, results }</code>.</li>
        </ul>
        <pre><code>batchDataLoaderKeys(['u1', 'u2', 'u1', 'u9'], { u1: { id: 'u1' }, u2: { id: 'u2' } })
// uniqueBatchKeys: ['u1', 'u2', 'u9'], dbQueriesExecuted: 1,
// results: [{ id: 'u1' }, { id: 'u2' }, { id: 'u1' }, null]</code></pre>
      `,
      functionName: 'batchDataLoaderKeys',
      starterCode: `/**
 * Batches and deduplicates GraphQL DataLoader keys while preserving strict positional alignment.
 * @param {string[]} requestedKeys
 * @param {Record<string, object>} dbRowsById
 * @returns {{uniqueBatchKeys: string[], dbQueriesExecuted: number, results: Array<object|null>}}
 */
function batchDataLoaderKeys(requestedKeys, dbRowsById) {
  // Implement
}`,
      referenceSolution: `function batchDataLoaderKeys(requestedKeys, dbRowsById) {
  const uniqueBatchKeys = [];
  const seen = {};

  for (let i = 0; i < requestedKeys.length; i++) {
    const k = requestedKeys[i];
    if (!Object.prototype.hasOwnProperty.call(seen, k)) {
      seen[k] = true;
      uniqueBatchKeys.push(k);
    }
  }

  const dbQueriesExecuted = uniqueBatchKeys.length > 0 ? 1 : 0;
  const loadedByKey = {};
  for (let i = 0; i < uniqueBatchKeys.length; i++) {
    const k = uniqueBatchKeys[i];
    loadedByKey[k] = Object.prototype.hasOwnProperty.call(dbRowsById, k)
      ? dbRowsById[k]
      : null;
  }

  const results = [];
  for (let i = 0; i < requestedKeys.length; i++) {
    results.push(loadedByKey[requestedKeys[i]]);
  }

  return { uniqueBatchKeys, dbQueriesExecuted, results };
}`,
      hints: [
        'Track seen keys in a hash map so `uniqueBatchKeys` preserves first-seen order without duplicates.',
        'Re-map every original `requestedKeys[i]` through `loadedByKey` (falling back to `null` for misses) so `results.length === requestedKeys.length`.'
      ],
      tests: [
        {
          description: 'Deduplicates batch keys to 1 DB query while aligning duplicates and null misses',
          input: [
            ['u1', 'u2', 'u1', 'u9'],
            { u1: { id: 'u1', name: 'Ava' }, u2: { id: 'u2', name: 'Ken' } }
          ],
          expected: {
            uniqueBatchKeys: ['u1', 'u2', 'u9'],
            dbQueriesExecuted: 1,
            results: [
              { id: 'u1', name: 'Ava' },
              { id: 'u2', name: 'Ken' },
              { id: 'u1', name: 'Ava' },
              null
            ]
          }
        },
        {
          description: 'Executes 0 queries when requestedKeys is empty',
          input: [[], { u1: { id: 'u1' } }],
          expected: { uniqueBatchKeys: [], dbQueriesExecuted: 0, results: [] }
        },
        {
          description: 'Preserves exact duplicate order for repeated scalar misses',
          input: [['x', 'x'], {}],
          expected: { uniqueBatchKeys: ['x'], dbQueriesExecuted: 1, results: [null, null] }
        }
      ]
    },
    {
      id: 'api-19',
      title: 'GraphQL AST Query Depth & Weighted Complexity Guard',
      tier: 'Tier 3: GraphQL, WebSockets, SSE & Real-Time',
      difficulty: 'Hard',
      xp: 200,
      conceptExplanation: `
        <p>Unlike fixed REST endpoints, a public GraphQL endpoint accepts arbitrary client query graphs. A malicious client can submit a deeply nested cyclic bomb—<code>user { friends { friends { friends { ... } } } }</code>—crashing Node.js and PostgreSQL in seconds unless blocked BEFORE execution!</p>
        <h4>Pre-Execution Query Cost Analysis</h4>
        <ul>
          <li><strong>Max Depth Limit:</strong> Rejects AST selection trees exceeding <code>maxDepth</code> immediately during validation.</li>
          <li><strong>Multiplicative Complexity Cost:</strong> Multiplies each subtree's cost by its list pagination argument (<code>first</code> or <code>limit</code>, or a <code>defaultListFactor</code> if declared a list without explicit cap), blocking exponential 100 x 100 x 100 cartesian expansions before a single SQL resolver executes!</li>
        </ul>
      `,
      mendixRosetta: {
        title: 'Mendix Equivalent: Fixed Microflow Depth vs Client-Supplied GraphQL AST Guard',
        explanation: 'Mendix REST endpoints expose fixed Export Mappings whose depth is locked at build time. GraphQL delegates query shape to the caller, so gateways must score depth and multiplicative complexity on the parsed AST prior to running resolvers.'
      },
      interviewQuestion: {
        targetFirms: 'Shopify / GitHub / Apollo',
        question: 'How does GitHub-style GraphQL Query Cost Analysis defend against cyclic exponential queries (`user.friends.friends`), and why must it run BEFORE resolver execution?',
        whatInterviewerExpects: 'Static AST traversal multiplying child subtrees by pagination bounds (`first`/`last`) and enforcing max nesting depth during GraphQL validation phase—rejecting dangerous queries before opening DB connections or allocating resolver memory.',
        trapToAvoid: 'Measuring only total field count in the query text—`orders(first: 100) { fills(first: 100) { id } }` looks like just 3 short fields while amplifying to 10,000 rows!',
        modelAnswer: 'GraphQL schemas often contain cyclic types (`Order -> Account -> Orders`). An attacker can hide an exponential query inside only 6 lines using nested lists. Before any resolver runs, a <strong>validation rule</strong> walks the AST tracking nesting depth and computing multiplicative complexity: <code>nodeCost = (baseCost + sum(childCosts)) * multiplier</code> where <code>multiplier</code> comes from <code>first</code>/<code>limit</code> (or a high default cap if omitted). If depth or total cost exceeds the budget, the gateway rejects immediately at zero DB cost—and always disables schema introspection in unauthenticated production environments alongside persisted queries (APQ).'
      },
      beginnerGuide: `
        <h3>Stopping Malicious Nested GraphQL Bombs Before Execution</h3>
              <p>Unlike REST where you write each endpoint’s exact query shape, GraphQL lets clients ask for whatever nested relationships they want. If your schema lets an <code>Account</code> have <code>orders</code> and an <code>Order</code> have an <code>account</code>, an attacker can send a 10-line query nesting 15 levels deep (<code>orders(first:100) { account { orders(first:100) { ... } } }</code>)—multiplying into <strong>billions of rows</strong> and crashing your server!</p>
              <h4>What Breaks in APIs Without It</h4>
              <ul>
                <li><strong>Cartesian CPU/DB Meltdown:</strong> Even a short 6-line nested query explodes exponentially without multiplicative complexity scoring.</li>
                <li><strong>Schema Discovery by Attackers:</strong> Leaving GraphQL Introspection enabled in production exposes your entire internal domain model automatically.</li>
              </ul>
              <h4>Step-by-Step Mental Model</h4>
              <ol>
                <li>Walk the parsed GraphQL AST <strong>before</strong> running any resolver or opening any DB connection.</li>
                <li>Track nesting depth: if <code>maxDepthReached &gt; limits.maxDepth</code>, reject immediately.</li>
                <li>Compute multiplicative cost bottom-up: <code>nodeCost = (baseCost + sum(childrenCost)) * listFactor</code> (using <code>first</code>/<code>limit</code> or a high <code>defaultListFactor</code> if omitted!).</li>
                <li>Reject if <code>totalComplexity &gt; limits.maxComplexity</code>.</li>
              </ol>
      `,
      mendixComparison: {
        inMendix: "Mendix Published REST/OData Export Mappings lock nesting depth at build time, so callers cannot invent recursive joins—only OData <code>$expand</code> needs depth limits.",
        inFullStack: "In GraphQL APIs, callers control query depth freely, so you plug a static AST Depth + Weighted Complexity validation rule directly into Apollo/Yoga before resolvers execute.",
        mentalBridge: "GraphQL AST complexity analysis is an automated static gatekeeper enforcing the same bounded payload guarantees that Mendix Export Mappings give you at design time."
      },
      realtimeExample: {
        title: "Apollo Server Validation Rule Enforcing Depth & Complexity Caps",
        scenario: "NexusTrade’s public GraphQL gateway uses static AST cost validation plus production introspection disabling to block exponential nested queries at 0ms DB cost.",
        code: "// graphql/plugins/complexity-guard.ts\nimport { ApolloServer } from '@apollo/server';\nimport depthLimit from 'graphql-depth-limit';\n\nexport function createHardenedGraphqlServer(schema: any) {\n  return new ApolloServer({\n    schema,\n    introspection: process.env.NODE_ENV !== 'production',\n    validationRules: [\n      depthLimit(5), // Rejects cyclic queries > 5 levels deep at parse/validation time\n      createWeightedCostRule({ maxComplexity: 1000, defaultListFactor: 25 })\n    ]\n  });\n}",
        walkthrough: "Because GraphQL runs <code>validationRules</code> right after parsing the AST and before executing field resolvers, both depth bombs and unbounded list multipliers fail instantaneously with zero PostgreSQL queries fired."
      },
      interviewQuestions: [
        {
          "targetFirms": "Shopify / GitHub / Apollo",
          "question": "How does GitHub-style GraphQL Query Cost Analysis defend against cyclic exponential queries (`user.friends.friends`), and why must it run BEFORE resolver execution?",
          "whatInterviewerExpects": "Static AST traversal multiplying child subtrees by pagination bounds (`first`/`last`) and enforcing max nesting depth during GraphQL validation phase—rejecting dangerous queries before opening DB connections or allocating resolver memory.",
          "trapToAvoid": "Measuring only total field count in the query text—`orders(first: 100) { fills(first: 100) { id } }` looks like just 3 short fields while amplifying to 10,000 rows!",
          "modelAnswer": "GraphQL schemas often contain cyclic types (`Order -> Account -> Orders`). An attacker can hide an exponential query inside only 6 lines using nested lists. Before any resolver runs, a <strong>validation rule</strong> walks the AST tracking nesting depth and computing multiplicative complexity: <code>nodeCost = (baseCost + sum(childCosts)) * multiplier</code> where <code>multiplier</code> comes from <code>first</code>/<code>limit</code> (or a high default cap if omitted). If depth or total cost exceeds the budget, the gateway rejects immediately at zero DB cost—and always disables schema introspection in unauthenticated production environments alongside persisted queries (APQ)."
        },
        {
          "targetFirms": "Shopify / GitHub / Apollo",
          "question": "What are Persisted Queries (APQ / Safelisted Queries), and how do they complement or eliminate AST complexity attacks in production?",
          "whatInterviewerExpects": "Clients only send a SHA-256 query hash in production; the server executes only pre-approved queries checked at CI/build time, completely blocking arbitrary attacker-crafted queries.",
          "trapToAvoid": "Confusing Automatic Persisted Queries (APQ, which is bandwidth caching allowing new queries) with strict Safelisted Persisted Queries (allowlist-only security).",
          "modelAnswer": "With strict Safelisted Persisted Queries, you extract all GraphQL queries from your frontend build into an allowlist in CI and configure the gateway to reject any unapproved query string in production—eliminating arbitrary AST DoS attacks altogether."
        },
        {
          "targetFirms": "Meta / GitHub",
          "question": "Why does GitHub’s GraphQL API charge a higher default multiplier when a client omits <code>first</code> on a list field?",
          "whatInterviewerExpects": "If a schema allows unbounded lists (or defaults to 100 items when <code>first</code> is omitted), assigning a cost factor of 1 lets attackers bypass complexity guards simply by omitting <code>first</code>!",
          "trapToAvoid": "Using a multiplier of 1 on list fields without explicit pagination bounds.",
          "modelAnswer": "If omitting <code>first</code> let a list count as cost 1 while returning 50 rows, attackers would omit pagination arguments to trigger huge scans cheaply. Charging <code>defaultListFactor</code> (or requiring <code>first</code>/<code>last</code> on every connection) closes that loophole."
        }
      ],
      problemStatement: `
        <p>Implement <code>calculateGraphqlComplexity(astRoot, limits)</code> to statically score a GraphQL query AST before execution.</p>
        <ul>
          <li><code>astRoot</code>: root object <code>{ name: 'query', children: Array&lt;Node&gt; }</code> where each child <code>Node</code> has <code>{ name: string, cost?: number, args?: { first?: number, limit?: number }, isList?: boolean, children?: Array&lt;Node&gt; }</code>.</li>
          <li><code>limits</code>: <code>{ maxDepth: number, maxComplexity: number, defaultListFactor?: number }</code> (default <code>defaultListFactor</code> to <code>10</code> if omitted).</li>
          <li>Traverse each node inside <code>astRoot.children</code> starting at <code>depth = 1</code>:
            <ul>
              <li><code>baseCost = typeof node.cost === 'number' ? node.cost : 1</code>.</li>
              <li><code>childrenCost = sum of child node complexities</code> at <code>depth + 1</code>.</li>
              <li><code>multiplier</code>: if <code>node.args</code> specifies numeric <code>first</code> (or <code>limit</code>), use that value; else if <code>node.isList</code>, use <code>limits.defaultListFactor ?? 10</code>; else <code>1</code>.</li>
              <li>Node total complexity = <code>(baseCost + childrenCost) * multiplier</code>.</li>
            </ul>
          </li>
          <li>Compute <code>maxDepthReached</code> across all visited nodes (<code>0</code> if <code>astRoot.children</code> empty) and <code>totalComplexity</code>.</li>
          <li>Set <code>reason</code>: <code>'MAX_DEPTH_EXCEEDED'</code> if <code>maxDepthReached &gt; limits.maxDepth</code>; else <code>'MAX_COMPLEXITY_EXCEEDED'</code> if <code>totalComplexity &gt; limits.maxComplexity</code>; else <code>'ALLOWED'</code>.</li>
          <li>Return <code>{ allowed: reason === 'ALLOWED', maxDepthReached, totalComplexity, reason }</code>.</li>
        </ul>
        <pre><code>// orders(first: 20) -> [symbol, fills(limit: 5) -> [price]]
// fills = (1 + 1) * 5 = 10; orders = (1 + 1 + 10) * 20 = 240; maxDepthReached = 3</code></pre>
      `,
      functionName: 'calculateGraphqlComplexity',
      starterCode: `/**
 * Evaluates GraphQL AST depth and multiplicative list complexity before resolver execution.
 * @param {{name: string, children?: Array<object>}} astRoot
 * @param {{maxDepth: number, maxComplexity: number, defaultListFactor?: number}} limits
 * @returns {{allowed: boolean, maxDepthReached: number, totalComplexity: number, reason: string}}
 */
function calculateGraphqlComplexity(astRoot, limits) {
  // Implement
}`,
      referenceSolution: `function calculateGraphqlComplexity(astRoot, limits) {
  const defaultList = typeof limits.defaultListFactor === 'number' ? limits.defaultListFactor : 10;
  let maxDepthReached = 0;

  function scoreNode(node, depth) {
    if (depth > maxDepthReached) {
      maxDepthReached = depth;
    }

    const baseCost = typeof node.cost === 'number' ? node.cost : 1;
    let childrenCost = 0;
    if (Array.isArray(node.children)) {
      for (let i = 0; i < node.children.length; i++) {
        childrenCost += scoreNode(node.children[i], depth + 1);
      }
    }

    let multiplier = 1;
    if (node.args && typeof node.args.first === 'number') {
      multiplier = node.args.first;
    } else if (node.args && typeof node.args.limit === 'number') {
      multiplier = node.args.limit;
    } else if (node.isList) {
      multiplier = defaultList;
    }

    return (baseCost + childrenCost) * multiplier;
  }

  let totalComplexity = 0;
  const topFields = astRoot && Array.isArray(astRoot.children) ? astRoot.children : [];
  for (let i = 0; i < topFields.length; i++) {
    totalComplexity += scoreNode(topFields[i], 1);
  }

  let reason = 'ALLOWED';
  if (maxDepthReached > limits.maxDepth) {
    reason = 'MAX_DEPTH_EXCEEDED';
  } else if (totalComplexity > limits.maxComplexity) {
    reason = 'MAX_COMPLEXITY_EXCEEDED';
  }

  return {
    allowed: reason === 'ALLOWED',
    maxDepthReached,
    totalComplexity,
    reason
  };
}`,
      hints: [
        'Recurse through `node.children` with `depth + 1` and track the global `maxDepthReached`.',
        'Multiply `(baseCost + childrenCost)` by `args.first ?? args.limit`, falling back to `defaultListFactor` when `node.isList` is true.'
      ],
      tests: [
        {
          description: 'Allows valid bounded nested query within depth and complexity caps',
          input: [
            {
              name: 'query',
              children: [
                {
                  name: 'orders',
                  args: { first: 20 },
                  children: [
                    { name: 'symbol' },
                    { name: 'fills', args: { limit: 5 }, children: [{ name: 'price' }] }
                  ]
                }
              ]
            },
            { maxDepth: 4, maxComplexity: 300, defaultListFactor: 10 }
          ],
          expected: { allowed: true, maxDepthReached: 3, totalComplexity: 240, reason: 'ALLOWED' }
        },
        {
          description: 'Rejects deeply nested cyclic query exceeding maxDepth before complexity check',
          input: [
            {
              name: 'query',
              children: [
                { name: 'user', children: [{ name: 'friends', children: [{ name: 'friends', children: [{ name: 'id' }] }] }] }
              ]
            },
            { maxDepth: 3, maxComplexity: 500 }
          ],
          expected: { allowed: false, maxDepthReached: 4, totalComplexity: 4, reason: 'MAX_DEPTH_EXCEEDED' }
        },
        {
          description: 'Rejects unpaginated list query triggering defaultListFactor explosion',
          input: [
            {
              name: 'query',
              children: [
                {
                  name: 'accounts',
                  isList: true,
                  children: [{ name: 'orders', isList: true, children: [{ name: 'id' }] }]
                }
              ]
            },
            { maxDepth: 5, maxComplexity: 150, defaultListFactor: 10 }
          ],
          expected: { allowed: false, maxDepthReached: 3, totalComplexity: 210, reason: 'MAX_COMPLEXITY_EXCEEDED' }
        }
      ]
    },
    {
      id: 'api-20',
      title: 'GraphQL Relay Cursor Pagination Compiler',
      tier: 'Tier 3: GraphQL, WebSockets, SSE & Real-Time',
      difficulty: 'Hard',
      xp: 200,
      conceptExplanation: `
        <p>GraphQL standardized cursor pagination around the <strong>Relay Connection Specification</strong> (<code>edges</code>, <code>node</code>, <code>cursor</code>, <code>pageInfo</code>), supporting bidirectional slicing (<code>first</code>/<code>after</code> AND <code>last</code>/<code>before</code>) cleanly!</p>
        <h4>Relay Connection Guarantees</h4>
        <ul>
          <li><strong>Forward Window:</strong> <code>after</code> slices strictly past that cursor; <code>first</code> takes at most N edges and signals <code>hasNextPage</code> if additional edges remain afterward.</li>
          <li><strong>Backward Window:</strong> <code>before</code> slices strictly prior to that cursor; <code>last</code> takes the trailing N edges and signals <code>hasPreviousPage</code> if earlier edges were clipped.</li>
          <li><strong>Edge Cursor Stability:</strong> <code>startCursor</code> and <code>endCursor</code> mirror the first and last returned edge cursors (or <code>null</code> on empty pages).</li>
        </ul>
      `,
      mendixRosetta: {
        title: 'Mendix Equivalent: List View Custom Scroll Loader vs GraphQL Relay Connection',
        explanation: 'Mendix List View Load-More pagination tracks numeric offsets silently. GraphQL Relay Connections wrap nodes in explicit Edge objects with opaque per-item cursors and standardized PageInfo flags consumed directly by Apollo Client and Relay.'
      },
      interviewQuestion: {
        targetFirms: 'Meta / GitHub / Shopify',
        question: 'Why does GraphQL Relay wrap items in `edges { cursor node }` plus `pageInfo` instead of returning a flat array, and how do you determine `hasNextPage` without running a `COUNT(*)` query?',
        whatInterviewerExpects: 'Per-edge opaque cursors enable jumping from any item; fetching `limit + 1` rows from the DB proves `hasNextPage` in O(1) without expensive full-table `COUNT(*)`.',
        trapToAvoid: 'Executing `SELECT COUNT(*)` on every GraphQL page query—on large filtered tables `COUNT(*)` triggers full index/table scans destroying p99 latency!',
        modelAnswer: 'Wrapping results in <code>edges { node, cursor }</code> assigns every individual item a resume cursor (so clients can even delete/splice around any row), while <code>pageInfo</code> exposes <code>hasNextPage</code>, <code>hasPreviousPage</code>, <code>startCursor</code>, and <code>endCursor</code> uniformly. In production SQL resolvers, you query <code>LIMIT first + 1</code> (avoiding <code>COUNT(*)</code> altogether): if row <code>N + 1</code> comes back, pop it and set <code>hasNextPage = true</code>.'
      },
      beginnerGuide: `
        <h3>Standardizing Bidirectional GraphQL Pagination with Relay Connections</h3>
              <p>In GraphQL, returning a flat array like <code>orders: [Order]</code> leaves clients guessing how to ask for the next page, the previous page, or whether more rows exist. The <strong>Relay Connection Spec</strong> wraps collections cleanly into <code>edges { cursor, node }</code> and <code>pageInfo { hasNextPage, hasPreviousPage, startCursor, endCursor }</code> so Apollo Client and Relay merge pages automatically.</p>
              <h4>What Breaks in APIs Without It</h4>
              <ul>
                <li><strong>Brittle Custom Pagination Shapes:</strong> Inventing different <code>{ items, next }</code> wrappers per endpoint breaks client cache normalization.</li>
                <li><strong>Slow <code>COUNT(*)</code> Bottlenecks:</strong> Computing <code>totalCount</code> on every filtered page forces full index scans on millions of rows.</li>
              </ul>
              <h4>Step-by-Step Mental Model</h4>
              <ol>
                <li>Assign every item an opaque cursor (e.g. <code>"cur:" + item.id</code>).</li>
                <li>Apply boundary cursors first: <code>after</code> slices strictly past that cursor; <code>before</code> slices strictly prior to it.</li>
                <li>Apply count limits: <code>first</code> keeps the leading N edges (setting <code>hasNextPage</code> if items were trimmed from the end); <code>last</code> keeps the trailing N edges (setting <code>hasPreviousPage</code> if items were trimmed from the front).</li>
                <li>Set <code>startCursor</code> and <code>endCursor</code> from the first and last returned edges (or <code>null</code> if empty).</li>
              </ol>
      `,
      mendixComparison: {
        inMendix: "Mendix List Views track numeric offsets internally without exposing stable per-item cursors or bidirectional <code>before</code>/<code>last</code> slicing contracts.",
        inFullStack: "In GraphQL APIs, Relay Connections give React/Apollo clients universal bidirectional cursor pagination plus <code>limit + 1</code> existence checks with zero <code>COUNT(*)</code> queries.",
        mentalBridge: "A Relay Connection wraps your Mendix list rows in explicit bookmark envelopes (<code>edges</code> + <code>pageInfo</code>) so any UI client can page forward or backward deterministically."
      },
      realtimeExample: {
        title: "SQL Limit+1 Relay Connection Builder for NexusTrade Orders",
        scenario: "NexusTrade’s GraphQL order history query fetches limit + 1 rows from PostgreSQL to set pageInfo.hasNextPage cleanly without running COUNT(*).",
        code: "// graphql/resolvers/orders-connection.ts\nexport async function resolveOrdersConnection(db: any, args: { first?: number; after?: string }) {\n  const first = Math.min(args.first ?? 20, 100); // enforce upper bound!\n  const afterId = args.after ? Buffer.from(args.after, 'base64url').toString('utf8') : null;\n\n  const rows = await db.order.findMany({\n    take: first + 1,\n    ...(afterId ? { cursor: { id: afterId }, skip: 1 } : {}),\n    orderBy: { createdAt: 'desc' }\n  });\n\n  const hasNextPage = rows.length > first;\n  const sliced = hasNextPage ? rows.slice(0, first) : rows;\n  const edges = sliced.map((node: any) => ({\n    cursor: Buffer.from(node.id).toString('base64url'),\n    node\n  }));\n\n  return {\n    edges,\n    pageInfo: {\n      hasNextPage,\n      hasPreviousPage: Boolean(afterId),\n      startCursor: edges[0]?.cursor ?? null,\n      endCursor: edges[edges.length - 1]?.cursor ?? null\n    }\n  };\n}",
        walkthrough: "Clamping <code>first</code> to 100 protects RAM, fetching <code>first + 1</code> proves <code>hasNextPage</code> in O(1), and <code>startCursor</code>/<code>endCursor</code> safely fall back to <code>null</code> on empty results."
      },
      interviewQuestions: [
        {
          "targetFirms": "Meta / GitHub / Shopify",
          "question": "Why does GraphQL Relay wrap items in `edges { cursor node }` plus `pageInfo` instead of returning a flat array, and how do you determine `hasNextPage` without running a `COUNT(*)` query?",
          "whatInterviewerExpects": "Per-edge opaque cursors enable jumping from any item; fetching `limit + 1` rows from the DB proves `hasNextPage` in O(1) without expensive full-table `COUNT(*)`.",
          "trapToAvoid": "Executing `SELECT COUNT(*)` on every GraphQL page query—on large filtered tables `COUNT(*)` triggers full index/table scans destroying p99 latency!",
          "modelAnswer": "Wrapping results in <code>edges { node, cursor }</code> assigns every individual item a resume cursor (so clients can even delete/splice around any row), while <code>pageInfo</code> exposes <code>hasNextPage</code>, <code>hasPreviousPage</code>, <code>startCursor</code>, and <code>endCursor</code> uniformly. In production SQL resolvers, you query <code>LIMIT first + 1</code> (avoiding <code>COUNT(*)</code> altogether): if row <code>N + 1</code> comes back, pop it and set <code>hasNextPage = true</code>."
        },
        {
          "targetFirms": "Meta / GitHub / Shopify",
          "question": "Why does Relay place <code>cursor</code> on each <code>edge</code> object rather than only on <code>pageInfo.endCursor</code>?",
          "whatInterviewerExpects": "Per-edge cursors allow a client to resume, slice, or jump directly from any item in the middle of a list (e.g. after deleting item #7 of 10) without re-querying from the top.",
          "trapToAvoid": "Saying per-edge cursors are only redundant metadata—they enable fine-grained list manipulation!",
          "modelAnswer": "Having a cursor on every edge lets a UI resume pagination from any specific item (or recover cleanly if the last item was deleted), rather than locking pagination strictly to the outer page boundaries."
        },
        {
          "targetFirms": "Apollo / Linear",
          "question": "What happens if a client passes BOTH <code>first</code> and <code>last</code> in the same Relay Connection query?",
          "whatInterviewerExpects": "Passing both <code>first</code> and <code>last</code> simultaneously is ambiguous per the Relay specification and should be rejected with a clear validation error (<code>400</code> / <code>BAD_USER_INPUT</code>).",
          "trapToAvoid": "Silently ignoring <code>last</code> when both are supplied without documenting or validating.",
          "modelAnswer": "The Relay Connection specification discourages passing both <code>first</code> and <code>last</code> together because their interaction is ambiguous. Production resolvers reject queries combining both arguments with a <code>BAD_USER_INPUT</code> validation error and enforce an upper cap on both."
        }
      ],
      problemStatement: `
        <p>Implement <code>compileCursorRelayConnection(items, args)</code> following Relay cursor connection semantics.</p>
        <ul>
          <li><code>items</code>: ordered array of objects each with <code>id: string</code>. Assign cursor <code>'cur:' + item.id</code>.</li>
          <li><code>args</code>: optional <code>{ first?: number, after?: string, last?: number, before?: string }</code>.</li>
          <li>Compute cursor bounds on <code>allEdges</code>:
            <ol>
              <li>Initialize <code>start = 0</code>, <code>end = allEdges.length</code>.</li>
              <li>If <code>args.after</code> matches an edge index <code>idx</code>, set <code>start = idx + 1</code>.</li>
              <li>If <code>args.before</code> matches an edge index <code>idx</code> with <code>idx &lt; end</code>, set <code>end = Math.max(start, idx)</code>.</li>
              <li>Slice <code>window = allEdges.slice(start, end)</code> with local bounds <code>pStart = 0</code>, <code>pEnd = window.length</code>.</li>
              <li>If numeric <code>args.first &gt;= 0</code> and <code>(pEnd - pStart) &gt; args.first</code>: clip <code>pEnd = pStart + args.first</code>.</li>
              <li>If numeric <code>args.last &gt;= 0</code> and <code>(pEnd - pStart) &gt; args.last</code>: clip <code>pStart = pEnd - args.last</code>.</li>
            </ol>
          </li>
          <li><code>edges = window.slice(pStart, pEnd)</code>.</li>
          <li><code>hasPreviousPage = start &gt; 0 || pStart &gt; 0</code>; <code>hasNextPage = pEnd &lt; window.length || end &lt; allEdges.length</code>.</li>
          <li>Return <code>{ edges, pageInfo: { hasNextPage, hasPreviousPage, startCursor: edges.length ? edges[0].cursor : null, endCursor: edges.length ? edges[edges.length - 1].cursor : null } }</code>.</li>
        </ul>
        <pre><code>compileCursorRelayConnection([{ id: '1' }, { id: '2' }, { id: '3' }], { first: 2 })
// edges for 1, 2; hasNextPage: true, hasPreviousPage: false, startCursor: 'cur:1', endCursor: 'cur:2'</code></pre>
      `,
      functionName: 'compileCursorRelayConnection',
      starterCode: `/**
 * Compiles a GraphQL Relay Connection with forward/backward cursor slicing and PageInfo.
 * @param {Array<{id: string}>} items
 * @param {{first?: number, after?: string, last?: number, before?: string}} args
 * @returns {{edges: Array<{cursor: string, node: object}>, pageInfo: {hasNextPage: boolean, hasPreviousPage: boolean, startCursor: string|null, endCursor: string|null}}}
 */
function compileCursorRelayConnection(items, args) {
  // Implement
}`,
      referenceSolution: `function compileCursorRelayConnection(items, args) {
  const safeArgs = args || {};
  const allEdges = items.map(node => ({ cursor: 'cur:' + node.id, node }));

  let start = 0;
  let end = allEdges.length;

  if (safeArgs.after) {
    const afterIdx = allEdges.findIndex(e => e.cursor === safeArgs.after);
    if (afterIdx !== -1) {
      start = afterIdx + 1;
    }
  }

  if (safeArgs.before) {
    const beforeIdx = allEdges.findIndex(e => e.cursor === safeArgs.before);
    if (beforeIdx !== -1 && beforeIdx < end) {
      end = Math.max(start, beforeIdx);
    }
  }

  const windowEdges = allEdges.slice(start, end);
  let pStart = 0;
  let pEnd = windowEdges.length;

  if (typeof safeArgs.first === 'number' && safeArgs.first >= 0 && (pEnd - pStart) > safeArgs.first) {
    pEnd = pStart + safeArgs.first;
  }

  if (typeof safeArgs.last === 'number' && safeArgs.last >= 0 && (pEnd - pStart) > safeArgs.last) {
    pStart = pEnd - safeArgs.last;
  }

  const edges = windowEdges.slice(pStart, pEnd);
  const hasPreviousPage = start > 0 || pStart > 0;
  const hasNextPage = pEnd < windowEdges.length || end < allEdges.length;

  return {
    edges,
    pageInfo: {
      hasNextPage,
      hasPreviousPage,
      startCursor: edges.length ? edges[0].cursor : null,
      endCursor: edges.length ? edges[edges.length - 1].cursor : null
    }
  };
}`,
      hints: [
        'Apply `after` and `before` bounds to `allEdges` first, then clip `first` and `last` on the bounded window.',
        'Derive `hasPreviousPage` (`start > 0 || pStart > 0`) and `hasNextPage` (`pEnd < windowEdges.length || end < allEdges.length`) from whether edges were clipped on either side.'
      ],
      tests: [
        {
          description: 'Slices forward page using first + after with accurate cursors and PageInfo',
          input: [
            [{ id: '1' }, { id: '2' }, { id: '3' }, { id: '4' }],
            { first: 2, after: 'cur:1' }
          ],
          expected: {
            edges: [
              { cursor: 'cur:2', node: { id: '2' } },
              { cursor: 'cur:3', node: { id: '3' } }
            ],
            pageInfo: {
              hasNextPage: true,
              hasPreviousPage: true,
              startCursor: 'cur:2',
              endCursor: 'cur:3'
            }
          }
        },
        {
          description: 'Slices backward page using last + before cleanly',
          input: [
            [{ id: '1' }, { id: '2' }, { id: '3' }, { id: '4' }, { id: '5' }],
            { last: 2, before: 'cur:5' }
          ],
          expected: {
            edges: [
              { cursor: 'cur:3', node: { id: '3' } },
              { cursor: 'cur:4', node: { id: '4' } }
            ],
            pageInfo: {
              hasNextPage: true,
              hasPreviousPage: true,
              startCursor: 'cur:3',
              endCursor: 'cur:4'
            }
          }
        },
        {
          description: 'Returns null cursors and false pagination flags for empty collections',
          input: [[], { first: 10 }],
          expected: {
            edges: [],
            pageInfo: {
              hasNextPage: false,
              hasPreviousPage: false,
              startCursor: null,
              endCursor: null
            }
          }
        }
      ]
    },
    {
      id: 'api-21',
      title: 'RFC 6455 WebSocket Frame Decoder & Mask Guard',
      tier: 'Tier 3: GraphQL, WebSockets, SSE & Real-Time',
      difficulty: 'Hard',
      xp: 200,
      conceptExplanation: `
        <p>Unlike HTTP/1.1's newline headers, an upgraded <strong>WebSocket</strong> socket streams compact binary <strong>RFC 6455 frames</strong> down to 2–14 bytes of framing overhead per market tick!</p>
        <h4>Wire Header Anatomy & Security</h4>
        <ul>
          <li><strong>Byte 0:</strong> Bit 7 is <code>FIN</code> (final fragment); bits 0–3 are <code>opcode</code> (<code>0x1</code> text, <code>0x2</code> binary, <code>0x8</code> close, <code>0x9</code> ping, <code>0xA</code> pong).</li>
          <li><strong>Byte 1:</strong> Bit 7 is <code>MASK</code> (<strong>MUST be 1</strong> for all client->server frames—unmasked client frames violate RFC 6455 Section 5.1 and trigger close code <code>1002</code> against transparent proxy cache poisoning!). Bits 0–6 encode length (<code>0..125</code> directly, <code>126</code> = next 16-bit uint, <code>127</code> = next 64-bit uint).</li>
          <li><strong>4-Byte Masking Key:</strong> Every payload byte is XORed with <code>maskKey[i % 4]</code>.</li>
        </ul>
      `,
      mendixRosetta: {
        title: 'Mendix Equivalent: Client Polling Microflow vs RFC 6455 Binary Frame Wire',
        explanation: 'Mendix UI widgets historically re-polled full HTTP JSON envelopes every few seconds. WebSockets upgrade a single TCP socket into full-duplex binary RFC 6455 frames carrying sub-millisecond market deltas with tiny 2-byte server headers.'
      },
      interviewQuestion: {
        targetFirms: 'Cloudflare / Discord / Citadel',
        question: 'Why does RFC 6455 mandate that client-to-server WebSocket frames MUST be masked with a random 32-bit key even when TLS isn’t broken, while server-to-client frames are unmasked?',
        whatInterviewerExpects: 'Mitigating HTTP transparent proxy cache poisoning by preventing attacker-controlled browser JS from injecting crafted HTTP GET/Host sequences onto a confused intermediary.',
        trapToAvoid: 'Assuming WebSocket masking is encryption—XOR with a public 4-byte key right inside the frame header provides zero confidentiality; it is purely a proxy-confusion defense!',
        modelAnswer: 'Without masking, malicious browser JavaScript could open a WebSocket to an attacker host through a broken HTTP proxy, and embed fake plaintext <code>GET /poison.js HTTP/1.1</code> bytes inside a WebSocket payload—tricking naive proxies into caching attacker payloads for another origin. Masking every client-to-server byte with a random 4-byte XOR key (and failing immediately with Close Code <code>1002</code> if <code>MASK === 0</code>) neutralizes proxy byte-smuggling while server-to-client frames omit masking to save fanout CPU.'
      },
      beginnerGuide: `
        <h3>How WebSockets Pack Messages into Tiny Binary Frames</h3>
              <p>Normal HTTP requests repeat bulky text headers (<code>User-Agent</code>, <code>Cookie</code>, <code>Host</code>) on every call—hundreds of bytes wasted per message. Once a <strong>WebSocket</strong> completes its HTTP <code>101 Switching Protocols</code> upgrade, both sides exchange ultra-compact binary <strong>RFC 6455 frames</strong> with as little as 2 bytes of overhead!</p>
              <h4>What Breaks in APIs Without It</h4>
              <ul>
                <li><strong>Proxy Cache Poisoning:</strong> If a WebSocket server accepts unmasked frames from a browser client, malicious JS can smuggle fake <code>GET /... HTTP/1.1</code> bytes past broken transparent proxies! RFC 6455 requires closing immediately with code <code>1002 Protocol Error</code>.</li>
                <li><strong>Truncated Packet Crashes:</strong> TCP delivers streams, not guaranteed whole frames—reading header bytes blindly before checking frame completeness throws out-of-bounds bugs.</li>
              </ul>
              <h4>Step-by-Step Mental Model</h4>
              <ol>
                <li>Check minimum header availability (at least 2 bytes; else return <code>INCOMPLETE</code>).</li>
                <li>Decode Byte 0: bit 7 is <code>FIN</code> (final fragment), bits 0–3 are <code>opcode</code> (text <code>0x1</code>, binary <code>0x2</code>, close <code>0x8</code>, ping <code>0x9</code>, pong <code>0xA</code>).</li>
                <li>Decode Byte 1: bit 7 is <code>MASK</code> (MUST be <code>1</code> for client-to-server frames; else reject with <code>1002</code>). Bits 0–6 encode payload length (<code>0..125</code>, or extended 16-bit <code>126</code> / 64-bit <code>127</code>).</li>
                <li>Read the 4-byte masking key and unmask payload byte <code>i</code> using <code>byte ^ maskKey[i % 4]</code>.</li>
              </ol>
      `,
      mendixComparison: {
        inMendix: "Classic Mendix apps poll REST/Microflow endpoints repeatedly for live updates, sending full HTTP headers and JSON envelopes every few seconds.",
        inFullStack: "In Node.js WebSocket gateways (<code>ws</code>, <code>uWebSockets.js</code>), one long-lived TCP socket upgrades via RFC 6455 binary framing—delivering sub-millisecond market ticks with 2-byte server headers and strict mask validation.",
        mentalBridge: "A WebSocket frame replaces Mendix’s repeating full-HTTP polling envelope with a tiny 2-to-6-byte binary header over one persistent pipe."
      },
      realtimeExample: {
        title: "Low-Overhead WebSocket Frame Guard & Ping/Text Router (Node.js)",
        scenario: "NexusTrade’s edge WebSocket ingress validates RFC 6455 frame masks, enforces max frame size against memory floods, and decodes client subscribe commands.",
        code: "// ws/ingress-frame-handler.ts\nimport { WebSocketServer } from 'ws';\n\nexport function attachSecureWsServer(server: any) {\n  // maxPayload protects V8 heap from 100MB single-frame DoS attacks\n  const wss = new WebSocketServer({ server, maxPayload: 64 * 1024 });\n\n  wss.on('connection', (ws) => {\n    ws.on('message', (buf: Buffer, isBinary: boolean) => {\n      if (isBinary) return ws.close(1003, 'Text JSON frames only');\n      try {\n        const msg = JSON.parse(buf.toString('utf8'));\n        if (msg.type === 'SUBSCRIBE' && typeof msg.topic === 'string') {\n          subscribeRoom(ws, msg.topic);\n        }\n      } catch {\n        ws.close(1007, 'Invalid UTF-8 JSON');\n      }\n    });\n  });\n}",
        walkthrough: "The underlying <code>ws</code> parser handles RFC 6455 unmasking and rejects unmasked client frames with close code <code>1002</code> automatically, while <code>maxPayload: 64KB</code> and close codes <code>1003</code>/<code>1007</code> guard frame types and memory."
      },
      interviewQuestions: [
        {
          "targetFirms": "Cloudflare / Discord / Citadel",
          "question": "Why does RFC 6455 mandate that client-to-server WebSocket frames MUST be masked with a random 32-bit key even when TLS isn’t broken, while server-to-client frames are unmasked?",
          "whatInterviewerExpects": "Mitigating HTTP transparent proxy cache poisoning by preventing attacker-controlled browser JS from injecting crafted HTTP GET/Host sequences onto a confused intermediary.",
          "trapToAvoid": "Assuming WebSocket masking is encryption—XOR with a public 4-byte key right inside the frame header provides zero confidentiality; it is purely a proxy-confusion defense!",
          "modelAnswer": "Without masking, malicious browser JavaScript could open a WebSocket to an attacker host through a broken HTTP proxy, and embed fake plaintext <code>GET /poison.js HTTP/1.1</code> bytes inside a WebSocket payload—tricking naive proxies into caching attacker payloads for another origin. Masking every client-to-server byte with a random 4-byte XOR key (and failing immediately with Close Code <code>1002</code> if <code>MASK === 0</code>) neutralizes proxy byte-smuggling while server-to-client frames omit masking to save fanout CPU."
        },
        {
          "targetFirms": "Cloudflare / Discord / Citadel",
          "question": "What happens if a WebSocket message arrives split across multiple fragmented frames (<code>FIN = 0</code> followed by continuation opcode <code>0x0</code>)?",
          "whatInterviewerExpects": "First frame has <code>FIN=0</code> and non-zero opcode (<code>0x1</code> or <code>0x2</code>); subsequent fragments have opcode <code>0x0</code> (Continuation) until the final fragment has <code>FIN=1</code>; control frames (<code>PING/PONG/CLOSE</code>) may interleave mid-stream and must never be fragmented.",
          "trapToAvoid": "Assuming every single WebSocket frame is a complete message (<code>FIN=1</code>)!",
          "modelAnswer": "Large messages can be split across fragments: the initial frame sets the data opcode with <code>FIN=0</code>, middle fragments use continuation opcode <code>0x0</code>, and the final fragment sets <code>FIN=1</code>. Control frames like <code>PING</code> (<code>0x9</code>) can legally arrive in between fragments and must be handled immediately without corrupting the reassembly buffer."
        },
        {
          "targetFirms": "Ably / Slack",
          "question": "Why does the WebSocket handshake start with an HTTP/1.1 <code>GET</code> upgrade request carrying <code>Sec-WebSocket-Key</code> and <code>Sec-WebSocket-Accept</code>?",
          "whatInterviewerExpects": "Proves both sides explicitly intend to speak WebSocket (not accidental HTTP/cache confusion), using a deterministic SHA-1 + Base64 hash with the RFC 6455 magic GUID.",
          "trapToAvoid": "Saying <code>Sec-WebSocket-Key</code> encrypts or authenticates the user—it is purely a protocol handshake check, NOT user authentication!",
          "modelAnswer": "The HTTP upgrade handshake verifies both client and server speak RFC 6455 (and prevents cross-protocol confusion with standard HTTP caches) by hashing <code>Sec-WebSocket-Key + GUID</code> into <code>Sec-WebSocket-Accept</code>. User authentication still requires cookies or JWT verification during the upgrade."
        }
      ],
      problemStatement: `
        <p>Implement <code>parseWebSocketFrameHeader(bytes)</code> to decode a client-to-server RFC 6455 WebSocket byte array.</p>
        <ul>
          <li>If <code>bytes.length &lt; 2</code> &rarr; <code>{ status: 'INCOMPLETE', fin: false, opcode: 0, masked: false, payloadLength: 0, payloadText: null, closeCode: null }</code>.</li>
          <li>Parse <code>fin = (bytes[0] &amp; 0x80) !== 0</code>, <code>opcode = bytes[0] &amp; 0x0f</code>, <code>masked = (bytes[1] &amp; 0x80) !== 0</code>, <code>len7 = bytes[1] &amp; 0x7f</code>.</li>
          <li>If <code>!masked</code> &rarr; reject immediately with <code>{ status: 'PROTOCOL_ERROR', fin, opcode, masked: false, payloadLength: len7, payloadText: null, closeCode: 1002 }</code>.</li>
          <li>Decode extended length starting at <code>offset = 2</code>:
            <ul>
              <li>If <code>len7 &lt; 126</code>: <code>payloadLength = len7</code>.</li>
              <li>If <code>len7 === 126</code>: require <code>bytes.length &gt;= 4</code> (else <code>INCOMPLETE</code>), read 16-bit big-endian <code>(bytes[2] &lt;&lt; 8) | bytes[3]</code>, <code>offset = 4</code>.</li>
              <li>If <code>len7 === 127</code>: require <code>bytes.length &gt;= 10</code> (else <code>INCOMPLETE</code>), read big-endian uint from bytes 2..9, <code>offset = 10</code>.</li>
            </ul>
          </li>
          <li>Require <code>bytes.length &gt;= offset + 4 + payloadLength</code> (else <code>INCOMPLETE</code>).</li>
          <li>Extract 4-byte <code>maskKey</code> at <code>offset</code>, XOR-unmask payload bytes <code>unmasked[i] = bytes[offset + 4 + i] ^ maskKey[i % 4]</code>.</li>
          <li>Set <code>payloadText</code>: ASCII string decoded via <code>String.fromCharCode</code> when <code>opcode === 1</code>, else <code>null</code>.</li>
          <li>Set <code>closeCode</code>: <code>(unmasked[0] &lt;&lt; 8) | unmasked[1]</code> when <code>opcode === 8 &amp;&amp; unmasked.length &gt;= 2</code>, else <code>null</code>.</li>
          <li>Return <code>{ status: 'OK', fin, opcode, masked: true, payloadLength, payloadText, closeCode }</code>.</li>
        </ul>
        <pre><code>parseWebSocketFrameHeader([0x81, 0x82, 0x12, 0x34, 0x56, 0x78, 0x5d, 0x7f])
// => { status: 'OK', fin: true, opcode: 1, masked: true, payloadLength: 2, payloadText: 'OK', closeCode: null }</code></pre>
      `,
      functionName: 'parseWebSocketFrameHeader',
      starterCode: `/**
 * Decodes an RFC 6455 client-to-server WebSocket frame, validating the mandatory MASK bit.
 * @param {number[]} bytes
 * @returns {{status: string, fin: boolean, opcode: number, masked: boolean, payloadLength: number, payloadText: string|null, closeCode: number|null}}
 */
function parseWebSocketFrameHeader(bytes) {
  // Implement
}`,
      referenceSolution: `function parseWebSocketFrameHeader(bytes) {
  if (!Array.isArray(bytes) || bytes.length < 2) {
    return {
      status: 'INCOMPLETE',
      fin: false,
      opcode: 0,
      masked: false,
      payloadLength: 0,
      payloadText: null,
      closeCode: null
    };
  }

  const fin = (bytes[0] & 0x80) !== 0;
  const opcode = bytes[0] & 0x0f;
  const masked = (bytes[1] & 0x80) !== 0;
  const len7 = bytes[1] & 0x7f;

  if (!masked) {
    return {
      status: 'PROTOCOL_ERROR',
      fin,
      opcode,
      masked: false,
      payloadLength: len7,
      payloadText: null,
      closeCode: 1002
    };
  }

  let offset = 2;
  let payloadLength = len7;

  if (len7 === 126) {
    if (bytes.length < 4) {
      return { status: 'INCOMPLETE', fin, opcode, masked: true, payloadLength: 0, payloadText: null, closeCode: null };
    }
    payloadLength = (bytes[2] << 8) | bytes[3];
    offset = 4;
  } else if (len7 === 127) {
    if (bytes.length < 10) {
      return { status: 'INCOMPLETE', fin, opcode, masked: true, payloadLength: 0, payloadText: null, closeCode: null };
    }
    let val = 0;
    for (let i = 2; i < 10; i++) {
      val = val * 256 + bytes[i];
    }
    payloadLength = val;
    offset = 10;
  }

  if (bytes.length < offset + 4 + payloadLength) {
    return {
      status: 'INCOMPLETE',
      fin,
      opcode,
      masked: true,
      payloadLength,
      payloadText: null,
      closeCode: null
    };
  }

  const maskOffset = offset;
  const dataOffset = offset + 4;
  const unmasked = [];
  for (let i = 0; i < payloadLength; i++) {
    unmasked.push(bytes[dataOffset + i] ^ bytes[maskOffset + (i % 4)]);
  }

  let payloadText = null;
  if (opcode === 1) {
    payloadText = String.fromCharCode.apply(null, unmasked);
  }

  let closeCode = null;
  if (opcode === 8 && unmasked.length >= 2) {
    closeCode = (unmasked[0] << 8) | unmasked[1];
  }

  return {
    status: 'OK',
    fin,
    opcode,
    masked: true,
    payloadLength,
    payloadText,
    closeCode
  };
}`,
      hints: [
        'Reject any client-to-server frame where `(bytes[1] & 0x80) === 0` with `PROTOCOL_ERROR` and closeCode `1002`.',
        'Verify `bytes.length >= offset + 4 + payloadLength` before XOR-unmasking payload bytes with `maskKey[i % 4]`.'
      ],
      tests: [
        {
          description: 'Unmasks valid RFC 6455 masked text frame into ASCII payloadText',
          input: [[0x81, 0x82, 0x12, 0x34, 0x56, 0x78, 0x5d, 0x7f]],
          expected: {
            status: 'OK',
            fin: true,
            opcode: 1,
            masked: true,
            payloadLength: 2,
            payloadText: 'OK',
            closeCode: null
          }
        },
        {
          description: 'Rejects unmasked client-to-server frame with RFC 6455 close code 1002',
          input: [[0x81, 0x02, 0x4f, 0x4b]],
          expected: {
            status: 'PROTOCOL_ERROR',
            fin: true,
            opcode: 1,
            masked: false,
            payloadLength: 2,
            payloadText: null,
            closeCode: 1002
          }
        },
        {
          description: 'Decodes 16-bit extended length (126) CLOSE frame status code 1000',
          input: [[0x88, 0xfe, 0x00, 0x02, 0x10, 0x20, 0x30, 0x40, 0x13, 0xc8]],
          expected: {
            status: 'OK',
            fin: true,
            opcode: 8,
            masked: true,
            payloadLength: 2,
            payloadText: null,
            closeCode: 1000
          }
        }
      ]
    },
    {
      id: 'api-22',
      title: 'Server-Sent Events (SSE) Wire Stream & Last-Event-ID Replay',
      tier: 'Tier 3: GraphQL, WebSockets, SSE & Real-Time',
      difficulty: 'Hard',
      xp: 200,
      conceptExplanation: `
        <p>When your app only needs <strong>server-to-client</strong> push (AI LLM token streams, live order status updates, ticker feeds), <strong>Server-Sent Events (SSE)</strong> over HTTP/2 gives automatic browser reconnection and zero-gap replay via <code>Last-Event-ID</code> without stateful WebSocket upgrade pain!</p>
        <h4>SSE Wire Framing Invariants</h4>
        <ul>
          <li>Each frame uses fields separated by <code>\\n</code> and ends with a blank line <code>\\n\\n</code>.</li>
          <li><strong>Multiline Data Rule:</strong> A raw newline inside JSON or text MUST be split so EVERY line begins with <code>data: </code>—otherwise a blank line splits the frame mid-payload!</li>
          <li><strong>Zero-Loss Reconnect:</strong> Browser <code>EventSource</code> automatically sends <code>Last-Event-ID</code> on reconnect so the server replays only missed events (<code>ev.id > lastEventId</code>).</li>
        </ul>
      `,
      mendixRosetta: {
        title: 'Mendix Equivalent: Microflow Timer Refresh vs HTTP SSE Streaming + Last-Event-ID',
        explanation: 'Mendix dashboards often trigger repeating Microflow timers that miss events between polls. SSE holds one lightweight HTTP/2 response stream open and auto-resumes via Last-Event-ID on network drops.'
      },
      interviewQuestion: {
        targetFirms: 'OpenAI / Anthropic / Vercel',
        question: 'When would you choose Server-Sent Events (SSE) over WebSockets for AI streaming or order alerts, and why do proxies like NGINX sometimes break SSE?',
        whatInterviewerExpects: 'Unidirectional server push rides natively over HTTP/2 multiplexing, corporate proxies, and built-in `Last-Event-ID` reconnect; NGINX default `proxy_buffering on` buffers small chunks until 4KB causing stalled UI streaming unless `X-Accel-Buffering: no` is set.',
        trapToAvoid: 'Saying SSE hits the 6-connection browser limit—HTTP/1.1 did, but over HTTP/2 browsers multiplex dozens of SSE streams over ONE TCP connection cleanly!',
        modelAnswer: 'Use <strong>SSE</strong> whenever communication is primarily server-to-client (LLM token streams, notification feeds, dashboard tickers): it traverses firewalls cleanly over HTTP/2, requires zero handshake upgrades, and provides automatic browser reconnection with <code>Last-Event-ID</code> replay. Watch two production pitfalls: set <code>X-Accel-Buffering: no</code> and <code>Cache-Control: no-cache, no-transform</code> so NGINX/CDNs flush chunks immediately without buffering, and emit periodic SSE comment heartbeats (<code>: ping\\n\\n</code>) so idle load balancers don’t drop the TCP socket.'
      },
      beginnerGuide: `
        <h3>Real-Time Streaming Over Plain HTTP with Server-Sent Events (SSE)</h3>
              <p>Do you need full two-way binary sockets just to stream AI tokens, trade notifications, or live ticker alerts from server to browser? Usually NO! <strong>Server-Sent Events (SSE)</strong> stream real-time events over a normal HTTP/2 response using simple text frames—and the browser’s built-in <code>EventSource</code> automatically reconnects and tells your server the exact last message it received via <code>Last-Event-ID</code>!</p>
              <h4>What Breaks in APIs Without It</h4>
              <ul>
                <li><strong>Dropped Tokens on Wi-Fi Flips:</strong> Without <code>id:</code> fields and <code>Last-Event-ID</code> replay filtering, brief mobile disconnects silently lose order fill alerts forever.</li>
                <li><strong>Broken Multiline JSON &amp; NGINX Buffering:</strong> Unsplit newlines inside <code>data:</code> split one message in half, while NGINX <code>proxy_buffering on</code> stalls SSE chunks until 4KB fills up!</li>
              </ul>
              <h4>Step-by-Step Mental Model</h4>
              <ol>
                <li>Emit optional <code>retry: &lt;ms&gt;

        </code> so clients know how fast to reconnect on network drops.</li>
                <li>Filter stored events cleanly: skip anything with <code>ev.id &lt;= lastEventId</code> so reconnecting clients never see duplicates.</li>
                <li>Format each frame with <code>id:</code>, optional <code>event:</code>, and split multiline payloads so EVERY line starts with <code>data: </code>, ending with a blank line <code>

        </code>.</li>
              </ol>
      `,
      mendixComparison: {
        inMendix: "Mendix dashboards use Microflow Timer widgets that re-poll on fixed intervals—wasting requests when idle and missing intermediate state transitions between ticks.",
        inFullStack: "Next.js 15 Route Handlers return a <code>ReadableStream</code> with <code>text/event-stream</code>, pushing updates instantaneously over HTTP/2 with automatic <code>Last-Event-ID</code> gapless replay.",
        mentalBridge: "SSE turns a Mendix periodic Microflow poll into a single persistent HTTP stream that pushes events the millisecond they occur and auto-resumes after drops."
      },
      realtimeExample: {
        title: "Zero-Gap Next.js 15 SSE Order-Alert Stream with Last-Event-ID Replay",
        scenario: "NexusTrade streams live order fill alerts to the browser over Next.js 15 App Router SSE, replaying missed events via Last-Event-ID and disabling reverse-proxy buffering.",
        code: "// app/api/v1/alerts/stream/route.ts\nexport async function GET(req: Request) {\n  const lastIdRaw = req.headers.get('last-event-id');\n  const lastEventId = lastIdRaw ? Number(lastIdRaw) : null;\n  const encoder = new TextEncoder();\n\n  const stream = new ReadableStream({\n    async start(controller) {\n      controller.enqueue(encoder.encode('retry: 3000\\n\\n'));\n      const missed = await fetchMissedAlerts(lastEventId);\n      for (const ev of missed) {\n        const lines = JSON.stringify(ev.data).split('\\n').map(l => 'data: ' + l).join('\\n');\n        controller.enqueue(encoder.encode('id: ' + ev.id + '\\nevent: ' + ev.type + '\\n' + lines + '\\n\\n'));\n      }\n      const heartbeat = setInterval(() => controller.enqueue(encoder.encode(': ping\\n\\n')), 15000);\n      req.signal.addEventListener('abort', () => { clearInterval(heartbeat); controller.close(); });\n    }\n  });\n\n  return new Response(stream, {\n    headers: {\n      'Content-Type': 'text/event-stream; charset=utf-8',\n      'Cache-Control': 'no-cache, no-transform',\n      'X-Accel-Buffering': 'no' // Critical: stops NGINX from buffering small SSE chunks!\n    }\n  });\n}",
        walkthrough: "<code>X-Accel-Buffering: no</code> and <code>no-transform</code> ensure proxies flush every frame immediately; <code>: ping\\n\\n</code> comments keep load-balancer idle timeouts alive; and <code>req.signal</code> cleans up the timer when the tab closes."
      },
      interviewQuestions: [
        {
          "targetFirms": "OpenAI / Anthropic / Vercel",
          "question": "When would you choose Server-Sent Events (SSE) over WebSockets for AI streaming or order alerts, and why do proxies like NGINX sometimes break SSE?",
          "whatInterviewerExpects": "Unidirectional server push rides natively over HTTP/2 multiplexing, corporate proxies, and built-in `Last-Event-ID` reconnect; NGINX default `proxy_buffering on` buffers small chunks until 4KB causing stalled UI streaming unless `X-Accel-Buffering: no` is set.",
          "trapToAvoid": "Saying SSE hits the 6-connection browser limit—HTTP/1.1 did, but over HTTP/2 browsers multiplex dozens of SSE streams over ONE TCP connection cleanly!",
          "modelAnswer": "Use <strong>SSE</strong> whenever communication is primarily server-to-client (LLM token streams, notification feeds, dashboard tickers): it traverses firewalls cleanly over HTTP/2, requires zero handshake upgrades, and provides automatic browser reconnection with <code>Last-Event-ID</code> replay. Watch two production pitfalls: set <code>X-Accel-Buffering: no</code> and <code>Cache-Control: no-cache, no-transform</code> so NGINX/CDNs flush chunks immediately without buffering, and emit periodic SSE comment heartbeats (<code>: ping\\n\\n</code>) so idle load balancers don’t drop the TCP socket."
        },
        {
          "targetFirms": "OpenAI / Anthropic / Vercel",
          "question": "Why can’t native browser <code>EventSource</code> attach an <code>Authorization: Bearer ...</code> header, and how do production apps authenticate SSE streams?",
          "whatInterviewerExpects": "Native <code>EventSource</code> doesn’t allow custom headers—production apps either use <code>HttpOnly</code> session cookies (with <code>withCredentials: true</code>) or call <code>fetch()</code> + <code>ReadableStream</code> with <code>@microsoft/fetch-event-source</code>.",
          "trapToAvoid": "Putting raw JWTs inside the query string <code>?token=eyJ...</code> where NGINX logs and browser history capture them!",
          "modelAnswer": "The browser’s native <code>EventSource</code> API does not support custom request headers like <code>Authorization</code>. Production teams either rely on <code>HttpOnly</code> cookies (recommended for same-site/CORS web apps) or consume the SSE stream via <code>fetch()</code> + <code>response.body.getReader()</code> (e.g. <code>fetch-event-source</code>) which supports arbitrary headers and POST bodies for AI streaming."
        },
        {
          "targetFirms": "Cloudflare / Linear",
          "question": "Why is <code>Cache-Control: no-transform</code> important on SSE responses behind CDNs?",
          "whatInterviewerExpects": "Some CDNs/proxies buffer entire responses to apply gzip compression or minification; <code>no-transform</code> instructs intermediaries not to buffer/re-encode chunks so events stream live.",
          "trapToAvoid": "Using only <code>no-cache</code> and wondering why an intermediary buffers tokens until stream end.",
          "modelAnswer": "<code>Cache-Control: no-transform</code> forbids proxies from buffering the stream to re-compress or alter bytes, ensuring real-time chunks arrive at the browser millisecond by millisecond."
        }
      ],
      problemStatement: `
        <p>Implement <code>formatSseEventStream(events, lastEventId, retryMs)</code> to filter and wire-format SSE frames.</p>
        <ul>
          <li><code>events</code>: array of <code>{ id: number, event?: string, data: string|object }</code>.</li>
          <li>Filter out any event already seen by the client (<code>lastEventId !== null &amp;&amp; lastEventId !== undefined &amp;&amp; ev.id &lt;= lastEventId</code>), counting them in <code>droppedCount</code>.</li>
          <li>Build wire frames:
            <ul>
              <li>If <code>typeof retryMs === 'number'</code>, prepend <code>'retry: ' + retryMs + '\\n\\n'</code> to the wire output.</li>
              <li>For each emitted event: start lines with <code>'id: ' + ev.id</code>; if <code>ev.event</code> exists add <code>'event: ' + ev.event</code>; stringify <code>ev.data</code> if non-string, split by <code>/\\r?\\n/</code>, and emit <code>'data: ' + line</code> for every line. Terminate each frame with <code>'\\n\\n'</code>.</li>
            </ul>
          </li>
          <li>Return <code>{ emittedCount, droppedCount, lastDispatchedId, wireText }</code> (<code>lastDispatchedId</code> is <code>null</code> when 0 events emitted).</li>
        </ul>
        <pre><code>formatSseEventStream([{ id: 1, event: 'tick', data: { p: 100 } }], null, 3000)
// wireText: "retry: 3000\\n\\nid: 1\\nevent: tick\\ndata: {\\"p\\":100}\\n\\n"</code></pre>
      `,
      functionName: 'formatSseEventStream',
      starterCode: `/**
 * Filters missed events past Last-Event-ID and encodes multiline-safe SSE wire frames.
 * @param {Array<{id: number, event?: string, data: string|object}>} events
 * @param {number|null} lastEventId
 * @param {number|null} retryMs
 * @returns {{emittedCount: number, droppedCount: number, lastDispatchedId: number|null, wireText: string}}
 */
function formatSseEventStream(events, lastEventId, retryMs) {
  // Implement
}`,
      referenceSolution: `function formatSseEventStream(events, lastEventId, retryMs) {
  const parts = [];
  if (typeof retryMs === 'number') {
    parts.push('retry: ' + retryMs + '\\n\\n');
  }

  let emittedCount = 0;
  let droppedCount = 0;
  let lastDispatchedId = null;

  for (let i = 0; i < events.length; i++) {
    const ev = events[i];
    if (lastEventId !== null && lastEventId !== undefined && ev.id <= lastEventId) {
      droppedCount++;
      continue;
    }

    const lines = ['id: ' + ev.id];
    if (ev.event) {
      lines.push('event: ' + ev.event);
    }

    const raw = typeof ev.data === 'string' ? ev.data : JSON.stringify(ev.data);
    const dataLines = raw.split(/\\r?\\n/);
    for (let j = 0; j < dataLines.length; j++) {
      lines.push('data: ' + dataLines[j]);
    }

    parts.push(lines.join('\\n') + '\\n\\n');
    emittedCount++;
    lastDispatchedId = ev.id;
  }

  return {
    emittedCount,
    droppedCount,
    lastDispatchedId,
    wireText: parts.join('')
  };
}`,
      hints: [
        'Skip events where `ev.id <= lastEventId` so only missed events replay on client reconnect.',
        'Split payload strings on `/\\r?\\n/` and prefix EVERY line with `data: ` before closing with `\\n\\n`.'
      ],
      tests: [
        {
          description: 'Replays only missed events after Last-Event-ID and prepends retry directive',
          input: [
            [
              { id: 1, event: 'tick', data: { p: 10 } },
              { id: 2, event: 'tick', data: { p: 11 } }
            ],
            1,
            3000
          ],
          expected: {
            emittedCount: 1,
            droppedCount: 1,
            lastDispatchedId: 2,
            wireText: 'retry: 3000\n\nid: 2\nevent: tick\ndata: {"p":11}\n\n'
          }
        },
        {
          description: 'Safely splits multiline text data so each line carries a data: prefix',
          input: [[{ id: 5, data: 'line1\nline2' }], null, null],
          expected: {
            emittedCount: 1,
            droppedCount: 0,
            lastDispatchedId: 5,
            wireText: 'id: 5\ndata: line1\ndata: line2\n\n'
          }
        },
        {
          description: 'Handles up-to-date client cleanly when all events already delivered',
          input: [[{ id: 10, data: 'x' }], 10, null],
          expected: {
            emittedCount: 0,
            droppedCount: 1,
            lastDispatchedId: null,
            wireText: ''
          }
        }
      ]
    },
    {
      id: 'api-23',
      title: 'WebSocket Room Fanout & Slow-Consumer Backpressure Shedding',
      tier: 'Tier 3: GraphQL, WebSockets, SSE & Real-Time',
      difficulty: 'Hard',
      xp: 200,
      conceptExplanation: `
        <p>When broadcasting live market ticks across 50,000 WebSocket rooms, ONE client on sluggish 3G cellular accumulates megabytes inside Node's socket send buffer (<code>ws.bufferedAmount</code>). If you keep pushing unconditionally, Node.js V8 heap bloats until the whole server OOM-crashes—killing all 49,999 healthy traders!</p>
        <h4>Backpressure Policies by Message Criticality</h4>
        <ul>
          <li><strong>Non-Critical Ticks (<code>critical: false</code>):</strong> When a socket's buffered queue exceeds <code>maxSendBufferBytes</code>, safely <strong>shed (drop)</strong> the tick for that slow consumer—they'll catch the next quote cleanly!</li>
          <li><strong>Critical Fill/Order Events (<code>critical: true</code>):</strong> Never silently skip critical financial updates; if the consumer cannot drain within buffer limits, <strong>disconnect</strong> the slow socket so the client forces a fresh state snapshot reconnect!</li>
        </ul>
      `,
      mendixRosetta: {
        title: 'Mendix Equivalent: Unbounded Memory Session Queue vs Bounded Socket Shedding',
        explanation: 'Pushing server notifications into disconnected or slow client queues without caps causes Node/JVM OOM crashes under load. Checking bufferedAmount per subscriber lets gateways shed non-critical ticks or disconnect wedged sockets immediately.'
      },
      interviewQuestion: {
        targetFirms: 'Discord / Ably / Jane Street',
        question: 'How does one slow mobile client cause an Out-Of-Memory (OOM) crash in a WebSocket fanout server, and how do you protect healthy subscribers?',
        whatInterviewerExpects: 'Inspecting per-socket `ws.bufferedAmount` (or TCP writable highWaterMark), dropping/conflating non-critical deltas for lagging sockets, and force-closing critical-lagging consumers while avoiding cloning payload serialization per subscriber.',
        trapToAvoid: 'Saying "TCP slows down the fanout loop automatically"—blocking the fanout loop on one slow socket stalls delivery to every fast subscriber in the room!',
        modelAnswer: 'If a slow subscriber stops reading from TCP, its socket receive window hits 0 and Node buffers queued WebSocket messages in RAM (<code>socket.bufferedAmount</code> climbs indefinitely). Never block the broadcast loop or let queues grow unbounded: serialize the message Buffer <strong>once</strong> before the subscriber loop, inspect <code>conn.bufferedBytes</code> per subscriber, <strong>shed/conflate</strong> non-critical telemetry ticks when above threshold, and <strong>terminate</strong> the socket if critical state updates overflow its send buffer.'
      },
      beginnerGuide: `
        <h3>Protecting WebSocket Servers from Slow-Consumer OOM Crashes</h3>
              <p>Imagine broadcasting live stock prices to 10,000 connected traders in a room. 9,999 traders have fast fiber internet, while 1 trader is riding a subway on shaky 3G and stops reading TCP packets. If your Node.js loop keeps calling <code>ws.send(tick)</code> blindly, Node piles up gigabytes of unsent ticks inside that one socket’s memory buffer (<code>bufferedAmount</code>) until the entire Node process crashes—disconnecting all 9,999 healthy traders!</p>
              <h4>What Breaks in APIs Without It</h4>
              <ul>
                <li><strong>One Slow Client Kills Everyone:</strong> Unbounded per-socket send queues trigger V8 Out-Of-Memory crashes under high-frequency broadcasts.</li>
                <li><strong>Silent Financial State Desync:</strong> Dropping a <em>critical</em> order fill without disconnecting leaves the trader thinking their order never executed!</li>
              </ul>
              <h4>Step-by-Step Mental Model</h4>
              <ol>
                <li>Check socket liveness first: skip dead/closed sockets and remove them from the room (<code>deadDropped</code>).</li>
                <li>Inspect <code>conn.bufferedBytes</code> before writing: if below <code>maxSendBufferBytes</code>, deliver normally.</li>
                <li>If buffer is saturated and <code>message.critical === false</code> (market tick), <strong>shed (drop)</strong> the non-critical tick cleanly!</li>
                <li>If buffer is saturated and <code>message.critical === true</code> (order fill), <strong>disconnect</strong> the slow socket so the client forces a clean snapshot resync on reconnect!</li>
              </ol>
      `,
      mendixComparison: {
        inMendix: "Mendix server push plugins or unbounded session queues lack built-in per-socket TCP send-buffer introspection, meaning slow clients can stall background threads or pile up heap objects silently.",
        inFullStack: "In Node.js WebSocket servers, inspecting <code>ws.bufferedAmount</code> per subscriber lets you implement criticality-aware backpressure—shedding noisy telemetry ticks while forcefully resetting wedged critical sockets.",
        mentalBridge: "<code>ws.bufferedAmount</code> is your per-client traffic gauge: drop expendable price ticks when yellow, or pull the emergency plug on critical fills so the client cleanly re-syncs."
      },
      realtimeExample: {
        title: "Zero-Allocation Room Broadcast with Backpressure Shedding",
        scenario: "NexusTrade serializes each room tick once into a single Buffer and inspects ws.bufferedAmount per subscriber to protect healthy traders from slow mobile connections.",
        code: "// ws/room-fanout.ts\nconst MAX_BUFFER_BYTES = 256 * 1024; // 256KB ceiling per socket\n\nexport function broadcastRoomMessage(roomSockets: Set<any>, msg: { critical: boolean; payload: unknown }) {\n  // Serialize ONCE outside the loop instead of N JSON.stringify calls!\n  const wireFrame = JSON.stringify(msg.payload);\n\n  for (const ws of roomSockets) {\n    if (ws.readyState !== 1) {\n      roomSockets.delete(ws);\n      continue;\n    }\n    if (ws.bufferedAmount > MAX_BUFFER_BYTES) {\n      if (msg.critical) {\n        ws.close(1008, 'Slow consumer backpressure exceeded on critical event');\n        roomSockets.delete(ws);\n      }\n      // Non-critical tick: shed cleanly for this slow socket!\n      continue;\n    }\n    ws.send(wireFrame);\n  }\n}",
        walkthrough: "Serializing <code>wireFrame</code> once before the loop cuts CPU by orders of magnitude across thousands of subscribers, while <code>ws.bufferedAmount &gt; MAX_BUFFER_BYTES</code> isolates slow consumers without touching healthy peers."
      },
      interviewQuestions: [
        {
          "targetFirms": "Discord / Ably / Jane Street",
          "question": "How does one slow mobile client cause an Out-Of-Memory (OOM) crash in a WebSocket fanout server, and how do you protect healthy subscribers?",
          "whatInterviewerExpects": "Inspecting per-socket `ws.bufferedAmount` (or TCP writable highWaterMark), dropping/conflating non-critical deltas for lagging sockets, and force-closing critical-lagging consumers while avoiding cloning payload serialization per subscriber.",
          "trapToAvoid": "Saying \"TCP slows down the fanout loop automatically\"—blocking the fanout loop on one slow socket stalls delivery to every fast subscriber in the room!",
          "modelAnswer": "If a slow subscriber stops reading from TCP, its socket receive window hits 0 and Node buffers queued WebSocket messages in RAM (<code>socket.bufferedAmount</code> climbs indefinitely). Never block the broadcast loop or let queues grow unbounded: serialize the message Buffer <strong>once</strong> before the subscriber loop, inspect <code>conn.bufferedBytes</code> per subscriber, <strong>shed/conflate</strong> non-critical telemetry ticks when above threshold, and <strong>terminate</strong> the socket if critical state updates overflow its send buffer."
        },
        {
          "targetFirms": "Discord / Ably / Jane Street",
          "question": "Instead of dropping non-critical price ticks completely for a slow client, what is \"Message Conflation\" (Latest-Value Coalescing)?",
          "whatInterviewerExpects": "Keeping a single 1-slot \"latest tick per symbol\" map for the lagging socket and flushing only the newest price once the socket drains—delivering fresh prices at lower FPS without memory bloat!",
          "trapToAvoid": "Buffering an unbounded queue of every intermediate tick instead of overwriting the single latest slot.",
          "modelAnswer": "Conflation replaces queued stale ticks for the same key (e.g. <code>AAPL</code>) with only the latest snapshot while waiting for TCP drain. Memory stays O(number of symbols) per client, and once their 3G signal catches up, they immediately see the current price rather than 500 stale ticks."
        },
        {
          "targetFirms": "Cloudflare / Slack",
          "question": "Why must a high-fanout WebSocket server avoid calling <code>JSON.stringify()</code> inside the per-subscriber loop?",
          "whatInterviewerExpects": "Repeating serialization 10,000 times per tick saturates the single Node.js event loop thread and triggers heavy GC pauses; serialize once (ideally to a pre-encoded UTF-8 Buffer) and reuse across all sockets.",
          "trapToAvoid": "Saying Node sends sockets in parallel threads so loop CPU doesn’t matter.",
          "modelAnswer": "WebSocket fanout loops run on the single V8 main thread. Serializing the same JSON 10,000 times wastes 99.99% CPU and creates garbage-collection pressure; serializing once to a <code>Buffer</code> before looping keeps fanout linear and fast."
        }
      ],
      problemStatement: `
        <p>Implement <code>routeWebSocketRoomFanout(roomsMap, connections, message, maxSendBufferBytes)</code> with slow-consumer backpressure protection.</p>
        <ul>
          <li><code>roomsMap</code>: map <code>{ [topic]: string[] }</code> of subscribed connection IDs.</li>
          <li><code>connections</code>: map <code>{ [connId]: { bufferedBytes: number, alive: boolean } }</code>.</li>
          <li><code>message</code>: <code>{ topic: string, payloadBytes: number, critical?: boolean }</code>.</li>
          <li>Iterate subscribed IDs for <code>message.topic</code> in order:
            <ol>
              <li>If missing or <code>!conn.alive</code>: push ID to <code>deadDropped</code>.</li>
              <li>Else if <code>conn.bufferedBytes + message.payloadBytes &gt; maxSendBufferBytes</code>:
                <ul>
                  <li>If <code>message.critical</code> is truthy: push ID to <code>disconnectedSlowConsumers</code>.</li>
                  <li>Else: push ID to <code>shedFrameConnIds</code>.</li>
                </ul>
              </li>
              <li>Else: push ID to <code>deliveredConnIds</code> and record <code>updatedBuffers[id] = conn.bufferedBytes + message.payloadBytes</code>.</li>
            </ol>
          </li>
          <li>Return <code>{ deliveredConnIds, shedFrameConnIds, disconnectedSlowConsumers, deadDropped, updatedBuffers }</code>.</li>
        </ul>
        <pre><code>routeWebSocketRoomFanout(
  { 'BTC': ['c1', 'c2', 'c3'] },
  { c1: { bufferedBytes: 100, alive: true }, c2: { bufferedBytes: 950, alive: true }, c3: { bufferedBytes: 0, alive: false } },
  { topic: 'BTC', payloadBytes: 100, critical: false },
  1000
)</code></pre>
      `,
      functionName: 'routeWebSocketRoomFanout',
      starterCode: `/**
 * Routes a topic message across WebSocket subscribers with per-socket backpressure shedding.
 * @param {Record<string, string[]>} roomsMap
 * @param {Record<string, {bufferedBytes: number, alive: boolean}>} connections
 * @param {{topic: string, payloadBytes: number, critical?: boolean}} message
 * @param {number} maxSendBufferBytes
 * @returns {{deliveredConnIds: string[], shedFrameConnIds: string[], disconnectedSlowConsumers: string[], deadDropped: string[], updatedBuffers: Record<string, number>}}
 */
function routeWebSocketRoomFanout(roomsMap, connections, message, maxSendBufferBytes) {
  // Implement
}`,
      referenceSolution: `function routeWebSocketRoomFanout(roomsMap, connections, message, maxSendBufferBytes) {
  const subscribers = roomsMap[message.topic] || [];
  const deliveredConnIds = [];
  const shedFrameConnIds = [];
  const disconnectedSlowConsumers = [];
  const deadDropped = [];
  const updatedBuffers = {};

  for (let i = 0; i < subscribers.length; i++) {
    const connId = subscribers[i];
    const conn = connections[connId];
    if (!conn || !conn.alive) {
      deadDropped.push(connId);
      continue;
    }

    const projected = conn.bufferedBytes + message.payloadBytes;
    if (projected > maxSendBufferBytes) {
      if (message.critical) {
        disconnectedSlowConsumers.push(connId);
      } else {
        shedFrameConnIds.push(connId);
      }
      continue;
    }

    deliveredConnIds.push(connId);
    updatedBuffers[connId] = projected;
  }

  return {
    deliveredConnIds,
    shedFrameConnIds,
    disconnectedSlowConsumers,
    deadDropped,
    updatedBuffers
  };
}`,
      hints: [
        'Handle missing or dead subscribers before evaluating send-buffer capacity.',
        'When `bufferedBytes + payloadBytes > maxSendBufferBytes`, disconnect on `message.critical` vs shed frame on non-critical ticks.'
      ],
      tests: [
        {
          description: 'Delivers to healthy sockets, sheds slow socket on non-critical tick, and skips dead socket',
          input: [
            { BTC: ['c1', 'c2', 'c3'] },
            {
              c1: { bufferedBytes: 100, alive: true },
              c2: { bufferedBytes: 950, alive: true },
              c3: { bufferedBytes: 0, alive: false }
            },
            { topic: 'BTC', payloadBytes: 100, critical: false },
            1000
          ],
          expected: {
            deliveredConnIds: ['c1'],
            shedFrameConnIds: ['c2'],
            disconnectedSlowConsumers: [],
            deadDropped: ['c3'],
            updatedBuffers: { c1: 200 }
          }
        },
        {
          description: 'Force-disconnects lagging socket on critical financial fill event',
          input: [
            { ORDERS: ['traderA', 'traderB'] },
            {
              traderA: { bufferedBytes: 200, alive: true },
              traderB: { bufferedBytes: 980, alive: true }
            },
            { topic: 'ORDERS', payloadBytes: 50, critical: true },
            1000
          ],
          expected: {
            deliveredConnIds: ['traderA'],
            shedFrameConnIds: [],
            disconnectedSlowConsumers: ['traderB'],
            deadDropped: [],
            updatedBuffers: { traderA: 250 }
          }
        },
        {
          description: 'Returns empty classifications for unknown room topic',
          input: [{}, {}, { topic: 'UNKNOWN', payloadBytes: 50, critical: false }, 1000],
          expected: {
            deliveredConnIds: [],
            shedFrameConnIds: [],
            disconnectedSlowConsumers: [],
            deadDropped: [],
            updatedBuffers: {}
          }
        }
      ]
    },
    {
      id: 'api-24',
      title: 'WebSocket Heartbeat Ping/Pong & Zombie Socket Reaper',
      tier: 'Tier 3: GraphQL, WebSockets, SSE & Real-Time',
      difficulty: 'Hard',
      xp: 200,
      conceptExplanation: `
        <p>When a laptop lid slams shut or mobile Wi-Fi drops, TCP never sends a <code>FIN</code> packet—leaving silent <strong>half-open zombie WebSocket connections</strong> pinning file descriptors and user session state in server RAM forever!</p>
        <h4>Deterministic Ping/Pong Sweeper</h4>
        <ul>
          <li>Periodically sweep connected sockets every <code>pingIntervalMs</code>.</li>
          <li>Any socket with recent pong traffic (<code>nowMs - lastPongMs &lt; pingIntervalMs</code>) stays <code>ACTIVE</code> with <code>missedPings = 0</code>.</li>
          <li>Silent sockets increment <code>missedPings</code> and receive a control <code>PING</code> frame—until exceeding <code>maxMissedPongs</code>, where the reaper calls <code>socket.terminate()</code> immediately!</li>
        </ul>
      `,
      mendixRosetta: {
        title: 'Mendix Equivalent: Session Timeout Sweeper vs WebSocket Ping/Pong Liveness',
        explanation: 'Mendix evicts idle HTTP sessions via database cookie timestamps. Persistent WebSocket servers proactively probe idle TCP sockets with control PING frames and terminate unacknowledged half-open connections.'
      },
      interviewQuestion: {
        targetFirms: 'Slack / Discord / Pusher',
        question: 'Why doesn’t TCP keepalive alone clean up dead WebSocket clients fast enough, and how do you avoid a "Thundering Herd Reconnect Storm" when 100k WebSockets drop simultaneously?',
        whatInterviewerExpects: 'Half-open TCP connections don’t fire `close` events for minutes/hours; application Ping/Pong reaper closes dead FDs promptly, while clients MUST use Exponential Backoff + Full Jitter before reconnecting.',
        trapToAvoid: 'Reconnecting immediately (`setTimeout(connect, 1000)`) across all clients after a load-balancer restart—synchronized retries DDoS the auth + TLS handshake tier!',
        modelAnswer: 'Default OS TCP keepalives often wait ~2 hours before probing dead peers, letting silent zombie sockets exhaust server memory and room presence accuracy. A lightweight Node timer sends RFC 6455 <code>PING</code> frames every ~25s and terminates sockets failing N consecutive <code>PONG</code> checks. Equally critical on the client side: add randomized <strong>Full Jitter + Exponential Backoff</strong> on reconnect so a server deploy or network blip spreads 100,000 TLS handshakes smoothly instead of crashing login pods.'
      },
      beginnerGuide: `
        <h3>Detecting Dead Connections with Ping/Pong Heartbeats</h3>
              <p>If a trader slams their laptop shut or drives into a tunnel, their device never sends a polite TCP disconnect packet. Your server still thinks the WebSocket is open! Over hours, thousands of these silent <strong>half-open zombie sockets</strong> leak memory, hold database/Redis subscriptions open, and show offline users as "Online".</p>
              <h4>What Breaks in APIs Without It</h4>
              <ul>
                <li><strong>File Descriptor &amp; RAM Leaks:</strong> Default OS TCP keepalives often wait ~2 hours before noticing dead peers—far too slow for real-time apps.</li>
                <li><strong>Thundering Herd Reconnect Storms:</strong> If an edge load balancer restarts and 100,000 clients reconnect at the exact same second (<code>setTimeout(connect, 1000)</code>), they DDoS your own login/auth servers!</li>
              </ul>
              <h4>Step-by-Step Mental Model</h4>
              <ol>
                <li>Run a deterministic heartbeat sweep every <code>pingIntervalMs</code> (e.g. 25 seconds).</li>
                <li>If <code>nowMs - s.lastPongMs &lt; pingIntervalMs</code>, the client spoke recently: reset <code>missedPings = 0</code> and keep active.</li>
                <li>Otherwise increment <code>missedPings</code>: if <code>missedPings &gt; maxMissedPongs</code>, terminate the zombie socket immediately; else send a lightweight RFC 6455 <code>PING</code> frame.</li>
              </ol>
      `,
      mendixComparison: {
        inMendix: "Mendix evicts idle HTTP user sessions via a periodic database session-timeout cleaner, which takes minutes and relies on HTTP inactivity.",
        inFullStack: "In Node.js WebSocket clusters, an in-memory interval sends 2-byte RFC 6455 <code>PING</code> control frames every 20–30s and calls <code>ws.terminate()</code> on unacknowledged zombies while clients use randomized jitter backoff.",
        mentalBridge: "Ping/Pong sweeps are an ultra-lightweight in-memory liveness check replacing Mendix’s coarse database session timeout sweeper."
      },
      realtimeExample: {
        title: "WebSocket Heartbeat Reaper + Client Full-Jitter Backoff",
        scenario: "NexusTrade sweeps idle sockets every 25s on the server and pairs it with randomized Full-Jitter exponential backoff on the React client to prevent reconnect storms.",
        code: "// server/ws-heartbeat.ts\nexport function startHeartbeatReaper(wss: any) {\n  const timer = setInterval(() => {\n    for (const ws of wss.clients) {\n      if (ws.isAlive === false) {\n        ws.terminate(); // Hard-close TCP FD immediately!\n        continue;\n      }\n      ws.isAlive = false;\n      ws.ping(); // Browser/RFC6455 client auto-replies PONG automatically\n    }\n  }, 25_000);\n\n  wss.on('close', () => clearInterval(timer));\n}\n\n// client/ws-reconnect.ts — prevents 100k thundering herd!\nexport function nextReconnectDelayMs(attempt: number, baseMs = 500, capMs = 30_000) {\n  const exp = Math.min(capMs, baseMs * Math.pow(2, attempt));\n  return Math.floor(Math.random() * exp); // Full Jitter spreads reconnects smoothly\n}",
        walkthrough: "On each <code>pong</code> event, the server sets <code>ws.isAlive = true</code>. Any socket missing a full 25s sweep gets hard-terminated via <code>ws.terminate()</code> (not graceful <code>close()</code>, which would hang waiting for a dead peer), while clients jitter their reconnect delays randomly."
      },
      interviewQuestions: [
        {
          "targetFirms": "Slack / Discord / Pusher",
          "question": "Why doesn’t TCP keepalive alone clean up dead WebSocket clients fast enough, and how do you avoid a \"Thundering Herd Reconnect Storm\" when 100k WebSockets drop simultaneously?",
          "whatInterviewerExpects": "Half-open TCP connections don’t fire `close` events for minutes/hours; application Ping/Pong reaper closes dead FDs promptly, while clients MUST use Exponential Backoff + Full Jitter before reconnecting.",
          "trapToAvoid": "Reconnecting immediately (`setTimeout(connect, 1000)`) across all clients after a load-balancer restart—synchronized retries DDoS the auth + TLS handshake tier!",
          "modelAnswer": "Default OS TCP keepalives often wait ~2 hours before probing dead peers, letting silent zombie sockets exhaust server memory and room presence accuracy. A lightweight Node timer sends RFC 6455 <code>PING</code> frames every ~25s and terminates sockets failing N consecutive <code>PONG</code> checks. Equally critical on the client side: add randomized <strong>Full Jitter + Exponential Backoff</strong> on reconnect so a server deploy or network blip spreads 100,000 TLS handshakes smoothly instead of crashing login pods."
        },
        {
          "targetFirms": "Slack / Discord / Pusher",
          "question": "Why does the server call <code>ws.terminate()</code> instead of <code>ws.close()</code> when reaping a zombie socket?",
          "whatInterviewerExpects": "<code>ws.close()</code> sends a Close frame and waits up to 30s for the dead client’s Close acknowledgment; <code>ws.terminate()</code> destroys the underlying OS socket file descriptor immediately.",
          "trapToAvoid": "Calling <code>ws.close()</code> on an unreachable half-open socket—it keeps the FD hanging until handshake timeout!",
          "modelAnswer": "A graceful <code>ws.close()</code> waits for a Close handshake reply from a peer that has already vanished off the network. Calling <code>ws.terminate()</code> immediately destroys the underlying TCP socket and frees file descriptors and room listeners right away."
        },
        {
          "targetFirms": "AWS / Cloudflare",
          "question": "Compare \"Equal Jitter\" vs \"Full Jitter\" (<code>random(0, min(cap, base * 2^n))</code>) during mass WebSocket reconnection storms.",
          "whatInterviewerExpects": "Full Jitter spreads retry load completely down to 0ms..cap maximizing desynchronization (per AWS Architecture Blog benchmarks), whereas Equal Jitter guarantees at least half the exponential wait.",
          "trapToAvoid": "Using fixed backoff without randomness—even exponential backoff causes synchronized retry waves if 100k sockets dropped together!",
          "modelAnswer": "Without randomness, 100,000 disconnected clients all sleep 1s, then 2s, then 4s in lockstep waves. AWS simulations show Full Jitter (<code>random(0, min(cap, base * 2^attempt))</code>) achieves the lowest total server spike work and fastest cluster recovery."
        }
      ],
      problemStatement: `
        <p>Implement <code>manageHeartbeatPresence(sockets, nowMs, pingIntervalMs, maxMissedPongs)</code> for one heartbeat sweep tick.</p>
        <ul>
          <li><code>sockets</code>: array of <code>{ id: string, lastPongMs: number, missedPings: number }</code>.</li>
          <li>For each socket:
            <ol>
              <li>If <code>nowMs - s.lastPongMs &lt; pingIntervalMs</code>: healthy! Keep in <code>activeSockets</code> as <code>{ id: s.id, missedPings: 0, action: 'NONE' }</code>.</li>
              <li>Else increment <code>nextMissed = s.missedPings + 1</code>:
                <ul>
                  <li>If <code>nextMissed &gt; maxMissedPongs</code>: reap socket! Push <code>s.id</code> to <code>reapedIds</code>.</li>
                  <li>Else: push <code>s.id</code> to <code>pingIds</code> and keep in <code>activeSockets</code> as <code>{ id: s.id, missedPings: nextMissed, action: 'SEND_PING' }</code>.</li>
                </ul>
              </li>
            </ol>
          </li>
          <li>Return <code>{ activeSockets, pingIds, reapedIds }</code>.</li>
        </ul>
        <pre><code>manageHeartbeatPresence([
  { id: 's1', lastPongMs: 9500, missedPings: 0 },
  { id: 's2', lastPongMs: 0, missedPings: 1 },
  { id: 's3', lastPongMs: 0, missedPings: 2 }
], 15000, 10000, 2)</code></pre>
      `,
      functionName: 'manageHeartbeatPresence',
      starterCode: `/**
 * Executes one WebSocket Ping/Pong sweep cycle to probe silent clients and reap zombies.
 * @param {Array<{id: string, lastPongMs: number, missedPings: number}>} sockets
 * @param {number} nowMs
 * @param {number} pingIntervalMs
 * @param {number} maxMissedPongs
 * @returns {{activeSockets: Array<{id: string, missedPings: number, action: string}>, pingIds: string[], reapedIds: string[]}}
 */
function manageHeartbeatPresence(sockets, nowMs, pingIntervalMs, maxMissedPongs) {
  // Implement
}`,
      referenceSolution: `function manageHeartbeatPresence(sockets, nowMs, pingIntervalMs, maxMissedPongs) {
  const activeSockets = [];
  const pingIds = [];
  const reapedIds = [];

  for (let i = 0; i < sockets.length; i++) {
    const s = sockets[i];
    if (nowMs - s.lastPongMs < pingIntervalMs) {
      activeSockets.push({ id: s.id, missedPings: 0, action: 'NONE' });
    } else {
      const nextMissed = s.missedPings + 1;
      if (nextMissed > maxMissedPongs) {
        reapedIds.push(s.id);
      } else {
        pingIds.push(s.id);
        activeSockets.push({ id: s.id, missedPings: nextMissed, action: 'SEND_PING' });
      }
    }
  }

  return { activeSockets, pingIds, reapedIds };
}`,
      hints: [
        'Reset `missedPings` to `0` whenever `nowMs - s.lastPongMs < pingIntervalMs`.',
        'Increment `missedPings + 1` on silent sockets and terminate once it exceeds `maxMissedPongs`.'
      ],
      tests: [
        {
          description: 'Resets fresh socket, pings idle socket, and terminates socket exceeding maxMissedPongs',
          input: [
            [
              { id: 's1', lastPongMs: 9500, missedPings: 1 },
              { id: 's2', lastPongMs: 0, missedPings: 1 },
              { id: 's3', lastPongMs: 0, missedPings: 2 }
            ],
            15000,
            10000,
            2
          ],
          expected: {
            activeSockets: [
              { id: 's1', missedPings: 0, action: 'NONE' },
              { id: 's2', missedPings: 2, action: 'SEND_PING' }
            ],
            pingIds: ['s2'],
            reapedIds: ['s3']
          }
        },
        {
          description: 'Treats boundary exact interval elapsed as silent requiring PING probe',
          input: [[{ id: 'a', lastPongMs: 0, missedPings: 0 }], 10000, 10000, 1],
          expected: {
            activeSockets: [{ id: 'a', missedPings: 1, action: 'SEND_PING' }],
            pingIds: ['a'],
            reapedIds: []
          }
        },
        {
          description: 'Handles empty active connection table cleanly',
          input: [[], 50000, 10000, 2],
          expected: { activeSockets: [], pingIds: [], reapedIds: [] }
        }
      ]
    },
    {
      id: 'api-25',
      title: 'BFF Scatter-Gather Partial Degradation & Fan-In',
      tier: 'Tier 3: GraphQL, WebSockets, SSE & Real-Time',
      difficulty: 'Hard',
      xp: 200,
      conceptExplanation: `
        <p>A <strong>Backend-for-Frontend (BFF)</strong> dashboard aggregates 5 downstream microservices in parallel (User Balance, Open Orders, News Feed, AI Sentiment, Watchlist). Using naive <code>Promise.all()</code> means a timeout in non-critical AI Sentiment crashes the entire trading screen with <code>500 Error</code>!</p>
        <h4>Critical vs Degradable Fan-In</h4>
        <ul>
          <li>Execute parallel upstream calls bounded by a shared <code>AbortSignal.timeout(deadlineMs)</code> using <code>Promise.allSettled()</code> semantics.</li>
          <li><strong>Critical Dependencies</strong> (<code>critical: true</code>, e.g. <code>balance</code>): any failure or deadline breach aborts the page with <strong><code>502 Bad Gateway</code></strong>.</li>
          <li><strong>Degradable Dependencies</strong> (<code>critical: false</code>, e.g. <code>news</code>): swap in a pre-configured safe <code>fallback</code> while marking <code>degraded: true</code> so users still trade seamlessly!</li>
        </ul>
      `,
      mendixRosetta: {
        title: 'Mendix Equivalent: Microflow Sub-Call Error Handling vs BFF Scatter-Gather',
        explanation: 'Calling 5 REST services sequentially in Mendix sums their latencies (5x slower) and breaks the page unless every call has custom Error-Continue handlers. A Node/Next.js BFF fans out concurrently under one AbortController budget with per-widget fallbacks.'
      },
      interviewQuestion: {
        targetFirms: 'Netflix / SoundCloud / LinkedIn',
        question: 'Compare `Promise.all` vs `Promise.allSettled` + `AbortSignal.timeout` inside a Node BFF aggregator—why doesn’t `Promise.race([fetch, timeout])` actually cancel the wasted socket work?',
        whatInterviewerExpects: '`Promise.all` fails fast on any non-critical rejection; `Promise.race` ignores the slow promise after timeout leaving sockets open leaking memory/FD; passing `AbortSignal.timeout(ms)` physically aborts downstream HTTP/fetch sockets cleanly while `allSettled` merges critical vs degradable sections.',
        trapToAvoid: 'Swallowing failures on CRITICAL slices like portfolio balances with `fallback: 0`—showing \$0 balance during a DB blip triggers user panic!',
        modelAnswer: 'In a BFF aggregator, wrap downstream calls with <code>Promise.allSettled()</code> and pass a unified <code>AbortSignal.timeout(deadlineMs)</code> to every underlying <code>fetch</code> / HTTP client. Unlike <code>Promise.race</code>, <code>AbortSignal</code> actively tears down timed-out upstream sockets so Node doesn’t leak connections under latency spikes. Then evaluate settled results by business criticality: fail with <code>502</code> if any <code>critical</code> service fails (never mask missing financial balances as <code>0</code>!), while substituting graceful fallbacks for non-critical enrichments like news or recommendations.'
      },
      beginnerGuide: `
        <h3>Degrading Gracefully When One Microservice Fails</h3>
              <p>Your NexusTrade home screen fetches 5 backend services in parallel: Account Balance, Open Orders, Market News, AI Sentiment, and Watchlist. If you wrap all 5 in <code>Promise.all()</code>, a slow or crashing AI Sentiment service crashes the <strong>entire page with 500 Error</strong>—stopping traders from managing live money just because a news sidebar hiccuped!</p>
              <h4>What Breaks in APIs Without It</h4>
              <ul>
                <li><strong>Fragile All-or-Nothing Pages:</strong> Non-essential widgets knock out core financial screens.</li>
                <li><strong>Leaked Sockets with <code>Promise.race</code>:</strong> Timing out via <code>Promise.race([fetch(), timeout])</code> abandons the slow HTTP socket open in the background instead of aborting it!</li>
                <li><strong>Dangerous Zero Fallbacks on Critical Data:</strong> Replacing a failed Account Balance call with <code>{ balance: 0 }</code> terrifies users!</li>
              </ul>
              <h4>Step-by-Step Mental Model</h4>
              <ol>
                <li>Run parallel downstream calls under one shared <code>AbortSignal.timeout(deadlineMs)</code> using <code>Promise.allSettled()</code> semantics.</li>
                <li>Classify every dependency as <code>critical: true</code> (e.g. balances, orders) or <code>critical: false</code> (e.g. news, recommendations).</li>
                <li>If ANY critical call fails or exceeds <code>deadlineMs</code>, fail cleanly with <code>502 Bad Gateway</code>.</li>
                <li>If a non-critical call fails or times out, substitute its safe <code>fallback</code>, record it in <code>degradedKeys</code>, and return <code>200 OK</code> with <code>degraded: true</code>!</li>
              </ol>
      `,
      mendixComparison: {
        inMendix: "Calling 5 Consumed REST services sequentially in a Microflow adds all 5 latencies together, and any unhandled exception aborts the entire flow unless each call has custom Error-Continue wiring.",
        inFullStack: "In a Next.js 15 / Node BFF, <code>Promise.allSettled()</code> + <code>AbortSignal.timeout()</code> runs all 5 concurrently in max(latencies) time, aborting timed-out sockets cleanly and degrading only non-critical UI slices.",
        mentalBridge: "A BFF scatter-gather aggregator is parallelized Mendix Consumed REST orchestration with built-in per-widget fallback circuits."
      },
      realtimeExample: {
        title: "Next.js 15 BFF Dashboard Aggregator with AbortSignal & Partial Degradation",
        scenario: "NexusTrade’s dashboard BFF fetches critical portfolio balances alongside optional market news under a strict 1200ms deadline, returning partial degraded payloads when news lags.",
        code: "// app/api/v1/dashboard/route.ts\nexport async function GET() {\n  const signal = AbortSignal.timeout(1200);\n  const [balanceRes, newsRes] = await Promise.allSettled([\n    fetch('http://ledger-svc/balance', { signal }).then(r => { if (!r.ok) throw new Error('502'); return r.json(); }),\n    fetch('http://news-svc/headlines', { signal }).then(r => { if (!r.ok) throw new Error('502'); return r.json(); })\n  ]);\n\n  // Critical slice: NEVER mask missing financial balance as $0!\n  if (balanceRes.status === 'rejected') {\n    return Response.json({ error: 'Core ledger unavailable' }, { status: 502 });\n  }\n\n  const newsDegraded = newsRes.status === 'rejected';\n  return Response.json({\n    balance: balanceRes.value,\n    news: newsDegraded ? [] : newsRes.value,\n    degraded: newsDegraded,\n    degradedKeys: newsDegraded ? ['news'] : []\n  });\n}",
        walkthrough: "Sharing <code>AbortSignal.timeout(1200)</code> aborts slow upstream TCP sockets cleanly at 1200ms. Failing <code>balanceRes</code> aborts with <code>502</code> so traders never see fake zeros, while failing <code>newsRes</code> gracefully returns <code>[]</code> with <code>degraded: true</code>."
      },
      interviewQuestions: [
        {
          "targetFirms": "Netflix / SoundCloud / LinkedIn",
          "question": "Compare `Promise.all` vs `Promise.allSettled` + `AbortSignal.timeout` inside a Node BFF aggregator—why doesn’t `Promise.race([fetch, timeout])` actually cancel the wasted socket work?",
          "whatInterviewerExpects": "`Promise.all` fails fast on any non-critical rejection; `Promise.race` ignores the slow promise after timeout leaving sockets open leaking memory/FD; passing `AbortSignal.timeout(ms)` physically aborts downstream HTTP/fetch sockets cleanly while `allSettled` merges critical vs degradable sections.",
          "trapToAvoid": "Swallowing failures on CRITICAL slices like portfolio balances with `fallback: 0`—showing $0 balance during a DB blip triggers user panic!",
          "modelAnswer": "In a BFF aggregator, wrap downstream calls with <code>Promise.allSettled()</code> and pass a unified <code>AbortSignal.timeout(deadlineMs)</code> to every underlying <code>fetch</code> / HTTP client. Unlike <code>Promise.race</code>, <code>AbortSignal</code> actively tears down timed-out upstream sockets so Node doesn’t leak connections under latency spikes. Then evaluate settled results by business criticality: fail with <code>502</code> if any <code>critical</code> service fails (never mask missing financial balances as <code>0</code>!), while substituting graceful fallbacks for non-critical enrichments like news or recommendations."
        },
        {
          "targetFirms": "Netflix / SoundCloud / LinkedIn",
          "question": "In a React/Next.js 15 app, when should you use a BFF scatter-gather route versus React Server Component <code>&lt;Suspense&gt;</code> streaming?",
          "whatInterviewerExpects": "BFF scatter-gather gives one JSON payload for mobile apps/non-React clients and enforces a single deadline; Next.js <code>&lt;Suspense&gt;</code> streaming lets the fast balance table render immediately at 40ms while the slower news panel streams in at 400ms without waiting for the slowest widget!",
          "trapToAvoid": "Saying scatter-gather is always faster—scatter-gather still waits for the slowest non-timed-out service before sending JSON!",
          "modelAnswer": "Use a BFF scatter-gather endpoint when serving mobile/third-party JSON clients or aggregating tightly coupled data. Inside Next.js 15 web pages, splitting critical and optional widgets into separate async Server Components wrapped in <code>&lt;Suspense&gt;</code> lets the fast critical portfolio render immediately without waiting for slow secondary panels."
        },
        {
          "targetFirms": "Amazon / Uber",
          "question": "Why should your BFF also pass a small client-side warning flag (like <code>degraded: true</code>) when falling back on non-critical slices?",
          "whatInterviewerExpects": "Lets the UI show a subtle \"Live news temporarily unavailable\" banner (avoiding user confusion or false confidence) and helps telemetry track partial degradation rates.",
          "trapToAvoid": "Silently returning empty arrays with zero observability or UI signal.",
          "modelAnswer": "Marking <code>degraded: true</code> and <code>degradedKeys</code> allows the frontend to render an honest non-blocking banner (\"Market news unavailable\") instead of letting users assume no news exists, while emitting accurate partial-degradation metrics."
        }
      ],
      problemStatement: `
        <p>Implement <code>composeBffAggregation(calls, deadlineMs)</code> to merge scatter-gather BFF responses by criticality and timeout budget.</p>
        <ul>
          <li><code>calls</code>: array of <code>{ key: string, critical: boolean, ok: boolean, durationMs: number, data: any, fallback: any }</code>.</li>
          <li>A call succeeds iff <code>call.ok === true &amp;&amp; call.durationMs &lt;= deadlineMs</code>.</li>
          <li>Check all calls:
            <ul>
              <li>Any failed call with <code>critical === true</code> goes into <code>failedCriticalKeys</code>.</li>
              <li>Any failed call with <code>critical === false</code> goes into <code>degradedKeys</code> (using <code>call.fallback</code>).</li>
            </ul>
          </li>
          <li>If <code>failedCriticalKeys.length &gt; 0</code>: return <code>{ status: 502, degraded: false, degradedKeys, failedCriticalKeys, payload: null }</code>.</li>
          <li>Otherwise: build <code>payload</code> mapping each <code>call.key</code> to <code>call.data</code> (on success) or <code>call.fallback</code> (on non-critical failure), and return <code>{ status: 200, degraded: degradedKeys.length &gt; 0, degradedKeys, failedCriticalKeys: [], payload }</code>.</li>
        </ul>
        <pre><code>composeBffAggregation([
  { key: 'balance', critical: true, ok: true, durationMs: 30, data: 5000, fallback: null },
  { key: 'news', critical: false, ok: true, durationMs: 600, data: ['up'], fallback: [] }
], 300)
// => { status: 200, degraded: true, degradedKeys: ['news'], failedCriticalKeys: [], payload: { balance: 5000, news: [] } }</code></pre>
      `,
      functionName: 'composeBffAggregation',
      starterCode: `/**
 * Aggregates parallel BFF scatter-gather calls enforcing timeout deadlines and graceful degradation.
 * @param {Array<{key: string, critical: boolean, ok: boolean, durationMs: number, data: *, fallback: *}>} calls
 * @param {number} deadlineMs
 * @returns {{status: number, degraded: boolean, degradedKeys: string[], failedCriticalKeys: string[], payload: Record<string, *>|null}}
 */
function composeBffAggregation(calls, deadlineMs) {
  // Implement
}`,
      referenceSolution: `function composeBffAggregation(calls, deadlineMs) {
  const failedCriticalKeys = [];
  const degradedKeys = [];
  const payload = {};

  for (let i = 0; i < calls.length; i++) {
    const c = calls[i];
    const succeeded = c.ok === true && c.durationMs <= deadlineMs;
    if (succeeded) {
      payload[c.key] = c.data;
    } else if (c.critical) {
      failedCriticalKeys.push(c.key);
    } else {
      degradedKeys.push(c.key);
      payload[c.key] = c.fallback;
    }
  }

  if (failedCriticalKeys.length > 0) {
    return {
      status: 502,
      degraded: false,
      degradedKeys,
      failedCriticalKeys,
      payload: null
    };
  }

  return {
    status: 200,
    degraded: degradedKeys.length > 0,
    degradedKeys,
    failedCriticalKeys: [],
    payload
  };
}`,
      hints: [
        'Treat `call.durationMs > deadlineMs` as a timeout failure even if `call.ok === true`.',
        'Return `status: 502` with `payload: null` whenever any `critical` dependency fails.'
      ],
      tests: [
        {
          description: 'Degrades gracefully with fallback when non-critical service breaches deadlineMs',
          input: [
            [
              { key: 'balance', critical: true, ok: true, durationMs: 40, data: { cash: 5000 }, fallback: null },
              { key: 'news', critical: false, ok: true, durationMs: 450, data: ['Headline'], fallback: [] }
            ],
            300
          ],
          expected: {
            status: 200,
            degraded: true,
            degradedKeys: ['news'],
            failedCriticalKeys: [],
            payload: { balance: { cash: 5000 }, news: [] }
          }
        },
        {
          description: 'Fails entire BFF call with 502 when critical ledger service errors',
          input: [
            [
              { key: 'balance', critical: true, ok: false, durationMs: 25, data: null, fallback: null },
              { key: 'news', critical: false, ok: true, durationMs: 50, data: ['OK'], fallback: [] }
            ],
            300
          ],
          expected: {
            status: 502,
            degraded: false,
            degradedKeys: [],
            failedCriticalKeys: ['balance'],
            payload: null
          }
        },
        {
          description: 'Returns clean non-degraded 200 when all slices succeed within budget',
          input: [
            [
              { key: 'balance', critical: true, ok: true, durationMs: 300, data: 100, fallback: null }
            ],
            300
          ],
          expected: {
            status: 200,
            degraded: false,
            degradedKeys: [],
            failedCriticalKeys: [],
            payload: { balance: 100 }
          }
        }
      ]
    },
    {
      id: 'api-26',
      title: 'gRPC Deadline Propagation & Idempotent Retry Matrix',
      tier: 'Tier 3: GraphQL, WebSockets, SSE & Real-Time',
      difficulty: 'Hard',
      xp: 200,
      conceptExplanation: `
        <p>Inside microservice meshes communicating over <strong>gRPC (Protobuf over HTTP/2)</strong>, blind automatic retries cause devastating <strong>Metastable Retry Storms</strong>: when Service C hits 90% latency, Services A and B retry 3x each—amplifying traffic by 9x and knocking the cluster offline!</p>
        <h4>Google SRE gRPC Retry Rules</h4>
        <ul>
          <li><strong>Status Code Filtering:</strong> Retry ONLY transient codes (<code>UNAVAILABLE</code>, <code>ABORTED</code>, <code>RESOURCE_EXHAUSTED</code>). NEVER blindly retry <code>DEADLINE_EXCEEDED</code> (the caller’s deadline budget is already burned!) or <code>INVALID_ARGUMENT</code>!</li>
          <li><strong>Idempotency & Budget Guard:</strong> Only retry safe/idempotent RPCs, honor <code>maxAttempts</code>, and verify remaining <code>grpc-timeout</code> still exceeds backoff + minimum upstream execution time!</li>
        </ul>
      `,
      mendixRosetta: {
        title: 'Mendix Equivalent: Microflow Call Retry Loop vs Deadline-Aware gRPC Policy',
        explanation: 'Adding naive retries inside Mendix REST/SOAP integrations keeps hammering dead upstreams long after the user gave up. gRPC propagates a single global grpc-timeout budget downstream and suppresses retries automatically when remaining budget runs thin.'
      },
      interviewQuestion: {
        targetFirms: 'Google / Uber / Stripe',
        question: 'Why does Google SRE explicitly warn against retrying `DEADLINE_EXCEEDED`, and how do Token-Bucket Retry Budgets stop cascading collapse?',
        whatInterviewerExpects: '`DEADLINE_EXCEEDED` indicates downstream saturation and an already-expired time budget—retrying amplifies load 3x–10x; retry budgets cap retries to e.g. <= 10% of active successful traffic so failing services can recover.',
        trapToAvoid: 'Saying every 5xx / non-OK gRPC status should always be retried—retrying `INVALID_ARGUMENT`, `PERMISSION_DENIED`, or `DEADLINE_EXCEEDED` wastes CPU and causes outage cascades.',
        modelAnswer: 'Retrying <code>DEADLINE_EXCEEDED</code> is an anti-pattern because an upstream already took the full time budget (often because queues are saturated); immediately re-sending the request multiplies load during overload. Instead, configure Envoy/gRPC retry policies strictly on transient codes like <code>UNAVAILABLE</code> or <code>ABORTED</code> for idempotent RPCs only, subtract backoff from the propagated <code>grpc-timeout</code> remaining deadline before re-sending, and enforce a server-wide <strong>Retry Budget</strong> capping retries at ~10% of normal request volume.'
      },
      beginnerGuide: `
        <h3>Preventing Retry Storms in Microservices with gRPC Deadlines</h3>
              <p>When Service B gets slow because its database is 95% busy, naive retry loops in Service A ("if error, retry 3 times immediately!") suddenly send <strong>3x traffic</strong> into Service B—pushing it from slow to completely dead! That cascading collapse is a <strong>Metastable Retry Storm</strong>.</p>
              <h4>What Breaks in APIs Without It</h4>
              <ul>
                <li><strong>Retrying Non-Retryable Codes:</strong> Retrying <code>INVALID_ARGUMENT</code> or <code>PERMISSION_DENIED</code> always fails identically; retrying <code>DEADLINE_EXCEEDED</code> pours gasoline on an overloaded upstream!</li>
                <li><strong>Double-Charging on Non-Idempotent Retries:</strong> Retrying a timed-out <code>PlaceOrder</code> RPC without idempotency creates two trades!</li>
              </ul>
              <h4>Step-by-Step Mental Model</h4>
              <ol>
                <li>Check status code eligibility: retry ONLY transient codes (<code>UNAVAILABLE</code>, <code>ABORTED</code>, <code>RESOURCE_EXHAUSTED</code>)—never <code>DEADLINE_EXCEEDED</code> or 4xx equivalents.</li>
                <li>Verify <code>isIdempotentMethod</code> (safe read or idempotency-keyed write) and <code>attemptNumber &lt; maxAttempts</code>.</li>
                <li>Verify remaining <code>grpc-timeout</code> budget after backoff still exceeds <code>minUpstreamBudgetMs</code>—if not, abort immediately instead of starting a doomed retry!</li>
              </ol>
      `,
      mendixComparison: {
        inMendix: "Adding a manual retry counter loop around a Mendix Consumed REST call often retries blindly on every exception (including 400s and timeouts) without tracking remaining caller budget.",
        inFullStack: "In gRPC and Envoy service meshes, retries obey strict status allowlists, idempotency flags, backoff + jitter, global retry budgets (~10%), and shrinking <code>grpc-timeout</code> propagation.",
        mentalBridge: "Deadline-aware gRPC retry policies upgrade Mendix’s simple \"loop 3 times on error\" into a cluster-safe circuit that refuses to retry doomed or non-idempotent calls."
      },
      realtimeExample: {
        title: "gRPC Client Interceptor Propagating Deadlines & Filtering Retries",
        scenario: "NexusTrade’s Order Gateway talks to the Risk Engine over gRPC, strictly propagating remaining deadline headers and refusing retries on DEADLINE_EXCEEDED or non-idempotent mutations.",
        code: "// lib/grpc/retry-policy.ts\nconst RETRYABLE_CODES = new Set(['UNAVAILABLE', 'ABORTED', 'RESOURCE_EXHAUSTED']);\n\nexport async function callWithGrpcBudget<T>(\n  rpc: (deadlineMs: number) => Promise<T>,\n  opts: { isIdempotent: boolean; totalBudgetMs: number; maxAttempts: number }\n): Promise<T> {\n  const startedAt = Date.now();\n  for (let attempt = 1; attempt <= opts.maxAttempts; attempt++) {\n    const remaining = opts.totalBudgetMs - (Date.now() - startedAt);\n    if (remaining <= 50) throw new Error('DEADLINE_EXCEEDED_LOCALLY');\n\n    try {\n      return await rpc(remaining);\n    } catch (err: any) {\n      const backoff = Math.min(200, 25 * Math.pow(2, attempt - 1));\n      const postBackoff = opts.totalBudgetMs - (Date.now() - startedAt) - backoff;\n      const canRetry = opts.isIdempotent && RETRYABLE_CODES.has(err.code) && attempt < opts.maxAttempts && postBackoff >= 50;\n      if (!canRetry) throw err;\n      await new Promise(r => setTimeout(r, backoff));\n    }\n  }\n  throw new Error('UNREACHABLE');\n}",
        walkthrough: "Notice how every retry attempt recomputes <code>remaining</code> wall-clock budget and checks <code>postBackoff &gt;= 50</code> before sleeping, guaranteeing retries stop dead the instant the caller’s timeout budget gets too thin."
      },
      interviewQuestions: [
        {
          "targetFirms": "Google / Uber / Stripe",
          "question": "Why does Google SRE explicitly warn against retrying `DEADLINE_EXCEEDED`, and how do Token-Bucket Retry Budgets stop cascading collapse?",
          "whatInterviewerExpects": "`DEADLINE_EXCEEDED` indicates downstream saturation and an already-expired time budget—retrying amplifies load 3x–10x; retry budgets cap retries to e.g. <= 10% of active successful traffic so failing services can recover.",
          "trapToAvoid": "Saying every 5xx / non-OK gRPC status should always be retried—retrying `INVALID_ARGUMENT`, `PERMISSION_DENIED`, or `DEADLINE_EXCEEDED` wastes CPU and causes outage cascades.",
          "modelAnswer": "Retrying <code>DEADLINE_EXCEEDED</code> is an anti-pattern because an upstream already took the full time budget (often because queues are saturated); immediately re-sending the request multiplies load during overload. Instead, configure Envoy/gRPC retry policies strictly on transient codes like <code>UNAVAILABLE</code> or <code>ABORTED</code> for idempotent RPCs only, subtract backoff from the propagated <code>grpc-timeout</code> remaining deadline before re-sending, and enforce a server-wide <strong>Retry Budget</strong> capping retries at ~10% of normal request volume."
        },
        {
          "targetFirms": "Google / Uber / Stripe",
          "question": "What is a \"Retry Budget\" (e.g. in Envoy or Linkerd) and why is it superior to just setting <code>maxAttempts = 3</code> per client?",
          "whatInterviewerExpects": "Per-request <code>maxAttempts=3</code> still allows 300% traffic amplification if every request fails; a Retry Budget caps total retries cluster-wide to e.g. 10% of successful requests, halting retries automatically during brownouts.",
          "trapToAvoid": "Confusing per-request max retries with a system-wide percentage retry budget.",
          "modelAnswer": "Even with <code>maxAttempts = 3</code>, if 100% of requests start failing, every client triples traffic simultaneously. A Retry Budget maintains a token bucket fed by healthy responses so retries across the whole service never exceed ~10% extra load—letting overloaded downstreams breathe and recover."
        },
        {
          "targetFirms": "Google / Netflix",
          "question": "What is \"Hedged Requests\" (speculative execution) in gRPC, and when can it safely cut p99 tail latency?",
          "whatInterviewerExpects": "Sending a duplicate read request after e.g. p95 latency passes without response, taking whichever finishes first and cancelling the slower one—strictly for idempotent reads and capped by a tight retry budget!",
          "trapToAvoid": "Enabling hedged requests on mutating writes or without hedging budgets (doubles load during slowdowns!).",
          "modelAnswer": "Hedging fires a second identical request if the first hasn’t replied within e.g. the 95th-percentile latency, returning whichever completes first. It works strictly on idempotent reads and must be gated by a tight budget so hedging turns off automatically during outages."
        }
      ],
      problemStatement: `
        <p>Implement <code>resolveGrpcDeadlineAndRetry(attempt)</code> deciding gRPC retry eligibility cleanly.</p>
        <ul>
          <li><code>attempt</code>: <code>{ grpcCode: string, isIdempotentMethod: boolean, attemptNumber: number, maxAttempts: number, remainingDeadlineMs: number, backoffMs: number, minUpstreamBudgetMs: number }</code>.</li>
          <li>Retryable codes: <code>'UNAVAILABLE'</code>, <code>'ABORTED'</code>, <code>'RESOURCE_EXHAUSTED'</code>.</li>
          <li>Check rules in exact order:
            <ol>
              <li>Code not in retryable set &rarr; <code>shouldRetry: false</code>, <code>reason: 'NON_RETRYABLE_STATUS'</code>.</li>
              <li><code>!attempt.isIdempotentMethod</code> &rarr; <code>shouldRetry: false</code>, <code>reason: 'NON_IDEMPOTENT_METHOD'</code>.</li>
              <li><code>attempt.attemptNumber &gt;= attempt.maxAttempts</code> &rarr; <code>shouldRetry: false</code>, <code>reason: 'MAX_ATTEMPTS_REACHED'</code>.</li>
              <li><code>remainingAfterWait = attempt.remainingDeadlineMs - attempt.backoffMs</code>; if <code>remainingAfterWait &lt; attempt.minUpstreamBudgetMs</code> &rarr; <code>shouldRetry: false</code>, <code>reason: 'DEADLINE_INSUFFICIENT_FOR_RETRY'</code>.</li>
            </ol>
          </li>
          <li>When admitted: return <code>{ shouldRetry: true, waitMs: attempt.backoffMs, remainingAfterWaitMs: remainingAfterWait, reason: 'RETRY_SCHEDULED' }</code>. When denied, return <code>waitMs: 0</code> and <code>remainingAfterWaitMs: attempt.remainingDeadlineMs</code>.</li>
        </ul>
        <pre><code>resolveGrpcDeadlineAndRetry({
  grpcCode: 'UNAVAILABLE', isIdempotentMethod: true, attemptNumber: 1, maxAttempts: 3,
  remainingDeadlineMs: 400, backoffMs: 100, minUpstreamBudgetMs: 150
})
// => { shouldRetry: true, waitMs: 100, remainingAfterWaitMs: 300, reason: 'RETRY_SCHEDULED' }</code></pre>
      `,
      functionName: 'resolveGrpcDeadlineAndRetry',
      starterCode: `/**
 * Evaluates gRPC retry eligibility against error code, idempotency, attempt cap, and remaining deadline.
 * @param {{grpcCode: string, isIdempotentMethod: boolean, attemptNumber: number, maxAttempts: number, remainingDeadlineMs: number, backoffMs: number, minUpstreamBudgetMs: number}} attempt
 * @returns {{shouldRetry: boolean, waitMs: number, remainingAfterWaitMs: number, reason: string}}
 */
function resolveGrpcDeadlineAndRetry(attempt) {
  // Implement
}`,
      referenceSolution: `function resolveGrpcDeadlineAndRetry(attempt) {
  const retryable = {
    UNAVAILABLE: true,
    ABORTED: true,
    RESOURCE_EXHAUSTED: true
  };

  if (!retryable[attempt.grpcCode]) {
    return {
      shouldRetry: false,
      waitMs: 0,
      remainingAfterWaitMs: attempt.remainingDeadlineMs,
      reason: 'NON_RETRYABLE_STATUS'
    };
  }

  if (!attempt.isIdempotentMethod) {
    return {
      shouldRetry: false,
      waitMs: 0,
      remainingAfterWaitMs: attempt.remainingDeadlineMs,
      reason: 'NON_IDEMPOTENT_METHOD'
    };
  }

  if (attempt.attemptNumber >= attempt.maxAttempts) {
    return {
      shouldRetry: false,
      waitMs: 0,
      remainingAfterWaitMs: attempt.remainingDeadlineMs,
      reason: 'MAX_ATTEMPTS_REACHED'
    };
  }

  const remainingAfterWaitMs = attempt.remainingDeadlineMs - attempt.backoffMs;
  if (remainingAfterWaitMs < attempt.minUpstreamBudgetMs) {
    return {
      shouldRetry: false,
      waitMs: 0,
      remainingAfterWaitMs: attempt.remainingDeadlineMs,
      reason: 'DEADLINE_INSUFFICIENT_FOR_RETRY'
    };
  }

  return {
    shouldRetry: true,
    waitMs: attempt.backoffMs,
    remainingAfterWaitMs,
    reason: 'RETRY_SCHEDULED'
  };
}`,
      hints: [
        'Deny `DEADLINE_EXCEEDED` and client errors immediately under `NON_RETRYABLE_STATUS`.',
        'Subtract `backoffMs` from `remainingDeadlineMs` and ensure it still meets `minUpstreamBudgetMs` before scheduling a retry.'
      ],
      tests: [
        {
          description: 'Schedules retry on idempotent UNAVAILABLE RPC when propagated deadline remains healthy',
          input: [{
            grpcCode: 'UNAVAILABLE',
            isIdempotentMethod: true,
            attemptNumber: 1,
            maxAttempts: 3,
            remainingDeadlineMs: 400,
            backoffMs: 100,
            minUpstreamBudgetMs: 150
          }],
          expected: {
            shouldRetry: true,
            waitMs: 100,
            remainingAfterWaitMs: 300,
            reason: 'RETRY_SCHEDULED'
          }
        },
        {
          description: 'Blocks retry on DEADLINE_EXCEEDED to prevent metastable retry storm',
          input: [{
            grpcCode: 'DEADLINE_EXCEEDED',
            isIdempotentMethod: true,
            attemptNumber: 1,
            maxAttempts: 3,
            remainingDeadlineMs: 50,
            backoffMs: 25,
            minUpstreamBudgetMs: 20
          }],
          expected: {
            shouldRetry: false,
            waitMs: 0,
            remainingAfterWaitMs: 50,
            reason: 'NON_RETRYABLE_STATUS'
          }
        },
        {
          description: 'Aborts retry when backoff leaves insufficient budget for upstream execution',
          input: [{
            grpcCode: 'UNAVAILABLE',
            isIdempotentMethod: true,
            attemptNumber: 1,
            maxAttempts: 3,
            remainingDeadlineMs: 180,
            backoffMs: 100,
            minUpstreamBudgetMs: 100
          }],
          expected: {
            shouldRetry: false,
            waitMs: 0,
            remainingAfterWaitMs: 180,
            reason: 'DEADLINE_INSUFFICIENT_FOR_RETRY'
          }
        }
      ]
    },
    {
      id: 'api-27',
      title: 'Next.js 15 App Router Route Group & Catch-All Matcher',
      tier: 'Tier 4: Next.js 15 App Router & RSC',
      difficulty: 'Hard',
      xp: 200,
      conceptExplanation: `
        <p>The Next.js <strong>App Router</strong> replaces flat <code>pages/</code> files with folder-based routing supporting transparent <strong>Route Groups</strong> <code>(marketing)</code>, single dynamic parameters <code>[orderId]</code>, required catch-alls <code>[...slug]</code>, and optional catch-alls <code>[[...slug]]</code>.</p>
        <h4>Deterministic Precedence Rules</h4>
        <ul>
          <li><strong>Route Groups <code>(folder)</code>:</strong> Organize layouts and auth boundaries cleanly WITHOUT adding segments to the public URL!</li>
          <li><strong>Specificity Precedence:</strong> Static segments (<code>+100</code>) always outrank <code>[param]</code> (<code>+10</code>), which outranks <code>[...slug]</code> (<code>+5</code>), which outranks <code>[[...slug]]</code> (<code>+1</code>)—avoiding accidental route shadowing regardless of file discovery order!</li>
        </ul>
      `,
      mendixRosetta: {
        title: 'Mendix Equivalent: Page URL Properties vs Next.js App Router Folder Conventions',
        explanation: 'Mendix assigns an explicit URL string on individual Pages independently of Studio Pro folders. Next.js derives URL structure directly from app/ directory names, using (group) folders to organize distinct layouts without altering the URL path.'
      },
      interviewQuestion: {
        targetFirms: 'Vercel / Stripe / Airbnb',
        question: 'Explain the difference between `(group)`, `[...slug]`, and `[[...slug]]` in Next.js 15 App Router, and what happens if two route groups both resolve to the exact same URL `/pricing`?',
        whatInterviewerExpects: '`(group)` omits folder name from URL while allowing distinct root layouts; `[...slug]` requires >= 1 segment whereas `[[...slug]]` also matches zero segments; duplicate resolved paths across route groups cause a build-time ambiguity error!',
        trapToAvoid: 'Putting `page.tsx` inside TWO different route groups mapping to `/` (e.g. `app/(marketing)/page.tsx` and `app/(app)/page.tsx`)—Next.js fails the build due to conflicting parallel URL resolution.',
        modelAnswer: 'Wrapping a directory in parentheses like <code>(dashboard)</code> creates a <strong>Route Group</strong> excluded from the URL path—ideal for giving marketing pages and authenticated trading dashboards completely separate root <code>layout.tsx</code> shells. <code>[...slug]</code> matches one or more trailing segments as <code>string[]</code> (failing on the parent root), while double-brackets <code>[[...slug]]</code> match zero or more segments including the base path. Two route groups must never both define a <code>page.tsx</code> resolving to the identical URL path.'
      },
      beginnerGuide: `
        <h3>How Next.js 15 App Router Turns Folders into URLs</h3>
              <p>In Next.js 15 App Router, your folder tree inside <code>app/</code> defines your routes automatically. Folders wrapped in parentheses like <code>(trading)</code> are <strong>Route Groups</strong>: they organize code and give different sections completely separate <code>layout.tsx</code> shells without adding <code>/trading</code> to the URL! Square brackets create dynamic parameters: <code>[id]</code> matches one segment, <code>[...slug]</code> matches 1+ segments, and <code>[[...slug]]</code> matches 0+ segments.</p>
              <h4>What Breaks in APIs Without It</h4>
              <ul>
                <li><strong>Accidental Route Shadowing:</strong> If your router picks the first file matching a URL instead of ranking specificity, <code>[...slug]</code> swallows <code>/orders/new</code>!</li>
                <li><strong>Build-Time Route Group Collisions:</strong> Putting <code>page.tsx</code> inside both <code>app/(marketing)/page.tsx</code> and <code>app/(app)/page.tsx</code> maps two files to <code>/</code> and fails the Next.js build!</li>
              </ul>
              <h4>Step-by-Step Mental Model</h4>
              <ol>
                <li>Strip <code>app</code>, trailing <code>page.tsx</code>, and any <code>(group)</code> folder names to find the real URL pattern segments.</li>
                <li>Score specificity cleanly: static exact segment (<code>+100</code>) &gt; dynamic <code>[param]</code> (<code>+10</code>) &gt; required catch-all <code>[...slug]</code> (<code>+5</code>) &gt; optional catch-all <code>[[...slug]]</code> (<code>+1</code>).</li>
                <li>Pick the highest-scoring route and extract named params (strings for <code>[id]</code>, string arrays for catch-alls).</li>
              </ol>
      `,
      mendixComparison: {
        inMendix: "Mendix decouples Studio Pro folder structure from URLs—you type an explicit URL string inside each Page’s Properties pane and assign Page Layouts manually.",
        inFullStack: "Next.js 15 derives URLs directly from <code>app/</code> folder names, using <code>(group)</code> folders to share scoped <code>layout.tsx</code> wrappers cleanly while resolving static vs dynamic specificity automatically.",
        mentalBridge: "Next.js <code>(group)</code> folders give you the layout-separation convenience of Mendix Page Properties without polluting the browser URL."
      },
      realtimeExample: {
        title: "Separating Marketing & Trading Terminal Layouts with App Router Groups",
        scenario: "NexusTrade uses (marketing) and (terminal) Route Groups so public landing pages and the authenticated trading desk get distinct root layouts while keeping clean URLs like /pricing and /orders/ord_123.",
        code: "// Folder structure in Next.js 15 App Router:\n// app/(marketing)/layout.tsx      -> Public header/footer layout\n// app/(marketing)/pricing/page.tsx -> URL: /pricing\n// app/(terminal)/layout.tsx       -> Authenticated sidebar + WebSocket provider\n// app/(terminal)/orders/[orderId]/page.tsx -> URL: /orders/ord_123\n// app/(terminal)/docs/[[...slug]]/page.tsx -> URL: /docs OR /docs/api/orders\n\n// app/(terminal)/orders/[orderId]/page.tsx\nexport default async function OrderDetailPage({\n  params\n}: {\n  params: Promise<{ orderId: string }>; // Note: params is async Promise in Next.js 15!\n}) {\n  const { orderId } = await params;\n  return <OrderDetailView orderId={orderId} />;\n}",
        walkthrough: "Notice two Next.js 15 specifics: <code>(marketing)</code> and <code>(terminal)</code> vanish from the public URL while isolating layouts, and dynamic <code>params</code> is awaited as a <code>Promise</code> in Next.js 15!"
      },
      interviewQuestions: [
        {
          "targetFirms": "Vercel / Stripe / Airbnb",
          "question": "Explain the difference between `(group)`, `[...slug]`, and `[[...slug]]` in Next.js 15 App Router, and what happens if two route groups both resolve to the exact same URL `/pricing`?",
          "whatInterviewerExpects": "`(group)` omits folder name from URL while allowing distinct root layouts; `[...slug]` requires >= 1 segment whereas `[[...slug]]` also matches zero segments; duplicate resolved paths across route groups cause a build-time ambiguity error!",
          "trapToAvoid": "Putting `page.tsx` inside TWO different route groups mapping to `/` (e.g. `app/(marketing)/page.tsx` and `app/(app)/page.tsx`)—Next.js fails the build due to conflicting parallel URL resolution.",
          "modelAnswer": "Wrapping a directory in parentheses like <code>(dashboard)</code> creates a <strong>Route Group</strong> excluded from the URL path—ideal for giving marketing pages and authenticated trading dashboards completely separate root <code>layout.tsx</code> shells. <code>[...slug]</code> matches one or more trailing segments as <code>string[]</code> (failing on the parent root), while double-brackets <code>[[...slug]]</code> match zero or more segments including the base path. Two route groups must never both define a <code>page.tsx</code> resolving to the identical URL path."
        },
        {
          "targetFirms": "Vercel / Stripe / Airbnb",
          "question": "In Next.js 15, why did <code>params</code> and <code>searchParams</code> in <code>page.tsx</code> become asynchronous <code>Promise</code>s instead of synchronous objects?",
          "whatInterviewerExpects": "Allows Next.js to stream static layout shells and start rendering parent trees immediately before resolving dynamic request-bound route/query parameters lazily when awaited.",
          "trapToAvoid": "Accessing <code>params.orderId</code> synchronously without <code>await params</code>—Next.js 15 logs deprecation errors and breaks in future releases!",
          "modelAnswer": "Making <code>params</code> and <code>searchParams</code> asynchronous lets Next.js avoid blocking an entire route shell when only a deeper component reads dynamic request data—unlocking smoother Partial Prerendering and Suspense streaming."
        },
        {
          "targetFirms": "Vercel / Linear",
          "question": "When navigating between two pages inside DIFFERENT Route Groups that each have their own root <code>layout.tsx</code> (with <code>&lt;html&gt;&lt;body&gt;</code>), what happens in the browser?",
          "whatInterviewerExpects": "Switching across two different root layouts triggers a full browser document reload instead of a soft SPA client-side transition!",
          "trapToAvoid": "Assuming Next.js <code>&lt;Link&gt;</code> always performs soft client navigation across separate root <code>layout.tsx</code> files.",
          "modelAnswer": "Navigating between routes that belong to different root <code>layout.tsx</code> files (each rendering its own <code>&lt;html&gt;</code> and <code>&lt;body&gt;</code>) forces a full browser page reload rather than a soft client-side SPA transition."
        }
      ],
      problemStatement: `
        <p>Implement <code>matchAppRouterSegment(routes, urlPath)</code> resolving App Router specificity and extracted dynamic parameters.</p>
        <ul>
          <li><code>routes</code>: array of file paths like <code>'/app/(trading)/orders/[orderId]/page.tsx'</code>. Strip leading <code>'app'</code>, trailing <code>'page.tsx'</code>, and any parenthesized route-group segment matching <code>/^\\(.*\\)$/</code>.</li>
          <li>Normalize <code>urlPath</code> into non-empty segments (e.g. <code>'/orders/ord-9'</code> &rarr; <code>['orders', 'ord-9']</code>).</li>
          <li>Score each matching route against <code>urlSegs</code>:
            <ul>
              <li>Empty root match (pattern <code>[]</code> vs url <code>[]</code>) scores <code>1</code> with <code>params: {}</code>.</li>
              <li>Static segment match: <code>+100</code>.</li>
              <li>Dynamic <code>[param]</code>: matches 1 URL segment, <code>+10</code>, assigns <code>params[param] = urlSeg</code>.</li>
              <li>Required catch-all <code>[...param]</code> (must be last pattern segment and consume <code>&gt;= 1</code> remaining URL segments): <code>+5</code>, assigns <code>params[param] = remainingUrlSegs</code>.</li>
              <li>Optional catch-all <code>[[...param]]</code> (must be last pattern segment and consumes <code>&gt;= 0</code> remaining URL segments): <code>+1</code>, assigns <code>params[param] = remainingUrlSegs</code>.</li>
            </ul>
          </li>
          <li>Return <code>{ matchedRoute, params }</code> for the highest-scoring match (or <code>{ matchedRoute: null, params: {} }</code> if none match).</li>
        </ul>
        <pre><code>matchAppRouterSegment(
  ['/app/orders/[id]/page.tsx', '/app/(desk)/orders/new/page.tsx'],
  '/orders/new'
)
// => { matchedRoute: '/app/(desk)/orders/new/page.tsx', params: {} }</code></pre>
      `,
      functionName: 'matchAppRouterSegment',
      starterCode: `/**
 * Matches a URL path against Next.js App Router segments ignoring (routeGroups) by specificity.
 * @param {string[]} routes
 * @param {string} urlPath
 * @returns {{matchedRoute: string|null, params: Record<string, string|string[]>}}
 */
function matchAppRouterSegment(routes, urlPath) {
  // Implement
}`,
      referenceSolution: `function matchAppRouterSegment(routes, urlPath) {
  const urlSegs = urlPath.split('/').filter(Boolean);
  let bestScore = -1;
  let bestResult = { matchedRoute: null, params: {} };

  for (let r = 0; r < routes.length; r++) {
    const route = routes[r];
    const rawSegs = route.split('/').filter(Boolean);
    const patSegs = [];
    for (let i = 0; i < rawSegs.length; i++) {
      const seg = rawSegs[i];
      if (i === 0 && seg === 'app') continue;
      if (seg === 'page.tsx' || seg === 'page.js') continue;
      if (/^\\(.*\\)$/.test(seg)) continue;
      patSegs.push(seg);
    }

    if (patSegs.length === 0 && urlSegs.length === 0) {
      if (1 > bestScore) {
        bestScore = 1;
        bestResult = { matchedRoute: route, params: {} };
      }
      continue;
    }

    let pi = 0;
    let ui = 0;
    let score = 0;
    const params = {};
    let matched = true;

    while (pi < patSegs.length) {
      const p = patSegs[pi];
      if (p.startsWith('[[...') && p.endsWith(']]')) {
        if (pi !== patSegs.length - 1) {
          matched = false;
          break;
        }
        const key = p.slice(5, -2);
        params[key] = urlSegs.slice(ui);
        ui = urlSegs.length;
        score += 1;
        pi++;
        break;
      }
      if (p.startsWith('[...') && p.endsWith(']')) {
        if (pi !== patSegs.length - 1 || ui >= urlSegs.length) {
          matched = false;
          break;
        }
        const key = p.slice(4, -1);
        params[key] = urlSegs.slice(ui);
        ui = urlSegs.length;
        score += 5;
        pi++;
        break;
      }
      if (ui >= urlSegs.length) {
        matched = false;
        break;
      }
      if (p.startsWith('[') && p.endsWith(']')) {
        const key = p.slice(1, -1);
        params[key] = urlSegs[ui];
        score += 10;
      } else if (p === urlSegs[ui]) {
        score += 100;
      } else {
        matched = false;
        break;
      }
      pi++;
      ui++;
    }

    if (matched && ui === urlSegs.length && pi === patSegs.length && score > bestScore) {
      bestScore = score;
      bestResult = { matchedRoute: route, params };
    }
  }

  return bestResult;
}`,
      hints: [
        'Strip `app`, `page.tsx`, and any `(group)` segment matching `/^\\(.*\\)$/` before comparing against URL segments.',
        'Check `[[...param]]` before `[...param]` and single `[param]` so brackets parse without collision.'
      ],
      tests: [
        {
          description: 'Prioritizes static route inside a Route Group over dynamic [id] sibling',
          input: [
            ['/app/orders/[id]/page.tsx', '/app/(desk)/orders/new/page.tsx'],
            '/orders/new'
          ],
          expected: {
            matchedRoute: '/app/(desk)/orders/new/page.tsx',
            params: {}
          }
        },
        {
          description: 'Extracts dynamic [orderId] segment inside ignored route group',
          input: [
            ['/app/(desk)/orders/[orderId]/page.tsx', '/app/docs/[...slug]/page.tsx'],
            '/orders/ord-77'
          ],
          expected: {
            matchedRoute: '/app/(desk)/orders/[orderId]/page.tsx',
            params: { orderId: 'ord-77' }
          }
        },
        {
          description: 'Differentiates optional [[...path]] matching root vs required [...slug]',
          input: [
            ['/app/docs/[...slug]/page.tsx', '/app/files/[[...path]]/page.tsx'],
            '/files'
          ],
          expected: {
            matchedRoute: '/app/files/[[...path]]/page.tsx',
            params: { path: [] }
          }
        }
      ]
    },
    {
      id: 'api-28',
      title: 'Next.js 15 Cache Hierarchy & Opt-In Revalidation',
      tier: 'Tier 4: Next.js 15 App Router & RSC',
      difficulty: 'Hard',
      xp: 200,
      conceptExplanation: `
        <p><strong>Next.js 15</strong> flipped Next.js 14's controversial caching default: <code>fetch()</code> calls, <code>GET</code> Route Handlers, and Client Router Cache are now <strong>UNCACHED (<code>no-store</code>) by default</strong>—eliminating stale-dashboard surprises while letting engineers opt in explicitly via <code>force-cache</code> or ISR intervals!</p>
        <h4>Four-Layer Next.js Cache Interaction</h4>
        <ul>
          <li><strong>Dynamic APIs (<code>cookies()</code>, <code>headers()</code>, <code>searchParams</code>):</strong> Next.js 15 turns them <strong>async (awaited)</strong> and opts the route out of the Full Route Cache into per-request dynamic rendering!</li>
          <li><strong>Data Cache + Tag Revalidation:</strong> Cached fetches tagged with <code>next: { tags: ['orders'] }</code> stay warm until a Server Action triggers <code>revalidateTag('orders')</code>!</li>
        </ul>
      `,
      mendixRosetta: {
        title: 'Mendix Equivalent: Microflow Fresh Query vs Next.js 15 Explicit Data Cache Opt-In',
        explanation: 'Mendix always fetches fresh rows from PostgreSQL unless you manually wire a caching entity. Next.js 15 matches this safe default—fetch() is uncached unless you explicitly pass force-cache or next.revalidate/tags.'
      },
      interviewQuestion: {
        targetFirms: 'Vercel / Linear / Notion',
        question: 'What were the three major caching breaking changes in Next.js 15 vs Next.js 14, and how does reading `cookies()` affect static route caching vs individual `force-cache` fetches?',
        whatInterviewerExpects: 'Next 15 sets `fetch()`, GET Route Handlers, and Client Router Cache (`staleTime: 0` for pages) to uncached by default; calling async `await cookies()` opts the Full Route Cache into Dynamic Rendering, while individual `fetch(..., { cache: "force-cache" })` calls still reuse the Data Cache!',
        trapToAvoid: 'Believing `cookies()` disables the Data Cache on `fetch()`—it opts out the Full Route Cache (HTML/RSC payload), whereas explicit `force-cache` Data Cache entries are still served cleanly!',
        modelAnswer: 'Next.js 15 made caching strictly opt-in: <code>fetch()</code> defaults to <code>no-store</code>, <code>GET</code> Route Handlers are dynamic by default, and Client Router Cache sets <code>staleTimes.dynamic = 0</code> so back/forward clicks fetch fresh pages. Calling async dynamic APIs like <code>await cookies()</code> or <code>await headers()</code> switches the <strong>Full Route Cache</strong> to <code>DYNAMIC_PER_REQUEST</code>, yet explicitly opted-in fetches (<code>cache: "force-cache"</code> or <code>next: { tags }</code>) still hit the shared <strong>Data Cache</strong> across requests until <code>revalidateTag()</code> runs.'
      },
      beginnerGuide: `
        <h3>Mastering Next.js 15’s Uncached-by-Default Architecture</h3>
              <p>In Next.js 14, <code>fetch()</code> cached responses forever by default—causing endless developer bugs where newly submitted orders didn’t show up on refresh! <strong>Next.js 15 fixed this</strong>: now <code>fetch()</code>, <code>GET</code> Route Handlers, and client page navigation are <strong>uncached (<code>no-store</code>) by default</strong>. You explicitly opt into caching only where you want speed!</p>
              <h4>What Breaks in APIs Without It</h4>
              <ul>
                <li><strong>Stale User Dashboards:</strong> Caching user-specific API calls globally shows stale balances until manual redeploys.</li>
                <li><strong>Misunderstanding <code>cookies()</code> Scope:</strong> Developers think reading <code>cookies()</code> disables <code>fetch(..., { cache: "force-cache" })</code>—it switches the <em>page</em> to Dynamic Rendering while individual opted-in fetches STILL share the Data Cache!</li>
              </ul>
              <h4>Step-by-Step Mental Model</h4>
              <ol>
                <li><strong>Full Route Cache:</strong> Static unless <code>dynamic = 'force-dynamic'</code> or the route calls dynamic APIs like <code>await cookies()</code> / <code>await headers()</code>.</li>
                <li><strong>Data Cache (per <code>fetch</code>):</strong> Defaults to <code>NO_STORE</code> in Next 15! Opt in via <code>cache: 'force-cache'</code> or <code>next: { revalidate, tags }</code>.</li>
                <li><strong>Tag Invalidation:</strong> If any fetch’s tags match <code>revalidateTag()</code>, that entry refreshes immediately (<code>REVALIDATED_MISS</code>).</li>
              </ol>
      `,
      mendixComparison: {
        inMendix: "Mendix Microflows always run fresh SQL queries on every page load unless you explicitly store results in a cached entity.",
        inFullStack: "Next.js 15 aligns with that safe mental model: every <code>fetch()</code> is fresh by default, and you opt static reference data into the Data Cache with <code>force-cache</code> + <code>next: { tags }</code> invalidated via <code>revalidateTag()</code>.",
        mentalBridge: "Next.js 15’s uncached default works just like fresh Mendix database retrieves, while <code>next: { tags }</code> + <code>revalidateTag()</code> gives you instant targeted cache invalidation."
      },
      realtimeExample: {
        title: "Mixing Dynamic User Portfolio with Tag-Cached Instruments in Next.js 15",
        scenario: "A NexusTrade Server Component reads cookies() for live user positions (uncached) while sharing a tag-cached instrument catalog across all users until an admin updates symbols.",
        code: "// app/terminal/page.tsx\nimport { cookies } from 'next/headers';\n\nexport default async function TerminalPage() {\n  const cookieStore = await cookies(); // Opts Full Route Cache into Dynamic Rendering\n  const session = cookieStore.get('nx_session')?.value;\n\n  // 1. Next.js 15 default: UNCACHED ('no-store') -> fresh private positions per user!\n  const positionsRes = await fetch('http://api-internal/positions', {\n    headers: { Cookie: 'nx_session=' + session }\n  });\n\n  // 2. Explicitly opted-in shared Data Cache -> reused across users until revalidateTag('instruments')!\n  const instrumentsRes = await fetch('http://api-internal/instruments', {\n    cache: 'force-cache',\n    next: { tags: ['instruments'], revalidate: 3600 }\n  });\n\n  return <TerminalView positions={await positionsRes.json()} instruments={await instrumentsRes.json()} />;\n}",
        walkthrough: "<code>await cookies()</code> makes the route render per-request dynamically, yet the second <code>fetch</code> still pulls from Next.js’s shared Data Cache until <code>revalidateTag(\"instruments\")</code> fires or 3600s elapses."
      },
      interviewQuestions: [
        {
          "targetFirms": "Vercel / Linear / Notion",
          "question": "What were the three major caching breaking changes in Next.js 15 vs Next.js 14, and how does reading `cookies()` affect static route caching vs individual `force-cache` fetches?",
          "whatInterviewerExpects": "Next 15 sets `fetch()`, GET Route Handlers, and Client Router Cache (`staleTime: 0` for pages) to uncached by default; calling async `await cookies()` opts the Full Route Cache into Dynamic Rendering, while individual `fetch(..., { cache: \"force-cache\" })` calls still reuse the Data Cache!",
          "trapToAvoid": "Believing `cookies()` disables the Data Cache on `fetch()`—it opts out the Full Route Cache (HTML/RSC payload), whereas explicit `force-cache` Data Cache entries are still served cleanly!",
          "modelAnswer": "Next.js 15 made caching strictly opt-in: <code>fetch()</code> defaults to <code>no-store</code>, <code>GET</code> Route Handlers are dynamic by default, and Client Router Cache sets <code>staleTimes.dynamic = 0</code> so back/forward clicks fetch fresh pages. Calling async dynamic APIs like <code>await cookies()</code> or <code>await headers()</code> switches the <strong>Full Route Cache</strong> to <code>DYNAMIC_PER_REQUEST</code>, yet explicitly opted-in fetches (<code>cache: \"force-cache\"</code> or <code>next: { tags }</code>) still hit the shared <strong>Data Cache</strong> across requests until <code>revalidateTag()</code> runs."
        },
        {
          "targetFirms": "Vercel / Linear / Notion",
          "question": "What is the difference between <code>revalidatePath(\"/orders\")</code> and <code>revalidateTag(\"orders:123\")</code> in Next.js 15?",
          "whatInterviewerExpects": "<code>revalidatePath</code> invalidates all Full Route + Data Cache entries tied to that URL path (coarse), whereas <code>revalidateTag</code> invalidates every cached fetch tagged with <code>\"orders:123\"</code> across ALL routes precisely!",
          "trapToAvoid": "Calling <code>revalidateTag(\"orders\")</code> globally when a single user places an order—that wipes cached data for all 100k users; scope tags by tenant/user!",
          "modelAnswer": "<code>revalidatePath</code> clears caches by URL path, whereas <code>revalidateTag</code> purges tagged Data Cache entries across every page displaying that data (e.g. both <code>/orders</code> and <code>/dashboard</code>). Always scope tags per user or tenant (<code>\"orders:\" + userId</code>) so one user’s trade doesn’t bust everyone else’s cache."
        },
        {
          "targetFirms": "Vercel / Shopify",
          "question": "How does Next.js 15’s <code>\"use cache\"</code> directive (Dynamic IO / Cache Components) simplify caching non-<code>fetch</code> Prisma/PostgreSQL queries?",
          "whatInterviewerExpects": "Previously <code>unstable_cache()</code> wrapped DB queries awkwardly; <code>\"use cache\"</code> lets any async Server function or component declare cacheability paired with <code>cacheLife()</code> and <code>cacheTag()</code> natively.",
          "trapToAvoid": "Saying only <code>fetch()</code> can ever be cached in Next.js.",
          "modelAnswer": "While Next.js 15 caches <code>fetch()</code> via options, direct SQL/Prisma calls use <code>\"use cache\"</code> (with <code>cacheTag()</code> and <code>cacheLife()</code>) so database queries enjoy the same tag-based invalidation without needing an HTTP hop."
        }
      ],
      problemStatement: `
        <p>Implement <code>simulateNext15CachePolicy(routeConfig)</code> modeling Next.js 15 caching defaults, dynamic APIs, and tag invalidation.</p>
        <ul>
          <li><code>routeConfig</code>: <code>{ usesDynamicApi: boolean, dynamicExport?: 'auto'|'force-dynamic'|'force-static', fetches: Array&lt;{ id: string, cache?: 'force-cache'|'no-store', revalidate?: number|false, tags?: string[] }&gt;, invalidatedTags: string[] }</code>.</li>
          <li>For each fetch, determine its Data Cache status:
            <ul>
              <li>Opted into Data Cache iff <code>f.cache === 'force-cache' || (f.cache !== 'no-store' &amp;&amp; ((typeof f.revalidate === 'number' &amp;&amp; f.revalidate &gt; 0) || f.revalidate === false))</code>.</li>
              <li>If NOT opted in (Next.js 15 default!): <code>'BYPASSED_UNCACHED'</code>.</li>
              <li>Else if any tag in <code>f.tags || []</code> is included in <code>invalidatedTags</code>: <code>'REVALIDATED_BY_TAG'</code>.</li>
              <li>Else: <code>'DATA_CACHE_HIT'</code>.</li>
            </ul>
          </li>
          <li>Determine <code>routeRenderMode</code> and <code>dynamicBailoutReason</code>:
            <ul>
              <li>If <code>dynamicExport === 'force-static'</code> &rarr; <code>'STATIC_PREBUILT'</code>, reason <code>null</code>.</li>
              <li>Else if <code>dynamicExport === 'force-dynamic'</code> &rarr; <code>'DYNAMIC_PER_REQUEST'</code>, reason <code>'FORCE_DYNAMIC_EXPORT'</code>.</li>
              <li>Else if <code>usesDynamicApi</code> &rarr; <code>'DYNAMIC_PER_REQUEST'</code>, reason <code>'DYNAMIC_API_CALLED'</code>.</li>
              <li>Else if any fetch is <code>'BYPASSED_UNCACHED'</code> &rarr; <code>'DYNAMIC_PER_REQUEST'</code>, reason <code>'UNCACHED_FETCH_DEFAULT'</code>.</li>
              <li>Else &rarr; <code>'STATIC_FULL_ROUTE_CACHE'</code>, reason <code>null</code>.</li>
            </ul>
          </li>
          <li>Return <code>{ routeRenderMode, dynamicBailoutReason, fetchStatuses }</code> where <code>fetchStatuses</code> maps <code>{ id, status }</code>.</li>
        </ul>
        <pre><code>// Plain fetch() with no options in Next.js 15 -> BYPASSED_UNCACHED -> DYNAMIC_PER_REQUEST</code></pre>
      `,
      functionName: 'simulateNext15CachePolicy',
      starterCode: `/**
 * Models Next.js 15 opt-in Data Cache, tag invalidation, and Full Route Cache bailouts.
 * @param {{usesDynamicApi: boolean, dynamicExport?: string, fetches: Array<{id: string, cache?: string, revalidate?: number|boolean, tags?: string[]}>, invalidatedTags: string[]}} routeConfig
 * @returns {{routeRenderMode: string, dynamicBailoutReason: string|null, fetchStatuses: Array<{id: string, status: string}>}}
 */
function simulateNext15CachePolicy(routeConfig) {
  // Implement
}`,
      referenceSolution: `function simulateNext15CachePolicy(routeConfig) {
  const invalidated = {};
  const invList = routeConfig.invalidatedTags || [];
  for (let i = 0; i < invList.length; i++) {
    invalidated[invList[i]] = true;
  }

  const fetchStatuses = [];
  let hasUncachedFetch = false;

  const fetches = routeConfig.fetches || [];
  for (let i = 0; i < fetches.length; i++) {
    const f = fetches[i];
    const optedIn =
      f.cache === 'force-cache' ||
      (f.cache !== 'no-store' &&
        ((typeof f.revalidate === 'number' && f.revalidate > 0) || f.revalidate === false));

    let status;
    if (!optedIn) {
      status = 'BYPASSED_UNCACHED';
      hasUncachedFetch = true;
    } else {
      const tags = f.tags || [];
      let tagBusted = false;
      for (let j = 0; j < tags.length; j++) {
        if (invalidated[tags[j]]) {
          tagBusted = true;
          break;
        }
      }
      status = tagBusted ? 'REVALIDATED_BY_TAG' : 'DATA_CACHE_HIT';
    }

    fetchStatuses.push({ id: f.id, status });
  }

  let routeRenderMode = 'STATIC_FULL_ROUTE_CACHE';
  let dynamicBailoutReason = null;

  if (routeConfig.dynamicExport === 'force-static') {
    routeRenderMode = 'STATIC_PREBUILT';
  } else if (routeConfig.dynamicExport === 'force-dynamic') {
    routeRenderMode = 'DYNAMIC_PER_REQUEST';
    dynamicBailoutReason = 'FORCE_DYNAMIC_EXPORT';
  } else if (routeConfig.usesDynamicApi) {
    routeRenderMode = 'DYNAMIC_PER_REQUEST';
    dynamicBailoutReason = 'DYNAMIC_API_CALLED';
  } else if (hasUncachedFetch) {
    routeRenderMode = 'DYNAMIC_PER_REQUEST';
    dynamicBailoutReason = 'UNCACHED_FETCH_DEFAULT';
  }

  return { routeRenderMode, dynamicBailoutReason, fetchStatuses };
}`,
      hints: [
        'In Next.js 15, fetches without `cache: "force-cache"` or positive `revalidate` default to `BYPASSED_UNCACHED`.',
        'Even when `usesDynamicApi` switches the route to `DYNAMIC_PER_REQUEST`, explicit `force-cache` fetches still evaluate against the Data Cache and `invalidatedTags`.'
      ],
      tests: [
        {
          description: 'Defaults bare fetch() in Next.js 15 to BYPASSED_UNCACHED and dynamic rendering',
          input: [{
            usesDynamicApi: false,
            fetches: [{ id: 'orders' }],
            invalidatedTags: []
          }],
          expected: {
            routeRenderMode: 'DYNAMIC_PER_REQUEST',
            dynamicBailoutReason: 'UNCACHED_FETCH_DEFAULT',
            fetchStatuses: [{ id: 'orders', status: 'BYPASSED_UNCACHED' }]
          }
        },
        {
          description: 'Keeps force-cache Data Cache active during cookies() dynamic API bailout and applies revalidateTag',
          input: [{
            usesDynamicApi: true,
            fetches: [
              { id: 'catalog', cache: 'force-cache', tags: ['instruments'] },
              { id: 'portfolio', revalidate: 60, tags: ['user-orders'] }
            ],
            invalidatedTags: ['user-orders']
          }],
          expected: {
            routeRenderMode: 'DYNAMIC_PER_REQUEST',
            dynamicBailoutReason: 'DYNAMIC_API_CALLED',
            fetchStatuses: [
              { id: 'catalog', status: 'DATA_CACHE_HIT' },
              { id: 'portfolio', status: 'REVALIDATED_BY_TAG' }
            ]
          }
        },
        {
          description: 'Produces static Full Route Cache when all fetches opt into ISR or force-cache',
          input: [{
            usesDynamicApi: false,
            fetches: [{ id: 'pricing', revalidate: 3600 }],
            invalidatedTags: []
          }],
          expected: {
            routeRenderMode: 'STATIC_FULL_ROUTE_CACHE',
            dynamicBailoutReason: null,
            fetchStatuses: [{ id: 'pricing', status: 'DATA_CACHE_HIT' }]
          }
        }
      ]
    },
    {
      id: 'api-29',
      title: 'RSC Flight Serialization & Server-Client Boundary Auditor',
      tier: 'Tier 4: Next.js 15 App Router & RSC',
      difficulty: 'Hard',
      xp: 200,
      conceptExplanation: `
        <p><strong>React Server Components (RSC)</strong> execute strictly on the server with direct database/secret access, streaming serialized JSX + props across the network via the <strong>RSC Flight Wire Format</strong> to Client Components (<code>'use client'</code>).</p>
        <h4>The Two Boundary Hazards</h4>
        <ul>
          <li><strong>Non-Serializable Values:</strong> Passing raw functions, <code>Symbol</code>s, or rich ES6 class instances across the Server->Client boundary crashes RSC serialization at runtime! (Unlike plain JSON, RSC Flight <em>does</em> support <code>Date</code>, <code>Map</code>, <code>Set</code>, and Server Actions!)</li>
          <li><strong>Accidental Secret Leakage:</strong> Passing a full Prisma user row <code>&lt;ProfileClient user={dbUser} /&gt;</code> silently ships <code>passwordHash</code> or <code>apiToken</code> inside browser HTML Flight chunks! Always use <code>server-only</code> Data Access Layer DTOs!</li>
        </ul>
      `,
      mendixRosetta: {
        title: 'Mendix Equivalent: Entity Access Rules vs RSC Server-Only DTO Boundary',
        explanation: 'Mendix strips restricted attributes automatically based on Entity Access Rules before pushing data to the client UI. In Next.js RSC, props passed to "use client" components serialize straight into public browser Flight payloads unless stripped by an explicit server DTO!'
      },
      interviewQuestion: {
        targetFirms: 'Vercel / Meta / Datadog',
        question: 'Why does passing `<ClientModal user={dbUser} />` create a security vulnerability in React Server Components even if the JSX never renders `user.apiSecret`, and how does `import "server-only"` + Taint APIs prevent it?',
        whatInterviewerExpects: 'Every prop crossing the `"use client"` boundary is serialized verbatim inside the RSC Flight stream sent to the browser DevTools/Network tab; `server-only` aborts compilation if client code imports DB helpers, while `experimental_taintObjectReference` / explicit DTO mapping strips sensitive columns.',
        trapToAvoid: 'Assuming unused fields on props passed to a Client Component stay on the server—React cannot tree-shake runtime object properties away at the Flight boundary!',
        modelAnswer: 'Any prop passed from a Server Component into a <code>"use client"</code> component is serialized into the public RSC Flight response payload downloaded by the browser—even if the Client Component JSX ignores <code>props.user.passwordHash</code>. Protect against accidental leaks via a strict <strong>Data Access Layer (DAL)</strong> tagged with <code>import "server-only"</code> that explicitly whitelists public DTO fields instead of returning <code>SELECT *</code>, reinforced with React taint APIs on raw credential objects.'
      },
      beginnerGuide: `
        <h3>Guarding the Server-to-Client Boundary in React Server Components</h3>
              <p>React Server Components (RSC) run exclusively on the server—so they can talk straight to PostgreSQL using secret credentials. When an RSC renders a Client Component (<code>&lt;ProfileClient user={dbUser} /&gt;</code>), React serializes every prop into text (the <strong>RSC Flight Payload</strong>) and sends it over HTTP to the browser! Anything inside that prop—even if your JSX never displays it—is visible right inside Chrome DevTools!</p>
              <h4>What Breaks in APIs Without It</h4>
              <ul>
                <li><strong>Silent Credential Leakage:</strong> Passing a full ORM row leaks <code>passwordHash</code>, <code>mfaSecret</code>, or internal notes in the HTML/Flight stream!</li>
                <li><strong>Runtime Flight Serialization Crashes:</strong> Passing raw functions (except Server Actions), <code>Symbol</code>s, or class instances across the boundary throws an RSC serialization error!</li>
              </ul>
              <h4>Step-by-Step Mental Model</h4>
              <ol>
                <li>Keep database queries in a <code>server-only</code> Data Access Layer (DAL) that maps raw DB rows into minimal public DTOs.</li>
                <li>Audit every value crossing into Client Components: allow primitives, plain objects/arrays, and Flight-supported types (<code>Date</code>, <code>Map</code>, <code>Set</code>), while rejecting functions and <code>Symbol</code>s.</li>
                <li>Flag any key matching sensitive column names (like <code>passwordHash</code>, <code>apiSecret</code>) as a critical <code>SECRET_LEAK</code>!</li>
              </ol>
      `,
      mendixComparison: {
        inMendix: "Mendix strips restricted entity attributes automatically via Entity Access Rules before pushing objects to the client widget runtime.",
        inFullStack: "Next.js RSC serializes every prop passed to a <code>\"use client\"</code> component directly into the browser Flight stream—so your Data Access Layer MUST manually project safe DTOs and enforce <code>import \"server-only\"</code>.",
        mentalBridge: "An explicit Server-Component DTO mapper is your manual Entity Access projection protecting the wire between Next.js server code and the browser."
      },
      realtimeExample: {
        title: "Server-Only Data Access Layer Preventing RSC Flight Leaks",
        scenario: "NexusTrade isolates all Prisma queries inside a server-only DAL that strips passwordHash and internal flags before passing a clean TraderDto into Client Components.",
        code: "// lib/dal/trader.ts\nimport 'server-only'; // Causes a build error if ever imported into a 'use client' file!\nimport { experimental_taintObjectReference } from 'react';\n\nexport async function getSafeTraderDto(userId: string) {\n  const row = await db.user.findUniqueOrThrow({ where: { id: userId } });\n  // Extra safety net: React throws immediately if raw DB row ever crosses RSC boundary!\n  experimental_taintObjectReference('Do not pass raw DB user row to Client Components', row);\n\n  // Explicit allowlist DTO — zero chance of passwordHash or apiSecret leaking\n  return {\n    id: row.id,\n    displayName: row.displayName,\n    tier: row.tier,\n    joinedAt: row.createdAt // Date is natively serializable in RSC Flight!\n  };\n}",
        walkthrough: "<code>import \"server-only\"</code> guarantees client bundles can never import database code, tainting the raw Prisma row catches accidental leaks during development, and returning an explicit DTO keeps the Flight payload tiny and safe."
      },
      interviewQuestions: [
        {
          "targetFirms": "Vercel / Meta / Datadog",
          "question": "Why does passing `<ClientModal user={dbUser} />` create a security vulnerability in React Server Components even if the JSX never renders `user.apiSecret`, and how does `import \"server-only\"` + Taint APIs prevent it?",
          "whatInterviewerExpects": "Every prop crossing the `\"use client\"` boundary is serialized verbatim inside the RSC Flight stream sent to the browser DevTools/Network tab; `server-only` aborts compilation if client code imports DB helpers, while `experimental_taintObjectReference` / explicit DTO mapping strips sensitive columns.",
          "trapToAvoid": "Assuming unused fields on props passed to a Client Component stay on the server—React cannot tree-shake runtime object properties away at the Flight boundary!",
          "modelAnswer": "Any prop passed from a Server Component into a <code>\"use client\"</code> component is serialized into the public RSC Flight response payload downloaded by the browser—even if the Client Component JSX ignores <code>props.user.passwordHash</code>. Protect against accidental leaks via a strict <strong>Data Access Layer (DAL)</strong> tagged with <code>import \"server-only\"</code> that explicitly whitelists public DTO fields instead of returning <code>SELECT *</code>, reinforced with React taint APIs on raw credential objects."
        },
        {
          "targetFirms": "Vercel / Meta / Datadog",
          "question": "Which JavaScript values can the React RSC Flight protocol serialize that standard <code>JSON.stringify()</code> cannot?",
          "whatInterviewerExpects": "Flight natively serializes <code>Date</code>, <code>Map</code>, <code>Set</code>, <code>BigInt</code>, <code>TypedArray</code>, <code>undefined</code>, React JSX elements, pending <code>Promise</code>s (streamed!), and <code>\"use server\"</code> Server Action references—whereas raw closures/functions and class instances still fail.",
          "trapToAvoid": "Claiming RSC Flight is identical to <code>JSON.stringify()</code>!",
          "modelAnswer": "Unlike <code>JSON.stringify()</code>, the RSC Flight wire format preserves <code>Date</code>, <code>Map</code>, <code>Set</code>, <code>BigInt</code>, <code>undefined</code>, nested JSX trees, Server Action references, and even unresolved <code>Promise</code>s (which stream as chunks as they settle). Non-action functions, <code>Symbol</code>s, and custom class instances remain non-serializable."
        },
        {
          "targetFirms": "Vercel / Stripe",
          "question": "Can a Server Component be passed as <code>children</code> inside a Client Component without turning the Server Component into client JS?",
          "whatInterviewerExpects": "Yes! Passing <code>&lt;ClientModal&gt;&lt;ServerDataTable /&gt;&lt;/ClientModal&gt;</code> executes the Server Component on the server and streams its rendered Flight JSX into the Client Component’s <code>children</code> slot.",
          "trapToAvoid": "Saying anything rendered inside a Client Component must be <code>\"use client\"</code>—only direct <em>imports</em> pull modules into the client bundle!",
          "modelAnswer": "Yes—that is the \"Slot / Donut Pattern\". If <code>ClientModal</code> accepts <code>children</code> instead of importing <code>ServerDataTable</code> directly, Next.js renders <code>ServerDataTable</code> purely on the server and streams its serialized JSX slot into the modal without shipping DB code to the browser."
        }
      ],
      problemStatement: `
        <p>Implement <code>serializeRscFlightPayload(props, secretFieldNames)</code> to validate RSC Server->Client prop serialization and detect secret leakage.</p>
        <ul>
          <li>Walk <code>props</code> deeply tracking dot/index paths starting at <code>'root'</code> (e.g. <code>'root.user.passwordHash'</code>, <code>'root.items[0].fn'</code>).</li>
          <li>Detect violations in deterministic traversal order:
            <ul>
              <li>If an object key is present in <code>secretFieldNames</code> &rarr; record <code>{ path: childPath, code: 'SECRET_LEAK_BLOCKED' }</code>.</li>
              <li>If a non-null object carries <code>__rscType</code> in <code>['Function', 'Symbol', 'ClassInstance']</code> &rarr; record <code>{ path, code: 'NON_SERIALIZABLE_PROP' }</code>.</li>
              <li>If an object carries <code>__rscType === 'Date'</code> (supported by RSC Flight!), serialize it cleanly as <code>'FlightDate:' + obj.iso</code>.</li>
            </ul>
          </li>
          <li>Return <code>{ valid: violations.length === 0, violations, serializedProps: violations.length === 0 ? cleaned : null }</code>.</li>
        </ul>
        <pre><code>serializeRscFlightPayload(
  { user: { name: 'Ava', passwordHash: 'x' }, createdAt: { __rscType: 'Date', iso: '2026-01-01' } },
  ['passwordHash', 'apiToken']
)
// => { valid: false, violations: [{ path: 'root.user.passwordHash', code: 'SECRET_LEAK_BLOCKED' }], serializedProps: null }</code></pre>
      `,
      functionName: 'serializeRscFlightPayload',
      starterCode: `/**
 * Audits Server-to-Client component props for secret leaks and non-Flight-serializable values.
 * @param {object} props
 * @param {string[]} secretFieldNames
 * @returns {{valid: boolean, violations: Array<{path: string, code: string}>, serializedProps: object|null}}
 */
function serializeRscFlightPayload(props, secretFieldNames) {
  // Implement
}`,
      referenceSolution: `function serializeRscFlightPayload(props, secretFieldNames) {
  const secretSet = {};
  for (let i = 0; i < secretFieldNames.length; i++) {
    secretSet[secretFieldNames[i]] = true;
  }

  const violations = [];
  const NON_SERIALIZABLE = { Function: true, Symbol: true, ClassInstance: true };

  function walk(val, path) {
    if (val === null || typeof val !== 'object') {
      return val;
    }

    if (Array.isArray(val)) {
      const out = [];
      for (let i = 0; i < val.length; i++) {
        out.push(walk(val[i], path + '[' + i + ']'));
      }
      return out;
    }

    if (val.__rscType && NON_SERIALIZABLE[val.__rscType]) {
      violations.push({ path, code: 'NON_SERIALIZABLE_PROP' });
      return null;
    }

    if (val.__rscType === 'Date') {
      return 'FlightDate:' + val.iso;
    }

    const outObj = {};
    const keys = Object.keys(val);
    for (let i = 0; i < keys.length; i++) {
      const k = keys[i];
      const childPath = path + '.' + k;
      if (secretSet[k]) {
        violations.push({ path: childPath, code: 'SECRET_LEAK_BLOCKED' });
      } else {
        outObj[k] = walk(val[k], childPath);
      }
    }
    return outObj;
  }

  const cleaned = walk(props, 'root');
  return {
    valid: violations.length === 0,
    violations,
    serializedProps: violations.length === 0 ? cleaned : null
  };
}`,
      hints: [
        'Handle special `{ __rscType }` markers before iterating generic object keys, preserving `Date` as `FlightDate:<iso>`.',
        'Flag any key appearing in `secretFieldNames` with `SECRET_LEAK_BLOCKED` so sensitive DB attributes never reach the browser.'
      ],
      tests: [
        {
          description: 'Blocks secret credential leakage nested inside Client Component props',
          input: [
            { user: { id: 'u1', passwordHash: 'hash123' } },
            ['passwordHash', 'apiToken']
          ],
          expected: {
            valid: false,
            violations: [{ path: 'root.user.passwordHash', code: 'SECRET_LEAK_BLOCKED' }],
            serializedProps: null
          }
        },
        {
          description: 'Rejects non-serializable Function prop crossing RSC Flight boundary',
          input: [
            { title: 'Order', onClick: { __rscType: 'Function' } },
            ['secret']
          ],
          expected: {
            valid: false,
            violations: [{ path: 'root.onClick', code: 'NON_SERIALIZABLE_PROP' }],
            serializedProps: null
          }
        },
        {
          description: 'Serializes valid props including Flight Date objects cleanly',
          input: [
            { symbol: 'NVDA', filledAt: { __rscType: 'Date', iso: '2026-11-29T00:00:00Z' }, tags: ['AI'] },
            ['apiToken']
          ],
          expected: {
            valid: true,
            violations: [],
            serializedProps: { symbol: 'NVDA', filledAt: 'FlightDate:2026-11-29T00:00:00Z', tags: ['AI'] }
          }
        }
      ]
    },
    {
      id: 'api-30',
      title: 'Partial Prerendering (PPR) Static Shell & Dynamic Hole Planner',
      tier: 'Tier 4: Next.js 15 App Router & RSC',
      difficulty: 'Hard',
      xp: 200,
      conceptExplanation: `
        <p>Until recently, adding ONE personalized <code>cookies()</code> widget forced an entire Next.js page out of CDN caching into slow dynamic SSR. <strong>Partial Prerendering (PPR)</strong> merges static CDN speed with dynamic personalization in a <strong>single HTTP request</strong>!</p>
        <h4>How PPR Compiles Your Tree</h4>
        <ul>
          <li><strong>Build Time Static Shell:</strong> Every static component—plus the <code>fallback</code> props of <code>&lt;Suspense&gt;</code> boundaries—compiles into an instant edge-cached HTML shell!</li>
          <li><strong>Dynamic Holes:</strong> Components reading runtime cookies/DB data sit inside <code>&lt;Suspense&gt;</code> boundaries as Dynamic Holes streamed seamlessly on the exact same HTTP connection. Any dynamic read OUTSIDE a <code>&lt;Suspense&gt;</code> fails PPR compilation with <code>MISSING_SUSPENSE_BOUNDARY</code>!</li>
        </ul>
      `,
      mendixRosetta: {
        title: 'Mendix Equivalent: Static Page Chrome + Dynamic Microflow Widgets in One Stream',
        explanation: 'Normally personalized dashboards cannot sit on a public CDN edge cache. PPR pre-bakes shared navigation and Suspense skeleton shells onto the CDN edge while streaming private user holes inside the very same HTTP response.'
      },
      interviewQuestion: {
        targetFirms: 'Vercel / Shopify / Amazon',
        question: 'How does Partial Prerendering (PPR) achieve both CDN-level static TTFB and live personalized `cookies()` content in a single HTTP request, and why does PPR fail if `cookies()` isn’t wrapped in `<Suspense>`?',
        whatInterviewerExpects: 'Edge sends prebuilt static shell + Suspense fallbacks immediately while simultaneously invoking the Node/Edge origin to stream dynamic holes into the open HTTP response stream; un-wrapped dynamic reads prevent generating a static shell.',
        trapToAvoid: 'Saying PPR opens two separate client fetch requests (`useEffect`)—PPR streams dynamic holes inside the SAME initial HTTP response without extra client waterfall round-trips!',
        modelAnswer: 'With PPR, Next.js pre-renders the route shell—including navbar, product chrome, and every <code>&lt;Suspense&gt;</code> fallback skeleton—into static CDN storage at build time. When a user visits, the edge flushes the static shell in &lt;20ms while simultaneously invoking the origin in the background and streaming serialized dynamic holes into the very same open HTTP stream. Calling dynamic APIs like <code>cookies()</code> outside a <code>&lt;Suspense&gt;</code> boundary causes a compile error because Next.js cannot isolate what stays static.'
      },
      beginnerGuide: `
        <h3>Combining Instant CDN Static Shells with Live User Data via PPR</h3>
              <p>Think about a NexusTrade trading page: 80% of the page (header, sidebar, chart frame, footer) is identical for every user, while 20% (user wallet balance and open orders) depends on <code>cookies()</code>. Traditionally, reading <code>cookies()</code> forced the ENTIRE page off the CDN onto dynamic server rendering! <strong>Partial Prerendering (PPR)</strong> lets the CDN serve the 80% static shell in 15ms while streaming the 20% personalized holes over the very same HTTP connection!</p>
              <h4>What Breaks in APIs Without It</h4>
              <ul>
                <li><strong>Slow Dynamic TTFB:</strong> Waiting for a user’s database query before sending even the navbar keeps screens blank for 300–500ms.</li>
                <li><strong>Build Failure on Unwrapped Dynamic Reads:</strong> Calling <code>cookies()</code> or uncached fetches outside a <code>&lt;Suspense&gt;</code> boundary breaks PPR because Next.js cannot isolate the static shell!</li>
              </ul>
              <h4>Step-by-Step Mental Model</h4>
              <ol>
                <li>Walk the component tree depth-first tracking whether we are currently inside a <code>&lt;Suspense&gt;</code> boundary.</li>
                <li>Static nodes (outside Suspense) and every Suspense’s <code>fallback</code> skeleton compile into the instant CDN <strong>Static Shell</strong>.</li>
                <li>Dynamic nodes wrapped inside <code>&lt;Suspense&gt;</code> become <strong>Streamed Holes</strong> filled dynamically in the same HTTP response.</li>
                <li>Any dynamic node sitting <em>outside</em> <code>&lt;Suspense&gt;</code> fails PPR validation (<code>MISSING_SUSPENSE_BOUNDARY</code>).</li>
              </ol>
      `,
      mendixComparison: {
        inMendix: "Mendix pages either serve an empty client shell that fires slow post-load REST/Microflow calls (waterfall) or wait on server data before rendering.",
        inFullStack: "Next.js 15 PPR pre-renders the static chrome + Suspense skeletons onto CDN edges and streams personalized dynamic holes immediately in the single initial HTTP response—zero client waterfall!",
        mentalBridge: "PPR gives you the instant CDN load of a static landing page AND the live personalized widgets of Mendix in one unified HTTP stream."
      },
      realtimeExample: {
        title: "PPR Route Splitting Static Shell from Streamed Portfolio Hole",
        scenario: "NexusTrade serves the /markets/AAPL shell and skeleton instantaneously from the CDN edge while streaming the authenticated user’s live position inside Suspense.",
        code: "// app/markets/[symbol]/page.tsx\nimport { Suspense } from 'react';\nimport { MarketHeader } from '@/components/MarketHeader';       // Static / Cached\nimport { UserPositionHole } from '@/components/UserPositionHole'; // Reads cookies() + live DB\n\nexport const experimental_ppr = true;\n\nexport default async function MarketPage({ params }: { params: Promise<{ symbol: string }> }) {\n  const { symbol } = await params;\n  return (\n    <main>\n      {/* Pre-rendered into CDN Static Shell at build time */}\n      <MarketHeader symbol={symbol} />\n\n      {/* Dynamic Hole: fallback goes in Static Shell; live data streams in same HTTP response */}\n      <Suspense fallback={<div className=\"skeleton-card\">Loading position...</div>}>\n        <UserPositionHole symbol={symbol} />\n      </Suspense>\n    </main>\n  );\n}",
        walkthrough: "At build time, Next.js bakes <code>&lt;MarketHeader /&gt;</code> and <code>Loading position...</code> into static HTML on the CDN. When a trader visits, the edge sends that shell instantly while streaming <code>&lt;UserPositionHole /&gt;</code> from origin in parallel."
      },
      interviewQuestions: [
        {
          "targetFirms": "Vercel / Shopify / Amazon",
          "question": "How does Partial Prerendering (PPR) achieve both CDN-level static TTFB and live personalized `cookies()` content in a single HTTP request, and why does PPR fail if `cookies()` isn’t wrapped in `<Suspense>`?",
          "whatInterviewerExpects": "Edge sends prebuilt static shell + Suspense fallbacks immediately while simultaneously invoking the Node/Edge origin to stream dynamic holes into the open HTTP response stream; un-wrapped dynamic reads prevent generating a static shell.",
          "trapToAvoid": "Saying PPR opens two separate client fetch requests (`useEffect`)—PPR streams dynamic holes inside the SAME initial HTTP response without extra client waterfall round-trips!",
          "modelAnswer": "With PPR, Next.js pre-renders the route shell—including navbar, product chrome, and every <code>&lt;Suspense&gt;</code> fallback skeleton—into static CDN storage at build time. When a user visits, the edge flushes the static shell in &lt;20ms while simultaneously invoking the origin in the background and streaming serialized dynamic holes into the very same open HTTP stream. Calling dynamic APIs like <code>cookies()</code> outside a <code>&lt;Suspense&gt;</code> boundary causes a compile error because Next.js cannot isolate what stays static."
        },
        {
          "targetFirms": "Vercel / Shopify / Amazon",
          "question": "How does PPR eliminate the \"Client Fetch Waterfall\" compared to traditional static site + <code>useEffect</code> fetching?",
          "whatInterviewerExpects": "With <code>useEffect</code>, the browser must download HTML, download/parse JS, hydrate React, and ONLY THEN start fetching API data (3+ round trips!). With PPR, the server begins executing the dynamic database query at t=0 in parallel with streaming the static shell.",
          "trapToAvoid": "Saying PPR saves work by running fewer DB queries—it runs the same DB queries, just starting immediately at t=0 on the server instead of waiting for browser JS hydration!",
          "modelAnswer": "In classic SPA/SSG + <code>useEffect</code>, the browser has to download HTML, load JS bundles, hydrate, and only then fire an API request—adding 300–800ms of waterfall delay. With PPR, the edge sends the static shell while simultaneously triggering the origin’s dynamic Suspense hole at t=0 inside the same HTTP response."
        },
        {
          "targetFirms": "Vercel / Meta",
          "question": "Why does calling <code>await cookies()</code> at the top of <code>page.tsx</code> outside <code>&lt;Suspense&gt;</code> defeat PPR even if you only pass a boolean down?",
          "whatInterviewerExpects": "Reading <code>cookies()</code> synchronously above any Suspense boundary makes the entire page tree depend on request cookies, preventing Next.js from generating a static build-time shell.",
          "trapToAvoid": "Reading <code>cookies()</code> in the top-level page component out of habit.",
          "modelAnswer": "Because Next.js evaluates components top-down, calling <code>await cookies()</code> at the root of <code>page.tsx</code> marks the whole component dynamic before any <code>&lt;Suspense&gt;</code> boundary starts. Push dynamic API reads down into dedicated leaf components wrapped inside <code>&lt;Suspense&gt;</code>."
        }
      ],
      problemStatement: `
        <p>Implement <code>executePprShellSplit(componentTree)</code> to partition a route tree into CDN static shell nodes and dynamic Suspense holes.</p>
        <ul>
          <li><code>componentTree</code>: array of nodes <code>{ id: string, kind: 'STATIC'|'DYNAMIC'|'SUSPENSE_BOUNDARY', fallbackId?: string, children?: Node[] }</code>.</li>
          <li>Traverse depth-first maintaining <code>insideSuspense</code> (initially <code>false</code>):
            <ul>
              <li><code>'STATIC'</code>: push <code>node.id</code> to <code>staticShellIds</code> (if outside dynamic-only wrapping? Note static descendants inside Suspense can still render inside the hole unless we keep rule super crisp: if <code>!insideSuspense</code> push to <code>staticShellIds</code>; always recurse children with current <code>insideSuspense</code>!). Wait: what about <code>'SUSPENSE_BOUNDARY'</code>? Push <code>node.fallbackId || (node.id + '-fallback')</code> into <code>staticShellIds</code> (the build-time static fallback!), and traverse <code>node.children</code> with <code>insideSuspense = true</code>.</li>
              <li><code>'DYNAMIC'</code>: if <code>insideSuspense</code>, push <code>node.id</code> to <code>streamedHoleIds</code>; else push <code>node.id</code> to <code>unwrappedDynamicIds</code>!</li>
            </ul>
          </li>
          <li>Return <code>{ pprBuildValid: unwrappedDynamicIds.length === 0, staticShellIds, streamedHoleIds, unwrappedDynamicIds }</code>.</li>
        </ul>
        <pre><code>executePprShellSplit([
  { id: 'Navbar', kind: 'STATIC' },
  { id: 'UserGate', kind: 'SUSPENSE_BOUNDARY', fallbackId: 'UserSkeleton', children: [{ id: 'UserBalance', kind: 'DYNAMIC' }] }
])
// => { pprBuildValid: true, staticShellIds: ['Navbar', 'UserSkeleton'], streamedHoleIds: ['UserBalance'], unwrappedDynamicIds: [] }</code></pre>
      `,
      functionName: 'executePprShellSplit',
      starterCode: `/**
 * Splits a Next.js route tree into PPR static shell components and streamed Suspense dynamic holes.
 * @param {Array<{id: string, kind: string, fallbackId?: string, children?: Array<object>}>} componentTree
 * @returns {{pprBuildValid: boolean, staticShellIds: string[], streamedHoleIds: string[], unwrappedDynamicIds: string[]}}
 */
function executePprShellSplit(componentTree) {
  // Implement
}`,
      referenceSolution: `function executePprShellSplit(componentTree) {
  const staticShellIds = [];
  const streamedHoleIds = [];
  const unwrappedDynamicIds = [];

  function walk(nodes, insideSuspense) {
    if (!Array.isArray(nodes)) return;
    for (let i = 0; i < nodes.length; i++) {
      const node = nodes[i];
      if (node.kind === 'STATIC') {
        if (!insideSuspense) {
          staticShellIds.push(node.id);
        }
        walk(node.children, insideSuspense);
      } else if (node.kind === 'SUSPENSE_BOUNDARY') {
        staticShellIds.push(node.fallbackId || (node.id + '-fallback'));
        walk(node.children, true);
      } else if (node.kind === 'DYNAMIC') {
        if (insideSuspense) {
          streamedHoleIds.push(node.id);
        } else {
          unwrappedDynamicIds.push(node.id);
        }
      }
    }
  }

  walk(componentTree, false);

  return {
    pprBuildValid: unwrappedDynamicIds.length === 0,
    staticShellIds,
    streamedHoleIds,
    unwrappedDynamicIds
  };
}`,
      hints: [
        'Push Suspense fallback IDs into `staticShellIds` because PPR pre-renders the fallback directly into the static HTML shell.',
        'Any `DYNAMIC` node reached while `insideSuspense === false` fails PPR validation in `unwrappedDynamicIds`.'
      ],
      tests: [
        {
          description: 'Compiles static chrome plus Suspense fallbacks into static shell and isolates dynamic hole',
          input: [[
            { id: 'Navbar', kind: 'STATIC' },
            { id: 'UserGate', kind: 'SUSPENSE_BOUNDARY', fallbackId: 'UserSkeleton', children: [{ id: 'UserBalance', kind: 'DYNAMIC' }] }
          ]],
          expected: {
            pprBuildValid: true,
            staticShellIds: ['Navbar', 'UserSkeleton'],
            streamedHoleIds: ['UserBalance'],
            unwrappedDynamicIds: []
          }
        },
        {
          description: 'Fails PPR build when a dynamic component sits outside any Suspense boundary',
          input: [[
            { id: 'Header', kind: 'STATIC', children: [{ id: 'SessionCookieWidget', kind: 'DYNAMIC' }] }
          ]],
          expected: {
            pprBuildValid: false,
            staticShellIds: ['Header'],
            streamedHoleIds: [],
            unwrappedDynamicIds: ['SessionCookieWidget']
          }
        },
        {
          description: 'Supports nested Suspense boundaries safely',
          input: [[
            {
              id: 'Outer',
              kind: 'SUSPENSE_BOUNDARY',
              fallbackId: 'OuterSkel',
              children: [{ id: 'Feed', kind: 'DYNAMIC' }, { id: 'Chat', kind: 'DYNAMIC' }]
            }
          ]],
          expected: {
            pprBuildValid: true,
            staticShellIds: ['OuterSkel'],
            streamedHoleIds: ['Feed', 'Chat'],
            unwrappedDynamicIds: []
          }
        }
      ]
    },
    {
      id: 'api-31',
      title: 'Server Action Security Gate (Origin CSRF, Auth, Schema, Revalidate)',
      tier: 'Tier 4: Next.js 15 App Router & RSC',
      difficulty: 'Hard',
      xp: 200,
      conceptExplanation: `
        <p>Functions marked <code>'use server'</code> look like local RPC calls, yet Next.js compiles EVERY Server Action into a <strong>public HTTP <code>POST</code> endpoint</strong>! Even if a button isn’t rendered for non-admins, anyone can <code>curl -X POST</code> with a captured <code>Next-Action</code> ID!</p>
        <h4>Four Mandatory Server Action Checks</h4>
        <ul>
          <li><strong>1. CSRF Origin Verification:</strong> Compare request <code>Origin</code> host against <code>Host</code> (or <code>allowedForwardedHosts</code> behind reverse proxies).</li>
          <li><strong>2. Authentication &amp; RBAC:</strong> Re-verify the user session AND role inside EVERY Server Action independently!</li>
          <li><strong>3. Runtime Schema Parsing:</strong> Never trust TypeScript compile types at runtime—validate payload types and ranges (e.g. Zod).</li>
          <li><strong>4. Cache Tag Invalidation:</strong> Flush affected Data Cache tags via <code>revalidateTag()</code> on success.</li>
        </ul>
      `,
      mendixRosetta: {
        title: 'Mendix Equivalent: Microflow Security Roles + Validation Feedback',
        explanation: 'Just as Mendix enforces Microflow Role Permissions independently of page button visibility, every Next.js 15 Server Action must re-authenticate sessions, check CSRF Origin, validate DTO schemas, and revalidate tagged caches.'
      },
      interviewQuestion: {
        targetFirms: 'Vercel / Stripe / Coinbase',
        question: 'Why must every `"use server"` Server Action re-run `auth()` and Zod validation even though only authorized Client Components receive the action reference?',
        whatInterviewerExpects: 'Server Actions compile to public `POST` endpoints identified by an opaque deterministic action hash in client JS bundles; attackers extract the hash and invoke it directly via curl/Postman.',
        trapToAvoid: 'Assuming action closure IDs are secret passwords or relying on `middleware.ts` alone without per-action authorization checks!',
        modelAnswer: 'Every <code>"use server"</code> export creates a directly invokable HTTP <code>POST</code> endpoint keyed by an action ID embedded in the public client JS bundle. Treat each Server Action with zero trust just like a public REST route: verify <code>Origin</code> vs <code>Host</code> / <code>allowedOrigins</code> against CSRF, verify <code>session</code> + fine-grained resource authorization, parse arguments with Zod (remember TypeScript disappears at runtime!), execute the mutation, and call <code>revalidateTag()</code>.'
      },
      beginnerGuide: `
        <h3>Securing Next.js 15 Server Actions Like Public POST Endpoints</h3>
              <p>Writing <code>'use server'</code> inside a Next.js function feels like calling a local TypeScript helper—you pass arguments directly from a React button click! Under the hood, however, Next.js turns EVERY Server Action into a <strong>public HTTP <code>POST</code> endpoint</strong> identified by a hash in your browser JS bundle. Anyone can inspect Network DevTools and replay that POST with <code>curl</code> and fake inputs!</p>
              <h4>What Breaks in APIs Without It</h4>
              <ul>
                <li><strong>Unauthenticated Action Invocation:</strong> Hiding an Admin button in the UI doesn’t stop an attacker from calling the Server Action directly unless the action checks <code>auth()</code> and role RBAC!</li>
                <li><strong>CSRF &amp; Reverse-Proxy Spoofing:</strong> Missing <code>Origin</code> vs <code>Host</code> (or <code>allowedOrigins</code>) validation exposes state-changing mutations to cross-site requests.</li>
                <li><strong>Stale UI After Mutation:</strong> Forgetting <code>revalidateTag()</code> leaves cached Server Components showing old balances after a trade succeeds.</li>
              </ul>
              <h4>Step-by-Step Mental Model</h4>
              <ol>
                <li>Verify CSRF perimeter: extract <code>Origin</code> host and match against <code>Host</code> or <code>allowedForwardedHosts</code> (<code>403</code> on mismatch).</li>
                <li>Verify authenticated session (<code>401</code>) and required RBAC role (<code>403</code>).</li>
                <li>Validate payload types and ranges at runtime (e.g. Zod: symbol string + positive integer <code>qty</code> &rarr; <code>400</code> on failure).</li>
                <li>Execute mutation and emit <code>revalidateTag()</code> for affected caches!</li>
              </ol>
      `,
      mendixComparison: {
        inMendix: "Mendix enforces Microflow Role Access on the server independently of button visibility, and attaches CSRF tokens automatically on client runtime calls.",
        inFullStack: "Next.js 15 Server Actions auto-check <code>Origin</code> vs <code>Host</code> (configurable with <code>serverActions.allowedOrigins</code> behind proxies), while YOU must explicitly verify session, RBAC/ABAC, Zod input schemas, and <code>revalidateTag()</code> inside every action.",
        mentalBridge: "Treat every <code>\"use server\"</code> function like a Mendix Microflow exposed as an HTTP POST API: always check User Role, ownership, and input validation inside the action itself."
      },
      realtimeExample: {
        title: "Zero-Trust Next.js 15 Server Action for Order Cancellation",
        scenario: "NexusTrade’s cancelOrderAction verifies Origin CSRF, authenticates the user session, validates the orderId with Zod, checks ownership in Postgres, and purges the user’s tagged Data Cache.",
        code: "// app/actions/orders.ts\n'use server';\n\nimport { headers } from 'next/headers';\nimport { revalidateTag } from 'next/cache';\nimport { z } from 'zod';\n\nconst CancelSchema = z.object({ orderId: z.string().uuid() });\n\nexport async function cancelOrderAction(rawInput: unknown) {\n  const hdrs = await headers();\n  const originHost = new URL(hdrs.get('origin') || 'http://invalid').host;\n  if (originHost !== hdrs.get('host')) throw new Error('CSRF_FORBIDDEN');\n\n  const session = await getVerifiedSession(); // throws 401 if missing/invalid\n  if (!['TRADER', 'ADMIN'].includes(session.role)) throw new Error('FORBIDDEN');\n\n  const { orderId } = CancelSchema.parse(rawInput);\n  await db.order.update({\n    where: { id: orderId, userId: session.userId, status: 'OPEN' },\n    data: { status: 'CANCELLED' }\n  });\n\n  revalidateTag('orders:' + session.userId);\n  return { ok: true };\n}",
        walkthrough: "Notice defense-in-depth at every line: explicit host verification, session + role guard, runtime Zod UUID parsing, tenant/owner filter in SQL <code>where</code>, and user-scoped <code>revalidateTag()</code> after commit."
      },
      interviewQuestions: [
        {
          "targetFirms": "Vercel / Stripe / Coinbase",
          "question": "Why must every `\"use server\"` Server Action re-run `auth()` and Zod validation even though only authorized Client Components receive the action reference?",
          "whatInterviewerExpects": "Server Actions compile to public `POST` endpoints identified by an opaque deterministic action hash in client JS bundles; attackers extract the hash and invoke it directly via curl/Postman.",
          "trapToAvoid": "Assuming action closure IDs are secret passwords or relying on `middleware.ts` alone without per-action authorization checks!",
          "modelAnswer": "Every <code>\"use server\"</code> export creates a directly invokable HTTP <code>POST</code> endpoint keyed by an action ID embedded in the public client JS bundle. Treat each Server Action with zero trust just like a public REST route: verify <code>Origin</code> vs <code>Host</code> / <code>allowedOrigins</code> against CSRF, verify <code>session</code> + fine-grained resource authorization, parse arguments with Zod (remember TypeScript disappears at runtime!), execute the mutation, and call <code>revalidateTag()</code>."
        },
        {
          "targetFirms": "Vercel / Stripe / Coinbase",
          "question": "Behind a load balancer or reverse proxy (like Cloudflare or AWS ALB), why can Next.js Server Action CSRF checks accidentally reject valid users with <code>403</code>?",
          "whatInterviewerExpects": "The proxy rewrites <code>Host</code> to an internal service hostname (e.g. <code>localhost:3000</code> or <code>app.internal</code>) while the browser sends <code>Origin: https://app.nexustrade.com</code>; you must configure <code>experimental.serverActions.allowedOrigins</code> or compare against <code>x-forwarded-host</code> safely.",
          "trapToAvoid": "Blindly trusting <code>x-forwarded-host</code> from untrusted public clients—only trust forwarded headers injected by your own edge proxy!",
          "modelAnswer": "Reverse proxies often overwrite the internal <code>Host</code> header while preserving the browser’s public <code>Origin</code>, causing Next.js’s built-in <code>Origin !== Host</code> check to fail. Configure <code>serverActions.allowedOrigins</code> in <code>next.config.ts</code> (or validate <code>x-forwarded-host</code> against an allowlist of your own domains)."
        },
        {
          "targetFirms": "Vercel / Meta",
          "question": "Can you use Server Actions for public read/fetch operations, or why should reads stay in Server Components / GET Route Handlers?",
          "whatInterviewerExpects": "Server Actions always compile to uncacheable sequential HTTP <code>POST</code> calls (which queue/block each other in Next.js action queues and bypass HTTP GET/CDN caching). Reads belong in RSCs or <code>GET</code> Route Handlers!",
          "trapToAvoid": "Calling Server Actions inside <code>useEffect</code> to fetch initial page data!",
          "modelAnswer": "Server Actions are designed strictly for mutations: they always use <code>POST</code>, cannot be cached by CDNs, and serialize sequentially in Next.js’s client action queue. Data fetching belongs in async Server Components or cacheable <code>GET</code> Route Handlers."
        }
      ],
      problemStatement: `
        <p>Implement <code>validateServerActionPipeline(ctx)</code> enforcing CSRF Origin, Auth, Role RBAC, payload validation, and tag revalidation.</p>
        <ul>
          <li><code>ctx</code>: <code>{ origin: string|null, host: string, allowedForwardedHosts?: string[], session: { userId: string, role: string }|null, requiredRoles: string[], payload: { symbol?: string, qty?: number }, invalidateTags: string[] }</code>.</li>
          <li>Check in strict order:
            <ol>
              <li>Extract host from <code>ctx.origin</code> by stripping protocol <code>/^https?:\\/\\//i</code> and any trailing slash. If missing or not matching <code>ctx.host</code> or <code>ctx.allowedForwardedHosts</code> &rarr; <code>{ ok: false, status: 403, error: 'CSRF_ORIGIN_MISMATCH', revalidatedTags: [] }</code>.</li>
              <li>If <code>!ctx.session || !ctx.session.userId</code> &rarr; <code>{ ok: false, status: 401, error: 'UNAUTHENTICATED', revalidatedTags: [] }</code>.</li>
              <li>If <code>ctx.requiredRoles.length &gt; 0 &amp;&amp; !ctx.requiredRoles.includes(ctx.session.role)</code> &rarr; <code>{ ok: false, status: 403, error: 'FORBIDDEN', revalidatedTags: [] }</code>.</li>
              <li>Validate <code>payload</code>: non-empty string <code>symbol</code> and positive integer <code>qty</code>; else &rarr; <code>{ ok: false, status: 400, error: 'INVALID_INPUT', revalidatedTags: [] }</code>.</li>
            </ol>
          </li>
          <li>On pass: return <code>{ ok: true, status: 200, error: null, revalidatedTags: ctx.invalidateTags.slice() }</code>.</li>
        </ul>
        <pre><code>validateServerActionPipeline({
  origin: 'https://nexustrade.io', host: 'nexustrade.io',
  session: { userId: 'u1', role: 'TRADER' }, requiredRoles: ['TRADER'],
  payload: { symbol: 'NVDA', qty: 10 }, invalidateTags: ['orders-u1']
})</code></pre>
      `,
      functionName: 'validateServerActionPipeline',
      starterCode: `/**
 * Executes CSRF Origin, session auth, RBAC, DTO validation, and tag revalidation for Server Actions.
 * @param {{origin: string|null, host: string, allowedForwardedHosts?: string[], session: {userId: string, role: string}|null, requiredRoles: string[], payload: {symbol?: string, qty?: number}, invalidateTags: string[]}} ctx
 * @returns {{ok: boolean, status: number, error: string|null, revalidatedTags: string[]}}
 */
function validateServerActionPipeline(ctx) {
  // Implement
}`,
      referenceSolution: `function validateServerActionPipeline(ctx) {
  if (!ctx.origin || typeof ctx.origin !== 'string') {
    return { ok: false, status: 403, error: 'CSRF_ORIGIN_MISMATCH', revalidatedTags: [] };
  }

  const originHost = ctx.origin.replace(/^https?:\\/\\//i, '').replace(/\\/.*$/, '');
  const allowedHosts = [ctx.host].concat(ctx.allowedForwardedHosts || []);
  if (!allowedHosts.includes(originHost)) {
    return { ok: false, status: 403, error: 'CSRF_ORIGIN_MISMATCH', revalidatedTags: [] };
  }

  if (!ctx.session || !ctx.session.userId) {
    return { ok: false, status: 401, error: 'UNAUTHENTICATED', revalidatedTags: [] };
  }

  if (Array.isArray(ctx.requiredRoles) && ctx.requiredRoles.length > 0 && !ctx.requiredRoles.includes(ctx.session.role)) {
    return { ok: false, status: 403, error: 'FORBIDDEN', revalidatedTags: [] };
  }

  const p = ctx.payload || {};
  const validSymbol = typeof p.symbol === 'string' && p.symbol.trim().length > 0;
  const validQty = typeof p.qty === 'number' && Number.isInteger(p.qty) && p.qty > 0;
  if (!validSymbol || !validQty) {
    return { ok: false, status: 400, error: 'INVALID_INPUT', revalidatedTags: [] };
  }

  return {
    ok: true,
    status: 200,
    error: null,
    revalidatedTags: (ctx.invalidateTags || []).slice()
  };
}`,
      hints: [
        'Always verify `Origin` against both `Host` and reverse-proxy `allowedForwardedHosts` before trusting the request.',
        'Re-check session existence (`401`), role membership (`403`), and runtime Zod-like payload checks (`400`) inside every action.'
      ],
      tests: [
        {
          description: 'Authorizes valid trader Server Action and triggers tag revalidation',
          input: [{
            origin: 'https://nexustrade.io',
            host: 'nexustrade.io',
            session: { userId: 'u1', role: 'TRADER' },
            requiredRoles: ['TRADER', 'ADMIN'],
            payload: { symbol: 'NVDA', qty: 10 },
            invalidateTags: ['orders-u1']
          }],
          expected: { ok: true, status: 200, error: null, revalidatedTags: ['orders-u1'] }
        },
        {
          description: 'Blocks forged cross-origin curl/CSRF attack with 403',
          input: [{
            origin: 'https://evil.attacker.com',
            host: 'nexustrade.io',
            allowedForwardedHosts: ['edge.nexustrade.io'],
            session: { userId: 'u1', role: 'TRADER' },
            requiredRoles: ['TRADER'],
            payload: { symbol: 'NVDA', qty: 10 },
            invalidateTags: ['orders-u1']
          }],
          expected: { ok: false, status: 403, error: 'CSRF_ORIGIN_MISMATCH', revalidatedTags: [] }
        },
        {
          description: 'Rejects negative or fractional share quantities with 400 INVALID_INPUT',
          input: [{
            origin: 'https://edge.nexustrade.io',
            host: 'internal-next:3000',
            allowedForwardedHosts: ['edge.nexustrade.io'],
            session: { userId: 'u1', role: 'TRADER' },
            requiredRoles: ['TRADER'],
            payload: { symbol: 'NVDA', qty: -5 },
            invalidateTags: ['orders-u1']
          }],
          expected: { ok: false, status: 400, error: 'INVALID_INPUT', revalidatedTags: [] }
        }
      ]
    },
    {
      id: 'api-32',
      title: 'Next.js Edge Middleware Matcher, Rewrite & Security Headers',
      tier: 'Tier 4: Next.js 15 App Router & RSC',
      difficulty: 'Hard',
      xp: 200,
      conceptExplanation: `
        <p><code>middleware.ts</code> runs BEFORE cached routes and route handlers match—making it ideal for ultra-fast path exclusions, auth cookie redirects, tenant rewrites (<code>NextResponse.rewrite()</code>), and global security headers!</p>
        <h4>Middleware Guardrails</h4>
        <ul>
          <li><strong>Always Exclude Static Assets:</strong> Skip <code>/_next/static</code> and icons via <code>config.matcher</code> so middleware doesn't pay latency on images/CSS!</li>
          <li><strong>Never Perform Full DB Queries Alone:</strong> Remember CVE-2025-29927 (middleware bypass awareness) and performance limits—use middleware for fast routing/redirects/headers while ALWAYS verifying session tokens again inside your Data Access Layer!</li>
        </ul>
      `,
      mendixRosetta: {
        title: 'Mendix Equivalent: Custom RequestHandler Filter vs Next.js middleware.ts',
        explanation: 'Registering a Mendix RequestHandler intercepts incoming HTTP paths before microflows trigger. Next.js middleware.ts performs prefix filtering, internal tenant rewrites, and login redirects in sub-millisecond edge hops.'
      },
      interviewQuestion: {
        targetFirms: 'Vercel / Cloudflare / Atlassian',
        question: 'Contrast `NextResponse.redirect()` vs `NextResponse.rewrite()`, and explain why relying SOLELY on `middleware.ts` for database authorization is dangerous (including CVE-2025-29927 lessons).',
        whatInterviewerExpects: '`redirect` returns 307 changing the client address bar URL; `rewrite` transparently renders an internal route without changing the client URL; defense-in-depth requires DAL/handler auth checks because internal headers/bypasses (like CVE-2025-29927 `x-middleware-subrequest`) can subvert boundary-only guards.',
        trapToAvoid: 'Saying Edge Middleware has full Node.js `fs` and native TCP Postgres pooling without caveats—Edge Runtime omits Node built-ins unless explicitly opting into Next 15.2+ Node middleware.',
        modelAnswer: '<code>NextResponse.redirect()</code> issues a <code>307</code> HTTP redirect instructing the browser to change URLs (e.g. <code>/login</code>), whereas <code>NextResponse.rewrite()</code> silently proxies the request internally to a rewritten path (like multi-tenant <code>/tenants/acme/dashboard</code>) while keeping the browser bar clean. Crucially, never treat <code>middleware.ts</code> as your only auth wall—historical bypasses like CVE-2025-29927 prove security checks MUST be enforced inside your actual Server Components, Server Actions, and Data Access Layer too!'
      },
      beginnerGuide: `
        <h3>Fast Edge Routing &amp; Headers with Next.js Middleware</h3>
              <p><code>middleware.ts</code> sits at the very front door of your Next.js 15 app—running <em>before</em> cached pages or Route Handlers execute. It is perfect for ultra-fast tasks like skipping static assets, redirecting unauthenticated users to <code>/login</code>, rewriting multi-tenant subdomains cleanly behind the scenes, and stamping security headers (CSP, HSTS) on every response.</p>
              <h4>What Breaks in APIs Without It</h4>
              <ul>
                <li><strong>Paying Auth Latency on Every PNG/CSS File:</strong> Forgetting to exclude <code>/_next/static</code> or images runs middleware logic on hundreds of static asset requests!</li>
                <li><strong>Single-Point-of-Failure Auth (CVE-2025-29927 Lesson):</strong> Relying ONLY on <code>middleware.ts</code> without re-checking sessions inside Server Components and Data Access Layers leaves apps exposed if a routing/header bypass ever occurs!</li>
              </ul>
              <h4>Step-by-Step Mental Model</h4>
              <ol>
                <li>Check <code>excludePrefixes</code> first: bypass immediately for static assets without modifying routes.</li>
                <li>Evaluate auth gates on protected paths: unauthenticated requests get redirected (<code>307 &rarr; /login</code>).</li>
                <li>Apply internal <code>rewrites</code> (e.g. clean URL stays <code>/dashboard</code> in browser while serving <code>/tenants/acme/dashboard</code>).</li>
                <li>Inject global security headers onto the final response.</li>
              </ol>
      `,
      mendixComparison: {
        inMendix: "Mendix custom Java <code>RequestHandler</code>s intercept HTTP prefixes globally before page/REST routing, requiring manual path exclusions and careful thread safety.",
        inFullStack: "Next.js <code>middleware.ts</code> uses declarative <code>config.matcher</code> patterns and lightweight <code>NextResponse.redirect()</code> / <code>NextResponse.rewrite()</code> at Edge latency—paired with mandatory DAL auth checks inside pages/actions.",
        mentalBridge: "<code>NextResponse.rewrite()</code> works like an internal reverse-proxy alias in front of your pages, while <code>config.matcher</code> keeps static images off your auth path."
      },
      realtimeExample: {
        title: "Multi-Tenant Rewrite & Security Header Middleware (middleware.ts)",
        scenario: "NexusTrade uses middleware.ts to bypass static bundles, redirect unauthenticated /terminal traffic to /login, rewrite tenant subdomains internally, and stamp X-Frame-Options/CSP headers.",
        code: "// middleware.ts\nimport { NextResponse, type NextRequest } from 'next/server';\n\nexport const config = {\n  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'] // Exclude static assets!\n};\n\nexport function middleware(req: NextRequest) {\n  const { pathname } = req.nextUrl;\n  const hasSession = Boolean(req.cookies.get('nx_session')?.value);\n\n  if (pathname.startsWith('/terminal') && !hasSession) {\n    return NextResponse.redirect(new URL('/login', req.url)); // 307 to /login\n  }\n\n  const host = req.headers.get('host') || '';\n  const tenant = host.split('.')[0];\n  const res = tenant !== 'app'\n    ? NextResponse.rewrite(new URL('/tenants/' + tenant + pathname, req.url))\n    : NextResponse.next();\n\n  res.headers.set('X-Frame-Options', 'DENY');\n  res.headers.set('X-Content-Type-Options', 'nosniff');\n  return res;\n}",
        walkthrough: "Excluding <code>_next/static</code> in <code>config.matcher</code> saves 90% of middleware invocations. Notice also that checking cookie presence in middleware is only an optimistic UX redirect—the actual Server Component still cryptographically verifies the JWT in the DAL!"
      },
      interviewQuestions: [
        {
          "targetFirms": "Vercel / Cloudflare / Atlassian",
          "question": "Contrast `NextResponse.redirect()` vs `NextResponse.rewrite()`, and explain why relying SOLELY on `middleware.ts` for database authorization is dangerous (including CVE-2025-29927 lessons).",
          "whatInterviewerExpects": "`redirect` returns 307 changing the client address bar URL; `rewrite` transparently renders an internal route without changing the client URL; defense-in-depth requires DAL/handler auth checks because internal headers/bypasses (like CVE-2025-29927 `x-middleware-subrequest`) can subvert boundary-only guards.",
          "trapToAvoid": "Saying Edge Middleware has full Node.js `fs` and native TCP Postgres pooling without caveats—Edge Runtime omits Node built-ins unless explicitly opting into Next 15.2+ Node middleware.",
          "modelAnswer": "<code>NextResponse.redirect()</code> issues a <code>307</code> HTTP redirect instructing the browser to change URLs (e.g. <code>/login</code>), whereas <code>NextResponse.rewrite()</code> silently proxies the request internally to a rewritten path (like multi-tenant <code>/tenants/acme/dashboard</code>) while keeping the browser bar clean. Crucially, never treat <code>middleware.ts</code> as your only auth wall—historical bypasses like CVE-2025-29927 prove security checks MUST be enforced inside your actual Server Components, Server Actions, and Data Access Layer too!"
        },
        {
          "targetFirms": "Vercel / Cloudflare / Atlassian",
          "question": "What was the root cause of CVE-2025-29927 in Next.js, and what architectural rule prevents similar middleware bypasses forever?",
          "whatInterviewerExpects": "CVE-2025-29927 allowed attackers to spoof the internal <code>x-middleware-subrequest</code> header so Next.js skipped running <code>middleware.ts</code> completely. The permanent rule: Defense-in-Depth—ALWAYS authenticate and authorize inside your Data Access Layer / Server Actions / Route Handlers, treating middleware purely as an optimistic UX layer!",
          "trapToAvoid": "Saying \"updating Next.js alone means we never need auth checks inside Server Components or API handlers\".",
          "modelAnswer": "In CVE-2025-29927, forging an internal <code>x-middleware-subrequest</code> header tricked older Next.js versions into bypassing <code>middleware.ts</code> entirely. Beyond patching Next.js and stripping internal headers at the edge proxy, the enduring architectural rule is Defense-in-Depth: every Server Component, Server Action, and API route MUST verify session + RBAC inside its Data Access Layer."
        },
        {
          "targetFirms": "Vercel / Stripe",
          "question": "Why are full ORM/PostgreSQL TCP pools traditionally avoided inside Next.js Edge Middleware?",
          "whatInterviewerExpects": "The V8 Edge Runtime lacks Node.js raw TCP sockets (<code>net</code>/<code>tls</code>) and runs far from primary databases, adding multi-region RTT latency to every single page hit unless using stateless JWT verification or HTTP-based Edge Redis/KV.",
          "trapToAvoid": "Trying to import standard <code>pg</code> pool inside Edge Middleware without checking runtime compatibility.",
          "modelAnswer": "Edge Middleware runs in lightweight V8 isolates close to users (without raw Node TCP sockets unless opting into Next 15.2+ Node middleware) and shouldn’t pay a cross-region database round-trip on every request. Verify stateless HMAC/EdDSA tokens or lightweight HTTP KV lookups at the edge, and save heavy DB checks for the origin DAL."
        }
      ],
      problemStatement: `
        <p>Implement <code>runEdgeMiddlewareChain(req, rules)</code> evaluating Next.js middleware matching, redirects, rewrites, and security header injection.</p>
        <ul>
          <li><code>req</code>: <code>{ pathname: string, isAuthenticated: boolean }</code>.</li>
          <li><code>rules</code>: <code>{ excludePrefixes: string[], protectedPrefixes: string[], rewrites: Record&lt;string, string&gt;, securityHeaders: Record&lt;string, string&gt; }</code>.</li>
          <li>Evaluate in strict order:
            <ol>
              <li>If <code>req.pathname</code> starts with any prefix in <code>excludePrefixes</code> &rarr; <code>{ action: 'BYPASS', targetPath: req.pathname, status: 200, injectedHeaders: {} }</code>.</li>
              <li>If <code>req.pathname</code> starts with any prefix in <code>protectedPrefixes</code> and <code>!req.isAuthenticated</code> &rarr; <code>{ action: 'REDIRECT', targetPath: '/login?from=' + encodeURIComponent(req.pathname), status: 307, injectedHeaders: Object.assign({}, rules.securityHeaders) }</code>.</li>
              <li>If <code>rules.rewrites[req.pathname]</code> exists &rarr; <code>{ action: 'REWRITE', targetPath: rules.rewrites[req.pathname], status: 200, injectedHeaders: Object.assign({}, rules.securityHeaders) }</code>.</li>
              <li>Otherwise &rarr; <code>{ action: 'NEXT', targetPath: req.pathname, status: 200, injectedHeaders: Object.assign({}, rules.securityHeaders) }</code>.</li>
            </ol>
          </li>
        </ul>
        <pre><code>runEdgeMiddlewareChain(
  { pathname: '/desk/orders', isAuthenticated: false },
  { excludePrefixes: ['/_next'], protectedPrefixes: ['/desk'], rewrites: {}, securityHeaders: { 'X-Frame-Options': 'DENY' } }
)
// => { action: 'REDIRECT', targetPath: '/login?from=%2Fdesk%2Forders', status: 307, injectedHeaders: { 'X-Frame-Options': 'DENY' } }</code></pre>
      `,
      functionName: 'runEdgeMiddlewareChain',
      starterCode: `/**
 * Executes Edge Middleware path exclusions, auth redirects, internal rewrites, and security headers.
 * @param {{pathname: string, isAuthenticated: boolean}} req
 * @param {{excludePrefixes: string[], protectedPrefixes: string[], rewrites: Record<string, string>, securityHeaders: Record<string, string>}} rules
 * @returns {{action: string, targetPath: string, status: number, injectedHeaders: Record<string, string>}}
 */
function runEdgeMiddlewareChain(req, rules) {
  // Implement
}`,
      referenceSolution: `function runEdgeMiddlewareChain(req, rules) {
  const path = req.pathname;
  const excludes = rules.excludePrefixes || [];
  for (let i = 0; i < excludes.length; i++) {
    if (path.startsWith(excludes[i])) {
      return { action: 'BYPASS', targetPath: path, status: 200, injectedHeaders: {} };
    }
  }

  const headersCopy = Object.assign({}, rules.securityHeaders || {});
  const protectedList = rules.protectedPrefixes || [];
  for (let i = 0; i < protectedList.length; i++) {
    if (path.startsWith(protectedList[i]) && !req.isAuthenticated) {
      return {
        action: 'REDIRECT',
        targetPath: '/login?from=' + encodeURIComponent(path),
        status: 307,
        injectedHeaders: headersCopy
      };
    }
  }

  if (rules.rewrites && Object.prototype.hasOwnProperty.call(rules.rewrites, path)) {
    return {
      action: 'REWRITE',
      targetPath: rules.rewrites[path],
      status: 200,
      injectedHeaders: headersCopy
    };
  }

  return {
    action: 'NEXT',
    targetPath: path,
    status: 200,
    injectedHeaders: headersCopy
  };
}`,
      hints: [
        'Short-circuit asset prefixes (`/_next`) immediately with `BYPASS` before running auth checks or header injection.',
        'URL-encode the protected pathname into `/login?from=...` on `307 REDIRECT` and preserve internal paths cleanly on `200 REWRITE`.'
      ],
      tests: [
        {
          description: 'Redirects unauthenticated protected route access to /login with encoded return path',
          input: [
            { pathname: '/desk/orders', isAuthenticated: false },
            {
              excludePrefixes: ['/_next'],
              protectedPrefixes: ['/desk'],
              rewrites: {},
              securityHeaders: { 'X-Frame-Options': 'DENY' }
            }
          ],
          expected: {
            action: 'REDIRECT',
            targetPath: '/login?from=%2Fdesk%2Forders',
            status: 307,
            injectedHeaders: { 'X-Frame-Options': 'DENY' }
          }
        },
        {
          description: 'Rewrites authenticated public alias internally while attaching security headers',
          input: [
            { pathname: '/market', isAuthenticated: true },
            {
              excludePrefixes: ['/_next'],
              protectedPrefixes: ['/desk'],
              rewrites: { '/market': '/tenants/global/ticker' },
              securityHeaders: { 'X-Content-Type-Options': 'nosniff' }
            }
          ],
          expected: {
            action: 'REWRITE',
            targetPath: '/tenants/global/ticker',
            status: 200,
            injectedHeaders: { 'X-Content-Type-Options': 'nosniff' }
          }
        },
        {
          description: 'Bypasses static /_next asset requests with zero overhead',
          input: [
            { pathname: '/_next/static/chunk.js', isAuthenticated: false },
            {
              excludePrefixes: ['/_next'],
              protectedPrefixes: ['/desk'],
              rewrites: {},
              securityHeaders: { 'X-Frame-Options': 'DENY' }
            }
          ],
          expected: {
            action: 'BYPASS',
            targetPath: '/_next/static/chunk.js',
            status: 200,
            injectedHeaders: {}
          }
        }
      ]
    },
    {
      id: 'api-33',
      title: 'Request-Scoped React.cache() Deduplication & Leak Prevention',
      tier: 'Tier 4: Next.js 15 App Router & RSC',
      difficulty: 'Hard',
      xp: 200,
      conceptExplanation: `
        <p>In Next.js Server Components, both <code>layout.tsx</code>, <code>generateMetadata()</code>, and nested <code>&lt;PortfolioPanel /&gt;</code> call <code>getCurrentUser()</code> or <code>getPortfolio(id)</code>—without needing prop drilling! Wrapping direct DB calls in <strong><code>React.cache()</code></strong> deduplicates them within a single HTTP render pass!</p>
        <h4>Why Request Scoping Beats Module-Level Maps</h4>
        <ul>
          <li>A naive module-level <code>const cache = new Map()</code> persists across requests—so Request B for Alice can read Request A's private data for Bob!</li>
          <li><strong><code>React.cache(fn)</code></strong> isolates memoization strictly per <code>requestId</code> lifecycle (<code>AsyncLocalStorage</code> / render store) and discards it completely once the response finishes!</li>
        </ul>
      `,
      mendixRosetta: {
        title: 'Mendix Equivalent: Microflow Variable Scope vs Request-Scoped React.cache()',
        explanation: 'Passing the retrieved Account parameter down 4 sub-microflows avoids duplicate queries in Mendix. React.cache() achieves identical single-query reuse across deeply decoupled Server Components without prop drilling—and never leaks data across HTTP requests.'
      },
      interviewQuestion: {
        targetFirms: 'Vercel / Meta / Linear',
        question: 'Compare Next.js `fetch()` Data Cache vs `React.cache(dbQuery)`—which shares data across users and which stays strictly isolated to one HTTP request?',
        whatInterviewerExpects: '`React.cache()` memoizes arbitrary async JS/Prisma/Drizzle functions strictly for ONE single server render/request (`AsyncLocalStorage` lifecycle); `fetch()` Data Cache persists across HTTP requests globally unless tagged/un-cached.',
        trapToAvoid: 'Using a global module-level `Map()` or `lru-cache` to memoize `getCurrentUser()` without keying by session/request—causing catastrophic cross-user data leaks!',
        modelAnswer: '<code>React.cache()</code> provides <strong>per-request memoization</strong>: if <code>generateMetadata()</code>, <code>layout.tsx</code>, and three child Server Components all call <code>await getUser(userId)</code> during one page load, PostgreSQL executes once, and the cache evaporates when the HTTP request finishes—eliminating cross-request PII leaks. By contrast, Next.js <strong>Data Cache</strong> (or <code>"use cache"</code>) persists across distinct users/requests and must never hold un-scoped private session objects.'
      },
      beginnerGuide: `
        <h3>Deduplicating Duplicate DB Calls Within One Request via React.cache()</h3>
              <p>In Next.js App Router, <code>generateMetadata()</code>, <code>layout.tsx</code>, and three nested Server Components (<code>&lt;Header /&gt;</code>, <code>&lt;Portfolio /&gt;</code>, <code>&lt;Alerts /&gt;</code>) all need the current trader’s account! In old React, you either fetched once at the top and drilled props down 6 layers, or fetched 5 times! Wrapping <code>getCurrentTrader</code> in <strong><code>React.cache()</code></strong> lets every component call it directly while PostgreSQL runs <strong>only once</strong>—and automatically throws away the cache the millisecond that user’s HTTP request finishes!</p>
              <h4>What Breaks in APIs Without It</h4>
              <ul>
                <li><strong>Cross-User Leaks from Global Maps:</strong> Caching <code>getCurrentUser()</code> in a normal module-level <code>const cache = new Map()</code> lets Bob’s request read Alice’s cached bank balance!</li>
                <li><strong>5x Duplicate SQL Queries:</strong> Calling un-memoized Prisma helpers across sibling Server Components hammers DB pools on every page load.</li>
              </ul>
              <h4>Step-by-Step Mental Model</h4>
              <ol>
                <li>Wrap database/DAL functions with <code>React.cache(fn)</code>.</li>
                <li>During one HTTP request (<code>requestId</code>), key memoization by <code>(requestId, fnName, args)</code>.</li>
                <li>First call executes SQL (<code>CACHE_MISS_DB</code>); subsequent calls in the same render pass return the memoized result/Promise (<code>MEMO_HIT</code>).</li>
                <li>When a different <code>requestId</code> arrives—even concurrently!—its cache is 100% isolated so zero data crosses between users.</li>
              </ol>
      `,
      mendixComparison: {
        inMendix: "Mendix avoids duplicate database queries by retrieving an Entity once in a parent Microflow and passing that object explicitly as a parameter into Sub-Microflows.",
        inFullStack: "Next.js Server Components eliminate prop drilling via <code>React.cache()</code>, which uses Node <code>AsyncLocalStorage</code> under the hood to scope memoization strictly to the current HTTP request.",
        mentalBridge: "<code>React.cache()</code> gives you the single-query efficiency of passing a Mendix Microflow parameter down sub-flows without having to pass props through 6 React components."
      },
      realtimeExample: {
        title: "Request-Scoped React.cache() DAL Helper Shared Across Metadata & UI",
        scenario: "Both generateMetadata() and nested Server Components call getPortfolioSummary(accountId) during one Next.js render—executing SQL once while staying 100% isolated per HTTP request.",
        code: "// lib/dal/portfolio.ts\nimport 'server-only';\nimport { cache } from 'react';\n\n// React.cache memoizes ONLY for the duration of a single server render / HTTP request!\nexport const getPortfolioSummary = cache(async (accountId: string) => {\n  console.log('Executing PostgreSQL query for', accountId);\n  return db.portfolio.findUniqueOrThrow({ where: { accountId } });\n});\n\n// app/portfolio/[id]/page.tsx\nexport async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {\n  const { id } = await params;\n  const p = await getPortfolioSummary(id); // 1st call -> hits PostgreSQL\n  return { title: p.accountName + ' | NexusTrade' };\n}\n\nexport default async function PortfolioPage({ params }: { params: Promise<{ id: string }> }) {\n  const { id } = await params;\n  const p = await getPortfolioSummary(id); // 2nd call in SAME request -> instant React.cache HIT!\n  return <PortfolioOverview summary={p} />;\n}",
        walkthrough: "Even though <code>generateMetadata</code> and <code>PortfolioPage</code> run independently, <code>React.cache()</code> deduplicates the database query within that request and automatically evicts it when the response ends—preventing stale reads on the next request."
      },
      interviewQuestions: [
        {
          "targetFirms": "Vercel / Meta / Linear",
          "question": "Compare Next.js `fetch()` Data Cache vs `React.cache(dbQuery)`—which shares data across users and which stays strictly isolated to one HTTP request?",
          "whatInterviewerExpects": "`React.cache()` memoizes arbitrary async JS/Prisma/Drizzle functions strictly for ONE single server render/request (`AsyncLocalStorage` lifecycle); `fetch()` Data Cache persists across HTTP requests globally unless tagged/un-cached.",
          "trapToAvoid": "Using a global module-level `Map()` or `lru-cache` to memoize `getCurrentUser()` without keying by session/request—causing catastrophic cross-user data leaks!",
          "modelAnswer": "<code>React.cache()</code> provides <strong>per-request memoization</strong>: if <code>generateMetadata()</code>, <code>layout.tsx</code>, and three child Server Components all call <code>await getUser(userId)</code> during one page load, PostgreSQL executes once, and the cache evaporates when the HTTP request finishes—eliminating cross-request PII leaks. By contrast, Next.js <strong>Data Cache</strong> (or <code>\"use cache\"</code>) persists across distinct users/requests and must never hold un-scoped private session objects."
        },
        {
          "targetFirms": "Vercel / Meta / Linear",
          "question": "Why does <code>React.cache()</code> fail to deduplicate if you pass a fresh inline object literal like <code>getOrders({ userId: \"u1\" })</code> on every call?",
          "whatInterviewerExpects": "<code>React.cache()</code> uses shallow/reference equality (<code>Object.is</code>) on arguments—two different object references <code>{ userId: \"u1\" } !== { userId: \"u1\" }</code> count as cache misses! Pass primitive arguments (<code>\"u1\"</code>) instead.",
          "trapToAvoid": "Passing freshly constructed options objects into <code>React.cache()</code> functions and assuming deep equality!",
          "modelAnswer": "<code>React.cache()</code> compares arguments by reference equality (<code>Object.is</code>), not deep JSON equality. Passing <code>getOrders({ status: \"OPEN\" })</code> twice creates two distinct object references and misses the cache every time! Always pass primitive arguments like strings/numbers/booleans."
        },
        {
          "targetFirms": "Vercel / Stripe",
          "question": "How does <code>React.cache()</code> isolate concurrent requests inside one single-threaded Node.js process?",
          "whatInterviewerExpects": "React / Next.js binds a fresh request-scoped cache store onto Node’s <code>AsyncLocalStorage</code> per incoming render/request, so interleaved <code>await</code>s in Request A and Request B never touch each other’s memoization maps.",
          "trapToAvoid": "Thinking Node’s single thread runs one HTTP request to completion before starting the next—<code>await</code> interleaves requests constantly!",
          "modelAnswer": "Because Node.js interleaves concurrent async requests across <code>await</code> boundaries, React binds each request’s memoization map to Node’s <code>AsyncLocalStorage</code> context. Any async call chain inside Request A reads only Request A’s store while Request B reads Request B’s store."
        }
      ],
      problemStatement: `
        <p>Implement <code>deduplicateReactCacheCalls(calls)</code> modeling request-scoped <code>React.cache()</code> deduplication across interleaved requests.</p>
        <ul>
          <li><code>calls</code>: chronological array of <code>{ requestId: string, fnName: string, args: any[] }</code>.</li>
          <li>Scope memoization strictly by tuple <code>(requestId, fnName, JSON.stringify(args))</code>.</li>
          <li>For each call:
            <ul>
              <li>If that exact key already executed within the SAME <code>requestId</code>: increment <code>memoHits</code> and record <code>cacheHit: true</code>.</li>
              <li>Else: increment <code>dbExecutions</code>, store in that request's memo table, and record <code>cacheHit: false</code> (even if a DIFFERENT <code>requestId</code> ran the identical <code>fnName</code> + <code>args</code>!).</li>
            </ul>
          </li>
          <li>Return <code>{ totalCalls: calls.length, dbExecutions, memoHits, trace }</code> where <code>trace</code> contains <code>{ requestId, fnName, cacheHit }</code> per call.</li>
        </ul>
        <pre><code>deduplicateReactCacheCalls([
  { requestId: 'r1', fnName: 'getUser', args: ['u1'] },
  { requestId: 'r2', fnName: 'getUser', args: ['u1'] },
  { requestId: 'r1', fnName: 'getUser', args: ['u1'] }
])
// => dbExecutions: 2 (r1 miss, r2 miss = no leak!), memoHits: 1 (r1 second call)</code></pre>
      `,
      functionName: 'deduplicateReactCacheCalls',
      starterCode: `/**
 * Simulates per-request React.cache() deduplication isolated strictly across HTTP requests.
 * @param {Array<{requestId: string, fnName: string, args: any[]}>} calls
 * @returns {{totalCalls: number, dbExecutions: number, memoHits: number, trace: Array<{requestId: string, fnName: string, cacheHit: boolean}>}}
 */
function deduplicateReactCacheCalls(calls) {
  // Implement
}`,
      referenceSolution: `function deduplicateReactCacheCalls(calls) {
  const reqCaches = {};
  const trace = [];
  let dbExecutions = 0;
  let memoHits = 0;

  for (let i = 0; i < calls.length; i++) {
    const c = calls[i];
    if (!reqCaches[c.requestId]) {
      reqCaches[c.requestId] = {};
    }
    const argKey = c.fnName + '::' + JSON.stringify(c.args || []);
    const hit = Object.prototype.hasOwnProperty.call(reqCaches[c.requestId], argKey);
    if (hit) {
      memoHits++;
    } else {
      dbExecutions++;
      reqCaches[c.requestId][argKey] = true;
    }
    trace.push({ requestId: c.requestId, fnName: c.fnName, cacheHit: hit });
  }

  return {
    totalCalls: calls.length,
    dbExecutions,
    memoHits,
    trace
  };
}`,
      hints: [
        'Nest memoization dictionaries under `reqCaches[call.requestId]` so separate requests never share cached DB results.',
        'Include serialized `args` inside the per-request cache key so `getOrder("A")` and `getOrder("B")` miss cleanly.'
      ],
      tests: [
        {
          description: 'Deduplicates repeated calls inside r1 while keeping interleaved r2 completely isolated',
          input: [[
            { requestId: 'r1', fnName: 'getUser', args: ['u1'] },
            { requestId: 'r2', fnName: 'getUser', args: ['u1'] },
            { requestId: 'r1', fnName: 'getUser', args: ['u1'] }
          ]],
          expected: {
            totalCalls: 3,
            dbExecutions: 2,
            memoHits: 1,
            trace: [
              { requestId: 'r1', fnName: 'getUser', cacheHit: false },
              { requestId: 'r2', fnName: 'getUser', cacheHit: false },
              { requestId: 'r1', fnName: 'getUser', cacheHit: true }
            ]
          }
        },
        {
          description: 'Distinguishes distinct arguments within the same request',
          input: [[
            { requestId: 'r1', fnName: 'getOrder', args: ['o1'] },
            { requestId: 'r1', fnName: 'getOrder', args: ['o2'] },
            { requestId: 'r1', fnName: 'getOrder', args: ['o1'] }
          ]],
          expected: {
            totalCalls: 3,
            dbExecutions: 2,
            memoHits: 1,
            trace: [
              { requestId: 'r1', fnName: 'getOrder', cacheHit: false },
              { requestId: 'r1', fnName: 'getOrder', cacheHit: false },
              { requestId: 'r1', fnName: 'getOrder', cacheHit: true }
            ]
          }
        },
        {
          description: 'Handles empty trace gracefully',
          input: [[]],
          expected: { totalCalls: 0, dbExecutions: 0, memoHits: 0, trace: [] }
        }
      ]
    },
    {
      id: 'api-34',
      title: 'Next.js 15 after() Non-Blocking Telemetry & Isolated Failure Scheduler',
      tier: 'Tier 4: Next.js 15 App Router & RSC',
      difficulty: 'Hard',
      xp: 200,
      conceptExplanation: `
        <p>Writing an audit log or flushing analytics synchronously inside a Route Handler delays the user's response. Yet firing an un-awaited Promise (<code>void trackAnalytics()</code>) in Serverless environments causes AWS Lambda / Vercel Workers to freeze/kill the VM the microsecond the HTTP response finishes—dropping telemetry mid-flight!</p>
        <h4>Next.js 15 <code>after()</code> Lifecycle</h4>
        <ul>
          <li><strong>Zero User TTFB Penalty:</strong> HTTP <code>200</code> flushes at <code>responseLatencyMs</code> cleanly without waiting for analytics or cache warmers.</li>
          <li><strong>Safe Background Lifetime + Isolation:</strong> <code>after(() => ...)</code> holds the worker open (<code>waitUntil</code>) until callbacks settle, isolating failures so one crashing telemetry script never turns user HTTP 200 into 500 or aborts sibling callbacks!</li>
        </ul>
      `,
      mendixRosetta: {
        title: 'Mendix Equivalent: Microflow Task Queue Async Log vs Next.js 15 after()',
        explanation: 'Triggering non-blocking background work via a Mendix Task Queue keeps user button clicks snappy while persisting audit logs safely after UI completion. Next.js 15 after() achieves this in serverless functions without prematurely freezing the container.'
      },
      interviewQuestion: {
        targetFirms: 'Vercel / Cloudflare / Stripe',
        question: 'Why does firing a naked `void sendTelemetry()` Promise lose events on AWS Lambda or Vercel, and how does Next.js 15 `after()` solve it?',
        whatInterviewerExpects: 'Serverless compute platforms freeze the CPU execution context immediately upon sending the HTTP response unless registered via platform `waitUntil()` hooks; `after()` integrates with `waitUntil` without delaying TTFB.',
        trapToAvoid: 'Saying `after()` executes before sending the HTTP response OR should replace durable financial queues—`after()` executes post-response, yet is still best-effort telemetry/logging, NOT a replacement for transactional outbox queues!',
        modelAnswer: 'In Serverless runtimes, the container freezes right after the HTTP response flushes, truncating floating un-awaited Promises mid-TCP write. Next.js 15 <code>after()</code> hooks into the host’s <code>waitUntil()</code> extension lifecycle: the user gets their response immediately at <code>responseLatencyMs</code>, while the runtime keeps the container alive briefly to run registered post-response callbacks safely in isolated error scopes. Still use a durable queue (SQS/Kafka/Outbox) for financial side-effects that cannot tolerate container crashes.'
      },
      beginnerGuide: `
        <h3>Running Post-Response Audit &amp; Analytics Safely with Next.js 15 <code>after()</code></h3>
              <p>When a trader submits an order, they want their <code>201 Created</code> confirmation in 40ms—not waiting 300ms while your server logs telemetry to Datadog and warms a dashboard cache! A naive JS trick is writing <code>void logAnalytics()</code> without <code>await</code>. In Serverless platforms (Vercel, AWS Lambda), that <strong>loses data</strong>: the cloud host freezes the container the instant the HTTP response sends, killing floating Promises mid-flight!</p>
              <h4>What Breaks in APIs Without It</h4>
              <ul>
                <li><strong>Dropped Background Work in Serverless:</strong> Un-awaited floating Promises get frozen mid-TCP write when Lambda/Vercel snapshots the VM after HTTP response flush.</li>
                <li><strong>Telemetry Crashing Checkout:</strong> If one analytics callback throws an unhandled error without isolation, it can crash the worker or abort sibling post-response tasks.</li>
              </ul>
              <h4>Step-by-Step Mental Model</h4>
              <ol>
                <li>Finish critical core work and flush the HTTP response immediately at <code>clientTtfbMs</code>.</li>
                <li>Register non-blocking post-response tasks inside <code>after(() =&gt; ...)</code>, which hooks into serverless <code>waitUntil()</code> to keep the runtime alive until they settle.</li>
                <li>Execute each <code>after()</code> callback inside an isolated <code>try/catch</code> so one failing telemetry call never breaks sibling tasks or turns the user’s <code>200</code> into a <code>500</code>!</li>
              </ol>
      `,
      mendixComparison: {
        inMendix: "Mendix offloads slow post-action audit logs onto a persistent Mendix Task Queue so the user’s Microflow button click returns immediately while background workers finish safely.",
        inFullStack: "Next.js 15 provides <code>after()</code> (backed by platform <code>waitUntil</code>) for fast non-blocking telemetry/cache-warming after response flush—while durable financial side-effects still belong in persistent queues/Outbox!",
        mentalBridge: "Next.js 15 <code>after()</code> acts like a lightweight post-response hook for analytics and cache-warming, keeping user TTFB snappy in serverless environments."
      },
      realtimeExample: {
        title: "Non-Blocking Audit Logging & Telemetry via Next.js 15 after()",
        scenario: "NexusTrade returns the order confirmation immediately to the trader while dispatching Datadog audit telemetry and partner analytics inside isolated after() callbacks.",
        code: "// app/api/v1/orders/route.ts\nimport { after } from 'next/server';\n\nexport async function POST(req: Request) {\n  const order = await commitOrderToPostgres(await req.json());\n\n  // Runs AFTER HTTP 201 flushes to the user, without freezing serverless container early\n  after(async () => {\n    try {\n      await sendComplianceAuditLog(order.id);\n    } catch (err) {\n      console.error('Audit log telemetry failed (isolated):', err);\n    }\n  });\n\n  after(async () => {\n    await warmTraderAnalyticsCache(order.userId);\n  });\n\n  return Response.json({ order }, { status: 201 });\n}",
        walkthrough: "The client receives HTTP <code>201</code> immediately without waiting on Datadog or cache warming, while Next.js keeps the serverless invocation alive via <code>waitUntil</code> until both isolated <code>after()</code> callbacks finish."
      },
      interviewQuestions: [
        {
          "targetFirms": "Vercel / Cloudflare / Stripe",
          "question": "Why does firing a naked `void sendTelemetry()` Promise lose events on AWS Lambda or Vercel, and how does Next.js 15 `after()` solve it?",
          "whatInterviewerExpects": "Serverless compute platforms freeze the CPU execution context immediately upon sending the HTTP response unless registered via platform `waitUntil()` hooks; `after()` integrates with `waitUntil` without delaying TTFB.",
          "trapToAvoid": "Saying `after()` executes before sending the HTTP response OR should replace durable financial queues—`after()` executes post-response, yet is still best-effort telemetry/logging, NOT a replacement for transactional outbox queues!",
          "modelAnswer": "In Serverless runtimes, the container freezes right after the HTTP response flushes, truncating floating un-awaited Promises mid-TCP write. Next.js 15 <code>after()</code> hooks into the host’s <code>waitUntil()</code> extension lifecycle: the user gets their response immediately at <code>responseLatencyMs</code>, while the runtime keeps the container alive briefly to run registered post-response callbacks safely in isolated error scopes. Still use a durable queue (SQS/Kafka/Outbox) for financial side-effects that cannot tolerate container crashes."
        },
        {
          "targetFirms": "Vercel / Cloudflare / Stripe",
          "question": "Why must you NEVER put mission-critical financial actions (like charging a card or publishing a mandatory order event) inside Next.js <code>after()</code>?",
          "whatInterviewerExpects": "<code>after()</code> is best-effort in-memory post-response execution: if the pod OOMs, times out (e.g. Lambda max duration), or hits a hardware crash after sending HTTP 201, the <code>after()</code> callback vanishes without retries. Durable workflows need Transactional Outbox / SQS / Temporal!",
          "trapToAvoid": "Treating <code>after()</code> as a durable persistent message queue!",
          "modelAnswer": "<code>after()</code> guarantees the serverless host won’t freeze prematurely during normal shutdown, yet it has zero durable persistence or automatic retries if the container crashes or exceeds execution timeout. Use <code>after()</code> strictly for best-effort telemetry/logging, and use a Transactional Outbox or durable queue (SQS/Kafka) for financial side-effects."
        },
        {
          "targetFirms": "Vercel / Datadog",
          "question": "Can you still read <code>cookies()</code> or <code>headers()</code> inside an <code>after()</code> callback in Next.js 15?",
          "whatInterviewerExpects": "In Route Handlers and Server Actions (post-mutation), yes or better yet capture needed values (like <code>userId</code>, <code>userAgent</code>) before scheduling <code>after()</code>; inside static/PPR Server Components you cannot read dynamic request APIs inside <code>after()</code> if the route is statically rendered.",
          "trapToAvoid": "Assuming <code>after()</code> lets a static page magically access request cookies without becoming dynamic.",
          "modelAnswer": "Best practice is extracting lightweight primitives like <code>userId</code> or <code>traceId</code> into local variables before calling <code>after()</code>, keeping the post-response closure self-contained and avoiding accidental dynamic-rendering opt-ins in Server Components."
        }
      ],
      problemStatement: `
        <p>Implement <code>scheduleAfterBackgroundWork(responseLatencyMs, callbacks)</code> simulating Next.js 15 <code>after()</code> execution order and failure isolation.</p>
        <ul>
          <li><code>responseLatencyMs</code>: main handler response time returned to the client (<code>clientTtfbMs</code>).</li>
          <li><code>callbacks</code>: array of <code>{ name: string, durationMs: number, shouldThrow?: boolean }</code> executed sequentially after response flush.</li>
          <li>Every callback runs regardless of earlier failures (isolated <code>try/catch</code>):
            <ul>
              <li>If <code>cb.shouldThrow</code> is truthy &rarr; push <code>cb.name</code> to <code>failedTasks</code>.</li>
              <li>Else &rarr; push <code>cb.name</code> to <code>succeededTasks</code>.</li>
              <li>Add <code>cb.durationMs</code> to total worker lifetime.</li>
            </ul>
          </li>
          <li>Return <code>{ responseStatus: 200, clientTtfbMs: responseLatencyMs, totalWorkerLifetimeMs, succeededTasks, failedTasks }</code>.</li>
        </ul>
        <pre><code>scheduleAfterBackgroundWork(35, [
  { name: 'audit', durationMs: 40 },
  { name: 'brokenMetrics', durationMs: 10, shouldThrow: true },
  { name: 'warmCache', durationMs: 25 }
])
// clientTtfbMs: 35, totalWorkerLifetimeMs: 110, succeededTasks: ['audit', 'warmCache'], failedTasks: ['brokenMetrics']</code></pre>
      `,
      functionName: 'scheduleAfterBackgroundWork',
      starterCode: `/**
 * Models Next.js 15 after() post-response scheduling with fast TTFB and isolated errors.
 * @param {number} responseLatencyMs
 * @param {Array<{name: string, durationMs: number, shouldThrow?: boolean}>} callbacks
 * @returns {{responseStatus: number, clientTtfbMs: number, totalWorkerLifetimeMs: number, succeededTasks: string[], failedTasks: string[]}}
 */
function scheduleAfterBackgroundWork(responseLatencyMs, callbacks) {
  // Implement
}`,
      referenceSolution: `function scheduleAfterBackgroundWork(responseLatencyMs, callbacks) {
  let backgroundMs = 0;
  const succeededTasks = [];
  const failedTasks = [];

  for (let i = 0; i < callbacks.length; i++) {
    const cb = callbacks[i];
    backgroundMs += cb.durationMs;
    if (cb.shouldThrow) {
      failedTasks.push(cb.name);
    } else {
      succeededTasks.push(cb.name);
    }
  }

  return {
    responseStatus: 200,
    clientTtfbMs: responseLatencyMs,
    totalWorkerLifetimeMs: responseLatencyMs + backgroundMs,
    succeededTasks,
    failedTasks
  };
}`,
      hints: [
        'Keep `responseStatus: 200` and `clientTtfbMs: responseLatencyMs` unaffected by `after()` durations or exceptions.',
        'Isolate each callback independently so a throwing telemetry task never blocks remaining background work.'
      ],
      tests: [
        {
          description: 'Flushes 200 immediately at responseLatencyMs while isolating throwing after() task',
          input: [35, [
            { name: 'auditLog', durationMs: 40 },
            { name: 'brokenAnalytics', durationMs: 10, shouldThrow: true },
            { name: 'warmCache', durationMs: 25 }
          ]],
          expected: {
            responseStatus: 200,
            clientTtfbMs: 35,
            totalWorkerLifetimeMs: 110,
            succeededTasks: ['auditLog', 'warmCache'],
            failedTasks: ['brokenAnalytics']
          }
        },
        {
          description: 'Handles zero post-response tasks identically to normal request lifetime',
          input: [20, []],
          expected: {
            responseStatus: 200,
            clientTtfbMs: 20,
            totalWorkerLifetimeMs: 20,
            succeededTasks: [],
            failedTasks: []
          }
        },
        {
          description: 'Keeps HTTP 200 status intact even when all background telemetry callbacks fail',
          input: [15, [{ name: 'slackWebhook', durationMs: 80, shouldThrow: true }]],
          expected: {
            responseStatus: 200,
            clientTtfbMs: 15,
            totalWorkerLifetimeMs: 95,
            succeededTasks: [],
            failedTasks: ['slackWebhook']
          }
        }
      ]
    },
    {
      id: 'api-35',
      title: 'Out-of-Order Streaming SSR Suspense Chunk & $RC Swapper',
      tier: 'Tier 4: Next.js 15 App Router & RSC',
      difficulty: 'Hard',
      xp: 200,
      conceptExplanation: `
        <p>Traditional Server-Side Rendering buffers the ENTIRE HTML response until the slowest SQL query finishes—blocking Time-To-First-Byte (TTFB) on slow downstream widgets. <strong>React 19 Streaming SSR</strong> eliminates this waterfall via out-of-order chunked HTTP streaming!</p>
        <h4>How <code>$RC</code> Out-of-Order Swapping Works</h4>
        <ul>
          <li>At <code>t = shellMs</code>, the server flushes the static shell containing <code>&lt;template id="B:slot"&gt;</code> markers and loading fallbacks—unlocking instant FCP!</li>
          <li>Whichever <code>&lt;Suspense&gt;</code> slot resolves FIRST (e.g. a 40ms chart before a 400ms ledger query!) immediately flushes a hidden <code>&lt;div id="S:slot"&gt;</code> plus an inline tiny <code>$RC('B:slot', 'S:slot')</code> script swapping the skeleton cleanly in DOM order!</li>
        </ul>
      `,
      mendixRosetta: {
        title: 'Mendix Equivalent: Synchronous Page Load Block vs Out-of-Order Streaming SSR',
        explanation: 'Waiting for 4 data-view microflows before rendering a screen keeps users staring at a white tab. Streaming SSR delivers layout chrome immediately and swaps fast Suspense fragments into their exact DOM placeholders as they finish.'
      },
      interviewQuestion: {
        targetFirms: 'Meta / Vercel / Shopify',
        question: 'Explain how React Streaming SSR renders a fast widget (50ms) inside a later `<Suspense>` slot BEFORE a slow widget (400ms) above it without corrupting DOM position.',
        whatInterviewerExpects: 'Server emits `<template id="B:id">` placeholder comments plus visible fallback first; as each async boundary resolves out-of-order, server appends `<div hidden id="S:id">` + inline `$RC("B:id","S:id")` DOM replacement script at the stream tail.',
        trapToAvoid: 'Saying the client executes extra `fetch()` calls after JS hydration—the browser receives out-of-order chunks over ONE initial HTTP response stream before full React hydration even finishes!',
        modelAnswer: 'Instead of holding the entire HTML response for the slowest <code>await</code>, React streams the static shell immediately at <code>shellMs</code>, stamping comment/template markers (<code>B:0</code>, <code>B:1</code>) around each <code>&lt;Suspense&gt;</code> fallback. Whenever any boundary finishes—even if slot #2 finishes in 50ms while slot #1 takes 400ms—the server flushes its resolved markup inside a hidden container <code>S:1</code> followed by a tiny inline <code>$RC("B:1","S:1")</code> call that atomically splices the finished HTML straight into slot #1’s reserved position!'
      },
      beginnerGuide: `
        <h3>Streaming Slow Widgets Out-of-Order Without Freezing TTFB</h3>
              <p>Imagine a page with two widgets: a fast 40ms Market Chart at the bottom and a slow 400ms Historical Ledger Query at the top. Classic SSR waits for the slowest query (400ms) before sending byte #1 of HTML! <strong>React 19 / Next.js Streaming SSR</strong> sends the page layout and loading skeletons immediately at 15ms, then streams each finished <code>&lt;Suspense&gt;</code> widget as soon as it resolves—even if the bottom widget finishes 360ms before the top one!</p>
              <h4>What Breaks in APIs Without It</h4>
              <ul>
                <li><strong>Slowest-Query Bottleneck:</strong> One sluggish database query blocks initial HTML paint (TTFB &amp; FCP) for the entire screen.</li>
                <li><strong>DOM Ordering Corruption:</strong> Streaming a fast bottom widget early without placeholder markers would scramble page layout!</li>
              </ul>
              <h4>Step-by-Step Mental Model</h4>
              <ol>
                <li>At <code>t = shellMs</code>, flush the static HTML shell containing invisible placeholder markers (<code>&lt;template id="B:slot"&gt;</code>) and loading fallbacks in exact visual order.</li>
                <li>As each async <code>&lt;Suspense&gt;</code> boundary finishes—sorted by completion timestamp (<code>resolveMs</code>)—stream a hidden <code>&lt;div hidden id="S:slot"&gt;</code> at the bottom of the HTTP response.</li>
                <li>Append a tiny inline <code>$RC("B:slot", "S:slot")</code> script that atomically moves the finished HTML into its exact visual placeholder—even before React hydration finishes!</li>
              </ol>
      `,
      mendixComparison: {
        inMendix: "Traditional Mendix screens block or render empty spinners that only start fetching after client JS boots up, delaying data visibility.",
        inFullStack: "Next.js 15 Streaming SSR + React 19 <code>$RC</code> flushes instant layout chrome over one open HTTP stream and splices resolved HTML chunks into exact DOM slots the moment each server query finishes.",
        mentalBridge: "Out-of-order Streaming SSR gives users instant layout paint AND lets fast server queries appear immediately without waiting for slow neighbors."
      },
      realtimeExample: {
        title: "Multi-Suspense Streaming Page Eliminating Slow-Query Waterfall",
        scenario: "NexusTrade streams the fast 40ms Watchlist immediately into the browser DOM while the slower 400ms Tax Ledger streams in seamlessly afterward via React $RC replacement.",
        code: "// app/analytics/page.tsx\nimport { Suspense } from 'react';\n\nexport default function AnalyticsPage() {\n  return (\n    <section className=\"grid gap-4\">\n      {/* Slot 1: Slow 400ms query -> shows skeleton at 15ms, swaps via $RC('B:0','S:0') at 400ms */}\n      <Suspense fallback={<div className=\"skeleton\">Loading Tax Ledger...</div>}>\n        <SlowTaxLedger />\n      </Suspense>\n\n      {/* Slot 2: Fast 40ms query -> swaps into DOM via $RC('B:1','S:1') at 40ms BEFORE Slot 1! */}\n      <Suspense fallback={<div className=\"skeleton\">Loading Watchlist...</div>}>\n        <FastWatchlist />\n      </Suspense>\n    </section>\n  );\n}",
        walkthrough: "Even though <code>SlowTaxLedger</code> appears above <code>FastWatchlist</code> in JSX, React stamps <code>B:0</code> and <code>B:1</code> into the initial shell and emits <code>$RC(\"B:1\",\"S:1\")</code> at 40ms—so users see live watchlist prices 360ms earlier!"
      },
      interviewQuestions: [
        {
          "targetFirms": "Meta / Vercel / Shopify",
          "question": "Explain how React Streaming SSR renders a fast widget (50ms) inside a later `<Suspense>` slot BEFORE a slow widget (400ms) above it without corrupting DOM position.",
          "whatInterviewerExpects": "Server emits `<template id=\"B:id\">` placeholder comments plus visible fallback first; as each async boundary resolves out-of-order, server appends `<div hidden id=\"S:id\">` + inline `$RC(\"B:id\",\"S:id\")` DOM replacement script at the stream tail.",
          "trapToAvoid": "Saying the client executes extra `fetch()` calls after JS hydration—the browser receives out-of-order chunks over ONE initial HTTP response stream before full React hydration even finishes!",
          "modelAnswer": "Instead of holding the entire HTML response for the slowest <code>await</code>, React streams the static shell immediately at <code>shellMs</code>, stamping comment/template markers (<code>B:0</code>, <code>B:1</code>) around each <code>&lt;Suspense&gt;</code> fallback. Whenever any boundary finishes—even if slot #2 finishes in 50ms while slot #1 takes 400ms—the server flushes its resolved markup inside a hidden container <code>S:1</code> followed by a tiny inline <code>$RC(\"B:1\",\"S:1\")</code> call that atomically splices the finished HTML straight into slot #1’s reserved position!"
        },
        {
          "targetFirms": "Meta / Vercel / Shopify",
          "question": "How should Streaming SSR set HTTP status codes (e.g. <code>404</code> or <code>500</code>) if a failure occurs INSIDE a <code>&lt;Suspense&gt;</code> boundary AFTER the static shell already flushed with <code>200 OK</code>?",
          "whatInterviewerExpects": "HTTP headers and status code <code>200 OK</code> are already sent on the wire once the static shell flushes—you CANNOT change status to 404/500 mid-stream! Instead, React renders an ErrorBoundary fallback UI (or streams a client redirect/error script), and critical 404/auth checks (<code>notFound()</code>) must run BEFORE Suspense or inside dynamic metadata/blocking checks.",
          "trapToAvoid": "Saying Next.js changes the HTTP response header from 200 to 500 mid-stream—TCP HTTP/1.1 & HTTP/2 status headers cannot be rewritten after flush!",
          "modelAnswer": "Once the initial static shell flushes, HTTP status <code>200 OK</code> is permanently committed on the wire. If a streamed <code>&lt;Suspense&gt;</code> child later throws, React streams error boundary fallback markup (and in Next.js triggers the nearest <code>error.tsx</code> UI), whereas SEO-critical <code>notFound()</code> checks must await before streaming starts."
        },
        {
          "targetFirms": "Google / Vercel",
          "question": "How do search-engine crawlers (Googlebot) and social scrapers handle Streaming SSR?",
          "whatInterviewerExpects": "Next.js detects known bots/crawlers via User-Agent and automatically buffers <code>onAllReady</code> (waiting for all Suspense boundaries to finish) before responding so crawlers receive complete HTML without skeleton placeholders!",
          "trapToAvoid": "Assuming Googlebot only sees \"Loading...\" spinners in Next.js Streaming SSR.",
          "modelAnswer": "Next.js automatically inspects the request <code>User-Agent</code> for known search and social bots and switches React from <code>onShellReady</code> streaming to <code>onAllReady</code> buffered rendering—ensuring crawlers receive complete resolved HTML tags for SEO."
        }
      ],
      problemStatement: `
        <p>Implement <code>streamSuspenseChunksInOrder(shellMs, slots)</code> to schedule out-of-order Streaming SSR chunk emissions.</p>
        <ul>
          <li><code>shellMs</code>: static shell flush timestamp (TTFB).</li>
          <li><code>slots</code>: array of <code>{ id: string, resolveMs: number, resolvedHtml: string, failed?: boolean, errorHtml?: string }</code>.</li>
          <li>Each slot streams at <code>atMs = Math.max(shellMs, slot.resolveMs)</code>.</li>
          <li>Sort emitted chunks ascending by <code>atMs</code> (preserving input array order on ties).</li>
          <li>Build each emission as <code>{ atMs, slotId: s.id, command: '$RC', html: s.failed ? (s.errorHtml || 'Error') : s.resolvedHtml }</code>.</li>
          <li>Compute <code>totalStreamTimeMs</code> as the maximum <code>atMs</code> across all emitted chunks (or <code>shellMs</code> when empty).</li>
          <li>Return <code>{ ttfbMs: shellMs, totalStreamTimeMs, streamOrder }</code>.</li>
        </ul>
        <pre><code>streamSuspenseChunksInOrder(20, [
  { id: 'slow', resolveMs: 300, resolvedHtml: '<p>Slow</p>' },
  { id: 'fast', resolveMs: 45, resolvedHtml: '<p>Fast</p>' }
])
// => ttfbMs: 20, totalStreamTimeMs: 300, streamOrder: [fast at 45, slow at 300]</code></pre>
      `,
      functionName: 'streamSuspenseChunksInOrder',
      starterCode: `/**
 * Schedules out-of-order Streaming SSR Suspense chunk swaps ($RC) by resolution time.
 * @param {number} shellMs
 * @param {Array<{id: string, resolveMs: number, resolvedHtml: string, failed?: boolean, errorHtml?: string}>} slots
 * @returns {{ttfbMs: number, totalStreamTimeMs: number, streamOrder: Array<{atMs: number, slotId: string, command: string, html: string}>}}
 */
function streamSuspenseChunksInOrder(shellMs, slots) {
  // Implement
}`,
      referenceSolution: `function streamSuspenseChunksInOrder(shellMs, slots) {
  const decorated = [];
  let maxTime = shellMs;

  for (let i = 0; i < slots.length; i++) {
    const s = slots[i];
    const atMs = Math.max(shellMs, s.resolveMs);
    if (atMs > maxTime) maxTime = atMs;
    decorated.push({
      idx: i,
      atMs,
      slotId: s.id,
      command: '$RC',
      html: s.failed ? (s.errorHtml || 'Error') : s.resolvedHtml
    });
  }

  decorated.sort(function (a, b) {
    if (a.atMs !== b.atMs) return a.atMs - b.atMs;
    return a.idx - b.idx;
  });

  const streamOrder = decorated.map(function (item) {
    return {
      atMs: item.atMs,
      slotId: item.slotId,
      command: item.command,
      html: item.html
    };
  });

  return {
    ttfbMs: shellMs,
    totalStreamTimeMs: maxTime,
    streamOrder
  };
}`,
      hints: [
        'Clamp each chunk timestamp to `Math.max(shellMs, s.resolveMs)` because chunks cannot flush ahead of the HTML shell.',
        'Include an explicit index tie-breaker in `.sort()` and substitute `errorHtml` safely on `s.failed`.'
      ],
      tests: [
        {
          description: 'Streams faster downstream slot ahead of slower upstream slot via $RC out-of-order swap',
          input: [20, [
            { id: 'orders', resolveMs: 300, resolvedHtml: '<p>Orders</p>' },
            { id: 'ticker', resolveMs: 45, resolvedHtml: '<p>NVDA</p>' }
          ]],
          expected: {
            ttfbMs: 20,
            totalStreamTimeMs: 300,
            streamOrder: [
              { atMs: 45, slotId: 'ticker', command: '$RC', html: '<p>NVDA</p>' },
              { atMs: 300, slotId: 'orders', command: '$RC', html: '<p>Orders</p>' }
            ]
          }
        },
        {
          description: 'Streams ErrorBoundary fallback HTML cleanly when an individual slot fails',
          input: [25, [
            { id: 'chart', resolveMs: 10, resolvedHtml: '<svg/>', failed: false },
            { id: 'news', resolveMs: 60, resolvedHtml: '<div/>', failed: true, errorHtml: '<div>Fallback</div>' }
          ]],
          expected: {
            ttfbMs: 25,
            totalStreamTimeMs: 60,
            streamOrder: [
              { atMs: 25, slotId: 'chart', command: '$RC', html: '<svg/>' },
              { atMs: 60, slotId: 'news', command: '$RC', html: '<div>Fallback</div>' }
            ]
          }
        },
        {
          description: 'Preserves declaration order on equal resolution times',
          input: [10, [
            { id: 'a', resolveMs: 50, resolvedHtml: 'A' },
            { id: 'b', resolveMs: 50, resolvedHtml: 'B' }
          ]],
          expected: {
            ttfbMs: 10,
            totalStreamTimeMs: 50,
            streamOrder: [
              { atMs: 50, slotId: 'a', command: '$RC', html: 'A' },
              { atMs: 50, slotId: 'b', command: '$RC', html: 'B' }
            ]
          }
        }
      ]
    },
    {
      id: 'api-36',
      title: 'Stripe-Grade Distributed Idempotency State Machine (409 / 422 / Replay)',
      tier: 'Tier 5: Distributed Idempotency & Sagas',
      difficulty: 'Expert',
      xp: 250,
      conceptExplanation: `
        <p>Mobile networks drop right after a client clicks <strong>Place \$50,000 Buy Order</strong>. When the app automatically retries the <code>POST /orders</code> request, your backend MUST return the exact outcome of the first execution—WITHOUT placing two trades or double-charging the trader!</p>
        <h4>Four Mandatory Idempotency Key States</h4>
        <ul>
          <li><strong>Missing / Expired Key:</strong> Atomically insert <code>{ state: 'IN_PROGRESS', payloadHash, expiresAt }</code> before touching side-effects (Redis <code>SET NX</code> or Postgres <code>INSERT ... ON CONFLICT DO NOTHING</code>).</li>
          <li><strong><code>IN_PROGRESS</code> Conflict:</strong> First attempt hasn't finished yet! Reject concurrent duplicate with <strong><code>409 Conflict</code></strong> (<code>Retry-After</code>) so two workers never run concurrently!</li>
          <li><strong>Payload Hash Mismatch:</strong> Client accidentally reused an old <code>Idempotency-Key</code> with different order amount/symbol! Abort loudly with <strong><code>422 Unprocessable Entity</code></strong> instead of silently replaying the wrong order!</li>
          <li><strong><code>COMPLETED</code> Replay:</strong> Return exact saved <code>{ status, body }</code> tagged <code>replayed: true</code> with zero duplicate DB writes!</li>
        </ul>
      `,
      mendixRosetta: {
        title: 'Mendix Equivalent: Client Disable-Button vs Distributed Idempotency Key Ledger',
        explanation: 'Disabling a Submit button in Mendix UI stops accidental double clicks locally, yet mobile network retries still hit the server twice. A persistent Idempotency-Key table keyed by (tenantId, key) with request-payload hashing guarantees exactly-once API semantics across retries.'
      },
      interviewQuestion: {
        targetFirms: 'Stripe / Razorpay / Adyen',
        question: 'Design Stripe-grade `Idempotency-Key` handling for payments/orders: how do you handle concurrent retries while request #1 is mid-flight, key reuse with altered bodies, and cleanup?',
        whatInterviewerExpects: 'Atomic `INSERT ... ON CONFLICT DO NOTHING` (or Redis `SET NX`) inserting `IN_PROGRESS` + request SHA-256 hash; return `409 Conflict` on concurrent in-flight retry, `422 Unprocessable Entity` on payload hash mismatch, replay stored response on `COMPLETED`, rollback key on unexpected 500 server crash before side-effects, and TTL purge after 24h.',
        trapToAvoid: 'Checking idempotency in Redis alone when money moves in Postgres—if Postgres commits while Redis dies right before saving the cached response, retries double-charge! Store the idempotency record in the SAME ACID Postgres transaction whenever possible.',
        modelAnswer: 'Every mutating financial endpoint accepts an <code>Idempotency-Key</code> header scoped per tenant. First compute a canonical hash of the request payload. Atomically claim the key in an ACID transaction (or <code>SET NX</code> lock) as <code>IN_PROGRESS</code> with 24h TTL. If already <code>IN_PROGRESS</code>, reject concurrent retries with <code>409 Conflict</code>; if <code>COMPLETED</code> and hashes diverge, fail loudly with <code>422 Unprocessable Entity</code>; if <code>COMPLETED</code> and hashes match, replay the saved status and body with zero side-effects. Storing the idempotency outcome inside the same PostgreSQL commit as the ledger insert makes exactly-once guarantees crash-safe.'
      },
      beginnerGuide: `
        <h3>Guaranteeing Exactly-Once Payments &amp; Orders with Idempotency Keys</h3>
              <p>A trader taps <strong>Buy $50,000 BTC</strong> on their phone. The order succeeds on your server, but the trader enters an elevator and loses Wi-Fi before receiving the <code>201 Created</code> response. Their app automatically retries the exact same <code>POST /orders</code> 3 seconds later! Without <strong>Idempotency Keys</strong>, your backend executes the trade a SECOND time—double-charging $100,000!</p>
              <h4>What Breaks in APIs Without It</h4>
              <ul>
                <li><strong>Double Charges &amp; Duplicate Orders:</strong> Network retries on non-idempotent <code>POST</code> requests create duplicate financial records.</li>
                <li><strong>Concurrent Race Conditions:</strong> If Request #1 is still talking to the exchange when Retry #2 arrives 200ms later, naive read-check-insert fails unless you lock the key as <code>IN_PROGRESS</code> (<code>409 Conflict</code>).</li>
                <li><strong>Silent Buggy Key Reuse:</strong> If a client reuses an old key with a modified amount (<code>$100</code> vs <code>$500</code>), silently replaying the old receipt masks a dangerous client bug instead of failing with <code>422</code>!</li>
              </ul>
              <h4>Step-by-Step Mental Model</h4>
              <ol>
                <li>Client generates a unique UUID <code>Idempotency-Key</code> per user intent (button press), keeping the same key across network retries.</li>
                <li><strong>New or Expired Key:</strong> Atomically claim <code>state = 'IN_PROGRESS'</code> + <code>payloadHash</code> + <code>expiresAt</code> before running side-effects.</li>
                <li><strong>Already <code>IN_PROGRESS</code>:</strong> Reject concurrent duplicate immediately with <code>409 Conflict</code> + <code>Retry-After</code>.</li>
                <li><strong><code>COMPLETED</code>:</strong> Compare <code>payloadHash</code>—if different, return <code>422 Unprocessable Entity</code>; if identical, return the saved <code>{ status, body }</code> with <code>replayed: true</code> and ZERO side-effects!</li>
              </ol>
      `,
      mendixComparison: {
        inMendix: "Disabling a Save button in the Mendix UI only protects against double-clicks in the browser—mobile network retries or API partner timeouts still hit the Microflow twice unless you build a custom persistent Idempotency entity with unique index constraints.",
        inFullStack: "In Stripe-grade API Gateways, an ACID PostgreSQL <code>idempotency_keys</code> table (keyed by <code>tenant_id + key</code>) locks in-flight requests, validates SHA-256 request digests, and stores the exact response inside the same commit as the order.",
        mentalBridge: "An Idempotency Key acts like a unique transaction serial number on the server—so whether a client’s network retries 1 time or 10 times, the side-effect happens at most once."
      },
      realtimeExample: {
        title: "ACID PostgreSQL Idempotency Lock & Atomic Replay in Order Handler",
        scenario: "NexusTrade claims the Idempotency-Key in PostgreSQL before placing an order, handles concurrent 409 locks and 422 payload mismatches, and saves the exact 201 payload in the same ACID commit.",
        code: "// app/api/v1/orders/idempotent-order.ts\nimport crypto from 'node:crypto';\n\nexport async function placeIdempotentOrder(tenantId: string, key: string, body: unknown) {\n  const payloadHash = crypto.createHash('sha256').update(JSON.stringify(body)).digest('hex');\n\n  // 1. Atomic claim (INSERT ... ON CONFLICT DO NOTHING)\n  const claimed = await db.$executeRaw`\n    INSERT INTO idempotency_keys (tenant_id, key, state, payload_hash, expires_at)\n    VALUES ($1, $2, 'IN_PROGRESS', $3, NOW() + INTERVAL '24 hours')\n    ON CONFLICT (tenant_id, key) DO NOTHING\n  `, tenantId, key, payloadHash;\n\n  if (claimed === 0) {\n    const existing = await db.idempotencyKey.findUniqueOrThrow({ where: { tenantId_key: { tenantId, key } } });\n    if (existing.state === 'IN_PROGRESS') return { status: 409, body: { error: 'Request in progress' } };\n    if (existing.payloadHash !== payloadHash) return { status: 422, body: { error: 'Payload mismatch for key' } };\n    return { status: existing.responseStatus, body: { ...existing.responseBody, replayed: true } };\n  }\n\n  try {\n    // 2. Commit Order + COMPLETED Idempotency response inside ONE ACID transaction!\n    return await db.$transaction(async (tx) => {\n      const order = await tx.order.create({ data: { tenantId, ...(body as any) } });\n      const resBody = { order, replayed: false };\n      await tx.idempotencyKey.update({\n        where: { tenantId_key: { tenantId, key } },\n        data: { state: 'COMPLETED', responseStatus: 201, responseBody: resBody }\n      });\n      return { status: 201, body: resBody };\n    });\n  } catch (err) {\n    await db.idempotencyKey.delete({ where: { tenantId_key: { tenantId, key } } }); // Allow safe retry on transient crash\n    throw err;\n  }\n}",
        walkthrough: "Notice the crash-safety: claiming the key uses <code>ON CONFLICT DO NOTHING</code> atomically, completing the order updates the saved response in the <strong>same</strong> PostgreSQL transaction, and unexpected pre-commit crashes delete the lock so the client can retry cleanly."
      },
      interviewQuestions: [
        {
          "targetFirms": "Stripe / Razorpay / Adyen",
          "question": "Design Stripe-grade `Idempotency-Key` handling for payments/orders: how do you handle concurrent retries while request #1 is mid-flight, key reuse with altered bodies, and cleanup?",
          "whatInterviewerExpects": "Atomic `INSERT ... ON CONFLICT DO NOTHING` (or Redis `SET NX`) inserting `IN_PROGRESS` + request SHA-256 hash; return `409 Conflict` on concurrent in-flight retry, `422 Unprocessable Entity` on payload hash mismatch, replay stored response on `COMPLETED`, rollback key on unexpected 500 server crash before side-effects, and TTL purge after 24h.",
          "trapToAvoid": "Checking idempotency in Redis alone when money moves in Postgres—if Postgres commits while Redis dies right before saving the cached response, retries double-charge! Store the idempotency record in the SAME ACID Postgres transaction whenever possible.",
          "modelAnswer": "Every mutating financial endpoint accepts an <code>Idempotency-Key</code> header scoped per tenant. First compute a canonical hash of the request payload. Atomically claim the key in an ACID transaction (or <code>SET NX</code> lock) as <code>IN_PROGRESS</code> with 24h TTL. If already <code>IN_PROGRESS</code>, reject concurrent retries with <code>409 Conflict</code>; if <code>COMPLETED</code> and hashes diverge, fail loudly with <code>422 Unprocessable Entity</code>; if <code>COMPLETED</code> and hashes match, replay the saved status and body with zero side-effects. Storing the idempotency outcome inside the same PostgreSQL commit as the ledger insert makes exactly-once guarantees crash-safe."
        },
        {
          "targetFirms": "Stripe / Razorpay / Adyen",
          "question": "If an endpoint fails deterministically with a <code>400 Bad Request</code> validation error vs an unexpected <code>500</code> DB timeout, should you cache the <code>400</code> in the idempotency table or delete the key?",
          "whatInterviewerExpects": "Validation <code>400</code> errors are deterministic (or you validate DTO BEFORE claiming idempotency so bad payloads don’t burn keys!), whereas transient <code>500</code> errors before side-effects must delete/rollback the <code>IN_PROGRESS</code> key so clients can retry!",
          "trapToAvoid": "Leaving a key stuck in <code>IN_PROGRESS</code> after a Node process crash—add an <code>expires_at</code> / stale-lock lease timeout too!",
          "modelAnswer": "Validate the request DTO schema <em>before</em> claiming an idempotency key so client typos never burn a key. If an unexpected transient <code>500</code> happens before the DB commit, delete the <code>IN_PROGRESS</code> row inside <code>catch</code> (and use a short lease timeout in case the Node pod gets SIGKILLed) so retries succeed."
        },
        {
          "targetFirms": "Stripe / Robinhood",
          "question": "Why does canonical JSON hashing matter when computing <code>payloadHash</code> for idempotency keys?",
          "whatInterviewerExpects": "If a retry serializes <code>{\"qty\":1,\"sym\":\"AAPL\"}</code> with keys in a different order <code>{\"sym\":\"AAPL\",\"qty\":1}</code>, naive <code>JSON.stringify</code> produces a different SHA-256 hash and falsely triggers a <code>422</code>! Sort object keys canonically before hashing.",
          "trapToAvoid": "Hashing raw un-canonicalized request text when client SDKs serialize JSON maps non-deterministically.",
          "modelAnswer": "Different JSON serializers may emit identical fields in different key orders on retry. Canonicalizing keys (recursive key-sorted JSON stringify) before hashing prevents false <code>422 Unprocessable Entity</code> errors on genuine retries."
        }
      ],
      problemStatement: `
        <p>Implement <code>processIdempotentRequest(store, req, nowMs, ttlMs)</code> executing Stripe-grade idempotency semantics.</p>
        <ul>
          <li><code>store</code>: dictionary mapping <code>idempotencyKey</code> to <code>{ state: 'IN_PROGRESS'|'COMPLETED', payloadHash: string, expiresAt: number, status?: number, body?: object }</code>.</li>
          <li><code>req</code>: <code>{ key: string, payloadHash: string, handlerStatus: number, handlerBody: object }</code>.</li>
          <li>Evaluate strictly:
            <ol>
              <li>Look up <code>existing = store[req.key]</code>. Treat missing OR expired (<code>nowMs &gt;= existing.expiresAt</code>) as a fresh key!</li>
              <li>Fresh key: execute handler! Return <code>{ status: req.handlerStatus, replayed: false, executedSideEffect: true, body: req.handlerBody, nextStoreEntry: { state: 'COMPLETED', payloadHash: req.payloadHash, expiresAt: nowMs + ttlMs, status: req.handlerStatus, body: req.handlerBody } }</code>.</li>
              <li>Active <code>IN_PROGRESS</code> lock: if <code>existing.payloadHash !== req.payloadHash</code> &rarr; return <code>{ status: 422, replayed: false, executedSideEffect: false, body: { error: 'IDEMPOTENCY_PAYLOAD_MISMATCH' }, nextStoreEntry: existing }</code>; else return <code>{ status: 409, replayed: false, executedSideEffect: false, body: { error: 'REQUEST_IN_PROGRESS' }, nextStoreEntry: existing }</code>.</li>
              <li>Active <code>COMPLETED</code> record: if <code>existing.payloadHash !== req.payloadHash</code> &rarr; return <code>{ status: 422, replayed: false, executedSideEffect: false, body: { error: 'IDEMPOTENCY_PAYLOAD_MISMATCH' }, nextStoreEntry: existing }</code>; else replay saved response: <code>{ status: existing.status, replayed: true, executedSideEffect: false, body: existing.body, nextStoreEntry: existing }</code>.</li>
            </ol>
          </li>
        </ul>
        <pre><code>// COMPLETED match -> replayed: true, executedSideEffect: false, replays existing.status & body</code></pre>
      `,
      functionName: 'processIdempotentRequest',
      starterCode: `/**
 * Enforces Stripe-grade idempotency state machine (409 lock conflict, 422 hash mismatch, replay).
 * @param {Record<string, {state: string, payloadHash: string, expiresAt: number, status?: number, body?: object}>} store
 * @param {{key: string, payloadHash: string, handlerStatus: number, handlerBody: object}} req
 * @param {number} nowMs
 * @param {number} ttlMs
 * @returns {{status: number, replayed: boolean, executedSideEffect: boolean, body: object, nextStoreEntry: object}}
 */
function processIdempotentRequest(store, req, nowMs, ttlMs) {
  // Implement
}`,
      referenceSolution: `function processIdempotentRequest(store, req, nowMs, ttlMs) {
  const existing = store && store[req.key];
  const isFresh = !existing || nowMs >= existing.expiresAt;

  if (isFresh) {
    const nextStoreEntry = {
      state: 'COMPLETED',
      payloadHash: req.payloadHash,
      expiresAt: nowMs + ttlMs,
      status: req.handlerStatus,
      body: req.handlerBody
    };
    return {
      status: req.handlerStatus,
      replayed: false,
      executedSideEffect: true,
      body: req.handlerBody,
      nextStoreEntry
    };
  }

  if (existing.payloadHash !== req.payloadHash) {
    return {
      status: 422,
      replayed: false,
      executedSideEffect: false,
      body: { error: 'IDEMPOTENCY_PAYLOAD_MISMATCH' },
      nextStoreEntry: existing
    };
  }

  if (existing.state === 'IN_PROGRESS') {
    return {
      status: 409,
      replayed: false,
      executedSideEffect: false,
      body: { error: 'REQUEST_IN_PROGRESS' },
      nextStoreEntry: existing
    };
  }

  return {
    status: existing.status,
    replayed: true,
    executedSideEffect: false,
    body: existing.body,
    nextStoreEntry: existing
  };
}`,
      hints: [
        'Treat `nowMs >= existing.expiresAt` identically to a fresh key miss after TTL expiration.',
        'Check `existing.payloadHash !== req.payloadHash` (`422`) before replaying (`existing.status`) or rejecting concurrent `IN_PROGRESS` locks (`409`).'
      ],
      tests: [
        {
          description: 'Executes handler once on fresh key and returns COMPLETED store entry',
          input: [
            {},
            { key: 'k-1', payloadHash: 'h-abc', handlerStatus: 201, handlerBody: { orderId: 'o1' } },
            1000,
            60000
          ],
          expected: {
            status: 201,
            replayed: false,
            executedSideEffect: true,
            body: { orderId: 'o1' },
            nextStoreEntry: {
              state: 'COMPLETED',
              payloadHash: 'h-abc',
              expiresAt: 61000,
              status: 201,
              body: { orderId: 'o1' }
            }
          }
        },
        {
          description: 'Replays exact cached response on network retry without executing side effect',
          input: [
            { 'k-1': { state: 'COMPLETED', payloadHash: 'h-abc', expiresAt: 61000, status: 201, body: { orderId: 'o1' } } },
            { key: 'k-1', payloadHash: 'h-abc', handlerStatus: 201, handlerBody: { orderId: 'o2' } },
            5000,
            60000
          ],
          expected: {
            status: 201,
            replayed: true,
            executedSideEffect: false,
            body: { orderId: 'o1' },
            nextStoreEntry: { state: 'COMPLETED', payloadHash: 'h-abc', expiresAt: 61000, status: 201, body: { orderId: 'o1' } }
          }
        },
        {
          description: 'Rejects reused key with mismatched payload hash (422) and active concurrent lock (409)',
          input: [
            { 'k-2': { state: 'IN_PROGRESS', payloadHash: 'h-orig', expiresAt: 50000 } },
            { key: 'k-2', payloadHash: 'h-different', handlerStatus: 201, handlerBody: {} },
            2000,
            60000
          ],
          expected: {
            status: 422,
            replayed: false,
            executedSideEffect: false,
            body: { error: 'IDEMPOTENCY_PAYLOAD_MISMATCH' },
            nextStoreEntry: { state: 'IN_PROGRESS', payloadHash: 'h-orig', expiresAt: 50000 }
          }
        }
      ]
    },
    {
      id: 'api-37',
      title: 'Transactional Outbox Pattern, Relay & Consumer Deduplication',
      tier: 'Tier 5: Distributed Idempotency & Sagas',
      difficulty: 'Expert',
      xp: 250,
      conceptExplanation: `
        <p><strong>Dual-Write Failure:</strong> If an API commits an Order to PostgreSQL and then calls <code>kafka.publish('order.created')</code>, a crash between those two steps creates a permanent ghost order—saved in DB, never shipped to Matching Engine! Distributed 2PC XA locks collapse throughput. The industry gold standard is the <strong>Transactional Outbox Pattern</strong>!</p>
        <h4>At-Least-Once Relay + Idempotent Consumer</h4>
        <ul>
          <li><strong>Step 1 (ACID Commit):</strong> Write both the domain entity AND an <code>outbox_events</code> row inside ONE single PostgreSQL <code>BEGIN ... COMMIT</code> transaction!</li>
          <li><strong>Step 2 (CDC / Polling Relay):</strong> A background relay publishes entries strictly past <code>lastPublishedSeq</code> to Kafka/RabbitMQ and advances the relay watermark.</li>
          <li><strong>Step 3 (Consumer Deduplication):</strong> Because at-least-once relays can crash right after publishing and re-send an event, downstream consumers track <code>processedEventIds</code> to guarantee <strong>effectively-once</strong> execution!</li>
        </ul>
      `,
      mendixRosetta: {
        title: 'Mendix Equivalent: Microflow DB Commit + Separate REST Publish vs Transactional Outbox',
        explanation: 'Calling an external Kafka/REST integration inside or right after a Mendix Microflow risks partial failure where DB changes commit while events vanish. Writing an Outbox Entity in the same DB transaction and relaying via Debezium/Task Queue prevents split-brain state.'
      },
      interviewQuestion: {
        targetFirms: 'Uber / Airbnb / Shopify',
        question: 'Explain the Dual-Write problem between PostgreSQL and Kafka, how the Transactional Outbox solves it via Debezium CDC, and why downstream consumers MUST still be idempotent.',
        whatInterviewerExpects: 'Two separate network systems lack atomic commit without slow 2PC; committing an Outbox row inside the same DB transaction links durability cleanly; CDC/polling relay guarantees at-least-once delivery (crash before ACK causes redelivery), so consumers deduplicate via processed event IDs.',
        trapToAvoid: 'Publishing to Kafka INSIDE an open DB transaction before `COMMIT`—if Kafka succeeds and DB `COMMIT` later rolls back on constraint/deadlock, consumers react to orders that never existed!',
        modelAnswer: 'Writing to PostgreSQL and Kafka in two separate calls suffers from the <strong>Dual-Write problem</strong>: crashing mid-way leaves DB committed without an event, or worse, publishing inside an uncommitted transaction leaks phantom events if the DB rolls back! With the <strong>Transactional Outbox</strong>, your service atomically commits both the business row and an <code>outbox</code> row in ONE local Postgres transaction. A relay (polling or Debezium WAL CDC) publishes committed rows at-least-once, and each consumer persists processed <code>eventId</code>s in an inbox table inside its own transaction for effectively-once processing.'
      },
      beginnerGuide: `
        <h3>Solving the Dual-Write Problem with the Transactional Outbox</h3>
              <p>Suppose when an order is created, your API needs to do two things: (1) save the order to PostgreSQL, and (2) publish an <code>order.created</code> event to Kafka so the Matching Engine executes it. If you save to Postgres first and then crash before Kafka responds, you have a <strong>ghost order</strong> sitting in Postgres that never trades! If you publish to Kafka inside the open DB transaction and Postgres later rolls back, the Matching Engine trades an order that <strong>doesn’t exist</strong>!</p>
              <h4>What Breaks in APIs Without It</h4>
              <ul>
                <li><strong>Split-Brain Between DB and Broker:</strong> Two separate network systems (PostgreSQL + Kafka) cannot commit atomically without slow 2PC locks.</li>
                <li><strong>Duplicate Processing on Relay Crash:</strong> If the relay publishes to Kafka and crashes before updating its checkpoint, it re-sends the event on restart—causing double execution unless consumers deduplicate!</li>
              </ul>
              <h4>Step-by-Step Mental Model</h4>
              <ol>
                <li><strong>Atomic Local Commit:</strong> Write both the business row AND an <code>outbox_events</code> row inside ONE PostgreSQL <code>BEGIN ... COMMIT</code> transaction (rolled back transactions never publish!).</li>
                <li><strong>Relay Phase:</strong> A polling worker or Debezium CDC reads committed rows strictly past <code>lastPublishedSeq</code> and publishes at-least-once to Kafka.</li>
                <li><strong>Consumer Deduplication:</strong> Consumers record each <code>eventId</code> inside an inbox/processed table in their own DB transaction so duplicate deliveries become harmless no-ops!</li>
              </ol>
      `,
      mendixComparison: {
        inMendix: "Calling a Kafka/REST publish inside a Mendix Microflow before or after a DB Commit risks split-brain state on exceptions or restarts; Mendix architects solve this by writing a persistent Outbox Queue Entity in the same Microflow transaction and draining it via a Task Queue or Scheduled Event.",
        inFullStack: "In Node.js/PostgreSQL services, you write to an <code>outbox_events</code> table in the same SQL transaction, stream WAL changes via Debezium CDC (or a cursor-polling relay), and enforce consumer idempotency via an <code>inbox_processed</code> table.",
        mentalBridge: "The Transactional Outbox turns a risky cross-network write (Postgres + Kafka) into one rock-solid local database transaction plus an asynchronous relay."
      },
      realtimeExample: {
        title: "ACID Order + Outbox Insert & Relay Watermark Query (PostgreSQL)",
        scenario: "NexusTrade commits the new Order and its Outbox event inside one Postgres transaction, while the CDC/polling relay advances strictly past lastPublishedSeq.",
        code: "// lib/outbox/place-order-with-outbox.ts\nexport async function createOrderWithOutbox(input: { orderId: string; userId: string; symbol: string; qty: number }) {\n  return db.$transaction(async (tx) => {\n    const order = await tx.order.create({ data: input });\n\n    // Committed atomically WITH the order: if order rolls back, this row disappears too!\n    await tx.outboxEvent.create({\n      data: {\n        eventId: crypto.randomUUID(),\n        topic: 'orders.created',\n        aggregateId: order.orderId,\n        payload: { orderId: order.orderId, symbol: order.symbol, qty: order.qty }\n      }\n    });\n    return order;\n  });\n}\n\n// Relay worker polls committed rows past lastPublishedSeq ordered by monotonic sequence\nexport async function pollOutboxBatch(lastPublishedSeq: number) {\n  return db.outboxEvent.findMany({\n    where: { seq: { gt: lastPublishedSeq } },\n    orderBy: { seq: 'asc' },\n    take: 100\n  });\n}",
        walkthrough: "Because <code>tx.order.create</code> and <code>tx.outboxEvent.create</code> share one database transaction, either both exist or neither exists. Downstream consumers deduplicate on <code>eventId</code> so at-least-once relay retries achieve effectively-once semantics."
      },
      interviewQuestions: [
        {
          "targetFirms": "Uber / Airbnb / Shopify",
          "question": "Explain the Dual-Write problem between PostgreSQL and Kafka, how the Transactional Outbox solves it via Debezium CDC, and why downstream consumers MUST still be idempotent.",
          "whatInterviewerExpects": "Two separate network systems lack atomic commit without slow 2PC; committing an Outbox row inside the same DB transaction links durability cleanly; CDC/polling relay guarantees at-least-once delivery (crash before ACK causes redelivery), so consumers deduplicate via processed event IDs.",
          "trapToAvoid": "Publishing to Kafka INSIDE an open DB transaction before `COMMIT`—if Kafka succeeds and DB `COMMIT` later rolls back on constraint/deadlock, consumers react to orders that never existed!",
          "modelAnswer": "Writing to PostgreSQL and Kafka in two separate calls suffers from the <strong>Dual-Write problem</strong>: crashing mid-way leaves DB committed without an event, or worse, publishing inside an uncommitted transaction leaks phantom events if the DB rolls back! With the <strong>Transactional Outbox</strong>, your service atomically commits both the business row and an <code>outbox</code> row in ONE local Postgres transaction. A relay (polling or Debezium WAL CDC) publishes committed rows at-least-once, and each consumer persists processed <code>eventId</code>s in an inbox table inside its own transaction for effectively-once processing."
        },
        {
          "targetFirms": "Uber / Airbnb / Shopify",
          "question": "Compare Polling-based Outbox Relays vs Log-Tailing CDC (Debezium reading PostgreSQL WAL) at high throughput.",
          "whatInterviewerExpects": "Polling (<code>SELECT ... WHERE seq &gt; last</code>) is simple to deploy yet adds periodic DB query load and polling lag; Debezium tails the Postgres Write-Ahead Log (WAL) directly with sub-10ms latency and zero extra <code>SELECT</code> load on primary tables, at the cost of running Kafka Connect/Debezium ops.",
          "trapToAvoid": "Saying polling requires heavy <code>DELETE</code>s on every row synchronously—batch-truncate old published outbox partitions periodically!",
          "modelAnswer": "A polling relay is dead simple to ship early (one worker querying indexed outbox rows every 100ms), though it adds read pressure and small latency. At high scale, Debezium CDC tails PostgreSQL’s WAL stream directly—delivering sub-10ms event streaming with zero polling queries against the transactional tables."
        },
        {
          "targetFirms": "Stripe / Confluent",
          "question": "In PostgreSQL, why can an auto-increment <code>SERIAL/BIGSERIAL</code> sequence ID on an outbox table appear temporarily out-of-order to a polling relay?",
          "whatInterviewerExpects": "Transaction A grabs <code>seq=101</code> and runs slowly; Transaction B grabs <code>seq=102</code> and commits first! If a polling relay advances <code>lastPublishedSeq = 102</code> immediately, it permanently skips <code>101</code> when Tx A commits 50ms later!",
          "trapToAvoid": "Assuming PostgreSQL <code>SERIAL</code> sequences commit in strict numeric order under concurrent transactions!",
          "modelAnswer": "Under concurrency, Transaction B (<code>seq=102</code>) can commit before slower Transaction A (<code>seq=101</code>). A naive <code>WHERE seq &gt; 102</code> cursor would permanently skip <code>101</code>! Fix this by tracking a <code>published_at IS NULL</code> partial index (or using Debezium WAL commit order / PG snapshot visibility)."
        }
      ],
      problemStatement: `
        <p>Implement <code>executeTransactionalOutbox(dbCommits, lastPublishedSeq, alreadyProcessedIds)</code> simulating Outbox relay &amp; consumer deduplication.</p>
        <ul>
          <li><code>dbCommits</code>: array of <code>{ txCommitted: boolean, outboxEvent: { seq: number, eventId: string, topic: string, payload: object } }</code>.</li>
          <li>Skip any item where <code>!txCommitted</code> (rolled-back transactions never leak outbox events!).</li>
          <li>Relay all committed events with <code>outboxEvent.seq &gt; lastPublishedSeq</code> sorted ascending by <code>seq</code> into <code>relayedEvents</code>, updating <code>newRelayWatermark</code> (max seq relayed, or unchanged <code>lastPublishedSeq</code>).</li>
          <li>Simulate at-least-once consumer delivery across <code>relayedEvents</code>: ignore any event whose <code>eventId</code> is already in <code>alreadyProcessedIds</code> (count in <code>skippedDuplicates</code>); process new IDs cleanly (append to <code>appliedConsumerEventIds</code> and track seen).</li>
          <li>Return <code>{ relayedEventIds, appliedConsumerEventIds, skippedDuplicates, rolledBackIgnored, newRelayWatermark }</code>.</li>
        </ul>
        <pre><code>// Only txCommitted events with seq > watermark relay cleanly; duplicate eventIds deduped on consumer!</code></pre>
      `,
      functionName: 'executeTransactionalOutbox',
      starterCode: `/**
 * Relays committed Transactional Outbox rows past watermark and deduplicates at the consumer.
 * @param {Array<{txCommitted: boolean, outboxEvent: {seq: number, eventId: string, topic: string, payload: object}}>} dbCommits
 * @param {number} lastPublishedSeq
 * @param {string[]} alreadyProcessedIds
 * @returns {{relayedEventIds: string[], appliedConsumerEventIds: string[], skippedDuplicates: number, rolledBackIgnored: number, newRelayWatermark: number}}
 */
function executeTransactionalOutbox(dbCommits, lastPublishedSeq, alreadyProcessedIds) {
  // Implement
}`,
      referenceSolution: `function executeTransactionalOutbox(dbCommits, lastPublishedSeq, alreadyProcessedIds) {
  const candidates = [];
  let rolledBackIgnored = 0;

  for (let i = 0; i < dbCommits.length; i++) {
    const entry = dbCommits[i];
    if (!entry.txCommitted) {
      rolledBackIgnored++;
      continue;
    }
    if (entry.outboxEvent.seq > lastPublishedSeq) {
      candidates.push(entry.outboxEvent);
    }
  }

  candidates.sort(function (a, b) {
    return a.seq - b.seq;
  });

  const seenConsumer = {};
  const preSeen = alreadyProcessedIds || [];
  for (let i = 0; i < preSeen.length; i++) {
    seenConsumer[preSeen[i]] = true;
  }

  const relayedEventIds = [];
  const appliedConsumerEventIds = [];
  let skippedDuplicates = 0;
  let newRelayWatermark = lastPublishedSeq;

  for (let i = 0; i < candidates.length; i++) {
    const ev = candidates[i];
    relayedEventIds.push(ev.eventId);
    if (ev.seq > newRelayWatermark) {
      newRelayWatermark = ev.seq;
    }
    if (seenConsumer[ev.eventId]) {
      skippedDuplicates++;
    } else {
      seenConsumer[ev.eventId] = true;
      appliedConsumerEventIds.push(ev.eventId);
    }
  }

  return {
    relayedEventIds,
    appliedConsumerEventIds,
    skippedDuplicates,
    rolledBackIgnored,
    newRelayWatermark
  };
}`,
      hints: [
        'Discard `txCommitted === false` records before relaying so rolled-back transactions never leak phantom events.',
        'Sort committed rows past `lastPublishedSeq` by `seq`, and check `alreadyProcessedIds` (plus seen duplicates within the batch) at the consumer.'
      ],
      tests: [
        {
          description: 'Relays committed outbox events, ignores rolled-back transactions, and deduplicates redelivered consumer events',
          input: [
            [
              { txCommitted: false, outboxEvent: { seq: 11, eventId: 'ev-11', topic: 'orders', payload: {} } },
              { txCommitted: true, outboxEvent: { seq: 12, eventId: 'ev-12', topic: 'orders', payload: {} } },
              { txCommitted: true, outboxEvent: { seq: 13, eventId: 'ev-13', topic: 'orders', payload: {} } }
            ],
            10,
            ['ev-12']
          ],
          expected: {
            relayedEventIds: ['ev-12', 'ev-13'],
            appliedConsumerEventIds: ['ev-13'],
            skippedDuplicates: 1,
            rolledBackIgnored: 1,
            newRelayWatermark: 13
          }
        },
        {
          description: 'Keeps watermark steady when no new committed events exceed lastPublishedSeq',
          input: [
            [{ txCommitted: true, outboxEvent: { seq: 5, eventId: 'ev-5', topic: 't', payload: {} } }],
            10,
            []
          ],
          expected: {
            relayedEventIds: [],
            appliedConsumerEventIds: [],
            skippedDuplicates: 0,
            rolledBackIgnored: 0,
            newRelayWatermark: 10
          }
        },
        {
          description: 'Sorts out-of-order committed outbox records cleanly by monotonic seq',
          input: [
            [
              { txCommitted: true, outboxEvent: { seq: 22, eventId: 'b', topic: 't', payload: {} } },
              { txCommitted: true, outboxEvent: { seq: 21, eventId: 'a', topic: 't', payload: {} } }
            ],
            20,
            []
          ],
          expected: {
            relayedEventIds: ['a', 'b'],
            appliedConsumerEventIds: ['a', 'b'],
            skippedDuplicates: 0,
            rolledBackIgnored: 0,
            newRelayWatermark: 22
          }
        }
      ]
    },
    {
      id: 'api-38',
      title: 'Distributed Saga Orchestrator & Reverse Compensation Rollback',
      tier: 'Tier 5: Distributed Idempotency & Sagas',
      difficulty: 'Expert',
      xp: 250,
      conceptExplanation: `
        <p>When a trade order spans three separate microservices with distinct databases (1. Ledger Service reserves cash -> 2. Margin Service locks collateral -> 3. Exchange Gateway submits order), a distributed SQL <code>ROLLBACK</code> is impossible! The <strong>Saga Pattern</strong> restores consistency via deterministic forward steps paired with <strong>reverse semantic compensations</strong>!</p>
        <h4>Orchestration vs Reverse Compensation Rules</h4>
        <ul>
          <li>Execute steps sequentially: push each succeeded step name onto an executed stack.</li>
          <li><strong>Reverse Rollback:</strong> If Step 3 fails after Steps 1 and 2 committed, the orchestrator runs compensations in <strong>strict LIFO reverse order</strong> (<code>Compensate Step 2</code>, then <code>Compensate Step 1</code>)—keeping <code>pivot</code> / semantic invariants intact!</li>
          <li>Because semantic compensations themselves MUST be idempotent and retryable, report any failed compensation step explicitly as <code>COMPENSATION_FAILED</code> for human/DLQ intervention!</li>
        </ul>
      `,
      mendixRosetta: {
        title: 'Mendix Equivalent: Single-DB Transaction Rollback vs Multi-Service Saga Compensation',
        explanation: 'Mendix automatically rolls back local database inserts on microflow exceptions, but cannot roll back external APIs already called earlier in the flow. A Saga Orchestrator maintains an explicit compensation stack to undo committed external side-effects in strict reverse order.'
      },
      interviewQuestion: {
        targetFirms: 'Uber / Stripe / Temporal',
        question: 'Compare Orchestration vs Choreography Sagas, and explain the concept of a "Pivot Transaction" and why Saga compensations must be idempotent.',
        whatInterviewerExpects: 'Choreography emits decentralized events (hard to debug cyclic flows); Orchestration uses a central state machine (like Temporal); the Pivot Transaction is the go/no-go point; compensations happen AFTER failure so retries on network glitches MUST be idempotent and backward-recovery (no isolation = dirty reads need semantic pending states).',
        trapToAvoid: 'Claiming Sagas provide ACID Isolation (I)—Sagas are ACD (eventual consistency): intermediate states like `FUNDS_HELD` are visible until forward completion or compensation finishes!',
        modelAnswer: 'In <strong>Orchestration</strong>, a durable coordinator (e.g. Temporal workflow or state machine table) drives each service step sequentially and executes explicit <strong>reverse-order compensations</strong> upon failure, avoiding event spaghetti. A <strong>Pivot Transaction</strong> marks the irreversible boundary: before it, steps remain compensatable; once it commits, trailing steps must keep retrying forward. Every compensating endpoint MUST be <strong>idempotent</strong> so orchestrator timeout retries safely reach terminal <code>COMPENSATED</code> without double-refunding.'
      },
      beginnerGuide: `
        <h3>Undoing Multi-Service Workflows Cleanly with Saga Compensations</h3>
              <p>Inside a single PostgreSQL database, <code>ROLLBACK</code> undoes everything automatically if step 3 fails. But when placing an institutional trade spans <strong>three separate microservices</strong>—(1) Cash Service reserves $10,000, (2) Margin Service locks collateral, (3) Exchange Gateway submits the order—and Step 3 rejects the order, you CANNOT run a SQL rollback across three separate databases! Instead, the <strong>Saga Pattern</strong> runs backward compensating actions in reverse order (unlock Margin, then refund Cash).</p>
              <h4>What Breaks in APIs Without It</h4>
              <ul>
                <li><strong>Stranded Customer Funds:</strong> If Step 3 fails without running reverse compensations on Steps 2 and 1, the trader’s $10,000 stays frozen forever!</li>
                <li><strong>Double-Refunds on Retry:</strong> If a compensation call times out and retries without idempotency, it refunds $10,000 twice!</li>
              </ul>
              <h4>Step-by-Step Mental Model</h4>
              <ol>
                <li>Execute forward steps in order, pushing each succeeded step onto an executed stack.</li>
                <li>If all steps succeed, finish cleanly with <code>COMPLETED</code>.</li>
                <li>If step <code>k</code> fails, pop the executed stack in <strong>strict LIFO reverse order</strong> (<code>k-1 .. 0</code>), invoking each step’s semantic <code>compensationName</code>.</li>
                <li>If any compensation fails even after retries, halt/flag <code>COMPENSATION_FAILED</code> for DLQ/manual ops recovery!</li>
              </ol>
      `,
      mendixComparison: {
        inMendix: "Mendix automatically rolls back local entity changes on Microflow error, yet CANNOT undo external Consumed REST APIs already called earlier in the Microflow unless you wire explicit Error-Handler compensation flows.",
        inFullStack: "In distributed Node/Temporal backends, a Saga Orchestrator maintains an explicit durable step log and executes idempotent reverse compensations cleanly on downstream failure.",
        mentalBridge: "A Saga Compensation stack is an automated, crash-safe version of writing Mendix \"Custom Error Handler -> Call Undo REST API\" steps in reverse order."
      },
      realtimeExample: {
        title: "Stateful Order Saga Orchestrator with Reverse LIFO Rollback",
        scenario: "NexusTrade executes ReserveCash -> LockMargin -> SubmitToVenue sequentially, automatically running UnlockMargin then ReleaseCash in strict reverse order if the venue rejects.",
        code: "// lib/saga/order-saga.ts\nexport async function runTradeSaga(orderId: string) {\n  const executed: Array<{ name: string; compensate: () => Promise<void> }> = [];\n\n  try {\n    await reserveCash(orderId);\n    executed.push({ name: 'reserveCash', compensate: () => releaseCashIdempotent(orderId) });\n\n    await lockMargin(orderId);\n    executed.push({ name: 'lockMargin', compensate: () => unlockMarginIdempotent(orderId) });\n\n    await submitToExchange(orderId); // Suppose this throws VENUE_REJECTED!\n    return { status: 'COMPLETED' };\n  } catch (err) {\n    // Reverse LIFO compensation: unlockMargin BEFORE releaseCash!\n    for (let i = executed.length - 1; i >= 0; i--) {\n      await executed[i].compensate();\n    }\n    return { status: 'COMPENSATED', reason: (err as Error).message };\n  }\n}",
        walkthrough: "Notice the reverse order: <code>lockMargin</code> unwinds before <code>reserveCash</code>, and both compensating functions are idempotent so durable orchestrators (like Temporal) can safely retry them on network blips."
      },
      interviewQuestions: [
        {
          "targetFirms": "Uber / Stripe / Temporal",
          "question": "Compare Orchestration vs Choreography Sagas, and explain the concept of a \"Pivot Transaction\" and why Saga compensations must be idempotent.",
          "whatInterviewerExpects": "Choreography emits decentralized events (hard to debug cyclic flows); Orchestration uses a central state machine (like Temporal); the Pivot Transaction is the go/no-go point; compensations happen AFTER failure so retries on network glitches MUST be idempotent and backward-recovery (no isolation = dirty reads need semantic pending states).",
          "trapToAvoid": "Claiming Sagas provide ACID Isolation (I)—Sagas are ACD (eventual consistency): intermediate states like `FUNDS_HELD` are visible until forward completion or compensation finishes!",
          "modelAnswer": "In <strong>Orchestration</strong>, a durable coordinator (e.g. Temporal workflow or state machine table) drives each service step sequentially and executes explicit <strong>reverse-order compensations</strong> upon failure, avoiding event spaghetti. A <strong>Pivot Transaction</strong> marks the irreversible boundary: before it, steps remain compensatable; once it commits, trailing steps must keep retrying forward. Every compensating endpoint MUST be <strong>idempotent</strong> so orchestrator timeout retries safely reach terminal <code>COMPENSATED</code> without double-refunding."
        },
        {
          "targetFirms": "Uber / Stripe / Temporal",
          "question": "Why do Sagas lack the \"I\" (Isolation) of ACID, and what is a \"Semantic Lock\" countermeasure?",
          "whatInterviewerExpects": "While Step 2 runs, Step 1’s committed row is already visible to other concurrent transactions (dirty/intermediate state!). A Semantic Lock marks the row explicitly with a pending status like <code>PENDING_RESERVATION</code> so other reads/withdrawals don’t treat tentative state as finalized until the Saga settles.",
          "trapToAvoid": "Claiming Sagas provide full distributed ACID isolation!",
          "modelAnswer": "Sagas commit each local service transaction immediately, sacrificing ACID Isolation—meaning intermediate changes are visible while later steps are still running. You mitigate dirty-read anomalies using Semantic Locks (setting records to <code>HOLD_PENDING</code> until completion) and commutative operations."
        },
        {
          "targetFirms": "Temporal / Amazon",
          "question": "What happens if the Node.js server running an in-memory Saga loop crashes mid-way between Step 2 and its compensation?",
          "whatInterviewerExpects": "An in-memory <code>try/catch</code> Saga loses its compensation stack on crash! Production Sagas persist state transitions into a durable database log or workflow engine (Temporal, AWS Step Functions) so a surviving worker resumes recovery automatically.",
          "trapToAvoid": "Relying purely on an in-memory JS array for financial money movement without durable state persistence.",
          "modelAnswer": "An in-memory <code>try/catch</code> forgets every completed step if the pod restarts or crashes mid-flight. Production Sagas persist every step completion and compensation intent into a durable workflow engine (like Temporal) or Postgres Saga state table so workers resume cleanly after restarts."
        }
      ],
      problemStatement: `
        <p>Implement <code>orchestrateOrderSaga(steps)</code> driving sequential execution and LIFO reverse compensation on failure.</p>
        <ul>
          <li><code>steps</code>: ordered array of <code>{ name: string, actionOk: boolean, compensationName: string, compensateOk?: boolean }</code> (default <code>compensateOk</code> to <code>true</code> when omitted).</li>
          <li>Run forward steps in order while <code>step.actionOk === true</code>, pushing <code>step.name</code> onto <code>executedSteps</code>.</li>
          <li>If all steps succeed &rarr; return <code>{ status: 'COMPLETED', failedStep: null, executedSteps, compensatedSteps: [], failedCompensations: [] }</code>.</li>
          <li>If step <code>i</code> fails (<code>!step.actionOk</code>): record <code>failedStep = step.name</code> (note: failed step did NOT complete, so do not push it to <code>executedSteps</code> or compensate it!).</li>
          <li>Walk previously succeeded steps from <code>i - 1</code> down to <code>0</code> in strict reverse order:
            <ul>
              <li>If <code>s.compensateOk === false</code>: push <code>s.compensationName</code> to <code>failedCompensations</code> (continue unwinding remaining steps!).</li>
              <li>Else: push <code>s.compensationName</code> to <code>compensatedSteps</code>.</li>
            </ul>
          </li>
          <li>Return <code>{ status: failedCompensations.length ? 'COMPENSATION_FAILED' : 'COMPENSATED', failedStep, executedSteps, compensatedSteps, failedCompensations }</code>.</li>
        </ul>
        <pre><code>orchestrateOrderSaga([
  { name: 'reserveCash', actionOk: true, compensationName: 'releaseCash' },
  { name: 'lockMargin', actionOk: true, compensationName: 'unlockMargin' },
  { name: 'submitVenue', actionOk: false, compensationName: 'cancelVenue' }
])
// => status: 'COMPENSATED', executedSteps: ['reserveCash', 'lockMargin'], compensatedSteps: ['unlockMargin', 'releaseCash']</code></pre>
      `,
      functionName: 'orchestrateOrderSaga',
      starterCode: `/**
 * Runs forward Saga steps sequentially and executes reverse-order compensations on failure.
 * @param {Array<{name: string, actionOk: boolean, compensationName: string, compensateOk?: boolean}>} steps
 * @returns {{status: string, failedStep: string|null, executedSteps: string[], compensatedSteps: string[], failedCompensations: string[]}}
 */
function orchestrateOrderSaga(steps) {
  // Implement
}`,
      referenceSolution: `function orchestrateOrderSaga(steps) {
  const executedSteps = [];
  let failIndex = -1;
  let failedStep = null;

  for (let i = 0; i < steps.length; i++) {
    const step = steps[i];
    if (step.actionOk) {
      executedSteps.push(step.name);
    } else {
      failIndex = i;
      failedStep = step.name;
      break;
    }
  }

  if (failIndex === -1) {
    return {
      status: 'COMPLETED',
      failedStep: null,
      executedSteps,
      compensatedSteps: [],
      failedCompensations: []
    };
  }

  const compensatedSteps = [];
  const failedCompensations = [];

  for (let j = failIndex - 1; j >= 0; j--) {
    const prev = steps[j];
    if (prev.compensateOk === false) {
      failedCompensations.push(prev.compensationName);
    } else {
      compensatedSteps.push(prev.compensationName);
    }
  }

  return {
    status: failedCompensations.length > 0 ? 'COMPENSATION_FAILED' : 'COMPENSATED',
    failedStep,
    executedSteps,
    compensatedSteps,
    failedCompensations
  };
}`,
      hints: [
        'Stop executing forward steps immediately at the first `actionOk === false` without compensating the failed step itself.',
        'Iterate backward from `failIndex - 1` down to `0` so prior side-effects unwind in LIFO reverse order.'
      ],
      tests: [
        {
          description: 'Completes Saga cleanly with zero compensations when all steps succeed',
          input: [[
            { name: 'reserveCash', actionOk: true, compensationName: 'releaseCash' },
            { name: 'submitVenue', actionOk: true, compensationName: 'cancelVenue' }
          ]],
          expected: {
            status: 'COMPLETED',
            failedStep: null,
            executedSteps: ['reserveCash', 'submitVenue'],
            compensatedSteps: [],
            failedCompensations: []
          }
        },
        {
          description: 'Unwinds previously completed steps in strict reverse LIFO order when Step 3 fails',
          input: [[
            { name: 'reserveCash', actionOk: true, compensationName: 'releaseCash' },
            { name: 'lockMargin', actionOk: true, compensationName: 'unlockMargin' },
            { name: 'submitVenue', actionOk: false, compensationName: 'cancelVenue' },
            { name: 'sendReceipt', actionOk: true, compensationName: 'noop' }
          ]],
          expected: {
            status: 'COMPENSATED',
            failedStep: 'submitVenue',
            executedSteps: ['reserveCash', 'lockMargin'],
            compensatedSteps: ['unlockMargin', 'releaseCash'],
            failedCompensations: []
          }
        },
        {
          description: 'Escalates to COMPENSATION_FAILED if any reverse compensation step fails',
          input: [[
            { name: 'reserveCash', actionOk: true, compensationName: 'releaseCash', compensateOk: true },
            { name: 'lockMargin', actionOk: true, compensationName: 'unlockMargin', compensateOk: false },
            { name: 'submitVenue', actionOk: false, compensationName: 'cancelVenue' }
          ]],
          expected: {
            status: 'COMPENSATION_FAILED',
            failedStep: 'submitVenue',
            executedSteps: ['reserveCash', 'lockMargin'],
            compensatedSteps: ['releaseCash'],
            failedCompensations: ['unlockMargin']
          }
        }
      ]
    },
    {
      id: 'api-39',
      title: 'Two-Phase Ledger Reservation (Hold, Partial Capture, Release)',
      tier: 'Tier 5: Distributed Idempotency & Sagas',
      difficulty: 'Expert',
      xp: 250,
      conceptExplanation: `
        <p>Financial systems never deduct cash blindly on order entry OR leave user balance untouched until settlement—both invite either lost refunds or catastrophic <strong>Overdraft Race Conditions</strong>! Production clearing ledgers execute <strong>Two-Phase Reservations (Authorization Hold -> Settlement Capture / Release)</strong>!</p>
        <h4>Ledger Arithmetic Invariants</h4>
        <ul>
          <li><code>available = totalBalance - heldAmount</code> must ALWAYS remain <code>&gt;= 0</code> (use integer minor units like cents!).</li>
          <li><strong><code>HOLD</code>:</strong> Verifies <code>available &gt;= amount</code>, locks <code>heldAmount += amount</code> under key <code>holdId</code> (leaving <code>totalBalance</code> intact!).</li>
          <li><strong><code>CAPTURE</code> (Full or Partial):</strong> Deducts captured amount from <code>totalBalance</code> AND releases the ENTIRE original hold back from <code>heldAmount</code> (so unused margin returns to <code>available</code> automatically!).</li>
          <li><strong><code>RELEASE</code>:</strong> Cancels expired/rejected holds cleanly from <code>heldAmount</code>!</li>
        </ul>
      `,
      mendixRosetta: {
        title: 'Mendix Equivalent: Single Balance Attribute Mutation vs Hold-Capture Double-Entry Ledger',
        explanation: 'Directly subtracting Account.Balance before an external payment or exchange fill introduces phantom deductions on timeout. Separating TotalBalance from HeldAmount guarantees AvailableBalance = TotalBalance - HeldAmount never overdrafts during async workflows.'
      },
      interviewQuestion: {
        targetFirms: 'Stripe / TigerBeetle / Robinhood',
        question: 'Why must financial APIs model balances in integer cents using a two-phase Hold -> Capture ledger with `SELECT ... FOR UPDATE` (or TigerBeetle) rather than a single float `balance -= amount` column?',
        whatInterviewerExpects: 'IEEE-754 floats lose precision (`0.1 + 0.2 !== 0.3`); optimistic holds preserve `available = total - held >= 0` across async clearing latency while pessimistic/serializable locking prevents double-spend under concurrent withdrawals.',
        trapToAvoid: 'Using PostgreSQL `READ COMMITTED` `SELECT balance` then `UPDATE` without `FOR UPDATE` or atomic `WHERE available >= amount`—two concurrent withdrawals both read \$100 and overdraw to -\$100!',
        modelAnswer: 'First, represent currency exclusively as exact integers in minor units (cents/paise) to avoid IEEE-754 rounding drift. Second, separate settled <code>totalBalance</code> from pending <code>heldAmount</code> so two-phase operations lock funds on <code>HOLD</code> (inside <code>SERIALIZABLE</code> or <code>UPDATE ... WHERE (total - held) >= amount</code>), settle via full/partial <code>CAPTURE</code> (returning unused margin), and unlock cleanly via <code>RELEASE</code>—plus storing immutable ledger journal entries for full auditability.'
      },
      beginnerGuide: `
        <h3>Preventing Overdrafts with Hold &rarr; Capture Double-Entry Ledgers</h3>
              <p>When a trader has $1,000 and places a $600 limit order that hasn’t filled yet, two naive designs both break horribly: if you subtract $600 immediately, cancelling the order risks losing track of refunds; if you leave balance at $1,000 until fill, the trader can place FIVE $600 orders simultaneously and spend $3,000! Production financial APIs solve this using <strong>Two-Phase Reservations (Hold &rarr; Capture / Release)</strong>.</p>
              <h4>What Breaks in APIs Without It</h4>
              <ul>
                <li><strong>Float Rounding Bugs:</strong> Storing dollars as floats causes <code>0.1 + 0.2 === 0.30000000000000004</code> penny leaks! Always use integer minor units (cents/paise).</li>
                <li><strong>Concurrent Double-Spend:</strong> Checking <code>if (balance &gt;= 600)</code> in JS without an atomic DB lock lets two parallel withdrawals both read $1,000 and overdraw!</li>
              </ul>
              <h4>Step-by-Step Mental Model</h4>
              <ol>
                <li>Track two non-negative integer columns: <code>totalBalance</code> and <code>heldAmount</code>, where <code>available = totalBalance - heldAmount</code>.</li>
                <li><strong>HOLD:</strong> Verify <code>available &gt;= amount</code>; add <code>amount</code> to <code>heldAmount</code> under <code>holdId</code>.</li>
                <li><strong>CAPTURE (Full or Partial):</strong> Deduct <code>captureAmount</code> (&le; reserved) from <code>totalBalance</code> AND subtract the <em>entire</em> original <code>reserved</code> hold from <code>heldAmount</code>—automatically freeing unused margin back to <code>available</code>!</li>
                <li><strong>RELEASE:</strong> Unlock an active hold cleanly from <code>heldAmount</code> when an order cancels.</li>
              </ol>
      `,
      mendixComparison: {
        inMendix: "Directly decrementing <code>Account.Balance</code> inside a Microflow before external settlement creates phantom deductions and race conditions unless locked with pessimistic DB locking and separate Hold entities.",
        inFullStack: "In PostgreSQL/TigerBeetle financial ledgers, balances stay in exact integer cents with <code>UPDATE accounts SET held_cents = held_cents + $1 WHERE id = $2 AND (total_cents - held_cents) >= $1</code> inside serializable transactions.",
        mentalBridge: "Two-Phase Hold/Capture separates \"committed money\" (<code>totalBalance</code>) from \"earmarked pending money\" (<code>heldAmount</code>), just like a hotel hold on your credit card."
      },
      realtimeExample: {
        title: "Atomic PostgreSQL Hold, Partial Capture & Release Ledger Engine",
        scenario: "NexusTrade reserves exact integer cents on order entry using an atomic conditional SQL update, then partially captures filled notional while releasing unused hold back to available balance.",
        code: "// lib/ledger/two-phase.ts\nexport async function reserveFundsAtomic(accountId: string, holdId: string, amountCents: number) {\n  if (!Number.isInteger(amountCents) || amountCents <= 0) throw new Error('INVALID_CENTS');\n\n  return db.$transaction(async (tx) => {\n    // Atomic guard inside Postgres prevents concurrent overdraft race conditions!\n    const updated = await tx.$executeRaw`\n      UPDATE accounts\n      SET held_cents = held_cents + $1\n      WHERE id = $2 AND (total_cents - held_cents) >= $1\n    `, amountCents, accountId;\n\n    if (updated === 0) throw new Error('INSUFFICIENT_AVAILABLE_FUNDS');\n    await tx.ledgerHold.create({ data: { holdId, accountId, reservedCents: amountCents, status: 'HELD' } });\n  });\n}",
        walkthrough: "Doing the balance check right inside the SQL <code>WHERE (total_cents - held_cents) &gt;= $1</code> clause acquires a row-level lock automatically—making concurrent double-spend mathematically impossible even under thousands of requests/sec."
      },
      interviewQuestions: [
        {
          "targetFirms": "Stripe / TigerBeetle / Robinhood",
          "question": "Why must financial APIs model balances in integer cents using a two-phase Hold -> Capture ledger with `SELECT ... FOR UPDATE` (or TigerBeetle) rather than a single float `balance -= amount` column?",
          "whatInterviewerExpects": "IEEE-754 floats lose precision (`0.1 + 0.2 !== 0.3`); optimistic holds preserve `available = total - held >= 0` across async clearing latency while pessimistic/serializable locking prevents double-spend under concurrent withdrawals.",
          "trapToAvoid": "Using PostgreSQL `READ COMMITTED` `SELECT balance` then `UPDATE` without `FOR UPDATE` or atomic `WHERE available >= amount`—two concurrent withdrawals both read $100 and overdraw to -$100!",
          "modelAnswer": "First, represent currency exclusively as exact integers in minor units (cents/paise) to avoid IEEE-754 rounding drift. Second, separate settled <code>totalBalance</code> from pending <code>heldAmount</code> so two-phase operations lock funds on <code>HOLD</code> (inside <code>SERIALIZABLE</code> or <code>UPDATE ... WHERE (total - held) >= amount</code>), settle via full/partial <code>CAPTURE</code> (returning unused margin), and unlock cleanly via <code>RELEASE</code>—plus storing immutable ledger journal entries for full auditability."
        },
        {
          "targetFirms": "Stripe / TigerBeetle / Robinhood",
          "question": "Why do institutional ledgers like Stripe and TigerBeetle store immutable append-only journal entries alongside (or instead of) mutable balance columns?",
          "whatInterviewerExpects": "An append-only double-entry ledger (every debit has an equal credit) provides a cryptographic/auditable proof of every cent ever moved—allowing balance reconstruction and catching accounting bugs immediately.",
          "trapToAvoid": "Saying mutable <code>UPDATE balance</code> alone is sufficient for financial compliance.",
          "modelAnswer": "A mutable balance column tells you <em>what</em> the balance is right now, not <em>why</em>. Production ledgers record immutable append-only debit/credit journal rows (so sum of debits equals sum of credits globally) and maintain cached balance/hold projections atomically inside the same transaction for O(1) authorization checks."
        },
        {
          "targetFirms": "Robinhood / Adyen",
          "question": "During a partial capture (e.g., hold $100, capture $70), why must you release the FULL $100 from <code>heldAmount</code> rather than only subtracting $70 from <code>heldAmount</code>?",
          "whatInterviewerExpects": "Leaving $30 stuck in <code>heldAmount</code> permanently locks the customer’s unused $30! Final settlement must release the entire original hold and deduct only $70 from <code>totalBalance</code> (returning $30 to <code>available</code>).",
          "trapToAvoid": "Doing <code>heldAmount -= captureAmount</code> on partial capture—that strands the remaining difference in limbo forever!",
          "modelAnswer": "If a $100 authorization settles for $70, the hold is finished: <code>totalBalance</code> decreases by $70 and <code>heldAmount</code> decreases by the full $100, automatically increasing <code>available</code> back by the unused $30."
        }
      ],
      problemStatement: `
        <p>Implement <code>enforceTwoPhaseReservation(initialBalanceCents, ops)</code> enforcing double-entry balance and authorization hold invariants in integer cents.</p>
        <ul>
          <li>Track <code>totalBalance = initialBalanceCents</code>, <code>heldAmount = 0</code>, active holds map <code>{ [holdId]: { reserved: number, status: 'HELD' } }</code>.</li>
          <li>Process each op in <code>ops</code> (<code>{ op: 'HOLD'|'CAPTURE'|'RELEASE', holdId: string, amount?: number }</code>):
            <ul>
              <li><strong><code>HOLD</code>:</strong> Reject if <code>amount &lt;= 0</code>, duplicate active <code>holdId</code>, or <code>(totalBalance - heldAmount) &lt; amount</code> (<code>status: &#39;REJECTED&#39;</code>). Otherwise add hold, increase <code>heldAmount += amount</code> (<code>status: &#39;APPLIED&#39;</code>).</li>
              <li><strong><code>CAPTURE</code>:</strong> Require active hold; default capture amount to full <code>hold.reserved</code> if omitted. Reject if capture amount <code>&lt;= 0 || captureAmt &gt; hold.reserved</code> (<code>status: &#39;REJECTED&#39;</code>). Otherwise set hold closed, subtract <code>hold.reserved</code> from <code>heldAmount</code>, and subtract <code>captureAmt</code> from <code>totalBalance</code> (<code>status: &#39;APPLIED&#39;</code>).</li>
              <li><strong><code>RELEASE</code>:</strong> Require active hold; subtract <code>hold.reserved</code> from <code>heldAmount</code> and close hold (<code>status: &#39;APPLIED&#39;</code>).</li>
            </ul>
          </li>
          <li>Return <code>{ totalBalance, heldAmount, availableBalance: totalBalance - heldAmount, results }</code> where each result entry is <code>{ holdId, op, status }</code>.</li>
        </ul>
        <pre><code>// Balance 10000: HOLD h1=4000 -> avail 6000; CAPTURE h1=3200 -> total 6800, held 0, avail 6800!</code></pre>
      `,
      functionName: 'enforceTwoPhaseReservation',
      starterCode: `/**
 * Processes Hold, Capture (full/partial), and Release operations in exact integer cents.
 * @param {number} initialBalanceCents
 * @param {Array<{op: 'HOLD'|'CAPTURE'|'RELEASE', holdId: string, amount?: number}>} ops
 * @returns {{totalBalance: number, heldAmount: number, availableBalance: number, results: Array<{holdId: string, op: string, status: string}>}}
 */
function enforceTwoPhaseReservation(initialBalanceCents, ops) {
  // Implement
}`,
      referenceSolution: `function enforceTwoPhaseReservation(initialBalanceCents, ops) {
  let totalBalance = initialBalanceCents;
  let heldAmount = 0;
  const holds = {};
  const results = [];

  for (let i = 0; i < ops.length; i++) {
    const item = ops[i];
    const op = item.op;
    const holdId = item.holdId;

    if (op === 'HOLD') {
      const amt = item.amount;
      const available = totalBalance - heldAmount;
      if (typeof amt !== 'number' || amt <= 0 || holds[holdId] || available < amt) {
        results.push({ holdId, op, status: 'REJECTED' });
        continue;
      }
      holds[holdId] = { reserved: amt, closed: false };
      heldAmount += amt;
      results.push({ holdId, op, status: 'APPLIED' });
    } else if (op === 'CAPTURE') {
      const h = holds[holdId];
      if (!h || h.closed) {
        results.push({ holdId, op, status: 'REJECTED' });
        continue;
      }
      const captureAmt = typeof item.amount === 'number' ? item.amount : h.reserved;
      if (captureAmt <= 0 || captureAmt > h.reserved) {
        results.push({ holdId, op, status: 'REJECTED' });
        continue;
      }
      h.closed = true;
      heldAmount -= h.reserved;
      totalBalance -= captureAmt;
      results.push({ holdId, op, status: 'APPLIED' });
    } else if (op === 'RELEASE') {
      const h = holds[holdId];
      if (!h || h.closed) {
        results.push({ holdId, op, status: 'REJECTED' });
        continue;
      }
      h.closed = true;
      heldAmount -= h.reserved;
      results.push({ holdId, op, status: 'APPLIED' });
    }
  }

  return {
    totalBalance,
    heldAmount,
    availableBalance: totalBalance - heldAmount,
    results
  };
}`,
      hints: [
        'Track `available = totalBalance - heldAmount` on every `HOLD` so concurrent holds cannot sum above `totalBalance`.',
        'On `CAPTURE`, release the entire `hold.reserved` from `heldAmount` while subtracting only `captureAmt` from `totalBalance` so unused hold funds return to `availableBalance`.'
      ],
      tests: [
        {
          description: 'Handles Hold, partial Capture releasing unused margin, and Hold rejection on overdraft',
          input: [10000, [
            { op: 'HOLD', holdId: 'h1', amount: 4000 },
            { op: 'HOLD', holdId: 'h2', amount: 7000 },
            { op: 'CAPTURE', holdId: 'h1', amount: 3200 }
          ]],
          expected: {
            totalBalance: 6800,
            heldAmount: 0,
            availableBalance: 6800,
            results: [
              { holdId: 'h1', op: 'HOLD', status: 'APPLIED' },
              { holdId: 'h2', op: 'HOLD', status: 'REJECTED' },
              { holdId: 'h1', op: 'CAPTURE', status: 'APPLIED' }
            ]
          }
        },
        {
          description: 'Restores full availableBalance on RELEASE and rejects duplicate CAPTURE replay',
          input: [5000, [
            { op: 'HOLD', holdId: 'ord-9', amount: 2500 },
            { op: 'RELEASE', holdId: 'ord-9' },
            { op: 'CAPTURE', holdId: 'ord-9', amount: 2500 }
          ]],
          expected: {
            totalBalance: 5000,
            heldAmount: 0,
            availableBalance: 5000,
            results: [
              { holdId: 'ord-9', op: 'HOLD', status: 'APPLIED' },
              { holdId: 'ord-9', op: 'RELEASE', status: 'APPLIED' },
              { holdId: 'ord-9', op: 'CAPTURE', status: 'REJECTED' }
            ]
          }
        },
        {
          description: 'Rejects partial capture exceeding original reservation hold',
          input: [10000, [
            { op: 'HOLD', holdId: 'x', amount: 1000 },
            { op: 'CAPTURE', holdId: 'x', amount: 1500 }
          ]],
          expected: {
            totalBalance: 10000,
            heldAmount: 1000,
            availableBalance: 9000,
            results: [
              { holdId: 'x', op: 'HOLD', status: 'APPLIED' },
              { holdId: 'x', op: 'CAPTURE', status: 'REJECTED' }
            ]
          }
        }
      ]
    },
    {
      id: 'api-40',
      title: 'Multi-Region Read-Your-Writes Pinning & Failover Router',
      tier: 'Tier 5: Distributed Idempotency & Sagas',
      difficulty: 'Expert',
      xp: 250,
      conceptExplanation: `
        <p>Global trading apps deploy regional PostgreSQL Read Replicas (<code>ap-south</code>, <code>eu-west</code>, <code>us-east</code>) for fast local reads. Yet if a user in Mumbai places an order (written to the <code>us-east</code> Primary at WAL <code>seq: 502</code>) and immediately reloads their page hitting a lagging local replica at <code>seq: 499</code>, their order vanishes—causing panic and duplicate retries (<strong>Replication Lag Anomaly</strong>)!</p>
        <h4>Causal Session Pinning + Health Failover</h4>
        <ul>
          <li><strong>Writes (<code>isWrite: true</code>):</strong> Route to healthy Primary region (else fail <code>503</code>).</li>
          <li><strong>Read-Your-Writes Guarantee:</strong> Track <code>session.lastWriteSeq</code>; route a Read to the user's preferred local node ONLY if it is healthy AND caught up (<code>node.appliedSeq &gt;= session.lastWriteSeq</code>). Otherwise pin the read cleanly to the healthy Primary!</li>
        </ul>
      `,
      mendixRosetta: {
        title: 'Mendix Equivalent: Single-Region DB vs Multi-Region Read-Replica Session Pinning',
        explanation: 'Default single-region Mendix databases avoid replication lag naturally. When scaling Next.js APIs globally across read replicas, Read-Your-Writes LSN/seq pinning keeps users from hitting stale local replicas right after a mutation.'
      },
      interviewQuestion: {
        targetFirms: 'Amazon / Meta / PlanetScale',
        question: 'How do you guarantee Read-Your-Own-Writes consistency when reading from asynchronously replicated PostgreSQL read replicas across multiple AWS regions?',
        whatInterviewerExpects: 'Return the committed WAL/LSN sequence watermark in a short-lived signed session cookie/token upon every write; route subsequent reads for that user to a local replica ONLY if its applied LSN >= session watermark, otherwise temporarily route to Primary.',
        trapToAvoid: 'Putting `setTimeout(500)` after every write or pinning EVERY user globally to Primary—both waste replica capacity or fail under replication spikes!',
        modelAnswer: 'Every database mutation returns its committed monotonic log position (PostgreSQL WAL LSN or MySQL GTID), which the BFF attaches to the user’s session state for a short causal window. On incoming reads, the router checks the user’s closest healthy regional replica: if <code>replica.appliedSeq >= session.lastWriteSeq</code>, serve at ultra-low local latency; if the replica lags behind that user’s write, temporarily pin ONLY that session’s reads straight to the healthy Primary (while stale-tolerant users still enjoy fast local replicas!).'
      },
      beginnerGuide: `
        <h3>Stopping Ghost Disappearances Across Read Replicas</h3>
              <p>To handle global traffic, NexusTrade keeps one Primary PostgreSQL database in <code>us-east</code> and fast local Read Replicas in Mumbai (<code>ap-south</code>) and Frankfurt (<code>eu-west</code>). Now imagine a trader in Mumbai clicks <strong>Place Order</strong> (written to <code>us-east</code> at WAL sequence <code>502</code>), and immediately redirects to <code>/orders</code>—hitting the Mumbai replica which is 200ms behind at sequence <code>499</code>! Their brand-new order is missing from the screen! That terrifying UX bug is the <strong>Replication Lag Anomaly</strong>.</p>
              <h4>What Breaks in APIs Without It</h4>
              <ul>
                <li><strong>Panic &amp; Duplicate Retries:</strong> Users think their trade failed and submit it again!</li>
                <li><strong>Over-Pinning Everyone to Primary:</strong> Routing ALL reads globally to Primary destroys replica scaling and adds 250ms transoceanic latency to every user.</li>
              </ul>
              <h4>Step-by-Step Mental Model</h4>
              <ol>
                <li><strong>Writes:</strong> Always route to a healthy <code>PRIMARY</code> (else <code>503</code>).</li>
                <li><strong>Causal Watermark:</strong> Record the Primary’s new WAL sequence (<code>session.lastWriteSeq</code>) in the user’s session token/cookie.</li>
                <li><strong>Read-Your-Writes Routing:</strong> On reads, check the user’s preferred regional replica: if healthy AND <code>replica.appliedSeq &gt;= session.lastWriteSeq</code>, read locally fast! Otherwise temporarily pin ONLY that user’s read to the healthy Primary!</li>
              </ol>
      `,
      mendixComparison: {
        inMendix: "Standard single-region Mendix Cloud databases serve all reads and writes from one Primary instance, avoiding replication lag at the cost of global read latency.",
        inFullStack: "Multi-region Next.js BFFs use regional PostgreSQL read replicas for fast local reads while carrying a signed <code>lastWriteSeq</code> cookie to temporarily pin recent writers to Primary until their local replica catches up.",
        mentalBridge: "Read-Your-Writes LSN pinning gives you global read-replica speed 99% of the time and single-database consistency right after a user clicks Save."
      },
      realtimeExample: {
        title: "Next.js BFF Causal Consistency Router Using Postgres LSN Cookie",
        scenario: "After placing an order, NexusTrade sets a short-lived signed nx_lsn cookie; subsequent Server Component reads pick the local regional replica only if its applied sequence has caught up.",
        code: "// lib/db/causal-router.ts\nexport async function pickReadPool(preferredRegion: string, userMinLsn: number) {\n  const localReplica = getHealthyReplica(preferredRegion);\n  if (localReplica) {\n    const replicaLsn = await getCachedReplicaAppliedSeq(localReplica.id);\n    if (replicaLsn >= userMinLsn) {\n      return { pool: localReplica.pool, mode: 'LOCAL_REPLICA' };\n    }\n  }\n  // Replica is lagging behind this specific user's recent write -> pin read to Primary!\n  return { pool: getPrimaryPool(), mode: 'PRIMARY_PINNED' };\n}",
        walkthrough: "Only users who literally just wrote data within the replication lag window get pinned to Primary, while 99% of browsing traffic continues enjoying fast 10ms local regional replicas."
      },
      interviewQuestions: [
        {
          "targetFirms": "Amazon / Meta / PlanetScale",
          "question": "How do you guarantee Read-Your-Own-Writes consistency when reading from asynchronously replicated PostgreSQL read replicas across multiple AWS regions?",
          "whatInterviewerExpects": "Return the committed WAL/LSN sequence watermark in a short-lived signed session cookie/token upon every write; route subsequent reads for that user to a local replica ONLY if its applied LSN >= session watermark, otherwise temporarily route to Primary.",
          "trapToAvoid": "Putting `setTimeout(500)` after every write or pinning EVERY user globally to Primary—both waste replica capacity or fail under replication spikes!",
          "modelAnswer": "Every database mutation returns its committed monotonic log position (PostgreSQL WAL LSN or MySQL GTID), which the BFF attaches to the user’s session state for a short causal window. On incoming reads, the router checks the user’s closest healthy regional replica: if <code>replica.appliedSeq >= session.lastWriteSeq</code>, serve at ultra-low local latency; if the replica lags behind that user’s write, temporarily pin ONLY that session’s reads straight to the healthy Primary (while stale-tolerant users still enjoy fast local replicas!)."
        },
        {
          "targetFirms": "Amazon / Meta / PlanetScale",
          "question": "Why is setting a fixed <code>500ms</code> sleep after every write (or a blind 5-second cookie pinning every user to Primary) flawed compared to LSN/GTID watermark checks?",
          "whatInterviewerExpects": "Fixed 500ms sleeps slow down every write AND still fail when a replication lag spike reaches 2 seconds; LSN watermark checking adapts dynamically—0ms extra wait when replicas are fast (<10ms) and still safe during 3-second lag spikes.",
          "trapToAvoid": "Saying \"just sleep 200ms after write\" or \"never use read replicas for anything user-facing\".",
          "modelAnswer": "Hardcoded sleeps hurt write latency unconditionally and still break whenever replica lag spikes past the sleep duration. Checking the actual monotonic WAL/LSN watermark adapts automatically: local reads resume the instant the replica catches up, yet stay protected if lag spikes."
        },
        {
          "targetFirms": "Cloudflare / CockroachDB",
          "question": "What happens if the Primary node itself goes unhealthy (<code>healthy === false</code>) during a read when replicas lag behind <code>session.lastWriteSeq</code>?",
          "whatInterviewerExpects": "Strict consistency systems fail reads safely (<code>503</code>) or surface a stale-read warning banner rather than silently serving pre-write stale financial balances.",
          "trapToAvoid": "Silently falling back to a stale replica for financial balances without checking consistency requirements.",
          "modelAnswer": "For critical financial state where stale reads cause double-spend confusion, fail closed with <code>503 Service Unavailable</code> until Primary recovers or promotes; for non-critical catalog reads, degrade gracefully to a healthy replica with a stale indicator."
        }
      ],
      problemStatement: `
        <p>Implement <code>routeMultiRegionFailover(nodes, req, session)</code> enforcing regional failover and Read-Your-Writes consistency.</p>
        <ul>
          <li><code>nodes</code>: array of <code>{ id: string, region: string, role: 'PRIMARY'|'REPLICA', healthy: boolean, appliedSeq: number }</code>.</li>
          <li><code>req</code>: <code>{ isWrite: boolean, preferredRegion: string }</code>.</li>
          <li><code>session</code>: <code>{ lastWriteSeq: number }</code>.</li>
          <li>Routing rules:
            <ol>
              <li>Find healthy primary node: <code>role === 'PRIMARY' &amp;&amp; healthy</code>.</li>
              <li>If <code>req.isWrite</code>: route to healthy Primary (<code>status: 200, pinnedToPrimary: true, targetNodeId: primary.id, reason: &#39;PRIMARY_WRITE&#39;</code>) or <code>status: 503, pinnedToPrimary: false, targetNodeId: null, reason: &#39;NO_HEALTHY_PRIMARY&#39;</code> if unavailable.</li>
              <li>If Read: first check healthy node matching <code>preferredRegion</code> (either Replica or Primary) whose <code>appliedSeq &gt;= session.lastWriteSeq</code>. If found &rarr; <code>{ status: 200, targetNodeId: local.id, pinnedToPrimary: local.role === 'PRIMARY', reason: 'CAUGHT_UP_LOCAL_READ' }</code>.</li>
              <li>Else fall back to healthy Primary if available &rarr; <code>{ status: 200, targetNodeId: primary.id, pinnedToPrimary: true, reason: 'PINNED_PRIMARY_READ_YOUR_WRITES' }</code>.</li>
              <li>Else pick any healthy caught-up replica (<code>appliedSeq &gt;= session.lastWriteSeq</code>) &rarr; <code>'CROSS_REGION_FAILOVER_READ'</code>, or if none exist return <code>503 'NO_CONSISTENT_READ_NODE'</code>.</li>
            </ol>
          </li>
        </ul>
        <pre><code>// Local replica seq 499 < user lastWriteSeq 502 -> pinned cleanly to PRIMARY!</code></pre>
      `,
      functionName: 'routeMultiRegionFailover',
      starterCode: `/**
 * Routes global reads/writes across regional replicas with Read-Your-Writes pinning and failover.
 * @param {Array<{id: string, region: string, role: string, healthy: boolean, appliedSeq: number}>} nodes
 * @param {{isWrite: boolean, preferredRegion: string}} req
 * @param {{lastWriteSeq: number}} session
 * @returns {{status: number, targetNodeId: string|null, pinnedToPrimary: boolean, reason: string}}
 */
function routeMultiRegionFailover(nodes, req, session) {
  // Implement
}`,
      referenceSolution: `function routeMultiRegionFailover(nodes, req, session) {
  const primary = nodes.find(n => n.role === 'PRIMARY' && n.healthy) || null;

  if (req.isWrite) {
    if (!primary) {
      return {
        status: 503,
        targetNodeId: null,
        pinnedToPrimary: false,
        reason: 'NO_HEALTHY_PRIMARY'
      };
    }
    return {
      status: 200,
      targetNodeId: primary.id,
      pinnedToPrimary: true,
      reason: 'PRIMARY_WRITE'
    };
  }

  const minSeq = session && typeof session.lastWriteSeq === 'number' ? session.lastWriteSeq : 0;
  const local = nodes.find(
    n => n.region === req.preferredRegion && n.healthy && n.appliedSeq >= minSeq
  );

  if (local) {
    return {
      status: 200,
      targetNodeId: local.id,
      pinnedToPrimary: local.role === 'PRIMARY',
      reason: 'CAUGHT_UP_LOCAL_READ'
    };
  }

  if (primary) {
    return {
      status: 200,
      targetNodeId: primary.id,
      pinnedToPrimary: true,
      reason: 'PINNED_PRIMARY_READ_YOUR_WRITES'
    };
  }

  const fallback = nodes.find(n => n.healthy && n.appliedSeq >= minSeq);
  if (fallback) {
    return {
      status: 200,
      targetNodeId: fallback.id,
      pinnedToPrimary: false,
      reason: 'CROSS_REGION_FAILOVER_READ'
    };
  }

  return {
    status: 503,
    targetNodeId: null,
    pinnedToPrimary: false,
    reason: 'NO_CONSISTENT_READ_NODE'
  };
}`,
      hints: [
        'Route writes exclusively to a healthy `PRIMARY` node, returning `503` if none is healthy.',
        'For reads, use the local region replica only when `healthy && appliedSeq >= session.lastWriteSeq`; otherwise fall back to Primary to guarantee Read-Your-Writes.'
      ],
      tests: [
        {
          description: 'Pins user read to Primary when local replica lags behind user lastWriteSeq',
          input: [
            [
              { id: 'us-prim', region: 'us-east', role: 'PRIMARY', healthy: true, appliedSeq: 505 },
              { id: 'ap-rep', region: 'ap-south', role: 'REPLICA', healthy: true, appliedSeq: 499 }
            ],
            { isWrite: false, preferredRegion: 'ap-south' },
            { lastWriteSeq: 502 }
          ],
          expected: {
            status: 200,
            targetNodeId: 'us-prim',
            pinnedToPrimary: true,
            reason: 'PINNED_PRIMARY_READ_YOUR_WRITES'
          }
        },
        {
          description: 'Serves local replica read once replica catches up past session watermark',
          input: [
            [
              { id: 'us-prim', region: 'us-east', role: 'PRIMARY', healthy: true, appliedSeq: 505 },
              { id: 'ap-rep', region: 'ap-south', role: 'REPLICA', healthy: true, appliedSeq: 504 }
            ],
            { isWrite: false, preferredRegion: 'ap-south' },
            { lastWriteSeq: 502 }
          ],
          expected: {
            status: 200,
            targetNodeId: 'ap-rep',
            pinnedToPrimary: false,
            reason: 'CAUGHT_UP_LOCAL_READ'
          }
        },
        {
          description: 'Fails writes safely with 503 when Primary is unhealthy',
          input: [
            [
              { id: 'us-prim', region: 'us-east', role: 'PRIMARY', healthy: false, appliedSeq: 505 },
              { id: 'ap-rep', region: 'ap-south', role: 'REPLICA', healthy: true, appliedSeq: 505 }
            ],
            { isWrite: true, preferredRegion: 'ap-south' },
            { lastWriteSeq: 502 }
          ],
          expected: {
            status: 503,
            targetNodeId: null,
            pinnedToPrimary: false,
            reason: 'NO_HEALTHY_PRIMARY'
          }
        }
      ]
    },
    {
      id: 'api-41',
      title: 'Deterministic Canary Rollout & Progressive Feature Flag Router',
      tier: 'Tier 5: Distributed Idempotency & Sagas',
      difficulty: 'Expert',
      xp: 250,
      conceptExplanation: `
        <p>Using <code>Math.random()</code> to canary-test a new v2 Pricing Engine causes the same trader to flip randomly between v1 and v2 on every page refresh—corrupting sessions and A/B metrics! Enterprise API gateways implement <strong>Sticky Deterministic Basis-Point Hashing</strong>!</p>
        <h4>Deterministic Progressive Rollout Precedence</h4>
        <ul>
          <li><strong>1. Instant Kill-Switch:</strong> <code>rolloutConfig.killSwitch === true</code> routes 100% traffic cleanly back to <code>'stable'</code> in zero deploys!</li>
          <li><strong>2. Staff/Header Override:</strong> Explicit <code>overrideHeader</code> (for authorized internal QA) overrides percentage math deterministically.</li>
          <li><strong>3. Monotonic Sticky FNV-1a Hash (<code>0..9999</code> bps):</strong> Hashing <code>flagKey + ':' + userId</code> maps users stably onto basis points <code>0..9999</code> so scaling from 5% (<code>500 bps</code>) to 25% (<code>2500 bps</code>) keeps every existing 5% canary user on canary!</li>
        </ul>
      `,
      mendixRosetta: {
        title: 'Mendix Equivalent: All-or-Nothing App Deploy vs Deterministic Sticky Canary Routing',
        explanation: 'Deploying Mendix MDA artifacts flips 100% of users simultaneously. Sticky FNV-1a canary routing in Next.js/API Gateways gradually shifts 1%, 5%, and 25% of deterministic user IDs onto v2 endpoints with an instant zero-redeploy kill switch.'
      },
      interviewQuestion: {
        targetFirms: 'LaunchDarkly / Netflix / Meta',
        question: 'Why must progressive canary feature flags hash `(experimentSalt + ":" + userId)` into a fixed `0..9999` basis-point bucket instead of using `Math.random()` or `hash(userId) % 100` directly across all experiments?',
        whatInterviewerExpects: '`Math.random()` flickers users between UI versions on refresh; including `experimentSalt` avoids correlating the exact same 5% cohort across every unrelated experiment (exposure bias); basis points `0..9999` allow 0.01% ramp granularity while preserving monotonicity as `threshold` scales up.',
        trapToAvoid: 'Hashing only `userId % 100` globally across all feature flags—the exact same 5% of users become the guinea pigs for EVERY risky feature simultaneously!',
        modelAnswer: 'Canary gateways avoid <code>Math.random()</code> so individual users experience consistent behavior across refreshes. Hashing <code>flagKey + ":" + userId</code> (with FNV-1a/Murmur3) into basis points <code>0..9999</code> delivers three wins: 1) sticky assignment per user, 2) independent cohort randomization per flag (using <code>flagKey</code> as salt so the same users don’t bear every experiment), and 3) monotonic expansion—as rollout rises from <code>5%</code> (<code>&lt; 500</code>) to <code>25%</code> (<code>&lt; 2500</code>), early canary users remain stably on canary without thrashing.'
      },
      beginnerGuide: `
        <h3>Rolling Out Risky API Versions Safely to 1% &rarr; 5% &rarr; 25% of Users</h3>
              <p>Shipping a brand-new pricing engine to 100% of users at once means if there is a hidden bug, 100% of customers crash! Instead, progressive <strong>Canary Rollouts</strong> expose the new v2 code to 1%, then 5%, then 25% of users while watching error rates—with an instant <strong>Kill Switch</strong> that snaps everyone back to v1 in 10 milliseconds without redeploying!</p>
              <h4>What Breaks in APIs Without It</h4>
              <ul>
                <li><strong>Session Flicker with <code>Math.random()</code>:</strong> Random per-request coin flips bounce the same trader between v1 and v2 on every click!</li>
                <li><strong>Correlated Experiment Bias:</strong> Hashing <code>userId % 100</code> without an experiment salt forces the exact same 5% of users to suffer every risky experiment at once!</li>
              </ul>
              <h4>Step-by-Step Mental Model</h4>
              <ol>
                <li><strong>Kill Switch First:</strong> If <code>config.killSwitch</code> is true, route 100% to <code>'stable'</code> immediately.</li>
                <li><strong>Authorized Overrides:</strong> Check QA/staff override headers when <code>allowOverrides</code> is enabled.</li>
                <li><strong>Deterministic FNV-1a Hashing:</strong> Hash <code>flagKey + ":" + userId</code> into basis points <code>0..9999</code>: if <code>bucketBps &lt; rolloutPercent * 100</code>, route to <code>'canary'</code>! Increasing rollout from 5% to 25% keeps every existing 5% canary user on canary monotonically!</li>
              </ol>
      `,
      mendixComparison: {
        inMendix: "Deploying a Mendix MDA package replaces the entire runtime for 100% of users simultaneously—forcing full rollback redeploys if a regression appears.",
        inFullStack: "Next.js 15 Edge Middleware and API Gateways evaluate sticky FNV-1a basis-point feature flags per request—routing 1% to v2 while preserving an instant Redis/Edge Config kill switch.",
        mentalBridge: "A sticky Canary Router lets you turn a scary all-or-nothing Mendix release into a smooth volume dial from 0% to 100% with an emergency off-switch."
      },
      realtimeExample: {
        title: "Next.js Edge Middleware Progressive Canary Router",
        scenario: "NexusTrade rolls out its v2 Order Validation Engine to 5% of traders deterministically using Edge Config flags and FNV-1a hashing.",
        code: "// middleware/canary.ts\nexport function pickOrderEngineVariant(userId: string, flag: { killSwitch: boolean; rolloutPct: number }) {\n  if (flag.killSwitch) return 'stable';\n\n  // FNV-1a 32-bit hash of flagKey:userId -> basis points 0..9999\n  const input = 'order-engine-v2:' + userId;\n  let hash = 0x811c9dc5;\n  for (let i = 0; i < input.length; i++) {\n    hash ^= input.charCodeAt(i);\n    hash = Math.imul(hash, 0x01000193);\n  }\n  const bucketBps = (hash >>> 0) % 10000;\n  return bucketBps < Math.round(flag.rolloutPct * 100) ? 'canary' : 'stable';\n}",
        walkthrough: "Because FNV-1a is deterministic and <code>order-engine-v2:</code> salts the hash, every user stays pinned to their cohort across refreshes, while raising <code>rolloutPct</code> from <code>5</code> (500 bps) to <code>25</code> (2500 bps) never kicks early canary users back to stable."
      },
      interviewQuestions: [
        {
          "targetFirms": "LaunchDarkly / Netflix / Meta",
          "question": "Why must progressive canary feature flags hash `(experimentSalt + \":\" + userId)` into a fixed `0..9999` basis-point bucket instead of using `Math.random()` or `hash(userId) % 100` directly across all experiments?",
          "whatInterviewerExpects": "`Math.random()` flickers users between UI versions on refresh; including `experimentSalt` avoids correlating the exact same 5% cohort across every unrelated experiment (exposure bias); basis points `0..9999` allow 0.01% ramp granularity while preserving monotonicity as `threshold` scales up.",
          "trapToAvoid": "Hashing only `userId % 100` globally across all feature flags—the exact same 5% of users become the guinea pigs for EVERY risky feature simultaneously!",
          "modelAnswer": "Canary gateways avoid <code>Math.random()</code> so individual users experience consistent behavior across refreshes. Hashing <code>flagKey + \":\" + userId</code> (with FNV-1a/Murmur3) into basis points <code>0..9999</code> delivers three wins: 1) sticky assignment per user, 2) independent cohort randomization per flag (using <code>flagKey</code> as salt so the same users don’t bear every experiment), and 3) monotonic expansion—as rollout rises from <code>5%</code> (<code>&lt; 500</code>) to <code>25%</code> (<code>&lt; 2500</code>), early canary users remain stably on canary without thrashing."
        },
        {
          "targetFirms": "LaunchDarkly / Netflix / Meta",
          "question": "Why do production feature-flag systems scale percentages to basis points (<code>0..9999</code>) rather than <code>0..99</code>?",
          "whatInterviewerExpects": "Allows fine-grained initial rollouts like <code>0.1%</code> (10 bps) or <code>0.5%</code> (50 bps) on massive 10M-user platforms—where 1% is already 100,000 affected users!",
          "trapToAvoid": "Saying basis points are just arbitrary—0.01% granularity is critical at internet scale.",
          "modelAnswer": "At millions of requests per minute, even a 1% canary affects tens of thousands of users. Scaling buckets to <code>0..9999</code> (basis points) lets teams test safely at <code>0.05%</code> or <code>0.25%</code> before ramping to 1%."
        },
        {
          "targetFirms": "Stripe / Vercel",
          "question": "Why must a gateway NEVER trust an unauthenticated client cookie or header to trigger a staff <code>canary</code> override in production?",
          "whatInterviewerExpects": "Anyone can send <code>x-canary: true</code> via curl to access unreleased endpoints or bypass stable paths; overrides must check cryptographic staff auth or signed internal tokens.",
          "trapToAvoid": "Leaving <code>?beta=true</code> open without checking staff/admin authorization when canary features contain unreleased logic.",
          "modelAnswer": "An unauthenticated <code>x-canary</code> header lets attackers probe unfinished features or skew metrics. Gate <code>allowOverrides</code> strictly behind verified internal SSO/JWT claims or HMAC-signed QA cookies."
        }
      ],
      problemStatement: `
        <p>Implement <code>computeCanaryTrafficSplit(ctx, config)</code> determining sticky <code>'canary'</code> vs <code>'stable'</code> routing.</p>
        <ul>
          <li><code>ctx</code>: <code>{ userId: string, overrideTarget?: 'canary'|'stable'|null }</code>.</li>
          <li><code>config</code>: <code>{ flagKey: string, rolloutPercent: number, killSwitch: boolean, allowOverrides?: boolean }</code>.</li>
          <li>Evaluate strictly:
            <ol>
              <li>If <code>config.killSwitch</code> &rarr; <code>{ variant: 'stable', bucketBps: null, reason: 'KILL_SWITCH_ACTIVE' }</code>.</li>
              <li>If <code>config.allowOverrides &amp;&amp; (ctx.overrideTarget === 'canary' || ctx.overrideTarget === 'stable')</code> &rarr; <code>{ variant: ctx.overrideTarget, bucketBps: null, reason: 'HEADER_OVERRIDE' }</code>.</li>
              <li>Compute deterministic 32-bit FNV-1a hash of <code>config.flagKey + ':' + ctx.userId</code> (<code>h = 2166136261</code>, per byte <code>h ^= charCodeAt(i); h = Math.imul(h, 16777619)</code>), then <code>bucketBps = (h &gt;&gt;&gt; 0) % 10000</code>.</li>
              <li><code>thresholdBps = Math.round(config.rolloutPercent * 100)</code>. Assign <code>variant = bucketBps &lt; thresholdBps ? 'canary' : 'stable'</code> and <code>reason: 'STICKY_HASH'</code>.</li>
            </ol>
          </li>
        </ul>
        <pre><code>// Kill switch takes precedence over overrides; FNV-1a mod 10000 keeps buckets sticky and monotonic!</code></pre>
      `,
      functionName: 'computeCanaryTrafficSplit',
      starterCode: `/**
 * Computes sticky monotonic FNV-1a canary traffic routing with kill-switch and overrides.
 * @param {{userId: string, overrideTarget?: string|null}} ctx
 * @param {{flagKey: string, rolloutPercent: number, killSwitch: boolean, allowOverrides?: boolean}} config
 * @returns {{variant: string, bucketBps: number|null, reason: string}}
 */
function computeCanaryTrafficSplit(ctx, config) {
  // Implement
}`,
      referenceSolution: `function computeCanaryTrafficSplit(ctx, config) {
  if (config.killSwitch) {
    return { variant: 'stable', bucketBps: null, reason: 'KILL_SWITCH_ACTIVE' };
  }

  if (
    config.allowOverrides &&
    (ctx.overrideTarget === 'canary' || ctx.overrideTarget === 'stable')
  ) {
    return { variant: ctx.overrideTarget, bucketBps: null, reason: 'HEADER_OVERRIDE' };
  }

  const input = config.flagKey + ':' + ctx.userId;
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  const bucketBps = (h >>> 0) % 10000;
  const thresholdBps = Math.round(config.rolloutPercent * 100);
  const variant = bucketBps < thresholdBps ? 'canary' : 'stable';

  return { variant, bucketBps, reason: 'STICKY_HASH' };
}`,
      hints: [
        'Evaluate `config.killSwitch` before header overrides so emergency rollbacks cannot be bypassed.',
        'Use `Math.imul(h, 16777619)` and `(h >>> 0) % 10000` for exact unsigned 32-bit FNV-1a basis-point bucketing.'
      ],
      tests: [
        {
          description: 'Forces 100% traffic to stable immediately when killSwitch is active even with override',
          input: [
            { userId: 'user-1', overrideTarget: 'canary' },
            { flagKey: 'order-v2', rolloutPercent: 50, killSwitch: true, allowOverrides: true }
          ],
          expected: { variant: 'stable', bucketBps: null, reason: 'KILL_SWITCH_ACTIVE' }
        },
        {
          description: 'Honors explicit QA override when killSwitch is off and allowOverrides enabled',
          input: [
            { userId: 'qa-user', overrideTarget: 'canary' },
            { flagKey: 'order-v2', rolloutPercent: 0, killSwitch: false, allowOverrides: true }
          ],
          expected: { variant: 'canary', bucketBps: null, reason: 'HEADER_OVERRIDE' }
        },
        {
          description: 'Routes user deterministically into FNV-1a basis-point bucket at 100% vs 0%',
          input: [
            { userId: 'trader-42' },
            { flagKey: 'order-v2', rolloutPercent: 100, killSwitch: false, allowOverrides: false }
          ],
          expected: { variant: 'canary', bucketBps: 5609, reason: 'STICKY_HASH' }
        }
      ]
    },
    {
      id: 'api-42',
      title: 'W3C OpenTelemetry traceparent Parser & Critical Path Analyzer',
      tier: 'Tier 5: Distributed Idempotency & Sagas',
      difficulty: 'Expert',
      xp: 250,
      conceptExplanation: `
        <p>When a NexusTrade checkout request spans Next.js Edge -> Order API -> Risk Engine -> Exchange Adapter -> PostgreSQL, debugging p99 tail latency spikes is impossible without <strong>OpenTelemetry Distributed Tracing</strong> compliant with the W3C <code>traceparent</code> standard!</p>
        <h4>W3C Trace Context Wire Spec</h4>
        <ul>
          <li>Header format: <code>00-&lt;32-hex traceId&gt;-&lt;16-hex parentSpanId&gt;-&lt;2-hex traceFlags&gt;</code> (reject all-zero traceId/spanId or non-hex!).</li>
          <li><strong>Critical Path Analysis:</strong> Sum-of-all-spans misleads when DB + Redis run in parallel! Tracing actual parent->child timelines surfaces the <strong>deepest / slowest end-time chain</strong> driving real user latency AND flags <code>orphanSpanIds</code> missing parent linkage!</li>
        </ul>
      `,
      mendixRosetta: {
        title: 'Mendix Equivalent: Microflow Trace Logs vs W3C OpenTelemetry Distributed Spans',
        explanation: 'Mendix logs pinpoint microflow duration inside a single runtime JVM. Distributed OTel traceparent headers stitch Node, Next.js, Kafka, and PostgreSQL spans into one flamegraph revealing exact cross-service critical paths.'
      },
      interviewQuestion: {
        targetFirms: 'Datadog / Honeycomb / Google',
        question: 'Explain the W3C `traceparent` header structure, how Context Propagation breaks across Node callbacks/Kafka queues, and what Tail-Based Sampling solves.',
        whatInterviewerExpects: '`00-traceId(32hex)-parentId(16hex)-flags(2hex)`; async gaps or message queues drop `AsyncLocalStorage` context unless headers are manually injected/extracted into Kafka metadata; Tail-Based Sampling waits until the trace ends to keep 100% of error/high-latency traces instead of blindly dropping 99% up front.',
        trapToAvoid: 'Assuming OTel instruments custom in-memory worker queues or Kafka headers automatically without explicitly running `propagation.inject()` / `propagation.extract()`!',
        modelAnswer: 'The W3C <code>traceparent</code> header carries version (<code>00</code>), 128-bit hex <code>traceId</code>, 64-bit hex <code>parentSpanId</code>, and sampling bitflags. Inside Node.js, OpenTelemetry relies on <code>AsyncLocalStorage</code>—which automatically bridges <code>async/await</code>, yet breaks across custom batch queues or Kafka brokers unless you explicitly serialize <code>traceparent</code> into message headers and extract it in the worker. To control trace storage cost without losing bugs, use <strong>Tail-Based Sampling</strong> at the OTel Collector to retain 100% of 5xx errors and p99 slow traces while sampling healthy fast traffic down to 1%.'
      },
      beginnerGuide: `
        <h3>Tracing Requests Across Microservices with W3C <code>traceparent</code></h3>
              <p>When a trader’s order takes 2.4 seconds across Next.js Edge &rarr; Order API &rarr; Risk Engine &rarr; Exchange Adapter &rarr; PostgreSQL, looking at isolated server logs tells you nothing about <em>where</em> those 2.4 seconds went! <strong>OpenTelemetry Distributed Tracing</strong> passes a tiny standardized HTTP header called <strong><code>traceparent</code></strong> across every service hop so Datadog/Jaeger draws one complete waterfall timeline!</p>
              <h4>What Breaks in APIs Without It</h4>
              <ul>
                <li><strong>Misleading Total Span Sums:</strong> Adding up individual span durations says "3,000ms" when Redis (200ms) and Postgres (400ms) ran in parallel—only the deepest end-time path reveals real user latency!</li>
                <li><strong>Broken Context Across Kafka/Queues:</strong> Forgetting to inject/extract <code>traceparent</code> into message headers creates disconnected orphan spans!</li>
              </ul>
              <h4>Step-by-Step Mental Model</h4>
              <ol>
                <li>Parse and validate strict W3C header format: <code>00-&lt;32-hex traceId&gt;-&lt;16-hex parentSpanId&gt;-&lt;2-hex flags&gt;</code> (reject all-zero IDs!).</li>
                <li>Check whether the sampled bitflag (<code>flags &amp; 1</code>) is enabled.</li>
                <li>Walk spans to compute total end-to-end wall-clock duration (<code>max(endMs) - min(startMs)</code>), find the slowest leaf/critical bottleneck span, and detect any <code>orphanSpanIds</code> whose parent is missing!</li>
              </ol>
      `,
      mendixComparison: {
        inMendix: "Mendix runtime logs measure Microflow duration inside a single JVM server, losing visibility the moment a Consumed REST call crosses into external microservices.",
        inFullStack: "Next.js 15 + Node.js APIs instrument OpenTelemetry <code>traceparent</code> propagation automatically across <code>fetch()</code> and explicitly across Kafka/BullMQ headers—linking browser, Edge, Node, and Postgres into one flamegraph.",
        mentalBridge: "W3C <code>traceparent</code> is the universal passport stamped on every HTTP call and Kafka message so all microservices write into one shared timeline."
      },
      realtimeExample: {
        title: "Injecting & Extracting W3C traceparent Across Next.js & Kafka",
        scenario: "NexusTrade propagates OpenTelemetry trace context seamlessly from Next.js Route Handlers into Kafka order events so async Risk Engine consumers appear inside the same trace flamegraph.",
        code: "// lib/telemetry/otel-bridge.ts\nimport { context, propagation, trace } from '@opentelemetry/api';\n\nexport function buildKafkaHeadersWithTrace() {\n  const carrier: Record<string, string> = {};\n  // Injects active AsyncLocalStorage span as 'traceparent': '00-<32hex>-<16hex>-01'\n  propagation.inject(context.active(), carrier);\n  return carrier;\n}\n\nexport function runWithExtractedTrace(kafkaHeaders: Record<string, string>, fn: () => Promise<void>) {\n  const parentCtx = propagation.extract(context.active(), kafkaHeaders);\n  const tracer = trace.getTracer('nexustrade-risk-consumer');\n  return context.with(parentCtx, () =>\n    tracer.startActiveSpan('risk.evaluate', async (span) => {\n      try { await fn(); } finally { span.end(); }\n    })\n  );\n}",
        walkthrough: "<code>propagation.inject()</code> serializes the active trace into Kafka message headers, and <code>propagation.extract()</code> restores the parent link inside the consumer worker so zero orphan spans break the trace."
      },
      interviewQuestions: [
        {
          "targetFirms": "Datadog / Honeycomb / Google",
          "question": "Explain the W3C `traceparent` header structure, how Context Propagation breaks across Node callbacks/Kafka queues, and what Tail-Based Sampling solves.",
          "whatInterviewerExpects": "`00-traceId(32hex)-parentId(16hex)-flags(2hex)`; async gaps or message queues drop `AsyncLocalStorage` context unless headers are manually injected/extracted into Kafka metadata; Tail-Based Sampling waits until the trace ends to keep 100% of error/high-latency traces instead of blindly dropping 99% up front.",
          "trapToAvoid": "Assuming OTel instruments custom in-memory worker queues or Kafka headers automatically without explicitly running `propagation.inject()` / `propagation.extract()`!",
          "modelAnswer": "The W3C <code>traceparent</code> header carries version (<code>00</code>), 128-bit hex <code>traceId</code>, 64-bit hex <code>parentSpanId</code>, and sampling bitflags. Inside Node.js, OpenTelemetry relies on <code>AsyncLocalStorage</code>—which automatically bridges <code>async/await</code>, yet breaks across custom batch queues or Kafka brokers unless you explicitly serialize <code>traceparent</code> into message headers and extract it in the worker. To control trace storage cost without losing bugs, use <strong>Tail-Based Sampling</strong> at the OTel Collector to retain 100% of 5xx errors and p99 slow traces while sampling healthy fast traffic down to 1%."
        },
        {
          "targetFirms": "Datadog / Honeycomb / Google",
          "question": "Compare Head-Based Sampling vs Tail-Based Sampling in OpenTelemetry—why do teams switch to Tail-Based Sampling as traffic scales?",
          "whatInterviewerExpects": "Head-based sampling decides at the ingress hop (keeping e.g. 1% randomly—meaning you drop 99% of rare 500 errors and p99 slow spikes!). Tail-based sampling buffers spans briefly at the OTel Collector until the trace ends, keeping 100% of errors and slow traces while sampling healthy fast traffic.",
          "trapToAvoid": "Saying head-based sampling guarantees capturing all 500 errors.",
          "modelAnswer": "Head-based sampling flips a coin at the start of a request, blindly throwing away 99% of traces before knowing whether a downstream microservice threw a 500 or stalled for 4 seconds. Tail-based sampling holds traces in the collector until completion so you retain 100% of errors and high-latency anomalies while discarding redundant healthy 200ms traces."
        },
        {
          "targetFirms": "Cloudflare / Uber",
          "question": "Why must an ingress API gateway validate or sanitize incoming <code>traceparent</code> headers from untrusted public internet browsers?",
          "whatInterviewerExpects": "Attackers can forge malformed IDs, force <code>sampled=01</code> flags on 100% of malicious traffic to flood your tracing bill (sampling amplification DoS), or inject fake parent IDs.",
          "trapToAvoid": "Blindly trusting public browser <code>flags=01</code> sampling bits for backend billing!",
          "modelAnswer": "Public clients can abuse <code>traceparent</code> by setting the sampled flag <code>01</code> on millions of requests to spike your observability bill, or submitting non-standard values. Gateways validate strict W3C regex syntax, strip untrusted sampling overrides at the public edge, and apply server-controlled sampling policies."
        }
      ],
      problemStatement: `
        <p>Implement <code>traceOpenTelemetrySpans(traceparentHeader, spans)</code> validating W3C <code>traceparent</code> and computing critical span metrics.</p>
        <ul>
          <li>Validate <code>traceparentHeader</code> against strict W3C regex <code>/^00-([0-9a-f]{32})-([0-9a-f]{16})-([0-9a-f]{2})$/</code> (must NOT be all zeros for traceId or spanId!). If invalid &rarr; return <code>{ validHeader: false, traceId: null, incomingParentSpanId: null, sampled: false, criticalPathSpanIds: [], orphanSpanIds: [] }</code>.</li>
          <li>Extract <code>sampled = (parseInt(flagsHex, 16) &amp; 1) === 1</code>.</li>
          <li><code>spans</code>: array of <code>{ spanId: string, parentSpanId: string|null, startMs: number, endMs: number }</code> representing spans inside this trace.</li>
          <li>Identify <code>orphanSpanIds</code>: any span whose <code>parentSpanId</code> is non-null AND equals NEITHER <code>incomingParentSpanId</code> NOR any <code>span.spanId</code> in <code>spans</code>.</li>
          <li>Compute the <strong>critical path</strong> (root-to-leaf path from spans whose <code>parentSpanId === incomingParentSpanId || parentSpanId === null</code> maximizing total accumulated duration <code>endMs - startMs</code>; track ties deterministically via first-seen): return <code>criticalPathSpanIds</code>.</li>
          <li>Return <code>{ validHeader: true, traceId, incomingParentSpanId, sampled, criticalPathSpanIds, orphanSpanIds }</code>.</li>
        </ul>
        <pre><code>// Parses 00-traceId-parentSpanId-01, computes longest duration span chain, flags broken parent links!</code></pre>
      `,
      functionName: 'traceOpenTelemetrySpans',
      starterCode: `/**
 * Validates W3C traceparent headers, identifies broken span links, and finds the critical path.
 * @param {string} traceparentHeader
 * @param {Array<{spanId: string, parentSpanId: string|null, startMs: number, endMs: number}>} spans
 * @returns {{validHeader: boolean, traceId: string|null, incomingParentSpanId: string|null, sampled: boolean, criticalPathSpanIds: string[], orphanSpanIds: string[]}}
 */
function traceOpenTelemetrySpans(traceparentHeader, spans) {
  // Implement
}`,
      referenceSolution: `function traceOpenTelemetrySpans(traceparentHeader, spans) {
  const m = typeof traceparentHeader === 'string'
    ? traceparentHeader.match(/^00-([0-9a-f]{32})-([0-9a-f]{16})-([0-9a-f]{2})$/)
    : null;

  if (
    !m ||
    m[1] === '00000000000000000000000000000000' ||
    m[2] === '0000000000000000'
  ) {
    return {
      validHeader: false,
      traceId: null,
      incomingParentSpanId: null,
      sampled: false,
      criticalPathSpanIds: [],
      orphanSpanIds: []
    };
  }

  const traceId = m[1];
  const incomingParentSpanId = m[2];
  const sampled = (parseInt(m[3], 16) & 1) === 1;

  const spanMap = {};
  const childrenMap = {};
  for (let i = 0; i < spans.length; i++) {
    spanMap[spans[i].spanId] = spans[i];
    childrenMap[spans[i].spanId] = [];
  }

  const roots = [];
  const orphanSpanIds = [];
  for (let i = 0; i < spans.length; i++) {
    const s = spans[i];
    if (s.parentSpanId === null || s.parentSpanId === incomingParentSpanId) {
      roots.push(s);
    } else if (spanMap[s.parentSpanId]) {
      childrenMap[s.parentSpanId].push(s);
    } else {
      orphanSpanIds.push(s.spanId);
    }
  }

  function bestChain(node) {
    const own = Math.max(0, node.endMs - node.startMs);
    const kids = childrenMap[node.spanId] || [];
    if (kids.length === 0) {
      return { total: own, path: [node.spanId] };
    }
    let bestKid = { total: -1, path: [] };
    for (let i = 0; i < kids.length; i++) {
      const res = bestChain(kids[i]);
      if (res.total > bestKid.total) {
        bestKid = res;
      }
    }
    return {
      total: own + bestKid.total,
      path: [node.spanId].concat(bestKid.path)
    };
  }

  let overallBest = { total: -1, path: [] };
  for (let i = 0; i < roots.length; i++) {
    const candidate = bestChain(roots[i]);
    if (candidate.total > overallBest.total) {
      overallBest = candidate;
    }
  }

  return {
    validHeader: true,
    traceId,
    incomingParentSpanId,
    sampled,
    criticalPathSpanIds: overallBest.path,
    orphanSpanIds
  };
}`,
      hints: [
        'Reject all-zero 32-hex `traceId` or 16-hex `parentSpanId` per the W3C Trace Context specification.',
        'Treat spans whose non-null `parentSpanId` matches neither `incomingParentSpanId` nor another span in `spans` as `orphanSpanIds`.'
      ],
      tests: [
        {
          description: 'Parses W3C traceparent, identifies slowest root->child critical path, and skips fast branch',
          input: [
            '00-4bf92f3577b34da6a3ce929d0e0e4736-00f067aa0ba902b7-01',
            [
              { spanId: 'api', parentSpanId: '00f067aa0ba902b7', startMs: 0, endMs: 10 },
              { spanId: 'redis', parentSpanId: 'api', startMs: 10, endMs: 15 },
              { spanId: 'postgres', parentSpanId: 'api', startMs: 15, endMs: 95 }
            ]
          ],
          expected: {
            validHeader: true,
            traceId: '4bf92f3577b34da6a3ce929d0e0e4736',
            incomingParentSpanId: '00f067aa0ba902b7',
            sampled: true,
            criticalPathSpanIds: ['api', 'postgres'],
            orphanSpanIds: []
          }
        },
        {
          description: 'Detects orphan spans caused by broken AsyncLocalStorage propagation',
          input: [
            '00-4bf92f3577b34da6a3ce929d0e0e4736-00f067aa0ba902b7-00',
            [
              { spanId: 'api', parentSpanId: '00f067aa0ba902b7', startMs: 0, endMs: 20 },
              { spanId: 'detachedJob', parentSpanId: 'missing-parent', startMs: 5, endMs: 50 }
            ]
          ],
          expected: {
            validHeader: true,
            traceId: '4bf92f3577b34da6a3ce929d0e0e4736',
            incomingParentSpanId: '00f067aa0ba902b7',
            sampled: false,
            criticalPathSpanIds: ['api'],
            orphanSpanIds: ['detachedJob']
          }
        },
        {
          description: 'Rejects all-zero invalid W3C traceparent header cleanly',
          input: [
            '00-00000000000000000000000000000000-00f067aa0ba902b7-01',
            []
          ],
          expected: {
            validHeader: false,
            traceId: null,
            incomingParentSpanId: null,
            sampled: false,
            criticalPathSpanIds: [],
            orphanSpanIds: []
          }
        }
      ]
    },
    {
      id: 'api-43',
      title: 'Multi-Tenant Noisy-Neighbor Isolation (Weighted Fair Queue)',
      tier: 'Tier 5: Distributed Idempotency & Sagas',
      difficulty: 'Expert',
      xp: 250,
      conceptExplanation: `
        <p>In a multi-tenant B2B API, Tenant A runs an accidental CSV-import script blasting 10,000 concurrent requests into a single shared FIFO worker queue. Without tenant isolation, Tenant B and Tenant C suffer 30-second queueing delays even when they only send 2 requests/minute—the <strong>Noisy-Neighbor Anti-Pattern</strong>!</p>
        <h4>Per-Tenant Cap + Weighted Fair Scheduling</h4>
        <ul>
          <li><strong>Admit Phase:</strong> Enforce <code>maxPendingPerTenant</code> so an abusive tenant’s overflow fails fast with <code>429 Tenant Queue Saturated</code> while clean tenants never stall!</li>
          <li><strong>Dispatch Phase (Weighted Round-Robin):</strong> Drain up to <code>workerSlots</code> across active tenant sub-queues proportionally by tenant <code>weight</code> (e.g. Enterprise weight 2 gets 2 slots per cycle vs Free weight 1) so no tenant monopolizes the cluster!</li>
        </ul>
      `,
      mendixRosetta: {
        title: 'Mendix Equivalent: Shared Single Mendix Task Queue vs Multi-Tenant Fair Queuing',
        explanation: 'Dumping every customer batch job into one FIFO queue lets one tenant freeze another tenant’s real-time UI work. Partitioning queues per tenant with admission caps and Weighted Round-Robin scheduling protects SLA predictability.'
      },
      interviewQuestion: {
        targetFirms: 'Shopify / Slack / Cloudflare',
        question: 'How do you eliminate the Noisy-Neighbor problem in a multi-tenant Node.js API and background job worker cluster?',
        whatInterviewerExpects: 'Per-tenant concurrency/rate caps (`429`), separate per-tenant virtual queues drained via Weighted Round-Robin or Deficit Round Robin instead of one shared FIFO queue, and bulkhead DB connection pools or isolated compute pods for whales.',
        trapToAvoid: 'Saying global rate limiting (e.g. 5000 req/s cluster-wide) protects other tenants—one rogue tenant consuming 5000 req/s still starves everyone else!',
        modelAnswer: 'A single FIFO queue collapses fairness immediately whenever one tenant bursts. Replace it with <strong>per-tenant sub-queues + Weighted Fair Queuing (WFQ)</strong>: first cap each tenant’s pending/in-flight depth via admission shedding (<code>429</code> with tenant-scoped Retry-After) so Tenant A cannot consume shared worker memory, then dispatch available cluster worker slots in weighted round-robin rounds across active tenants—ensuring small healthy tenants always see bounded sub-second latency regardless of Tenant A’s storm.'
      },
      beginnerGuide: `
        <h3>Stopping One Tenant from Starving Everyone Else (Noisy Neighbor)</h3>
              <p>In a multi-tenant B2B API, Tenant A runs a buggy CSV import script blasting 5,000 jobs into your single shared worker queue. Meanwhile, Tenant B sends just 2 urgent trade approvals—and waits 45 seconds stuck behind Tenant A’s 5,000 jobs! That classic multi-tenant failure is the <strong>Noisy-Neighbor Anti-Pattern</strong>.</p>
              <h4>What Breaks in APIs Without It</h4>
              <ul>
                <li><strong>Global FIFO Queue Collapse:</strong> One tenant’s burst freezes real-time responsiveness for every innocent customer on the platform.</li>
                <li><strong>Useless Global Rate Caps:</strong> Capping the whole cluster at 5,000 req/s still lets one rogue tenant eat all 5,000 slots!</li>
              </ul>
              <h4>Step-by-Step Mental Model</h4>
              <ol>
                <li><strong>Admission Phase (Per-Tenant Queues):</strong> Place incoming jobs into separate queues per tenant. If a tenant’s queue hits <code>maxPendingPerTenant</code>, shed excess jobs immediately with <code>429</code> without hurting peers!</li>
                <li><strong>Dispatch Phase (Weighted Fair Round-Robin):</strong> Drain available worker slots by cycling through active tenants and granting up to <code>weight</code> slots per round (e.g. Enterprise weight 2 gets 2 slots while Starter weight 1 gets 1 slot).</li>
              </ol>
      `,
      mendixComparison: {
        inMendix: "A single shared Mendix Task Queue drains background microflows FIFO—meaning one tenant’s 10,000-row import blocks another tenant’s 1-second notification task.",
        inFullStack: "In Node.js/Redis workers (or BullMQ Pro groups), partitioning virtual queues per tenant with per-tenant admission caps and Weighted Round-Robin draining guarantees sub-second isolation for every healthy customer.",
        mentalBridge: "Weighted Fair Queuing replaces one crowded single grocery checkout line with dedicated express lanes per tenant so one giant cart never blocks everyone else."
      },
      realtimeExample: {
        title: "Per-Tenant Admission Cap & Weighted Fair Dispatcher in Node Worker",
        scenario: "NexusTrade isolates institutional tenants from noisy-neighbor burst scripts using per-tenant Redis queues capped at 100 pending tasks and drained via Weighted Fair Round-Robin.",
        code: "// lib/queue/wfq-scheduler.ts\nexport function drainFairBatch(\n  tenantQueues: Map<string, any[]>,\n  weights: Record<string, number>,\n  workerSlots: number\n) {\n  const dispatched: any[] = [];\n  const tenants = [...tenantQueues.keys()];\n  let progress = true;\n\n  while (dispatched.length < workerSlots && progress) {\n    progress = false;\n    for (const t of tenants) {\n      const q = tenantQueues.get(t)!;\n      const quota = weights[t] ?? 1;\n      for (let k = 0; k < quota && q.length > 0 && dispatched.length < workerSlots; k++) {\n        dispatched.push(q.shift());\n        progress = true;\n      }\n    }\n  }\n  return dispatched;\n}",
        walkthrough: "Even if Tenant A has 100 queued jobs and Tenant B has only 2, Tenant B’s 2 jobs always drain in the very first round-robin cycle rather than waiting behind Tenant A’s backlog."
      },
      interviewQuestions: [
        {
          "targetFirms": "Shopify / Slack / Cloudflare",
          "question": "How do you eliminate the Noisy-Neighbor problem in a multi-tenant Node.js API and background job worker cluster?",
          "whatInterviewerExpects": "Per-tenant concurrency/rate caps (`429`), separate per-tenant virtual queues drained via Weighted Round-Robin or Deficit Round Robin instead of one shared FIFO queue, and bulkhead DB connection pools or isolated compute pods for whales.",
          "trapToAvoid": "Saying global rate limiting (e.g. 5000 req/s cluster-wide) protects other tenants—one rogue tenant consuming 5000 req/s still starves everyone else!",
          "modelAnswer": "A single FIFO queue collapses fairness immediately whenever one tenant bursts. Replace it with <strong>per-tenant sub-queues + Weighted Fair Queuing (WFQ)</strong>: first cap each tenant’s pending/in-flight depth via admission shedding (<code>429</code> with tenant-scoped Retry-After) so Tenant A cannot consume shared worker memory, then dispatch available cluster worker slots in weighted round-robin rounds across active tenants—ensuring small healthy tenants always see bounded sub-second latency regardless of Tenant A’s storm."
        },
        {
          "targetFirms": "Shopify / Slack / Cloudflare",
          "question": "Even if your Node.js worker queue uses Weighted Fair Queuing, how can Tenant A STILL cause a Noisy-Neighbor outage inside PostgreSQL?",
          "whatInterviewerExpects": "If Tenant A’s dispatched jobs run slow multi-second SQL queries or lock shared PostgreSQL connection pools/CPU, those workers stay occupied longer—requiring statement timeouts, per-tenant concurrency caps, or Deficit Round Robin (DRR) accounting for execution cost!",
          "trapToAvoid": "Assuming request count fairness alone protects database pools when query costs vary 100x!",
          "modelAnswer": "Counting requests isn’t enough if Tenant A sends 10-second heavy analytics queries while Tenant B sends 5ms lookups—Tenant A’s jobs still tie up all worker concurrency and DB connections. Pair WFQ with strict PostgreSQL <code>statement_timeout</code>, per-tenant active concurrency limits, and Deficit Round Robin or dedicated worker pools for heavy whales."
        },
        {
          "targetFirms": "Stripe / Amazon",
          "question": "What is \"Shuffle Sharding\" and how does AWS/Stripe use it to achieve ultra-high tenant isolation without giving every customer dedicated servers?",
          "whatInterviewerExpects": "Assigning each tenant a virtual shard subset (e.g. 2 out of 16 workers randomly); a noisy/poison-pill tenant only impacts its 2 shards, leaving the probability of colliding on BOTH shards with another tenant tiny!",
          "trapToAvoid": "Confusing Shuffle Sharding with dedicated single-tenant silos.",
          "modelAnswer": "Shuffle Sharding assigns each customer a unique small subset of workers (say 2 out of 16). Even if a rogue tenant crashes both of its workers, any other tenant sharing 1 worker still has a healthy second worker—giving near-silo isolation at shared multi-tenant cost."
        }
      ],
      problemStatement: `
        <p>Implement <code>protectTenantQuotaIsolation(incoming, tenantWeights, maxPendingPerTenant, dispatchSlots)</code> using per-tenant caps and Weighted Fair Round-Robin dispatch.</p>
        <ul>
          <li><code>incoming</code>: ordered array of <code>{ id: string, tenant: string }</code>.</li>
          <li>Admission step: maintain queue per tenant. If a tenant already has <code>maxPendingPerTenant</code> queued requests, reject additional requests for that tenant into <code>shed429Ids</code>! Otherwise enqueue cleanly.</li>
          <li>Dispatch step: iterate rounds across distinct admitted tenants in order of their first appearance, up to <code>dispatchSlots</code> total items dispatched: in each pass, give tenant <code>t</code> up to <code>tenantWeights[t] || 1</code> items (stopping immediately once <code>dispatchedIds.length === dispatchSlots</code>). Stop when <code>dispatchSlots</code> filled or all queues empty.</li>
          <li>Return <code>{ dispatchedIds, queuedRemainingIds, shed429Ids }</code> (<code>queuedRemainingIds</code> listed in FIFO tenant-queue order matching round order).</li>
        </ul>
        <pre><code>// Tenant A sends 4 requests (cap 3, weight 1); Tenant B sends 1 request (weight 1); slots=2
// => A's 4th sheds (429), dispatch gives A-1 AND B-1 fairly instead of A-1, A-2!</code></pre>
      `,
      functionName: 'protectTenantQuotaIsolation',
      starterCode: `/**
 * Protects multi-tenant API fairness via per-tenant admission caps and weighted round-robin dispatch.
 * @param {Array<{id: string, tenant: string}>} incoming
 * @param {Record<string, number>} tenantWeights
 * @param {number} maxPendingPerTenant
 * @param {number} dispatchSlots
 * @returns {{dispatchedIds: string[], queuedRemainingIds: string[], shed429Ids: string[]}}
 */
function protectTenantQuotaIsolation(incoming, tenantWeights, maxPendingPerTenant, dispatchSlots) {
  // Implement
}`,
      referenceSolution: `function protectTenantQuotaIsolation(incoming, tenantWeights, maxPendingPerTenant, dispatchSlots) {
  const queues = {};
  const tenantOrder = [];
  const shed429Ids = [];

  for (let i = 0; i < incoming.length; i++) {
    const req = incoming[i];
    if (!queues[req.tenant]) {
      queues[req.tenant] = [];
      tenantOrder.push(req.tenant);
    }
    if (queues[req.tenant].length >= maxPendingPerTenant) {
      shed429Ids.push(req.id);
    } else {
      queues[req.tenant].push(req.id);
    }
  }

  const dispatchedIds = [];
  let madeProgress = true;
  while (dispatchedIds.length < dispatchSlots && madeProgress) {
    madeProgress = false;
    for (let tIdx = 0; tIdx < tenantOrder.length; tIdx++) {
      if (dispatchedIds.length >= dispatchSlots) break;
      const tenant = tenantOrder[tIdx];
      const q = queues[tenant];
      const weight = (tenantWeights && tenantWeights[tenant]) || 1;
      for (let w = 0; w < weight; w++) {
        if (dispatchedIds.length >= dispatchSlots || q.length === 0) break;
        dispatchedIds.push(q.shift());
        madeProgress = true;
      }
    }
  }

  const queuedRemainingIds = [];
  for (let tIdx = 0; tIdx < tenantOrder.length; tIdx++) {
    const q = queues[tenantOrder[tIdx]];
    for (let j = 0; j < q.length; j++) {
      queuedRemainingIds.push(q[j]);
    }
  }

  return { dispatchedIds, queuedRemainingIds, shed429Ids };
}`,
      hints: [
        'Track per-tenant pending queue length during admission so excess noisy-neighbor requests immediately go to `shed429Ids`.',
        'Drain up to `tenantWeights[tenant] || 1` items per tenant per round so small tenants make guaranteed progress alongside heavy bursts.'
      ],
      tests: [
        {
          description: 'Sheds noisy tenant burst past maxPendingPerTenant and schedules fairly with Tenant B',
          input: [
            [
              { id: 'a1', tenant: 'A' },
              { id: 'a2', tenant: 'A' },
              { id: 'a3', tenant: 'A' },
              { id: 'a4', tenant: 'A' },
              { id: 'b1', tenant: 'B' }
            ],
            { A: 1, B: 1 },
            3,
            2
          ],
          expected: {
            dispatchedIds: ['a1', 'b1'],
            queuedRemainingIds: ['a2', 'a3'],
            shed429Ids: ['a4']
          }
        },
        {
          description: 'Honors Enterprise weight=2 vs Free weight=1 during multi-slot dispatch',
          input: [
            [
              { id: 'ent1', tenant: 'ENT' },
              { id: 'ent2', tenant: 'ENT' },
              { id: 'ent3', tenant: 'ENT' },
              { id: 'free1', tenant: 'FREE' }
            ],
            { ENT: 2, FREE: 1 },
            5,
            3
          ],
          expected: {
            dispatchedIds: ['ent1', 'ent2', 'free1'],
            queuedRemainingIds: ['ent3'],
            shed429Ids: []
          }
        },
        {
          description: 'Sheds all requests safely when maxPendingPerTenant is 0',
          input: [[{ id: 'x', tenant: 'A' }], {}, 0, 5],
          expected: { dispatchedIds: [], queuedRemainingIds: [], shed429Ids: ['x'] }
        }
      ]
    },
    {
      id: 'api-44',
      title: 'Zero-Trust JWT / JWKS Gateway Verifier & alg:none Defense',
      tier: 'Tier 6: Architect NexusTrade Engine',
      difficulty: 'Expert',
      xp: 300,
      conceptExplanation: `
        <p>Trusting unverified <code>jwt.decode()</code> or failing to whitelist signing algorithms opens infamous Zero-Auth exploits like the <strong><code>alg: "none"</code> bypass</strong> and <strong>RS256-to-HS256 key confusion attack</strong>! Enterprise API gateways enforce deterministic Zero-Trust verification on EVERY hop!</p>
        <h4>Five Non-Negotiable JWT Gateway Checks</h4>
        <ul>
          <li><strong>1. Strict Algorithm Allowlist:</strong> Reject <code>alg === "none"</code> or unexpected algorithms outside <code>policy.allowedAlgs</code> (e.g. <code>['RS256', 'EdDSA']</code>) BEFORE signature lookup!</li>
          <li><strong>2. Active JWKS <code>kid</code> Resolution:</strong> Reject unknown or rotated-out <code>kid</code> values cleanly so key rotation works seamlessly.</li>
          <li><strong>3. Issuer &amp; Audience Binding:</strong> Verify <code>iss</code> and <code>aud</code> prevent tokens minted for Service X from replaying against NexusTrade!</li>
          <li><strong>4. Clock-Skewed <code>nbf</code> / <code>exp</code> Window + JTI Revocation:</strong> Honor narrow <code>clockSkewSec</code> while denying logged-out <code>jti</code> entries!</li>
        </ul>
      `,
      mendixRosetta: {
        title: 'Mendix Equivalent: OIDC SSO Module Token Check vs Stateless Zero-Trust JWKS Gateway',
        explanation: 'Mendix relies on built-in session cookies after OIDC callback. Stateless Next.js / API Gateway hops re-verify asymmetric RS256/EdDSA JWTs via JWKS kid lookup, strict algorithm allowlists, issuer/audience binding, and JTI revocation caches.'
      },
      interviewQuestion: {
        targetFirms: 'Auth0 / Okta / Cloudflare',
        question: 'Explain the JWT `alg: none` and RS256-to-HS256 asymmetric key-confusion attacks, plus how you support instant session logout with stateless JWTs.',
        whatInterviewerExpects: 'Server unconditionally trusts header `alg` without pinning allowed algorithms (`alg: none` strips signature check; HS256 uses public RSA key bytes as shared HMAC secret!); instant revocation pairs short-lived access tokens (<15m) with Redis JTI blocklist or revocable refresh tokens.',
        trapToAvoid: 'Saying "JWTs can never be revoked"—short TTL (5–15m) + lightweight JTI blocklist in Redis gives immediate emergency revocation without querying Postgres per API call!',
        modelAnswer: 'Two classic JWT vulnerabilities occur when libraries obey the untrusted header <code>alg</code> blindly: setting <code>"alg": "none"</code> bypasses signature verification, while switching <code>"RS256"</code> to <code>"HS256"</code> tricks servers into HMAC-verifying with the publicly downloadable RSA public key! Fix both by pinning an explicit server-side allowlist (<code>algorithms: ["RS256", "EdDSA"]</code>), resolving active JWKS <code>kid</code>s, verifying <code>iss</code>/<code>aud</code>/<code>nbf</code>/<code>exp</code> with tight skew leeway, and checking a short-TTL Redis <code>jti</code> revocation list for instant session kill.'
      },
      beginnerGuide: `
        <h3>Zero-Trust JWT Verification &amp; Stopping Classic Token Attacks</h3>
              <p>Many developers verify JWTs by calling <code>jwt.decode()</code> (which doesn’t check signatures at all!) or trusting the JWT header’s <code>alg</code> field blindly. That opens two notorious exploits: sending <code>"alg": "none"</code> with an empty signature to impersonate any Admin, OR switching <code>RS256</code> to <code>HS256</code> so the server accidentally HMAC-verifies using its <em>publicly downloadable</em> RSA key! Zero-Trust gateways never trust token headers without strict server-side rules.</p>
              <h4>What Breaks in APIs Without It</h4>
              <ul>
                <li><strong><code>alg: "none"</code> &amp; Key-Confusion Forgery:</strong> Attackers mint arbitrary Admin JWTs from thin air if allowed algorithms aren’t pinned!</li>
                <li><strong>Stolen Logged-Out Tokens Staying Active:</strong> Without checking a lightweight <code>jti</code> revocation blocklist, logged-out sessions stay valid until expiration!</li>
              </ul>
              <h4>Step-by-Step Mental Model</h4>
              <ol>
                <li>Pin allowed algorithms on the server (<code>RS256</code> / <code>EdDSA</code>)—reject <code>none</code> or unlisted algs immediately!</li>
                <li>Look up active public key by <code>kid</code> in JWKS (supporting seamless key rotation).</li>
                <li>Verify cryptographic signature, then enforce exact <code>iss</code>, <code>aud</code>, <code>nbf</code>/<code>exp</code> (within tight clock skew), and check <code>jti</code> against the Redis revocation list!</li>
              </ol>
      `,
      mendixComparison: {
        inMendix: "Mendix OIDC SSO converts the external IdP login into a stateful Mendix server session cookie checked on each request.",
        inFullStack: "Stateless Next.js Edge/API Gateways verify asymmetric JWTs locally via cached JWKS public keys, strict algorithm allowlists, issuer/audience pinning, and a tiny Redis <code>jti</code> revocation check for instant logout.",
        mentalBridge: "Zero-Trust JWKS verification lets every decoupled API pod authenticate callers in microseconds without calling the central auth database on every request."
      },
      realtimeExample: {
        title: "Hardened JOSE JWKS Verifier with Algorithm Pinning & JTI Blocklist",
        scenario: "NexusTrade verifies incoming Bearer JWTs with jose’s jwtVerify pinned strictly to RS256/EdDSA, validating issuer/audience and checking Redis for revoked JTIs.",
        code: "// lib/auth/verify-jwt.ts\nimport { createRemoteJWKSet, jwtVerify } from 'jose';\n\nconst JWKS = createRemoteJWKSet(new URL('https://auth.nexustrade.com/.well-known/jwks.json'));\n\nexport async function verifyGatewayJwt(token: string, redis: any) {\n  const { payload } = await jwtVerify(token, JWKS, {\n    algorithms: ['RS256', 'EdDSA'], // Defeats alg:none and RS256->HS256 key confusion!\n    issuer: 'https://auth.nexustrade.com',\n    audience: 'nexustrade-api',\n    clockTolerance: 15\n  });\n\n  if (payload.jti && await redis.exists('revoked:jti:' + payload.jti)) {\n    throw new Error('TOKEN_REVOKED');\n  }\n  return payload;\n}",
        walkthrough: "Notice <code>algorithms: [\"RS256\", \"EdDSA\"]</code> pins allowed signature schemes server-side regardless of what the token header claims, while short-TTL Redis <code>jti</code> keys enable instant logout without stateful session lookups on every call."
      },
      interviewQuestions: [
        {
          "targetFirms": "Auth0 / Okta / Cloudflare",
          "question": "Explain the JWT `alg: none` and RS256-to-HS256 asymmetric key-confusion attacks, plus how you support instant session logout with stateless JWTs.",
          "whatInterviewerExpects": "Server unconditionally trusts header `alg` without pinning allowed algorithms (`alg: none` strips signature check; HS256 uses public RSA key bytes as shared HMAC secret!); instant revocation pairs short-lived access tokens (<15m) with Redis JTI blocklist or revocable refresh tokens.",
          "trapToAvoid": "Saying \"JWTs can never be revoked\"—short TTL (5–15m) + lightweight JTI blocklist in Redis gives immediate emergency revocation without querying Postgres per API call!",
          "modelAnswer": "Two classic JWT vulnerabilities occur when libraries obey the untrusted header <code>alg</code> blindly: setting <code>\"alg\": \"none\"</code> bypasses signature verification, while switching <code>\"RS256\"</code> to <code>\"HS256\"</code> tricks servers into HMAC-verifying with the publicly downloadable RSA public key! Fix both by pinning an explicit server-side allowlist (<code>algorithms: [\"RS256\", \"EdDSA\"]</code>), resolving active JWKS <code>kid</code>s, verifying <code>iss</code>/<code>aud</code>/<code>nbf</code>/<code>exp</code> with tight skew leeway, and checking a short-TTL Redis <code>jti</code> revocation list for instant session kill."
        },
        {
          "targetFirms": "Auth0 / Okta / Cloudflare",
          "question": "Explain the RS256-to-HS256 key-confusion attack in detail and why pinning asymmetric algorithms defeats it.",
          "whatInterviewerExpects": "In naive libraries taking one <code>secretOrPublicKey</code> argument, an attacker takes the server’s public RSA key (which is public!), signs a forged payload with symmetric HMAC-SHA256 using those RSA public bytes as the secret, and sets header <code>\"alg\": \"HS256\"</code>. Pinning <code>algorithms: [\"RS256\"]</code> rejects <code>HS256</code> before signature verification runs.",
          "trapToAvoid": "Saying RSA public keys are secret—public keys in JWKS are intentionally public!",
          "modelAnswer": "Because JWKS public keys are openly published, a naive <code>verify(token, pubKey)</code> call that obeys the header’s <code>alg: \"HS256\"</code> treats the public RSA key bytes as a symmetric HMAC secret—allowing anyone to forge valid Admin JWTs! Always pin an explicit asymmetric allowlist like <code>[\"RS256\", \"EdDSA\"]</code>."
        },
        {
          "targetFirms": "Stripe / Google",
          "question": "How should a JWKS cache handle an unknown <code>kid</code> during an emergency key rotation without allowing attackers to DDoS your IdP?",
          "whatInterviewerExpects": "Refresh JWKS on unknown <code>kid</code> ONLY if a rate-limited cooldown (e.g. max once every 30 seconds) has elapsed; otherwise reject immediately with <code>401</code> so random forged <code>kid</code>s don’t flood your Auth server!",
          "trapToAvoid": "Fetching the remote JWKS JSON URL on every single unknown <code>kid</code> unconditionally!",
          "modelAnswer": "Rate-limit background JWKS refreshes (for example, at most once every 30s per pod via a cooldown/singleflight lock). Legitimate key rotations pick up the new <code>kid</code> almost immediately, while attackers sending millions of fake <code>kid</code> headers get rejected locally with zero flood onto your identity provider."
        }
      ],
      problemStatement: `
        <p>Implement <code>enforceZeroTrustJwtGateway(token, jwksByKid, revokedJtis, policy, nowSec)</code> performing hardened JWT verification.</p>
        <ul>
          <li><code>token</code>: <code>{ header: { alg: string, kid: string }, claims: { sub: string, iss: string, aud: string, iat: number, nbf?: number, exp: number, jti?: string, role: string }, signatureValid: boolean }</code>.</li>
          <li>Validate in exact order:
            <ol>
              <li>If <code>!token.header || token.header.alg === 'none' || !policy.allowedAlgs.includes(token.header.alg)</code> &rarr; deny <code>401 'INVALID_ALGORITHM'</code>.</li>
              <li>Check <code>jwksByKid[token.header.kid]</code> exists and is <code>active !== false</code>; else &rarr; <code>401 'UNKNOWN_OR_REVOKED_KID'</code>.</li>
              <li>Verify <code>token.signatureValid === true</code>; else &rarr; <code>401 'INVALID_SIGNATURE'</code>.</li>
              <li>Verify <code>claims.iss === policy.issuer &amp;&amp; claims.aud === policy.audience</code>; else &rarr; <code>401 'INVALID_ISS_OR_AUD'</code>.</li>
              <li>Check temporal bounds with leeway <code>skew = policy.clockSkewSec || 0</code>: if <code>nowSec &gt;= claims.exp + skew</code> &rarr; <code>401 'TOKEN_EXPIRED'</code>; if <code>typeof claims.nbf === 'number' &amp;&amp; nowSec &lt; claims.nbf - skew</code> &rarr; <code>401 'TOKEN_NOT_ACTIVE'</code>.</li>
              <li>If <code>claims.jti &amp;&amp; revokedJtis.includes(claims.jti)</code> &rarr; <code>401 'TOKEN_REVOKED'</code>.</li>
            </ol>
          </li>
          <li>Return <code>{ authenticated: true, status: 200, reason: 'AUTHORIZED', sub: claims.sub, role: claims.role }</code> (on fail, <code>authenticated: false, status: 401, sub: null, role: null</code>).</li>
        </ul>
        <pre><code>// Blocks alg:'none' immediately before even touching signature or claims!</code></pre>
      `,
      functionName: 'enforceZeroTrustJwtGateway',
      starterCode: `/**
 * Validates Zero-Trust JWT assertions (alg allowlist, JWKS kid, iss/aud, skew window, JTI revocation).
 * @param {{header: {alg: string, kid: string}, claims: {sub: string, iss: string, aud: string, nbf?: number, exp: number, jti?: string, role: string}, signatureValid: boolean}} token
 * @param {Record<string, {active: boolean}>} jwksByKid
 * @param {string[]} revokedJtis
 * @param {{allowedAlgs: string[], issuer: string, audience: string, clockSkewSec?: number}} policy
 * @param {number} nowSec
 * @returns {{authenticated: boolean, status: number, reason: string, sub: string|null, role: string|null}}
 */
function enforceZeroTrustJwtGateway(token, jwksByKid, revokedJtis, policy, nowSec) {
  // Implement
}`,
      referenceSolution: `function enforceZeroTrustJwtGateway(token, jwksByKid, revokedJtis, policy, nowSec) {
  function fail(reason) {
    return { authenticated: false, status: 401, reason, sub: null, role: null };
  }

  const hdr = token && token.header;
  const claims = token && token.claims;
  if (!hdr || !claims) return fail('INVALID_ALGORITHM');

  if (!hdr.alg || hdr.alg === 'none' || !policy.allowedAlgs.includes(hdr.alg)) {
    return fail('INVALID_ALGORITHM');
  }

  const keyEntry = jwksByKid && jwksByKid[hdr.kid];
  if (!keyEntry || keyEntry.active === false) {
    return fail('UNKNOWN_OR_REVOKED_KID');
  }

  if (token.signatureValid !== true) {
    return fail('INVALID_SIGNATURE');
  }

  if (claims.iss !== policy.issuer || claims.aud !== policy.audience) {
    return fail('INVALID_ISS_OR_AUD');
  }

  const skew = policy.clockSkewSec || 0;
  if (nowSec >= claims.exp + skew) {
    return fail('TOKEN_EXPIRED');
  }
  if (typeof claims.nbf === 'number' && nowSec < claims.nbf - skew) {
    return fail('TOKEN_NOT_ACTIVE');
  }

  if (claims.jti && Array.isArray(revokedJtis) && revokedJtis.includes(claims.jti)) {
    return fail('TOKEN_REVOKED');
  }

  return {
    authenticated: true,
    status: 200,
    reason: 'AUTHORIZED',
    sub: claims.sub,
    role: claims.role
  };
}`,
      hints: [
        'Reject `alg: "none"` or non-allowlisted algorithms BEFORE verifying signature or claims to block key-confusion exploits.',
        'Allow `policy.clockSkewSec` leeway on both `exp` upper bound (`nowSec >= exp + skew`) and `nbf` lower bound (`nowSec < nbf - skew`).'
      ],
      tests: [
        {
          description: 'Authorizes valid RS256 token with active JWKS kid within clock skew',
          input: [
            {
              header: { alg: 'RS256', kid: 'k-2026' },
              claims: { sub: 'u1', iss: 'auth.nexustrade.io', aud: 'orders-api', nbf: 1005, exp: 2000, jti: 'j-1', role: 'TRADER' },
              signatureValid: true
            },
            { 'k-2026': { active: true } },
            ['j-old'],
            { allowedAlgs: ['RS256', 'EdDSA'], issuer: 'auth.nexustrade.io', audience: 'orders-api', clockSkewSec: 10 },
            1000
          ],
          expected: { authenticated: true, status: 200, reason: 'AUTHORIZED', sub: 'u1', role: 'TRADER' }
        },
        {
          description: 'Blocks forged alg:none token even if claims match and signatureValid flag mocked true',
          input: [
            {
              header: { alg: 'none', kid: 'k-2026' },
              claims: { sub: 'admin', iss: 'auth.nexustrade.io', aud: 'orders-api', exp: 2000, role: 'ADMIN' },
              signatureValid: true
            },
            { 'k-2026': { active: true } },
            [],
            { allowedAlgs: ['RS256'], issuer: 'auth.nexustrade.io', audience: 'orders-api', clockSkewSec: 5 },
            1500
          ],
          expected: { authenticated: false, status: 401, reason: 'INVALID_ALGORITHM', sub: null, role: null }
        },
        {
          description: 'Rejects revoked JTI immediately despite valid signature and unexpired exp',
          input: [
            {
              header: { alg: 'EdDSA', kid: 'k-ed' },
              claims: { sub: 'u9', iss: 'auth.nexustrade.io', aud: 'orders-api', exp: 5000, jti: 'j-banned', role: 'TRADER' },
              signatureValid: true
            },
            { 'k-ed': { active: true } },
            ['j-banned'],
            { allowedAlgs: ['EdDSA'], issuer: 'auth.nexustrade.io', audience: 'orders-api', clockSkewSec: 5 },
            1500
          ],
          expected: { authenticated: false, status: 401, reason: 'TOKEN_REVOKED', sub: null, role: null }
        }
      ]
    },
    {
      id: 'api-45',
      title: 'CQRS Event-Sourced Read-Model Projector & Out-of-Order Guard',
      tier: 'Tier 6: Architect NexusTrade Engine',
      difficulty: 'Expert',
      xp: 300,
      conceptExplanation: `
        <p>Matching Engines emit compact domain events (<code>ORDER_PLACED</code>, <code>ORDER_FILL</code>, <code>ORDER_CANCELLED</code>) onto Kafka partitions. A <strong>CQRS Read-Model Projector</strong> materializes denormalized portfolio tables queried cleanly by Next.js dashboards—WITHOUT touching hot matching-engine memory!</p>
        <h4>Monotonic Version &amp; Replay Safety</h4>
        <ul>
          <li><strong>Duplicate / Stale Event Guard:</strong> Network partitions cause Kafka consumers to replay old offsets! Always check <code>event.seq &lt;= currentState.lastSeq</code> and silently discard stale duplicates instead of double-counting fills!</li>
          <li><strong>Sequence Gap Detection:</strong> Flag <code>event.seq &gt; currentState.lastSeq + 1</code> under strict ordering so missing events trigger replay recovery rather than corrupting balances!</li>
        </ul>
      `,
      mendixRosetta: {
        title: 'Mendix Equivalent: Normalized Reporting JOINs vs CQRS Projected Read Model',
        explanation: 'Running dashboard KPIs via multi-table Mendix XPath aggregations slows down order entry transactions. CQRS separates the write stream from materialized read-model projections indexed monotonically by event sequence.'
      },
      interviewQuestion: {
        targetFirms: 'Stripe / Robinhood / Netflix',
        question: 'When implementing CQRS + Event Sourcing, how do you guard read-model projections against duplicate Kafka deliveries and out-of-order events across partitions?',
        whatInterviewerExpects: 'Partition Kafka strictly by aggregate root key (`orderId`) to preserve per-order causality, persist `lastAppliedSeq` directly on each projected entity row, ignore `seq <= lastAppliedSeq` (`UPDATE ... WHERE last_seq < new_seq`), and re-queue/alert on sequence gaps.',
        trapToAvoid: 'Incrementing `filledQty += delta` blindly without storing `lastAppliedSeq`—a consumer crash before Kafka offset commit replays the message and doubles the filled quantity!',
        modelAnswer: 'First, key Kafka topics by aggregate ID (<code>orderId</code>) so events for one order arrive sequentially within a single partition. Second, embed a strictly monotonic <code>seq</code> on every event and persist <code>lastSeq</code> directly in the materialized read-model row: use conditional updates (<code>WHERE last_seq = seq - 1</code> or ignore <code>seq <= lastSeq</code>) so redelivered messages after consumer restarts become harmless no-ops while gaps (<code>seq > lastSeq + 1</code>) halt projection for missing-event replay.'
      },
      beginnerGuide: `
        <h3>Building Fast Dashboard Read Models Safely with CQRS Projectors</h3>
              <p>Your Matching Engine writes trades as fast, tiny domain events (<code>ORDER_PLACED</code>, <code>ORDER_FILL</code>, <code>ORDER_CANCELLED</code>). Querying that raw event log directly for UI dashboards would be way too slow! Instead, <strong>CQRS (Command Query Responsibility Segregation)</strong> uses a background <strong>Projector</strong> to consume events and maintain fast pre-computed dashboard tables (Read Models) queried by Next.js.</p>
              <h4>What Breaks in APIs Without It</h4>
              <ul>
                <li><strong>Double-Counted Fills on Replay:</strong> When Kafka restarts and redelivers an <code>ORDER_FILL</code> event, doing <code>filledQty += event.filledQty</code> blindly doubles the user’s fill amount!</li>
                <li><strong>Corrupted State on Missing Events:</strong> Applying event <code>seq: 5</code> when <code>seq: 4</code> was lost leaves balances permanently wrong unless sequence gaps are detected!</li>
              </ul>
              <h4>Step-by-Step Mental Model</h4>
              <ol>
                <li>Store <code>lastSeq</code> directly on each projected read-model entity.</li>
                <li>If <code>event.seq &lt;= current.lastSeq</code>, silently ignore it as a safe idempotent duplicate!</li>
                <li>If <code>event.seq &gt; current.lastSeq + 1</code>, flag a sequence gap so replay/recovery runs instead of corrupting state!</li>
                <li>If <code>event.seq === current.lastSeq + 1</code>, apply the projection and advance <code>lastSeq = event.seq</code>!</li>
              </ol>
      `,
      mendixComparison: {
        inMendix: "Mendix dashboards typically run heavy multi-table XPath JOINs directly against the same transactional tables used by order entry—causing lock contention under load.",
        inFullStack: "CQRS decouples write transactions from Next.js dashboard reads: Kafka events keyed by <code>orderId</code> feed an idempotent monotonic projector writing pre-joined read tables.",
        mentalBridge: "A CQRS Read-Model Projector is an event-driven materialized view that updates itself cleanly from domain events without slowing down live order writes."
      },
      realtimeExample: {
        title: "Atomic Sequence-Guarded CQRS Projector in PostgreSQL",
        scenario: "NexusTrade’s Kafka projector updates materialized order summary rows using a conditional WHERE last_seq = seq - 1 guard so redeliveries are zero-cost no-ops.",
        code: "// workers/order-projector.ts\nexport async function applyOrderFillProjection(ev: { orderId: string; seq: number; fillDelta: number }) {\n  // Conditional monotonic SQL update: fails cleanly (0 rows) on duplicate OR gap!\n  const updated = await db.$executeRaw`\n    UPDATE order_read_models\n    SET filled_qty = filled_qty + $1,\n        status = CASE WHEN filled_qty + $1 >= qty THEN 'FILLED' ELSE 'PARTIAL' END,\n        last_seq = $2\n    WHERE order_id = $3 AND last_seq = $2 - 1\n  `, ev.fillDelta, ev.seq, ev.orderId;\n\n  if (updated === 0) {\n    const row = await db.orderReadModel.findUnique({ where: { orderId: ev.orderId } });\n    if (row && ev.seq <= row.lastSeq) return 'IGNORED_DUPLICATE';\n    throw new Error('SEQUENCE_GAP_DETECTED_FOR_' + ev.orderId);\n  }\n  return 'APPLIED';\n}",
        walkthrough: "Putting <code>AND last_seq = $2 - 1</code> directly inside the SQL <code>UPDATE</code> makes projection idempotent and strictly ordered in one database round-trip—preventing duplicate fill increments even under concurrent consumer restarts."
      },
      interviewQuestions: [
        {
          "targetFirms": "Stripe / Robinhood / Netflix",
          "question": "When implementing CQRS + Event Sourcing, how do you guard read-model projections against duplicate Kafka deliveries and out-of-order events across partitions?",
          "whatInterviewerExpects": "Partition Kafka strictly by aggregate root key (`orderId`) to preserve per-order causality, persist `lastAppliedSeq` directly on each projected entity row, ignore `seq <= lastAppliedSeq` (`UPDATE ... WHERE last_seq < new_seq`), and re-queue/alert on sequence gaps.",
          "trapToAvoid": "Incrementing `filledQty += delta` blindly without storing `lastAppliedSeq`—a consumer crash before Kafka offset commit replays the message and doubles the filled quantity!",
          "modelAnswer": "First, key Kafka topics by aggregate ID (<code>orderId</code>) so events for one order arrive sequentially within a single partition. Second, embed a strictly monotonic <code>seq</code> on every event and persist <code>lastSeq</code> directly in the materialized read-model row: use conditional updates (<code>WHERE last_seq = seq - 1</code> or ignore <code>seq <= lastSeq</code>) so redelivered messages after consumer restarts become harmless no-ops while gaps (<code>seq > lastSeq + 1</code>) halt projection for missing-event replay."
        },
        {
          "targetFirms": "Stripe / Robinhood / Netflix",
          "question": "In Kafka, how do you ensure all events for the same <code>orderId</code> arrive in order at your CQRS projector?",
          "whatInterviewerExpects": "Publish every event for a given aggregate using <code>key: orderId</code> so Kafka hashes all events for that order onto the exact same partition—where single-consumer-per-partition preserves strict FIFO ordering.",
          "trapToAvoid": "Publishing without a partition key (round-robin across partitions scrambles <code>PLACED</code> and <code>CANCELLED</code> order!).",
          "modelAnswer": "Kafka only guarantees strict message ordering within a single partition. Setting the Kafka message key to <code>orderId</code> ensures every event for that order lands on the exact same partition and is consumed sequentially in causal order."
        },
        {
          "targetFirms": "Uber / Airbnb",
          "question": "What is the main operational challenge of CQRS eventual consistency in a user-facing Next.js UI, and how do you hide the lag?",
          "whatInterviewerExpects": "Right after submitting an order, the write DB has committed while the Kafka read-model projector lags by 50–200ms! Mitigate with optimistic UI updates, returning the written entity directly in the POST/Server Action response, or short read-your-writes version polling.",
          "trapToAvoid": "Immediately refreshing the CQRS read table after POST and showing an empty list when Kafka takes 100ms!",
          "modelAnswer": "Between write commit and read-model projection lies a 50–200ms eventual-consistency window. Return the newly created order directly from the mutation response (for immediate optimistic React state) or pass the expected <code>minSeq</code> so the UI knows whether the read model has caught up yet."
        }
      ],
      problemStatement: `
        <p>Implement <code>designBffReadModelProjector(events)</code> projecting immutable domain events into an order read model map.</p>
        <ul>
          <li><code>events</code>: array of <code>{ orderId: string, seq: number, type: 'ORDER_PLACED'|'ORDER_FILL'|'ORDER_CANCELLED', symbol?: string, qty?: number, filledQty?: number }</code>.</li>
          <li>Maintain <code>readModels[orderId]</code> initialized on <code>seq === 1</code> (<code>ORDER_PLACED</code>) as <code>{ orderId, symbol, totalQty, filledQty: 0, remainingQty: qty, status: 'OPEN', lastSeq: 1 }</code>.</li>
          <li>For subsequent events on <code>orderId</code>:
            <ul>
              <li>If missing order and <code>seq !== 1</code> or <code>type !== 'ORDER_PLACED'</code> &rarr; push <code>orderId + ':' + seq</code> to <code>sequenceGaps</code>, skip.</li>
              <li>If <code>ev.seq &lt;= model.lastSeq</code> &rarr; increment <code>ignoredDuplicates</code>, skip!</li>
              <li>If <code>ev.seq &gt; model.lastSeq + 1</code> &rarr; push <code>orderId + ':' + ev.seq</code> to <code>sequenceGaps</code>, skip!</li>
              <li>Apply valid <code>ev.seq === model.lastSeq + 1</code>:
                <ul>
                  <li><code>ORDER_FILL</code>: add <code>ev.filledQty</code> to <code>model.filledQty</code>, recompute <code>remainingQty = Math.max(0, model.totalQty - model.filledQty)</code>, set <code>status = remainingQty === 0 ? 'FILLED' : 'PARTIAL'</code>, update <code>lastSeq = ev.seq</code>.</li>
                  <li><code>ORDER_CANCELLED</code>: set <code>status = 'CANCELLED'</code>, update <code>lastSeq = ev.seq</code>.</li>
                </ul>
              </li>
            </ul>
          </li>
          <li>Return <code>{ readModels, appliedCount, ignoredDuplicates, sequenceGaps }</code>.</li>
        </ul>
        <pre><code>// Placed qty 100 (seq 1) -> Fill 40 (seq 2) -> Duplicate seq 2 ignored -> Fill 60 (seq 3) => FILLED!</code></pre>
      `,
      functionName: 'designBffReadModelProjector',
      starterCode: `/**
 * Projects monotonic CQRS domain events into order read models while ignoring duplicates and flagging gaps.
 * @param {Array<{orderId: string, seq: number, type: string, symbol?: string, qty?: number, filledQty?: number}>} events
 * @returns {{readModels: Record<string, object>, appliedCount: number, ignoredDuplicates: number, sequenceGaps: string[]}}
 */
function designBffReadModelProjector(events) {
  // Implement
}`,
      referenceSolution: `function designBffReadModelProjector(events) {
  const readModels = {};
  const sequenceGaps = [];
  let appliedCount = 0;
  let ignoredDuplicates = 0;

  for (let i = 0; i < events.length; i++) {
    const ev = events[i];
    const current = readModels[ev.orderId];

    if (!current) {
      if (ev.seq === 1 && ev.type === 'ORDER_PLACED') {
        readModels[ev.orderId] = {
          orderId: ev.orderId,
          symbol: ev.symbol,
          totalQty: ev.qty,
          filledQty: 0,
          remainingQty: ev.qty,
          status: 'OPEN',
          lastSeq: 1
        };
        appliedCount++;
      } else {
        sequenceGaps.push(ev.orderId + ':' + ev.seq);
      }
      continue;
    }

    if (ev.seq <= current.lastSeq) {
      ignoredDuplicates++;
      continue;
    }

    if (ev.seq > current.lastSeq + 1) {
      sequenceGaps.push(ev.orderId + ':' + ev.seq);
      continue;
    }

    if (ev.type === 'ORDER_FILL') {
      current.filledQty += ev.filledQty || 0;
      current.remainingQty = Math.max(0, current.totalQty - current.filledQty);
      current.status = current.remainingQty === 0 ? 'FILLED' : 'PARTIAL';
      current.lastSeq = ev.seq;
      appliedCount++;
    } else if (ev.type === 'ORDER_CANCELLED') {
      current.status = 'CANCELLED';
      current.lastSeq = ev.seq;
      appliedCount++;
    }
  }

  return {
    readModels,
    appliedCount,
    ignoredDuplicates,
    sequenceGaps
  };
}`,
      hints: [
        'Require `seq === 1 && type === "ORDER_PLACED"` to initialize an aggregate projection.',
        'Ignore `ev.seq <= current.lastSeq` as idempotent Kafka duplicates and record `ev.seq > current.lastSeq + 1` in `sequenceGaps`.'
      ],
      tests: [
        {
          description: 'Projects fills cleanly to FILLED while safely ignoring duplicate replayed seq=2 event',
          input: [[
            { orderId: 'o1', seq: 1, type: 'ORDER_PLACED', symbol: 'NVDA', qty: 100 },
            { orderId: 'o1', seq: 2, type: 'ORDER_FILL', filledQty: 40 },
            { orderId: 'o1', seq: 2, type: 'ORDER_FILL', filledQty: 40 },
            { orderId: 'o1', seq: 3, type: 'ORDER_FILL', filledQty: 60 }
          ]],
          expected: {
            readModels: {
              o1: { orderId: 'o1', symbol: 'NVDA', totalQty: 100, filledQty: 100, remainingQty: 0, status: 'FILLED', lastSeq: 3 }
            },
            appliedCount: 3,
            ignoredDuplicates: 1,
            sequenceGaps: []
          }
        },
        {
          description: 'Detects sequence gap when seq=3 arrives ahead of missing seq=2',
          input: [[
            { orderId: 'o2', seq: 1, type: 'ORDER_PLACED', symbol: 'AAPL', qty: 50 },
            { orderId: 'o2', seq: 3, type: 'ORDER_CANCELLED' }
          ]],
          expected: {
            readModels: {
              o2: { orderId: 'o2', symbol: 'AAPL', totalQty: 50, filledQty: 0, remainingQty: 50, status: 'OPEN', lastSeq: 1 }
            },
            appliedCount: 1,
            ignoredDuplicates: 0,
            sequenceGaps: ['o2:3']
          }
        },
        {
          description: 'Handles PARTIAL fill followed by ORDER_CANCELLED cleanly',
          input: [[
            { orderId: 'o3', seq: 1, type: 'ORDER_PLACED', symbol: 'TSLA', qty: 10 },
            { orderId: 'o3', seq: 2, type: 'ORDER_FILL', filledQty: 3 },
            { orderId: 'o3', seq: 3, type: 'ORDER_CANCELLED' }
          ]],
          expected: {
            readModels: {
              o3: { orderId: 'o3', symbol: 'TSLA', totalQty: 10, filledQty: 3, remainingQty: 7, status: 'CANCELLED', lastSeq: 3 }
            },
            appliedCount: 3,
            ignoredDuplicates: 0,
            sequenceGaps: []
          }
        }
      ]
    },
    {
      id: 'api-46',
      title: 'Headless Mendix OData v4 Query Compiler & Tenant Sandbox',
      tier: 'Tier 6: Architect NexusTrade Engine',
      difficulty: 'Expert',
      xp: 300,
      conceptExplanation: `
        <p>Enterprise teams often keep core compliance, KYC, or ERP workflows running on <strong>Headless Mendix</strong> while building a blazing-fast <strong>Next.js 15 App Router + Node.js Gateway</strong> on top! Bridging the two via OData v4 safely requires NEVER forwarding raw browser query strings straight to Mendix OData!</p>
        <h4>Gateway OData Hardening Rules</h4>
        <ul>
          <li><strong>Mandatory Tenant Filter Injection:</strong> Always prepend server-derived <code>TenantId eq '&lt;tenantId&gt;'</code> inside every OData <code>$filter</code>—eliminating horizontal IDOR leaks even if the browser omits filters!</li>
          <li><strong>Schema Field Whitelist &amp; Injection Guard:</strong> Reject unindexed/unauthorized filter or sort fields, escape single quotes in string literals (<code>''</code>), and clamp <code>$top</code> to prevent <code>?top=1000000</code> full-table OOM dumps!</li>
        </ul>
      `,
      mendixRosetta: {
        title: 'Mendix Equivalent: Published OData Service + Next.js Hardened BFF Query Compiler',
        explanation: 'Exposing Mendix Published OData URLs directly to browsers invites unbounded $top memory dumps, slow unindexed filter scans, and OData injection. Compiling structured BFF queries into whitelisted, tenant-pinned OData v4 clauses safeguards Mendix gracefully.'
      },
      interviewQuestion: {
        targetFirms: 'Siemens / Mendix Enterprise / SAP',
        question: 'When migrating an enterprise app incrementally via Strangler Fig from Mendix to Next.js 15 while calling Mendix Published OData v4 as a headless backend, how do you secure `$filter` and prevent OData full-table DoS?',
        whatInterviewerExpects: 'Never proxy raw user `$filter` strings; compile typed BFF filters against strict field/operator whitelists, inject server-side session `TenantId` unconditionally, validate/clamp `$top` pagination limits, and cache reference endpoints via Next.js tagged `fetch()`.',
        trapToAvoid: 'Passing `?filter=...` verbatim from React query params to Mendix OData—attackers bypass authorization via injected `or true eq true` predicates or crash JVM heap with `$top=999999`!',
        modelAnswer: 'Always sit a typed BFF adapter between Next.js clients and Headless Mendix OData v4 endpoints. Never accept raw OData strings from browsers: parse typed filter structs, enforce an explicit field allowlist (so queries only hit indexed columns), quote-escape string values, unconditionally prepend the authenticated <code>TenantId</code> predicate in server code, and clamp <code>$top</code> (e.g. max 50) while leveraging <code>fetch(..., { next: { tags } })</code> for read-heavy catalogs.'
      },
      beginnerGuide: `
        <h3>Bridging Next.js 15 Safely to Headless Mendix OData v4 Services</h3>
              <p>Many enterprises modernize incrementally using the <strong>Strangler Fig Pattern</strong>: they build a modern React / Next.js 15 customer portal while core compliance, KYC, and back-office tables stay inside <strong>Headless Mendix</strong> exposed via Published OData v4! The deadly trap? Letting the browser send raw OData strings like <code>?$filter=...&$top=999999</code> straight to Mendix!</p>
              <h4>What Breaks in APIs Without It</h4>
              <ul>
                <li><strong>OData Injection &amp; IDOR Bypass:</strong> Forwarding raw <code>$filter</code> lets attackers inject <code>or true eq true</code> to read every tenant’s records!</li>
                <li><strong>JVM Heap OOM via Unbounded <code>$top</code>:</strong> Sending <code>$top=1000000</code> forces the Mendix runtime to serialize a million entities into RAM and crash!</li>
              </ul>
              <h4>Step-by-Step Mental Model</h4>
              <ol>
                <li>Accept ONLY structured typed filter objects in your Next.js BFF—never raw OData query text from browsers.</li>
                <li>Validate every filter and sort field against an explicit server-side <code>allowedFields</code> whitelist (indexed columns only!).</li>
                <li>Escape single quotes (<code>'</code> &rarr; <code>''</code>) in string literals and unconditionally prepend server-derived <code>TenantId eq '&lt;tenantId&gt;'</code>!</li>
                <li>Clamp <code>$top</code> strictly (e.g. <code>Math.min(requestedTop, maxTop)</code>).</li>
              </ol>
      `,
      mendixComparison: {
        inMendix: "Published OData v4 in Mendix Studio Pro exposes entities cleanly, yet relies on caller discipline (unless constrained by Access Rules) regarding <code>$top</code> caps and indexed <code>$filter</code> fields.",
        inFullStack: "A Next.js 15 BFF acts as a hardened Query Compiler in front of Headless Mendix OData v4—pinning <code>TenantId</code> from the verified JWT, whitelisting fields, escaping strings, clamping <code>$top</code>, and caching reference catalogs via <code>fetch(..., { next: { tags } })</code>.",
        mentalBridge: "Your Next.js BFF OData compiler acts as a strict security translator—turning untrusted browser JSON filters into locked-down, tenant-sandboxed Mendix OData v4 calls."
      },
      realtimeExample: {
        title: "Tenant-Sandboxed Next.js 15 BFF Adapter for Headless Mendix OData v4",
        scenario: "NexusTrade queries legacy KYC compliance records stored in Headless Mendix through a Next.js Route Handler that enforces tenant isolation, field allowlists, and clamped pagination.",
        code: "// lib/mendix/odata-client.ts\nconst ALLOWED_FIELDS = new Set(['Status', 'RiskTier', 'CreatedAt']);\n\nexport async function queryMendixKycRecords(tenantId: string, filters: Array<{ field: string; op: 'eq'|'gt'|'lt'; value: string|number }>, top = 25) {\n  const safeTop = Math.max(1, Math.min(top, 50)); // Clamp $top to protect Mendix JVM heap!\n  const clauses = [\"TenantId eq '\" + tenantId.replace(/'/g, \"''\") + \"'\"];\n\n  for (const f of filters) {\n    if (!ALLOWED_FIELDS.has(f.field)) throw new Error('FORBIDDEN_ODATA_FIELD:' + f.field);\n    const val = typeof f.value === 'number' ? String(f.value) : \"'\" + String(f.value).replace(/'/g, \"''\") + \"'\";\n    clauses.push(f.field + ' ' + f.op + ' ' + val);\n  }\n\n  const url = new URL('https://mendix-core.internal/odata/kyc/v4/Records');\n  url.searchParams.set('$filter', clauses.join(' and '));\n  url.searchParams.set('$top', String(safeTop));\n  url.searchParams.set('$count', 'true');\n\n  const res = await fetch(url, { headers: { Authorization: 'Bearer ' + process.env.MENDIX_SVC_TOKEN } });\n  return res.json();\n}",
        walkthrough: "Notice three ironclad guards: <code>TenantId eq ...</code> is injected unconditionally from the verified server session, <code>ALLOWED_FIELDS</code> prevents slow unindexed OData scans, and <code>safeTop</code> caps page size at 50."
      },
      interviewQuestions: [
        {
          "targetFirms": "Siemens / Mendix Enterprise / SAP",
          "question": "When migrating an enterprise app incrementally via Strangler Fig from Mendix to Next.js 15 while calling Mendix Published OData v4 as a headless backend, how do you secure `$filter` and prevent OData full-table DoS?",
          "whatInterviewerExpects": "Never proxy raw user `$filter` strings; compile typed BFF filters against strict field/operator whitelists, inject server-side session `TenantId` unconditionally, validate/clamp `$top` pagination limits, and cache reference endpoints via Next.js tagged `fetch()`.",
          "trapToAvoid": "Passing `?filter=...` verbatim from React query params to Mendix OData—attackers bypass authorization via injected `or true eq true` predicates or crash JVM heap with `$top=999999`!",
          "modelAnswer": "Always sit a typed BFF adapter between Next.js clients and Headless Mendix OData v4 endpoints. Never accept raw OData strings from browsers: parse typed filter structs, enforce an explicit field allowlist (so queries only hit indexed columns), quote-escape string values, unconditionally prepend the authenticated <code>TenantId</code> predicate in server code, and clamp <code>$top</code> (e.g. max 50) while leveraging <code>fetch(..., { next: { tags } })</code> for read-heavy catalogs."
        },
        {
          "targetFirms": "Siemens / Mendix Enterprise / SAP",
          "question": "In the Strangler Fig migration from a monolithic Mendix app to Next.js 15 + Node.js, why do architects keep Mendix headless behind a BFF instead of rewriting everything at once?",
          "whatInterviewerExpects": "Zero big-bang rewrite risk: customer-facing latency/SEO/UX moves immediately onto Next.js 15 RSC + Edge caching while complex back-office compliance workflows keep running reliably in Mendix until migrated module-by-module.",
          "trapToAvoid": "Proposing a 12-month \"freeze all features and rewrite everything from scratch\" migration!",
          "modelAnswer": "Big-bang rewrites stall product delivery and introduce regression risk. Putting a Next.js 15 BFF in front of Headless Mendix OData/REST lets teams ship sub-50ms customer experiences immediately while incrementally migrating bounded contexts off Mendix one domain at a time."
        },
        {
          "targetFirms": "SAP / Microsoft / Stripe",
          "question": "Why must a BFF also restrict or disable unbounded OData <code>$expand</code> parameters from browsers?",
          "whatInterviewerExpects": "Deeply nested <code>$expand=Orders($expand=Fills($expand=AuditLogs))</code> causes massive SQL JOIN explosions and huge JSON serialization spikes inside the Mendix runtime, analogous to GraphQL depth bombs.",
          "trapToAvoid": "Forgetting <code>$expand</code> when hardening OData endpoints.",
          "modelAnswer": "Just like recursive GraphQL queries, unrestricted OData <code>$expand</code> chains force expensive multi-table joins and massive JVM memory serialization in Mendix. Always disallow client-supplied <code>$expand</code> or restrict it strictly to 1 whitelisted level."
        }
      ],
      problemStatement: `
        <p>Implement <code>bridgeMendixHeadlessOData(tenantId, queryInput, allowedFields, maxTop)</code> compiling a safe, tenant-isolated Mendix OData v4 query object.</p>
        <ul>
          <li><code>queryInput</code>: <code>{ filters: Array&lt;{ field: string, op: 'eq'|'gt'|'lt', value: string|number }&gt;, orderBy?: { field: string, dir: 'asc'|'desc' }, top?: number }</code>.</li>
          <li>Validate every filter <code>field</code> AND optional <code>orderBy.field</code> against <code>allowedFields</code>, plus <code>op</code> in <code>['eq', 'gt', 'lt']</code>. On any disallowed field or operator &rarr; return <code>{ ok: false, status: 400, error: 'DISALLOWED_ODATA_FIELD_OR_OP', odataParams: null }</code>.</li>
          <li>Always build <code>$filter</code> starting with mandatory <code>"TenantId eq '" + safeTenant + "'"</code> (escaping any single quote <code>'</code> as <code>''</code>), followed by <code>" and "</code>-joined validated clauses: numbers raw (<code>Amount gt 100</code>), strings single-quoted with <code>'</code> escaped to <code>''</code> (<code>Status eq 'OPEN'</code>).</li>
          <li>Clamp <code>$top = Math.max(1, Math.min(maxTop, typeof queryInput.top === 'number' ? queryInput.top : maxTop))</code>.</li>
          <li>Include <code>$orderby</code> as <code>orderBy.field + ' ' + orderBy.dir</code> when <code>queryInput.orderBy</code> is present (omit key if absent!).</li>
          <li>Return <code>{ ok: true, status: 200, error: null, odataParams }</code>.</li>
        </ul>
        <pre><code>bridgeMendixHeadlessOData('acme', { filters: [{ field: 'Status', op: 'eq', value: 'OPEN' }], top: 500 }, ['Status', 'Amount'], 50)
// => $filter: "TenantId eq 'acme' and Status eq 'OPEN'", $top: 50</code></pre>
      `,
      functionName: 'bridgeMendixHeadlessOData',
      starterCode: `/**
 * Compiles typed BFF filters into safe, tenant-pinned Headless Mendix OData v4 parameters.
 * @param {string} tenantId
 * @param {{filters: Array<{field: string, op: string, value: string|number}>, orderBy?: {field: string, dir: string}, top?: number}} queryInput
 * @param {string[]} allowedFields
 * @param {number} maxTop
 * @returns {{ok: boolean, status: number, error: string|null, odataParams: object|null}}
 */
function bridgeMendixHeadlessOData(tenantId, queryInput, allowedFields, maxTop) {
  // Implement
}`,
      referenceSolution: `function bridgeMendixHeadlessOData(tenantId, queryInput, allowedFields, maxTop) {
  function esc(str) {
    return String(str).replace(/'/g, "''");
  }

  const ALLOWED_OPS = { eq: true, gt: true, lt: true };
  const filters = (queryInput && queryInput.filters) || [];

  for (let i = 0; i < filters.length; i++) {
    const f = filters[i];
    if (!allowedFields.includes(f.field) || !ALLOWED_OPS[f.op]) {
      return { ok: false, status: 400, error: 'DISALLOWED_ODATA_FIELD_OR_OP', odataParams: null };
    }
  }

  if (queryInput && queryInput.orderBy) {
    const ob = queryInput.orderBy;
    if (!allowedFields.includes(ob.field) || (ob.dir !== 'asc' && ob.dir !== 'desc')) {
      return { ok: false, status: 400, error: 'DISALLOWED_ODATA_FIELD_OR_OP', odataParams: null };
    }
  }

  const clauses = ["TenantId eq '" + esc(tenantId) + "'"];
  for (let i = 0; i < filters.length; i++) {
    const f = filters[i];
    const formattedVal = typeof f.value === 'number' ? String(f.value) : "'" + esc(f.value) + "'";
    clauses.push(f.field + ' ' + f.op + ' ' + formattedVal);
  }

  const requestedTop = queryInput && typeof queryInput.top === 'number' ? queryInput.top : maxTop;
  const clampedTop = Math.max(1, Math.min(maxTop, requestedTop));

  const odataParams = {
    $filter: clauses.join(' and '),
    $top: clampedTop
  };

  if (queryInput && queryInput.orderBy) {
    odataParams.$orderby = queryInput.orderBy.field + ' ' + queryInput.orderBy.dir;
  }

  return { ok: true, status: 200, error: null, odataParams };
}`,
      hints: [
        'Validate every filter field, operator, and `orderBy` field against `allowedFields` before building any OData expression.',
        'Escape single quotes via `.replace(/\'/g, "\'\'")`, unconditionally prepend `TenantId eq ...`, and clamp `$top` to `maxTop`.'
      ],
      tests: [
        {
          description: 'Injects mandatory TenantId filter, clamps $top to maxTop, and formats orderBy safely',
          input: [
            'acme',
            {
              filters: [{ field: 'Status', op: 'eq', value: 'OPEN' }, { field: 'Amount', op: 'gt', value: 100 }],
              orderBy: { field: 'Amount', dir: 'desc' },
              top: 500
            },
            ['Status', 'Amount'],
            50
          ],
          expected: {
            ok: true,
            status: 200,
            error: null,
            odataParams: {
              $filter: "TenantId eq 'acme' and Status eq 'OPEN' and Amount gt 100",
              $top: 50,
              $orderby: 'Amount desc'
            }
          }
        },
        {
          description: 'Blocks unwhitelisted filter field or injection attempt cleanly with 400',
          input: [
            'acme',
            { filters: [{ field: 'PasswordHash', op: 'eq', value: 'x' }] },
            ['Status', 'Amount'],
            50
          ],
          expected: { ok: false, status: 400, error: 'DISALLOWED_ODATA_FIELD_OR_OP', odataParams: null }
        },
        {
          description: 'Escapes single quotes inside string filter literals to neutralize OData injection',
          input: [
            'acme',
            { filters: [{ field: 'Status', op: 'eq', value: "OPEN' or 1 eq 1" }], top: 10 },
            ['Status'],
            50
          ],
          expected: {
            ok: true,
            status: 200,
            error: null,
            odataParams: {
              $filter: "TenantId eq 'acme' and Status eq 'OPEN'' or 1 eq 1'",
              $top: 10
            }
          }
        }
      ]
    },
    {
      id: 'api-47',
      title: 'Outbound Webhook Delivery Queue & Per-Endpoint Circuit Breaker',
      tier: 'Tier 6: Architect NexusTrade Engine',
      difficulty: 'Expert',
      xp: 300,
      conceptExplanation: `
        <p>When NexusTrade delivers outbound webhooks (<code>trade.settled</code>) to 5,000 customer endpoints, ONE customer server returning continuous 503 hangs or timeouts can choke your entire shared Node worker pool—stalling webhook deliveries for every healthy customer! Solving this takes <strong>Exponential Backoff + Dead-Letter Queuing + Per-Endpoint Circuit Breakers</strong>!</p>
        <h4>Webhook Dispatch Resilience</h4>
        <ul>
          <li><strong>Circuit-Broken Endpoints:</strong> Track failures per target <code>endpointId</code>; once <code>consecutiveFailures &gt;= circuitThreshold</code>, mark circuit <code>OPEN</code> and dead-letter/pause immediately without wasting outbound socket timeouts!</li>
          <li><strong>Exponential Backoff &amp; DLQ:</strong> Recoverable errors retry at <code>nowMs + baseDelayMs * Math.pow(2, attempt)</code> unless <code>attempt + 1 &gt;= maxAttempts</code>, moving exhausted messages safely to the <strong>Dead-Letter Queue (<code>DLQ</code>)</strong>!</li>
        </ul>
      `,
      mendixRosetta: {
        title: 'Mendix Equivalent: Blocking REST Post vs Isolated Outbound Webhook Dispatcher',
        explanation: 'Synchronously calling customer webhook URLs during a Mendix order microflow lets slow customer servers crash your runtime threads. Decoupled worker queues with per-endpoint circuit breakers, exponential retries, and DLQs keep internal systems spotless.'
      },
      interviewQuestion: {
        targetFirms: 'Stripe / Svix / Twilio',
        question: 'Design a scalable outbound Webhook Delivery Engine: how do you stop one slow or broken customer URL from starving healthy customers, and how should delivery signatures be attached?',
        whatInterviewerExpects: 'Strict short connect/response timeouts, per-endpoint circuit breaker / concurrency isolation (preventing head-of-line worker starvation), exponential backoff + jitter capped at maxAttempts into DLQ, SSRF IP blocklist on customer URLs, and HMAC timestamped `t=...,v1=...` headers.',
        trapToAvoid: 'Retrying dead customer endpoints indefinitely every 5 seconds—you DDoS customers recovering from outages and fill queue partitions!',
        modelAnswer: 'Outbound webhook workers must never block core APIs or starve healthy tenants. Partition delivery scheduling per endpoint with a <strong>per-endpoint Circuit Breaker</strong> (tripping to <code>OPEN</code> after N consecutive failures/timeouts), enforce strict HTTP timeouts alongside <strong>SSRF private-IP blocking</strong>, retry failed deliveries with capped <strong>Exponential Backoff + Jitter</strong> up to <code>maxAttempts</code> before archiving to a inspectable <strong>DLQ</strong>, and stamp every POST with an anti-replay HMAC header (<code>t=&lt;ts&gt;,v1=&lt;hmac&gt;</code>).'
      },
      beginnerGuide: `
        <h3>Delivering Outbound Webhooks Reliably Without Choking Workers</h3>
              <p>When NexusTrade notifies 5,000 institutional customers via outbound webhooks whenever a trade settles, what happens if Customer #42’s server hangs for 30 seconds or returns <code>503 Service Unavailable</code>? If your webhook worker pool spends all its connections waiting on Customer #42, healthy customers stop receiving their trade alerts! Production webhook dispatchers combine <strong>Per-Endpoint Circuit Breakers</strong>, <strong>Exponential Backoff</strong>, and <strong>Dead-Letter Queues (DLQ)</strong>.</p>
              <h4>What Breaks in APIs Without It</h4>
              <ul>
                <li><strong>Head-of-Line Worker Starvation:</strong> One dead customer server ties up shared worker concurrency for everyone else.</li>
                <li><strong>Accidentally DDoSing Recovering Customers:</strong> Retrying immediately every 1 second hammers struggling customer endpoints while filling your queues.</li>
                <li><strong>SSRF Attacks via Customer URLs:</strong> Allowing customers to register <code>http://169.254.169.254/latest/meta-data</code> tricks your webhook worker into attacking your own AWS/GCP metadata!</li>
              </ul>
              <h4>Step-by-Step Mental Model</h4>
              <ol>
                <li>Check the target endpoint’s failure counter: if <code>consecutiveFailures &gt;= circuitThreshold</code>, mark circuit <code>OPEN</code> and divert to DLQ/paused immediately without making an HTTP call!</li>
                <li>If healthy (<code>2xx</code>), reset <code>consecutiveFailures = 0</code> and mark <code>DELIVERED</code>.</li>
                <li>On failure (<code>5xx</code> or timeout), increment failure counter: if <code>attempt + 1 &gt;= maxAttempts</code>, move to <code>DLQ</code>; else schedule retry with exponential backoff (<code>nowMs + baseDelayMs * 2^attempt</code>).</li>
              </ol>
      `,
      mendixComparison: {
        inMendix: "Calling customer webhook URLs synchronously inside a Mendix Microflow blocks the user/matching thread on slow customer servers—crashing runtime worker pools.",
        inFullStack: "Decoupled Node.js/BullMQ webhook dispatchers isolate each customer endpoint with short timeouts, SSRF private-IP filters, per-endpoint Circuit Breakers, exponential backoff retries, and inspectable DLQs.",
        mentalBridge: "An Outbound Webhook Engine acts like an automated postal carrier that isolates broken mailboxes (Circuit Breaker) so one jammed slot never stops mail delivery to the whole neighborhood."
      },
      realtimeExample: {
        title: "Webhook Dispatcher with SSRF Check, HMAC Signing & Circuit Breaker",
        scenario: "NexusTrade signs every outbound trade.settled webhook with an anti-replay HMAC header, blocks private/metadata IPs against SSRF, and opens per-endpoint circuit breakers on repeated 5xx failures.",
        code: "// workers/webhook-dispatcher.ts\nimport crypto from 'node:crypto';\n\nexport async function dispatchWebhook(endpoint: { id: string; url: string; secret: string }, payload: object) {\n  await assertPublicNonPrivateIp(endpoint.url); // Blocks 127.0.0.1, 10.x, 169.254.169.254 SSRF!\n\n  const ts = Math.floor(Date.now() / 1000);\n  const rawBody = JSON.stringify(payload);\n  const sig = crypto.createHmac('sha256', endpoint.secret).update(ts + '.' + rawBody).digest('hex');\n\n  const res = await fetch(endpoint.url, {\n    method: 'POST',\n    headers: { 'Content-Type': 'application/json', 'X-Nexus-Sig': 't=' + ts + ',v1=' + sig },\n    body: rawBody,\n    signal: AbortSignal.timeout(3000) // Strict 3s cap prevents slow-loris worker starvation\n  });\n\n  if (!res.ok) throw new Error('WEBHOOK_HTTP_' + res.status);\n}",
        walkthrough: "<code>assertPublicNonPrivateIp()</code> neutralizes SSRF attacks, <code>AbortSignal.timeout(3000)</code> bounds socket wait time, and stamping <code>t=...,v1=...</code> gives customers anti-replay verification."
      },
      interviewQuestions: [
        {
          "targetFirms": "Stripe / Svix / Twilio",
          "question": "Design a scalable outbound Webhook Delivery Engine: how do you stop one slow or broken customer URL from starving healthy customers, and how should delivery signatures be attached?",
          "whatInterviewerExpects": "Strict short connect/response timeouts, per-endpoint circuit breaker / concurrency isolation (preventing head-of-line worker starvation), exponential backoff + jitter capped at maxAttempts into DLQ, SSRF IP blocklist on customer URLs, and HMAC timestamped `t=...,v1=...` headers.",
          "trapToAvoid": "Retrying dead customer endpoints indefinitely every 5 seconds—you DDoS customers recovering from outages and fill queue partitions!",
          "modelAnswer": "Outbound webhook workers must never block core APIs or starve healthy tenants. Partition delivery scheduling per endpoint with a <strong>per-endpoint Circuit Breaker</strong> (tripping to <code>OPEN</code> after N consecutive failures/timeouts), enforce strict HTTP timeouts alongside <strong>SSRF private-IP blocking</strong>, retry failed deliveries with capped <strong>Exponential Backoff + Jitter</strong> up to <code>maxAttempts</code> before archiving to a inspectable <strong>DLQ</strong>, and stamp every POST with an anti-replay HMAC header (<code>t=&lt;ts&gt;,v1=&lt;hmac&gt;</code>)."
        },
        {
          "targetFirms": "Stripe / Svix / Twilio",
          "question": "Why must SSRF IP validation on outbound webhook URLs resolve DNS and inspect the resolved IP right at connection time (not just regex-checking <code>localhost</code>)?",
          "whatInterviewerExpects": "DNS Rebinding or custom domain A-records (like <code>evil.com -&gt; 127.0.0.1</code> or IPv6 mapped <code>::ffff:169.254.169.254</code>) bypass hostname regexes easily! You must resolve DNS, verify the IP is public routable, and connect directly to that validated IP (pinning it against rebinding).",
          "trapToAvoid": "Saying \"just block URLs containing 127.0.0.1 or localhost in string validation\".",
          "modelAnswer": "Hostname checks fail against DNS records pointing to <code>10.0.0.1</code> or <code>169.254.169.254</code>, or DNS rebinding attacks that flip IPs between check time and <code>fetch()</code> time. Validate the resolved IP against RFC 1918 / link-local / loopback ranges inside a custom lookup/agent and connect directly to the verified IP."
        },
        {
          "targetFirms": "Svix / Shopify",
          "question": "When a customer endpoint’s Circuit Breaker trips to <code>OPEN</code>, how does it safely recover later (<code>HALF-OPEN</code>)?",
          "whatInterviewerExpects": "After a cooldown period (e.g. 5 minutes), allow 1 single probe webhook (<code>HALF-OPEN</code>) through: if it returns 2xx, reset failures and close the circuit; if it fails, trip back to <code>OPEN</code> for another cooldown.",
          "trapToAvoid": "Leaving broken circuits permanently open forever with no automatic probe or customer \"Re-enable\" recovery path.",
          "modelAnswer": "After a cooldown window, transition the endpoint circuit to <code>HALF-OPEN</code> and send a single test probe. A <code>2xx</code> reply closes the circuit and drains queued messages smoothly, while another failure extends the <code>OPEN</code> cooldown and notifies the customer."
        }
      ],
      problemStatement: `
        <p>Implement <code>coordinateWebhookDeliveryQueue(jobs, endpointStates, config, nowMs)</code> scheduling outbound webhook deliveries, retries, and DLQ transitions.</p>
        <ul>
          <li><code>jobs</code>: array of <code>{ jobId: string, endpointId: string, attempt: number, httpStatus: number }</code> (where <code>httpStatus === 200</code>..<code>299</code> succeeds, <code>0</code> = timeout, <code>500+</code> = failure).</li>
          <li><code>endpointStates</code>: map <code>{ [endpointId]: { consecutiveFailures: number } }</code> (clone/update sequentially during the batch!).</li>
          <li><code>config</code>: <code>{ maxAttempts: number, baseDelayMs: number, circuitThreshold: number }</code>.</li>
          <li>For each job in order:
            <ol>
              <li>Look up current <code>fails = (state[endpointId]?.consecutiveFailures || 0)</code>.</li>
              <li>If <code>fails &gt;= config.circuitThreshold</code>: do NOT attempt HTTP call! Move straight to <code>dlqIds</code> with <code>outcome: 'CIRCUIT_OPEN_DLQ'</code>.</li>
              <li>Else if <code>job.httpStatus &gt;= 200 &amp;&amp; job.httpStatus &lt; 300</code>: reset <code>consecutiveFailures = 0</code>, record <code>deliveredIds.push(job.jobId)</code>, <code>outcome: 'DELIVERED'</code>.</li>
              <li>Else (failed attempt): increment <code>consecutiveFailures++</code>. Let <code>nextAttempt = job.attempt + 1</code>. If <code>nextAttempt &gt;= config.maxAttempts</code> &rarr; push <code>job.jobId</code> to <code>dlqIds</code> (<code>outcome: 'MAX_ATTEMPTS_DLQ'</code>). Else &rarr; schedule retry in <code>retrySchedule</code>: <code>{ jobId: job.jobId, nextAttempt, runAtMs: nowMs + config.baseDelayMs * Math.pow(2, job.attempt) }</code> (<code>outcome: &#39;RETRY_SCHEDULED&#39;</code>).</li>
            </ol>
          </li>
          <li>Return <code>{ deliveredIds, retrySchedule, dlqIds, trace }</code> where <code>trace</code> has <code>{ jobId, outcome }</code> per job.</li>
        </ul>
        <pre><code>// Success resets fails=0; 2nd failure with attempt=0 -> retry at nowMs + baseDelay*1; reaching circuitThreshold trips subsequent jobs immediately!</code></pre>
      `,
      functionName: 'coordinateWebhookDeliveryQueue',
      starterCode: `/**
 * Coordinates outbound webhook delivery outcomes with exponential retries, DLQ, and per-endpoint circuit breaker.
 * @param {Array<{jobId: string, endpointId: string, attempt: number, httpStatus: number}>} jobs
 * @param {Record<string, {consecutiveFailures: number}>} endpointStates
 * @param {{maxAttempts: number, baseDelayMs: number, circuitThreshold: number}} config
 * @param {number} nowMs
 * @returns {{deliveredIds: string[], retrySchedule: Array<{jobId: string, nextAttempt: number, runAtMs: number}>, dlqIds: string[], trace: Array<{jobId: string, outcome: string}>}}
 */
function coordinateWebhookDeliveryQueue(jobs, endpointStates, config, nowMs) {
  // Implement
}`,
      referenceSolution: `function coordinateWebhookDeliveryQueue(jobs, endpointStates, config, nowMs) {
  const failsMap = {};
  const keys = Object.keys(endpointStates || {});
  for (let i = 0; i < keys.length; i++) {
    failsMap[keys[i]] = endpointStates[keys[i]].consecutiveFailures || 0;
  }

  const deliveredIds = [];
  const retrySchedule = [];
  const dlqIds = [];
  const trace = [];

  for (let i = 0; i < jobs.length; i++) {
    const job = jobs[i];
    const currentFails = failsMap[job.endpointId] || 0;

    if (currentFails >= config.circuitThreshold) {
      dlqIds.push(job.jobId);
      trace.push({ jobId: job.jobId, outcome: 'CIRCUIT_OPEN_DLQ' });
      continue;
    }

    if (job.httpStatus >= 200 && job.httpStatus < 300) {
      failsMap[job.endpointId] = 0;
      deliveredIds.push(job.jobId);
      trace.push({ jobId: job.jobId, outcome: 'DELIVERED' });
      continue;
    }

    failsMap[job.endpointId] = currentFails + 1;
    const nextAttempt = job.attempt + 1;
    if (nextAttempt >= config.maxAttempts) {
      dlqIds.push(job.jobId);
      trace.push({ jobId: job.jobId, outcome: 'MAX_ATTEMPTS_DLQ' });
    } else {
      const delay = config.baseDelayMs * Math.pow(2, job.attempt);
      retrySchedule.push({
        jobId: job.jobId,
        nextAttempt,
        runAtMs: nowMs + delay
      });
      trace.push({ jobId: job.jobId, outcome: 'RETRY_SCHEDULED' });
    }
  }

  return { deliveredIds, retrySchedule, dlqIds, trace };
}`,
      hints: [
        'Copy `endpointStates` counts into a local working map so mutations update sequentially within the batch without mutating inputs.',
        'Trip immediately to `CIRCUIT_OPEN_DLQ` once `consecutiveFailures >= config.circuitThreshold`, otherwise schedule exponential delay `baseDelayMs * Math.pow(2, job.attempt)`.'
      ],
      tests: [
        {
          description: 'Delivers healthy endpoint, schedules exponential retry, and trips circuit on failing tenant',
          input: [
            [
              { jobId: 'j1', endpointId: 'epA', attempt: 1, httpStatus: 503 },
              { jobId: 'j2', endpointId: 'epA', attempt: 0, httpStatus: 503 },
              { jobId: 'j3', endpointId: 'epB', attempt: 0, httpStatus: 200 }
            ],
            { epA: { consecutiveFailures: 2 }, epB: { consecutiveFailures: 1 } },
            { maxAttempts: 4, baseDelayMs: 1000, circuitThreshold: 3 },
            10000
          ],
          expected: {
            deliveredIds: ['j3'],
            retrySchedule: [{ jobId: 'j1', nextAttempt: 2, runAtMs: 12000 }],
            dlqIds: ['j2'],
            trace: [
              { jobId: 'j1', outcome: 'RETRY_SCHEDULED' },
              { jobId: 'j2', outcome: 'CIRCUIT_OPEN_DLQ' },
              { jobId: 'j3', outcome: 'DELIVERED' }
            ]
          }
        },
        {
          description: 'Archives retry-exhausted job cleanly to MAX_ATTEMPTS_DLQ',
          input: [
            [{ jobId: 'j9', endpointId: 'epC', attempt: 2, httpStatus: 500 }],
            {},
            { maxAttempts: 3, baseDelayMs: 500, circuitThreshold: 10 },
            0
          ],
          expected: {
            deliveredIds: [],
            retrySchedule: [],
            dlqIds: ['j9'],
            trace: [{ jobId: 'j9', outcome: 'MAX_ATTEMPTS_DLQ' }]
          }
        },
        {
          description: 'Resets failure counter to 0 when endpoint recovers with 2xx',
          input: [
            [
              { jobId: 'ok', endpointId: 'epX', attempt: 0, httpStatus: 202 },
              { jobId: 'flaky', endpointId: 'epX', attempt: 0, httpStatus: 502 }
            ],
            { epX: { consecutiveFailures: 2 } },
            { maxAttempts: 3, baseDelayMs: 1000, circuitThreshold: 3 },
            5000
          ],
          expected: {
            deliveredIds: ['ok'],
            retrySchedule: [{ jobId: 'flaky', nextAttempt: 1, runAtMs: 6000 }],
            dlqIds: [],
            trace: [
              { jobId: 'ok', outcome: 'DELIVERED' },
              { jobId: 'flaky', outcome: 'RETRY_SCHEDULED' }
            ]
          }
        }
      ]
    },
    {
      id: 'api-48',
      title: 'WebSocket Level-2 Order Book Snapshot & Delta Reconciler',
      tier: 'Tier 6: Architect NexusTrade Engine',
      difficulty: 'Expert',
      xp: 300,
      conceptExplanation: `
        <p>Pushing an entire 500-level Level-2 Order Book over WebSockets 100 times/second saturates bandwidth instantly! Exchanges stream tiny <strong>incremental delta updates</strong> (<code>price, qty</code>, where <code>qty === 0</code> removes that price level)—requiring an exact <strong>REST Snapshot + Buffered Delta Reconciliation</strong> protocol on startup so zero ticks vanish between subscribing to WebSocket and fetching the initial REST snapshot!</p>
        <h4>Exchange Sync Protocol</h4>
        <ul>
          <li><strong>Step 1:</strong> Connect WebSocket first and buffer incoming deltas.</li>
          <li><strong>Step 2:</strong> Fetch REST Snapshot (<code>snapshotSeq</code>, initial bids/asks).</li>
          <li><strong>Step 3:</strong> Discard old buffered deltas with <code>seq &lt;= snapshotSeq</code>; verify contiguous sequencing (first post-snapshot delta MUST equal <code>snapshotSeq + 1</code>, each subsequent delta <code>expectedSeq</code>)—any missing sequence triggers <code>RESYNC_SNAPSHOT</code>!</li>
        </ul>
      `,
      mendixRosetta: {
        title: 'Mendix Equivalent: Full Refresh Grid vs Snapshot + Contiguous Delta Reconciliation',
        explanation: 'Re-polling full datasets wastes 99% bandwidth under high-frequency updates. Starting a WebSocket delta buffer before fetching a versioned REST snapshot—and validating monotonic sequence continuity—keeps local state lockstep-accurate with the exchange.'
      },
      interviewQuestion: {
        targetFirms: 'Coinbase / Binance / Citadel',
        question: 'Describe the exact protocol to synchronize a client/BFF local Level-2 Order Book from a REST snapshot + WebSocket delta stream without losing updates or applying stale ticks.',
        whatInterviewerExpects: 'Open WebSocket and buffer deltas FIRST; fetch REST snapshot returning `lastUpdateId`/`seq`; discard buffered events with `seq <= snapshotSeq`; assert the first remaining delta bridges cleanly (`seq <= snapshotSeq + 1` or contiguous `nextSeq === expectedSeq`), apply `qty === 0` deletions, and resync on any sequence gap.',
        trapToAvoid: 'Fetching the REST snapshot BEFORE subscribing to the WebSocket stream—ticks firing during the HTTP RTT window are lost forever creating silent phantom liquidity!',
        modelAnswer: 'First open the WebSocket stream and buffer incoming delta frames in memory. Next, fetch the authoritative REST snapshot carrying <code>snapshotSeq</code>. Discard buffered events whose <code>seq &lt;= snapshotSeq</code> (already reflected in the snapshot). Verify strict continuity: the very next delta must start at <code>snapshotSeq + 1</code> and step monotonically without gaps (if a gap occurs, immediately abort and trigger <code>RESYNC_SNAPSHOT</code>). Apply updates cleanly (deleting price levels when <code>qty === 0</code>) and maintain sorted bid-descending / ask-ascending ladders.'
      },
      beginnerGuide: `
        <h3>Keeping a Live WebSocket Order Book 100% Synced Without Gaps</h3>
              <p>A live Level-2 Order Book has hundreds of Bid and Ask price levels updating 100 times/second. Re-sending the whole book every 10ms wastes huge bandwidth, so exchanges send one initial <strong>REST Snapshot</strong> (<code>seq: 1000</code>) and then stream tiny <strong>WebSocket Deltas</strong> (<code>seq: 1001, 1002, ...</code>). But here is the subtle trap: if you fetch the REST snapshot FIRST and subscribe to WebSocket SECOND, ticks <code>1001</code> and <code>1002</code> happen while the HTTP call is in flight—and vanish forever!</p>
              <h4>What Breaks in APIs Without It</h4>
              <ul>
                <li><strong>Lost Updates Between REST &amp; WS:</strong> Fetching snapshot before opening WebSocket drops intermediate fills and leaves phantom orders on screen!</li>
                <li><strong>Silent Sequence Gaps:</strong> Applying <code>seq: 1005</code> right after <code>seq: 1003</code> leaves stale ghost liquidity on the ladder unless you detect the gap and resync!</li>
              </ul>
              <h4>Step-by-Step Mental Model</h4>
              <ol>
                <li><strong>Open WebSocket first</strong> and buffer incoming deltas in memory.</li>
                <li><strong>Fetch REST Snapshot</strong> with <code>snapshotSeq</code> and load initial bid/ask maps.</li>
                <li><strong>Discard stale deltas</strong> with <code>seq &lt;= snapshotSeq</code> (already included in the snapshot).</li>
                <li><strong>Verify strict continuity:</strong> the first applied delta MUST be <code>snapshotSeq + 1</code>, stepping +1 per frame. Set price level qty, delete level when <code>qty === 0</code>, and trigger <code>RESYNC_SNAPSHOT</code> on any gap!</li>
              </ol>
      `,
      mendixComparison: {
        inMendix: "Mendix grids reload the entire dataset on refresh—simple for low-frequency business forms, yet unusable at 100 updates/second.",
        inFullStack: "Real-time trading UIs/BFFs buffer WebSocket deltas before fetching a versioned REST snapshot, reconcile monotonically by <code>seq</code>, and maintain sorted bid-descending / ask-ascending ladders in memory.",
        mentalBridge: "Snapshot + Delta Reconciliation is like taking a photograph of a busy scoreboard while recording every point change on video—then fast-forwarding the tape from the exact frame of the photo."
      },
      realtimeExample: {
        title: "Exchange L2 Order Book Snapshot & Delta Reconciler (Client/BFF)",
        scenario: "NexusTrade’s WebSocket order-book feed buffers deltas during startup, fetches the REST snapshot, discards overlapping sequences, and automatically resyncs if a packet gap occurs.",
        code: "// lib/orderbook/sync-engine.ts\nexport async function syncOrderBook(symbol: string, onDesync: () => void) {\n  const buffer: Array<{ seq: number; side: 'bid'|'ask'; price: number; qty: number }> = [];\n  let syncedSeq: number | null = null;\n\n  const ws = new WebSocket('wss://stream.nexustrade.com/depth/' + symbol);\n  ws.onmessage = (ev) => {\n    const delta = JSON.parse(ev.data);\n    if (syncedSeq === null) { buffer.push(delta); return; }\n    if (delta.seq !== syncedSeq + 1) { ws.close(); onDesync(); return; }\n    applyDelta(delta);\n    syncedSeq = delta.seq;\n  };\n\n  const snap = await fetch('/api/v1/depth/' + symbol).then(r => r.json());\n  loadSnapshot(snap);\n  syncedSeq = snap.snapshotSeq;\n\n  for (const d of buffer.filter(x => x.seq > snap.snapshotSeq)) {\n    if (d.seq !== syncedSeq + 1) { ws.close(); onDesync(); return; }\n    applyDelta(d);\n    syncedSeq = d.seq;\n  }\n}",
        walkthrough: "Notice the exact startup order: <code>new WebSocket()</code> starts buffering BEFORE <code>fetch(\"/api/v1/depth/...\")</code> fires. Any gap during catch-up or live streaming aborts immediately and triggers <code>onDesync()</code> rather than displaying corrupted bid/ask prices."
      },
      interviewQuestions: [
        {
          "targetFirms": "Coinbase / Binance / Citadel",
          "question": "Describe the exact protocol to synchronize a client/BFF local Level-2 Order Book from a REST snapshot + WebSocket delta stream without losing updates or applying stale ticks.",
          "whatInterviewerExpects": "Open WebSocket and buffer deltas FIRST; fetch REST snapshot returning `lastUpdateId`/`seq`; discard buffered events with `seq <= snapshotSeq`; assert the first remaining delta bridges cleanly (`seq <= snapshotSeq + 1` or contiguous `nextSeq === expectedSeq`), apply `qty === 0` deletions, and resync on any sequence gap.",
          "trapToAvoid": "Fetching the REST snapshot BEFORE subscribing to the WebSocket stream—ticks firing during the HTTP RTT window are lost forever creating silent phantom liquidity!",
          "modelAnswer": "First open the WebSocket stream and buffer incoming delta frames in memory. Next, fetch the authoritative REST snapshot carrying <code>snapshotSeq</code>. Discard buffered events whose <code>seq &lt;= snapshotSeq</code> (already reflected in the snapshot). Verify strict continuity: the very next delta must start at <code>snapshotSeq + 1</code> and step monotonically without gaps (if a gap occurs, immediately abort and trigger <code>RESYNC_SNAPSHOT</code>). Apply updates cleanly (deleting price levels when <code>qty === 0</code>) and maintain sorted bid-descending / ask-ascending ladders."
        },
        {
          "targetFirms": "Coinbase / Binance / Citadel",
          "question": "In a client-side Level-2 Order Book storing 500 price levels updating 100 times/second, how do you avoid sluggish React re-renders on every single WebSocket frame?",
          "whatInterviewerExpects": "Keep mutable bid/ask <code>Map</code> structures outside React state and batch/throttle UI snapshots on <code>requestAnimationFrame</code> (e.g. max 60fps or 100ms UI paint ticks) rather than calling <code>setState</code> 100+ times/sec!",
          "trapToAvoid": "Calling <code>setBook({ ...book })</code> inside <code>ws.onmessage</code> for every single incoming exchange delta!",
          "modelAnswer": "Apply high-frequency deltas directly into an in-memory mutable order-book structure outside React state, and flush an immutable top-N slice to React via <code>requestAnimationFrame</code> (or 50–100ms batching) so the DOM paints smoothly at 60 FPS without GC churn."
        },
        {
          "targetFirms": "Binance / Jane Street",
          "question": "What happens if the WebSocket stream already started at <code>seq: 1050</code> while the REST snapshot returned <code>snapshotSeq: 1000</code> (missing 1001..1049)?",
          "whatInterviewerExpects": "Checking <code>firstPostSnapshotDelta.seq === snapshotSeq + 1</code> catches the gap immediately—you must discard and re-fetch a newer REST snapshot (or wait briefly for a fresher snapshot) while keeping the WebSocket buffer open!",
          "trapToAvoid": "Applying <code>seq: 1050</code> on top of <code>snapshotSeq: 1000</code> anyway!",
          "modelAnswer": "If the earliest buffered delta has <code>seq &gt; snapshotSeq + 1</code>, events between the snapshot and stream start were missed. Immediately reject the stale snapshot and fetch a fresh REST snapshot whose <code>snapshotSeq</code> overlaps the buffered WebSocket stream."
        }
      ],
      problemStatement: `
        <p>Implement <code>compressDeltaOrderBook(snapshot, deltas, topDepth)</code> reconciling a REST snapshot with buffered WebSocket deltas.</p>
        <ul>
          <li><code>snapshot</code>: <code>{ snapshotSeq: number, bids: Array&lt;[number, number]&gt;, asks: Array&lt;[number, number]&gt; }</code> (<code>[price, qty]</code> tuples).</li>
          <li><code>deltas</code>: ordered array of <code>{ seq: number, bids?: Array&lt;[number, number]&gt;, asks?: Array&lt;[number, number]&gt; }</code>.</li>
          <li>Discard any delta with <code>delta.seq &lt;= snapshot.snapshotSeq</code> cleanly (<code>discardedStale++</code>).</li>
          <li>Maintain <code>expectedSeq = snapshot.snapshotSeq + 1</code>. For each non-stale delta:
            <ul>
              <li>If <code>delta.seq !== expectedSeq</code> &rarr; sequence gap detected! Stop and return <code>{ synced: false, action: 'RESYNC_SNAPSHOT', currentSeq: expectedSeq - 1, appliedCount, discardedStale, topBids: [], topAsks: [] }</code>.</li>
              <li>Apply bid/ask <code>[price, qty]</code> entries: if <code>qty === 0</code> delete that price level; else set level to <code>qty</code>. Increment <code>appliedCount</code> and advance <code>expectedSeq++</code>.</li>
            </ul>
          </li>
          <li>Sort surviving bids descending by price (<code>b[0] - a[0]</code>) and asks ascending by price (<code>a[0] - b[0]</code>), sliced to <code>topDepth</code>.</li>
          <li>Return <code>{ synced: true, action: 'IN_SYNC', currentSeq: expectedSeq - 1, appliedCount, discardedStale, topBids, topAsks }</code>.</li>
        </ul>
        <pre><code>// Discards seq <= snapshotSeq, deletes levels with qty=0, and aborts to RESYNC_SNAPSHOT on seq gap!</code></pre>
      `,
      functionName: 'compressDeltaOrderBook',
      starterCode: `/**
 * Reconciles an Order Book REST snapshot with contiguous WebSocket delta frames.
 * @param {{snapshotSeq: number, bids: Array<[number, number]>, asks: Array<[number, number]>}} snapshot
 * @param {Array<{seq: number, bids?: Array<[number, number]>, asks?: Array<[number, number]>}>} deltas
 * @param {number} topDepth
 * @returns {{synced: boolean, action: string, currentSeq: number, appliedCount: number, discardedStale: number, topBids: Array<[number, number]>, topAsks: Array<[number, number]>}}
 */
function compressDeltaOrderBook(snapshot, deltas, topDepth) {
  // Implement
}`,
      referenceSolution: `function compressDeltaOrderBook(snapshot, deltas, topDepth) {
  const bidMap = {};
  const askMap = {};

  const initBids = snapshot.bids || [];
  for (let i = 0; i < initBids.length; i++) {
    if (initBids[i][1] > 0) bidMap[initBids[i][0]] = initBids[i][1];
  }
  const initAsks = snapshot.asks || [];
  for (let i = 0; i < initAsks.length; i++) {
    if (initAsks[i][1] > 0) askMap[initAsks[i][0]] = initAsks[i][1];
  }

  let expectedSeq = snapshot.snapshotSeq + 1;
  let discardedStale = 0;
  let appliedCount = 0;

  for (let i = 0; i < deltas.length; i++) {
    const d = deltas[i];
    if (d.seq <= snapshot.snapshotSeq) {
      discardedStale++;
      continue;
    }

    if (d.seq !== expectedSeq) {
      return {
        synced: false,
        action: 'RESYNC_SNAPSHOT',
        currentSeq: expectedSeq - 1,
        appliedCount,
        discardedStale,
        topBids: [],
        topAsks: []
      };
    }

    const db = d.bids || [];
    for (let j = 0; j < db.length; j++) {
      const price = db[j][0];
      const qty = db[j][1];
      if (qty === 0) delete bidMap[price];
      else bidMap[price] = qty;
    }

    const da = d.asks || [];
    for (let j = 0; j < da.length; j++) {
      const price = da[j][0];
      const qty = da[j][1];
      if (qty === 0) delete askMap[price];
      else askMap[price] = qty;
    }

    appliedCount++;
    expectedSeq++;
  }

  const topBids = Object.keys(bidMap)
    .map(p => [Number(p), bidMap[p]])
    .sort((a, b) => b[0] - a[0])
    .slice(0, topDepth);

  const topAsks = Object.keys(askMap)
    .map(p => [Number(p), askMap[p]])
    .sort((a, b) => a[0] - b[0])
    .slice(0, topDepth);

  return {
    synced: true,
    action: 'IN_SYNC',
    currentSeq: expectedSeq - 1,
    appliedCount,
    discardedStale,
    topBids,
    topAsks
  };
}`,
      hints: [
        'Skip buffered deltas with `d.seq <= snapshot.snapshotSeq` first, then strictly assert `d.seq === expectedSeq`.',
        'Delete price keys when delta `qty === 0`, sort bids descending (`b[0] - a[0]`), and sort asks ascending (`a[0] - b[0]`).'
      ],
      tests: [
        {
          description: 'Discards stale deltas, deletes zero-qty price levels, and returns sorted topDepth book',
          input: [
            { snapshotSeq: 100, bids: [[100, 5], [99, 10]], asks: [[101, 4], [102, 8]] },
            [
              { seq: 99, bids: [[100, 999]] },
              { seq: 100, bids: [[98, 2]] },
              { seq: 101, bids: [[99, 0], [100.5, 3]], asks: [[101, 2]] }
            ],
            2
          ],
          expected: {
            synced: true,
            action: 'IN_SYNC',
            currentSeq: 101,
            appliedCount: 1,
            discardedStale: 2,
            topBids: [[100.5, 3], [100, 5]],
            topAsks: [[101, 2], [102, 8]]
          }
        },
        {
          description: 'Detects sequence gap past snapshotSeq + 1 and triggers RESYNC_SNAPSHOT',
          input: [
            { snapshotSeq: 50, bids: [[100, 1]], asks: [[101, 1]] },
            [{ seq: 52, bids: [[100, 2]] }],
            5
          ],
          expected: {
            synced: false,
            action: 'RESYNC_SNAPSHOT',
            currentSeq: 50,
            appliedCount: 0,
            discardedStale: 0,
            topBids: [],
            topAsks: []
          }
        },
        {
          description: 'Stays IN_SYNC cleanly on snapshot alone when deltas array is empty',
          input: [
            { snapshotSeq: 10, bids: [[50, 2]], asks: [[51, 3]] },
            [],
            5
          ],
          expected: {
            synced: true,
            action: 'IN_SYNC',
            currentSeq: 10,
            appliedCount: 0,
            discardedStale: 0,
            topBids: [[50, 2]],
            topAsks: [[51, 3]]
          }
        }
      ]
    },
    {
      id: 'api-49',
      title: 'Google SRE Multi-Window SLO Error-Budget Burn-Rate Evaluator',
      tier: 'Tier 6: Architect NexusTrade Engine',
      difficulty: 'Expert',
      xp: 300,
      conceptExplanation: `
        <p>Naively paging on-call engineers whenever 5xx error rate touches 1% for 1 minute creates devastating <strong>Alert Fatigue</strong> on harmless brief blips—yet waiting for a monthly budget exhaustion notices outages too late! Google SRE solves both via <strong>Multi-Window, Multi-Burn-Rate SLO Alerting</strong>!</p>
        <h4>How Google SRE Burn-Rate Windows Work</h4>
        <ul>
          <li>For a <code>99.9%</code> SLO (error budget = <code>0.001</code>): burning 1x consumes 100% of your 30-day budget in 30 days; burning <strong>14.4x</strong> eats 2% of your monthly budget in just <strong>1 hour</strong>!</li>
          <li><strong>Dual-Window Verification (No Stale Tails!):</strong> Every tier checks BOTH a long window (e.g. 1h burn >= 14.4x) AND a short confirmation window (5m burn >= 14.4x)—firing <code>PAGE_CRITICAL</code> immediately during real incidents while shutting off rapidly once mitigated!</li>
        </ul>
      `,
      mendixRosetta: {
        title: 'Mendix Equivalent: Basic Up/Down Uptime Ping vs Google SRE Multi-Window SLO Burn Rate',
        explanation: 'Simple 500-error threshold alerts either page engineers constantly over minor blips or miss slow 2% leakage until SLA breaches occur. Multi-window burn-rate gates page immediately only when fast AND confirmation windows jointly erode error budget.'
      },
      interviewQuestion: {
        targetFirms: 'Google / Datadog / Stripe',
        question: 'Explain why Google SRE Workbook recommends Multi-Window Multi-Burn-Rate alerting (e.g., 5m+1h at 14.4x and 30m+6h at 6x) over raw error-rate thresholds.',
        whatInterviewerExpects: 'Tying alert severity directly to percentage of monthly error budget consumed per hour keeps pages proportional to user pain; pairing short confirmation window (1/12th of long window) eliminates slow-reset "stale alert tails" after mitigation while filtering ultra-brief spikes.',
        trapToAvoid: 'Checking ONLY the 1-hour error rate for paging—even after you roll back a bad deploy in 4 minutes, the 1-hour average remains above threshold for 55 more minutes!',
        modelAnswer: 'For a 99.9% monthly SLO (<code>errorBudget = 0.001</code>), a <strong>14.4x burn rate</strong> (1.44% error rate) consumes 2% of the monthly budget in 1 hour—warranting an immediate <code>PAGE_CRITICAL</code> alert. Pairing BOTH a long window and a short confirmation window (e.g. <code>1h >= 14.4x AND 5m >= 14.4x</code>) gives high precision AND rapid reset: brief 1-minute blips don’t raise the 1h average, and once an outage is mitigated, the 5m window clears within minutes instead of staying noisy for an entire hour.'
      },
      beginnerGuide: `
        <h3>Alerting Like Google SRE: Multi-Window SLO Error-Budget Burn Rates</h3>
              <p>How should your API wake up an on-call engineer at 3:00 AM? If you page whenever 5xx errors hit 1% for 1 minute, engineers get woken up constantly by brief 30-second network blips (<strong>Alert Fatigue</strong>). If you wait until the whole month’s error budget runs out, customers suffer an outage for hours before anyone gets paged! Google SRE solves this with <strong>Multi-Window Burn-Rate Alerts</strong>.</p>
              <h4>What Breaks in APIs Without It</h4>
              <ul>
                <li><strong>Alert Fatigue vs Slow Detection:</strong> Raw static error thresholds fail both on brief spikes and on slow 2% brownouts.</li>
                <li><strong>Stale Alert Tails:</strong> Checking ONLY a 1-hour average means even 4 minutes after you roll back a bad deploy, the alert keeps ringing for 55 more minutes!</li>
              </ul>
              <h4>Step-by-Step Mental Model</h4>
              <ol>
                <li>Compute monthly <code>errorBudget = 1 - sloTarget</code> (for <code>99.9%</code> SLO, budget is <code>0.001</code>).</li>
                <li>Convert each window’s error rate into a <strong>burn rate</strong>: <code>errorRate / errorBudget</code> (<code>14.4x</code> burn eats 2% of monthly budget in just 1 hour!).</li>
                <li>Require BOTH a long window AND a short confirmation window (<code>1h &gt;= 14.4x AND 5m &gt;= 14.4x</code>) for <code>PAGE_CRITICAL</code>, or (<code>6h &gt;= 6x AND 30m &gt;= 6x</code>) for <code>PAGE_HIGH</code>, or (<code>3d &gt;= 1x AND 6h &gt;= 1x</code>) for <code>TICKET_LOW</code>!</li>
              </ol>
      `,
      mendixComparison: {
        inMendix: "Basic uptime monitors ping <code>/health</code> every minute or fire static \"500 count &gt; 10\" emails, creating noisy false pages without tying impact to monthly SLA budgets.",
        inFullStack: "Modern observability pipelines (Prometheus/Datadog SLOs) evaluate multi-window burn rates directly against your <code>99.9%</code> / <code>99.95%</code> error budget—paging immediately on real incidents and auto-resolving within minutes of rollback.",
        mentalBridge: "Burn-rate alerting measures how fast a leak is draining your monthly reliability bank account—and checks both a 1-hour gauge and a 5-minute gauge so alarms silence quickly once fixed."
      },
      realtimeExample: {
        title: "Prometheus / Datadog Multi-Window Burn-Rate Rule Logic (99.9% SLO)",
        scenario: "NexusTrade evaluates 5m+1h (14.4x) and 30m+6h (6x) burn windows on its Order API so critical outages page within 2 minutes while resolved rollbacks clear in under 5 minutes.",
        code: "// monitoring/slo-burn-evaluator.ts\nexport function evaluateOrderApiSlo(sloTarget: number, rates: { m5: number; h1: number; m30: number; h6: number; h6d?: number; d3: number }) {\n  const budget = 1 - sloTarget; // e.g. 0.001 for 99.9%\n  const burn = (r: number) => r / budget;\n\n  if (burn(rates.h1) >= 14.4 && burn(rates.m5) >= 14.4) {\n    return { severity: 'PAGE_CRITICAL', burn1h: burn(rates.h1) };\n  }\n  if (burn(rates.h6) >= 6 && burn(rates.m30) >= 6) {\n    return { severity: 'PAGE_HIGH', burn6h: burn(rates.h6) };\n  }\n  if (burn(rates.d3) >= 1 && burn(rates.h6) >= 1) {\n    return { severity: 'TICKET_LOW', burn3d: burn(rates.d3) };\n  }\n  return { severity: 'OK' };\n}",
        walkthrough: "Notice the pair check in every branch: <code>h1 &gt;= 14.4 &amp;&amp; m5 &gt;= 14.4</code> guarantees a 1-minute spike never wakes anyone up (<code>h1</code> stays low), AND once a rollback fixes <code>m5</code>, the page clears immediately instead of lingering for 55 minutes."
      },
      interviewQuestions: [
        {
          "targetFirms": "Google / Datadog / Stripe",
          "question": "Explain why Google SRE Workbook recommends Multi-Window Multi-Burn-Rate alerting (e.g., 5m+1h at 14.4x and 30m+6h at 6x) over raw error-rate thresholds.",
          "whatInterviewerExpects": "Tying alert severity directly to percentage of monthly error budget consumed per hour keeps pages proportional to user pain; pairing short confirmation window (1/12th of long window) eliminates slow-reset \"stale alert tails\" after mitigation while filtering ultra-brief spikes.",
          "trapToAvoid": "Checking ONLY the 1-hour error rate for paging—even after you roll back a bad deploy in 4 minutes, the 1-hour average remains above threshold for 55 more minutes!",
          "modelAnswer": "For a 99.9% monthly SLO (<code>errorBudget = 0.001</code>), a <strong>14.4x burn rate</strong> (1.44% error rate) consumes 2% of the monthly budget in 1 hour—warranting an immediate <code>PAGE_CRITICAL</code> alert. Pairing BOTH a long window and a short confirmation window (e.g. <code>1h >= 14.4x AND 5m >= 14.4x</code>) gives high precision AND rapid reset: brief 1-minute blips don’t raise the 1h average, and once an outage is mitigated, the 5m window clears within minutes instead of staying noisy for an entire hour."
        },
        {
          "targetFirms": "Google / Datadog / Stripe",
          "question": "If your API serves very low traffic overnight (say 10 requests in 5 minutes), how can a single failed request falsely trigger a 14.4x burn rate?",
          "whatInterviewerExpects": "At 10 req/5m, 1 single 500 error = 10% error rate = 100x burn! Low-QPS endpoints need a minimum request-count gate (or longer evaluation/synthetic canary traffic) before paging.",
          "trapToAvoid": "Applying strict 5-minute burn-rate percentages blindly to low-traffic B2B endpoints at 3 AM!",
          "modelAnswer": "Percentage burn rates become statistically noisy at tiny sample sizes: 1 failed request out of 10 equals a 10% error rate (100x burn for a 99.9% SLO!). Guard low-QPS routes with a minimum sample threshold (e.g. at least N requests in the window) or aggregate across broader tier SLOs."
        },
        {
          "targetFirms": "Google / Cloudflare",
          "question": "Should client <code>4xx</code> errors (like <code>400 Bad Request</code> or <code>404</code>) count against your server availability SLO error budget?",
          "whatInterviewerExpects": "No—client syntax mistakes (<code>400</code>, <code>401</code>, <code>403</code>, <code>404</code>, <code>422</code>) are valid server responses; only server failures (<code>5xx</code> and unexpected timeouts/504s) count as \"bad events\" in availability SLIs (unless a buggy deploy starts returning false 400s, caught by separate validation/traffic-drop alerts).",
          "trapToAvoid": "Counting 401/404 bot scans inside your availability error budget—one vulnerability scanner would burn your whole monthly budget!",
          "modelAnswer": "Exclude expected <code>4xx</code> responses from your availability SLI denominator/numerator—otherwise an external bot scanning random URLs (<code>404</code>) or bad passwords (<code>401</code>) would trigger fake <code>PAGE_CRITICAL</code> outages. Count <code>5xx</code> and server-side timeouts as bad events."
        }
      ],
      problemStatement: `
        <p>Implement <code>auditSloErrorBudgetBurn(sloTarget, errorRates)</code> implementing Google SRE multi-window burn-rate alerting.</p>
        <ul>
          <li><code>sloTarget</code>: target availability fraction (e.g. <code>0.999</code> &rarr; <code>errorBudget = 1 - sloTarget = 0.001</code>).</li>
          <li><code>errorRates</code>: object containing observed failure rates <code>{ m5, h1, m30, h6, h2, h24 }</code> (each decimal fraction <code>errors / total</code>, e.g. <code>0.02</code> = 2%).</li>
          <li>Compute burn rate per window as <code>burn(rate) = Math.round((rate / errorBudget) * 100) / 100</code>.</li>
          <li>Evaluate multi-window rules strictly in severity priority:
            <ol>
              <li><strong>Critical Page:</strong> <code>burn5m &gt;= 14.4 &amp;&amp; burn1h &gt;= 14.4</code> &rarr; <code>severity: 'PAGE_CRITICAL'</code>.</li>
              <li><strong>High Page:</strong> <code>burn30m &gt;= 6 &amp;&amp; burn6h &gt;= 6</code> &rarr; <code>severity: 'PAGE_HIGH'</code>.</li>
              <li><strong>Low Ticket:</strong> <code>burn2h &gt;= 1 &amp;&amp; burn24h &gt;= 1</code> &rarr; <code>severity: 'TICKET'</code>.</li>
              <li><strong>Healthy:</strong> otherwise <code>severity: 'OK'</code>.</li>
            </ol>
          </li>
          <li>Return <code>{ severity, errorBudget, burnRates: { m5, h1, m30, h6, h2, h24 } }</code>.</li>
        </ul>
        <pre><code>// sloTarget 0.999 (budget 0.001), m5=0.015 (15x) & h1=0.015 (15x) => PAGE_CRITICAL</code></pre>
      `,
      functionName: 'auditSloErrorBudgetBurn',
      starterCode: `/**
 * Evaluates Google SRE multi-window SLO error-budget burn rates into PAGE_CRITICAL/PAGE_HIGH/TICKET/OK.
 * @param {number} sloTarget
 * @param {{m5: number, h1: number, m30: number, h6: number, h2: number, h24: number}} errorRates
 * @returns {{severity: string, errorBudget: number, burnRates: {m5: number, h1: number, m30: number, h6: number, h2: number, h24: number}}}
 */
function auditSloErrorBudgetBurn(sloTarget, errorRates) {
  // Implement
}`,
      referenceSolution: `function auditSloErrorBudgetBurn(sloTarget, errorRates) {
  const errorBudget = Math.round((1 - sloTarget) * 1e9) / 1e9;
  function burn(rate) {
    return Math.round((rate / errorBudget) * 100) / 100;
  }

  const burnRates = {
    m5: burn(errorRates.m5),
    h1: burn(errorRates.h1),
    m30: burn(errorRates.m30),
    h6: burn(errorRates.h6),
    h2: burn(errorRates.h2),
    h24: burn(errorRates.h24)
  };

  let severity = 'OK';
  if (burnRates.m5 >= 14.4 && burnRates.h1 >= 14.4) {
    severity = 'PAGE_CRITICAL';
  } else if (burnRates.m30 >= 6 && burnRates.h6 >= 6) {
    severity = 'PAGE_HIGH';
  } else if (burnRates.h2 >= 1 && burnRates.h24 >= 1) {
    severity = 'TICKET';
  }

  return { severity, errorBudget, burnRates };
}`,
      hints: [
        'Round `errorBudget = 1 - sloTarget` cleanly against IEEE-754 floating-point drift (e.g. `* 1e9 / 1e9`).',
        'Require BOTH the short confirmation window and long window to breach their threshold before escalating.'
      ],
      tests: [
        {
          description: 'Pages critically when both 5m and 1h burn rates exceed 14.4x error budget',
          input: [0.999, { m5: 0.015, h1: 0.016, m30: 0.008, h6: 0.004, h2: 0.005, h24: 0.002 }],
          expected: {
            severity: 'PAGE_CRITICAL',
            errorBudget: 0.001,
            burnRates: { m5: 15, h1: 16, m30: 8, h6: 4, h2: 5, h24: 2 }
          }
        },
        {
          description: 'Avoids paging when incident was just mitigated (1h still high but 5m recovered to 0)',
          input: [0.999, { m5: 0, h1: 0.02, m30: 0.005, h6: 0.005, h2: 0.002, h24: 0.002 }],
          expected: {
            severity: 'TICKET',
            errorBudget: 0.001,
            burnRates: { m5: 0, h1: 20, m30: 5, h6: 5, h2: 2, h24: 2 }
          }
        },
        {
          description: 'Returns OK when all windows remain well inside monthly budget burn rates',
          input: [0.999, { m5: 0.0005, h1: 0.0005, m30: 0.0005, h6: 0.0005, h2: 0.0005, h24: 0.0005 }],
          expected: {
            severity: 'OK',
            errorBudget: 0.001,
            burnRates: { m5: 0.5, h1: 0.5, m30: 0.5, h6: 0.5, h2: 0.5, h24: 0.5 }
          }
        }
      ]
    },
    {
      id: 'api-50',
      title: 'End-to-End NexusTrade Decoupled Gateway & Idempotent Order Engine',
      tier: 'Tier 6: Architect NexusTrade Engine',
      difficulty: 'Expert',
      xp: 300,
      conceptExplanation: `
        <p>Congratulations on reaching the final unit of Track 3! Here you unify every architectural pillar of <strong>Capstone 3 (Next.js 15 App Router &amp; Idempotent Gateway)</strong> into one cohesive, production-hardened execution pipeline for <strong>NexusTrade Enterprise</strong>!</p>
        <h4>Strict Gateway Defense-in-Depth Pipeline</h4>
        <ul>
          <li><strong>1. CORS Origin Perimeter:</strong> Verify request <code>Origin</code> against allowed origins before touching auth or compute (<code>403</code>).</li>
          <li><strong>2. Zero-Trust JWT Auth + RBAC:</strong> Enforce valid unexpired session and <code>TRADER</code> / <code>ADMIN</code> role (<code>401</code> / <code>403</code>).</li>
          <li><strong>3. Rate Limit Shield:</strong> Block bursts exceeding tenant quota (<code>429</code>).</li>
          <li><strong>4. Strict Order DTO Schema:</strong> Validate symbol, side (<code>BUY</code>/<code>SELL</code>), positive integer <code>qty</code>, positive <code>price</code> (<code>400</code>).</li>
          <li><strong>5. Stripe-Grade Idempotency Lock:</strong> Detect <code>IN_PROGRESS</code> conflicts (<code>409</code>), payload hash mismatches (<code>422</code>), and exact replays (<code>201 replayed: true</code>).</li>
          <li><strong>6. Outbox + Next.js 15 RevalidateTag + Trace Context:</strong> Commit order + Outbox event atomically and emit Next.js Data Cache tag invalidations (<code>orders:&lt;userId&gt;</code>, <code>portfolio:&lt;userId&gt;</code>)!</li>
        </ul>
      `,
      mendixRosetta: {
        title: 'Mendix Equivalent: Monolithic Action Flow vs Decoupled Next.js 15 + Idempotent API Gateway',
        explanation: 'Combining browser CORS guard, Zero-Trust JWT RBAC, Redis rate limiting, strict Zod DTO parsing, ACID Idempotency + Transactional Outbox writes, and Next.js 15 revalidateTag cache busting replaces tightly coupled low-code monolith flows with an institutional FAANG-grade architecture.'
      },
      interviewQuestion: {
        targetFirms: 'Stripe / Robinhood / Google',
        question: 'Walk step-by-step through the exact middleware and backend lifecycle when a user clicks "Place Order" inside your Next.js 15 + Node.js Decoupled Gateway architecture.',
        whatInterviewerExpects: 'Ordered pipeline: CORS/Origin check -> JWT/JWKS authentication & RBAC -> Distributed Redis Rate Limit -> Strict DTO validation -> Atomic Idempotency claim -> ACID Postgres commit (Order + Outbox) -> Outbox CDC relay -> Next.js revalidateTag() -> W3C traceId response.',
        trapToAvoid: 'Executing `revalidateTag()` or publishing Kafka BEFORE the PostgreSQL transaction commits—cached RSC refreshes read pre-commit stale rows or phantom events leak!',
        modelAnswer: 'Clicking Place Order dispatches a request carrying a client-generated UUID <code>Idempotency-Key</code> and W3C <code>traceparent</code>. The gateway validates <code>Origin</code>/CORS (403) and verifies the Zero-Trust JWT + RBAC role (401/403), then checks the Redis sliding-window rate limiter (429) and parses the payload with Zod (400). Next, it atomically claims the Idempotency key inside PostgreSQL (returning 409 on active lock, 422 on payload mismatch, or replaying saved 201 JSON on network retry), commits the Order, Hold ledger update, and Transactional Outbox row in one ACID transaction, fires Next.js 15 <code>revalidateTag()</code> after commit, and logs telemetry asynchronously via <code>after()</code>.'
      },
      beginnerGuide: `
        <h3>Putting Every Pillar Together in the NexusTrade Capstone Gateway</h3>
              <p>Welcome to the final boss of Track 3! In real production systems, none of the 49 concepts you just learned live in isolation—they form an <strong>ordered defense-in-depth pipeline</strong>. When a trader clicks "Place Order" in React 18 / Next.js 15, every single request passes sequentially through Perimeter Security, Identity, Quota, Schema Hygiene, Idempotency, Atomic Persistence, Cache Revalidation, and Distributed Tracing!</p>
              <h4>What Breaks in APIs Without Ordering This Pipeline</h4>
              <ul>
                <li><strong>Expensive Checks Before Cheap Rejects:</strong> Running PostgreSQL idempotency locks before verifying JWT auth or Zod schemas lets unauthenticated attackers lock database rows!</li>
                <li><strong>Pre-Commit Cache Invalidation:</strong> Calling Next.js <code>revalidateTag()</code> BEFORE PostgreSQL commits lets concurrent readers re-populate the cache with stale pre-order data!</li>
              </ul>
              <h4>Step-by-Step Mental Model</h4>
              <ol>
                <li><strong>CORS Origin Guard (<code>403</code>):</strong> Reject untrusted browser origins at the outer perimeter.</li>
                <li><strong>Zero-Trust Auth &amp; RBAC (<code>401</code> / <code>403</code>):</strong> Verify valid, unexpired JWT and permitted trading role.</li>
                <li><strong>Rate Limit Shield (<code>429</code>):</strong> Block tenant bursts before touching databases.</li>
                <li><strong>Strict DTO Validation (<code>400</code>):</strong> Verify symbol, BUY/SELL, positive integer qty, positive price.</li>
                <li><strong>Idempotency State Machine (<code>409</code> / <code>422</code> / Replay):</strong> Enforce exactly-once execution across retries.</li>
                <li><strong>ACID Order + Outbox + Post-Commit <code>revalidateTag()</code>:</strong> Commit Order and Outbox together, then invalidate user-scoped Next.js 15 tags with full W3C <code>traceId</code>!</li>
              </ol>
      `,
      mendixComparison: {
        inMendix: "A monolithic Mendix Action Flow bundles UI session, validation, DB commit, and external REST calls inside one tightly coupled JVM thread—making edge caching, stateless JWT gateways, and Stripe-grade idempotency difficult.",
        inFullStack: "This Next.js 15 + Decoupled API Gateway separates fast Edge security/rate-limiting from ACID PostgreSQL Idempotency + Transactional Outbox writes, targeted <code>revalidateTag()</code> cache updates, and Headless Mendix OData/REST bridges.",
        mentalBridge: "Every layer in this 6-stage gateway pipeline maps directly to an enterprise requirement: Perimeter (CORS), Identity (JWT/RBAC), Protection (Rate Limit/Zod), Reliability (Idempotency/Outbox), and Speed (Next.js 15 Cache Tags)."
      },
      realtimeExample: {
        title: "Complete NexusTrade Next.js 15 Decoupled Order Gateway Handler",
        scenario: "Unifies CORS perimeter checks, Zero-Trust JWT RBAC, Redis rate limiting, Zod DTO validation, ACID Idempotency + Outbox commit, Next.js 15 revalidateTag, and after() telemetry in one clean handler.",
        code: "// app/api/v1/orders/route.ts\nimport { after } from 'next/server';\nimport { revalidateTag } from 'next/cache';\n\nexport async function POST(req: Request) {\n  const traceId = req.headers.get('traceparent') || crypto.randomUUID();\n  const origin = req.headers.get('origin');\n  if (origin && !ALLOWED_ORIGINS.has(origin)) return Response.json({ error: 'CORS' }, { status: 403 });\n\n  const user = await verifyGatewayJwt(req.headers.get('authorization')); // 401/403\n  if (!(await allowRateLimit(user.id))) return Response.json({ error: 'Rate limit' }, { status: 429 });\n\n  const dto = OrderSchema.parse(await req.json()); // 400 on invalid DTO\n  const idemKey = req.headers.get('idempotency-key')!;\n\n  const result = await executeIdempotentOrderWithOutbox(user.id, idemKey, dto, traceId);\n  if (!result.replayed) {\n    // Runs strictly AFTER PostgreSQL ACID commit!\n    revalidateTag('orders:' + user.id);\n    revalidateTag('portfolio:' + user.id);\n    after(() => emitOrderAuditSpan(traceId, user.id, result.orderId));\n  }\n  return Response.json(result, { status: result.status, headers: { 'x-trace-id': traceId } });\n}",
        walkthrough: "Notice the disciplined order of operations: cheap perimeter/auth/rate/Zod checks reject bad traffic before touching PostgreSQL, idempotency + outbox commit atomically, and <code>revalidateTag()</code> + <code>after()</code> fire strictly post-commit."
      },
      interviewQuestions: [
        {
          "targetFirms": "Stripe / Robinhood / Google",
          "question": "Walk step-by-step through the exact middleware and backend lifecycle when a user clicks \"Place Order\" inside your Next.js 15 + Node.js Decoupled Gateway architecture.",
          "whatInterviewerExpects": "Ordered pipeline: CORS/Origin check -> JWT/JWKS authentication & RBAC -> Distributed Redis Rate Limit -> Strict DTO validation -> Atomic Idempotency claim -> ACID Postgres commit (Order + Outbox) -> Outbox CDC relay -> Next.js revalidateTag() -> W3C traceId response.",
          "trapToAvoid": "Executing `revalidateTag()` or publishing Kafka BEFORE the PostgreSQL transaction commits—cached RSC refreshes read pre-commit stale rows or phantom events leak!",
          "modelAnswer": "Clicking Place Order dispatches a request carrying a client-generated UUID <code>Idempotency-Key</code> and W3C <code>traceparent</code>. The gateway validates <code>Origin</code>/CORS (403) and verifies the Zero-Trust JWT + RBAC role (401/403), then checks the Redis sliding-window rate limiter (429) and parses the payload with Zod (400). Next, it atomically claims the Idempotency key inside PostgreSQL (returning 409 on active lock, 422 on payload mismatch, or replaying saved 201 JSON on network retry), commits the Order, Hold ledger update, and Transactional Outbox row in one ACID transaction, fires Next.js 15 <code>revalidateTag()</code> after commit, and logs telemetry asynchronously via <code>after()</code>."
        },
        {
          "targetFirms": "Stripe / Robinhood / Google",
          "question": "Why MUST <code>revalidateTag()</code> and Kafka event emission happen strictly AFTER the PostgreSQL transaction commits (via Outbox or post-commit hook), never inside the open transaction?",
          "whatInterviewerExpects": "If you call <code>revalidateTag()</code> inside the transaction before <code>COMMIT</code>, an incoming Server Component read fetches the pre-commit DB state and re-caches stale data! Likewise, publishing Kafka before <code>COMMIT</code> leaks phantom orders if Postgres rolls back.",
          "trapToAvoid": "Putting cache invalidation or external network calls inside <code>db.$transaction(...)</code>!",
          "modelAnswer": "While a PostgreSQL transaction is still uncommitted, other connections cannot see the new order. Firing <code>revalidateTag()</code> before <code>COMMIT</code> causes concurrent Next.js renders to immediately re-populate the Data Cache with stale pre-order rows, and publishing Kafka pre-commit leaks phantom orders on rollback. Always invalidate caches post-commit and emit events via Transactional Outbox."
        },
        {
          "targetFirms": "Amazon / Cloudflare / Vercel",
          "question": "If you had to scale this NexusTrade Gateway from 1,000 req/s to 100,000 req/s globally, which two layers move to the Edge/Redis and which layer stays centralized in ACID PostgreSQL?",
          "whatInterviewerExpects": "CORS, JWKS signature verification, Canary routing, Rate Limiting, and Public Catalog CDN/PPR shells scale horizontally at the Edge/Redis; ACID Idempotency + Two-Phase Hold Ledger + Transactional Outbox stay strongly consistent in sharded/regional Primary PostgreSQL (partitioned by account/tenant).",
          "trapToAvoid": "Trying to move strict double-entry money balances into eventually consistent multi-master caches!",
          "modelAnswer": "Stateless perimeter checks (CORS, JWKS JWT verification, Canary flags, Redis Sliding-Window rate limits, and PPR CDN shells) scale linearly across global edge PoPs. Strongly consistent financial state (Idempotency locks, Hold-Capture balances, and Transactional Outbox) stays in ACID PostgreSQL—scaled horizontally by sharding accounts/tenants cleanly."
        }
      ],
      problemStatement: `
        <p>Implement <code>executeNexusTradeGateway(req, state, config)</code> integrating CORS, JWT/RBAC, rate limiting, DTO validation, idempotency, Outbox creation, and Next.js 15 cache invalidation.</p>
        <ul>
          <li><code>req</code>: <code>{ origin: string, traceId: string, idempotencyKey: string, auth: { valid: boolean, expired?: boolean, userId?: string, role?: string }, rateRemaining: number, payload: { symbol?: string, side?: string, qty?: number, price?: number }, payloadHash: string }</code>.</li>
          <li><code>state</code>: <code>{ idempotencyStore: Record&lt;string, { state: string, payloadHash: string, status?: number, body?: object }&gt; }</code>.</li>
          <li><code>config</code>: <code>{ allowedOrigins: string[], allowedRoles: string[] }</code>.</li>
          <li>Evaluate in strict order (helper return shape on ALL rejections: <code>{ status, ok: false, error, replayed: false, outboxEvent: null, revalidatedTags: [], traceId: req.traceId, body: null }</code>):
            <ol>
              <li>If <code>!config.allowedOrigins.includes(req.origin)</code> &rarr; <code>status: 403, error: 'CORS_FORBIDDEN'</code>.</li>
              <li>If <code>!req.auth || !req.auth.valid || req.auth.expired</code> &rarr; <code>status: 401, error: 'UNAUTHENTICATED'</code>.</li>
              <li>If <code>!config.allowedRoles.includes(req.auth.role)</code> &rarr; <code>status: 403, error: 'FORBIDDEN_ROLE'</code>.</li>
              <li>If <code>req.rateRemaining &lt;= 0</code> &rarr; <code>status: 429, error: 'RATE_LIMITED'</code>.</li>
              <li>Validate <code>payload</code>: non-empty string <code>symbol</code>, <code>side</code> in <code>['BUY', 'SELL']</code>, positive integer <code>qty</code>, finite <code>price &gt; 0</code>; else &rarr; <code>status: 400, error: 'INVALID_ORDER_DTO'</code>.</li>
              <li>Check <code>existing = state.idempotencyStore[req.idempotencyKey]</code>:
                <ul>
                  <li>If <code>existing &amp;&amp; existing.payloadHash !== req.payloadHash</code> &rarr; <code>status: 422, error: 'IDEMPOTENCY_HASH_MISMATCH'</code>.</li>
                  <li>If <code>existing &amp;&amp; existing.state === 'IN_PROGRESS'</code> &rarr; <code>status: 409, error: 'IDEMPOTENCY_IN_PROGRESS'</code>.</li>
                  <li>If <code>existing &amp;&amp; existing.state === 'COMPLETED'</code> &rarr; return exact replay: <code>{ status: existing.status, ok: true, error: null, replayed: true, outboxEvent: null, revalidatedTags: [], traceId: req.traceId, body: existing.body }</code>.</li>
                </ul>
              </li>
              <li>Commit new order! Build <code>orderId = 'ord-' + req.idempotencyKey</code>, <code>body = { orderId, userId: req.auth.userId, symbol: req.payload.symbol, side: req.payload.side, qty: req.payload.qty, price: req.payload.price }</code>, <code>outboxEvent = { topic: 'orders.created', orderId, traceId: req.traceId }</code>, and <code>revalidatedTags = ['orders:' + req.auth.userId, 'portfolio:' + req.auth.userId]</code>, returning <code>{ status: 201, ok: true, error: null, replayed: false, outboxEvent, revalidatedTags, traceId: req.traceId, body }</code>.</li>
            </ol>
          </li>
        </ul>
        <pre><code>// Complete 7-stage defense-in-depth gateway pipeline returning 201 + Outbox + Next.js cache tags!</code></pre>
      `,
      functionName: 'executeNexusTradeGateway',
      starterCode: `/**
 * Executes the complete NexusTrade Gateway order pipeline (CORS, Auth/RBAC, Rate Limit, DTO, Idempotency, Outbox, Revalidate).
 * @param {object} req
 * @param {{idempotencyStore: Record<string, object>}} state
 * @param {{allowedOrigins: string[], allowedRoles: string[]}} config
 * @returns {{status: number, ok: boolean, error: string|null, replayed: boolean, outboxEvent: object|null, revalidatedTags: string[], traceId: string, body: object|null}}
 */
function executeNexusTradeGateway(req, state, config) {
  // Implement
}`,
      referenceSolution: `function executeNexusTradeGateway(req, state, config) {
  function reject(status, error) {
    return {
      status,
      ok: false,
      error,
      replayed: false,
      outboxEvent: null,
      revalidatedTags: [],
      traceId: req.traceId,
      body: null
    };
  }

  if (!config.allowedOrigins.includes(req.origin)) {
    return reject(403, 'CORS_FORBIDDEN');
  }

  if (!req.auth || !req.auth.valid || req.auth.expired) {
    return reject(401, 'UNAUTHENTICATED');
  }

  if (!config.allowedRoles.includes(req.auth.role)) {
    return reject(403, 'FORBIDDEN_ROLE');
  }

  if (req.rateRemaining <= 0) {
    return reject(429, 'RATE_LIMITED');
  }

  const p = req.payload || {};
  const validSymbol = typeof p.symbol === 'string' && p.symbol.trim().length > 0;
  const validSide = p.side === 'BUY' || p.side === 'SELL';
  const validQty = typeof p.qty === 'number' && Number.isInteger(p.qty) && p.qty > 0;
  const validPrice = typeof p.price === 'number' && Number.isFinite(p.price) && p.price > 0;
  if (!validSymbol || !validSide || !validQty || !validPrice) {
    return reject(400, 'INVALID_ORDER_DTO');
  }

  const store = (state && state.idempotencyStore) || {};
  const existing = store[req.idempotencyKey];
  if (existing) {
    if (existing.payloadHash !== req.payloadHash) {
      return reject(422, 'IDEMPOTENCY_HASH_MISMATCH');
    }
    if (existing.state === 'IN_PROGRESS') {
      return reject(409, 'IDEMPOTENCY_IN_PROGRESS');
    }
    if (existing.state === 'COMPLETED') {
      return {
        status: existing.status,
        ok: true,
        error: null,
        replayed: true,
        outboxEvent: null,
        revalidatedTags: [],
        traceId: req.traceId,
        body: existing.body
      };
    }
  }

  const orderId = 'ord-' + req.idempotencyKey;
  const body = {
    orderId,
    userId: req.auth.userId,
    symbol: p.symbol,
    side: p.side,
    qty: p.qty,
    price: p.price
  };

  return {
    status: 201,
    ok: true,
    error: null,
    replayed: false,
    outboxEvent: {
      topic: 'orders.created',
      orderId,
      traceId: req.traceId
    },
    revalidatedTags: ['orders:' + req.auth.userId, 'portfolio:' + req.auth.userId],
    traceId: req.traceId,
    body
  };
}`,
      hints: [
        'Validate perimeter controls (CORS -> Auth -> RBAC -> Rate Limit -> DTO) strictly before consulting idempotency state.',
        'Return `replayed: true` with `outboxEvent: null` and empty `revalidatedTags` on COMPLETED idempotency retries so side-effects execute strictly once.'
      ],
      tests: [
        {
          description: 'Admits fresh order through full gateway emitting Outbox event and Next.js cache tags',
          input: [
            {
              origin: 'https://nexustrade.io',
              traceId: 'tr-99',
              idempotencyKey: 'idem-7',
              auth: { valid: true, expired: false, userId: 'u1', role: 'TRADER' },
              rateRemaining: 10,
              payload: { symbol: 'NVDA', side: 'BUY', qty: 25, price: 140 },
              payloadHash: 'h-nvda-25'
            },
            { idempotencyStore: {} },
            { allowedOrigins: ['https://nexustrade.io'], allowedRoles: ['TRADER', 'ADMIN'] }
          ],
          expected: {
            status: 201,
            ok: true,
            error: null,
            replayed: false,
            outboxEvent: { topic: 'orders.created', orderId: 'ord-idem-7', traceId: 'tr-99' },
            revalidatedTags: ['orders:u1', 'portfolio:u1'],
            traceId: 'tr-99',
            body: { orderId: 'ord-idem-7', userId: 'u1', symbol: 'NVDA', side: 'BUY', qty: 25, price: 140 }
          }
        },
        {
          description: 'Replays completed idempotent retry without emitting duplicate Outbox events',
          input: [
            {
              origin: 'https://nexustrade.io',
              traceId: 'tr-100',
              idempotencyKey: 'idem-7',
              auth: { valid: true, expired: false, userId: 'u1', role: 'TRADER' },
              rateRemaining: 9,
              payload: { symbol: 'NVDA', side: 'BUY', qty: 25, price: 140 },
              payloadHash: 'h-nvda-25'
            },
            {
              idempotencyStore: {
                'idem-7': {
                  state: 'COMPLETED',
                  payloadHash: 'h-nvda-25',
                  status: 201,
                  body: { orderId: 'ord-idem-7', userId: 'u1', symbol: 'NVDA', side: 'BUY', qty: 25, price: 140 }
                }
              }
            },
            { allowedOrigins: ['https://nexustrade.io'], allowedRoles: ['TRADER'] }
          ],
          expected: {
            status: 201,
            ok: true,
            error: null,
            replayed: true,
            outboxEvent: null,
            revalidatedTags: [],
            traceId: 'tr-100',
            body: { orderId: 'ord-idem-7', userId: 'u1', symbol: 'NVDA', side: 'BUY', qty: 25, price: 140 }
          }
        },
        {
          description: 'Blocks mismatched payload idempotency reuse (422) and unauthorized role (403)',
          input: [
            {
              origin: 'https://nexustrade.io',
              traceId: 'tr-101',
              idempotencyKey: 'idem-7',
              auth: { valid: true, expired: false, userId: 'u1', role: 'TRADER' },
              rateRemaining: 9,
              payload: { symbol: 'AAPL', side: 'SELL', qty: 5, price: 200 },
              payloadHash: 'h-other'
            },
            {
              idempotencyStore: {
                'idem-7': { state: 'COMPLETED', payloadHash: 'h-nvda-25', status: 201, body: {} }
              }
            },
            { allowedOrigins: ['https://nexustrade.io'], allowedRoles: ['TRADER'] }
          ],
          expected: {
            status: 422,
            ok: false,
            error: 'IDEMPOTENCY_HASH_MISMATCH',
            replayed: false,
            outboxEvent: null,
            revalidatedTags: [],
            traceId: 'tr-101',
            body: null
          }
        }
      ]
    }
  ]
};
