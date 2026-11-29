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
