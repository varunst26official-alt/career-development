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
