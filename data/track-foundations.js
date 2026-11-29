/**
 * Dataford Full-Stack Enterprise Academy
 * Track 0: Low-Code to Pro-Code Foundations
 * 50 Beginner-Friendly Units (5 Tiers) + Capstone 0 (NexusTrade Starter Portfolio & Order App)
 */
(function(window) {
  'use strict';

  window.TRACK_DATA = window.TRACK_DATA || {};

  window.TRACK_DATA['track-foundations'] = {
  "id": "track-foundations",
  "title": "Track 0: Low-Code to Pro-Code Foundations",
  "description": "Bridge the gap from Mendix Studio Pro to modern full-stack software engineering: ES6+ JavaScript, async & TypeScript mental models, HTML5/DOM/CSS layout, HTTP/Git/CLI tooling, and core SQL/relational modeling.",
  "icon": "🧭",
  "capstone": {
    "id": "capstone-foundations-0",
    "title": "Capstone 0: NexusTrade First-Timer Portfolio & Order Starter App",
    "project": "NexusTrade Enterprise",
    "estimatedHours": "8–10 hours",
    "summary": "Build your very first end-to-end pro-code full-stack starter application for NexusTrade: a responsive HTML5/CSS Grid order ticket and holdings dashboard powered by immutable ES6+ state, validated HTTP REST/JSON contracts, and a normalized SQL schema backing account balances and orders.",
    "architectureDiagram": "flowchart LR\n    UI[\"Semantic HTML5 & CSS Grid UI<br/>(Order Form + Holdings Table)\"] --> VAL[\"ES6+ & TypeScript Contract Guard<br/>(Pure Fee & Balance Validator)\"]\n    VAL -->|fetch POST /api/orders| API[\"Node.js REST Router<br/>(CORS + .env + JSON Redaction)\"]\n    API -->|Parameterized SQL $1..$4| DB[\"Relational SQL Store<br/>(Accounts + Orders 3NF Schema)\"]\n    DB -->|INNER/LEFT JOIN + GROUP BY| UI",
    "techStack": [
      "Modern ES6+ JavaScript (`const/let`, destructuring, `.map`/`.filter`/`.reduce`, closures)",
      "Async Fetch (`Promise.allSettled`, `async/await`) & TypeScript Runtime Contracts",
      "Semantic HTML5, DOM Event Delegation, Flexbox & CSS Grid Layout",
      "HTTP/1.1 REST Contracts, CORS Preflight, `.env` Config, SemVer & Git Workflow",
      "Relational SQL (`PK/FK`, `SELECT/WHERE`, `ORDER BY + LIMIT/OFFSET`, `JOIN`, `GROUP BY/HAVING`, 3NF)"
    ],
    "steps": [
      {
        "step": 1,
        "title": "Semantic Order Entry Form & Responsive CSS Grid Shell",
        "description": "Build an accessible `<main>` layout with `<label>`-bound inputs, `box-sizing: border-box`, and a mobile-first CSS Grid scaling from 1 column on mobile to 3 panes on desktop.",
        "deliverables": [
          "Zero accessibility audit errors (proper landmarks, button tags, constraint validation)",
          "Persistent watchlist backed by quota-checked JSON in localStorage"
        ]
      },
      {
        "step": 2,
        "title": "Pure ES6+ Order Validator & Portfolio Settlement Engine",
        "description": "Implement `evaluateStarterPortfolioAndOrders` using pure immutable updates, contract validation, fee calculation, and sequential balance/share guards.",
        "deliverables": [
          "Zero input mutation and 100% deterministic rounding across BUY/SELL orders",
          "Exact rejection reason codes (`INVALID_ORDER`, `UNKNOWN_SYMBOL`, `INSUFFICIENT_CASH`, `INSUFFICIENT_SHARES`)"
        ]
      },
      {
        "step": 3,
        "title": "Resilient Multi-Exchange Quote Fetcher",
        "description": "Fetch live market quotes concurrently via `Promise.allSettled` so one failing exchange feed never blanks out healthy tickers.",
        "deliverables": [
          "Clean status classification (2xx/4xx/5xx) and idempotency-safe retry handling"
        ]
      },
      {
        "step": 4,
        "title": "REST API Bridge, CORS Policy & .env Boot Guard",
        "description": "Wire `/api/orders` endpoints with parameterized SQL placeholders (`$1, $2`), CORS preflight checks, secret-redacted JSON logging, and fail-fast `.env` validation.",
        "deliverables": [
          "Zero SQL injection vectors and redacted audit logs"
        ]
      },
      {
        "step": 5,
        "title": "3NF Relational Schema & SQL Portfolio Queries",
        "description": "Design normalized `accounts` and `orders` tables with PK/FK constraints and query holdings via `LEFT JOIN`, `GROUP BY`, and paginated `ORDER BY`.",
        "deliverables": [
          "Verified 3NF schema passing referential integrity and pagination tests"
        ]
      }
    ],
    "acceptanceCriteria": [
      "Passes all 50 Track 0 units and 150 automated unit assertions with 100% pass rate.",
      "Order validator never mutates input holdings, account balances, or market price maps.",
      "REST-to-SQL routes strictly use parameterized `$1..$N` bindings with zero raw string interpolation.",
      "UI layout preserves accessible semantic HTML5 landmarks and responsive Grid tracks without overflow.",
      "Portfolio valuation matches cash + mark-to-market sum of surviving positive positions."
    ],
    "mendixComparison": "In Mendix, your starter app lives inside one monolithic Studio Pro model combining Pages, Microflows, and auto-generated PostgreSQL tables. In pro-code full-stack engineering, you control every layer explicitly—HTML/CSS UI, pure JS/TS domain logic, REST/JSON transport, and 3NF SQL—giving you unlimited performance tuning, portable Git workflows, and industry-standard interview fluency."
  },
  "challenges": [
    {
      "id": "found-01",
      "title": "let, const & Block Scoping vs. var",
      "tier": "Tier 1: Modern JavaScript (ES6+) for Mendix Developers",
      "difficulty": "Beginner",
      "xp": 100,
      "beginnerGuide": "<h3>Why <code>let</code> and <code>const</code> Exist</h3>\n      <p>In early JavaScript (ES5), the only way to create a variable was <code>var</code>. Unfortunately, <code>var</code> ignores curly-brace blocks like <code>if (...) { ... }</code> and <code>for (...) { ... }</code>—it leaks out to the entire surrounding function and allows accidental redeclaration without warning.</p>\n      <h4>What Breaks in Real Apps Without Block Scoping</h4>\n      <ul>\n        <li><strong>Silent Variable Overwrites:</strong> Reusing a variable name like <code>rate</code> inside an <code>if</code> block with <code>var</code> overwrites the outer <code>rate</code>, causing subtle pricing or tax miscalculations.</li>\n        <li><strong>Accidental Reassignment:</strong> Financial constants like <code>MAX_ORDER_QTY</code> or <code>BASE_CURRENCY</code> can be accidentally overwritten mid-function unless locked with <code>const</code>.</li>\n        <li><strong>Loop Closure Bugs:</strong> Using <code>var i</code> in a loop shares a single variable across every iteration, making delayed callbacks all print the final loop value.</li>\n      </ul>\n      <h4>Step-by-Step Mental Model</h4>\n      <ol>\n        <li><strong>Default to <code>const</code>:</strong> Use <code>const</code> for every binding whose reference should never be reassigned (90% of variables in modern apps).</li>\n        <li><strong>Use <code>let</code> only when reassigning:</strong> Counters, running totals, and state flags that must change over time use <code>let</code>.</li>\n        <li><strong>Block Scope Boundary:</strong> Both <code>let</code> and <code>const</code> live strictly inside the nearest <code>{ ... }</code> pair and cannot be read before their declaration line (Temporal Dead Zone).</li>\n      </ol>",
      "conceptExplanation": "<p><code>let</code> and <code>const</code> introduce <strong>block scoping</strong> (<code>{ ... }</code>) to JavaScript, replacing legacy function-scoped <code>var</code>.</p>\n      <ul>\n        <li><code>const</code> prevents <strong>reassignment</strong> of the variable binding (though properties inside an object/array can still be mutated unless frozen).</li>\n        <li><code>let</code> allows reassignment within the same block or inner blocks, and forbids redeclaring the same name in the same block.</li>\n        <li><code>var</code> hoists to the nearest function/global scope and leaks out of <code>if</code>/<code>for</code> blocks.</li>\n      </ul>",
      "mendixComparison": {
        "inMendix": "In a Mendix Microflow, \"Create Variable\" defines a typed variable scoped to the Microflow (or inside a Loop action), and \"Change Variable\" updates it explicitly with visual nodes.",
        "inFullStack": "In modern ES6+ JavaScript, every <code>{ ... }</code> block (<code>if</code>, <code>for</code>, <code>try</code>) acts like a mini-container. <code>const</code> locks the variable pointer (read-only binding), while <code>let</code> permits later reassignment.",
        "mentalBridge": "Think of <code>const</code> as a Mendix Microflow Constant/Input Parameter (cannot be overwritten via Change Variable) and <code>let</code> as a local Microflow variable that stays trapped inside its Loop or Split branch."
      },
      "mendixRosetta": {
        "title": "Mendix Equivalent: Microflow Variable Scope & Read-Only Input Parameters",
        "explanation": "Just as a variable created inside a Mendix Loop activity is not visible outside that loop, let and const stay strictly inside their { } block—whereas var behaves as if you dragged every variable to the very top of the whole Microflow."
      },
      "realtimeExample": {
        "title": "NexusTrade: Safe Fee Tier Resolution Without Scope Leaks",
        "scenario": "When computing trading fees for NexusTrade orders, an inner VIP discount block must not accidentally overwrite the outer base regulatory fee variable.",
        "code": "function computeOrderFee(notional, isVip) {\n  const BASE_FEE_BPS = 10; // Immutable constant\n  let appliedBps = BASE_FEE_BPS;\n\n  if (isVip) {\n    const discountBps = 4; // Scoped strictly to this if-block\n    appliedBps = BASE_FEE_BPS - discountBps;\n  }\n\n  // discountBps is NOT accessible here (ReferenceError if referenced)\n  return Number(((notional * appliedBps) / 10000).toFixed(2));\n}",
        "walkthrough": "Notice <code>BASE_FEE_BPS</code> uses <code>const</code> so no branch can accidentally reassign it, <code>appliedBps</code> uses <code>let</code> because the VIP branch updates it, and <code>discountBps</code> dies cleanly when the <code>if</code> block closes."
      },
      "interviewQuestions": [
        {
          "targetFirms": "Amazon / Flipkart / Razorpay",
          "question": "What is the difference between var, let, and const in terms of scope, hoisting, and reassignment?",
          "whatInterviewerExpects": "Clear distinction between function scope (var) vs block scope (let/const), Temporal Dead Zone (TDZ) for let/const vs undefined-initialized hoisting for var, and binding immutability vs deep object immutability for const.",
          "trapToAvoid": "Saying let and const are not hoisted, or claiming const makes objects deeply immutable.",
          "modelAnswer": "var is function-scoped, hoisted and initialized to undefined, and allows redeclaration. let and const are block-scoped, hoisted into the Temporal Dead Zone (throwing ReferenceError if accessed before their declaration line), and forbid same-scope redeclaration. const additionally forbids reassigning the binding, though object/array properties inside it can still be mutated unless frozen."
        },
        {
          "targetFirms": "Microsoft / Atlassian",
          "question": "If you declare const order = { qty: 10 }, why does order.qty = 20 succeed without an error?",
          "whatInterviewerExpects": "Understanding that const freezes the variable reference/pointer on the stack, not the heap object it points to.",
          "trapToAvoid": "Confusing const with Object.freeze().",
          "modelAnswer": "const only locks the binding between the variable name and its memory reference. You cannot write order = {}, because that reassigns the binding, but mutating order.qty modifies the heap object at that same reference. To prevent property mutation, you must use Object.freeze() or immutable updates."
        }
      ],
      "interviewQuestion": {
        "targetFirms": "Amazon / Flipkart / Razorpay",
        "question": "What is the difference between var, let, and const in terms of scope, hoisting, and reassignment?",
        "whatInterviewerExpects": "Clear distinction between function scope (var) vs block scope (let/const), Temporal Dead Zone (TDZ) for let/const vs undefined-initialized hoisting for var, and binding immutability vs deep object immutability for const.",
        "trapToAvoid": "Saying let and const are not hoisted, or claiming const makes objects deeply immutable.",
        "modelAnswer": "var is function-scoped, hoisted and initialized to undefined, and allows redeclaration. let and const are block-scoped, hoisted into the Temporal Dead Zone (throwing ReferenceError if accessed before their declaration line), and forbid same-scope redeclaration. const additionally forbids reassigning the binding, though object/array properties inside it can still be mutated unless frozen."
      },
      "problemStatement": "<p>Implement <code>evaluateScopedBindings(instructions)</code> to simulate JavaScript variable scoping rules for <code>var</code>, <code>let</code>, and <code>const</code>.</p>\n      <p>You receive an array of instruction objects, each in one of these shapes:</p>\n      <ul>\n        <li><code>{ op: 'enterBlock' }</code>: opens a new nested block scope.</li>\n        <li><code>{ op: 'exitBlock' }</code>: closes the innermost block scope (never closes the root function scope).</li>\n        <li><code>{ op: 'declare', kind: 'var'|'let'|'const', name: string, value: any }</code>:\n          <ul>\n            <li>For <code>'let'</code> or <code>'const'</code>: declares in the current innermost block. If <code>name</code> is already declared in that <em>same</em> block, record error <code>\"SyntaxError: Identifier '\" + name + \"' has already been declared\"</code>.</li>\n            <li>For <code>'var'</code>: declares/overwrites in the root function scope (ignoring blocks!). If a <code>let</code> or <code>const</code> with the same name exists in the root scope, record the same <code>SyntaxError</code>.</li>\n          </ul>\n        </li>\n        <li><code>{ op: 'assign', name: string, value: any }</code>: walks from innermost block outward to find the nearest binding for <code>name</code>. If none found, record <code>\"ReferenceError: \" + name + \" is not defined\"</code>. If the binding is <code>'const'</code>, record <code>\"TypeError: Assignment to constant variable '\" + name + \"'\"</code>. Otherwise update its value.</li>\n      </ul>\n      <p>Return <code>{ rootBindings, errors }</code> where <code>rootBindings</code> is a plain object mapping each root-scope variable name to its final value, and <code>errors</code> is an array of error strings in execution order.</p>",
      "functionName": "evaluateScopedBindings",
      "starterCode": "/**\n * Simulates var (function scope) vs let/const (block scope) declarations and assignments.\n * @param {Array<Object>} instructions\n * @returns {{ rootBindings: Object, errors: string[] }}\n */\nfunction evaluateScopedBindings(instructions) {\n  // Implement here\n}",
      "referenceSolution": "function evaluateScopedBindings(instructions) {\n  const scopes = [{}];\n  const errors = [];\n\n  for (let i = 0; i < instructions.length; i++) {\n    const inst = instructions[i];\n    if (inst.op === 'enterBlock') {\n      scopes.push({});\n    } else if (inst.op === 'exitBlock') {\n      if (scopes.length > 1) {\n        scopes.pop();\n      }\n    } else if (inst.op === 'declare') {\n      if (inst.kind === 'var') {\n        const root = scopes[0];\n        if (Object.prototype.hasOwnProperty.call(root, inst.name) && root[inst.name].kind !== 'var') {\n          errors.push(\"SyntaxError: Identifier '\" + inst.name + \"' has already been declared\");\n        } else {\n          root[inst.name] = { kind: 'var', value: inst.value };\n        }\n      } else {\n        const current = scopes[scopes.length - 1];\n        if (Object.prototype.hasOwnProperty.call(current, inst.name)) {\n          errors.push(\"SyntaxError: Identifier '\" + inst.name + \"' has already been declared\");\n        } else {\n          current[inst.name] = { kind: inst.kind, value: inst.value };\n        }\n      }\n    } else if (inst.op === 'assign') {\n      let found = null;\n      for (let s = scopes.length - 1; s >= 0; s--) {\n        if (Object.prototype.hasOwnProperty.call(scopes[s], inst.name)) {\n          found = scopes[s][inst.name];\n          break;\n        }\n      }\n      if (!found) {\n        errors.push('ReferenceError: ' + inst.name + ' is not defined');\n      } else if (found.kind === 'const') {\n        errors.push(\"TypeError: Assignment to constant variable '\" + inst.name + \"'\");\n      } else {\n        found.value = inst.value;\n      }\n    }\n  }\n\n  const rootBindings = {};\n  const rootKeys = Object.keys(scopes[0]);\n  for (let k = 0; k < rootKeys.length; k++) {\n    const key = rootKeys[k];\n    rootBindings[key] = scopes[0][key].value;\n  }\n\n  return { rootBindings, errors };\n}",
      "hints": [
        "Represent the scope chain as a stack of objects (scopes[0] is the root function scope; enterBlock pushes {}, exitBlock pops).",
        "var always writes into scopes[0], whereas let/const write into scopes[scopes.length - 1] and assignments search from top of stack down to 0."
      ],
      "tests": [
        {
          "description": "let shadows outer variable inside block while var leaks to root scope",
          "input": [
            [
              {
                "op": "declare",
                "kind": "let",
                "name": "fee",
                "value": 10
              },
              {
                "op": "enterBlock"
              },
              {
                "op": "declare",
                "kind": "let",
                "name": "fee",
                "value": 5
              },
              {
                "op": "declare",
                "kind": "var",
                "name": "leaked",
                "value": true
              },
              {
                "op": "exitBlock"
              }
            ]
          ],
          "expected": {
            "rootBindings": {
              "fee": 10,
              "leaked": true
            },
            "errors": []
          }
        },
        {
          "description": "Catches const reassignment TypeError and same-block redeclaration SyntaxError",
          "input": [
            [
              {
                "op": "declare",
                "kind": "const",
                "name": "CURRENCY",
                "value": "USD"
              },
              {
                "op": "assign",
                "name": "CURRENCY",
                "value": "EUR"
              },
              {
                "op": "declare",
                "kind": "let",
                "name": "CURRENCY",
                "value": "INR"
              }
            ]
          ],
          "expected": {
            "rootBindings": {
              "CURRENCY": "USD"
            },
            "errors": [
              "TypeError: Assignment to constant variable 'CURRENCY'",
              "SyntaxError: Identifier 'CURRENCY' has already been declared"
            ]
          }
        },
        {
          "description": "Reports ReferenceError when assigning an undeclared variable",
          "input": [
            [
              {
                "op": "enterBlock"
              },
              {
                "op": "declare",
                "kind": "let",
                "name": "temp",
                "value": 42
              },
              {
                "op": "exitBlock"
              },
              {
                "op": "assign",
                "name": "temp",
                "value": 99
              }
            ]
          ],
          "expected": {
            "rootBindings": {},
            "errors": [
              "ReferenceError: temp is not defined"
            ]
          }
        }
      ]
    },
    {
      "id": "found-02",
      "title": "Template Literals & String Formatting",
      "tier": "Tier 1: Modern JavaScript (ES6+) for Mendix Developers",
      "difficulty": "Beginner",
      "xp": 100,
      "beginnerGuide": "<h3>Why Template Literals Replaced String Concatenation</h3>\n      <p>Before ES6, building dynamic messages in JavaScript meant chaining dozens of <code>+</code> operators and quotes: <code>'Order ' + id + ' for ' + qty + ' shares'</code>. Forgetting a single space or quote turned simple UI labels into unreadable bugs.</p>\n      <h4>What Breaks in Real Apps Without Clean Formatting</h4>\n      <ul>\n        <li><strong>Missing Spaces &amp; Type Coercion Surprises:</strong> Mixing <code>+</code> for addition and string concatenation causes classic bugs like <code>'Total: $' + 10 + 5</code> evaluating to <code>'Total: $105'</code> instead of <code>'Total: $15'</code>.</li>\n        <li><strong>Unformatted Floating-Point Money:</strong> JavaScript math like <code>0.1 + 0.2</code> produces <code>0.30000000000000004</code>. Without <code>.toFixed(2)</code> inside formatted strings, users see broken prices.</li>\n      </ul>\n      <h4>Step-by-Step Mental Model</h4>\n      <ol>\n        <li><strong>Backtick Wrapper:</strong> Wrap the string in backticks instead of single/double quotes.</li>\n        <li><strong>Expression Slots:</strong> Put any JavaScript expression inside <code>${...}</code>—variables, arithmetic, or method calls like <code>price.toFixed(2)</code>.</li>\n        <li><strong>Multi-line Support:</strong> Line breaks inside backticks stay intact without needing <code>\\n</code> everywhere.</li>\n      </ol>",
      "conceptExplanation": "<p><strong>Template Literals</strong> (backtick strings) allow embedded expressions via <code>${expression}</code> and multi-line strings cleanly.</p>\n      <ul>\n        <li>Expressions inside <code>${...}</code> are evaluated first and converted to strings automatically.</li>\n        <li>Ideal for building dynamic SQL logs, formatted currency receipts, and URL paths safely.</li>\n      </ul>",
      "mendixComparison": {
        "inMendix": "In Mendix, you build dynamic captions using String Template expressions with numbered placeholders like <code>{1}</code> and <code>{2}</code>, or by chaining <code>+</code> inside Microflow string expressions with <code>toString($Qty)</code>.",
        "inFullStack": "In ES6+ JavaScript, template literals let you embed variable names and expressions directly inline inside backticks with <code>${...}</code>—no numbered placeholders or manual <code>toString()</code> calls required.",
        "mentalBridge": "Think of <code>${symbol}</code> in a template literal as Mendix's <code>{1}</code> text template placeholder, except you write the actual variable name right inside the braces so you can never mix up parameter positions."
      },
      "mendixRosetta": {
        "title": "Mendix Equivalent: Text Template {1} Placeholders vs. ES6 Template Literals",
        "explanation": "Mendix Text Templates separate the message string from numbered argument parameters. JavaScript Template Literals inline the expression right where it renders."
      },
      "realtimeExample": {
        "title": "NexusTrade: Trade Execution Receipt Banner",
        "scenario": "After an order fills, NexusTrade builds an audit log and toast notification showing side, ticker, quantity, and 2-decimal total notional value.",
        "code": "function buildExecutionBanner(order) {\n  const notional = (order.qty * order.price).toFixed(2);\n  const action = order.side === 'BUY' ? 'Bought' : 'Sold';\n  return `[${order.accountId}] ${action} ${order.qty} ${order.symbol} @ $${order.price.toFixed(2)} (Total: $${notional})`;\n}",
        "walkthrough": "Everything inside <code>${...}</code> evaluates cleanly—including ternary selection and <code>.toFixed(2)</code> formatting—avoiding fragile <code>+</code> concatenation."
      },
      "interviewQuestions": [
        {
          "targetFirms": "Swiggy / Zomato / Razorpay",
          "question": "Why does \"Total: \" + 10 + 5 evaluate differently from `Total: ${10 + 5}`?",
          "whatInterviewerExpects": "Understanding left-to-right operator associativity of + (string concatenation coerces subsequent numbers) versus isolated expression evaluation inside ${...}.",
          "trapToAvoid": "Saying + always adds numbers before converting to strings.",
          "modelAnswer": "In \"Total: \" + 10 + 5, JavaScript evaluates left-to-right: \"Total: \" + 10 becomes the string \"Total: 10\", and adding 5 produces \"Total: 105\". Inside a template literal `${10 + 5}`, the expression inside the braces evaluates mathematically to 15 first before interpolating into the surrounding string."
        },
        {
          "targetFirms": "Amazon / Stripe",
          "question": "When should you NOT rely on plain template literals to assemble raw SQL or HTML from user input?",
          "whatInterviewerExpects": "Security awareness around SQL Injection and XSS when interpolating untrusted strings directly.",
          "trapToAvoid": "Assuming template literals automatically escape HTML or SQL.",
          "modelAnswer": "Template literals perform zero escaping. Interpolating raw user input into SQL strings enables SQL Injection (use parameterized queries $1/$2 instead), and interpolating raw user input into HTML enables XSS (use textContent or framework escaping)."
        }
      ],
      "interviewQuestion": {
        "targetFirms": "Swiggy / Zomato / Razorpay",
        "question": "Why does \"Total: \" + 10 + 5 evaluate differently from `Total: ${10 + 5}`?",
        "whatInterviewerExpects": "Understanding left-to-right operator associativity of + (string concatenation coerces subsequent numbers) versus isolated expression evaluation inside ${...}.",
        "trapToAvoid": "Saying + always adds numbers before converting to strings.",
        "modelAnswer": "In \"Total: \" + 10 + 5, JavaScript evaluates left-to-right: \"Total: \" + 10 becomes the string \"Total: 10\", and adding 5 produces \"Total: 105\". Inside a template literal `${10 + 5}`, the expression inside the braces evaluates mathematically to 15 first before interpolating into the surrounding string."
      },
      "problemStatement": "<p>Write <code>formatOrderConfirmation(order)</code> for NexusTrade's order confirmation screen.</p>\n      <p>Given <code>order = { traderName, side, quantity, symbol, price, currency }</code>:</p>\n      <ul>\n        <li>Compute numeric <code>total</code> rounded to 2 decimal places (<code>Number((quantity * price).toFixed(2))</code>).</li>\n        <li>Format <code>formattedTotal</code> as <code>\"&lt;CURRENCY&gt; &lt;total with 2 decimals&gt;\"</code> (e.g. <code>\"USD 1500.50\"</code>).</li>\n        <li>Format <code>message</code> as: <code>\"&lt;traderName&gt;: &lt;SIDE&gt; &lt;quantity&gt; &lt;symbol&gt; @ &lt;price with 2 decimals&gt; = &lt;formattedTotal&gt;\"</code> (uppercase <code>side</code> and <code>currency</code>).</li>\n        <li>Return <code>{ total, formattedTotal, message }</code>.</li>\n      </ul>",
      "functionName": "formatOrderConfirmation",
      "starterCode": "/**\n * Formats an order confirmation payload using template literals.\n * @param {{traderName: string, side: string, quantity: number, symbol: string, price: number, currency?: string}} order\n * @returns {{ total: number, formattedTotal: string, message: string }}\n */\nfunction formatOrderConfirmation(order) {\n  // Implement here\n}",
      "referenceSolution": "function formatOrderConfirmation(order) {\n  const currency = (order.currency || 'USD').toUpperCase();\n  const side = String(order.side).toUpperCase();\n  const rawTotal = order.quantity * order.price;\n  const total = Number(rawTotal.toFixed(2));\n  const formattedTotal = currency + ' ' + rawTotal.toFixed(2);\n  const message = order.traderName + ': ' + side + ' ' + order.quantity + ' ' + order.symbol + ' @ ' + order.price.toFixed(2) + ' = ' + formattedTotal;\n  return { total, formattedTotal, message };\n}",
      "hints": [
        "Keep numeric total as a Number (using Number(rawTotal.toFixed(2))), while formattedTotal and message use .toFixed(2) strings.",
        "Default currency to \"USD\" if omitted, and normalize both side and currency with .toUpperCase()."
      ],
      "tests": [
        {
          "description": "Formats a standard BUY order with USD currency",
          "input": [
            {
              "traderName": "Asha",
              "side": "buy",
              "quantity": 10,
              "symbol": "AAPL",
              "price": 185.5,
              "currency": "usd"
            }
          ],
          "expected": {
            "total": 1855,
            "formattedTotal": "USD 1855.00",
            "message": "Asha: BUY 10 AAPL @ 185.50 = USD 1855.00"
          }
        },
        {
          "description": "Handles floating-point decimal precision cleanly",
          "input": [
            {
              "traderName": "Vikram",
              "side": "SELL",
              "quantity": 3,
              "symbol": "MSFT",
              "price": 0.1,
              "currency": "EUR"
            }
          ],
          "expected": {
            "total": 0.3,
            "formattedTotal": "EUR 0.30",
            "message": "Vikram: SELL 3 MSFT @ 0.10 = EUR 0.30"
          }
        },
        {
          "description": "Defaults missing currency to USD",
          "input": [
            {
              "traderName": "Maya",
              "side": "BUY",
              "quantity": 2,
              "symbol": "NVDA",
              "price": 120
            }
          ],
          "expected": {
            "total": 240,
            "formattedTotal": "USD 240.00",
            "message": "Maya: BUY 2 NVDA @ 120.00 = USD 240.00"
          }
        }
      ]
    },
    {
      "id": "found-03",
      "title": "Arrow Functions & Lexical this vs. Function Declarations",
      "tier": "Tier 1: Modern JavaScript (ES6+) for Mendix Developers",
      "difficulty": "Beginner",
      "xp": 100,
      "beginnerGuide": "<h3>Why Arrow Functions Were Added in ES6</h3>\n      <p>Arrow functions (<code>(x) => x * 2</code>) do two things: they make short callback functions concise, and they solve JavaScript's single biggest source of beginner bugs—the disappearing <code>this</code> keyword inside callbacks.</p>\n      <h4>What Breaks in Real Apps Without Lexical <code>this</code></h4>\n      <ul>\n        <li><strong>Detached Method Callbacks:</strong> If you pass <code>trader.onTick</code> directly to a timer or button click handler, a regular <code>function</code> forgets it belonged to <code>trader</code> and sees <code>this === undefined</code> (crashing with <code>Cannot read properties of undefined</code>).</li>\n        <li><strong>Nested Callbacks Inside Methods:</strong> Inside a regular method, calling <code>prices.map(function(p) { return this.fee + p; })</code> loses <code>this</code> inside the inner function.</li>\n      </ul>\n      <h4>Step-by-Step Mental Model</h4>\n      <ol>\n        <li><strong>Regular <code>function</code>:</strong> Has a <em>dynamic</em> <code>this</code> decided at the moment it is called (the object before the dot, or <code>undefined</code> if called standalone in strict mode).</li>\n        <li><strong>Arrow <code>=&gt;</code>:</strong> Has <em>no own <code>this</code></em>. It looks up <code>this</code> lexically from the outer function/scope where it was created—just like reading any outer variable.</li>\n        <li><strong>Implicit Return:</strong> When there are no curly braces, <code>x => x * 2</code> automatically returns the expression. (To return an object literal implicitly, wrap it in parentheses: <code>x => ({ value: x })</code>.)</li>\n      </ol>",
      "conceptExplanation": "<p><strong>Arrow functions</strong> provide concise syntax and <strong>lexical <code>this</code></strong> binding.</p>\n      <ul>\n        <li>A regular <code>function()</code> binds <code>this</code> based on its <em>call site</em> (<code>obj.fn()</code> sets <code>this = obj</code>; detached <code>const f = obj.fn; f()</code> sets <code>this = undefined</code> in strict mode).</li>\n        <li>An arrow function <code>() => {}</code> captures <code>this</code> permanently from its enclosing lexical scope—even if detached or passed into <code>.map()</code> or <code>setTimeout()</code>.</li>\n        <li>Arrow functions defined directly at top-level object literal scope capture the outer scope's <code>this</code>, NOT the object literal itself!</li>\n      </ul>",
      "mendixComparison": {
        "inMendix": "In Mendix Java/JavaScript Actions, <code>this</code> inside an object follows standard OOP instance semantics. You pass Microflows or Nanoflows by name and Mendix automatically injects context parameters.",
        "inFullStack": "In JavaScript, passing a method as a callback detaches it from its object unless you use an arrow wrapper or <code>.bind()</code>. Arrow functions inherit <code>this</code> from where they are written, not how they are called.",
        "mentalBridge": "Regular functions decide <code>this</code> at <em>call time</em> (who pressed the button?); arrow functions decide <code>this</code> at <em>authoring time</em> (where was the function written?)."
      },
      "mendixRosetta": {
        "title": "Mendix Equivalent: Java Action Instance Context vs. JS Lexical Closure Scope",
        "explanation": "Mendix Nanoflows carry their page Data View context automatically into inner actions. Arrow functions emulate this reliable outer-scope capture for JavaScript callbacks."
      },
      "realtimeExample": {
        "title": "NexusTrade: Preserving Portfolio Context in Price Stream Callbacks",
        "scenario": "A PortfolioWatcher class registers a tick listener. Using an arrow function inside subscribe() preserves this.accountId when ticks arrive.",
        "code": "class PortfolioWatcher {\n  constructor(accountId, multiplier) {\n    this.accountId = accountId;\n    this.multiplier = multiplier;\n  }\n\n  formatPrices(prices) {\n    // Arrow function inherits 'this' from formatPrices()\n    return prices.map((p) => `${this.accountId}: ${(p * this.multiplier).toFixed(2)}`);\n  }\n}",
        "walkthrough": "If <code>prices.map</code> used a regular <code>function(p)</code>, <code>this</code> inside the callback would be <code>undefined</code> in strict mode. The arrow function captures <code>this</code> from <code>formatPrices</code> automatically."
      },
      "interviewQuestions": [
        {
          "targetFirms": "Meta / Uber / Flipkart",
          "question": "Why should you avoid defining an object method directly as an arrow function if it needs to access properties on that object via this?",
          "whatInterviewerExpects": "Recognizing that an object literal `{ ... }` does NOT create a new `this` scope, so a top-level arrow property captures the surrounding module/window `this` instead of the object.",
          "trapToAvoid": "Thinking arrow functions always bind `this` to the nearest curly braces.",
          "modelAnswer": "Object literals do not create a lexical function scope. An arrow function defined as `{ name: \"Desk\", greet: () => this.name }` captures `this` from the enclosing scope (module/undefined or window), not the object itself. Use regular method syntax `greet() { ... }` on objects, and use arrow functions for nested callbacks inside those methods."
        },
        {
          "targetFirms": "Google / Amazon",
          "question": "Can you change an arrow function’s `this` using `.call()`, `.apply()`, or `.bind()`?",
          "whatInterviewerExpects": "Knowing that arrow functions ignore explicit `this` binding arguments because their `this` is lexically fixed at creation.",
          "trapToAvoid": "Saying `.bind(obj)` overrides an arrow function’s `this`.",
          "modelAnswer": "No. Because arrow functions have no own `this` binding, `.call(obj)`, `.apply(obj)`, and `.bind(obj)` silently ignore the `thisArg` parameter (though they still pass normal arguments). Lexical `this` cannot be rebound."
        }
      ],
      "interviewQuestion": {
        "targetFirms": "Meta / Uber / Flipkart",
        "question": "Why should you avoid defining an object method directly as an arrow function if it needs to access properties on that object via this?",
        "whatInterviewerExpects": "Recognizing that an object literal `{ ... }` does NOT create a new `this` scope, so a top-level arrow property captures the surrounding module/window `this` instead of the object.",
        "trapToAvoid": "Thinking arrow functions always bind `this` to the nearest curly braces.",
        "modelAnswer": "Object literals do not create a lexical function scope. An arrow function defined as `{ name: \"Desk\", greet: () => this.name }` captures `this` from the enclosing scope (module/undefined or window), not the object itself. Use regular method syntax `greet() { ... }` on objects, and use arrow functions for nested callbacks inside those methods."
      },
      "problemStatement": "<p>Implement <code>resolveThisBindings(contextName, outerThis, handlers)</code> to model how JavaScript resolves <code>this</code> for regular vs. arrow functions.</p>\n      <p>Each entry in <code>handlers</code> has <code>{ name: string, kind: 'regular'|'arrow', mode: 'method'|'detached'|'nestedInMethod' }</code>:</p>\n      <ul>\n        <li><code>kind: 'regular'</code>:\n          <ul>\n            <li>If <code>mode === 'method'</code> (called as <code>obj.fn()</code>): resolves to <code>contextName</code>.</li>\n            <li>If <code>mode === 'detached'</code> or <code>mode === 'nestedInMethod'</code> (called standalone in strict mode): resolves to <code>'undefined'</code>.</li>\n          </ul>\n        </li>\n        <li><code>kind: 'arrow'</code>:\n          <ul>\n            <li>If <code>mode === 'nestedInMethod'</code> (defined inside an object method): inherits the enclosing method's <code>this</code>, which is <code>contextName</code>.</li>\n            <li>If <code>mode === 'method'</code> or <code>mode === 'detached'</code> (defined directly on the object literal / outer scope): inherits <code>outerThis</code>.</li>\n          </ul>\n        </li>\n      </ul>\n      <p>Return an array of <code>{ name, resolvedThis }</code> objects in the same order.</p>",
      "functionName": "resolveThisBindings",
      "starterCode": "/**\n * Predicts resolved `this` value for regular vs arrow functions across call modes.\n * @param {string} contextName\n * @param {string} outerThis\n * @param {Array<{name: string, kind: 'regular'|'arrow', mode: 'method'|'detached'|'nestedInMethod'}>} handlers\n * @returns {Array<{name: string, resolvedThis: string}>}\n */\nfunction resolveThisBindings(contextName, outerThis, handlers) {\n  // Implement here\n}",
      "referenceSolution": "function resolveThisBindings(contextName, outerThis, handlers) {\n  return handlers.map(function(h) {\n    let resolvedThis;\n    if (h.kind === 'regular') {\n      resolvedThis = h.mode === 'method' ? contextName : 'undefined';\n    } else {\n      resolvedThis = h.mode === 'nestedInMethod' ? contextName : outerThis;\n    }\n    return { name: h.name, resolvedThis };\n  });\n}",
      "hints": [
        "Regular functions depend purely on call site: only a direct method call (obj.fn()) binds this to contextName; detached and nested calls become \"undefined\" in strict mode.",
        "Arrow functions depend on where they were written: inside a method (nestedInMethod) they inherit contextName; directly on the object literal (method or detached) they inherit outerThis."
      ],
      "tests": [
        {
          "description": "Resolves regular method vs detached callback vs nested arrow inside method",
          "input": [
            "OrderDesk",
            "moduleScope",
            [
              {
                "name": "submit",
                "kind": "regular",
                "mode": "method"
              },
              {
                "name": "detachedSubmit",
                "kind": "regular",
                "mode": "detached"
              },
              {
                "name": "mapTick",
                "kind": "arrow",
                "mode": "nestedInMethod"
              }
            ]
          ],
          "expected": [
            {
              "name": "submit",
              "resolvedThis": "OrderDesk"
            },
            {
              "name": "detachedSubmit",
              "resolvedThis": "undefined"
            },
            {
              "name": "mapTick",
              "resolvedThis": "OrderDesk"
            }
          ]
        },
        {
          "description": "Shows why top-level arrow method on an object literal misses contextName",
          "input": [
            "Portfolio",
            "window",
            [
              {
                "name": "arrowMethod",
                "kind": "arrow",
                "mode": "method"
              },
              {
                "name": "nestedRegular",
                "kind": "regular",
                "mode": "nestedInMethod"
              }
            ]
          ],
          "expected": [
            {
              "name": "arrowMethod",
              "resolvedThis": "window"
            },
            {
              "name": "nestedRegular",
              "resolvedThis": "undefined"
            }
          ]
        },
        {
          "description": "Handles detached arrow function retaining outer lexical scope",
          "input": [
            "TradeBot",
            "globalThis",
            [
              {
                "name": "detachedArrow",
                "kind": "arrow",
                "mode": "detached"
              }
            ]
          ],
          "expected": [
            {
              "name": "detachedArrow",
              "resolvedThis": "globalThis"
            }
          ]
        }
      ]
    },
    {
      "id": "found-04",
      "title": "Object & Array Destructuring with Defaults",
      "tier": "Tier 1: Modern JavaScript (ES6+) for Mendix Developers",
      "difficulty": "Beginner",
      "xp": 100,
      "beginnerGuide": "<h3>Why Destructuring Matters in Modern Codebases</h3>\n      <p>Full-stack APIs return deeply nested JSON payloads like <code>response.data.order.pricing.unitPrice</code>. Repeating long property chains everywhere is noisy, and if one intermediate key is missing, your app crashes with <code>Cannot read properties of undefined</code>.</p>\n      <h4>What Breaks in Real Apps Without Safe Defaults</h4>\n      <ul>\n        <li><strong>Missing Optional Fields:</strong> When an API omits <code>discountPct</code> or <code>tags</code>, arithmetic like <code>price * (1 - discountPct / 100)</code> turns into <code>NaN</code> (Not a Number) and corrupts totals.</li>\n        <li><strong>Verbose Boilerplate:</strong> Extracting 6 fields manually takes 6 repetitive lines instead of one clean pattern.</li>\n      </ul>\n      <h4>Step-by-Step Mental Model</h4>\n      <ol>\n        <li><strong>Object Destructuring:</strong> Match keys inside curly braces: <code>const { symbol, qty = 1 } = order</code>.</li>\n        <li><strong>Renaming on the Fly:</strong> Use a colon to rename: <code>const { id: orderId } = order</code>.</li>\n        <li><strong>Array Destructuring:</strong> Match positions inside square brackets: <code>const [primaryTag = 'general'] = tags</code>.</li>\n        <li><strong>Default Guards:</strong> Adding <code>= {}</code> on nested objects prevents crashing if the entire nested object is missing (<code>undefined</code>).</li>\n      </ol>",
      "conceptExplanation": "<p><strong>Destructuring assignment</strong> unpacks properties from objects and elements from arrays into distinct variables with optional <strong>default values</strong> and <strong>renaming</strong>.</p>\n      <ul>\n        <li>Defaults trigger strictly when the extracted value is <code>undefined</code> (note: <code>null</code> does NOT trigger destructuring defaults!).</li>\n        <li>Nested destructuring with fallback objects (<code>const { order = {} } = payload</code>) safely unpacks optional API shapes.</li>\n      </ul>",
      "mendixComparison": {
        "inMendix": "Mendix Import Mappings visually map incoming JSON keys onto Domain Model attributes, automatically leaving unmapped optional fields at their default attribute values.",
        "inFullStack": "In React and Node.js, destructuring with defaults is your inline Import Mapping—extracting exact keys from props or JSON payloads while specifying fallback values in one expression.",
        "mentalBridge": "Think of <code>const { qty = 1, price = 0 } = payload.order || {}</code> as an inline Mendix Import Mapping with default attribute values."
      },
      "mendixRosetta": {
        "title": "Mendix Equivalent: JSON Import Mapping to Non-Persistent Entity",
        "explanation": "Where Mendix requires drawing an Import Mapping diagram to pull fields out of JSON, JavaScript destructuring unpacks and defaults fields directly in one readable statement."
      },
      "realtimeExample": {
        "title": "NexusTrade: Unpacking Incoming Broker Webhook Payloads",
        "scenario": "External broker webhooks sometimes omit optional account tier metadata or tag arrays. Destructuring with defaults normalizes every ticket before validation.",
        "code": "function normalizeBrokerWebhook(payload = {}) {\n  const {\n    order: { id: orderId = 'UNASSIGNED', symbol = 'UNKNOWN', qty = 1, price = 0 } = {},\n    account: { tier = 'STANDARD', discountPct = 0 } = {},\n    tags: [primaryTag = 'general'] = []\n  } = payload;\n\n  return { orderId, symbol, qty, price, tier, discountPct, primaryTag };\n}",
        "walkthrough": "Notice the <code>= {}</code> and <code>= []</code> fallbacks on the nested objects/arrays themselves—if <code>payload.account</code> is missing, destructuring does not throw a TypeError."
      },
      "interviewQuestions": [
        {
          "targetFirms": "Stripe / Razorpay / Uber",
          "question": "Does a destructuring default value apply if the property value in the object is null?",
          "whatInterviewerExpects": "Crucial distinction: destructuring defaults ONLY trigger on undefined, NOT on null, 0, false, or \"\".",
          "trapToAvoid": "Saying null triggers default assignment.",
          "modelAnswer": "No. ES6 destructuring defaults only kick in when the property is strictly undefined (or missing). If a JSON API explicitly sends { discountPct: null }, destructuring assigns null, not the default. To guard against null too, normalize with ?? (nullish coalescing) afterward."
        },
        {
          "targetFirms": "Airbnb / Atlassian",
          "question": "How do you extract a property named \"type\" into a variable named \"orderType\" while still providing a default of \"MARKET\"?",
          "whatInterviewerExpects": "Exact syntax combining renaming (:) and default value (=).",
          "trapToAvoid": "Writing { type = \"MARKET\": orderType } in reverse order.",
          "modelAnswer": "You write `const { type: orderType = \"MARKET\" } = order`. The original key goes on the left of the colon, the new variable name goes on the right, and the default value comes last."
        }
      ],
      "interviewQuestion": {
        "targetFirms": "Stripe / Razorpay / Uber",
        "question": "Does a destructuring default value apply if the property value in the object is null?",
        "whatInterviewerExpects": "Crucial distinction: destructuring defaults ONLY trigger on undefined, NOT on null, 0, false, or \"\".",
        "trapToAvoid": "Saying null triggers default assignment.",
        "modelAnswer": "No. ES6 destructuring defaults only kick in when the property is strictly undefined (or missing). If a JSON API explicitly sends { discountPct: null }, destructuring assigns null, not the default. To guard against null too, normalize with ?? (nullish coalescing) afterward."
      },
      "problemStatement": "<p>Write <code>extractTradeTicket(payload)</code> to unpack and normalize a potentially sparse trade API payload using destructuring and defaults.</p>\n      <p>Input <code>payload</code> may omit <code>order</code>, <code>account</code>, or <code>tags</code> (or pass <code>null</code> for <code>payload</code>):</p>\n      <ul>\n        <li>From <code>order</code> (default <code>{}</code>): <code>id</code> -> <code>orderId</code> (default <code>'NEW'</code>), <code>symbol</code> (default <code>'CASH'</code>), <code>qty</code> (default <code>1</code>), <code>price</code> (default <code>0</code>).</li>\n        <li>From <code>account</code> (default <code>{}</code>): <code>tier</code> (default <code>'STANDARD'</code>), <code>discountPct</code> (default <code>0</code>).</li>\n        <li>From <code>tags</code> (default <code>[]</code>): first element -> <code>primaryTag</code> (default <code>'general'</code>).</li>\n        <li>Compute <code>netTotal = Number((qty * price * (1 - discountPct / 100)).toFixed(2))</code>.</li>\n      </ul>\n      <p>Return <code>{ orderId, symbol, qty, unitPrice: price, tier, netTotal, primaryTag }</code>.</p>",
      "functionName": "extractTradeTicket",
      "starterCode": "/**\n * Extracts and normalizes a sparse trade payload using destructuring + defaults.\n * @param {Object|null|undefined} payload\n * @returns {{orderId: string, symbol: string, qty: number, unitPrice: number, tier: string, netTotal: number, primaryTag: string}}\n */\nfunction extractTradeTicket(payload) {\n  // Implement here\n}",
      "referenceSolution": "function extractTradeTicket(payload) {\n  const safePayload = payload || {};\n  const {\n    order,\n    account,\n    tags\n  } = safePayload;\n\n  const {\n    id: orderId = 'NEW',\n    symbol = 'CASH',\n    qty = 1,\n    price = 0\n  } = order || {};\n\n  const {\n    tier = 'STANDARD',\n    discountPct = 0\n  } = account || {};\n\n  const [primaryTag = 'general'] = Array.isArray(tags) ? tags : [];\n\n  const safeQty = qty == null ? 1 : qty;\n  const safePrice = price == null ? 0 : price;\n  const safeDiscount = discountPct == null ? 0 : discountPct;\n  const netTotal = Number((safeQty * safePrice * (1 - safeDiscount / 100)).toFixed(2));\n\n  return {\n    orderId: orderId == null ? 'NEW' : orderId,\n    symbol: symbol == null ? 'CASH' : symbol,\n    qty: safeQty,\n    unitPrice: safePrice,\n    tier: tier == null ? 'STANDARD' : tier,\n    netTotal,\n    primaryTag: primaryTag == null ? 'general' : primaryTag\n  };\n}",
      "hints": [
        "Normalize null/undefined sub-objects with `order || {}` and `account || {}` before destructuring their keys.",
        "Remember to rename `id: orderId` and `price` to `unitPrice` in the returned object."
      ],
      "tests": [
        {
          "description": "Unpacks a full nested payload with discount calculation",
          "input": [
            {
              "order": {
                "id": "ORD-901",
                "symbol": "AAPL",
                "qty": 4,
                "price": 200
              },
              "account": {
                "tier": "PRO",
                "discountPct": 10
              },
              "tags": [
                "momentum",
                "tech"
              ]
            }
          ],
          "expected": {
            "orderId": "ORD-901",
            "symbol": "AAPL",
            "qty": 4,
            "unitPrice": 200,
            "tier": "PRO",
            "netTotal": 720,
            "primaryTag": "momentum"
          }
        },
        {
          "description": "Applies all defaults when payload is empty object",
          "input": [
            {}
          ],
          "expected": {
            "orderId": "NEW",
            "symbol": "CASH",
            "qty": 1,
            "unitPrice": 0,
            "tier": "STANDARD",
            "netTotal": 0,
            "primaryTag": "general"
          }
        },
        {
          "description": "Handles null payload and partial order fields safely",
          "input": [
            {
              "order": {
                "symbol": "TSLA",
                "price": 250
              },
              "tags": []
            }
          ],
          "expected": {
            "orderId": "NEW",
            "symbol": "TSLA",
            "qty": 1,
            "unitPrice": 250,
            "tier": "STANDARD",
            "netTotal": 250,
            "primaryTag": "general"
          }
        }
      ]
    },
    {
      "id": "found-05",
      "title": "Spread (...) & Rest Parameters for Immutable Updates",
      "tier": "Tier 1: Modern JavaScript (ES6+) for Mendix Developers",
      "difficulty": "Beginner",
      "xp": 100,
      "beginnerGuide": "<h3>Why Spread and Rest Exist</h3>\n      <p>In JavaScript, assigning <code>const copy = original</code> does NOT copy an object—it creates two variables pointing to the exact same object in memory! Modifying <code>copy.cash</code> silently mutates <code>original.cash</code> too, which breaks React re-renders and causes spooky bugs.</p>\n      <h4>What Breaks in Real Apps Without Shallow Copying</h4>\n      <ul>\n        <li><strong>React Skips Re-rendering:</strong> React checks <code>prevState === nextState</code> by reference. If you mutate an object in place, React thinks nothing changed and leaves stale numbers on screen.</li>\n        <li><strong>Corrupted Nested Limits:</strong> Doing only a top-level spread <code>{ ...portfolio }</code> still shares nested objects like <code>portfolio.limits</code> unless you spread nested objects explicitly too!</li>\n      </ul>\n      <h4>Step-by-Step Mental Model</h4>\n      <ol>\n        <li><strong>Spread (<code>...</code>) expands:</strong> Inside <code>{ ...a, ...b }</code> or <code>[...arr, item]</code>, it unpacks keys/elements into a brand-new object or array. Later keys overwrite earlier keys.</li>\n        <li><strong>Rest (<code>...</code>) collects:</strong> In function parameters <code>function fn(a, ...others)</code>, it gathers all remaining arguments into a real array.</li>\n        <li><strong>Deep Nested Spread:</strong> Update nested objects like <code>limits</code> by spreading both outer and inner levels: <code>{ ...base, limits: { ...base.limits, ...patch.limits } }</code>.</li>\n      </ol>",
      "conceptExplanation": "<p>The <code>...</code> syntax serves two opposite roles depending on context:</p>\n      <ul>\n        <li><strong>Spread syntax</strong> expands an iterable or object properties into a new array/object literal, enabling clean immutable updates.</li>\n        <li><strong>Rest parameters</strong> (<code>...rest</code>) collect trailing function arguments or remaining destructured properties into a new array/object.</li>\n        <li><strong>Crucial gotcha:</strong> Spread creates a <em>shallow</em> copy—nested objects/arrays must also be spread when modified to avoid mutating inputs.</li>\n      </ul>",
      "mendixComparison": {
        "inMendix": "Mendix entities live in session/database state and are modified directly via \"Change Object\" actions, mutating attributes in place.",
        "inFullStack": "In React, Redux, and modern TypeScript services, state is treated as immutable: you construct a new object snapshot using <code>{ ...prev, field: newValue }</code> so UI diffs and undo/audit logs stay reliable.",
        "mentalBridge": "Think of <code>{ ...prev, status: \"FILLED\" }</code> as cloning a Mendix Non-Persistent Entity and setting one changed attribute on the clone so the previous snapshot remains untouched."
      },
      "mendixRosetta": {
        "title": "Mendix Equivalent: Clone Object vs. ES6 Object Spread Snapshot",
        "explanation": "Where Mendix mutates an entity in place with Change Object, full-stack apps produce a fresh shallow-cloned snapshot with spread so state transitions remain traceable."
      },
      "realtimeExample": {
        "title": "NexusTrade: Immutable Account Risk Limit Update",
        "scenario": "Updating daily trade limits on a trader profile without mutating the cached previous state snapshot.",
        "code": "function applyLimitUpdate(profile, limitPatch, ...newSymbols) {\n  const mergedWatchlist = [...new Set([...profile.watchlist, ...newSymbols])];\n  return {\n    ...profile,\n    limits: {\n      ...profile.limits,\n      ...limitPatch\n    },\n    watchlist: mergedWatchlist\n  };\n}",
        "walkthrough": "Both <code>profile</code> and <code>profile.limits</code> are spread into new objects, and <code>...newSymbols</code> uses rest parameters to accept any number of ticker arguments cleanly."
      },
      "interviewQuestions": [
        {
          "targetFirms": "Meta / Amazon / Swiggy",
          "question": "Why does `{ ...obj }` fail to protect nested objects from mutation, and how do you handle it cleanly?",
          "whatInterviewerExpects": "Recognizing shallow copy semantics vs structural sharing / deep cloning (`structuredClone`).",
          "trapToAvoid": "Claiming spread performs a deep clone of all nested levels.",
          "modelAnswer": "Object spread performs a shallow copy: top-level primitive properties are copied by value, but nested objects/arrays still share the original memory reference. To update a nested object immutably without mutating the original, spread each modified nested level (structural sharing) or use `structuredClone(obj)` when a full deep copy is needed."
        },
        {
          "targetFirms": "Google / Microsoft",
          "question": "How do rest parameters (...args) differ from the legacy `arguments` keyword in JavaScript functions?",
          "whatInterviewerExpects": "Rest parameters create a true Array instance, work inside arrow functions, and capture only remaining trailing args.",
          "trapToAvoid": "Thinking `arguments` works inside arrow functions or has `.map()` directly.",
          "modelAnswer": "The legacy `arguments` object is array-like (missing `.map`/`.filter`), includes all arguments, and does not exist in arrow functions. Rest parameters (`...args`) always produce a genuine `Array`, work in arrow functions, and cleanly gather only the remaining parameters after named ones."
        }
      ],
      "interviewQuestion": {
        "targetFirms": "Meta / Amazon / Swiggy",
        "question": "Why does `{ ...obj }` fail to protect nested objects from mutation, and how do you handle it cleanly?",
        "whatInterviewerExpects": "Recognizing shallow copy semantics vs structural sharing / deep cloning (`structuredClone`).",
        "trapToAvoid": "Claiming spread performs a deep clone of all nested levels.",
        "modelAnswer": "Object spread performs a shallow copy: top-level primitive properties are copied by value, but nested objects/arrays still share the original memory reference. To update a nested object immutably without mutating the original, spread each modified nested level (structural sharing) or use `structuredClone(obj)` when a full deep copy is needed."
      },
      "problemStatement": "<p>Implement <code>mergePortfolioPatch(basePortfolio, patch, ...extraSymbols)</code> to immutably update a trader's portfolio config.</p>\n      <ul>\n        <li><code>basePortfolio</code> has <code>{ owner, cash, limits: { maxOrderUsd, maxDailyTrades }, watchlist: string[] }</code>.</li>\n        <li><code>patch</code> may contain top-level overrides (like <code>cash</code>) and/or a partial <code>limits</code> object.</li>\n        <li>Merge top-level fields and nested <code>limits</code> <strong>without mutating</strong> <code>basePortfolio</code> or <code>basePortfolio.limits</code>.</li>\n        <li>Append any <code>extraSymbols</code> (from rest parameters) to <code>watchlist</code>, skipping duplicates already in <code>watchlist</code> while preserving original order.</li>\n        <li>Return <code>{ updatedPortfolio, addedSymbolsCount }</code>.</li>\n      </ul>",
      "functionName": "mergePortfolioPatch",
      "starterCode": "/**\n * Immutably merges portfolio patch and appends unique rest symbols to watchlist.\n * @param {Object} basePortfolio\n * @param {Object} patch\n * @param {...string} extraSymbols\n * @returns {{ updatedPortfolio: Object, addedSymbolsCount: number }}\n */\nfunction mergePortfolioPatch(basePortfolio, patch = {}, ...extraSymbols) {\n  // Implement here\n}",
      "referenceSolution": "function mergePortfolioPatch(basePortfolio, patch = {}, ...extraSymbols) {\n  const safePatch = patch || {};\n  const existingWatchlist = Array.isArray(basePortfolio.watchlist) ? basePortfolio.watchlist : [];\n  const nextWatchlist = [...existingWatchlist];\n  let addedSymbolsCount = 0;\n\n  for (let i = 0; i < extraSymbols.length; i++) {\n    const sym = extraSymbols[i];\n    if (!nextWatchlist.includes(sym)) {\n      nextWatchlist.push(sym);\n      addedSymbolsCount += 1;\n    }\n  }\n\n  const updatedPortfolio = {\n    ...basePortfolio,\n    ...safePatch,\n    limits: {\n      ...(basePortfolio.limits || {}),\n      ...(safePatch.limits || {})\n    },\n    watchlist: nextWatchlist\n  };\n\n  return { updatedPortfolio, addedSymbolsCount };\n}",
      "hints": [
        "Spread basePortfolio and safePatch first, then explicitly overwrite limits with { ...basePortfolio.limits, ...safePatch.limits }.",
        "Clone watchlist with [...basePortfolio.watchlist] before pushing unique items from extraSymbols."
      ],
      "tests": [
        {
          "description": "Merges nested limits immutably and deduplicates rest symbols",
          "input": [
            {
              "owner": "Ravi",
              "cash": 5000,
              "limits": {
                "maxOrderUsd": 1000,
                "maxDailyTrades": 5
              },
              "watchlist": [
                "AAPL",
                "MSFT"
              ]
            },
            {
              "cash": 7500,
              "limits": {
                "maxOrderUsd": 2500
              }
            },
            "MSFT",
            "NVDA",
            "TSLA"
          ],
          "expected": {
            "updatedPortfolio": {
              "owner": "Ravi",
              "cash": 7500,
              "limits": {
                "maxOrderUsd": 2500,
                "maxDailyTrades": 5
              },
              "watchlist": [
                "AAPL",
                "MSFT",
                "NVDA",
                "TSLA"
              ]
            },
            "addedSymbolsCount": 2
          }
        },
        {
          "description": "Works cleanly when patch is empty and no extra symbols are passed",
          "input": [
            {
              "owner": "Elena",
              "cash": 1200,
              "limits": {
                "maxOrderUsd": 500,
                "maxDailyTrades": 3
              },
              "watchlist": [
                "BTC"
              ]
            },
            {}
          ],
          "expected": {
            "updatedPortfolio": {
              "owner": "Elena",
              "cash": 1200,
              "limits": {
                "maxOrderUsd": 500,
                "maxDailyTrades": 3
              },
              "watchlist": [
                "BTC"
              ]
            },
            "addedSymbolsCount": 0
          }
        },
        {
          "description": "Deduplicates repeated symbols within extraSymbols itself",
          "input": [
            {
              "owner": "Sam",
              "cash": 100,
              "limits": {
                "maxOrderUsd": 100,
                "maxDailyTrades": 1
              },
              "watchlist": []
            },
            {
              "limits": {
                "maxDailyTrades": 10
              }
            },
            "GOOG",
            "GOOG",
            "META"
          ],
          "expected": {
            "updatedPortfolio": {
              "owner": "Sam",
              "cash": 100,
              "limits": {
                "maxOrderUsd": 100,
                "maxDailyTrades": 10
              },
              "watchlist": [
                "GOOG",
                "META"
              ]
            },
            "addedSymbolsCount": 2
          }
        }
      ]
    },
    {
      "id": "found-06",
      "title": "Array .map() Transformations",
      "tier": "Tier 1: Modern JavaScript (ES6+) for Mendix Developers",
      "difficulty": "Beginner",
      "xp": 100,
      "beginnerGuide": "<h3>Why <code>.map()</code> Replaced Manual <code>for</code> Loops</h3>\n      <p>Almost half of all frontend and backend code takes a list of raw objects from an API or database and reshapes every item into a cleaner format for display. Writing <code>const result = []; for (...) { result.push(...) }</code> every time is verbose and prone to accidental mutation.</p>\n      <h4>What Breaks in Real Apps Without <code>.map()</code></h4>\n      <ul>\n        <li><strong>Mutating Source Arrays:</strong> Beginners often modify items directly inside a <code>forEach</code> loop, corrupting cached API responses shared by other components.</li>\n        <li><strong>Length Mismatches &amp; Undefined Slots:</strong> Forgetting to return a value inside <code>.map()</code> produces an array full of <code>undefined</code> entries!</li>\n      </ul>\n      <h4>Step-by-Step Mental Model</h4>\n      <ol>\n        <li><strong>1-to-1 Conveyor Belt:</strong> An array of length <code>N</code> enters <code>.map()</code>, and a brand-new array of exact length <code>N</code> comes out.</li>\n        <li><strong>Pure Transform Function:</strong> Your callback receives each item (and optional index) and returns the transformed item.</li>\n        <li><strong>Never Use <code>.map()</code> to Skip Items:</strong> If you want fewer items, use <code>.filter()</code> first, then <code>.map()</code>.</li>\n      </ol>",
      "conceptExplanation": "<p><code>Array.prototype.map(fn)</code> creates a <strong>new array</strong> populated with the return values of calling <code>fn(item, index, array)</code> on every element.</p>\n      <ul>\n        <li>Always preserves exact array length (<code>output.length === input.length</code>).</li>\n        <li>Does not mutate the original array (as long as your callback returns new objects rather than mutating <code>item</code>).</li>\n      </ul>",
      "mendixComparison": {
        "inMendix": "In a Mendix Microflow, converting a list of API entities into ViewModels requires creating an empty target List, looping with an Iterator, creating a new object inside the loop, and adding it with Change List -> Add.",
        "inFullStack": "In JavaScript and React, <code>rawItems.map(item => ({ ... }))</code> replaces that entire 4-activity Microflow loop in a single declarative expression—and is the exact pattern React uses to render lists into JSX.",
        "mentalBridge": "Think of <code>.map()</code> as a Mendix Microflow Loop whose only job is \"for each input object, build one transformed output object and add it to a brand-new output list.\""
      },
      "mendixRosetta": {
        "title": "Mendix Equivalent: Microflow Loop + Create Object + Add to Output List",
        "explanation": "Mendix requires manually creating an output list and appending inside a loop. .map() automates list allocation and appends whatever your callback returns."
      },
      "realtimeExample": {
        "title": "NexusTrade: Converting Exchange Cents to UI Quote Cards",
        "scenario": "The pricing engine receives raw integer prices in cents from the wire feed and maps them into human-readable dollar quotes with bid-ask spreads for the React watchlist.",
        "code": "function toUiQuotes(rawTicks) {\n  return rawTicks.map((tick) => {\n    const bidPrice = Number((tick.bidCents / 100).toFixed(2));\n    const askPrice = Number((tick.askCents / 100).toFixed(2));\n    return {\n      symbol: tick.ticker.toUpperCase(),\n      bidPrice,\n      askPrice,\n      spread: Number((askPrice - bidPrice).toFixed(2))\n    };\n  });\n}",
        "walkthrough": "Each raw tick becomes one clean UI quote object without modifying <code>rawTicks</code>, and <code>Number(...toFixed(2))</code> prevents floating-point noise."
      },
      "interviewQuestions": [
        {
          "targetFirms": "Amazon / Flipkart / Zomato",
          "question": "What is the difference between Array.prototype.forEach and Array.prototype.map?",
          "whatInterviewerExpects": "Understanding return value (undefined vs new array), chaining ability, and functional immutability.",
          "trapToAvoid": "Saying .map() is faster or that both return a new array.",
          "modelAnswer": "forEach() always returns undefined and is meant purely for side effects (logging, DOM writes). map() allocates and returns a new array of the same length containing each callback’s return value, making it ideal for pure data transformations and React list rendering."
        },
        {
          "targetFirms": "Meta / Vercel",
          "question": "Why does `[\"10\", \"20\", \"30\"].map(parseInt)` return `[10, NaN, NaN]` instead of `[10, 20, 30]`?",
          "whatInterviewerExpects": "Knowing that `.map()` passes three arguments `(element, index, array)` to the callback, and `parseInt(str, radix)` treats `index` as the base radix!",
          "trapToAvoid": "Blaming type coercion or string formatting.",
          "modelAnswer": "Array.map calls the callback with `(value, index, array)`. Passing `parseInt` directly invokes `parseInt(\"10\", 0)` (10), `parseInt(\"20\", 1)` (NaN, invalid radix 1), and `parseInt(\"30\", 2)` (NaN, \"3\" is invalid in base 2). Always wrap with `s => parseInt(s, 10)` or `Number`."
        }
      ],
      "interviewQuestion": {
        "targetFirms": "Amazon / Flipkart / Zomato",
        "question": "What is the difference between Array.prototype.forEach and Array.prototype.map?",
        "whatInterviewerExpects": "Understanding return value (undefined vs new array), chaining ability, and functional immutability.",
        "trapToAvoid": "Saying .map() is faster or that both return a new array.",
        "modelAnswer": "forEach() always returns undefined and is meant purely for side effects (logging, DOM writes). map() allocates and returns a new array of the same length containing each callback’s return value, making it ideal for pure data transformations and React list rendering."
      },
      "problemStatement": "<p>Implement <code>normalizeMarketQuotes(rawTicks)</code> using <code>.map()</code> to transform raw exchange ticks into clean UI quote objects.</p>\n      <p>Each input tick has <code>{ ticker: string, bidCents: number, askCents: number }</code>:</p>\n      <ul>\n        <li><code>symbol</code>: uppercase trimmed <code>ticker</code>.</li>\n        <li><code>bidPrice</code>: <code>bidCents / 100</code> rounded to 2 decimals.</li>\n        <li><code>askPrice</code>: <code>askCents / 100</code> rounded to 2 decimals.</li>\n        <li><code>spread</code>: <code>askPrice - bidPrice</code> rounded to 2 decimals.</li>\n        <li><code>midPrice</code>: <code>(bidPrice + askPrice) / 2</code> rounded to 2 decimals.</li>\n      </ul>\n      <p>Return the new array of normalized quote objects.</p>",
      "functionName": "normalizeMarketQuotes",
      "starterCode": "/**\n * Converts raw cent-denominated exchange ticks into clean dollar quote objects.\n * @param {Array<{ticker: string, bidCents: number, askCents: number}>} rawTicks\n * @returns {Array<{symbol: string, bidPrice: number, askPrice: number, spread: number, midPrice: number}>}\n */\nfunction normalizeMarketQuotes(rawTicks) {\n  // Implement here\n}",
      "referenceSolution": "function normalizeMarketQuotes(rawTicks) {\n  return rawTicks.map(function(tick) {\n    const bidPrice = Number((tick.bidCents / 100).toFixed(2));\n    const askPrice = Number((tick.askCents / 100).toFixed(2));\n    const spread = Number((askPrice - bidPrice).toFixed(2));\n    const midPrice = Number(((bidPrice + askPrice) / 2).toFixed(2));\n    return {\n      symbol: tick.ticker.trim().toUpperCase(),\n      bidPrice,\n      askPrice,\n      spread,\n      midPrice\n    };\n  });\n}",
      "hints": [
        "Use rawTicks.map(...) and return a brand-new object for each tick.",
        "Wrap arithmetic results in Number((val).toFixed(2)) so floating-point subtraction like 10.20 - 10.10 stays clean."
      ],
      "tests": [
        {
          "description": "Transforms multiple exchange ticks with spread and midPrice",
          "input": [
            [
              {
                "ticker": " aapl ",
                "bidCents": 18510,
                "askCents": 18520
              },
              {
                "ticker": "msft",
                "bidCents": 41000,
                "askCents": 41050
              }
            ]
          ],
          "expected": [
            {
              "symbol": "AAPL",
              "bidPrice": 185.1,
              "askPrice": 185.2,
              "spread": 0.1,
              "midPrice": 185.15
            },
            {
              "symbol": "MSFT",
              "bidPrice": 410,
              "askPrice": 410.5,
              "spread": 0.5,
              "midPrice": 410.25
            }
          ]
        },
        {
          "description": "Handles empty input array cleanly",
          "input": [
            []
          ],
          "expected": []
        },
        {
          "description": "Handles zero-spread locked quote",
          "input": [
            [
              {
                "ticker": "nvda",
                "bidCents": 9999,
                "askCents": 9999
              }
            ]
          ],
          "expected": [
            {
              "symbol": "NVDA",
              "bidPrice": 99.99,
              "askPrice": 99.99,
              "spread": 0,
              "midPrice": 99.99
            }
          ]
        }
      ]
    },
    {
      "id": "found-07",
      "title": "Array .filter() & Predicate Composition",
      "tier": "Tier 1: Modern JavaScript (ES6+) for Mendix Developers",
      "difficulty": "Beginner",
      "xp": 100,
      "beginnerGuide": "<h3>Why <code>.filter()</code> Exists</h3>\n      <p>Enterprise UIs constantly slice lists: \"show only open orders above $1,000\", \"hide cancelled trades\", or \"show active alerts\". Writing nested <code>if</code> conditions inside manual <code>for</code> loops mixes collection mechanics with business rules.</p>\n      <h4>What Breaks in Real Apps Without Clean Filtering</h4>\n      <ul>\n        <li><strong>In-Place Deletion Bugs:</strong> Calling <code>array.splice()</code> while looping forward skips every second element because the indices shift underneath you!</li>\n        <li><strong>Truthy/Falsy Traps:</strong> Returning a number like <code>0</code> inside <code>.filter()</code> discards valid items because <code>.filter()</code> expects a boolean truthy/falsy result.</li>\n      </ul>\n      <h4>Step-by-Step Mental Model</h4>\n      <ol>\n        <li><strong>Gatekeeper Callback:</strong> <code>.filter(predicate)</code> calls your function on each element.</li>\n        <li><strong>Keep or Drop:</strong> Return <code>true</code> to keep the element in the brand-new output array, or <code>false</code> to skip it.</li>\n        <li><strong>Compose with <code>.map()</code>:</strong> Chain <code>orders.filter(...).map(...)</code> to filter first and reshape only the survivors.</li>\n      </ol>",
      "conceptExplanation": "<p><code>Array.prototype.filter(predicate)</code> returns a <strong>new array</strong> containing only the elements for which <code>predicate(item)</code> returns truthy.</p>\n      <ul>\n        <li>Never mutates the source array.</li>\n        <li>Always returns an array (empty <code>[]</code> if zero items match—never <code>null</code> or <code>undefined</code>).</li>\n      </ul>",
      "mendixComparison": {
        "inMendix": "Mendix provides a dedicated <strong>List Operation -> Filter</strong> activity (filtering by one attribute value) or XPath constraints on a Retrieve action.",
        "inFullStack": "In JavaScript, <code>.filter()</code> accepts an arbitrary predicate function combining any number of conditions (<code>&&</code>, <code>||</code>, nested properties, dynamic thresholds) without mutating the source array.",
        "mentalBridge": "Think of <code>orders.filter(o => o.status === \"OPEN\" && o.notional >= 500)</code> as a Mendix List Operation -> Filter that supports full multi-rule Microflow expressions inline."
      },
      "mendixRosetta": {
        "title": "Mendix Equivalent: List Operation (Filter) & In-Memory XPath",
        "explanation": "Mendix List Filter matches a single attribute equality unless you build a manual Loop. JavaScript .filter() evaluates any multi-condition boolean predicate cleanly."
      },
      "realtimeExample": {
        "title": "NexusTrade: Filtering Actionable High-Value Open Orders",
        "scenario": "Before dispatching orders to the risk engine, NexusTrade filters out cancelled orders, enforces minimum notional value, and keeps only permitted sides.",
        "code": "function selectRiskCheckOrders(orders, minNotional) {\n  return orders\n    .filter((o) => o.status !== 'CANCELLED')\n    .filter((o) => o.qty * o.price >= minNotional);\n}",
        "walkthrough": "Chaining focused <code>.filter()</code> calls keeps each business rule readable, testable, and completely non-destructive to the original <code>orders</code> array."
      },
      "interviewQuestions": [
        {
          "targetFirms": "Amazon / Atlassian / Razorpay",
          "question": "What happens if you try to remove matching items from an array in-place using array.splice(i, 1) inside a standard forward for-loop?",
          "whatInterviewerExpects": "Recognizing index shifting bugs (adjacent matching items get skipped) and why immutable .filter() avoids this entirely.",
          "trapToAvoid": "Saying splice inside a forward loop works fine as long as you check array.length.",
          "modelAnswer": "Removing element i with splice shifts element i+1 into slot i, and then the loop increments i++ to i+1—skipping the shifted element completely. Using .filter() avoids index mutation bugs altogether by building a clean new array in one O(n) pass."
        },
        {
          "targetFirms": "Google / Meta",
          "question": "If you need to filter 100,000 items AND transform each survivor, what is the performance trade-off between `arr.filter(...).map(...)` vs a single `for` or `reduce` pass?",
          "whatInterviewerExpects": "Understanding intermediate array allocation vs readability, and knowing that for typical UI lists (<10k) filter+map is preferred for clarity while hot paths can fuse into one pass.",
          "trapToAvoid": "Claiming filter().map() is O(n^2)—it is still O(n), just two linear passes with one intermediate array.",
          "modelAnswer": "Chaining `.filter().map()` is still O(n) time, not O(n^2), though it performs two passes and allocates an intermediate array. For typical UI/business arrays, filter().map() wins on readability; on huge hot-path streams (100k+ ticks/sec), fusing into a single loop avoids extra GC pressure."
        }
      ],
      "interviewQuestion": {
        "targetFirms": "Amazon / Atlassian / Razorpay",
        "question": "What happens if you try to remove matching items from an array in-place using array.splice(i, 1) inside a standard forward for-loop?",
        "whatInterviewerExpects": "Recognizing index shifting bugs (adjacent matching items get skipped) and why immutable .filter() avoids this entirely.",
        "trapToAvoid": "Saying splice inside a forward loop works fine as long as you check array.length.",
        "modelAnswer": "Removing element i with splice shifts element i+1 into slot i, and then the loop increments i++ to i+1—skipping the shifted element completely. Using .filter() avoids index mutation bugs altogether by building a clean new array in one O(n) pass."
      },
      "problemStatement": "<p>Implement <code>filterActionableOrders(orders, criteria)</code> using <code>.filter()</code> and <code>.map()</code>.</p>\n      <p>Each order has <code>{ id, symbol, side, qty, price, status }</code>. Criteria has <code>{ minNotional, allowedSides, excludeCancelled }</code>:</p>\n      <ul>\n        <li>Keep an order only if:\n          <ol>\n            <li><code>qty * price &gt;= criteria.minNotional</code></li>\n            <li><code>criteria.allowedSides.includes(order.side)</code></li>\n            <li>If <code>criteria.excludeCancelled</code> is <code>true</code>, <code>order.status !== 'CANCELLED'</code>.</li>\n          </ol>\n        </li>\n      </ul>\n      <p>Return <code>{ matchingIds: string[], totalMatched: number, totalInput: number }</code> where <code>matchingIds</code> preserves the input order of matched orders.</p>",
      "functionName": "filterActionableOrders",
      "starterCode": "/**\n * Filters orders matching notional, side, and status criteria.\n * @param {Array<Object>} orders\n * @param {{minNotional: number, allowedSides: string[], excludeCancelled: boolean}} criteria\n * @returns {{ matchingIds: string[], totalMatched: number, totalInput: number }}\n */\nfunction filterActionableOrders(orders, criteria) {\n  // Implement here\n}",
      "referenceSolution": "function filterActionableOrders(orders, criteria) {\n  const matched = orders.filter(function(order) {\n    const notional = order.qty * order.price;\n    if (notional < criteria.minNotional) return false;\n    if (!criteria.allowedSides.includes(order.side)) return false;\n    if (criteria.excludeCancelled && order.status === 'CANCELLED') return false;\n    return true;\n  });\n\n  return {\n    matchingIds: matched.map(function(o) { return o.id; }),\n    totalMatched: matched.length,\n    totalInput: orders.length\n  };\n}",
      "hints": [
        "Compute notional = order.qty * order.price inside the .filter() predicate and return false early on any failed check.",
        "Use .map(o => o.id) on the filtered result to collect matchingIds."
      ],
      "tests": [
        {
          "description": "Filters by minNotional, allowedSides, and excludeCancelled",
          "input": [
            [
              {
                "id": "O1",
                "symbol": "AAPL",
                "side": "BUY",
                "qty": 10,
                "price": 150,
                "status": "OPEN"
              },
              {
                "id": "O2",
                "symbol": "AAPL",
                "side": "SELL",
                "qty": 10,
                "price": 150,
                "status": "OPEN"
              },
              {
                "id": "O3",
                "symbol": "MSFT",
                "side": "BUY",
                "qty": 1,
                "price": 200,
                "status": "OPEN"
              },
              {
                "id": "O4",
                "symbol": "NVDA",
                "side": "BUY",
                "qty": 5,
                "price": 300,
                "status": "CANCELLED"
              }
            ],
            {
              "minNotional": 1000,
              "allowedSides": [
                "BUY"
              ],
              "excludeCancelled": true
            }
          ],
          "expected": {
            "matchingIds": [
              "O1"
            ],
            "totalMatched": 1,
            "totalInput": 4
          }
        },
        {
          "description": "Includes cancelled orders when excludeCancelled is false",
          "input": [
            [
              {
                "id": "O1",
                "symbol": "AAPL",
                "side": "BUY",
                "qty": 10,
                "price": 100,
                "status": "CANCELLED"
              },
              {
                "id": "O2",
                "symbol": "TSLA",
                "side": "SELL",
                "qty": 5,
                "price": 200,
                "status": "FILLED"
              }
            ],
            {
              "minNotional": 1000,
              "allowedSides": [
                "BUY",
                "SELL"
              ],
              "excludeCancelled": false
            }
          ],
          "expected": {
            "matchingIds": [
              "O1",
              "O2"
            ],
            "totalMatched": 2,
            "totalInput": 2
          }
        },
        {
          "description": "Returns empty matchingIds when nothing satisfies criteria",
          "input": [
            [
              {
                "id": "O1",
                "symbol": "AAPL",
                "side": "BUY",
                "qty": 1,
                "price": 50,
                "status": "OPEN"
              }
            ],
            {
              "minNotional": 500,
              "allowedSides": [
                "BUY"
              ],
              "excludeCancelled": true
            }
          ],
          "expected": {
            "matchingIds": [],
            "totalMatched": 0,
            "totalInput": 1
          }
        }
      ]
    },
    {
      "id": "found-08",
      "title": "Array .reduce() Aggregations & Grouping",
      "tier": "Tier 1: Modern JavaScript (ES6+) for Mendix Developers",
      "difficulty": "Beginner",
      "xp": 100,
      "beginnerGuide": "<h3>Why <code>.reduce()</code> Is the Swiss Army Knife of Data Processing</h3>\n      <p>While <code>.map()</code> outputs an array of the same length and <code>.filter()</code> outputs a shorter array, <code>.reduce()</code> boils an entire array down into <em>anything</em>: a single sum, a min/max summary, or a dictionary grouped by category or ticker symbol.</p>\n      <h4>What Breaks in Real Apps Without Proper <code>.reduce()</code> Habits</h4>\n      <ul>\n        <li><strong>Forgetting the Initial Value:</strong> Calling <code>arr.reduce(fn)</code> without a second argument crashes with <code>TypeError: Reduce of empty array with no initial value</code> when an API returns <code>[]</code>!</li>\n        <li><strong>Forgetting to Return the Accumulator:</strong> Every iteration must <code>return acc</code>, otherwise <code>acc</code> becomes <code>undefined</code> on the very next item.</li>\n      </ul>\n      <h4>Step-by-Step Mental Model</h4>\n      <ol>\n        <li><strong>Starting Clipboard (<code>initialValue</code>):</strong> Pass <code>0</code> for sums, or <code>{}</code> for grouping into an object map.</li>\n        <li><strong>Fold One Item at a Time:</strong> Your callback receives <code>(acc, currentItem)</code>, updates the running summary, and returns <code>acc</code> for the next item.</li>\n        <li><strong>Final Result:</strong> After the last item, <code>.reduce()</code> returns the final <code>acc</code>.</li>\n      </ol>",
      "conceptExplanation": "<p><code>Array.prototype.reduce(reducerFn, initialValue)</code> folds an array sequentially into a single accumulated value (number, object, or map).</p>\n      <ul>\n        <li>Always pass an explicit <code>initialValue</code> (e.g., <code>0</code> or <code>{}</code>) so empty arrays return safely without throwing.</li>\n        <li>Ideal for computing portfolio totals, grouping records by key, and aggregating trade ledgers in one O(n) pass.</li>\n      </ul>",
      "mendixComparison": {
        "inMendix": "Mendix provides <strong>Aggregate List</strong> (Sum, Average, Count, Min, Max) for flat numeric sums, and requires nested Loops + Find in List to group totals by category.",
        "inFullStack": "In JavaScript, <code>.reduce()</code> handles both flat numeric aggregates AND multi-bucket grouping (like SQL <code>GROUP BY</code>) in a single O(n) loop.",
        "mentalBridge": "Think of <code>.reduce((acc, item) => ..., {})</code> as a Mendix Aggregate List action supercharged to build grouped sub-summaries per symbol in one pass."
      },
      "mendixRosetta": {
        "title": "Mendix Equivalent: Aggregate List & Manual Grouping Loop",
        "explanation": "Mendix Aggregate List computes a single scalar across a list. .reduce() generalizes that into building multi-field summaries or grouped dictionaries in one pass."
      },
      "realtimeExample": {
        "title": "NexusTrade: Rolling Trade Ledger into Per-Symbol Positions",
        "scenario": "Given raw buy/sell executions from the day, aggregate net shares held and total cash spent/received per ticker symbol.",
        "code": "function groupTradesBySymbol(trades) {\n  return trades.reduce((acc, t) => {\n    if (!acc[t.symbol]) {\n      acc[t.symbol] = { netQty: 0, buyValue: 0, sellValue: 0 };\n    }\n    const notional = t.qty * t.price;\n    if (t.side === 'BUY') {\n      acc[t.symbol].netQty += t.qty;\n      acc[t.symbol].buyValue += notional;\n    } else {\n      acc[t.symbol].netQty -= t.qty;\n      acc[t.symbol].sellValue += notional;\n    }\n    return acc;\n  }, {});\n}",
        "walkthrough": "Starting from <code>{}</code>, each trade initializes its symbol bucket on first sight, updates running totals, and returns <code>acc</code>."
      },
      "interviewQuestions": [
        {
          "targetFirms": "Amazon / Stripe / Swiggy",
          "question": "What happens when you call [].reduce((a, b) => a + b) without an initialValue, and why?",
          "whatInterviewerExpects": "Knowing it throws a TypeError because JavaScript tries to use the 0th element as initial accumulator when none is provided.",
          "trapToAvoid": "Guessing it returns 0 or undefined.",
          "modelAnswer": "It throws `TypeError: Reduce of empty array with no initial value`. Without an explicit initialValue, reduce defaults the accumulator to `array[0]` and starts iterating at index 1—which is impossible on an empty array. Always provide an initialValue like `0` or `{}`."
        },
        {
          "targetFirms": "Flipkart / Razorpay",
          "question": "Why does returning `{ ...acc, [key]: val }` inside `.reduce()` on 50,000 items cause performance degradation?",
          "whatInterviewerExpects": "Understanding O(n^2) shallow-copy overhead when cloning the growing accumulator object on every iteration vs mutating the freshly created local accumulator.",
          "trapToAvoid": "Insisting you must spread `acc` inside every single reduce step even for local accumulators.",
          "modelAnswer": "Spreading `acc` on every step copies all existing keys each iteration, turning an O(n) aggregation into O(n^2) time and massive GC pressure. Because the initial `{}` accumulator was created locally inside `.reduce()` and isn’t shared externally, mutating `acc[key]` directly inside the reducer keeps the function externally pure while running in O(n)."
        }
      ],
      "interviewQuestion": {
        "targetFirms": "Amazon / Stripe / Swiggy",
        "question": "What happens when you call [].reduce((a, b) => a + b) without an initialValue, and why?",
        "whatInterviewerExpects": "Knowing it throws a TypeError because JavaScript tries to use the 0th element as initial accumulator when none is provided.",
        "trapToAvoid": "Guessing it returns 0 or undefined.",
        "modelAnswer": "It throws `TypeError: Reduce of empty array with no initial value`. Without an explicit initialValue, reduce defaults the accumulator to `array[0]` and starts iterating at index 1—which is impossible on an empty array. Always provide an initialValue like `0` or `{}`."
      },
      "problemStatement": "<p>Implement <code>summarizeHoldingsByAsset(trades)</code> using <code>.reduce()</code> to aggregate executions by symbol.</p>\n      <p>Each trade has <code>{ symbol: string, side: 'BUY'|'SELL', qty: number, price: number }</code>:</p>\n      <ul>\n        <li>For each unique <code>symbol</code>, accumulate:\n          <ul>\n            <li><code>netQty</code>: +<code>qty</code> for <code>'BUY'</code>, -<code>qty</code> for <code>'SELL'</code></li>\n            <li><code>grossBuy</code>: sum of <code>qty * price</code> for <code>'BUY'</code> trades (rounded to 2 decimals)</li>\n            <li><code>grossSell</code>: sum of <code>qty * price</code> for <code>'SELL'</code> trades (rounded to 2 decimals)</li>\n            <li><code>netCashflow</code>: <code>grossSell - grossBuy</code> (rounded to 2 decimals; cash received minus cash spent)</li>\n          </ul>\n        </li>\n      </ul>\n      <p>Return an object keyed by symbol (e.g., <code>{ AAPL: { netQty, grossBuy, grossSell, netCashflow } }</code>).</p>",
      "functionName": "summarizeHoldingsByAsset",
      "starterCode": "/**\n * Aggregates BUY/SELL trades per symbol using Array.prototype.reduce.\n * @param {Array<{symbol: string, side: 'BUY'|'SELL', qty: number, price: number}>} trades\n * @returns {Object<string, {netQty: number, grossBuy: number, grossSell: number, netCashflow: number}>}\n */\nfunction summarizeHoldingsByAsset(trades) {\n  // Implement here\n}",
      "referenceSolution": "function summarizeHoldingsByAsset(trades) {\n  return trades.reduce(function(acc, trade) {\n    const sym = trade.symbol;\n    if (!acc[sym]) {\n      acc[sym] = { netQty: 0, grossBuy: 0, grossSell: 0, netCashflow: 0 };\n    }\n    const notional = trade.qty * trade.price;\n    if (trade.side === 'BUY') {\n      acc[sym].netQty += trade.qty;\n      acc[sym].grossBuy = Number((acc[sym].grossBuy + notional).toFixed(2));\n    } else if (trade.side === 'SELL') {\n      acc[sym].netQty -= trade.qty;\n      acc[sym].grossSell = Number((acc[sym].grossSell + notional).toFixed(2));\n    }\n    acc[sym].netCashflow = Number((acc[sym].grossSell - acc[sym].grossBuy).toFixed(2));\n    return acc;\n  }, {});\n}",
      "hints": [
        "Initialize reduce with {} so an empty trades array returns {} cleanly.",
        "Round grossBuy, grossSell, and netCashflow with Number((val).toFixed(2)) to avoid binary float artifacts."
      ],
      "tests": [
        {
          "description": "Aggregates BUY and SELL trades across multiple symbols",
          "input": [
            [
              {
                "symbol": "AAPL",
                "side": "BUY",
                "qty": 10,
                "price": 150
              },
              {
                "symbol": "AAPL",
                "side": "SELL",
                "qty": 4,
                "price": 175
              },
              {
                "symbol": "MSFT",
                "side": "BUY",
                "qty": 5,
                "price": 400
              }
            ]
          ],
          "expected": {
            "AAPL": {
              "netQty": 6,
              "grossBuy": 1500,
              "grossSell": 700,
              "netCashflow": -800
            },
            "MSFT": {
              "netQty": 5,
              "grossBuy": 2000,
              "grossSell": 0,
              "netCashflow": -2000
            }
          }
        },
        {
          "description": "Handles empty trade history safely",
          "input": [
            []
          ],
          "expected": {}
        },
        {
          "description": "Tracks profitable closed position with positive netCashflow",
          "input": [
            [
              {
                "symbol": "NVDA",
                "side": "BUY",
                "qty": 2,
                "price": 100.25
              },
              {
                "symbol": "NVDA",
                "side": "SELL",
                "qty": 2,
                "price": 125.5
              }
            ]
          ],
          "expected": {
            "NVDA": {
              "netQty": 0,
              "grossBuy": 200.5,
              "grossSell": 251,
              "netCashflow": 50.5
            }
          }
        }
      ]
    },
    {
      "id": "found-09",
      "title": "Closures & Private Encapsulated State",
      "tier": "Tier 1: Modern JavaScript (ES6+) for Mendix Developers",
      "difficulty": "Beginner",
      "xp": 100,
      "beginnerGuide": "<h3>What a Closure Actually Is (No Jargon)</h3>\n      <p>Normally, when a function finishes running, all its local variables are thrown away. A <strong>Closure</strong> happens when an outer function creates a local variable and returns an inner function that still uses it—JavaScript keeps that outer variable alive in a private backpack attached to the inner function!</p>\n      <h4>What Breaks in Real Apps Without Closures</h4>\n      <ul>\n        <li><strong>Exposed Mutable Globals:</strong> Storing a wallet balance on a plain object <code>wallet.balance = 999999</code> lets any accidental script tamper with it directly instead of going through validation rules.</li>\n        <li><strong>Broken Event Callbacks &amp; React Hooks:</strong> Every <code>useState</code> hook, debounce timer, and rate limiter in JavaScript relies on closures remembering state across calls.</li>\n      </ul>\n      <h4>Step-by-Step Mental Model</h4>\n      <ol>\n        <li><strong>Factory Function:</strong> Call <code>createWallet(1000)</code>. A private local <code>let balance = 1000</code> is born inside that call.</li>\n        <li><strong>Return Controlled Methods:</strong> Return <code>{ deposit, withdraw, getBalance }</code>.</li>\n        <li><strong>Private Backpack:</strong> Even after <code>createWallet</code> returns, only those returned methods can read or modify <code>balance</code>. Outside code cannot touch <code>balance</code> directly!</li>\n      </ol>",
      "conceptExplanation": "<p>A <strong>closure</strong> is the combination of a function and the lexical environment within which that function was declared.</p>\n      <ul>\n        <li>Allows <strong>data encapsulation / private state</strong> without ES6 classes or <code>#private</code> fields.</li>\n        <li>Each call to a factory function creates a fresh, isolated closure scope.</li>\n        <li>Powers factories, memoizers, rate limiters, currying, and React Hook state cells.</li>\n      </ul>",
      "mendixComparison": {
        "inMendix": "In Mendix, you protect sensitive data (like Wallet Balance) using Entity Access Rules so only authorized Microflows can change the attribute.",
        "inFullStack": "In JavaScript, anyone can edit properties on a plain object unless you hide the variable inside a closure or private class field and expose only validated methods like <code>deposit()</code> and <code>withdraw()</code>.",
        "mentalBridge": "Think of a Closure like a Mendix Entity whose attributes are locked down to \"No Access\" except through two approved Microflows (<code>deposit</code> and <code>withdraw</code>)."
      },
      "mendixRosetta": {
        "title": "Mendix Equivalent: Module-Private Entity + Public Accessor Microflows",
        "explanation": "Closures hide raw state inside a function call frame and expose only an explicit public API, enforcing invariants on every read or write."
      },
      "realtimeExample": {
        "title": "NexusTrade: Encapsulated Cash Margin Wallet Factory",
        "scenario": "Creating an isolated margin wallet that enforces non-negative balance invariants through closure-captured state.",
        "code": "function createMarginWallet(initialBalance) {\n  let balance = initialBalance; // Private inside closure\n\n  return {\n    deposit(amount) {\n      if (amount <= 0) return { ok: false, balance };\n      balance += amount;\n      return { ok: true, balance };\n    },\n    withdraw(amount) {\n      if (amount <= 0 || amount > balance) return { ok: false, balance };\n      balance -= amount;\n      return { ok: true, balance };\n    },\n    getBalance() {\n      return balance;\n    }\n  };\n}",
        "walkthrough": "No caller can ever write <code>wallet.balance = -500</code>; <code>balance</code> is unreachable except through <code>deposit</code>, <code>withdraw</code>, and <code>getBalance</code>."
      },
      "interviewQuestions": [
        {
          "targetFirms": "Google / Meta / Amazon",
          "question": "Explain the classic `for (var i = 0; i < 3; i++) setTimeout(() => console.log(i), 0)` bug and how closures explain it.",
          "whatInterviewerExpects": "Understanding that all three callbacks close over the same function-scoped `var i`, which is 3 by the time the timers fire—whereas `let i` creates a fresh block-scoped binding per iteration.",
          "trapToAvoid": "Saying setTimeout runs synchronously or blaming arrow functions.",
          "modelAnswer": "Because `var i` is function-scoped, there is only one `i` variable shared by all three timer closures. By the time the loop finishes and the timers execute, `i` equals 3, so it prints 3, 3, 3. Replacing `var` with `let` creates a fresh per-iteration lexical binding, so each closure captures 0, 1, and 2 respectively."
        },
        {
          "targetFirms": "Uber / Razorpay",
          "question": "Can closures cause memory leaks in long-running Node.js or React applications?",
          "whatInterviewerExpects": "Recognizing that a closure keeps its entire referenced lexical scope alive on the heap as long as the inner function remains reachable (e.g., unremoved event listeners or timers).",
          "trapToAvoid": "Claiming closures are garbage collected immediately after the outer function returns.",
          "modelAnswer": "Yes. If an inner closure is attached to a long-lived listener, global cache, or interval that is never cleaned up, every outer variable referenced by that closure (or even shared in the same context) stays pinned on the V8 heap and cannot be garbage collected."
        }
      ],
      "interviewQuestion": {
        "targetFirms": "Google / Meta / Amazon",
        "question": "Explain the classic `for (var i = 0; i < 3; i++) setTimeout(() => console.log(i), 0)` bug and how closures explain it.",
        "whatInterviewerExpects": "Understanding that all three callbacks close over the same function-scoped `var i`, which is 3 by the time the timers fire—whereas `let i` creates a fresh block-scoped binding per iteration.",
        "trapToAvoid": "Saying setTimeout runs synchronously or blaming arrow functions.",
        "modelAnswer": "Because `var i` is function-scoped, there is only one `i` variable shared by all three timer closures. By the time the loop finishes and the timers execute, `i` equals 3, so it prints 3, 3, 3. Replacing `var` with `let` creates a fresh per-iteration lexical binding, so each closure captures 0, 1, and 2 respectively."
      },
      "problemStatement": "<p>Implement <code>simulateClosureWallet(initialBalance, operations)</code> using a closure-based wallet helper inside your function.</p>\n      <p>Create an inner factory <code>createWallet(start)</code> that encapsulates private <code>balance</code> and exposes <code>deposit(amt)</code>, <code>withdraw(amt)</code>, and <code>getBalance()</code>, then execute each op in <code>operations</code>:</p>\n      <ul>\n        <li><code>{ type: 'deposit', amount }</code>: fails if <code>amount &lt;= 0</code> (error <code>'INVALID_AMOUNT'</code>); otherwise adds to balance.</li>\n        <li><code>{ type: 'withdraw', amount }</code>: fails if <code>amount &lt;= 0</code> (error <code>'INVALID_AMOUNT'</code>) or if <code>amount &gt; balance</code> (error <code>'INSUFFICIENT_FUNDS'</code>); otherwise subtracts from balance.</li>\n        <li><code>{ type: 'balance' }</code>: succeeds and records current balance.</li>\n      </ul>\n      <p>Round balance amounts to 2 decimals. Return <code>{ finalBalance, results }</code> where each entry in <code>results</code> is <code>{ ok: boolean, balance: number, error: string|null }</code>.</p>",
      "functionName": "simulateClosureWallet",
      "starterCode": "/**\n * Uses a private-state closure factory to process wallet operations safely.\n * @param {number} initialBalance\n * @param {Array<{type: 'deposit'|'withdraw'|'balance', amount?: number}>} operations\n * @returns {{ finalBalance: number, results: Array<{ok: boolean, balance: number, error: string|null}> }}\n */\nfunction simulateClosureWallet(initialBalance, operations) {\n  // Implement here\n}",
      "referenceSolution": "function simulateClosureWallet(initialBalance, operations) {\n  function createWallet(start) {\n    let balance = Number(start.toFixed(2));\n    return {\n      deposit: function(amount) {\n        if (typeof amount !== 'number' || amount <= 0) {\n          return { ok: false, balance, error: 'INVALID_AMOUNT' };\n        }\n        balance = Number((balance + amount).toFixed(2));\n        return { ok: true, balance, error: null };\n      },\n      withdraw: function(amount) {\n        if (typeof amount !== 'number' || amount <= 0) {\n          return { ok: false, balance, error: 'INVALID_AMOUNT' };\n        }\n        if (amount > balance) {\n          return { ok: false, balance, error: 'INSUFFICIENT_FUNDS' };\n        }\n        balance = Number((balance - amount).toFixed(2));\n        return { ok: true, balance, error: null };\n      },\n      getBalance: function() {\n        return { ok: true, balance, error: null };\n      }\n    };\n  }\n\n  const wallet = createWallet(initialBalance);\n  const results = operations.map(function(op) {\n    if (op.type === 'deposit') return wallet.deposit(op.amount);\n    if (op.type === 'withdraw') return wallet.withdraw(op.amount);\n    return wallet.getBalance();\n  });\n\n  return {\n    finalBalance: wallet.getBalance().balance,\n    results\n  };\n}",
      "hints": [
        "Define createWallet(start) inside simulateClosureWallet with a local `let balance` variable.",
        "Check amount <= 0 before checking amount > balance so negative withdrawals report INVALID_AMOUNT."
      ],
      "tests": [
        {
          "description": "Processes deposits, valid withdrawals, and blocks overdraft",
          "input": [
            100,
            [
              {
                "type": "deposit",
                "amount": 50
              },
              {
                "type": "withdraw",
                "amount": 120
              },
              {
                "type": "withdraw",
                "amount": 40
              },
              {
                "type": "balance"
              }
            ]
          ],
          "expected": {
            "finalBalance": 30,
            "results": [
              {
                "ok": true,
                "balance": 150,
                "error": null
              },
              {
                "ok": true,
                "balance": 30,
                "error": null
              },
              {
                "ok": false,
                "balance": 30,
                "error": "INSUFFICIENT_FUNDS"
              },
              {
                "ok": true,
                "balance": 30,
                "error": null
              }
            ]
          }
        },
        {
          "description": "Rejects zero and negative amounts cleanly",
          "input": [
            200,
            [
              {
                "type": "deposit",
                "amount": -10
              },
              {
                "type": "withdraw",
                "amount": 0
              }
            ]
          ],
          "expected": {
            "finalBalance": 200,
            "results": [
              {
                "ok": false,
                "balance": 200,
                "error": "INVALID_AMOUNT"
              },
              {
                "ok": false,
                "balance": 200,
                "error": "INVALID_AMOUNT"
              }
            ]
          }
        },
        {
          "description": "Handles empty operations list",
          "input": [
            500.5,
            []
          ],
          "expected": {
            "finalBalance": 500.5,
            "results": []
          }
        }
      ]
    },
    {
      "id": "found-10",
      "title": "try / catch / finally & Defensive Error Boundaries",
      "tier": "Tier 1: Modern JavaScript (ES6+) for Mendix Developers",
      "difficulty": "Beginner",
      "xp": 100,
      "beginnerGuide": "<h3>Why Structured Exception Handling Is Essential</h3>\n      <p>When processing external JSON feeds or user uploads, bad input <em>will</em> happen: truncated JSON strings, missing required fields, or divide-by-zero inputs. If one bad item throws an uncaught error, the entire batch stops dead.</p>\n      <h4>What Breaks in Real Apps Without <code>try / catch / finally</code></h4>\n      <ul>\n        <li><strong>Batch Poison Pills:</strong> One corrupted message in a 1,000-message queue crashes the worker before items #2–#1,000 ever get processed.</li>\n        <li><strong>Leaked Locks or Counters:</strong> Without <code>finally</code>, an early <code>return</code> or <code>throw</code> inside <code>try</code> skips cleanup logic (like closing a loading spinner or releasing a lock).</li>\n      </ul>\n      <h4>Step-by-Step Mental Model</h4>\n      <ol>\n        <li><strong><code>try { ... }</code>:</strong> Risky code runs here (e.g., <code>JSON.parse(raw)</code> or <code>throw new Error(...)</code>).</li>\n        <li><strong><code>catch (err) { ... }</code>:</strong> Runs <em>only</em> if something inside <code>try</code> threw an error. Inspect <code>err.name</code> and <code>err.message</code> cleanly.</li>\n        <li><strong><code>finally { ... }</code>:</strong> Runs <em>every single time</em>—whether <code>try</code> succeeded or <code>catch</code> ran!</li>\n      </ol>",
      "conceptExplanation": "<p><code>try / catch / finally</code> isolates runtime exceptions so one failure can be handled, logged, or quarantined without crashing the surrounding program.</p>\n      <ul>\n        <li><code>JSON.parse()</code> throws a <code>SyntaxError</code> on malformed JSON.</li>\n        <li>Custom business validation can throw <code>new Error('...')</code> inside <code>try</code> so both parsing and domain errors flow through one unified <code>catch</code> handler.</li>\n        <li><code>finally</code> always executes—even if <code>try</code> or <code>catch</code> executes a <code>return</code> statement!</li>\n      </ul>",
      "mendixComparison": {
        "inMendix": "Mendix Microflows attach an Error Handler (\"Custom with Rollback\" or \"Custom without Rollback\") right-click edge onto an activity like Call REST or Import JSON.",
        "inFullStack": "In JavaScript/Node.js, wrapping an operation in <code>try { ... } catch (err) { ... }</code> is the exact code equivalent of dragging a red Error Handler arrow off a Mendix activity.",
        "mentalBridge": "<code>try</code> is the normal green flow, <code>catch (err)</code> is your Mendix red Error Handler path (<code>$latestError</code>), and <code>finally</code> is cleanup that always runs before leaving the sub-microflow."
      },
      "mendixRosetta": {
        "title": "Mendix Equivalent: Microflow Custom Error Handler Flow & $latestError",
        "explanation": "Just like attaching a red Error Handler in Studio Pro catches exceptions before they abort the whole session, try/catch intercepts exceptions locally and lets batch loops continue."
      },
      "realtimeExample": {
        "title": "NexusTrade: Quarantining Poison-Pill JSON Messages in a Batch",
        "scenario": "NexusTrade receives raw JSON strings from an external feed. Malformed records are quarantined into an errors list while valid records continue processing.",
        "code": "function ingestJsonBatch(rawPayloads) {\n  const valid = [];\n  const deadLetters = [];\n  let processed = 0;\n\n  for (let i = 0; i < rawPayloads.length; i++) {\n    try {\n      const parsed = JSON.parse(rawPayloads[i]);\n      if (!parsed.symbol) throw new Error('Missing symbol');\n      valid.push(parsed);\n    } catch (err) {\n      deadLetters.push({ index: i, reason: err.message });\n    } finally {\n      processed += 1;\n    }\n  }\n  return { valid, deadLetters, processed };\n}",
        "walkthrough": "If record #1 is broken JSON, <code>JSON.parse</code> throws a <code>SyntaxError</code>, <code>catch</code> captures it into <code>deadLetters</code>, <code>finally</code> still increments <code>processed</code>, and the loop safely continues to record #2."
      },
      "interviewQuestions": [
        {
          "targetFirms": "Amazon / Microsoft / Atlassian",
          "question": "If a `try` block executes `return \"A\"` and its `finally` block executes `return \"B\"`, what does the function actually return?",
          "whatInterviewerExpects": "Knowing that `finally` ALWAYS executes before the function exits, and a `return` (or `throw`) inside `finally` overrides any pending return value from `try` or `catch`.",
          "trapToAvoid": "Saying `try` returns immediately and skips `finally`.",
          "modelAnswer": "It returns `\"B\"`. JavaScript guarantees `finally` runs before control leaves the `try/catch/finally` statement. Because `finally` itself contains a `return`, it overrides the pending `\"A\"` return value (which is why returning inside `finally` is generally an anti-pattern)."
        },
        {
          "targetFirms": "Stripe / Razorpay",
          "question": "Why does a `try / catch` block around `setTimeout(() => { throw new Error(\"boom\"); }, 100)` fail to catch the error?",
          "whatInterviewerExpects": "Understanding synchronous call-stack boundaries vs asynchronous callback execution in a future event-loop tick.",
          "trapToAvoid": "Saying setTimeout errors are silently swallowed by V8.",
          "modelAnswer": "By the time the `setTimeout` callback executes 100ms later, the original function and its synchronous `try/catch` stack frame have already popped off the call stack. Async errors inside callbacks must be handled inside the callback itself, or via Promises (`try/catch` with `await`)."
        }
      ],
      "interviewQuestion": {
        "targetFirms": "Amazon / Microsoft / Atlassian",
        "question": "If a `try` block executes `return \"A\"` and its `finally` block executes `return \"B\"`, what does the function actually return?",
        "whatInterviewerExpects": "Knowing that `finally` ALWAYS executes before the function exits, and a `return` (or `throw`) inside `finally` overrides any pending return value from `try` or `catch`.",
        "trapToAvoid": "Saying `try` returns immediately and skips `finally`.",
        "modelAnswer": "It returns `\"B\"`. JavaScript guarantees `finally` runs before control leaves the `try/catch/finally` statement. Because `finally` itself contains a `return`, it overrides the pending `\"A\"` return value (which is why returning inside `finally` is generally an anti-pattern)."
      },
      "problemStatement": "<p>Implement <code>executeSafeBatchParse(rawStrings, requiredFields)</code> using <code>try / catch / finally</code> to parse and validate a batch of JSON strings.</p>\n      <ul>\n        <li>For each item at index <code>i</code> in <code>rawStrings</code>:\n          <ol>\n            <li>Inside <code>try</code>: parse <code>JSON.parse(rawStrings[i])</code>. Ensure the parsed value is a non-null plain object (not array); otherwise throw a <code>TypeError('Payload must be a JSON object')</code>. Check every key in <code>requiredFields</code> exists and is not <code>undefined</code> or <code>null</code>; if missing, throw <code>new Error('Missing required field: ' + key)</code>. If valid, push to <code>validRecords</code>.</li>\n            <li>Inside <code>catch (err)</code>: push <code>{ index: i, errorType: err.name, message: err instanceof SyntaxError ? 'Malformed JSON syntax' : err.message }</code> to <code>errors</code> (normalizing engine-specific <code>SyntaxError</code> text).</li>\n            <li>Inside <code>finally</code>: increment <code>finallyCount</code> by <code>1</code>.</li>\n          </ol>\n        </li>\n      </ul>\n      <p>Return <code>{ validRecords, errors, finallyCount }</code>.</p>",
      "functionName": "executeSafeBatchParse",
      "starterCode": "/**\n * Safely parses JSON records, validating required fields with try/catch/finally.\n * @param {string[]} rawStrings\n * @param {string[]} requiredFields\n * @returns {{ validRecords: Object[], errors: Array<{index: number, errorType: string, message: string}>, finallyCount: number }}\n */\nfunction executeSafeBatchParse(rawStrings, requiredFields) {\n  // Implement here\n}",
      "referenceSolution": "function executeSafeBatchParse(rawStrings, requiredFields) {\n  const validRecords = [];\n  const errors = [];\n  let finallyCount = 0;\n\n  for (let i = 0; i < rawStrings.length; i++) {\n    try {\n      const parsed = JSON.parse(rawStrings[i]);\n      if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {\n        throw new TypeError('Payload must be a JSON object');\n      }\n      for (let f = 0; f < requiredFields.length; f++) {\n        const key = requiredFields[f];\n        if (parsed[key] === undefined || parsed[key] === null) {\n          throw new Error('Missing required field: ' + key);\n        }\n      }\n      validRecords.push(parsed);\n    } catch (err) {\n      errors.push({\n        index: i,\n        errorType: err.name,\n        message: err instanceof SyntaxError ? 'Malformed JSON syntax' : err.message\n      });\n    } finally {\n      finallyCount += 1;\n    }\n  }\n\n  return { validRecords, errors, finallyCount };\n}",
      "hints": [
        "Wrap each loop iteration in its own try { ... } catch (err) { ... } finally { ... } so one bad record does not abort the loop.",
        "Check Array.isArray(parsed) because typeof [] === \"object\" in JavaScript, and normalize SyntaxError messages with err instanceof SyntaxError."
      ],
      "tests": [
        {
          "description": "Accepts valid JSON objects and isolates malformed JSON and missing fields",
          "input": [
            [
              "{\"symbol\":\"AAPL\",\"qty\":5}",
              "{bad json",
              "{\"symbol\":\"MSFT\"}"
            ],
            [
              "symbol",
              "qty"
            ]
          ],
          "expected": {
            "validRecords": [
              {
                "symbol": "AAPL",
                "qty": 5
              }
            ],
            "errors": [
              {
                "index": 1,
                "errorType": "SyntaxError",
                "message": "Malformed JSON syntax"
              },
              {
                "index": 2,
                "errorType": "Error",
                "message": "Missing required field: qty"
              }
            ],
            "finallyCount": 3
          }
        },
        {
          "description": "Rejects JSON array or primitive with TypeError",
          "input": [
            [
              "[1, 2, 3]",
              "{\"id\":1,\"name\":\"Order\"}"
            ],
            [
              "id",
              "name"
            ]
          ],
          "expected": {
            "validRecords": [
              {
                "id": 1,
                "name": "Order"
              }
            ],
            "errors": [
              {
                "index": 0,
                "errorType": "TypeError",
                "message": "Payload must be a JSON object"
              }
            ],
            "finallyCount": 2
          }
        },
        {
          "description": "Handles empty batch cleanly",
          "input": [
            [],
            [
              "id"
            ]
          ],
          "expected": {
            "validRecords": [],
            "errors": [],
            "finallyCount": 0
          }
        }
      ]
    },
    {
      "id": "found-11",
      "title": "Promise Lifecycle & State Machine",
      "tier": "Tier 2: Async JavaScript & TypeScript Essentials",
      "difficulty": "Beginner",
      "xp": 125,
      "beginnerGuide": "<h3>Why Promises Replaced Callback Hell</h3>\n      <p>Before ES6 Promises, fetching a quote, then checking balance, then submitting an order meant nesting callbacks inside callbacks (\"pyramid of doom\"). Worse, you could never be sure whether a third-party callback would fire zero times, once, or accidentally three times.</p>\n      <h4>What Breaks in Real Apps Without Promise Guarantees</h4>\n      <ul>\n        <li><strong>Double-Charge / Double-Submit Bugs:</strong> Plain callbacks have no built-in guard against firing twice; a Promise settles <em>at most once</em> and ignores every subsequent resolve/reject.</li>\n        <li><strong>Swallowed Async Errors:</strong> Nested callbacks lose exceptions easily; Promises route every rejection cleanly down the chain to a single <code>.catch()</code>.</li>\n      </ul>\n      <h4>Step-by-Step Mental Model</h4>\n      <ol>\n        <li><strong>Three States Only:</strong> Every Promise starts <code>'pending'</code>, and transitions once to either <code>'fulfilled'</code> (with a value) or <code>'rejected'</code> (with a reason).</li>\n        <li><strong>Immutability Once Settled:</strong> Once fulfilled or rejected, calling <code>resolve</code> or <code>reject</code> again does nothing.</li>\n        <li><strong>Chaining Handlers:</strong> <code>.then()</code> runs on fulfillment, <code>.catch()</code> runs on rejection, and <code>.finally()</code> runs on either outcome without changing the settled value.</li>\n      </ol>",
      "conceptExplanation": "<p>A JavaScript <strong>Promise</strong> is an immutable state machine representing an eventual async outcome.</p>\n      <ul>\n        <li>Starts in <code>pending</code>; settles permanently into <code>fulfilled</code> or <code>rejected</code>.</li>\n        <li>Subsequent calls to <code>resolve()</code> or <code>reject()</code> after settling are silently ignored.</li>\n        <li><code>.finally()</code> executes regardless of outcome and preserves the existing value/error unless it throws.</li>\n      </ul>",
      "mendixComparison": {
        "inMendix": "Mendix handles asynchronous REST/Database calls synchronously on the server thread pool or via Background Tasks / Process Queue jobs that track status (`Running`, `Completed`, `Failed`).",
        "inFullStack": "JavaScript never blocks the single UI or Node thread waiting for network I/O; instead, <code>fetch()</code> immediately returns a <code>Promise</code> object in <code>pending</code> state that settles later.",
        "mentalBridge": "Think of a Promise as a Mendix Background Job receipt with a strict one-way status enum: <code>pending -> fulfilled | rejected</code>."
      },
      "mendixRosetta": {
        "title": "Mendix Equivalent: Async REST Call / Process Queue Status Enum",
        "explanation": "Mendix abstracts async network waiting behind server threads or queue status records. In JS, a Promise is an explicit in-memory receipt object for that pending result."
      },
      "realtimeExample": {
        "title": "NexusTrade: Single-Settlement Guard on Exchange Quote Request",
        "scenario": "Wrapping a legacy WebSocket quote listener in a Promise ensures that timeout and socket response never both trigger order execution.",
        "code": "function fetchQuoteWithTimeout(symbol, timeoutMs) {\n  return new Promise((resolve, reject) => {\n    const timer = setTimeout(() => reject(new Error('QUOTE_TIMEOUT')), timeoutMs);\n    exchangeSocket.once(symbol, (quote) => {\n      clearTimeout(timer);\n      resolve(quote); // Ignored automatically if timeout already rejected\n    });\n  });\n}",
        "walkthrough": "Even if the socket fires 1ms after the timeout rejects, the Promise has already transitioned from <code>pending</code> to <code>rejected</code>, so the late <code>resolve(quote)</code> is safely ignored."
      },
      "interviewQuestions": [
        {
          "targetFirms": "Amazon / Google / Flipkart",
          "question": "Once a Promise resolves or rejects, what happens if resolve() or reject() is called a second time inside the executor?",
          "whatInterviewerExpects": "Confirming single-settlement semantics: state transitions are permanent and subsequent calls are no-ops.",
          "trapToAvoid": "Saying the second call overwrites the value or throws an unhandled error.",
          "modelAnswer": "Nothing happens—it is silently ignored. A Promise can only transition once from pending to either fulfilled or rejected. Any subsequent resolve() or reject() calls inside the executor are no-ops."
        },
        {
          "targetFirms": "Meta / Uber",
          "question": "In what microtask order do Promise `.then()` callbacks run relative to synchronous code and `setTimeout(..., 0)`?",
          "whatInterviewerExpects": "Synchronous code finishes first, then the Microtask Queue (Promise reactions) drains completely before the next Macrotask (`setTimeout`).",
          "trapToAvoid": "Saying `setTimeout(fn, 0)` runs before a resolved `Promise.resolve().then(fn)`.",
          "modelAnswer": "All synchronous code on the call stack finishes first. Then the JS engine drains the entire Microtask Queue—including all queued Promise `.then`/`.catch`/`.finally` reactions—before Libuv/browser moves to the next macrotask like `setTimeout(..., 0)`."
        }
      ],
      "interviewQuestion": {
        "targetFirms": "Amazon / Google / Flipkart",
        "question": "Once a Promise resolves or rejects, what happens if resolve() or reject() is called a second time inside the executor?",
        "whatInterviewerExpects": "Confirming single-settlement semantics: state transitions are permanent and subsequent calls are no-ops.",
        "trapToAvoid": "Saying the second call overwrites the value or throws an unhandled error.",
        "modelAnswer": "Nothing happens—it is silently ignored. A Promise can only transition once from pending to either fulfilled or rejected. Any subsequent resolve() or reject() calls inside the executor are no-ops."
      },
      "problemStatement": "<p>Implement <code>resolvePromiseLifecycle(signals, handlers)</code> to simulate a Promise's single-settlement state machine and handler chain.</p>\n      <ul>\n        <li><code>signals</code> is an array of <code>{ action: 'resolve'|'reject', value: any }</code> sent to the Promise executor in order. Only the <strong>first</strong> valid signal settles the Promise (initial state <code>'pending'</code> -> <code>'fulfilled'</code> or <code>'rejected'</code>); all later signals are ignored! (If <code>signals</code> is empty, state stays <code>'pending'</code>.)</li>\n        <li><code>handlers</code> is an array of handler names in order: <code>'then' | 'catch' | 'finally'</code>.\n          <ul>\n            <li>If settled as <code>'fulfilled'</code>: <code>'then'</code> runs, <code>'catch'</code> is skipped, <code>'finally'</code> runs.</li>\n            <li>If settled as <code>'rejected'</code>: <code>'then'</code> is skipped, <code>'catch'</code> runs, <code>'finally'</code> runs.</li>\n            <li>If still <code>'pending'</code>: zero handlers run!</li>\n          </ul>\n        </li>\n      </ul>\n      <p>Return <code>{ status, settledValue, executedHandlers, ignoredSignalsCount }</code> (where <code>settledValue</code> is <code>null</code> if still <code>'pending'</code>).</p>",
      "functionName": "resolvePromiseLifecycle",
      "starterCode": "/**\n * Simulates Promise single-settlement state transitions and handler execution.\n * @param {Array<{action: 'resolve'|'reject', value: any}>} signals\n * @param {Array<'then'|'catch'|'finally'>} handlers\n * @returns {{ status: 'pending'|'fulfilled'|'rejected', settledValue: any, executedHandlers: string[], ignoredSignalsCount: number }}\n */\nfunction resolvePromiseLifecycle(signals, handlers) {\n  // Implement here\n}",
      "referenceSolution": "function resolvePromiseLifecycle(signals, handlers) {\n  let status = 'pending';\n  let settledValue = null;\n  let ignoredSignalsCount = 0;\n\n  for (let i = 0; i < signals.length; i++) {\n    const sig = signals[i];\n    if (status === 'pending') {\n      status = sig.action === 'resolve' ? 'fulfilled' : 'rejected';\n      settledValue = sig.value;\n    } else {\n      ignoredSignalsCount += 1;\n    }\n  }\n\n  const executedHandlers = [];\n  if (status !== 'pending') {\n    for (let h = 0; h < handlers.length; h++) {\n      const handler = handlers[h];\n      if (handler === 'finally') {\n        executedHandlers.push('finally');\n      } else if (handler === 'then' && status === 'fulfilled') {\n        executedHandlers.push('then');\n      } else if (handler === 'catch' && status === 'rejected') {\n        executedHandlers.push('catch');\n      }\n    }\n  }\n\n  return { status, settledValue, executedHandlers, ignoredSignalsCount };\n}",
      "hints": [
        "Only transition status when status === \"pending\"; increment ignoredSignalsCount for every subsequent signal.",
        "Only evaluate handlers if status !== \"pending\"; \"finally\" runs for both fulfilled and rejected."
      ],
      "tests": [
        {
          "description": "Settles on first resolve and ignores subsequent reject/resolve signals",
          "input": [
            [
              {
                "action": "resolve",
                "value": {
                  "price": 185
                }
              },
              {
                "action": "reject",
                "value": "TIMEOUT"
              },
              {
                "action": "resolve",
                "value": {
                  "price": 999
                }
              }
            ],
            [
              "then",
              "catch",
              "finally"
            ]
          ],
          "expected": {
            "status": "fulfilled",
            "settledValue": {
              "price": 185
            },
            "executedHandlers": [
              "then",
              "finally"
            ],
            "ignoredSignalsCount": 2
          }
        },
        {
          "description": "Runs catch and finally on rejection while skipping then",
          "input": [
            [
              {
                "action": "reject",
                "value": "NETWORK_ERR"
              }
            ],
            [
              "then",
              "catch",
              "finally"
            ]
          ],
          "expected": {
            "status": "rejected",
            "settledValue": "NETWORK_ERR",
            "executedHandlers": [
              "catch",
              "finally"
            ],
            "ignoredSignalsCount": 0
          }
        },
        {
          "description": "Executes no handlers while still pending",
          "input": [
            [],
            [
              "then",
              "catch",
              "finally"
            ]
          ],
          "expected": {
            "status": "pending",
            "settledValue": null,
            "executedHandlers": [],
            "ignoredSignalsCount": 0
          }
        }
      ]
    },
    {
      "id": "found-12",
      "title": "async / await Sequential vs. Parallel Timing",
      "tier": "Tier 2: Async JavaScript & TypeScript Essentials",
      "difficulty": "Beginner",
      "xp": 125,
      "beginnerGuide": "<h3>Why <code>async / await</code> Was Created</h3>\n      <p><code>async / await</code> is clean syntactic sugar over Promises that lets you write asynchronous network calls in top-to-bottom readable order—almost like synchronous code—without blocking the event loop.</p>\n      <h4>What Breaks in Real Apps: The Sequential <code>await</code> Trap</h4>\n      <ul>\n        <li><strong>Accidental Waterfall Latency:</strong> Writing <code>const a = await fetchUser(); const b = await fetchPrices(); const c = await fetchNews();</code> forces three independent API calls to wait in single file (200ms + 300ms + 250ms = 750ms!) instead of running simultaneously (max = 300ms).</li>\n        <li><strong>Forgetting <code>async</code> or <code>try/catch</code>:</strong> Calling <code>await</code> inside a non-<code>async</code> function is a syntax error, and omitting <code>try/catch</code> lets rejected awaits bubble as unhandled rejections.</li>\n      </ul>\n      <h4>Step-by-Step Mental Model</h4>\n      <ol>\n        <li><strong><code>await</code> pauses ONLY the current async function:</strong> The rest of the app keeps handling clicks and rendering frames.</li>\n        <li><strong>Sequential (<code>for</code> + <code>await</code>):</strong> Total time = sum of all durations; use only when step 2 needs step 1's output.</li>\n        <li><strong>Parallel (<code>Promise.all([...])</code>):</strong> Total time = max duration among independent tasks!</li>\n      </ol>",
      "conceptExplanation": "<p><code>async</code> functions always return a Promise, and <code>await</code> suspends execution of that function until the awaited Promise settles.</p>\n      <ul>\n        <li><strong>Sequential <code>await</code>:</strong> Total time = <code>sum(durations)</code>. Required for dependent steps.</li>\n        <li><strong>Parallel <code>Promise.all</code>:</strong> Total time = <code>max(durations)</code>. Crucial for independent I/O calls.</li>\n      </ul>",
      "mendixComparison": {
        "inMendix": "Inside a Mendix Microflow, calling three REST endpoints back-to-back runs them strictly sequentially one after another, summing all three network latencies.",
        "inFullStack": "In Node.js/React, independent calls can be kicked off concurrently with <code>Promise.all([fetchA(), fetchB(), fetchC()])</code>, cutting page load latency down to the single slowest request.",
        "mentalBridge": "Using <code>await</code> line-by-line is like chaining three Call REST activities in a Mendix Microflow; using <code>Promise.all</code> is like dispatching all three REST calls at the exact same millisecond."
      },
      "mendixRosetta": {
        "title": "Mendix Equivalent: Sequential REST Activities vs. Parallel Async Fan-Out",
        "explanation": "Mendix Microflows execute activities sequentially by default. JavaScript gives you explicit control: await line-by-line for dependent steps, Promise.all for independent ones."
      },
      "realtimeExample": {
        "title": "NexusTrade: Dashboard Boot Fan-Out (300ms vs 850ms)",
        "scenario": "Loading the NexusTrade workspace requires fetching user profile (200ms), open orders (350ms), and live market ticker (300ms). Running them via Promise.all cuts load time by 500ms.",
        "code": "async function loadDashboard(userId) {\n  // Independent calls start together!\n  const [profile, orders, quotes] = await Promise.all([\n    fetchProfile(userId),\n    fetchOpenOrders(userId),\n    fetchMarketQuotes()\n  ]);\n  return { profile, orders, quotes };\n}",
        "walkthrough": "Notice all three Promises start before the single <code>await Promise.all(...)</code>, so total wait time is 350ms (the slowest call), not 850ms."
      },
      "interviewQuestions": [
        {
          "targetFirms": "Google / Meta / Amazon",
          "question": "What happens to performance if you write `for (const id of ids) { await fetchOrder(id); }` for 20 orders?",
          "whatInterviewerExpects": "Identifying sequential N+1 request waterfall (sum of latencies) and proposing `Promise.all(ids.map(fetchOrder))` or bounded concurrency.",
          "trapToAvoid": "Saying `for...of` with `await` runs requests in parallel.",
          "modelAnswer": "It creates a serial waterfall: order #2 does not even start until order #1 finishes, taking 20x single-request latency. For independent fetches, `await Promise.all(ids.map(id => fetchOrder(id)))` dispatches them concurrently (or a concurrency pool of 5 if rate limits apply)."
        },
        {
          "targetFirms": "Stripe / Razorpay",
          "question": "What does an `async` function return if you write `async function getFee() { return 5; }`?",
          "whatInterviewerExpects": "Knowing that `async` ALWAYS wraps non-Promise return values in a resolved Promise.",
          "trapToAvoid": "Saying it returns the raw number `5`.",
          "modelAnswer": "It returns `Promise<number>` fulfilled with `5`, not the raw number `5`. Callers must either `await getFee()` or attach `.then()` to read `5`."
        }
      ],
      "interviewQuestion": {
        "targetFirms": "Google / Meta / Amazon",
        "question": "What happens to performance if you write `for (const id of ids) { await fetchOrder(id); }` for 20 orders?",
        "whatInterviewerExpects": "Identifying sequential N+1 request waterfall (sum of latencies) and proposing `Promise.all(ids.map(fetchOrder))` or bounded concurrency.",
        "trapToAvoid": "Saying `for...of` with `await` runs requests in parallel.",
        "modelAnswer": "It creates a serial waterfall: order #2 does not even start until order #1 finishes, taking 20x single-request latency. For independent fetches, `await Promise.all(ids.map(id => fetchOrder(id)))` dispatches them concurrently (or a concurrency pool of 5 if rate limits apply)."
      },
      "problemStatement": "<p>Implement <code>estimateAsyncExecutionPlan(tasks, mode)</code> to compare sequential <code>await</code> vs. parallel <code>Promise.all</code> execution timing.</p>\n      <p>Given <code>tasks = [{ id: string, durationMs: number }]</code> and <code>mode = 'sequential' | 'parallel'</code>:</p>\n      <ul>\n        <li>In <code>'sequential'</code> mode: each task starts when the previous one finishes (first starts at <code>0</code>). <code>completionOrder</code> preserves input order.</li>\n        <li>In <code>'parallel'</code> mode: every task starts at <code>0</code> and finishes at <code>durationMs</code>. <code>completionOrder</code> is sorted by shortest <code>endMs</code> first (tie-break by original input order).</li>\n      </ul>\n      <p>Return <code>{ totalTimeMs, timeline: [{ id, startMs, endMs }], completionOrder }</code>.</p>",
      "functionName": "estimateAsyncExecutionPlan",
      "starterCode": "/**\n * Models timeline and completion order for sequential await vs parallel Promise.all.\n * @param {Array<{id: string, durationMs: number}>} tasks\n * @param {'sequential'|'parallel'} mode\n * @returns {{ totalTimeMs: number, timeline: Array<{id: string, startMs: number, endMs: number}>, completionOrder: string[] }}\n */\nfunction estimateAsyncExecutionPlan(tasks, mode) {\n  // Implement here\n}",
      "referenceSolution": "function estimateAsyncExecutionPlan(tasks, mode) {\n  if (tasks.length === 0) {\n    return { totalTimeMs: 0, timeline: [], completionOrder: [] };\n  }\n\n  if (mode === 'sequential') {\n    let cursor = 0;\n    const timeline = tasks.map(function(t) {\n      const startMs = cursor;\n      const endMs = cursor + t.durationMs;\n      cursor = endMs;\n      return { id: t.id, startMs, endMs };\n    });\n    return {\n      totalTimeMs: cursor,\n      timeline,\n      completionOrder: timeline.map(function(item) { return item.id; })\n    };\n  }\n\n  const timeline = tasks.map(function(t) {\n    return { id: t.id, startMs: 0, endMs: t.durationMs };\n  });\n  let totalTimeMs = 0;\n  for (let i = 0; i < timeline.length; i++) {\n    if (timeline[i].endMs > totalTimeMs) totalTimeMs = timeline[i].endMs;\n  }\n\n  const sorted = timeline\n    .map(function(item, idx) { return { id: item.id, endMs: item.endMs, idx }; })\n    .sort(function(a, b) {\n      return a.endMs !== b.endMs ? a.endMs - b.endMs : a.idx - b.idx;\n    });\n\n  return {\n    totalTimeMs,\n    timeline,\n    completionOrder: sorted.map(function(s) { return s.id; })\n  };\n}",
      "hints": [
        "In sequential mode, keep a running cursor starting at 0; each task advances cursor by durationMs.",
        "In parallel mode, every task has startMs = 0, totalTimeMs is the maximum durationMs, and completionOrder sorts by endMs ascending (preserving original index on ties)."
      ],
      "tests": [
        {
          "description": "Computes sequential sum timing and timeline",
          "input": [
            [
              {
                "id": "auth",
                "durationMs": 120
              },
              {
                "id": "orders",
                "durationMs": 250
              },
              {
                "id": "quotes",
                "durationMs": 80
              }
            ],
            "sequential"
          ],
          "expected": {
            "totalTimeMs": 450,
            "timeline": [
              {
                "id": "auth",
                "startMs": 0,
                "endMs": 120
              },
              {
                "id": "orders",
                "startMs": 120,
                "endMs": 370
              },
              {
                "id": "quotes",
                "startMs": 370,
                "endMs": 450
              }
            ],
            "completionOrder": [
              "auth",
              "orders",
              "quotes"
            ]
          }
        },
        {
          "description": "Computes parallel max timing and shortest-first completion order",
          "input": [
            [
              {
                "id": "auth",
                "durationMs": 120
              },
              {
                "id": "orders",
                "durationMs": 250
              },
              {
                "id": "quotes",
                "durationMs": 80
              }
            ],
            "parallel"
          ],
          "expected": {
            "totalTimeMs": 250,
            "timeline": [
              {
                "id": "auth",
                "startMs": 0,
                "endMs": 120
              },
              {
                "id": "orders",
                "startMs": 0,
                "endMs": 250
              },
              {
                "id": "quotes",
                "startMs": 0,
                "endMs": 80
              }
            ],
            "completionOrder": [
              "quotes",
              "auth",
              "orders"
            ]
          }
        },
        {
          "description": "Handles empty task list cleanly",
          "input": [
            [],
            "parallel"
          ],
          "expected": {
            "totalTimeMs": 0,
            "timeline": [],
            "completionOrder": []
          }
        }
      ]
    },
    {
      "id": "found-13",
      "title": "Promise.all vs. Promise.allSettled Batch Resilience",
      "tier": "Tier 2: Async JavaScript & TypeScript Essentials",
      "difficulty": "Beginner",
      "xp": 125,
      "beginnerGuide": "<h3>Why Partial Failure Handling Matters</h3>\n      <p>Suppose your dashboard fetches stock quotes from 3 exchanges at once: NYSE, NASDAQ, and LSE. If LSE goes down for 2 seconds, should the entire trading screen crash and show zero prices, or should it render NYSE + NASDAQ and show a small warning badge for LSE?</p>\n      <h4>What Breaks in Real Apps with <code>Promise.all</code> Alone</h4>\n      <ul>\n        <li><strong>Fail-Fast Blast Radius:</strong> <code>Promise.all([p1, p2, p3])</code> rejects the instant <em>any single</em> promise rejects—discarding the 2 healthy responses!</li>\n      </ul>\n      <h4>Step-by-Step Mental Model</h4>\n      <ol>\n        <li><strong><code>Promise.all</code> (All-or-Nothing):</strong> Use when every step is mandatory (e.g., loading auth + required permissions before rendering).</li>\n        <li><strong><code>Promise.allSettled</code> (Best-Effort Batch):</strong> Never rejects! Waits for every promise to finish and returns an array of <code>{ status: 'fulfilled', value }</code> or <code>{ status: 'rejected', reason }</code> objects.</li>\n      </ol>",
      "conceptExplanation": "<p>Choosing the right Promise combinator controls how your app behaves when one of several concurrent operations fails:</p>\n      <ul>\n        <li><code>Promise.all</code>: <strong>Fail-fast</strong>. Resolves with array of values only if ALL succeed; rejects immediately with the first rejection reason.</li>\n        <li><code>Promise.allSettled</code>: <strong>Wait-for-all</strong>. Always resolves with per-item outcome descriptors (<code>fulfilled</code> / <code>rejected</code>) for resilient partial UIs and batch reporting.</li>\n      </ul>",
      "mendixComparison": {
        "inMendix": "In a Mendix loop calling multiple external REST APIs, you must explicitly add Custom-without-Rollback error handlers on each Call REST activity to keep partial successes.",
        "inFullStack": "In JavaScript, <code>Promise.allSettled()</code> gives you per-item success/failure isolation built directly into the language standard library.",
        "mentalBridge": "<code>Promise.all</code> is a single Mendix transaction (one error aborts everything); <code>Promise.allSettled</code> is a fault-tolerant batch loop that collects every success and logs every failure individually."
      },
      "mendixRosetta": {
        "title": "Mendix Equivalent: Atomic Transaction vs. Per-Item Error-Handled REST Loop",
        "explanation": "Promise.all aborts on the first failure like a Microflow without per-item error handling; Promise.allSettled isolates every branch so healthy results still render."
      },
      "realtimeExample": {
        "title": "NexusTrade: Multi-Exchange Quote Aggregator",
        "scenario": "Fetching live AAPL prices from three venues. If one venue times out, the trading desk still displays prices from the healthy venues.",
        "code": "async function fetchResilientQuotes(venues) {\n  const results = await Promise.allSettled(venues.map((v) => v.fetchPrice()));\n  const quotes = results\n    .filter((r) => r.status === 'fulfilled')\n    .map((r) => r.value);\n  const failures = results\n    .filter((r) => r.status === 'rejected')\n    .map((r) => r.reason.message);\n  return { quotes, failures };\n}",
        "walkthrough": "Filtering <code>results</code> by <code>status === \"fulfilled\"</code> vs <code>\"rejected\"</code> lets NexusTrade keep operating gracefully during partial outages."
      },
      "interviewQuestions": [
        {
          "targetFirms": "Stripe / Uber / Atlassian",
          "question": "Compare `Promise.all`, `Promise.allSettled`, `Promise.race`, and `Promise.any`. When would you pick each?",
          "whatInterviewerExpects": "Clear summary of all 4 combinators and realistic production use cases for each.",
          "trapToAvoid": "Confusing `Promise.race` (first settled, even if rejected) with `Promise.any` (first fulfilled).",
          "modelAnswer": "`Promise.all` fails fast on first rejection (use for interdependent mandatory loads). `Promise.allSettled` waits for all and never rejects (use for independent widgets or batch jobs). `Promise.race` settles with the very first promise to resolve OR reject (great for timeout wrappers). `Promise.any` resolves with the first fulfillment and only rejects with AggregateError if ALL reject (great for redundant CDN/mirror fallback)."
        },
        {
          "targetFirms": "Amazon / Flipkart",
          "question": "If `Promise.all` rejects early because promise #2 failed, do promises #1 and #3 stop executing in Node.js or the browser?",
          "whatInterviewerExpects": "Understanding that Promises have no built-in cancellation—in-flight HTTP/async work continues unless aborted via `AbortController`.",
          "trapToAvoid": "Claiming `Promise.all` automatically cancels the remaining network requests.",
          "modelAnswer": "No. `Promise.all` simply stops awaiting the remaining promises and rejects immediately. Already-started fetch/DB calls continue running to completion unless you explicitly cancel them using an `AbortController` signal."
        }
      ],
      "interviewQuestion": {
        "targetFirms": "Stripe / Uber / Atlassian",
        "question": "Compare `Promise.all`, `Promise.allSettled`, `Promise.race`, and `Promise.any`. When would you pick each?",
        "whatInterviewerExpects": "Clear summary of all 4 combinators and realistic production use cases for each.",
        "trapToAvoid": "Confusing `Promise.race` (first settled, even if rejected) with `Promise.any` (first fulfilled).",
        "modelAnswer": "`Promise.all` fails fast on first rejection (use for interdependent mandatory loads). `Promise.allSettled` waits for all and never rejects (use for independent widgets or batch jobs). `Promise.race` settles with the very first promise to resolve OR reject (great for timeout wrappers). `Promise.any` resolves with the first fulfillment and only rejects with AggregateError if ALL reject (great for redundant CDN/mirror fallback)."
      },
      "problemStatement": "<p>Implement <code>aggregateExchangeFeeds(feedResults)</code> to compare how <code>Promise.all</code> vs. <code>Promise.allSettled</code> behave on the same batch of exchange responses.</p>\n      <p>Each item in <code>feedResults</code> has <code>{ exchange: string, ok: boolean, price?: number, error?: string }</code>:</p>\n      <ul>\n        <li><code>allMode</code> (simulating <code>Promise.all</code>):\n          <ul>\n            <li>If all items have <code>ok === true</code>: <code>{ status: 'fulfilled', prices: number[], firstError: null }</code></li>\n            <li>Otherwise: <code>{ status: 'rejected', prices: null, firstError: string }</code> (error of the first failed item).</li>\n          </ul>\n        </li>\n        <li><code>allSettledMode</code> (simulating <code>Promise.allSettled</code>):\n          <ul>\n            <li>Always resolves with <code>{ fulfilledCount, rejectedCount, quotes: [{ exchange, price }], errors: [{ exchange, error }] }</code>.</li>\n          </ul>\n        </li>\n      </ul>\n      <p>Return <code>{ allMode, allSettledMode }</code>.</p>",
      "functionName": "aggregateExchangeFeeds",
      "starterCode": "/**\n * Compares Promise.all (fail-fast) vs Promise.allSettled (resilient) outcomes.\n * @param {Array<{exchange: string, ok: boolean, price?: number, error?: string}>} feedResults\n * @returns {{ allMode: Object, allSettledMode: Object }}\n */\nfunction aggregateExchangeFeeds(feedResults) {\n  // Implement here\n}",
      "referenceSolution": "function aggregateExchangeFeeds(feedResults) {\n  let firstError = null;\n  const allPrices = [];\n  const quotes = [];\n  const errors = [];\n\n  for (let i = 0; i < feedResults.length; i++) {\n    const item = feedResults[i];\n    if (item.ok) {\n      allPrices.push(item.price);\n      quotes.push({ exchange: item.exchange, price: item.price });\n    } else {\n      if (firstError === null) {\n        firstError = item.error || 'UNKNOWN_ERROR';\n      }\n      errors.push({ exchange: item.exchange, error: item.error || 'UNKNOWN_ERROR' });\n    }\n  }\n\n  const allMode = firstError === null\n    ? { status: 'fulfilled', prices: allPrices, firstError: null }\n    : { status: 'rejected', prices: null, firstError };\n\n  const allSettledMode = {\n    fulfilledCount: quotes.length,\n    rejectedCount: errors.length,\n    quotes,\n    errors\n  };\n\n  return { allMode, allSettledMode };\n}",
      "hints": [
        "Capture firstError only the first time you see an item with ok === false.",
        "Even when allMode becomes rejected, continue collecting quotes and errors for allSettledMode."
      ],
      "tests": [
        {
          "description": "Shows allMode failing fast while allSettledMode preserves healthy exchanges",
          "input": [
            [
              {
                "exchange": "NYSE",
                "ok": true,
                "price": 185.4
              },
              {
                "exchange": "LSE",
                "ok": false,
                "error": "TIMEOUT_504"
              },
              {
                "exchange": "NASDAQ",
                "ok": true,
                "price": 185.5
              }
            ]
          ],
          "expected": {
            "allMode": {
              "status": "rejected",
              "prices": null,
              "firstError": "TIMEOUT_504"
            },
            "allSettledMode": {
              "fulfilledCount": 2,
              "rejectedCount": 1,
              "quotes": [
                {
                  "exchange": "NYSE",
                  "price": 185.4
                },
                {
                  "exchange": "NASDAQ",
                  "price": 185.5
                }
              ],
              "errors": [
                {
                  "exchange": "LSE",
                  "error": "TIMEOUT_504"
                }
              ]
            }
          }
        },
        {
          "description": "Both modes succeed when every exchange feed is healthy",
          "input": [
            [
              {
                "exchange": "NYSE",
                "ok": true,
                "price": 100
              },
              {
                "exchange": "NASDAQ",
                "ok": true,
                "price": 101
              }
            ]
          ],
          "expected": {
            "allMode": {
              "status": "fulfilled",
              "prices": [
                100,
                101
              ],
              "firstError": null
            },
            "allSettledMode": {
              "fulfilledCount": 2,
              "rejectedCount": 0,
              "quotes": [
                {
                  "exchange": "NYSE",
                  "price": 100
                },
                {
                  "exchange": "NASDAQ",
                  "price": 101
                }
              ],
              "errors": []
            }
          }
        },
        {
          "description": "Handles empty feed list cleanly",
          "input": [
            []
          ],
          "expected": {
            "allMode": {
              "status": "fulfilled",
              "prices": [],
              "firstError": null
            },
            "allSettledMode": {
              "fulfilledCount": 0,
              "rejectedCount": 0,
              "quotes": [],
              "errors": []
            }
          }
        }
      ]
    },
    {
      "id": "found-14",
      "title": "TypeScript Mental Model: Structural Typing & Contracts",
      "tier": "Tier 2: Async JavaScript & TypeScript Essentials",
      "difficulty": "Beginner",
      "xp": 125,
      "beginnerGuide": "<h3>Why TypeScript Exists (And Why Mendix Devs Love It)</h3>\n      <p>Coming from Mendix, you are used to strict Domain Models where Studio Pro immediately underlines typos like <code>$Order/Pirce</code> in red before you ever run the app. Plain JavaScript lets that typo reach production and silently compute <code>NaN</code>!</p>\n      <h4>What TypeScript Fixes—And What It Does NOT Check</h4>\n      <ul>\n        <li><strong>Compile-Time Safety:</strong> TypeScript adds static type interfaces (<code>interface Order { symbol: string; qty: number; }</code>) caught inside VS Code before code runs.</li>\n        <li><strong>Erased at Runtime!</strong> TypeScript types disappear completely when compiled to JavaScript. At runtime, external API JSON must STILL be validated against a contract!</li>\n      </ul>\n      <h4>Step-by-Step Mental Model</h4>\n      <ol>\n        <li><strong>Structural (\"Duck\") Typing:</strong> TypeScript checks shape, not class name: if an object has <code>symbol: string</code> and <code>qty: number</code>, it satisfies <code>Order</code>.</li>\n        <li><strong>Union Literals:</strong> Instead of allowing any random string for <code>side</code>, constrain it to <code>'BUY' | 'SELL'</code>.</li>\n        <li><strong>Runtime Boundary Guard:</strong> Use a schema validator at API boundaries so untrusted JSON cannot violate your TypeScript types at runtime.</li>\n      </ol>",
      "conceptExplanation": "<p><strong>TypeScript</strong> provides static structural typing on top of JavaScript, catching property typos, type mismatches, and missing fields at build time.</p>\n      <ul>\n        <li>Types are <strong>erased at compile time</strong>—runtime inputs from APIs or forms still require explicit validation (e.g., Zod or custom type guards).</li>\n        <li><strong>Structural typing</strong> validates object shape (required properties and their types) rather than nominal class inheritance.</li>\n      </ul>",
      "mendixComparison": {
        "inMendix": "Mendix Studio Pro enforces Domain Model attribute types (String, Integer, Decimal, Boolean, Enumeration) both in the editor AND inside the JVM runtime.",
        "inFullStack": "TypeScript enforces those exact type checks in your IDE at build time, while runtime validation libraries (like Zod) enforce them when external HTTP JSON arrives.",
        "mentalBridge": "A TypeScript <code>interface</code> is your Mendix Entity Definition at design time; a runtime contract validator is the Mendix JSON Import Mapping check when external data enters the app."
      },
      "mendixRosetta": {
        "title": "Mendix Equivalent: Domain Model Entity Types + Enumeration Constraints",
        "explanation": "Mendix devs already think in strict Entity schemas and Enumerations. TypeScript brings that exact compile-time safety to JavaScript, paired with runtime boundary checks."
      },
      "realtimeExample": {
        "title": "NexusTrade: Runtime Contract Guard at API Ingress",
        "scenario": "Even with TypeScript interfaces in your codebase, a partner webhook could send qty as \"10\" (string) or side as \"HOLD\". A runtime contract validator catches it before math breaks.",
        "code": "// TypeScript design-time contract:\n// interface TradeOrder { symbol: string; side: 'BUY' | 'SELL'; qty: number; price: number; }\n\nfunction assertTradeOrder(input) {\n  const errors = [];\n  if (typeof input.symbol !== 'string' || input.symbol.trim() === '') {\n    errors.push('symbol must be a non-empty string');\n  }\n  if (input.side !== 'BUY' && input.side !== 'SELL') {\n    errors.push('side must be BUY or SELL');\n  }\n  if (typeof input.qty !== 'number' || !Number.isFinite(input.qty) || input.qty <= 0) {\n    errors.push('qty must be a positive number');\n  }\n  return { valid: errors.length === 0, errors };\n}",
        "walkthrough": "Notice how checking <code>typeof input.qty === \"number\" && Number.isFinite(input.qty)</code> blocks both strings like <code>\"10\"</code> and <code>NaN</code>."
      },
      "interviewQuestions": [
        {
          "targetFirms": "Microsoft / Vercel / Stripe",
          "question": "If TypeScript compiles cleanly with zero errors, can a runtime TypeError still happen from an API response? Why?",
          "whatInterviewerExpects": "Understanding type erasure: TypeScript types do not exist at runtime, so `fetch().then(r => r.json() as Promise<Order>)` only asserts the shape without validating it.",
          "trapToAvoid": "Saying TypeScript automatically validates JSON responses at runtime.",
          "modelAnswer": "Yes! TypeScript performs static compile-time checking only and erases all interfaces and type annotations when emitting JavaScript. If an external API returns `null` or a string instead of a number, TypeScript cannot stop it unless you validate the payload at runtime (via type guards or schema libraries like Zod)."
        },
        {
          "targetFirms": "Google / Atlassian",
          "question": "What does \"structural typing\" in TypeScript mean compared to nominal typing in Java or C#?",
          "whatInterviewerExpects": "Explaining that compatibility is based on members/shape rather than explicit `implements` class names.",
          "trapToAvoid": "Saying two interfaces with identical fields are incompatible unless they share a base class.",
          "modelAnswer": "In nominal languages like Java (and Mendix entities), two classes with identical fields are distinct types unless one extends/implements the other. In TypeScript’s structural type system, if object B has all the required properties with compatible types of interface A, B is assignable to A automatically."
        }
      ],
      "interviewQuestion": {
        "targetFirms": "Microsoft / Vercel / Stripe",
        "question": "If TypeScript compiles cleanly with zero errors, can a runtime TypeError still happen from an API response? Why?",
        "whatInterviewerExpects": "Understanding type erasure: TypeScript types do not exist at runtime, so `fetch().then(r => r.json() as Promise<Order>)` only asserts the shape without validating it.",
        "trapToAvoid": "Saying TypeScript automatically validates JSON responses at runtime.",
        "modelAnswer": "Yes! TypeScript performs static compile-time checking only and erases all interfaces and type annotations when emitting JavaScript. If an external API returns `null` or a string instead of a number, TypeScript cannot stop it unless you validate the payload at runtime (via type guards or schema libraries like Zod)."
      },
      "problemStatement": "<p>Implement <code>validateOrderContract(payload)</code> to act as a TypeScript-inspired runtime contract validator for an order shape:</p>\n      <p>Expected shape: <code>{ symbol: string, side: 'BUY' | 'SELL', qty: number, price: number, isGtc: boolean }</code></p>\n      <p>Check the following rules in exact order and push error messages for every violation:</p>\n      <ol>\n        <li>If <code>!payload || typeof payload !== 'object' || Array.isArray(payload)</code>, return <code>{ valid: false, errors: ['payload: expected object'] }</code>.</li>\n        <li><code>symbol</code>: must be a non-empty trimmed string -> else push <code>'symbol: expected non-empty string'</code>.</li>\n        <li><code>side</code>: must be <code>'BUY'</code> or <code>'SELL'</code> -> else push <code>'side: expected BUY | SELL'</code>.</li>\n        <li><code>qty</code>: must be a finite number <code>&gt; 0</code> -> else push <code>'qty: expected positive number'</code>.</li>\n        <li><code>price</code>: must be a finite number <code>&gt; 0</code> -> else push <code>'price: expected positive number'</code>.</li>\n        <li><code>isGtc</code>: must be a <code>boolean</code> -> else push <code>'isGtc: expected boolean'</code>.</li>\n      </ol>\n      <p>Return <code>{ valid: errors.length === 0, errors }</code>.</p>",
      "functionName": "validateOrderContract",
      "starterCode": "/**\n * Validates an untrusted JSON payload against the TradeOrder TypeScript contract.\n * @param {any} payload\n * @returns {{ valid: boolean, errors: string[] }}\n */\nfunction validateOrderContract(payload) {\n  // Implement here\n}",
      "referenceSolution": "function validateOrderContract(payload) {\n  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {\n    return { valid: false, errors: ['payload: expected object'] };\n  }\n  const errors = [];\n  if (typeof payload.symbol !== 'string' || payload.symbol.trim().length === 0) {\n    errors.push('symbol: expected non-empty string');\n  }\n  if (payload.side !== 'BUY' && payload.side !== 'SELL') {\n    errors.push('side: expected BUY | SELL');\n  }\n  if (typeof payload.qty !== 'number' || !Number.isFinite(payload.qty) || payload.qty <= 0) {\n    errors.push('qty: expected positive number');\n  }\n  if (typeof payload.price !== 'number' || !Number.isFinite(payload.price) || payload.price <= 0) {\n    errors.push('price: expected positive number');\n  }\n  if (typeof payload.isGtc !== 'boolean') {\n    errors.push('isGtc: expected boolean');\n  }\n  return { valid: errors.length === 0, errors };\n}",
      "hints": [
        "Check typeof value === \"number\" && Number.isFinite(value) && value > 0 so string numbers like \"10\" and NaN are rejected.",
        "Validate each field independently without returning early so callers receive all field errors at once."
      ],
      "tests": [
        {
          "description": "Accepts a valid structurally matching TradeOrder object",
          "input": [
            {
              "symbol": "AAPL",
              "side": "BUY",
              "qty": 10,
              "price": 185.5,
              "isGtc": true,
              "extraMeta": "ignored"
            }
          ],
          "expected": {
            "valid": true,
            "errors": []
          }
        },
        {
          "description": "Collects all field-level type and union violations",
          "input": [
            {
              "symbol": "  ",
              "side": "HOLD",
              "qty": "10",
              "price": -5,
              "isGtc": "yes"
            }
          ],
          "expected": {
            "valid": false,
            "errors": [
              "symbol: expected non-empty string",
              "side: expected BUY | SELL",
              "qty: expected positive number",
              "price: expected positive number",
              "isGtc: expected boolean"
            ]
          }
        },
        {
          "description": "Rejects null or array top-level payload immediately",
          "input": [
            null
          ],
          "expected": {
            "valid": false,
            "errors": [
              "payload: expected object"
            ]
          }
        }
      ]
    },
    {
      "id": "found-15",
      "title": "Discriminated Unions & Exhaustive State Transitions",
      "tier": "Tier 2: Async JavaScript & TypeScript Essentials",
      "difficulty": "Beginner",
      "xp": 125,
      "beginnerGuide": "<h3>Why Discriminated Unions Beat Boolean Flags</h3>\n      <p>Beginners often model order or loading state with messy boolean flags: <code>{ isLoading, isError, isFilled, isCancelled, data, error }</code>. Before long, impossible combinations appear like <code>isLoading: true</code> AND <code>isError: true</code> at the same time!</p>\n      <h4>What Breaks in Real Apps Without Discriminated Unions</h4>\n      <ul>\n        <li><strong>Impossible States:</strong> Checking <code>if (order.isFilled)</code> while <code>order.isCancelled</code> was accidentally left <code>true</code> causes double refunds or broken badges.</li>\n        <li><strong>Forgotten Event Cases:</strong> Adding a new event type like <code>PARTIAL_FILL</code> silently falls through unless your reducer handles every tag explicitly.</li>\n      </ul>\n      <h4>Step-by-Step Mental Model</h4>\n      <ol>\n        <li><strong>One Tag Property (<code>type</code> or <code>status</code>):</strong> Every variant shares one literal tag, e.g. <code>{ type: 'SUBMITTED' } | { type: 'PARTIAL_FILL' } | { type: 'CANCELLED' }</code>.</li>\n        <li><strong><code>switch (event.type)</code>:</strong> Branch cleanly on the tag. Inside each <code>case</code>, TypeScript narrows the exact fields available for that variant!</li>\n        <li><strong>Default Exhaustive Guard:</strong> Throw or record an explicit error on unknown tags so new event types are never silently ignored.</li>\n      </ol>",
      "conceptExplanation": "<p>A <strong>discriminated union</strong> (tagged union) models mutually exclusive variants using a shared literal tag property (commonly <code>type</code> or <code>status</code>).</p>\n      <ul>\n        <li>Eliminates impossible boolean-flag combinations.</li>\n        <li>Enables TypeScript type narrowing inside <code>switch (event.type)</code> and compile-time exhaustiveness checks via <code>never</code>.</li>\n      </ul>",
      "mendixComparison": {
        "inMendix": "Mendix models order lifecycle using an Enumeration (e.g., <code>Draft | Submitted | Partial | Filled | Cancelled</code>) paired with an Exclusive Split (diamond) in a Microflow.",
        "inFullStack": "In TypeScript/React reducers, a discriminated union + <code>switch (event.type)</code> is that exact Exclusive Split, except each branch carries its own strongly typed payload fields.",
        "mentalBridge": "Think of <code>event.type</code> as the Mendix Enumeration feeding an Exclusive Split diamond—each outgoing arrow handles one distinct event variant."
      },
      "mendixRosetta": {
        "title": "Mendix Equivalent: Enumeration + Exclusive Split Diamond in Microflows",
        "explanation": "Mendix Exclusive Splits branch on an Enumeration attribute. Discriminated unions pair that tag with variant-specific fields and enforce exhaustive handling."
      },
      "realtimeExample": {
        "title": "NexusTrade: Exhaustive Order Lifecycle Reducer",
        "scenario": "Processing execution events (`SUBMITTED`, `PARTIAL_FILL`, `CANCELLED`) into a deterministic order state without impossible flag states.",
        "code": "function nextOrderState(state, event) {\n  switch (event.type) {\n    case 'SUBMITTED':\n      return { ...state, status: 'OPEN', totalQty: event.qty, remainingQty: event.qty };\n    case 'PARTIAL_FILL': {\n      const nextRem = state.remainingQty - event.filledQty;\n      return {\n        ...state,\n        status: nextRem === 0 ? 'FILLED' : 'PARTIAL',\n        remainingQty: nextRem\n      };\n    }\n    case 'CANCELLED':\n      return { ...state, status: 'CANCELLED', reason: event.reason };\n    default:\n      throw new Error('Unhandled event type: ' + event.type);\n  }\n}",
        "walkthrough": "Because <code>status</code> is a single string tag rather than 4 booleans, an order can never be both <code>CANCELLED</code> and <code>FILLED</code> simultaneously."
      },
      "interviewQuestions": [
        {
          "targetFirms": "Stripe / Meta / Vercel",
          "question": "How does the `never` type in TypeScript enforce exhaustive handling of a discriminated union in a `switch` statement?",
          "whatInterviewerExpects": "Explaining placing `const _exhaustive: never = event;` inside the `default:` branch so adding a new union member later triggers a compile-time error.",
          "trapToAvoid": "Saying `never` is the same as `void` or `any`.",
          "modelAnswer": "In the `default:` branch of a `switch (event.type)`, if every union variant was handled, TypeScript narrows `event` to `never`. Assigning `const check: never = event;` succeeds. If a teammate later adds `{ type: \"EXPIRED\" }` to the union and forgets to update the switch, TypeScript flags a compile error because `\"EXPIRED\"` cannot be assigned to `never`."
        },
        {
          "targetFirms": "Airbnb / Atlassian",
          "question": "Why is `{ status: \"success\", data } | { status: \"error\", error }` safer than `{ loading: boolean, data?: T, error?: Error }`?",
          "whatInterviewerExpects": "Preventing invalid state combinations and avoiding optional-chaining guesswork inside UI components.",
          "trapToAvoid": "Saying it is only a stylistic preference.",
          "modelAnswer": "With separate booleans and optional fields, nothing stops `{ loading: false, data: undefined, error: undefined }` or both `data` and `error` being set, forcing defensive checks everywhere. A discriminated union makes invalid states unrepresentable and guarantees `data` exists whenever `status === \"success\"`."
        }
      ],
      "interviewQuestion": {
        "targetFirms": "Stripe / Meta / Vercel",
        "question": "How does the `never` type in TypeScript enforce exhaustive handling of a discriminated union in a `switch` statement?",
        "whatInterviewerExpects": "Explaining placing `const _exhaustive: never = event;` inside the `default:` branch so adding a new union member later triggers a compile-time error.",
        "trapToAvoid": "Saying `never` is the same as `void` or `any`.",
        "modelAnswer": "In the `default:` branch of a `switch (event.type)`, if every union variant was handled, TypeScript narrows `event` to `never`. Assigning `const check: never = event;` succeeds. If a teammate later adds `{ type: \"EXPIRED\" }` to the union and forgets to update the switch, TypeScript flags a compile error because `\"EXPIRED\"` cannot be assigned to `never`."
      },
      "problemStatement": "<p>Implement <code>reduceOrderStateEvents(events)</code> to process a sequence of discriminated union order events into final order state.</p>\n      <p>Start with <code>state = { status: 'IDLE', orderId: null, totalQty: 0, filledQty: 0, remainingQty: 0, lastReason: null }</code> and process each event:</p>\n      <ul>\n        <li><code>{ type: 'SUBMITTED', orderId, qty }</code>: sets <code>status: 'OPEN'</code>, <code>orderId</code>, <code>totalQty: qty</code>, <code>filledQty: 0</code>, <code>remainingQty: qty</code>.</li>\n        <li><code>{ type: 'PARTIAL_FILL', filledQty }</code>: increments <code>filledQty</code> (clamped so <code>filledQty</code> never exceeds <code>totalQty</code>), updates <code>remainingQty = totalQty - filledQty</code>, and sets <code>status</code> to <code>'FILLED'</code> if <code>remainingQty === 0</code> else <code>'PARTIAL'</code>.</li>\n        <li><code>{ type: 'CANCELLED', reason }</code>: sets <code>status: 'CANCELLED'</code> and <code>lastReason: reason</code>.</li>\n        <li>Any unknown <code>type</code>: sets <code>status: 'ERROR'</code> and <code>lastReason: 'UNHANDLED_EVENT:' + event.type</code> and stops processing further events.</li>\n      </ul>\n      <p>Return the final state object.</p>",
      "functionName": "reduceOrderStateEvents",
      "starterCode": "/**\n * Reduces a stream of discriminated union order events into final state.\n * @param {Array<Object>} events\n * @returns {{ status: string, orderId: string|null, totalQty: number, filledQty: number, remainingQty: number, lastReason: string|null }}\n */\nfunction reduceOrderStateEvents(events) {\n  // Implement here\n}",
      "referenceSolution": "function reduceOrderStateEvents(events) {\n  let state = {\n    status: 'IDLE',\n    orderId: null,\n    totalQty: 0,\n    filledQty: 0,\n    remainingQty: 0,\n    lastReason: null\n  };\n\n  for (let i = 0; i < events.length; i++) {\n    const ev = events[i];\n    switch (ev.type) {\n      case 'SUBMITTED':\n        state = {\n          ...state,\n          status: 'OPEN',\n          orderId: ev.orderId,\n          totalQty: ev.qty,\n          filledQty: 0,\n          remainingQty: ev.qty,\n          lastReason: null\n        };\n        break;\n      case 'PARTIAL_FILL': {\n        const nextFilled = Math.min(state.totalQty, state.filledQty + ev.filledQty);\n        const nextRemaining = state.totalQty - nextFilled;\n        state = {\n          ...state,\n          filledQty: nextFilled,\n          remainingQty: nextRemaining,\n          status: nextRemaining === 0 ? 'FILLED' : 'PARTIAL'\n        };\n        break;\n      }\n      case 'CANCELLED':\n        state = {\n          ...state,\n          status: 'CANCELLED',\n          lastReason: ev.reason\n        };\n        break;\n      default:\n        return {\n          ...state,\n          status: 'ERROR',\n          lastReason: 'UNHANDLED_EVENT:' + ev.type\n        };\n    }\n  }\n\n  return state;\n}",
      "hints": [
        "Use a switch (ev.type) statement returning a new immutable state snapshot on each case.",
        "In PARTIAL_FILL, clamp nextFilled using Math.min(state.totalQty, state.filledQty + ev.filledQty)."
      ],
      "tests": [
        {
          "description": "Transitions SUBMITTED -> PARTIAL -> FILLED across fill events",
          "input": [
            [
              {
                "type": "SUBMITTED",
                "orderId": "ORD-1",
                "qty": 100
              },
              {
                "type": "PARTIAL_FILL",
                "filledQty": 40
              },
              {
                "type": "PARTIAL_FILL",
                "filledQty": 60
              }
            ]
          ],
          "expected": {
            "status": "FILLED",
            "orderId": "ORD-1",
            "totalQty": 100,
            "filledQty": 100,
            "remainingQty": 0,
            "lastReason": null
          }
        },
        {
          "description": "Handles partial fill followed by cancellation with reason",
          "input": [
            [
              {
                "type": "SUBMITTED",
                "orderId": "ORD-2",
                "qty": 50
              },
              {
                "type": "PARTIAL_FILL",
                "filledQty": 15
              },
              {
                "type": "CANCELLED",
                "reason": "USER_REQUEST"
              }
            ]
          ],
          "expected": {
            "status": "CANCELLED",
            "orderId": "ORD-2",
            "totalQty": 50,
            "filledQty": 15,
            "remainingQty": 35,
            "lastReason": "USER_REQUEST"
          }
        },
        {
          "description": "Flags unhandled discriminated union tag cleanly and halts",
          "input": [
            [
              {
                "type": "SUBMITTED",
                "orderId": "ORD-3",
                "qty": 10
              },
              {
                "type": "EXPIRED"
              },
              {
                "type": "PARTIAL_FILL",
                "filledQty": 10
              }
            ]
          ],
          "expected": {
            "status": "ERROR",
            "orderId": "ORD-3",
            "totalQty": 10,
            "filledQty": 0,
            "remainingQty": 10,
            "lastReason": "UNHANDLED_EVENT:EXPIRED"
          }
        }
      ]
    },
    {
      "id": "found-16",
      "title": "Generics Mental Model: Reusable Paginated Envelope",
      "tier": "Tier 2: Async JavaScript & TypeScript Essentials",
      "difficulty": "Beginner",
      "xp": 125,
      "beginnerGuide": "<h3>Why Generics Exist (Stop Copy-Pasting Wrapper Types!)</h3>\n      <p>Every endpoint in an enterprise API—<code>/api/orders</code>, <code>/api/trades</code>, <code>/api/alerts</code>—needs the same outer response wrapper: <code>{ ok, meta: { page, totalPages }, data }</code>. Without generics, you'd either write 20 duplicate wrappers (<code>OrderPage</code>, <code>TradePage</code>, <code>AlertPage</code>) or lose type safety by typing <code>data: any[]</code>.</p>\n      <h4>What Breaks in Real Apps Without Generic Envelopes</h4>\n      <ul>\n        <li><strong>Inconsistent API Responses:</strong> One endpoint returns <code>{ items: [...] }</code>, another returns <code>{ orders: [...] }</code>, forcing frontend teams to write custom parsing code per screen.</li>\n        <li><strong>Pagination Off-by-One Bugs:</strong> Calculating slice bounds and <code>totalPages</code> inconsistently across endpoints causes missing items or empty final pages.</li>\n      </ul>\n      <h4>Step-by-Step Mental Model</h4>\n      <ol>\n        <li><strong>Type Parameter <code>&lt;T&gt;</code> = Placeholder:</strong> Think of <code>PaginatedEnvelope&lt;T&gt;</code> as a reusable box that remembers whatever item type <code>T</code> you put inside it.</li>\n        <li><strong>Single Generic Builder:</strong> One function slices any array <code>items: T[]</code> into page slices and computes uniform metadata without caring what <code>T</code> is.</li>\n      </ol>",
      "conceptExplanation": "<p><strong>Generics</strong> (<code>&lt;T&gt;</code>) parameterize data structures and helper functions over a type, letting you write one reusable container (like <code>PaginatedResponse&lt;T&gt;</code>) while preserving strong typing for <code>T</code>.</p>\n      <ul>\n        <li>Avoids duplicating wrapper interfaces for every domain entity.</li>\n        <li>Avoids falling back to unsafe <code>any</code>, preserving autocomplete on <code>response.data[0]</code>.</li>\n      </ul>",
      "mendixComparison": {
        "inMendix": "Mendix handles pagination via Data Grid / List View widgets or reusable REST wrapper entities tied to a specific Export Mapping per entity type.",
        "inFullStack": "TypeScript Generics let you define <code>interface ApiPage&lt;T&gt; { page: number; data: T[]; }</code> once and reuse it for Orders, Users, and Quotes with full autocomplete.",
        "mentalBridge": "Think of <code>&lt;T&gt;</code> as a Mendix Template Parameter on a reusable wrapper entity—plug in <code>Order</code> and you get <code>Page&lt;Order&gt;</code>; plug in <code>Quote</code> and you get <code>Page&lt;Quote&gt;</code>."
      },
      "mendixRosetta": {
        "title": "Mendix Equivalent: Reusable Wrapper Pattern vs. Generic Type <T>",
        "explanation": "Where Mendix duplicates non-persistent wrapper structures per Export Mapping, TypeScript Generics parameterize one envelope over any payload type T."
      },
      "realtimeExample": {
        "title": "NexusTrade: Generic Paginated API Envelope Factory",
        "scenario": "A shared backend helper wraps Orders, Holdings, or Audit Logs into a standardized paginated response envelope.",
        "code": "// TypeScript signature: function paginateEnvelope<T>(items: T[], page: number, pageSize: number, label: string)\nfunction paginateEnvelope(items, page, pageSize, label) {\n  const safePage = Math.max(1, page);\n  const totalItems = items.length;\n  const totalPages = totalItems === 0 ? 0 : Math.ceil(totalItems / pageSize);\n  const start = (safePage - 1) * pageSize;\n  return {\n    ok: true,\n    meta: { label, page: safePage, pageSize, totalItems, totalPages },\n    data: items.slice(start, start + pageSize)\n  };\n}",
        "walkthrough": "Notice the builder never inspects properties inside <code>items</code>—it treats elements generically as opaque <code>T</code> values and works identically for orders, strings, or numbers."
      },
      "interviewQuestions": [
        {
          "targetFirms": "Microsoft / Google / Atlassian",
          "question": "What is the advantage of using a generic `<T>(item: T) => T` over `(item: any) => any` in TypeScript?",
          "whatInterviewerExpects": "Understanding that `any` disables type checking and destroys return type inference, whereas `<T>` captures and preserves the exact caller type.",
          "trapToAvoid": "Saying `<T>` and `any` behave identically.",
          "modelAnswer": "Using `any` throws away all type information—the caller gets `any` back with zero autocomplete or compile-time safety. A generic `<T>` captures the caller’s concrete type at the call site and preserves it through to the return type, catching mismatches while remaining reusable."
        },
        {
          "targetFirms": "Stripe / Vercel",
          "question": "What does a generic constraint like `<T extends { id: string }>` accomplish?",
          "whatInterviewerExpects": "Explaining upper-bound constraints so the generic function can safely read `.id` while still accepting any richer subtype.",
          "trapToAvoid": "Confusing `extends` with class inheritance only.",
          "modelAnswer": "`T extends { id: string }` restricts `T` to types that at least contain a string `id` property. Inside the function you can safely access `item.id`, while callers can pass full `Order` or `User` objects and retain their full type on return."
        }
      ],
      "interviewQuestion": {
        "targetFirms": "Microsoft / Google / Atlassian",
        "question": "What is the advantage of using a generic `<T>(item: T) => T` over `(item: any) => any` in TypeScript?",
        "whatInterviewerExpects": "Understanding that `any` disables type checking and destroys return type inference, whereas `<T>` captures and preserves the exact caller type.",
        "trapToAvoid": "Saying `<T>` and `any` behave identically.",
        "modelAnswer": "Using `any` throws away all type information—the caller gets `any` back with zero autocomplete or compile-time safety. A generic `<T>` captures the caller’s concrete type at the call site and preserves it through to the return type, catching mismatches while remaining reusable."
      },
      "problemStatement": "<p>Implement <code>buildTypedEnvelope(items, page, pageSize, label)</code> simulating a generic <code>PaginatedEnvelope&lt;T&gt;</code> factory.</p>\n      <ul>\n        <li>Clamp <code>page</code> to at least <code>1</code> and <code>pageSize</code> to at least <code>1</code>.</li>\n        <li><code>totalItems = items.length</code>.</li>\n        <li><code>totalPages = totalItems === 0 ? 0 : Math.ceil(totalItems / safePageSize)</code>.</li>\n        <li><code>hasNext = safePage &lt; totalPages</code> and <code>hasPrev = safePage &gt; 1 && totalPages &gt; 0</code>.</li>\n        <li>Slice <code>data</code> for the requested page (1-indexed: page 1 starts at index <code>0</code>).</li>\n      </ul>\n      <p>Return <code>{ ok: true, meta: { label, page: safePage, pageSize: safePageSize, totalItems, totalPages, hasNext, hasPrev }, data }</code>.</p>",
      "functionName": "buildTypedEnvelope",
      "starterCode": "/**\n * Generic-style paginated API envelope builder for any array of items T[].\n * @template T\n * @param {T[]} items\n * @param {number} page\n * @param {number} pageSize\n * @param {string} label\n * @returns {{ ok: boolean, meta: Object, data: T[] }}\n */\nfunction buildTypedEnvelope(items, page, pageSize, label) {\n  // Implement here\n}",
      "referenceSolution": "function buildTypedEnvelope(items, page, pageSize, label) {\n  const safePage = Math.max(1, page);\n  const safePageSize = Math.max(1, pageSize);\n  const totalItems = items.length;\n  const totalPages = totalItems === 0 ? 0 : Math.ceil(totalItems / safePageSize);\n  const start = (safePage - 1) * safePageSize;\n  const data = items.slice(start, start + safePageSize);\n\n  return {\n    ok: true,\n    meta: {\n      label,\n      page: safePage,\n      pageSize: safePageSize,\n      totalItems,\n      totalPages,\n      hasNext: safePage < totalPages,\n      hasPrev: safePage > 1 && totalPages > 0\n    },\n    data\n  };\n}",
      "hints": [
        "Calculate start index as (safePage - 1) * safePageSize and use items.slice(start, start + safePageSize).",
        "Watch out for totalItems === 0: totalPages should be 0, hasNext false, and hasPrev false even if page > 1."
      ],
      "tests": [
        {
          "description": "Paginates middle page of object items with accurate metadata",
          "input": [
            [
              {
                "id": 1
              },
              {
                "id": 2
              },
              {
                "id": 3
              },
              {
                "id": 4
              },
              {
                "id": 5
              }
            ],
            2,
            2,
            "orders"
          ],
          "expected": {
            "ok": true,
            "meta": {
              "label": "orders",
              "page": 2,
              "pageSize": 2,
              "totalItems": 5,
              "totalPages": 3,
              "hasNext": true,
              "hasPrev": true
            },
            "data": [
              {
                "id": 3
              },
              {
                "id": 4
              }
            ]
          }
        },
        {
          "description": "Handles last partial page cleanly",
          "input": [
            [
              "A",
              "B",
              "C"
            ],
            2,
            2,
            "tickers"
          ],
          "expected": {
            "ok": true,
            "meta": {
              "label": "tickers",
              "page": 2,
              "pageSize": 2,
              "totalItems": 3,
              "totalPages": 2,
              "hasNext": false,
              "hasPrev": true
            },
            "data": [
              "C"
            ]
          }
        },
        {
          "description": "Handles empty list and out-of-range page safely",
          "input": [
            [],
            3,
            5,
            "alerts"
          ],
          "expected": {
            "ok": true,
            "meta": {
              "label": "alerts",
              "page": 3,
              "pageSize": 5,
              "totalItems": 0,
              "totalPages": 0,
              "hasNext": false,
              "hasPrev": false
            },
            "data": []
          }
        }
      ]
    },
    {
      "id": "found-17",
      "title": "Record<K, V> & Map O(1) Lookup Indexing",
      "tier": "Tier 2: Async JavaScript & TypeScript Essentials",
      "difficulty": "Beginner",
      "xp": 125,
      "beginnerGuide": "<h3>Why Linear Array Searches Destroy Performance</h3>\n      <p>Suppose you have 5,000 live quotes in an array and 2,000 orders in your table. If for every order you run <code>quotes.find(q => q.symbol === order.symbol)</code>, you perform up to <code>2,000 × 5,000 = 10,000,000</code> comparisons! That freezes the UI.</p>\n      <h4>What Breaks in Real Apps Without Dictionary Indexing</h4>\n      <ul>\n        <li><strong>O(N × M) UI Lag:</strong> Nested <code>.find()</code> loops inside <code>.map()</code> grind dashboards to a halt as data grows.</li>\n        <li><strong>Prototype Key Collisions:</strong> Looking up user-supplied keys like <code>\"constructor\"</code> or <code>\"toString\"</code> on a plain object <code>{}</code> can accidentally hit inherited <code>Object.prototype</code> methods unless you check <code>Object.hasOwn</code> or use a <code>Map</code>!</li>\n      </ul>\n      <h4>Step-by-Step Mental Model</h4>\n      <ol>\n        <li><strong>Build Index Once (O(N)):</strong> Walk the array once and file items into buckets keyed by <code>symbol</code> (like TypeScript's <code>Record&lt;string, Order[]&gt;</code> or <code>new Map()</code>).</li>\n        <li><strong>Lookup in O(1):</strong> Every subsequent lookup jumps straight to <code>bySymbol[symbol]</code> in constant time!</li>\n      </ol>",
      "conceptExplanation": "<p>Indexing arrays into a dictionary (<code>Record&lt;K, V&gt;</code> or ES6 <code>Map</code>) converts repeated <code>O(N)</code> scans into instant <code>O(1)</code> lookups.</p>\n      <ul>\n        <li><code>Record&lt;string, T&gt;</code> is JSON-serializable and great for plain dictionaries (guard against prototype keys with <code>Object.prototype.hasOwnProperty.call</code>).</li>\n        <li><code>Map</code> supports non-string keys, preserves insertion order reliably, has <code>.size</code>, and avoids prototype collisions completely.</li>\n      </ul>",
      "mendixComparison": {
        "inMendix": "Mendix Developers often run \"Find in List\" inside a Loop—which secretly performs an O(N^2) nested scan in memory unless backed by an indexed database Retrieve.",
        "inFullStack": "In TypeScript/Node/React, you eliminate O(N^2) \"Find in List\" loops by pre-indexing the list into a <code>Map</code> or <code>Record&lt;K, V&gt;</code> once in O(N) time.",
        "mentalBridge": "Think of indexing into a <code>Map</code> / <code>Record</code> as creating an in-memory database primary-key index before your loop starts."
      },
      "mendixRosetta": {
        "title": "Mendix Equivalent: Avoiding Nested \"List Operation -> Find\" Inside Loops",
        "explanation": "Pre-indexing a list into a Record/Map turns Mendix-style repeated List Find scans into instant O(1) dictionary lookups."
      },
      "realtimeExample": {
        "title": "NexusTrade: O(1) Symbol Lookup Index for Portfolio Valuation",
        "scenario": "Instead of calling quotes.find() for every holding row, NexusTrade indexes quotes into a Map first and enriches holdings in linear O(N + M) time.",
        "code": "function attachLivePrices(holdings, quotes) {\n  const priceBySymbol = new Map();\n  for (const q of quotes) {\n    priceBySymbol.set(q.symbol, q.price);\n  }\n  return holdings.map((h) => ({\n    ...h,\n    marketPrice: priceBySymbol.get(h.symbol) ?? 0\n  }));\n}",
        "walkthrough": "Building <code>priceBySymbol</code> takes one pass over <code>quotes</code>, then every holding reads its live price in O(1) time."
      },
      "interviewQuestions": [
        {
          "targetFirms": "Google / Meta / Amazon",
          "question": "When should you prefer an ES6 `Map` over a plain JavaScript object `{}` (Record)?",
          "whatInterviewerExpects": "Non-string keys, zero prototype-pollution/collision risk (`__proto__`, `constructor`), built-in `.size`, and frequent additions/deletions.",
          "trapToAvoid": "Saying plain objects cannot store dynamic keys or that Maps are JSON-serializable directly.",
          "modelAnswer": "Prefer `Map` when keys are dynamic/untrusted user strings (avoiding prototype key collisions like `toString` or `__proto__`), when keys are objects/numbers rather than strings, when you need fast `.size`, or when adding/deleting keys frequently. Prefer plain objects (`Record<string, T>`) when you need direct `JSON.stringify` serialization or fixed static schemas."
        },
        {
          "targetFirms": "Uber / Razorpay",
          "question": "How does replacing `items.find(...)` inside a `.map(...)` loop with a pre-built `Map` change Big-O time complexity?",
          "whatInterviewerExpects": "Recognizing O(N * M) -> O(N + M) reduction.",
          "trapToAvoid": "Saying it changes O(N) to O(1) for the whole batch.",
          "modelAnswer": "A `.find()` inside `.map()` takes O(N * M) time. Pre-building a `Map` takes O(M) time, and then `.map()` performs N O(1) lookups—reducing total complexity from O(N * M) down to linear O(N + M) time."
        }
      ],
      "interviewQuestion": {
        "targetFirms": "Google / Meta / Amazon",
        "question": "When should you prefer an ES6 `Map` over a plain JavaScript object `{}` (Record)?",
        "whatInterviewerExpects": "Non-string keys, zero prototype-pollution/collision risk (`__proto__`, `constructor`), built-in `.size`, and frequent additions/deletions.",
        "trapToAvoid": "Saying plain objects cannot store dynamic keys or that Maps are JSON-serializable directly.",
        "modelAnswer": "Prefer `Map` when keys are dynamic/untrusted user strings (avoiding prototype key collisions like `toString` or `__proto__`), when keys are objects/numbers rather than strings, when you need fast `.size`, or when adding/deleting keys frequently. Prefer plain objects (`Record<string, T>`) when you need direct `JSON.stringify` serialization or fixed static schemas."
      },
      "problemStatement": "<p>Implement <code>indexOrdersBySymbol(orders)</code> using a <code>Map</code> internally to group orders by symbol safely, then emit a clean JSON-friendly summary.</p>\n      <p>Given <code>orders = [{ id, symbol, qty }]</code>:</p>\n      <ul>\n        <li>Use a <code>Map</code> to group order IDs per <code>symbol</code> (preserving input order) and sum total shares per symbol.</li>\n        <li>Return <code>{ totalSymbols, countsBySymbol, orderIdsBySymbol }</code>:\n          <ul>\n            <li><code>totalSymbols</code>: number of distinct symbols (<code>map.size</code>).</li>\n            <li><code>countsBySymbol</code>: plain object mapping <code>symbol -&gt; count of orders</code>.</li>\n            <li><code>orderIdsBySymbol</code>: plain object mapping <code>symbol -&gt; string[]</code> of order IDs.</li>\n          </ul>\n        </li>\n      </ul>",
      "functionName": "indexOrdersBySymbol",
      "starterCode": "/**\n * Indexes orders by symbol using Map to avoid O(N^2) scans and prototype collisions.\n * @param {Array<{id: string, symbol: string, qty: number}>} orders\n * @returns {{ totalSymbols: number, countsBySymbol: Object<string, number>, orderIdsBySymbol: Object<string, string[]> }}\n */\nfunction indexOrdersBySymbol(orders) {\n  // Implement here\n}",
      "referenceSolution": "function indexOrdersBySymbol(orders) {\n  const grouped = new Map();\n  for (let i = 0; i < orders.length; i++) {\n    const order = orders[i];\n    if (!grouped.has(order.symbol)) {\n      grouped.set(order.symbol, []);\n    }\n    grouped.get(order.symbol).push(order.id);\n  }\n\n  const countsBySymbol = {};\n  const orderIdsBySymbol = {};\n  grouped.forEach(function(ids, sym) {\n    countsBySymbol[sym] = ids.length;\n    orderIdsBySymbol[sym] = ids;\n  });\n\n  return {\n    totalSymbols: grouped.size,\n    countsBySymbol,\n    orderIdsBySymbol\n  };\n}",
      "hints": [
        "Use new Map() with grouped.has(sym), grouped.set(sym, []), and grouped.get(sym).push(order.id).",
        "Read totalSymbols directly from grouped.size and convert Map entries into plain objects for return."
      ],
      "tests": [
        {
          "description": "Groups multiple orders across symbols while preserving order",
          "input": [
            [
              {
                "id": "O1",
                "symbol": "AAPL",
                "qty": 10
              },
              {
                "id": "O2",
                "symbol": "MSFT",
                "qty": 5
              },
              {
                "id": "O3",
                "symbol": "AAPL",
                "qty": 2
              }
            ]
          ],
          "expected": {
            "totalSymbols": 2,
            "countsBySymbol": {
              "AAPL": 2,
              "MSFT": 1
            },
            "orderIdsBySymbol": {
              "AAPL": [
                "O1",
                "O3"
              ],
              "MSFT": [
                "O2"
              ]
            }
          }
        },
        {
          "description": "Safely indexes prototype-named keys via Map without crashing",
          "input": [
            [
              {
                "id": "O9",
                "symbol": "constructor",
                "qty": 1
              }
            ]
          ],
          "expected": {
            "totalSymbols": 1,
            "countsBySymbol": {
              "constructor": 1
            },
            "orderIdsBySymbol": {
              "constructor": [
                "O9"
              ]
            }
          }
        },
        {
          "description": "Handles empty orders array",
          "input": [
            []
          ],
          "expected": {
            "totalSymbols": 0,
            "countsBySymbol": {},
            "orderIdsBySymbol": {}
          }
        }
      ]
    },
    {
      "id": "found-18",
      "title": "Immutability vs. Mutation Bugs (Structural Sharing)",
      "tier": "Tier 2: Async JavaScript & TypeScript Essentials",
      "difficulty": "Beginner",
      "xp": 125,
      "beginnerGuide": "<h3>Why Mutation Breaks React &amp; State Managers</h3>\n      <p>Suppose you write <code>state.positions.push(newPos); setState(state);</code>. In React or Redux, <strong>nothing updates on screen</strong>! Why? Because <code>state</code> is still the exact same memory address—React sees <code>prevState === nextState</code> is <code>true</code> and skips re-rendering.</p>\n      <h4>What Breaks in Real Apps When You Mutate State</h4>\n      <ul>\n        <li><strong>Stale UI &amp; Ghost Edits:</strong> Mutating a shared array or object silently corrupts undo history, memoized selectors, and parent component props.</li>\n        <li><strong>Strict-Mode Crashes:</strong> Frozen or read-only state (<code>Object.freeze</code>) throws a <code>TypeError</code> in strict mode if you try <code>array.push()</code> or <code>obj.cash = ...</code>!</li>\n      </ul>\n      <h4>Step-by-Step Mental Model</h4>\n      <ol>\n        <li><strong>Never Mutate Inputs:</strong> Treat incoming state as read-only (as if frozen).</li>\n        <li><strong>Copy Only Changed Branches (Structural Sharing):</strong> Use <code>{ ...state, positions: ... }</code> and <code>.map()</code> / <code>.filter()</code> / <code>[...arr, item]</code> to create new references along the updated path while reusing untouched sub-objects.</li>\n      </ol>",
      "conceptExplanation": "<p><strong>Immutable updates</strong> produce a new state object whenever data changes, leaving previous snapshots untouched.</p>\n      <ul>\n        <li>Use <code>[...arr, item]</code> instead of <code>arr.push(item)</code>.</li>\n        <li>Use <code>arr.filter(...)</code> instead of <code>arr.splice(...)</code>.</li>\n        <li>Use <code>arr.map(x => match ? { ...x, ... } : x)</code> to update one item cleanly without mutating the original object.</li>\n      </ul>",
      "mendixComparison": {
        "inMendix": "Mendix objects are mutable database/memory instances; refreshing a page uses explicit \"Refresh in Client\" flags rather than reference equality checks.",
        "inFullStack": "React, Zustand, and Redux rely on reference equality (<code>prev === next</code>) for speed: changing data MUST produce a new top-level object reference without mutating the old one.",
        "mentalBridge": "Instead of erasing and rewriting a paper ledger line (mutation), immutable state appends a clean updated page copy (structural sharing) so React instantly spots the difference."
      },
      "mendixRosetta": {
        "title": "Mendix Equivalent: Client Refresh Flag vs. Reference-Equality Immutability",
        "explanation": "Mendix tells the UI to redraw via \"Refresh in Client\". React detects changes automatically by comparing object references—which only works if updates are immutable."
      },
      "realtimeExample": {
        "title": "NexusTrade: Immutable Position Qty Update",
        "scenario": "Updating a single ticker position inside a frozen portfolio state without mutating the original array or position object.",
        "code": "function incrementPosition(portfolio, symbol, deltaShares) {\n  return {\n    ...portfolio,\n    positions: portfolio.positions.map((pos) =>\n      pos.symbol === symbol\n        ? { ...pos, shares: pos.shares + deltaShares }\n        : pos\n    )\n  };\n}",
        "walkthrough": "Untouched position objects keep their original references (structural sharing), while the modified position and <code>positions</code> array and outer <code>portfolio</code> get fresh references."
      },
      "interviewQuestions": [
        {
          "targetFirms": "Meta / Vercel / Airbnb",
          "question": "Why does React fail to re-render when you call `items.push(newItem); setItems(items);`?",
          "whatInterviewerExpects": "Explaining `Object.is(prevState, nextState)` bailout in React hooks.",
          "trapToAvoid": "Saying `.push()` is asynchronous.",
          "modelAnswer": "React checks state updates with `Object.is(prev, next)`. Because `.push()` mutates the existing array in place and returns the same array reference, `Object.is(items, items)` is `true`, so React assumes nothing changed and bails out without re-rendering. Always pass a new array `[...items, newItem]`."
        },
        {
          "targetFirms": "Stripe / Atlassian",
          "question": "What is \"structural sharing\" and why is it better than `JSON.parse(JSON.stringify(state))` for every update?",
          "whatInterviewerExpects": "Understanding O(depth) reference reuse vs O(total nodes) full deep-clone cost and preserving memoized child props.",
          "trapToAvoid": "Claiming deep-cloning the entire tree on every keystroke is good practice.",
          "modelAnswer": "Structural sharing copies only the objects along the changed path and reuses unchanged subtrees by reference. Deep-cloning the whole tree on every update wastes CPU/memory AND breaks `React.memo` on untouched children because every nested object gets a brand-new reference."
        }
      ],
      "interviewQuestion": {
        "targetFirms": "Meta / Vercel / Airbnb",
        "question": "Why does React fail to re-render when you call `items.push(newItem); setItems(items);`?",
        "whatInterviewerExpects": "Explaining `Object.is(prevState, nextState)` bailout in React hooks.",
        "trapToAvoid": "Saying `.push()` is asynchronous.",
        "modelAnswer": "React checks state updates with `Object.is(prev, next)`. Because `.push()` mutates the existing array in place and returns the same array reference, `Object.is(items, items)` is `true`, so React assumes nothing changed and bails out without re-rendering. Always pass a new array `[...items, newItem]`."
      },
      "problemStatement": "<p>Implement <code>applyImmutablePortfolioUpdate(state, actions)</code> to apply a sequence of actions without ever mutating <code>state</code> or any nested object/array inside it.</p>\n      <p><code>state</code> has <code>{ cash: number, positions: Array&lt;{ symbol: string, shares: number }&gt; }</code>. Supported actions:</p>\n      <ul>\n        <li><code>{ type: 'ADD_CASH', amount: number }</code>: adds <code>amount</code> to <code>cash</code>.</li>\n        <li><code>{ type: 'UPSERT_POSITION', symbol: string, sharesDelta: number }</code>: if <code>symbol</code> exists, adds <code>sharesDelta</code> (remove position if resulting <code>shares &lt;= 0</code>); if not and <code>sharesDelta &gt; 0</code>, appends <code>{ symbol, shares: sharesDelta }</code>.</li>\n        <li><code>{ type: 'REMOVE_POSITION', symbol: string }</code>: removes the matching symbol from <code>positions</code>.</li>\n      </ul>\n      <p>Return <code>{ nextState, appliedCount }</code> (where <code>appliedCount</code> counts valid recognized actions applied).</p>",
      "functionName": "applyImmutablePortfolioUpdate",
      "starterCode": "/**\n * Applies portfolio actions immutably using structural sharing.\n * @param {{ cash: number, positions: Array<{symbol: string, shares: number}> }} state\n * @param {Array<Object>} actions\n * @returns {{ nextState: Object, appliedCount: number }}\n */\nfunction applyImmutablePortfolioUpdate(state, actions) {\n  // Implement here\n}",
      "referenceSolution": "function applyImmutablePortfolioUpdate(state, actions) {\n  let nextState = {\n    cash: state.cash,\n    positions: state.positions.map(function(p) { return { ...p }; })\n  };\n  let appliedCount = 0;\n\n  for (let i = 0; i < actions.length; i++) {\n    const act = actions[i];\n    if (act.type === 'ADD_CASH') {\n      nextState = {\n        ...nextState,\n        cash: Number((nextState.cash + act.amount).toFixed(2))\n      };\n      appliedCount += 1;\n    } else if (act.type === 'UPSERT_POSITION') {\n      const exists = nextState.positions.some(function(p) { return p.symbol === act.symbol; });\n      let nextPositions;\n      if (exists) {\n        nextPositions = nextState.positions\n          .map(function(p) {\n            return p.symbol === act.symbol ? { ...p, shares: p.shares + act.sharesDelta } : p;\n          })\n          .filter(function(p) { return p.shares > 0; });\n      } else if (act.sharesDelta > 0) {\n        nextPositions = [...nextState.positions, { symbol: act.symbol, shares: act.sharesDelta }];\n      } else {\n        nextPositions = nextState.positions;\n      }\n      nextState = { ...nextState, positions: nextPositions };\n      appliedCount += 1;\n    } else if (act.type === 'REMOVE_POSITION') {\n      nextState = {\n        ...nextState,\n        positions: nextState.positions.filter(function(p) { return p.symbol !== act.symbol; })\n      };\n      appliedCount += 1;\n    }\n  }\n\n  return { nextState, appliedCount };\n}",
      "hints": [
        "Never call .push() or modify p.shares directly on input objects; always build new objects/arrays.",
        "In UPSERT_POSITION, map to update existing shares and .filter(p => p.shares > 0) to prune closed positions."
      ],
      "tests": [
        {
          "description": "Applies cash, upsert, and removal actions cleanly without mutating inputs",
          "input": [
            {
              "cash": 1000,
              "positions": [
                {
                  "symbol": "AAPL",
                  "shares": 10
                }
              ]
            },
            [
              {
                "type": "ADD_CASH",
                "amount": 500
              },
              {
                "type": "UPSERT_POSITION",
                "symbol": "AAPL",
                "sharesDelta": 5
              },
              {
                "type": "UPSERT_POSITION",
                "symbol": "MSFT",
                "sharesDelta": 3
              },
              {
                "type": "REMOVE_POSITION",
                "symbol": "MSFT"
              }
            ]
          ],
          "expected": {
            "nextState": {
              "cash": 1500,
              "positions": [
                {
                  "symbol": "AAPL",
                  "shares": 15
                }
              ]
            },
            "appliedCount": 4
          }
        },
        {
          "description": "Removes position automatically when sharesDelta drops shares to 0 or below",
          "input": [
            {
              "cash": 200,
              "positions": [
                {
                  "symbol": "NVDA",
                  "shares": 4
                }
              ]
            },
            [
              {
                "type": "UPSERT_POSITION",
                "symbol": "NVDA",
                "sharesDelta": -4
              }
            ]
          ],
          "expected": {
            "nextState": {
              "cash": 200,
              "positions": []
            },
            "appliedCount": 1
          }
        },
        {
          "description": "Ignores unknown actions cleanly",
          "input": [
            {
              "cash": 50,
              "positions": []
            },
            [
              {
                "type": "UNKNOWN_OP"
              }
            ]
          ],
          "expected": {
            "nextState": {
              "cash": 50,
              "positions": []
            },
            "appliedCount": 0
          }
        }
      ]
    },
    {
      "id": "found-19",
      "title": "Pure Functions & Deterministic Calculations",
      "tier": "Tier 2: Async JavaScript & TypeScript Essentials",
      "difficulty": "Beginner",
      "xp": 125,
      "beginnerGuide": "<h3>What Makes a Function \"Pure\"</h3>\n      <p>A <strong>pure function</strong> follows two golden rules: (1) given the same inputs, it <em>always</em> returns the exact same output, and (2) it causes <em>zero side effects</em> (it does not mutate arguments, read global variables, call <code>Date.now()</code>, or write to a database).</p>\n      <h4>What Breaks in Real Apps with Impure Business Logic</h4>\n      <ul>\n        <li><strong>Flaky Un-testable Bugs:</strong> A fee function that reads <code>globalDiscount</code> or <code>new Date()</code> directly passes on Tuesday and fails on Friday—and breaks unit tests!</li>\n        <li><strong>Hidden Side Effects:</strong> Sorting or modifying an input array inside a calculation helper silently scrambles the caller's UI table.</li>\n      </ul>\n      <h4>Step-by-Step Mental Model</h4>\n      <ol>\n        <li><strong>Explicit Inputs Only:</strong> Pass every dependency (like <code>feeSchedule</code> or <code>timestamp</code>) as an argument rather than reading globals.</li>\n        <li><strong>Zero Mutations &amp; Zero I/O:</strong> Return a new result value; keep logging/DB writes at the outer boundary.</li>\n      </ol>",
      "conceptExplanation": "<p><strong>Pure functions</strong> are deterministic and side-effect-free: same inputs always yield identical outputs without altering external state.</p>\n      <ul>\n        <li>Easy to unit test (no mocking clocks, globals, or databases needed).</li>\n        <li>Safe to memoize, parallelize, and call repeatedly inside React render functions.</li>\n      </ul>",
      "mendixComparison": {
        "inMendix": "Mendix Microflows distinguish pure calculation sub-microflows (no Commit, no Change on persistent entities, no REST calls) from side-effecting orchestration microflows.",
        "inFullStack": "React components, Redux reducers, and domain calculators must be pure functions so React can safely re-run or cancel renders in Concurrent Mode without corrupting data.",
        "mentalBridge": "A pure function is like a read-only Mendix Sub-Microflow that takes parameters, performs math, and returns a value without touching the database or session."
      },
      "mendixRosetta": {
        "title": "Mendix Equivalent: Side-Effect-Free Calculation Microflow",
        "explanation": "Separating pure math functions from side-effecting I/O (API calls, DB writes) is the foundation of testable full-stack architecture."
      },
      "realtimeExample": {
        "title": "NexusTrade: Deterministic Tiered Commission Calculator",
        "scenario": "Passing feeSchedule explicitly into calculatePureTradeFee lets QA test VIP vs Standard fees deterministically with zero global config mocks.",
        "code": "function calculateTradeCommission(order, feeSchedule) {\n  const gross = Number((order.qty * order.price).toFixed(2));\n  const rateBps = feeSchedule[order.tier] ?? feeSchedule.STANDARD;\n  const fee = Number(Math.max(feeSchedule.minFee, (gross * rateBps) / 10000).toFixed(2));\n  return { gross, fee, totalCost: Number((gross + fee).toFixed(2)) };\n}",
        "walkthrough": "No global state, no <code>Date.now()</code>, no mutation of <code>order</code> or <code>feeSchedule</code>—100% reproducible everywhere."
      },
      "interviewQuestions": [
        {
          "targetFirms": "Meta / Google / Stripe",
          "question": "Why does React require component render functions and state updaters to be pure?",
          "whatInterviewerExpects": "Understanding StrictMode double-invocation in development and React 18 Concurrent Mode interruptible/restarted renders.",
          "trapToAvoid": "Saying React only calls render once per state change.",
          "modelAnswer": "In React 18 Concurrent Mode, React may start rendering, pause for urgent user input, discard the in-progress render, and restart it later—and StrictMode intentionally double-invokes render/updater functions in dev. Impure side effects (like mutating a variable or firing analytics inside render) would execute multiple times or leave corrupted state."
        },
        {
          "targetFirms": "Amazon / Atlassian",
          "question": "Is `function addTag(tags, tag) { tags.sort(); return [...tags, tag]; }` a pure function? Why or why not?",
          "whatInterviewerExpects": "Spotting that `Array.prototype.sort()` mutates the input `tags` array in place!",
          "trapToAvoid": "Focusing only on the `return [...tags, tag]` line and missing `.sort()` mutation.",
          "modelAnswer": "No! `Array.prototype.sort()` mutates the caller’s `tags` array in place—a side effect. To keep it pure, clone first (`[...tags].sort()`) or use ES2023 `tags.toSorted()`."
        }
      ],
      "interviewQuestion": {
        "targetFirms": "Meta / Google / Stripe",
        "question": "Why does React require component render functions and state updaters to be pure?",
        "whatInterviewerExpects": "Understanding StrictMode double-invocation in development and React 18 Concurrent Mode interruptible/restarted renders.",
        "trapToAvoid": "Saying React only calls render once per state change.",
        "modelAnswer": "In React 18 Concurrent Mode, React may start rendering, pause for urgent user input, discard the in-progress render, and restart it later—and StrictMode intentionally double-invokes render/updater functions in dev. Impure side effects (like mutating a variable or firing analytics inside render) would execute multiple times or leave corrupted state."
      },
      "problemStatement": "<p>Implement <code>calculatePureTradeFee(trade, feeSchedule)</code> as a strictly pure function.</p>\n      <ul>\n        <li><code>trade = { side: 'BUY'|'SELL', qty: number, price: number, tier: string }</code></li>\n        <li><code>feeSchedule = { bpsByTier: Object&lt;string, number&gt;, defaultBps: number, minFeeUsd: number }</code></li>\n        <li>Determine <code>appliedBps = feeSchedule.bpsByTier[trade.tier] !== undefined ? feeSchedule.bpsByTier[trade.tier] : feeSchedule.defaultBps</code>.</li>\n        <li>Compute <code>grossAmount = Number((trade.qty * trade.price).toFixed(2))</code>.</li>\n        <li>Compute raw fee <code>(grossAmount * appliedBps) / 10000</code>, enforce floor <code>Math.max(feeSchedule.minFeeUsd, rawFee)</code>, and round to 2 decimals as <code>feeAmount</code>.</li>\n        <li>For <code>'BUY'</code>, <code>netAmount = Number((grossAmount + feeAmount).toFixed(2))</code> (total cash paid). For <code>'SELL'</code>, <code>netAmount = Number((grossAmount - feeAmount).toFixed(2))</code> (proceeds received).</li>\n      </ul>\n      <p>Return <code>{ grossAmount, feeAmount, netAmount, appliedBps }</code> without mutating either input.</p>",
      "functionName": "calculatePureTradeFee",
      "starterCode": "/**\n * Pure deterministic trade fee and net settlement calculator.\n * @param {{side: 'BUY'|'SELL', qty: number, price: number, tier: string}} trade\n * @param {{bpsByTier: Object<string, number>, defaultBps: number, minFeeUsd: number}} feeSchedule\n * @returns {{ grossAmount: number, feeAmount: number, netAmount: number, appliedBps: number }}\n */\nfunction calculatePureTradeFee(trade, feeSchedule) {\n  // Implement here\n}",
      "referenceSolution": "function calculatePureTradeFee(trade, feeSchedule) {\n  const bpsMap = feeSchedule.bpsByTier || {};\n  const appliedBps = Object.prototype.hasOwnProperty.call(bpsMap, trade.tier)\n    ? bpsMap[trade.tier]\n    : feeSchedule.defaultBps;\n\n  const grossAmount = Number((trade.qty * trade.price).toFixed(2));\n  const rawFee = (grossAmount * appliedBps) / 10000;\n  const feeAmount = Number(Math.max(feeSchedule.minFeeUsd, rawFee).toFixed(2));\n  const netAmount = trade.side === 'BUY'\n    ? Number((grossAmount + feeAmount).toFixed(2))\n    : Number((grossAmount - feeAmount).toFixed(2));\n\n  return { grossAmount, feeAmount, netAmount, appliedBps };\n}",
      "hints": [
        "Use Object.prototype.hasOwnProperty.call(bpsMap, trade.tier) so a 0 bps VIP tier is not mistaken for missing!",
        "BUY adds feeAmount to grossAmount; SELL subtracts feeAmount from grossAmount."
      ],
      "tests": [
        {
          "description": "Calculates BUY net settlement with zero-fee VIP tier and minFee floor",
          "input": [
            {
              "side": "BUY",
              "qty": 10,
              "price": 150,
              "tier": "VIP"
            },
            {
              "bpsByTier": {
                "VIP": 0,
                "PRO": 5
              },
              "defaultBps": 15,
              "minFeeUsd": 1.5
            }
          ],
          "expected": {
            "grossAmount": 1500,
            "feeAmount": 1.5,
            "netAmount": 1501.5,
            "appliedBps": 0
          }
        },
        {
          "description": "Calculates SELL proceeds using percentage fee above minimum",
          "input": [
            {
              "side": "SELL",
              "qty": 100,
              "price": 200,
              "tier": "PRO"
            },
            {
              "bpsByTier": {
                "VIP": 0,
                "PRO": 10
              },
              "defaultBps": 20,
              "minFeeUsd": 2
            }
          ],
          "expected": {
            "grossAmount": 20000,
            "feeAmount": 20,
            "netAmount": 19980,
            "appliedBps": 10
          }
        },
        {
          "description": "Falls back to defaultBps for unknown account tier",
          "input": [
            {
              "side": "BUY",
              "qty": 5,
              "price": 100,
              "tier": "GUEST"
            },
            {
              "bpsByTier": {
                "PRO": 5
              },
              "defaultBps": 25,
              "minFeeUsd": 0
            }
          ],
          "expected": {
            "grossAmount": 500,
            "feeAmount": 1.25,
            "netAmount": 501.25,
            "appliedBps": 25
          }
        }
      ]
    },
    {
      "id": "found-20",
      "title": "Optional Chaining (?.) & Nullish Coalescing (??)",
      "tier": "Tier 2: Async JavaScript & TypeScript Essentials",
      "difficulty": "Beginner",
      "xp": 125,
      "beginnerGuide": "<h3>Why <code>||</code> Causes Silent Bugs on Zero and False</h3>\n      <p>For years, JavaScript developers wrote <code>const slippage = settings.slippageBps || 25</code> to set defaults. But what happens when an institutional trader intentionally configures <strong><code>slippageBps: 0</code></strong> (zero tolerance)? Because <code>0</code> is <em>falsy</em> in JavaScript, <code>0 || 25</code> silently overwrites their <code>0</code> with <code>25</code>!</p>\n      <h4>What Breaks in Real Apps Without <code>?.</code> and <code>??</code></h4>\n      <ul>\n        <li><strong>Crash on Missing Nested Object:</strong> Reading <code>user.profile.settings.theme</code> crashes with <code>TypeError</code> if <code>profile</code> or <code>settings</code> is <code>null</code>/<code>undefined</code>.</li>\n        <li><strong>Broken Zero / False / Empty String Configs:</strong> Using <code>||</code> overwrites valid <code>0</code>, <code>false</code>, and <code>\"\"</code> values!</li>\n      </ul>\n      <h4>Step-by-Step Mental Model</h4>\n      <ol>\n        <li><strong>Optional Chaining (<code>?.</code>):</strong> Safely short-circuits to <code>undefined</code> if the left side is <code>null</code> or <code>undefined</code>, instead of throwing.</li>\n        <li><strong>Nullish Coalescing (<code>??</code>):</strong> Falls back to the right-hand default <strong>ONLY</strong> when the left side is <code>null</code> or <code>undefined</code>—preserving <code>0</code>, <code>false</code>, and <code>\"\"</code>!</li>\n      </ol>",
      "conceptExplanation": "<p>ES2020 introduced two essential safety operators for sparse data:</p>\n      <ul>\n        <li><strong>Optional Chaining (<code>obj?.a?.b</code>):</strong> Returns <code>undefined</code> cleanly if any intermediate segment is <code>null</code> or <code>undefined</code>.</li>\n        <li><strong>Nullish Coalescing (<code>val ?? fallback</code>):</strong> Only triggers <code>fallback</code> on <code>null</code> or <code>undefined</code>—unlike <code>||</code>, which triggers on all falsy values (<code>0</code>, <code>false</code>, <code>''</code>, <code>NaN</code>).</li>\n      </ul>",
      "mendixComparison": {
        "inMendix": "In Mendix expressions, you guard against empty associations using <code>if $User/User_Settings != empty then $User/User_Settings/Theme else 'light'</code>.",
        "inFullStack": "In modern JavaScript/TypeScript, <code>user?.settings?.theme ?? 'light'</code> writes that entire null-safe association traversal + fallback in 35 characters.",
        "mentalBridge": "<code>?.</code> is Mendix's <code>!= empty</code> guard on an association path, and <code>??</code> is the <code>else default</code> branch that respects valid <code>0</code> and <code>false</code> values."
      },
      "mendixRosetta": {
        "title": "Mendix Equivalent: Empty Association Guard (!= empty) + Default Fallback",
        "explanation": "Where Mendix requires verbose if-empty checks along association paths, ?. and ?? express safe traversal and null-only defaults cleanly."
      },
      "realtimeExample": {
        "title": "NexusTrade: Preserving 0-Slippage & Muted Alert Preferences",
        "scenario": "Reading trader preferences where 0 slippage bps and alertsEnabled: false are valid deliberate user settings.",
        "code": "function readTraderSettings(user) {\n  return {\n    theme: user?.preferences?.theme ?? 'dark',\n    slippageBps: user?.preferences?.slippageBps ?? 15, // keeps 0!\n    alertsEnabled: user?.preferences?.alertsEnabled ?? true // keeps false!\n  };\n}",
        "walkthrough": "If <code>user</code> is <code>null</code>, every <code>?.</code> yields <code>undefined</code> and <code>??</code> applies defaults. If <code>slippageBps</code> is <code>0</code>, <code>??</code> preserves <code>0</code>."
      },
      "interviewQuestions": [
        {
          "targetFirms": "Amazon / Flipkart / Swiggy",
          "question": "Explain the exact behavioral difference between `a || b` and `a ?? b` with examples.",
          "whatInterviewerExpects": "Listing all falsy values (`false`, `0`, `-0`, `0n`, `\"\"`, `null`, `undefined`, `NaN`) for `||` vs strictly nullish (`null`, `undefined`) for `??`.",
          "trapToAvoid": "Saying `??` treats empty string `\"\"` or `0` as missing.",
          "modelAnswer": "Logical OR (`||`) falls back whenever the left operand is any falsy value (`false`, `0`, `\"\"`, `NaN`, `null`, `undefined`). Nullish coalescing (`??`) falls back ONLY when the left operand is strictly `null` or `undefined`. Thus `0 ?? 10` evaluates to `0`, and `false ?? true` evaluates to `false`."
        },
        {
          "targetFirms": "Microsoft / Uber",
          "question": "Can you use optional chaining on a function call or array index, such as `onTick?.()` or `items?.[0]`?",
          "whatInterviewerExpects": "Knowing all three forms of optional chaining: `obj?.prop`, `arr?.[index]`, and `fn?.(args)`.",
          "trapToAvoid": "Thinking `?.` only works with dot property access.",
          "modelAnswer": "Yes! JavaScript supports `obj?.prop`, `arr?.[0]` for dynamic keys/indices, and `callback?.(arg)` for optional callbacks—returning `undefined` cleanly without throwing if the target is null or undefined."
        }
      ],
      "interviewQuestion": {
        "targetFirms": "Amazon / Flipkart / Swiggy",
        "question": "Explain the exact behavioral difference between `a || b` and `a ?? b` with examples.",
        "whatInterviewerExpects": "Listing all falsy values (`false`, `0`, `-0`, `0n`, `\"\"`, `null`, `undefined`, `NaN`) for `||` vs strictly nullish (`null`, `undefined`) for `??`.",
        "trapToAvoid": "Saying `??` treats empty string `\"\"` or `0` as missing.",
        "modelAnswer": "Logical OR (`||`) falls back whenever the left operand is any falsy value (`false`, `0`, `\"\"`, `NaN`, `null`, `undefined`). Nullish coalescing (`??`) falls back ONLY when the left operand is strictly `null` or `undefined`. Thus `0 ?? 10` evaluates to `0`, and `false ?? true` evaluates to `false`."
      },
      "problemStatement": "<p>Implement <code>extractUserPreferences(profile)</code> using optional chaining (<code>?.</code>) and nullish coalescing (<code>??</code>).</p>\n      <p>Given a possibly null/sparse <code>profile</code> with nested <code>settings</code> and <code>limits</code>:</p>\n      <ul>\n        <li><code>theme</code>: <code>profile?.settings?.theme ?? 'dark'</code> (note: empty string <code>''</code> should be preserved if explicitly set, only null/undefined fall back)</li>\n        <li><code>slippageBps</code>: <code>profile?.settings?.slippageBps ?? 25</code> (must preserve <code>0</code>!)</li>\n        <li><code>alertsEnabled</code>: <code>profile?.settings?.alertsEnabled ?? true</code> (must preserve <code>false</code>!)</li>\n        <li><code>primaryDesk</code>: <code>profile?.desks?.[0] ?? 'RETAIL'</code></li>\n        <li><code>maxOrderUsd</code>: <code>profile?.limits?.maxOrderUsd ?? 10000</code> (must preserve <code>0</code>!)</li>\n      </ul>\n      <p>Return <code>{ theme, slippageBps, alertsEnabled, primaryDesk, maxOrderUsd }</code>.</p>",
      "functionName": "extractUserPreferences",
      "starterCode": "/**\n * Safely reads nested preferences using ?. and ?? without clobbering 0 or false.\n * @param {Object|null|undefined} profile\n * @returns {{ theme: string, slippageBps: number, alertsEnabled: boolean, primaryDesk: string, maxOrderUsd: number }}\n */\nfunction extractUserPreferences(profile) {\n  // Implement here\n}",
      "referenceSolution": "function extractUserPreferences(profile) {\n  const theme = profile?.settings?.theme ?? 'dark';\n  const slippageBps = profile?.settings?.slippageBps ?? 25;\n  const alertsEnabled = profile?.settings?.alertsEnabled ?? true;\n  const primaryDesk = profile?.desks?.[0] ?? 'RETAIL';\n  const maxOrderUsd = profile?.limits?.maxOrderUsd ?? 10000;\n\n  return {\n    theme,\n    slippageBps,\n    alertsEnabled,\n    primaryDesk,\n    maxOrderUsd\n  };\n}",
      "hints": [
        "Use profile?.settings?.slippageBps ?? 25 rather than || 25 so 0 is never overwritten.",
        "Use profile?.desks?.[0] ?? \"RETAIL\" for null-safe array element access."
      ],
      "tests": [
        {
          "description": "Preserves deliberate 0, false, and empty string values",
          "input": [
            {
              "settings": {
                "theme": "",
                "slippageBps": 0,
                "alertsEnabled": false
              },
              "desks": [
                "INSTITUTIONAL",
                "OPTIONS"
              ],
              "limits": {
                "maxOrderUsd": 0
              }
            }
          ],
          "expected": {
            "theme": "",
            "slippageBps": 0,
            "alertsEnabled": false,
            "primaryDesk": "INSTITUTIONAL",
            "maxOrderUsd": 0
          }
        },
        {
          "description": "Applies defaults safely when profile is null",
          "input": [
            null
          ],
          "expected": {
            "theme": "dark",
            "slippageBps": 25,
            "alertsEnabled": true,
            "primaryDesk": "RETAIL",
            "maxOrderUsd": 10000
          }
        },
        {
          "description": "Falls back on explicit null nested fields",
          "input": [
            {
              "settings": {
                "theme": null
              },
              "desks": []
            }
          ],
          "expected": {
            "theme": "dark",
            "slippageBps": 25,
            "alertsEnabled": true,
            "primaryDesk": "RETAIL",
            "maxOrderUsd": 10000
          }
        }
      ]
    },
    {
      "id": "found-21",
      "title": "Semantic HTML5 Document Structure & Accessibility",
      "tier": "Tier 3: HTML5, Browser DOM & CSS Layout",
      "difficulty": "Beginner",
      "xp": 150,
      "beginnerGuide": "<h3>Why Semantic HTML5 Exists (\"Stop Using &lt;div&gt; for Everything!\")</h3>\n      <p>Visually, a <code>&lt;div onclick=\"...\"&gt;Buy&lt;/div&gt;</code> styled with CSS can look identical to a <code>&lt;button&gt;Buy&lt;/button&gt;</code>. So why do senior engineers insist on semantic tags like <code>&lt;header&gt;</code>, <code>&lt;nav&gt;</code>, <code>&lt;main&gt;</code>, <code>&lt;article&gt;</code>, <code>&lt;button&gt;</code>, and <code>&lt;footer&gt;</code>?</p>\n      <h4>What Breaks in Real Apps with \"Div Soup\"</h4>\n      <ul>\n        <li><strong>Broken Keyboard &amp; Screen-Reader Navigation:</strong> A <code>&lt;div&gt;</code> cannot be focused via Tab key and does not fire on Enter/Space! Screen readers skip right past clickable <code>&lt;div&gt;</code> elements unless you manually reinvent ARIA roles and keyboard handlers.</li>\n        <li><strong>Failing Accessibility &amp; SEO Audits:</strong> Enterprise banking and SaaS contracts legally require WCAG compliance (e.g., <code>&lt;img&gt;</code> must have <code>alt</code> text, and pages need a single <code>&lt;main&gt;</code> landmark).</li>\n      </ul>\n      <h4>Step-by-Step Mental Model</h4>\n      <ol>\n        <li><strong>Landmarks Describe Regions:</strong> Use <code>&lt;header&gt;</code>, <code>&lt;nav&gt;</code>, <code>&lt;main&gt;</code>, <code>&lt;section&gt;</code>, <code>&lt;article&gt;</code>, <code>&lt;aside&gt;</code>, and <code>&lt;footer&gt;</code> so assistive tech can jump straight to main content.</li>\n        <li><strong>Interactive = Native Tags:</strong> Use <code>&lt;button&gt;</code> for actions and <code>&lt;a href&gt;</code> for navigation—never clickable <code>&lt;div&gt;</code>s.</li>\n        <li><strong>Images Need <code>alt</code>:</strong> Every <code>&lt;img&gt;</code> requires an <code>alt</code> attribute (empty <code>\"\"</code> if decorative, descriptive text if meaningful).</li>\n      </ol>",
      "conceptExplanation": "<p><strong>Semantic HTML5</strong> uses tags that convey structural meaning rather than just visual layout.</p>\n      <ul>\n        <li><strong>Landmark elements:</strong> <code>header</code>, <code>nav</code>, <code>main</code>, <code>section</code>, <code>article</code>, <code>aside</code>, <code>footer</code>.</li>\n        <li><strong>Native interactive controls:</strong> <code>button</code> and <code>a</code> provide built-in keyboard focus, Enter/Space activation, and screen-reader roles.</li>\n        <li><strong>WCAG baseline checks:</strong> Every <code>img</code> needs an <code>alt</code> attribute, clickable elements shouldn't be plain <code>div</code>/<code>span</code> without an explicit <code>role</code>, and pages should have exactly one <code>main</code> landmark.</li>\n      </ul>",
      "mendixComparison": {
        "inMendix": "Mendix Page Templates and Atlas UI Widgets automatically generate wrapper containers, ARIA attributes, and native <code>&lt;button&gt;</code> tags behind the scenes.",
        "inFullStack": "In React/HTML5, you write the DOM tags directly—choosing <code>&lt;main&gt;</code>, <code>&lt;button&gt;</code>, and <code>&lt;label&gt;</code> yourself instead of generic <code>&lt;div&gt;</code> containers.",
        "mentalBridge": "Think of Semantic HTML5 tags like Mendix Atlas Layout placeholders (Header, Sidebar, Main Content) and native Action Buttons—picking the right tag gives you keyboard accessibility and SEO for free."
      },
      "mendixRosetta": {
        "title": "Mendix Equivalent: Atlas Layout Regions & Native Action Button Widgets",
        "explanation": "In Mendix, you drop widgets into Header/Main regions and use Action Buttons. In pro-code, semantic HTML5 tags provide those exact structural contracts."
      },
      "realtimeExample": {
        "title": "NexusTrade: Accessible Order Ticket Markup",
        "scenario": "Replacing non-accessible clickable divs in the order panel with semantic landmarks and native button/label controls.",
        "code": "<main aria-label=\"Order Entry Workspace\">\n  <section aria-labelledby=\"ticket-heading\">\n    <h2 id=\"ticket-heading\">Place Limit Order</h2>\n    <label for=\"qty-input\">Quantity</label>\n    <input id=\"qty-input\" type=\"number\" min=\"1\" />\n    <button type=\"submit\">Submit Buy Order</button>\n  </section>\n</main>",
        "walkthrough": "Using <code>&lt;main&gt;</code>, <code>&lt;label for=\"qty-input\"&gt;</code>, and <code>&lt;button&gt;</code> gives keyboard users Tab/Enter support and screen readers clear context with zero extra JavaScript."
      },
      "interviewQuestions": [
        {
          "targetFirms": "Airbnb / Google / Microsoft",
          "question": "Why is `<button onClick={submit}>Place Order</button>` vastly preferable to `<div onClick={submit}>Place Order</div>`?",
          "whatInterviewerExpects": "Built-in keyboard focus (`tabIndex=0`), Enter/Space activation, screen-reader `button` role, form submission support, and native `disabled` attribute.",
          "trapToAvoid": "Saying `<button>` just adds default browser styling.",
          "modelAnswer": "A native `<button>` is automatically keyboard-focusable via Tab, triggers `onClick` on both Enter and Spacebar, announces itself as a button to screen readers, and honors the `disabled` attribute. A clickable `<div>` has none of these unless you manually add `role=\"button\"`, `tabIndex={0}`, and `onKeyDown` handlers."
        },
        {
          "targetFirms": "Stripe / Atlassian",
          "question": "What is the purpose of HTML5 landmark tags (`<main>`, `<nav>`, `<header>`) for accessibility?",
          "whatInterviewerExpects": "Explaining skip-navigation and screen-reader landmark menus.",
          "trapToAvoid": "Saying landmarks only affect CSS styling.",
          "modelAnswer": "Landmark elements expose structural regions in the browser Accessibility Tree. Screen reader users open a Landmarks menu to jump directly to `<main>` or `<nav>` without tabbing through dozens of header links on every page load."
        }
      ],
      "interviewQuestion": {
        "targetFirms": "Airbnb / Google / Microsoft",
        "question": "Why is `<button onClick={submit}>Place Order</button>` vastly preferable to `<div onClick={submit}>Place Order</div>`?",
        "whatInterviewerExpects": "Built-in keyboard focus (`tabIndex=0`), Enter/Space activation, screen-reader `button` role, form submission support, and native `disabled` attribute.",
        "trapToAvoid": "Saying `<button>` just adds default browser styling.",
        "modelAnswer": "A native `<button>` is automatically keyboard-focusable via Tab, triggers `onClick` on both Enter and Spacebar, announces itself as a button to screen readers, and honors the `disabled` attribute. A clickable `<div>` has none of these unless you manually add `role=\"button\"`, `tabIndex={0}`, and `onKeyDown` handlers."
      },
      "problemStatement": "<p>Implement <code>auditSemanticMarkup(nodes)</code> to audit an array of simplified HTML node descriptors for semantic HTML5 &amp; accessibility compliance.</p>\n      <p>Each node in <code>nodes</code> has <code>{ tag: string, clickable?: boolean, role?: string, hasAlt?: boolean }</code>:</p>\n      <ul>\n        <li>Landmarks are: <code>['header', 'nav', 'main', 'section', 'article', 'aside', 'footer']</code>. Count total landmarks in <code>landmarkCount</code> and count how many <code>'main'</code> tags appear.</li>\n        <li>Flag issues in order:\n          <ol>\n            <li>If <code>tag === 'img'</code> and <code>node.hasAlt !== true</code>: push <code>'IMG_MISSING_ALT'</code>.</li>\n            <li>If <code>(tag === 'div' || tag === 'span')</code> and <code>node.clickable === true</code> and <code>!node.role</code>: push <code>'NON_SEMANTIC_CLICKABLE:' + tag</code>.</li>\n          </ol>\n        </li>\n        <li>After scanning all nodes, if <code>mainCount === 0</code>, push <code>'MISSING_MAIN_LANDMARK'</code>; if <code>mainCount &gt; 1</code>, push <code>'MULTIPLE_MAIN_LANDMARKS'</code>.</li>\n      </ul>\n      <p>Return <code>{ landmarkCount, issues, accessible: issues.length === 0 }</code> (normalize <code>tag</code> lowercase).</p>",
      "functionName": "auditSemanticMarkup",
      "starterCode": "/**\n * Audits HTML node descriptors for semantic landmarks, alt text, and clickable div/span issues.\n * @param {Array<{tag: string, clickable?: boolean, role?: string, hasAlt?: boolean}>} nodes\n * @returns {{ landmarkCount: number, issues: string[], accessible: boolean }}\n */\nfunction auditSemanticMarkup(nodes) {\n  // Implement here\n}",
      "referenceSolution": "function auditSemanticMarkup(nodes) {\n  const LANDMARKS = ['header', 'nav', 'main', 'section', 'article', 'aside', 'footer'];\n  let landmarkCount = 0;\n  let mainCount = 0;\n  const issues = [];\n\n  for (let i = 0; i < nodes.length; i++) {\n    const node = nodes[i];\n    const tag = String(node.tag || '').toLowerCase();\n    if (LANDMARKS.includes(tag)) {\n      landmarkCount += 1;\n      if (tag === 'main') {\n        mainCount += 1;\n      }\n    }\n    if (tag === 'img' && node.hasAlt !== true) {\n      issues.push('IMG_MISSING_ALT');\n    }\n    if ((tag === 'div' || tag === 'span') && node.clickable === true && !node.role) {\n      issues.push('NON_SEMANTIC_CLICKABLE:' + tag);\n    }\n  }\n\n  if (mainCount === 0) {\n    issues.push('MISSING_MAIN_LANDMARK');\n  } else if (mainCount > 1) {\n    issues.push('MULTIPLE_MAIN_LANDMARKS');\n  }\n\n  return {\n    landmarkCount,\n    issues,\n    accessible: issues.length === 0\n  };\n}",
      "hints": [
        "Normalize node.tag with .toLowerCase() before checking LANDMARKS, \"img\", \"div\", and \"span\".",
        "Check mainCount === 0 and mainCount > 1 after the loop finishes scanning all nodes."
      ],
      "tests": [
        {
          "description": "Passes a well-structured semantic page with header, nav, main, button, and alt-tagged img",
          "input": [
            [
              {
                "tag": "header"
              },
              {
                "tag": "nav"
              },
              {
                "tag": "main"
              },
              {
                "tag": "button",
                "clickable": true
              },
              {
                "tag": "img",
                "hasAlt": true
              },
              {
                "tag": "footer"
              }
            ]
          ],
          "expected": {
            "landmarkCount": 4,
            "issues": [],
            "accessible": true
          }
        },
        {
          "description": "Detects missing alt, clickable div without role, and missing main landmark",
          "input": [
            [
              {
                "tag": "div",
                "clickable": true
              },
              {
                "tag": "img",
                "hasAlt": false
              },
              {
                "tag": "span",
                "clickable": true,
                "role": "button"
              }
            ]
          ],
          "expected": {
            "landmarkCount": 0,
            "issues": [
              "NON_SEMANTIC_CLICKABLE:div",
              "IMG_MISSING_ALT",
              "MISSING_MAIN_LANDMARK"
            ],
            "accessible": false
          }
        },
        {
          "description": "Flags multiple main landmarks on a page",
          "input": [
            [
              {
                "tag": "main"
              },
              {
                "tag": "main"
              }
            ]
          ],
          "expected": {
            "landmarkCount": 2,
            "issues": [
              "MULTIPLE_MAIN_LANDMARKS"
            ],
            "accessible": false
          }
        }
      ]
    },
    {
      "id": "found-22",
      "title": "DOM Element Attribute & classList Builder",
      "tier": "Tier 3: HTML5, Browser DOM & CSS Layout",
      "difficulty": "Beginner",
      "xp": 150,
      "beginnerGuide": "<h3>How JavaScript Manipulates DOM Elements Under the Hood</h3>\n      <p>The browser turns HTML tags into live JavaScript objects called the <strong>DOM (Document Object Model)</strong>. Before React existed—and inside every custom chart or widget today—developers manipulated elements directly via <code>el.classList</code>, <code>el.setAttribute()</code>, and <code>el.dataset</code>.</p>\n      <h4>What Breaks in Real Apps When String-Concatenating Classes</h4>\n      <ul>\n        <li><strong>Broken Space Concatenation:</strong> Writing <code>el.className += 'active'</code> without a leading space turns <code>\"btn\"</code> into <code>\"btnactive\"</code> and breaks all CSS rules!</li>\n        <li><strong>Duplicate or Non-Standard <code>data-*</code> Keys:</strong> Manually building attributes often duplicates class tokens or forgets <code>data-</code> prefixes for custom metadata.</li>\n      </ul>\n      <h4>Step-by-Step Mental Model</h4>\n      <ol>\n        <li><strong><code>classList</code> Operations:</strong> Works like an ordered Set: <code>add</code> inserts if absent, <code>remove</code> deletes if present, and <code>toggle</code> flips membership!</li>\n        <li><strong><code>dataset</code> Mapping:</strong> A JS key like <code>orderId</code> maps to HTML attribute <code>data-order-id</code> (camelCase -> kebab-case).</li>\n      </ol>",
      "conceptExplanation": "<p>DOM elements expose structured APIs so you never have to parse raw HTML strings manually:</p>\n      <ul>\n        <li><code>element.classList</code> provides <code>add()</code>, <code>remove()</code>, and <code>toggle()</code> without duplicate classes or broken spacing.</li>\n        <li><code>element.dataset</code> maps <code>camelCase</code> JS keys to lowercase <code>data-kebab-case</code> HTML attributes.</li>\n      </ul>",
      "mendixComparison": {
        "inMendix": "In Mendix Studio Pro, you set dynamic CSS classes via conditional expressions in the Appearance tab (\"Dynamic classes\") and custom attributes in widget properties.",
        "inFullStack": "In DOM JavaScript (and React <code>className</code> builders like <code>clsx</code>), you compute deduplicated class lists and <code>data-*</code> attributes explicitly in code.",
        "mentalBridge": "<code>classList.add/remove/toggle</code> is the programmatic engine behind Mendix's conditional Dynamic Classes property."
      },
      "mendixRosetta": {
        "title": "Mendix Equivalent: Conditional Dynamic Classes & Widget Custom Attributes",
        "explanation": "Where Mendix evaluates Dynamic Class expressions inside Studio Pro properties, DOM code uses classList operations and dataset attributes."
      },
      "realtimeExample": {
        "title": "NexusTrade: Updating Live Bid/Ask Flash Classes on a Row",
        "scenario": "When a price ticks upward, NexusTrade toggles highlight classes cleanly and stamps data-symbol and data-last-side attributes for automated tests.",
        "code": "function applyRowClasses(currentClasses, side, isSelected) {\n  const set = new Set(currentClasses);\n  set.delete('flash-bid');\n  set.delete('flash-ask');\n  set.add(side === 'BUY' ? 'flash-bid' : 'flash-ask');\n  if (isSelected) set.add('row-selected');\n  else set.delete('row-selected');\n  return Array.from(set).join(' ');\n}",
        "walkthrough": "Using a <code>Set</code> (just like the browser's native <code>DOMTokenList</code>) guarantees zero duplicate class names and clean space-joined output."
      },
      "interviewQuestions": [
        {
          "targetFirms": "Amazon / Flipkart / Zomato",
          "question": "Why is `element.classList.toggle(\"active\")` safer than manipulating `element.className` strings manually?",
          "whatInterviewerExpects": "Avoiding accidental concatenation (`\"cardactive\"`), deduplication, and atomic add/remove/contains semantics.",
          "trapToAvoid": "Saying `className` is read-only.",
          "modelAnswer": "`className` is a raw string, so appending or removing substrings manually can merge class names without spaces (`\"btnactive\"`) or leave duplicate tokens. `classList` (a `DOMTokenList`) manages tokens like a Set with `.add()`, `.remove()`, `.toggle()`, and `.contains()` cleanly."
        },
        {
          "targetFirms": "Google / Meta",
          "question": "How does `element.dataset.orderSide = \"BUY\"` appear as an HTML attribute, and why are `data-*` attributes useful?",
          "whatInterviewerExpects": "Knowing camelCase -> `data-kebab-case` conversion (`data-order-side=\"BUY\"`) and storing semantic hook metadata without polluting CSS classes.",
          "trapToAvoid": "Saying it becomes `data-orderSide` or `orderSide`.",
          "modelAnswer": "Setting `element.dataset.orderSide = \"BUY\"` automatically converts camelCase to kebab-case and creates `data-order-side=\"BUY\"` on the DOM element. It keeps non-visual metadata and Playwright/Cypress test hooks cleanly separated from styling classes."
        }
      ],
      "interviewQuestion": {
        "targetFirms": "Amazon / Flipkart / Zomato",
        "question": "Why is `element.classList.toggle(\"active\")` safer than manipulating `element.className` strings manually?",
        "whatInterviewerExpects": "Avoiding accidental concatenation (`\"cardactive\"`), deduplication, and atomic add/remove/contains semantics.",
        "trapToAvoid": "Saying `className` is read-only.",
        "modelAnswer": "`className` is a raw string, so appending or removing substrings manually can merge class names without spaces (`\"btnactive\"`) or leave duplicate tokens. `classList` (a `DOMTokenList`) manages tokens like a Set with `.add()`, `.remove()`, `.toggle()`, and `.contains()` cleanly."
      },
      "problemStatement": "<p>Implement <code>buildDomNodeDescriptor(config)</code> to simulate DOM <code>classList</code> mutations and <code>dataset</code> attribute normalization.</p>\n      <p>Given <code>config = { tag, id, baseClasses, classOps, dataset }</code>:</p>\n      <ul>\n        <li>Start with deduplicated non-empty trimmed tokens from <code>baseClasses</code> (preserving first-seen order).</li>\n        <li>Apply each operation in <code>classOps</code>:\n          <ul>\n            <li><code>{ op: 'add', name }</code>: adds <code>name</code> if not already present.</li>\n            <li><code>{ op: 'remove', name }</code>: removes <code>name</code> if present.</li>\n            <li><code>{ op: 'toggle', name }</code>: removes if present, adds if absent.</li>\n          </ul>\n        </li>\n        <li>Convert each key in <code>dataset</code> from camelCase to kebab-case prefixed with <code>'data-'</code> (e.g. <code>orderId</code> -> <code>'data-order-id'</code>), stringifying values.</li>\n      </ul>\n      <p>Return <code>{ tag: config.tag.toLowerCase(), id: config.id || null, classList, className: classList.join(' '), attributes }</code>.</p>",
      "functionName": "buildDomNodeDescriptor",
      "starterCode": "/**\n * Simulates DOM classList operations and dataset -> data-* attribute mapping.\n * @param {{tag: string, id?: string, baseClasses?: string[], classOps?: Array<{op: string, name: string}>, dataset?: Object}} config\n * @returns {{ tag: string, id: string|null, classList: string[], className: string, attributes: Object<string, string> }}\n */\nfunction buildDomNodeDescriptor(config) {\n  // Implement here\n}",
      "referenceSolution": "function buildDomNodeDescriptor(config) {\n  const classList = [];\n  const base = Array.isArray(config.baseClasses) ? config.baseClasses : [];\n\n  for (let i = 0; i < base.length; i++) {\n    const token = String(base[i]).trim();\n    if (token && !classList.includes(token)) {\n      classList.push(token);\n    }\n  }\n\n  const ops = Array.isArray(config.classOps) ? config.classOps : [];\n  for (let i = 0; i < ops.length; i++) {\n    const item = ops[i];\n    const token = String(item.name || '').trim();\n    if (!token) continue;\n    const idx = classList.indexOf(token);\n    if (item.op === 'add') {\n      if (idx === -1) classList.push(token);\n    } else if (item.op === 'remove') {\n      if (idx !== -1) classList.splice(idx, 1);\n    } else if (item.op === 'toggle') {\n      if (idx === -1) classList.push(token);\n      else classList.splice(idx, 1);\n    }\n  }\n\n  const attributes = {};\n  const dataset = config.dataset || {};\n  const keys = Object.keys(dataset);\n  for (let k = 0; k < keys.length; k++) {\n    const key = keys[k];\n    const kebab = key.replace(/([A-Z])/g, '-$1').toLowerCase();\n    attributes['data-' + kebab] = String(dataset[key]);\n  }\n\n  return {\n    tag: String(config.tag).toLowerCase(),\n    id: config.id || null,\n    classList,\n    className: classList.join(' '),\n    attributes\n  };\n}",
      "hints": [
        "Maintain classList as an ordered unique array: add pushes if indexOf === -1, remove splices if found, toggle flips between the two.",
        "Convert camelCase dataset keys to kebab-case using key.replace(/([A-Z])/g, \"-$1\").toLowerCase()."
      ],
      "tests": [
        {
          "description": "Deduplicates baseClasses, applies add/remove/toggle, and formats data-* attributes",
          "input": [
            {
              "tag": "BUTTON",
              "id": "submit-btn",
              "baseClasses": [
                "btn",
                "btn-primary",
                "btn"
              ],
              "classOps": [
                {
                  "op": "remove",
                  "name": "btn-primary"
                },
                {
                  "op": "add",
                  "name": "btn-buy"
                },
                {
                  "op": "toggle",
                  "name": "is-loading"
                }
              ],
              "dataset": {
                "orderId": 42,
                "symbolCode": "AAPL"
              }
            }
          ],
          "expected": {
            "tag": "button",
            "id": "submit-btn",
            "classList": [
              "btn",
              "btn-buy",
              "is-loading"
            ],
            "className": "btn btn-buy is-loading",
            "attributes": {
              "data-order-id": "42",
              "data-symbol-code": "AAPL"
            }
          }
        },
        {
          "description": "Toggles off an existing class cleanly",
          "input": [
            {
              "tag": "div",
              "baseClasses": [
                "card",
                "active"
              ],
              "classOps": [
                {
                  "op": "toggle",
                  "name": "active"
                }
              ]
            }
          ],
          "expected": {
            "tag": "div",
            "id": null,
            "classList": [
              "card"
            ],
            "className": "card",
            "attributes": {}
          }
        },
        {
          "description": "Handles minimal config with empty arrays",
          "input": [
            {
              "tag": "span"
            }
          ],
          "expected": {
            "tag": "span",
            "id": null,
            "classList": [],
            "className": "",
            "attributes": {}
          }
        }
      ]
    },
    {
      "id": "found-23",
      "title": "DOM Event Bubbling, Capture & Delegation Simulator",
      "tier": "Tier 3: HTML5, Browser DOM & CSS Layout",
      "difficulty": "Beginner",
      "xp": 150,
      "beginnerGuide": "<h3>How Browser Click Events Actually Travel</h3>\n      <p>When you click a <code>&lt;button&gt;</code> nested inside a <code>&lt;tr&gt;</code> inside a <code>&lt;table&gt;</code> inside <code>&lt;body&gt;</code>, the browser does NOT just fire the button's listener! The event travels down the DOM tree and back up in two distinct phases.</p>\n      <h4>What Breaks in Real Apps Without Understanding Event Propagation</h4>\n      <ul>\n        <li><strong>Accidental Modal Closes:</strong> Clicking an \"Order\" button inside a modal card bubbles up to the backdrop overlay and accidentally closes the modal unless you call <code>e.stopPropagation()</code>!</li>\n        <li><strong>10,000 Listeners Memory Bloat:</strong> Attaching a separate <code>addEventListener('click', ...)</code> to every row in a 5,000-row table wastes memory; instead, attach <strong>one</strong> listener on the parent <code>&lt;tbody&gt;</code> using <strong>Event Delegation</strong>!</li>\n      </ul>\n      <h4>Step-by-Step Mental Model</h4>\n      <ol>\n        <li><strong>Phase 1 — Capture (Top-Down):</strong> Event travels from outer root (<code>document</code>) down to the clicked <code>target</code>, firing any <code>capture</code> listeners along the way.</li>\n        <li><strong>Phase 2 — Bubble (Bottom-Up):</strong> Event travels from the clicked <code>target</code> back up to the root, firing normal <code>bubble</code> listeners.</li>\n        <li><strong><code>stopPropagation()</code>:</strong> Immediately halts the event from moving to the next element in the path!</li>\n      </ol>",
      "conceptExplanation": "<p>Every DOM UI event flows through a predictable propagation pipeline:</p>\n      <ul>\n        <li><strong>Capture Phase:</strong> Root ancestor down to target (only listeners registered with <code>{ capture: true }</code> fire).</li>\n        <li><strong>Target &amp; Bubble Phase:</strong> Target back up to root ancestor (default listeners fire).</li>\n        <li><strong>Event Delegation:</strong> One listener on a parent container catches bubbled clicks from any child via <code>event.target</code>.</li>\n      </ul>",
      "mendixComparison": {
        "inMendix": "Mendix List Views handle row clicks automatically via a single widget wrapper, and clicking a button inside a clickable container occasionally triggers double navigation unless you stop propagation.",
        "inFullStack": "In React and DOM JS, understanding capture vs bubble and <code>event.stopPropagation()</code> lets you build clean nested menus, modal overlays, and high-performance delegated tables.",
        "mentalBridge": "Imagine dropping a coin down a stack of nested glass bowls (Capture) and watching an echo bounce back up from the bottom bowl (Bubble)—<code>stopPropagation()</code> catches the echo before it reaches outer bowls."
      },
      "mendixRosetta": {
        "title": "Mendix Equivalent: Nested Clickable Container vs. Event Bubbling & stopPropagation",
        "explanation": "Mendix developers encounter bubbling whenever clicking a Delete button inside a clickable List View row also opens the row detail page. Explicit DOM propagation rules explain why."
      },
      "realtimeExample": {
        "title": "NexusTrade: High-Speed Delegated Order Book Click Handler",
        "scenario": "Attaching a single click handler to the order table container rather than 1,000 individual price rows.",
        "code": "tableBody.addEventListener('click', (event) => {\n  const row = event.target.closest('[data-price]');\n  if (!row) return;\n  selectLimitPrice(Number(row.dataset.price));\n});",
        "walkthrough": "Clicking any child <code>&lt;span&gt;</code> inside a row bubbles up to <code>tableBody</code>, which uses <code>event.target.closest(...)</code> to identify the clicked price with O(1) listener memory."
      },
      "interviewQuestions": [
        {
          "targetFirms": "Meta / Google / Amazon",
          "question": "What is Event Delegation, and why is it critical for large lists or dynamic DOM elements?",
          "whatInterviewerExpects": "Leveraging event bubbling to attach 1 listener on a stable parent instead of N listeners on children, saving memory and automatically supporting dynamically added rows.",
          "trapToAvoid": "Saying event delegation prevents bubbling.",
          "modelAnswer": "Event delegation attaches a single listener on a parent container rather than separate listeners on every child element. Because clicks bubble up, the parent inspects `event.target` (often via `.closest()`). This cuts listener memory from O(N) to O(1) and automatically handles rows added or removed dynamically."
        },
        {
          "targetFirms": "Flipkart / Swiggy / Razorpay",
          "question": "What is the difference between `event.target` and `event.currentTarget`, and `stopPropagation()` vs `preventDefault()`?",
          "whatInterviewerExpects": "Exact distinction: `target` = element that originated the event; `currentTarget` = element whose listener is currently executing. `stopPropagation()` stops bubbling/capturing; `preventDefault()` cancels browser default action (like form submit).",
          "trapToAvoid": "Confusing `stopPropagation()` with `preventDefault()`.",
          "modelAnswer": "`event.target` is the deepest element actually clicked, while `event.currentTarget` is the element holding the running listener. `stopPropagation()` stops the event from traveling up/down to other elements, whereas `preventDefault()` stops the browser’s built-in behavior (such as navigating an `<a>` link or reloading on `<form>` submit) while letting bubbling continue."
        }
      ],
      "interviewQuestion": {
        "targetFirms": "Meta / Google / Amazon",
        "question": "What is Event Delegation, and why is it critical for large lists or dynamic DOM elements?",
        "whatInterviewerExpects": "Leveraging event bubbling to attach 1 listener on a stable parent instead of N listeners on children, saving memory and automatically supporting dynamically added rows.",
        "trapToAvoid": "Saying event delegation prevents bubbling.",
        "modelAnswer": "Event delegation attaches a single listener on a parent container rather than separate listeners on every child element. Because clicks bubble up, the parent inspects `event.target` (often via `.closest()`). This cuts listener memory from O(N) to O(1) and automatically handles rows added or removed dynamically."
      },
      "problemStatement": "<p>Implement <code>simulateEventDispatch(domPath, targetId)</code> to trace browser Capture + Bubble event propagation.</p>\n      <p><code>domPath</code> is an ordered array of nodes from root down to the deepest node: <code>[{ id: string, capture?: boolean, bubble?: boolean, stopAtCapture?: boolean, stopAtBubble?: boolean }]</code>.</p>\n      <ul>\n        <li>Find the index of <code>targetId</code> in <code>domPath</code>. Only nodes from index <code>0</code> up to <code>targetIndex</code> participate in propagation! (If <code>targetId</code> is not found, return <code>{ trace: [], stoppedAt: null }</code>.)</li>\n        <li><strong>Capture phase</strong> (from index <code>0</code> down to <code>targetIndex</code>):\n          <ul>\n            <li>If <code>node.capture</code> is true, push <code>node.id + ':capture'</code> to <code>trace</code>.</li>\n            <li>If <code>node.stopAtCapture</code> is true, return immediately with <code>stoppedAt: node.id + ':capture'</code>!</li>\n          </ul>\n        </li>\n        <li><strong>Bubble phase</strong> (from <code>targetIndex</code> back up to <code>0</code>):\n          <ul>\n            <li>If <code>node.bubble</code> is true, push <code>node.id + ':bubble'</code> to <code>trace</code>.</li>\n            <li>If <code>node.stopAtBubble</code> is true, return immediately with <code>stoppedAt: node.id + ':bubble'</code>!</li>\n          </ul>\n        </li>\n      </ul>\n      <p>If never stopped, return <code>{ trace, stoppedAt: null }</code>.</p>",
      "functionName": "simulateEventDispatch",
      "starterCode": "/**\n * Simulates DOM Capture (root -> target) and Bubble (target -> root) phases.\n * @param {Array<{id: string, capture?: boolean, bubble?: boolean, stopAtCapture?: boolean, stopAtBubble?: boolean}>} domPath\n * @param {string} targetId\n * @returns {{ trace: string[], stoppedAt: string|null }}\n */\nfunction simulateEventDispatch(domPath, targetId) {\n  // Implement here\n}",
      "referenceSolution": "function simulateEventDispatch(domPath, targetId) {\n  let targetIndex = -1;\n  for (let i = 0; i < domPath.length; i++) {\n    if (domPath[i].id === targetId) {\n      targetIndex = i;\n      break;\n    }\n  }\n  if (targetIndex === -1) {\n    return { trace: [], stoppedAt: null };\n  }\n\n  const trace = [];\n  for (let i = 0; i <= targetIndex; i++) {\n    const node = domPath[i];\n    if (node.capture) {\n      trace.push(node.id + ':capture');\n    }\n    if (node.stopAtCapture) {\n      return { trace, stoppedAt: node.id + ':capture' };\n    }\n  }\n\n  for (let i = targetIndex; i >= 0; i--) {\n    const node = domPath[i];\n    if (node.bubble) {\n      trace.push(node.id + ':bubble');\n    }\n    if (node.stopAtBubble) {\n      return { trace, stoppedAt: node.id + ':bubble' };\n    }\n  }\n\n  return { trace, stoppedAt: null };\n}",
      "hints": [
        "Locate targetIndex first; nodes deeper than targetIndex never receive the event.",
        "Capture loops 0 -> targetIndex; Bubble loops targetIndex -> 0. Return early whenever stopAtCapture or stopAtBubble is true."
      ],
      "tests": [
        {
          "description": "Traces full Capture (root->target) then Bubble (target->root)",
          "input": [
            [
              {
                "id": "document",
                "capture": true,
                "bubble": true
              },
              {
                "id": "table",
                "bubble": true
              },
              {
                "id": "buyBtn",
                "capture": true,
                "bubble": true
              },
              {
                "id": "iconSpan",
                "bubble": true
              }
            ],
            "buyBtn"
          ],
          "expected": {
            "trace": [
              "document:capture",
              "buyBtn:capture",
              "buyBtn:bubble",
              "table:bubble",
              "document:bubble"
            ],
            "stoppedAt": null
          }
        },
        {
          "description": "Halts propagation cleanly at stopAtBubble",
          "input": [
            [
              {
                "id": "backdrop",
                "bubble": true
              },
              {
                "id": "modalCard",
                "bubble": true,
                "stopAtBubble": true
              },
              {
                "id": "submitBtn",
                "bubble": true
              }
            ],
            "submitBtn"
          ],
          "expected": {
            "trace": [
              "submitBtn:bubble",
              "modalCard:bubble"
            ],
            "stoppedAt": "modalCard:bubble"
          }
        },
        {
          "description": "Halts during Capture phase before reaching target",
          "input": [
            [
              {
                "id": "guard",
                "capture": true,
                "stopAtCapture": true
              },
              {
                "id": "btn",
                "bubble": true
              }
            ],
            "btn"
          ],
          "expected": {
            "trace": [
              "guard:capture"
            ],
            "stoppedAt": "guard:capture"
          }
        }
      ]
    },
    {
      "id": "found-24",
      "title": "HTML5 Form Input Validation & Constraint Rules",
      "tier": "Tier 3: HTML5, Browser DOM & CSS Layout",
      "difficulty": "Beginner",
      "xp": 150,
      "beginnerGuide": "<h3>Why Both Client-Side &amp; Structured Validation Matter</h3>\n      <p>Every interactive app starts with forms: login screens, trade tickets, and profile settings. HTML5 gives inputs native constraints (<code>required</code>, <code>min</code>, <code>max</code>, <code>minLength</code>, <code>type=\"email\"</code>), while JavaScript validates cross-field logic and displays friendly inline errors.</p>\n      <h4>What Breaks in Real Apps with Sloppy Form Validation</h4>\n      <ul>\n        <li><strong>Whitespace Bypass:</strong> A user typing <code>\"   \"</code> passes a naive <code>val !== \"\"</code> check unless you <code>.trim()</code> strings first!</li>\n        <li><strong>String vs. Number Coercion:</strong> HTML <code>&lt;input value&gt;</code> ALWAYS returns a string like <code>\"100\"</code>. Comparing <code>\"20\" &gt; \"100\"</code> alphabetically evaluates to <code>true</code> unless converted to <code>Number</code>!</li>\n      </ul>\n      <h4>Step-by-Step Mental Model</h4>\n      <ol>\n        <li><strong>Required First:</strong> Trim strings; if empty or null/undefined on a required field, report <code>'REQUIRED'</code> immediately and skip format checks.</li>\n        <li><strong>Type &amp; Range Rules:</strong> Parse numeric inputs with <code>Number()</code> and verify <code>Number.isFinite</code>, <code>min</code>, and <code>max</code>; verify <code>minLength</code> for strings and basic <code>@</code>/<code>.</code> structure for emails.</li>\n      </ol>",
      "conceptExplanation": "<p>The HTML5 <strong>Constraint Validation</strong> model checks field values systematically against declarative rules:</p>\n      <ul>\n        <li><code>required</code>: rejects <code>null</code>, <code>undefined</code>, and whitespace-only strings.</li>\n        <li><code>type: 'number'</code>: parses stringified DOM input values and enforces <code>Number.isFinite</code>, <code>min</code>, and <code>max</code>.</li>\n        <li><code>type: 'email'</code>: ensures non-empty local + <code>@</code> + domain with dot.</li>\n      </ul>",
      "mendixComparison": {
        "inMendix": "Mendix Input Widgets have built-in \"Validation\" properties (Required, custom messages) and Microflow \"Validation Feedback\" activities highlighted in red below the widget.",
        "inFullStack": "In HTML5/React, form inputs yield raw strings via <code>e.target.value</code>, and validation functions (or React Hook Form + Zod) return a per-field <code>errorsByField</code> dictionary to render inline red messages.",
        "mentalBridge": "Building <code>errorsByField</code> in JavaScript is the exact pro-code equivalent of Mendix's \"Validation Feedback\" map keyed by widget attribute."
      },
      "mendixRosetta": {
        "title": "Mendix Equivalent: Microflow Validation Feedback & Input Widget Constraints",
        "explanation": "Where Mendix attaches Validation Feedback directly to an entity attribute, full-stack forms compute a field-keyed error object to disable submit buttons and show inline hints."
      },
      "realtimeExample": {
        "title": "NexusTrade: Pre-Submit Limit Order Ticket Validator",
        "scenario": "Validating symbol, quantity, limit price, and confirmation email before enabling the Place Order button.",
        "code": "function validateTicketField(name, rawValue, rules) {\n  const str = rawValue == null ? '' : String(rawValue).trim();\n  if (rules.required && str === '') return 'Field is required';\n  if (rules.type === 'number' && str !== '') {\n    const num = Number(str);\n    if (!Number.isFinite(num)) return 'Must be a valid number';\n    if (rules.min !== undefined && num < rules.min) return 'Below minimum ' + rules.min;\n  }\n  return null;\n}",
        "walkthrough": "Notice converting <code>rawValue</code> to trimmed string first catches <code>\"   \"</code> on required fields and ensures <code>Number(\"abc\")</code> is flagged cleanly."
      },
      "interviewQuestions": [
        {
          "targetFirms": "Amazon / Swiggy / Razorpay",
          "question": "Why does `<input type=\"number\" value=\"20\">` still give you the string `\"20\"` in `event.target.value`, and what bug happens if you compare `\"20\" > \"100\"`?",
          "whatInterviewerExpects": "Knowing all DOM `.value` properties are strings, and string comparison is lexicographical (`\"2\" > \"1\"` is true!).",
          "trapToAvoid": "Saying `<input type=\"number\">` always produces a JS Number in `e.target.value`.",
          "modelAnswer": "Every HTML `<input>` exposes `.value` as a string regardless of `type=\"number\"`. Comparing `\"20\" > \"100\"` performs lexicographical character comparison (`\"2\" > \"1\"` -> `true`!). Always parse with `Number(value)` (or `valueAsNumber`) and verify `Number.isFinite` before numeric comparisons."
        },
        {
          "targetFirms": "Stripe / Atlassian",
          "question": "Why must server-side APIs repeat all validation rules even if the HTML5 form already enforces `required` and `min`?",
          "whatInterviewerExpects": "Recognizing client-side HTML/JS validation is purely UX—anyone can bypass browser UI with `curl` or DevTools.",
          "trapToAvoid": "Saying HTML5 `required` prevents invalid payloads from reaching the backend.",
          "modelAnswer": "Client-side validation improves UX with instant feedback, but can be trivially bypassed via browser DevTools, disabled JS, or direct `curl`/Postman HTTP calls. Backend endpoints must always enforce authoritative validation before writing to the database."
        }
      ],
      "interviewQuestion": {
        "targetFirms": "Amazon / Swiggy / Razorpay",
        "question": "Why does `<input type=\"number\" value=\"20\">` still give you the string `\"20\"` in `event.target.value`, and what bug happens if you compare `\"20\" > \"100\"`?",
        "whatInterviewerExpects": "Knowing all DOM `.value` properties are strings, and string comparison is lexicographical (`\"2\" > \"1\"` is true!).",
        "trapToAvoid": "Saying `<input type=\"number\">` always produces a JS Number in `e.target.value`.",
        "modelAnswer": "Every HTML `<input>` exposes `.value` as a string regardless of `type=\"number\"`. Comparing `\"20\" > \"100\"` performs lexicographical character comparison (`\"2\" > \"1\"` -> `true`!). Always parse with `Number(value)` (or `valueAsNumber`) and verify `Number.isFinite` before numeric comparisons."
      },
      "problemStatement": "<p>Implement <code>validateTradeFormFields(fields)</code> to validate an array of HTML5-style form fields.</p>\n      <p>Each field descriptor has <code>{ name, value, required?, type?: 'text'|'number'|'email', minLength?, min?, max? }</code>:</p>\n      <ul>\n        <li>Trim string values: <code>str = value == null ? '' : String(value).trim()</code>.</li>\n        <li>Check in priority order (first failing error per field wins):\n          <ol>\n            <li>If <code>required && str === ''</code> -> <code>'REQUIRED'</code>.</li>\n            <li>If <code>str !== ''</code>:\n              <ul>\n                <li>If <code>minLength !== undefined && str.length &lt; minLength</code> -> <code>'TOO_SHORT'</code>.</li>\n                <li>If <code>type === 'email'</code> and <code>!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(str)</code> -> <code>'INVALID_EMAIL'</code>.</li>\n                <li>If <code>type === 'number'</code>: parse <code>num = Number(str)</code>. If <code>!Number.isFinite(num)</code> -> <code>'INVALID_NUMBER'</code>; else if <code>min !== undefined && num &lt; min</code> -> <code>'BELOW_MIN'</code>; else if <code>max !== undefined && num &gt; max</code> -> <code>'ABOVE_MAX'</code>.</li>\n              </ul>\n            </li>\n          </ol>\n        </li>\n      </ul>\n      <p>Return <code>{ formValid: Object.keys(errorsByField).length === 0, errorsByField }</code> containing only fields that failed validation.</p>",
      "functionName": "validateTradeFormFields",
      "starterCode": "/**\n * Validates form fields against HTML5 constraint rules (required, minLength, email, number min/max).\n * @param {Array<Object>} fields\n * @returns {{ formValid: boolean, errorsByField: Object<string, string> }}\n */\nfunction validateTradeFormFields(fields) {\n  // Implement here\n}",
      "referenceSolution": "function validateTradeFormFields(fields) {\n  const errorsByField = {};\n  const emailRegex = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/;\n\n  for (let i = 0; i < fields.length; i++) {\n    const f = fields[i];\n    const str = f.value == null ? '' : String(f.value).trim();\n\n    if (f.required && str === '') {\n      errorsByField[f.name] = 'REQUIRED';\n      continue;\n    }\n    if (str === '') continue;\n\n    if (f.minLength !== undefined && str.length < f.minLength) {\n      errorsByField[f.name] = 'TOO_SHORT';\n      continue;\n    }\n    if (f.type === 'email' && !emailRegex.test(str)) {\n      errorsByField[f.name] = 'INVALID_EMAIL';\n      continue;\n    }\n    if (f.type === 'number') {\n      const num = Number(str);\n      if (!Number.isFinite(num)) {\n        errorsByField[f.name] = 'INVALID_NUMBER';\n      } else if (f.min !== undefined && num < f.min) {\n        errorsByField[f.name] = 'BELOW_MIN';\n      } else if (f.max !== undefined && num > f.max) {\n        errorsByField[f.name] = 'ABOVE_MAX';\n      }\n    }\n  }\n\n  return {\n    formValid: Object.keys(errorsByField).length === 0,\n    errorsByField\n  };\n}",
      "hints": [
        "Normalize value to a trimmed string first so whitespace-only strings trigger REQUIRED.",
        "Only include failing fields in errorsByField; valid fields are omitted from errorsByField."
      ],
      "tests": [
        {
          "description": "Validates a complete clean trade ticket form",
          "input": [
            [
              {
                "name": "symbol",
                "value": "AAPL",
                "required": true,
                "type": "text",
                "minLength": 1
              },
              {
                "name": "qty",
                "value": "25",
                "required": true,
                "type": "number",
                "min": 1,
                "max": 1000
              },
              {
                "name": "notifyEmail",
                "value": "trader@nexustrade.io",
                "required": false,
                "type": "email"
              }
            ]
          ],
          "expected": {
            "formValid": true,
            "errorsByField": {}
          }
        },
        {
          "description": "Catches whitespace required, email format, and numeric range violations",
          "input": [
            [
              {
                "name": "symbol",
                "value": "   ",
                "required": true,
                "type": "text"
              },
              {
                "name": "qty",
                "value": "2000",
                "required": true,
                "type": "number",
                "min": 1,
                "max": 500
              },
              {
                "name": "notifyEmail",
                "value": "invalid-email",
                "type": "email"
              }
            ]
          ],
          "expected": {
            "formValid": false,
            "errorsByField": {
              "symbol": "REQUIRED",
              "qty": "ABOVE_MAX",
              "notifyEmail": "INVALID_EMAIL"
            }
          }
        },
        {
          "description": "Catches minLength and non-numeric strings cleanly",
          "input": [
            [
              {
                "name": "accountCode",
                "value": "AB",
                "required": true,
                "minLength": 4
              },
              {
                "name": "limitPrice",
                "value": "ten",
                "type": "number",
                "min": 0
              }
            ]
          ],
          "expected": {
            "formValid": false,
            "errorsByField": {
              "accountCode": "TOO_SHORT",
              "limitPrice": "INVALID_NUMBER"
            }
          }
        }
      ]
    },
    {
      "id": "found-25",
      "title": "CSS Flexbox Alignment & Main-Axis Calculator",
      "tier": "Tier 3: HTML5, Browser DOM & CSS Layout",
      "difficulty": "Beginner",
      "xp": 150,
      "beginnerGuide": "<h3>Why Flexbox Transformed CSS Layout</h3>\n      <p>Before CSS Flexbox, centering a button or aligning a navbar left-and-right required fragile <code>float: left</code> hacks and mysterious clearfixes. Flexbox solves 1-dimensional alignment (either a horizontal row or a vertical column) with exact math.</p>\n      <h4>What Breaks in Real Apps When Flexbox Is Guessed</h4>\n      <ul>\n        <li><strong>Confusing <code>justify-content</code> vs. <code>align-items</code>:</strong> Beginners mix up main-axis vs cross-axis alignment whenever <code>flex-direction</code> switches between <code>row</code> and <code>column</code>.</li>\n        <li><strong>Overflowing Navbars:</strong> Without accounting for total item widths + gaps, items either shrink unexpectedly or overflow outside the container.</li>\n      </ul>\n      <h4>Step-by-Step Mental Model</h4>\n      <ol>\n        <li><strong>Main Axis = <code>justify-content</code>:</strong> Controls spacing along the flex direction (<code>flex-start</code>, <code>center</code>, <code>flex-end</code>, <code>space-between</code>).</li>\n        <li><strong>Free Space Math:</strong> <code>freeSpace = containerWidth - sum(itemWidths)</code>.</li>\n        <li><strong>Offset Placement:</strong>\n          <ul>\n            <li><code>flex-start</code>: starts at <code>0</code>.</li>\n            <li><code>center</code>: starts at <code>freeSpace / 2</code>.</li>\n            <li><code>flex-end</code>: starts at <code>freeSpace</code>.</li>\n            <li><code>space-between</code>: first item at <code>0</code>, equal gap <code>freeSpace / (n - 1)</code> between items!</li>\n          </ul>\n        </li>\n      </ol>",
      "conceptExplanation": "<p><strong>CSS Flexbox</strong> distributes free space along a single main axis using <code>justify-content</code> and aligns cross-axis items using <code>align-items</code>.</p>\n      <ul>\n        <li><code>flex-start</code> packs items at the start (<code>0</code>).</li>\n        <li><code>center</code> shifts the block by <code>freeSpace / 2</code>.</li>\n        <li><code>flex-end</code> shifts the block by <code>freeSpace</code>.</li>\n        <li><code>space-between</code> distributes <code>freeSpace / (n - 1)</code> evenly between adjacent items.</li>\n      </ul>",
      "mendixComparison": {
        "inMendix": "Mendix Atlas UI gives you Layout Grid rows/columns and helper classes like <code>flex-container</code>, <code>justify-content-between</code>, and <code>align-items-center</code>.",
        "inFullStack": "In CSS/Tailwind, you write <code>display: flex; justify-content: space-between; align-items: center;</code> directly—knowing the exact free-space math lets you debug any alignment glitch immediately.",
        "mentalBridge": "Flexbox is a 1D Mendix Container with automatic spacing rules based on remaining free width."
      },
      "mendixRosetta": {
        "title": "Mendix Equivalent: Atlas Flex Helper Classes & Header Alignment Containers",
        "explanation": "Atlas UI flex utility classes wrap standard CSS Flexbox properties. Understanding main-axis free-space math takes away all CSS guesswork."
      },
      "realtimeExample": {
        "title": "NexusTrade: Top Ticker Bar Alignment",
        "scenario": "Placing logo, live market status badge, and user balance cleanly inside a 1200px header bar with space-between.",
        "code": ".nexus-topbar {\n  display: flex;\n  flex-direction: row;\n  justify-content: space-between;\n  align-items: center;\n  width: 1200px;\n}",
        "walkthrough": "With 3 header widgets totaling 600px, Flexbox places widget 1 at x=0, calculates 600px free space divided by 2 gaps = 300px gap, and aligns all 3 vertically via <code>align-items: center</code>."
      },
      "interviewQuestions": [
        {
          "targetFirms": "Meta / Airbnb / Swiggy",
          "question": "When you switch `flex-direction` from `row` to `column`, what happens to `justify-content` and `align-items`?",
          "whatInterviewerExpects": "Understanding that `justify-content` ALWAYS controls the Main Axis (now vertical!) and `align-items` ALWAYS controls the Cross Axis (now horizontal!).",
          "trapToAvoid": "Saying `justify-content` always aligns horizontally.",
          "modelAnswer": "`justify-content` always acts along the Main Axis and `align-items` along the Cross Axis. In `flex-direction: row`, `justify-content` is horizontal and `align-items` is vertical. Switching to `flex-direction: column` rotates the axes: `justify-content` becomes vertical spacing and `align-items` becomes horizontal alignment."
        },
        {
          "targetFirms": "Flipkart / Atlassian",
          "question": "What does `flex: 1` expand to in CSS shorthand?",
          "whatInterviewerExpects": "Knowing `flex: 1` expands to `flex-grow: 1; flex-shrink: 1; flex-basis: 0%` (not `auto`!).",
          "trapToAvoid": "Saying `flex: 1` sets `flex-basis: auto`.",
          "modelAnswer": "`flex: 1` is shorthand for `flex-grow: 1; flex-shrink: 1; flex-basis: 0%`. Setting `flex-basis: 0%` instead of `auto` makes all `flex: 1` siblings share container width equally regardless of their text content length."
        }
      ],
      "interviewQuestion": {
        "targetFirms": "Meta / Airbnb / Swiggy",
        "question": "When you switch `flex-direction` from `row` to `column`, what happens to `justify-content` and `align-items`?",
        "whatInterviewerExpects": "Understanding that `justify-content` ALWAYS controls the Main Axis (now vertical!) and `align-items` ALWAYS controls the Cross Axis (now horizontal!).",
        "trapToAvoid": "Saying `justify-content` always aligns horizontally.",
        "modelAnswer": "`justify-content` always acts along the Main Axis and `align-items` along the Cross Axis. In `flex-direction: row`, `justify-content` is horizontal and `align-items` is vertical. Switching to `flex-direction: column` rotates the axes: `justify-content` becomes vertical spacing and `align-items` becomes horizontal alignment."
      },
      "problemStatement": "<p>Implement <code>computeFlexLayoutPositions(containerWidth, justifyContent, itemWidths)</code> to calculate exact <code>x</code> start offsets along a horizontal Flexbox row.</p>\n      <ul>\n        <li>If <code>itemWidths.length === 0</code>, return <code>[]</code>.</li>\n        <li>Compute <code>totalItemsWidth = sum(itemWidths)</code> and <code>freeSpace = Math.max(0, containerWidth - totalItemsWidth)</code>.</li>\n        <li>Rules for <code>justifyContent</code>:\n          <ul>\n            <li><code>'flex-start'</code>: starts at <code>x = 0</code>, gap = <code>0</code>.</li>\n            <li><code>'center'</code>: starts at <code>x = freeSpace / 2</code>, gap = <code>0</code>.</li>\n            <li><code>'flex-end'</code>: starts at <code>x = freeSpace</code>, gap = <code>0</code>.</li>\n            <li><code>'space-between'</code>: starts at <code>x = 0</code>; if <code>itemWidths.length &gt; 1</code>, gap = <code>freeSpace / (itemWidths.length - 1)</code>, else <code>0</code>.</li>\n          </ul>\n        </li>\n        <li>Return an array of numbers representing each item's starting <code>x</code> coordinate (rounded to 2 decimals).</li>\n      </ul>",
      "functionName": "computeFlexLayoutPositions",
      "starterCode": "/**\n * Computes starting X offsets for horizontal Flexbox items based on justifyContent.\n * @param {number} containerWidth\n * @param {'flex-start'|'center'|'flex-end'|'space-between'} justifyContent\n * @param {number[]} itemWidths\n * @returns {number[]}\n */\nfunction computeFlexLayoutPositions(containerWidth, justifyContent, itemWidths) {\n  // Implement here\n}",
      "referenceSolution": "function computeFlexLayoutPositions(containerWidth, justifyContent, itemWidths) {\n  if (itemWidths.length === 0) return [];\n\n  let totalWidth = 0;\n  for (let i = 0; i < itemWidths.length; i++) {\n    totalWidth += itemWidths[i];\n  }\n  const freeSpace = Math.max(0, containerWidth - totalWidth);\n\n  let cursor = 0;\n  let gap = 0;\n  if (justifyContent === 'center') {\n    cursor = freeSpace / 2;\n  } else if (justifyContent === 'flex-end') {\n    cursor = freeSpace;\n  } else if (justifyContent === 'space-between' && itemWidths.length > 1) {\n    gap = freeSpace / (itemWidths.length - 1);\n  }\n\n  const positions = [];\n  for (let i = 0; i < itemWidths.length; i++) {\n    positions.push(Number(cursor.toFixed(2)));\n    cursor += itemWidths[i] + gap;\n  }\n  return positions;\n}",
      "hints": [
        "Calculate freeSpace = Math.max(0, containerWidth - totalWidth) once upfront.",
        "Advance cursor by itemWidths[i] + gap after recording each item’s x position."
      ],
      "tests": [
        {
          "description": "Centers items cleanly inside container",
          "input": [
            500,
            "center",
            [
              100,
              100
            ]
          ],
          "expected": [
            150,
            250
          ]
        },
        {
          "description": "Distributes equal gaps for space-between",
          "input": [
            1000,
            "space-between",
            [
              200,
              100,
              100
            ]
          ],
          "expected": [
            0,
            500,
            900
          ]
        },
        {
          "description": "Right-aligns items for flex-end",
          "input": [
            400,
            "flex-end",
            [
              80,
              120
            ]
          ],
          "expected": [
            200,
            280
          ]
        }
      ]
    },
    {
      "id": "found-26",
      "title": "CSS Grid Track & fr Column Width Solver",
      "tier": "Tier 3: HTML5, Browser DOM & CSS Layout",
      "difficulty": "Beginner",
      "xp": 150,
      "beginnerGuide": "<h3>Why CSS Grid Is Built for 2D Dashboards</h3>\n      <p>While Flexbox excels at 1D rows/columns, <strong>CSS Grid</strong> controls 2D layouts (rows AND columns at once) and introduces the magical <strong><code>fr</code> (fractional) unit</strong>—which automatically divides leftover space after fixed sidebars and gaps are accounted for.</p>\n      <h4>What Breaks in Real Apps with Percentage Widths</h4>\n      <ul>\n        <li><strong>Horizontal Scrollbar Overflow:</strong> Writing <code>width: 25%</code> for 4 columns PLUS <code>gap: 16px</code> sums to <code>100% + 48px</code>—pushing the 4th column off the screen!</li>\n        <li><strong><code>fr</code> Solves Gaps Automatically:</strong> CSS Grid subtracts all gaps and fixed <code>px</code> tracks <em>before</em> splitting leftover pixels across <code>fr</code> tracks.</li>\n      </ul>\n      <h4>Step-by-Step Mental Model</h4>\n      <ol>\n        <li><strong>Subtract Gaps First:</strong> Total gap width = <code>(numColumns - 1) * gap</code>.</li>\n        <li><strong>Subtract Fixed <code>px</code> Tracks:</strong> E.g., a <code>240px</code> sidebar takes 240px immediately.</li>\n        <li><strong>Divide Remaining Space by Total <code>fr</code>:</strong> Remaining space ÷ sum of <code>fr</code> weights = pixels per <code>1fr</code>!</li>\n      </ol>",
      "conceptExplanation": "<p><strong>CSS Grid</strong> computes column widths in two deterministic passes:</p>\n      <ul>\n        <li>Fixed tracks (e.g., <code>200px</code>) and inter-column <code>gap</code>s claim their exact pixels first.</li>\n        <li>Remaining available space is divided proportionally among <code>fr</code> tracks (<code>remaining / totalFr</code> per <code>1fr</code>).</li>\n      </ul>",
      "mendixComparison": {
        "inMendix": "Mendix Layout Grid uses a 12-column Bootstrap system (`col-md-3`, `col-md-9`) with fixed percentage gutters.",
        "inFullStack": "Modern CSS Grid lets you mix fixed pixels and flexible ratios in one line: <code>grid-template-columns: 260px 2fr 1fr; gap: 16px;</code>—impossible in classic 12-column Bootstrap without math headaches.",
        "mentalBridge": "Think of <code>grid-template-columns: 240px 1fr 2fr</code> as a Mendix Layout Grid where the sidebar stays locked at 240px regardless of monitor width while the chart and orderbook share leftover space 1:2."
      },
      "mendixRosetta": {
        "title": "Mendix Equivalent: 12-Column Layout Grid vs. CSS Grid Fixed + fr Tracks",
        "explanation": "Where Bootstrap grids lock you into 12 fixed percentages, CSS Grid mixes fixed px sidebars with fractional fr panels while subtracting gaps automatically."
      },
      "realtimeExample": {
        "title": "NexusTrade: 3-Pane Trading Terminal Grid",
        "scenario": "Sidebar fixed at 240px, Candlestick Chart taking 2fr, and Order Book taking 1fr inside a 1440px screen with 20px gaps.",
        "code": ".terminal-grid {\n  display: grid;\n  grid-template-columns: 240px 2fr 1fr;\n  gap: 20px;\n  width: 1440px;\n}",
        "walkthrough": "1440 - 40(gaps) - 240(sidebar) = 1160px remaining. Divided by 3fr = 386.67px per 1fr, giving Chart = 773.33px and Order Book = 386.67px!"
      },
      "interviewQuestions": [
        {
          "targetFirms": "Airbnb / Google / Vercel",
          "question": "Why does `grid-template-columns: repeat(4, 1fr); gap: 16px;` fit cleanly inside 100% width, whereas four `width: 25%` flex items with `gap: 16px` can overflow?",
          "whatInterviewerExpects": "Explaining that `fr` distributes *remaining free space after gaps*, whereas `25%` is computed against full container width before gaps.",
          "trapToAvoid": "Saying `1fr` is identical to `25%` in a 4-column grid.",
          "modelAnswer": "Percentage widths like `25%` are calculated from the full container width, so 4 × 25% + 3 × 16px gaps equals 100% + 48px—overflowing unless `calc()` or `flex-shrink` adjusts them. `1fr` in CSS Grid means one fraction of the *remaining free space after gaps and fixed tracks are subtracted*, guaranteeing zero overflow."
        },
        {
          "targetFirms": "Meta / Microsoft",
          "question": "When should you pick CSS Grid over Flexbox (and vice versa)?",
          "whatInterviewerExpects": "1D content-driven flow (Flexbox) vs 2D layout-driven rows+columns alignment (Grid).",
          "trapToAvoid": "Claiming Grid replaces Flexbox completely.",
          "modelAnswer": "Use Flexbox for 1-dimensional layouts (navbars, button groups, card footers) where item sizes drive alignment along one axis. Use CSS Grid for 2-dimensional page shells, dashboards, and card galleries where both rows and columns must align across tracks."
        }
      ],
      "interviewQuestion": {
        "targetFirms": "Airbnb / Google / Vercel",
        "question": "Why does `grid-template-columns: repeat(4, 1fr); gap: 16px;` fit cleanly inside 100% width, whereas four `width: 25%` flex items with `gap: 16px` can overflow?",
        "whatInterviewerExpects": "Explaining that `fr` distributes *remaining free space after gaps*, whereas `25%` is computed against full container width before gaps.",
        "trapToAvoid": "Saying `1fr` is identical to `25%` in a 4-column grid.",
        "modelAnswer": "Percentage widths like `25%` are calculated from the full container width, so 4 × 25% + 3 × 16px gaps equals 100% + 48px—overflowing unless `calc()` or `flex-shrink` adjusts them. `1fr` in CSS Grid means one fraction of the *remaining free space after gaps and fixed tracks are subtracted*, guaranteeing zero overflow."
      },
      "problemStatement": "<p>Implement <code>solveGridColumnWidths(containerWidth, gap, trackDefs)</code> to compute exact pixel widths for CSS Grid column tracks.</p>\n      <ul>\n        <li><code>trackDefs</code> is an array of strings ending in <code>'px'</code> (e.g. <code>'200px'</code>) or <code>'fr'</code> (e.g. <code>'1fr'</code>, <code>'2.5fr'</code>).</li>\n        <li>If <code>trackDefs.length === 0</code>, return <code>[]</code>.</li>\n        <li>Subtract total gaps: <code>totalGap = Math.max(0, trackDefs.length - 1) * gap</code>.</li>\n        <li>Sum all fixed <code>px</code> track widths.</li>\n        <li>Compute <code>remaining = Math.max(0, containerWidth - totalGap - totalFixedPx)</code>.</li>\n        <li>Sum all <code>fr</code> weights; each <code>fr</code> unit gets <code>totalFr &gt; 0 ? remaining / totalFr : 0</code> pixels.</li>\n      </ul>\n      <p>Return an array of numbers (each track width rounded to 2 decimal places).</p>",
      "functionName": "solveGridColumnWidths",
      "starterCode": "/**\n * Solves pixel widths for CSS Grid columns mixing fixed px and fractional fr tracks.\n * @param {number} containerWidth\n * @param {number} gap\n * @param {string[]} trackDefs\n * @returns {number[]}\n */\nfunction solveGridColumnWidths(containerWidth, gap, trackDefs) {\n  // Implement here\n}",
      "referenceSolution": "function solveGridColumnWidths(containerWidth, gap, trackDefs) {\n  if (trackDefs.length === 0) return [];\n\n  let totalFixed = 0;\n  let totalFr = 0;\n  const parsed = trackDefs.map(function(def) {\n    const trimmed = String(def).trim();\n    if (trimmed.endsWith('px')) {\n      const val = parseFloat(trimmed.slice(0, -2));\n      totalFixed += val;\n      return { unit: 'px', val };\n    }\n    const frVal = parseFloat(trimmed.slice(0, -2));\n    totalFr += frVal;\n    return { unit: 'fr', val: frVal };\n  });\n\n  const totalGap = Math.max(0, trackDefs.length - 1) * gap;\n  const remaining = Math.max(0, containerWidth - totalGap - totalFixed);\n  const pxPerFr = totalFr > 0 ? remaining / totalFr : 0;\n\n  return parsed.map(function(track) {\n    const width = track.unit === 'px' ? track.val : track.val * pxPerFr;\n    return Number(width.toFixed(2));\n  });\n}",
      "hints": [
        "Parse each track string by checking .endsWith(\"px\") vs .endsWith(\"fr\") with parseFloat().",
        "Clamp remaining space with Math.max(0, containerWidth - totalGap - totalFixed) so fr tracks never go negative."
      ],
      "tests": [
        {
          "description": "Solves mixed fixed sidebar and weighted fr tracks with gaps",
          "input": [
            1000,
            20,
            [
              "200px",
              "1fr",
              "2fr"
            ]
          ],
          "expected": [
            200,
            253.33,
            506.67
          ]
        },
        {
          "description": "Solves equal 3-column 1fr grid cleanly",
          "input": [
            920,
            10,
            [
              "1fr",
              "1fr",
              "1fr"
            ]
          ],
          "expected": [
            300,
            300,
            300
          ]
        },
        {
          "description": "Clamps fr tracks to 0 when fixed tracks + gaps exceed containerWidth",
          "input": [
            300,
            20,
            [
              "250px",
              "100px",
              "1fr"
            ]
          ],
          "expected": [
            250,
            100,
            0
          ]
        }
      ]
    },
    {
      "id": "found-27",
      "title": "CSS Specificity Score Calculator",
      "tier": "Tier 3: HTML5, Browser DOM & CSS Layout",
      "difficulty": "Beginner",
      "xp": 150,
      "beginnerGuide": "<h3>Why Your CSS Rule Didn't Apply (\"The Specificity War\")</h3>\n      <p>Every frontend developer has experienced this frustration: you write <code>.btn { background: blue; }</code> at the bottom of your CSS file, refresh the page, and the button stays red! Why? Because an earlier rule had a higher <strong>Specificity Score</strong> like <code>#header .btn</code>.</p>\n      <h4>What Breaks in Real Apps When Specificity Is Misunderstood</h4>\n      <ul>\n        <li><strong><code>!important</code> Escalation Spirals:</strong> Instead of checking specificity, beginners slap <code>!important</code> everywhere—making themes and overrides unmaintainable.</li>\n        <li><strong>ID Selectors Locking Styles:</strong> Using <code>#id</code> in stylesheets beats 100 chained <code>.class</code> selectors!</li>\n      </ul>\n      <h4>Step-by-Step Mental Model</h4>\n      <ol>\n        <li><strong>3-Column Tuple <code>[A, B, C]</code>:</strong>\n          <ul>\n            <li><strong>A (IDs):</strong> Count <code>#id</code> selectors (worth 100-level weight).</li>\n            <li><strong>B (Classes / Attributes / Pseudo-classes):</strong> Count <code>.class</code>, <code>[type=\"text\"]</code>, <code>:hover</code>.</li>\n            <li><strong>C (Elements / Pseudo-elements):</strong> Count tag names (<code>div</code>, <code>button</code>, <code>::before</code>).</li>\n          </ul>\n        </li>\n        <li><strong>Compare Left-to-Right:</strong> Compare <code>A</code> first; only if tied compare <code>B</code>; only if tied compare <code>C</code>! (<code>*</code> universal selector and combinators like <code>&gt;</code>, <code>+</code> add <code>0</code>.)</li>\n      </ol>",
      "conceptExplanation": "<p>Browsers resolve conflicting CSS rules using a 3-tier specificity tuple <code>[idCount, classAttrPseudoCount, tagCount]</code>:</p>\n      <ul>\n        <li><strong>A (IDs):</strong> <code>#nav</code> (+1 to A). One ID beats ANY number of classes!</li>\n        <li><strong>B (Classes, Attributes, Pseudo-classes):</strong> <code>.btn</code>, <code>[disabled]</code>, <code>:hover</code> (+1 to B).</li>\n        <li><strong>C (Elements, Pseudo-elements):</strong> <code>div</code>, <code>button</code>, <code>::after</code> (+1 to C).</li>\n        <li>Universal selector <code>*</code> and combinators (<code> </code>, <code>&gt;</code>, <code>+</code>, <code>~</code>) contribute <code>[0, 0, 0]</code>.</li>\n      </ul>",
      "mendixComparison": {
        "inMendix": "Mendix developers overriding Atlas UI styles often wonder why custom classes inside <code>custom.scss</code> lose to Atlas selectors like <code>.mx-datagrid .mx-datagrid-head-wrapper</code>.",
        "inFullStack": "Understanding CSS specificity lets you cleanly match or lower selector weight (e.g., BEM classes or Tailwind utilities) instead of resorting to <code>!important</code>.",
        "mentalBridge": "Think of CSS specificity <code>[A, B, C]</code> like a 3-digit version number: <code>1.0.0</code> (one <code>#id</code>) always beats <code>0.99.0</code> (99 classes)!"
      },
      "mendixRosetta": {
        "title": "Mendix Equivalent: Overriding Atlas UI .mx-* Selectors in custom.scss",
        "explanation": "Atlas UI stylesheets use nested .mx-* classes. Knowing how [A, B, C] specificity compares explains every CSS override without guessing."
      },
      "realtimeExample": {
        "title": "NexusTrade: Diagnosing Why .btn-buy Lost to #order-panel button",
        "scenario": "Comparing #order-panel button ([1, 0, 1]) against .trade-form .btn.btn-buy ([0, 3, 0])—even with 3 classes, the single #id wins.",
        "code": "/* Specificity [1, 0, 1] -> WINS! */\n#order-panel button { background: #475569; }\n\n/* Specificity [0, 3, 0] -> LOSES even if declared later! */\n.trade-form .btn.btn-buy { background: #10b981; }",
        "walkthrough": "Comparing column A first: <code>1 &gt; 0</code>, so <code>#order-panel button</code> wins regardless of source order. That is why modern CSS avoids styling with <code>#id</code> selectors."
      },
      "interviewQuestions": [
        {
          "targetFirms": "Amazon / Flipkart / Meta",
          "question": "Does a selector with 11 classes (`.a.b.c.d.e.f.g.h.i.j.k`) beat a selector with 1 ID (`#header`)?",
          "whatInterviewerExpects": "Explaining that specificity columns do NOT carry over in base-10: `[1, 0, 0]` always beats `[0, 11, 0]`.",
          "trapToAvoid": "Calculating `11 * 10 = 110 > 100` and claiming 11 classes beat 1 ID.",
          "modelAnswer": "No! Specificity is compared column-by-column like `[A, B, C]`, not as base-10 arithmetic. `[1, 0, 0]` beats `[0, 11, 0]` because `1 > 0` in the ID column."
        },
        {
          "targetFirms": "Atlassian / Airbnb",
          "question": "What is the specificity of `:where(...)` vs `:is(...)` in modern CSS?",
          "whatInterviewerExpects": "Knowing `:where()` always has 0 specificity (ideal for reset/library defaults), while `:is()` takes the highest specificity of its arguments.",
          "trapToAvoid": "Saying both have zero specificity.",
          "modelAnswer": "`:where(.card, #hero)` always has `[0, 0, 0]` specificity, making library defaults trivial to override. `:is(.card, #hero)` adopts the highest specificity among its arguments (`[1, 0, 0]` in that example)."
        }
      ],
      "interviewQuestion": {
        "targetFirms": "Amazon / Flipkart / Meta",
        "question": "Does a selector with 11 classes (`.a.b.c.d.e.f.g.h.i.j.k`) beat a selector with 1 ID (`#header`)?",
        "whatInterviewerExpects": "Explaining that specificity columns do NOT carry over in base-10: `[1, 0, 0]` always beats `[0, 11, 0]`.",
        "trapToAvoid": "Calculating `11 * 10 = 110 > 100` and claiming 11 classes beat 1 ID.",
        "modelAnswer": "No! Specificity is compared column-by-column like `[A, B, C]`, not as base-10 arithmetic. `[1, 0, 0]` beats `[0, 11, 0]` because `1 > 0` in the ID column."
      },
      "problemStatement": "<p>Implement <code>compareCssSpecificity(selectorA, selectorB)</code> to calculate <code>[a, b, c]</code> specificity tuples and determine the winner.</p>\n      <p>For each selector string (supporting <code>#id</code>, <code>.class</code>, <code>[attr]</code>, <code>:pseudo</code>, <code>::pseudoEl</code>, tag names, <code>*</code>, and combinators <code> </code>, <code>&gt;</code>, <code>+</code>, <code>~</code>):</p>\n      <ul>\n        <li><code>a</code> = count of <code>#id</code> tokens</li>\n        <li><code>b</code> = count of <code>.class</code> + <code>[attr]</code> + single-colon <code>:pseudo-class</code> tokens</li>\n        <li><code>c</code> = count of element tag names + double-colon <code>::pseudo-element</code> tokens (ignore <code>*</code>)</li>\n      </ul>\n      <p>Compare tuple <code>A</code> vs <code>B</code> left-to-right; set <code>winner</code> to <code>'A'</code>, <code>'B'</code>, or <code>'TIE'</code>. Return <code>{ specificityA, specificityB, winner }</code>.</p>",
      "functionName": "compareCssSpecificity",
      "starterCode": "/**\n * Computes [id, classAttrPseudo, tag] specificity tuples and declares A, B, or TIE.\n * @param {string} selectorA\n * @param {string} selectorB\n * @returns {{ specificityA: number[], specificityB: number[], winner: 'A'|'B'|'TIE' }}\n */\nfunction compareCssSpecificity(selectorA, selectorB) {\n  // Implement here\n}",
      "referenceSolution": "function compareCssSpecificity(selectorA, selectorB) {\n  function calcSpecificity(sel) {\n    let working = String(sel || '');\n    let a = 0;\n    let b = 0;\n    let c = 0;\n\n    // 1. Extract attribute selectors [attr...]\n    working = working.replace(/\\[[^\\]]+\\]/g, function() {\n      b += 1;\n      return ' ';\n    });\n    // 2. Extract ::pseudo-elements (must run before single :pseudo-class)\n    working = working.replace(/::[a-zA-Z0-9_-]+/g, function() {\n      c += 1;\n      return ' ';\n    });\n    // 3. Extract #id selectors\n    working = working.replace(/#[a-zA-Z0-9_-]+/g, function() {\n      a += 1;\n      return ' ';\n    });\n    // 4. Extract .class selectors\n    working = working.replace(/\\.[a-zA-Z0-9_-]+/g, function() {\n      b += 1;\n      return ' ';\n    });\n    // 5. Extract :pseudo-class selectors\n    working = working.replace(/:[a-zA-Z0-9_-]+(?:\\([^)]*\\))?/g, function() {\n      b += 1;\n      return ' ';\n    });\n    // 6. Remove combinators and *\n    working = working.replace(/[>+~*]/g, ' ');\n    const tags = working.trim().split(/\\s+/).filter(Boolean);\n    c += tags.length;\n\n    return [a, b, c];\n  }\n\n  const specificityA = calcSpecificity(selectorA);\n  const specificityB = calcSpecificity(selectorB);\n\n  let winner = 'TIE';\n  for (let i = 0; i < 3; i++) {\n    if (specificityA[i] > specificityB[i]) {\n      winner = 'A';\n      break;\n    } else if (specificityB[i] > specificityA[i]) {\n      winner = 'B';\n      break;\n    }\n  }\n\n  return { specificityA, specificityB, winner };\n}",
      "hints": [
        "Match ::pseudo-elements before :pseudo-classes so ::before counts as 1 tag-level (c) rather than a pseudo-class (b).",
        "Strip [attr], #id, .class, ::pseudoEl, :pseudoClass, and combinators first; remaining non-empty tokens are element tags."
      ],
      "tests": [
        {
          "description": "One ID beats multiple chained classes",
          "input": [
            "#order-panel button",
            ".trade-form .btn.btn-buy:hover"
          ],
          "expected": {
            "specificityA": [
              1,
              0,
              1
            ],
            "specificityB": [
              0,
              4,
              0
            ],
            "winner": "A"
          }
        },
        {
          "description": "Handles attributes, pseudo-elements, and universal selector",
          "input": [
            "* > div.card::before",
            "input[type=\"number\"].qty-input"
          ],
          "expected": {
            "specificityA": [
              0,
              1,
              2
            ],
            "specificityB": [
              0,
              2,
              1
            ],
            "winner": "B"
          }
        },
        {
          "description": "Detects exact TIE in specificity",
          "input": [
            "nav > ul li.active",
            "header ul > li:first-child"
          ],
          "expected": {
            "specificityA": [
              0,
              1,
              3
            ],
            "specificityB": [
              0,
              1,
              3
            ],
            "winner": "TIE"
          }
        }
      ]
    },
    {
      "id": "found-28",
      "title": "CSS Box Model Sizing (content-box vs. border-box)",
      "tier": "Tier 3: HTML5, Browser DOM & CSS Layout",
      "difficulty": "Beginner",
      "xp": 150,
      "beginnerGuide": "<h3>Why Two 50%-Width Cards Wrap onto Two Lines</h3>\n      <p>You put two cards side-by-side in a 1000px container, each with <code>width: 500px; padding: 20px; border: 2px solid;</code>. Suddenly the second card drops onto the next row! Why? Because by default, CSS uses <code>box-sizing: content-box</code>—meaning <code>500px</code> only sizes the inner text area, and padding + border <em>add extra pixels on top</em> (544px total!).</p>\n      <h4>What Breaks in Real Apps Without <code>box-sizing: border-box</code></h4>\n      <ul>\n        <li><strong>Unexpected Wrapping &amp; Horizontal Scroll:</strong> Adding <code>1px</code> border to a <code>100%</code> width input pushes it out to <code>100% + 2px</code>.</li>\n      </ul>\n      <h4>Step-by-Step Mental Model</h4>\n      <ol>\n        <li><strong><code>content-box</code> (CSS default):</strong> Declared <code>width</code> = content only! Visible box = <code>width + 2*padding + 2*border</code>.</li>\n        <li><strong><code>border-box</code> (Modern reset standard):</strong> Declared <code>width</code> = total visible border-box! Content shrinks inside to <code>width - 2*padding - 2*border</code>.</li>\n        <li><strong><code>margin</code> is always outside:</strong> Margins add spacing outside the border in BOTH modes!</li>\n      </ol>",
      "conceptExplanation": "<p>Every HTML element is rendered as 4 concentric boxes: <strong>content → padding → border → margin</strong>.</p>\n      <ul>\n        <li>In <code>content-box</code>: <code>borderBoxWidth = width + 2*padding + 2*border</code>.</li>\n        <li>In <code>border-box</code>: <code>borderBoxWidth = width</code>, and <code>contentWidth = Math.max(0, width - 2*padding - 2*border)</code>.</li>\n        <li>Total layout footprint always adds <code>2*margin</code> outside <code>borderBoxWidth</code>.</li>\n      </ul>",
      "mendixComparison": {
        "inMendix": "Atlas UI includes <code>* { box-sizing: border-box; }</code> globally so Mendix Layout Grid columns never break when you add padding or borders.",
        "inFullStack": "When writing standalone CSS or custom component libraries, you must include the <code>box-sizing: border-box</code> reset yourself—otherwise every element defaults to <code>content-box</code>.",
        "mentalBridge": "<code>border-box</code> works like a picture frame whose outer dimensions stay 500px wide even when you add thicker matting (padding) inside."
      },
      "mendixRosetta": {
        "title": "Mendix Equivalent: Atlas Global box-sizing: border-box Reset",
        "explanation": "Atlas UI sets border-box globally so padding stays inside container widths. Knowing the math behind both modes prevents layout wrapping bugs."
      },
      "realtimeExample": {
        "title": "NexusTrade: Exact Two-Column Card Math",
        "scenario": "Ensuring a 400px widget card with 16px padding and 2px border occupies exactly 400px visible width via border-box.",
        "code": ".order-card {\n  box-sizing: border-box;\n  width: 400px;\n  padding: 16px;\n  border: 2px solid #cbd5e1;\n  margin: 10px;\n  /* Visible border box = 400px; inner content = 400 - 32 - 4 = 364px */\n}",
        "walkthrough": "Because <code>border-box</code> absorbs padding and border inside <code>400px</code>, two <code>50%</code> cards fit side-by-side cleanly."
      },
      "interviewQuestions": [
        {
          "targetFirms": "Amazon / Flipkart / Zomato",
          "question": "Why do virtually all modern CSS frameworks include `*, *::before, *::after { box-sizing: border-box; }` at the top of their reset?",
          "whatInterviewerExpects": "Explaining that `content-box` adds padding and border outside declared `width`/`height`, breaking percentage grids and 100%-width inputs.",
          "trapToAvoid": "Saying `border-box` includes `margin` inside `width`. (Margin is NEVER inside `width`!)",
          "modelAnswer": "With CSS’s default `content-box`, adding `padding: 16px` or `border: 1px` to a `width: 50%` column makes it wider than 50% and forces wrapping. `border-box` keeps declared `width`/`height` equal to content + padding + border (excluding margin), making responsive sizing predictable."
        },
        {
          "targetFirms": "Meta / Atlassian",
          "question": "What is \"margin collapsing\" in vertical block layout?",
          "whatInterviewerExpects": "Knowing adjacent vertical margins between block siblings collapse to `max(m1, m2)` rather than `m1 + m2`, while Flexbox/Grid children do NOT collapse margins.",
          "trapToAvoid": "Saying horizontal left/right margins also collapse.",
          "modelAnswer": "When two vertically stacked block elements have `margin-bottom: 20px` and `margin-top: 30px`, their vertical margins collapse into `max(20, 30) = 30px` instead of 50px. Horizontal margins never collapse, and margins inside Flex or Grid containers do not collapse either."
        }
      ],
      "interviewQuestion": {
        "targetFirms": "Amazon / Flipkart / Zomato",
        "question": "Why do virtually all modern CSS frameworks include `*, *::before, *::after { box-sizing: border-box; }` at the top of their reset?",
        "whatInterviewerExpects": "Explaining that `content-box` adds padding and border outside declared `width`/`height`, breaking percentage grids and 100%-width inputs.",
        "trapToAvoid": "Saying `border-box` includes `margin` inside `width`. (Margin is NEVER inside `width`!)",
        "modelAnswer": "With CSS’s default `content-box`, adding `padding: 16px` or `border: 1px` to a `width: 50%` column makes it wider than 50% and forces wrapping. `border-box` keeps declared `width`/`height` equal to content + padding + border (excluding margin), making responsive sizing predictable."
      },
      "problemStatement": "<p>Implement <code>calculateBoxDimensions(spec)</code> to compute exact inner, visible, and total footprint dimensions under <code>'content-box'</code> vs. <code>'border-box'</code>.</p>\n      <p>Given uniform <code>spec = { width, height, padding, border, margin, boxSizing }</code>:</p>\n      <ul>\n        <li>If <code>boxSizing === 'content-box'</code>:\n          <ul>\n            <li><code>contentWidth = width</code>, <code>contentHeight = height</code></li>\n            <li><code>borderBoxWidth = width + 2 * padding + 2 * border</code></li>\n            <li><code>borderBoxHeight = height + 2 * padding + 2 * border</code></li>\n          </ul>\n        </li>\n        <li>If <code>boxSizing === 'border-box'</code>:\n          <ul>\n            <li><code>borderBoxWidth = width</code>, <code>borderBoxHeight = height</code></li>\n            <li><code>contentWidth = Math.max(0, width - 2 * padding - 2 * border)</code></li>\n            <li><code>contentHeight = Math.max(0, height - 2 * padding - 2 * border)</code></li>\n          </ul>\n        </li>\n        <li>In both modes: <code>footprintWidth = borderBoxWidth + 2 * margin</code> and <code>footprintHeight = borderBoxHeight + 2 * margin</code>.</li>\n      </ul>\n      <p>Return <code>{ contentWidth, contentHeight, borderBoxWidth, borderBoxHeight, footprintWidth, footprintHeight }</code>.</p>",
      "functionName": "calculateBoxDimensions",
      "starterCode": "/**\n * Computes CSS Box Model content, border-box, and total margin footprint sizes.\n * @param {{width: number, height: number, padding: number, border: number, margin: number, boxSizing: 'content-box'|'border-box'}} spec\n * @returns {{ contentWidth: number, contentHeight: number, borderBoxWidth: number, borderBoxHeight: number, footprintWidth: number, footprintHeight: number }}\n */\nfunction calculateBoxDimensions(spec) {\n  // Implement here\n}",
      "referenceSolution": "function calculateBoxDimensions(spec) {\n  const extra = 2 * spec.padding + 2 * spec.border;\n  let contentWidth;\n  let contentHeight;\n  let borderBoxWidth;\n  let borderBoxHeight;\n\n  if (spec.boxSizing === 'border-box') {\n    borderBoxWidth = spec.width;\n    borderBoxHeight = spec.height;\n    contentWidth = Math.max(0, spec.width - extra);\n    contentHeight = Math.max(0, spec.height - extra);\n  } else {\n    contentWidth = spec.width;\n    contentHeight = spec.height;\n    borderBoxWidth = spec.width + extra;\n    borderBoxHeight = spec.height + extra;\n  }\n\n  return {\n    contentWidth,\n    contentHeight,\n    borderBoxWidth,\n    borderBoxHeight,\n    footprintWidth: borderBoxWidth + 2 * spec.margin,\n    footprintHeight: borderBoxHeight + 2 * spec.margin\n  };\n}",
      "hints": [
        "Remember both left+right (and top+bottom) count twice: extra = 2 * padding + 2 * border.",
        "Margin is always added outside borderBoxWidth/Height in both boxSizing modes."
      ],
      "tests": [
        {
          "description": "Expands border-box outward in content-box mode",
          "input": [
            {
              "width": 300,
              "height": 100,
              "padding": 16,
              "border": 2,
              "margin": 10,
              "boxSizing": "content-box"
            }
          ],
          "expected": {
            "contentWidth": 300,
            "contentHeight": 100,
            "borderBoxWidth": 336,
            "borderBoxHeight": 136,
            "footprintWidth": 356,
            "footprintHeight": 156
          }
        },
        {
          "description": "Absorbs padding and border inside width/height in border-box mode",
          "input": [
            {
              "width": 300,
              "height": 100,
              "padding": 16,
              "border": 2,
              "margin": 10,
              "boxSizing": "border-box"
            }
          ],
          "expected": {
            "contentWidth": 264,
            "contentHeight": 64,
            "borderBoxWidth": 300,
            "borderBoxHeight": 100,
            "footprintWidth": 320,
            "footprintHeight": 120
          }
        },
        {
          "description": "Clamps inner content dimensions to 0 when padding exceeds border-box size",
          "input": [
            {
              "width": 20,
              "height": 20,
              "padding": 15,
              "border": 2,
              "margin": 0,
              "boxSizing": "border-box"
            }
          ],
          "expected": {
            "contentWidth": 0,
            "contentHeight": 0,
            "borderBoxWidth": 20,
            "borderBoxHeight": 20,
            "footprintWidth": 20,
            "footprintHeight": 20
          }
        }
      ]
    },
    {
      "id": "found-29",
      "title": "Responsive Breakpoints & Mobile-First Cascade",
      "tier": "Tier 3: HTML5, Browser DOM & CSS Layout",
      "difficulty": "Beginner",
      "xp": 150,
      "beginnerGuide": "<h3>How Mobile-First Media Queries Work</h3>\n      <p>Users open NexusTrade on 375px phones, 768px tablets, and 1440px ultrawide trading monitors. Instead of building three separate websites, <strong>Responsive Web Design</strong> adapts one layout using CSS <code>@media (min-width: ...)</code> breakpoints.</p>\n      <h4>What Breaks in Real Apps When Breakpoints Are Misordered</h4>\n      <ul>\n        <li><strong>Shadowed Breakpoints:</strong> In CSS, when two <code>@media (min-width: ...)</code> rules both match a 1400px screen, the <em>last</em> one in source order wins—writing <code>1024px</code> after <code>1280px</code> breaks desktop layouts!</li>\n        <li><strong>Desktop-First Bloat:</strong> Overriding 4-column desktop CSS back down to 1 column on mobile causes fragile overrides.</li>\n      </ul>\n      <h4>Step-by-Step Mental Model</h4>\n      <ol>\n        <li><strong>Start with Mobile Base (<code>minWidth: 0</code>):</strong> 1 column stacked vertically.</li>\n        <li><strong>Cascade Upward:</strong> Sort breakpoints ascending (<code>640px</code>, <code>768px</code>, <code>1024px</code>, <code>1280px</code>).</li>\n        <li><strong>Highest Qualifying Match Wins:</strong> Pick the breakpoint with the largest <code>minWidth &lt;= viewportWidth</code>!</li>\n      </ol>",
      "conceptExplanation": "<p><strong>Mobile-first responsive design</strong> applies base styles at <code>0px</code> and layers progressive overrides via ascending <code>min-width</code> breakpoints (like Tailwind's <code>sm:</code>, <code>md:</code>, <code>lg:</code>, <code>xl:</code>).</p>\n      <ul>\n        <li>At any <code>viewportWidth</code>, all breakpoints with <code>minWidth &lt;= viewportWidth</code> match.</li>\n        <li>The highest matching <code>minWidth</code> determines the active layout configuration.</li>\n      </ul>",
      "mendixComparison": {
        "inMendix": "Mendix Layout Grid assigns <code>col-xs-12 col-md-6 col-lg-3</code> classes (which compile to mobile-first <code>@media (min-width: ...)</code> queries in Bootstrap/Atlas).",
        "inFullStack": "In Tailwind CSS and responsive React hooks (<code>matchMedia</code>), you declare mobile-first breakpoints (`sm:grid-cols-2 lg:grid-cols-4`) using the exact same ascending <code>min-width</code> cascade.",
        "mentalBridge": "<code>grid-cols-1 md:grid-cols-2 lg:grid-cols-4</code> in Tailwind maps 1-to-1 to Mendix's <code>col-12 col-md-6 col-lg-3</code>!"
      },
      "mendixRosetta": {
        "title": "Mendix Equivalent: Responsive Layout Grid (col-xs / col-md / col-lg)",
        "explanation": "Bootstrap/Atlas responsive column classes are built directly on top of mobile-first min-width media queries."
      },
      "realtimeExample": {
        "title": "NexusTrade: Adaptive Watchlist Grid Columns",
        "scenario": "Scaling watchlist cards from 1 column on phones to 2 on tablets and 4 on desktop monitors using mobile-first breakpoints.",
        "code": ".watchlist-grid { display: grid; grid-template-columns: 1fr; }\n@media (min-width: 768px) {\n  .watchlist-grid { grid-template-columns: repeat(2, 1fr); }\n}\n@media (min-width: 1280px) {\n  .watchlist-grid { grid-template-columns: repeat(4, 1fr); }\n}",
        "walkthrough": "On a 1440px monitor, both 768px and 1280px match, and the highest matching breakpoint (1280px -> 4 columns) takes effect."
      },
      "interviewQuestions": [
        {
          "targetFirms": "Airbnb / Swiggy / Meta",
          "question": "Why do Tailwind CSS and Bootstrap favor mobile-first (`min-width`) media queries over desktop-first (`max-width`)?",
          "whatInterviewerExpects": "Mobile devices download/apply minimal base styles without undoing complex multi-column desktop CSS, and cascading upward is predictable.",
          "trapToAvoid": "Saying `min-width` is faster for the GPU to render.",
          "modelAnswer": "Mobile-first (`min-width`) keeps the base layout simple (1 column, linear flow) and layers multi-column enhancements progressively as screen width increases. Desktop-first forces mobile styles to reset/undo margins, grids, and floats—creating bloated CSS and harder specificity overrides."
        },
        {
          "targetFirms": "Google / Vercel",
          "question": "In JavaScript, why should you use `window.matchMedia(\"(min-width: 768px)\")` instead of polling `window.innerWidth` on every `resize` event?",
          "whatInterviewerExpects": "`matchMedia` change events fire ONLY when crossing the breakpoint boundary, avoiding expensive per-pixel resize reflows.",
          "trapToAvoid": "Saying `window.innerWidth` doesn’t update on resize.",
          "modelAnswer": "The `resize` event fires dozens of times per second as the user drags a window, causing layout thrashing if unthrottled. `window.matchMedia(...).addEventListener(\"change\", ...)` fires strictly once when the viewport crosses the breakpoint threshold."
        }
      ],
      "interviewQuestion": {
        "targetFirms": "Airbnb / Swiggy / Meta",
        "question": "Why do Tailwind CSS and Bootstrap favor mobile-first (`min-width`) media queries over desktop-first (`max-width`)?",
        "whatInterviewerExpects": "Mobile devices download/apply minimal base styles without undoing complex multi-column desktop CSS, and cascading upward is predictable.",
        "trapToAvoid": "Saying `min-width` is faster for the GPU to render.",
        "modelAnswer": "Mobile-first (`min-width`) keeps the base layout simple (1 column, linear flow) and layers multi-column enhancements progressively as screen width increases. Desktop-first forces mobile styles to reset/undo margins, grids, and floats—creating bloated CSS and harder specificity overrides."
      },
      "problemStatement": "<p>Implement <code>resolveResponsiveColumns(viewportWidth, breakpoints)</code> to evaluate mobile-first (<code>min-width</code>) breakpoints—even if the input array is passed unsorted.</p>\n      <ul>\n        <li><code>breakpoints</code> is an array of <code>{ minWidth: number, columns: number, layoutName: string }</code>.</li>\n        <li>Filter for all entries where <code>bp.minWidth &lt;= viewportWidth</code>, and choose the one with the <strong>highest</strong> <code>minWidth</code>.</li>\n        <li>If no breakpoint matches (e.g. <code>viewportWidth</code> is smaller than the smallest <code>minWidth</code>), return <code>{ columns: 1, layoutName: 'mobile-fallback', matchedMinWidth: 0 }</code>.</li>\n      </ul>\n      <p>Otherwise return <code>{ columns: best.columns, layoutName: best.layoutName, matchedMinWidth: best.minWidth }</code>.</p>",
      "functionName": "resolveResponsiveColumns",
      "starterCode": "/**\n * Resolves the active mobile-first breakpoint for a given viewport width.\n * @param {number} viewportWidth\n * @param {Array<{minWidth: number, columns: number, layoutName: string}>} breakpoints\n * @returns {{ columns: number, layoutName: string, matchedMinWidth: number }}\n */\nfunction resolveResponsiveColumns(viewportWidth, breakpoints) {\n  // Implement here\n}",
      "referenceSolution": "function resolveResponsiveColumns(viewportWidth, breakpoints) {\n  let best = null;\n  for (let i = 0; i < breakpoints.length; i++) {\n    const bp = breakpoints[i];\n    if (bp.minWidth <= viewportWidth) {\n      if (!best || bp.minWidth > best.minWidth) {\n        best = bp;\n      }\n    }\n  }\n  if (!best) {\n    return { columns: 1, layoutName: 'mobile-fallback', matchedMinWidth: 0 };\n  }\n  return {\n    columns: best.columns,\n    layoutName: best.layoutName,\n    matchedMinWidth: best.minWidth\n  };\n}",
      "hints": [
        "Track the best matching breakpoint where bp.minWidth <= viewportWidth and bp.minWidth > best.minWidth.",
        "Do not assume the input breakpoints array is already sorted."
      ],
      "tests": [
        {
          "description": "Selects highest matching minWidth even from unsorted breakpoints",
          "input": [
            1200,
            [
              {
                "minWidth": 1280,
                "columns": 4,
                "layoutName": "xl-desk"
              },
              {
                "minWidth": 768,
                "columns": 2,
                "layoutName": "tablet"
              },
              {
                "minWidth": 1024,
                "columns": 3,
                "layoutName": "laptop"
              },
              {
                "minWidth": 0,
                "columns": 1,
                "layoutName": "mobile"
              }
            ]
          ],
          "expected": {
            "columns": 3,
            "layoutName": "laptop",
            "matchedMinWidth": 1024
          }
        },
        {
          "description": "Matches exact boundary width inclusively (>= minWidth)",
          "input": [
            768,
            [
              {
                "minWidth": 0,
                "columns": 1,
                "layoutName": "mobile"
              },
              {
                "minWidth": 768,
                "columns": 2,
                "layoutName": "tablet"
              }
            ]
          ],
          "expected": {
            "columns": 2,
            "layoutName": "tablet",
            "matchedMinWidth": 768
          }
        },
        {
          "description": "Returns mobile-fallback when no breakpoint qualifies",
          "input": [
            320,
            [
              {
                "minWidth": 640,
                "columns": 2,
                "layoutName": "sm"
              }
            ]
          ],
          "expected": {
            "columns": 1,
            "layoutName": "mobile-fallback",
            "matchedMinWidth": 0
          }
        }
      ]
    },
    {
      "id": "found-30",
      "title": "Browser localStorage Serialization & Quota Guard",
      "tier": "Tier 3: HTML5, Browser DOM & CSS Layout",
      "difficulty": "Beginner",
      "xp": 150,
      "beginnerGuide": "<h3>Why <code>localStorage</code> Only Stores Strings (And Can Throw!)</h3>\n      <p>Browser <code>localStorage</code> lets your React/JS app remember user settings, watchlists, and draft orders across page refreshes. However, beginners make three costly mistakes when using it:</p>\n      <h4>What Breaks in Real Apps with Naive <code>localStorage</code></h4>\n      <ul>\n        <li><strong><code>[object Object]</code> Bug:</strong> Calling <code>localStorage.setItem('watchlist', ['AAPL', 'MSFT'])</code> converts the array into the string <code>\"AAPL,MSFT\"</code>—or worse, <code>\"[object Object]\"</code> for objects! You MUST use <code>JSON.stringify()</code> and <code>JSON.parse()</code>.</li>\n        <li><strong>Corrupted Data Crash:</strong> If cached JSON in the user's browser gets corrupted or manually edited, an unguarded <code>JSON.parse()</code> crashes your entire app on startup!</li>\n        <li><strong>QuotaExceededError:</strong> <code>localStorage</code> has a strict ~5MB limit and is <strong>synchronous</strong>—writing past the quota throws an exception!</li>\n      </ul>\n      <h4>Step-by-Step Mental Model</h4>\n      <ol>\n        <li><strong>Read Safely:</strong> Wrap <code>JSON.parse(raw)</code> in <code>try/catch</code> and fall back to a clean default array/object if corrupted.</li>\n        <li><strong>Serialize &amp; Check Quota:</strong> Compute <code>JSON.stringify(data).length</code> before committing; reject cleanly if it exceeds <code>maxBytes</code>.</li>\n      </ol>",
      "conceptExplanation": "<p>Browser Web Storage (<code>localStorage</code> / <code>sessionStorage</code>) is a synchronous key-value store accepting <strong>strings only</strong>.</p>\n      <ul>\n        <li>Always serialize structured state with <code>JSON.stringify()</code> and wrap <code>JSON.parse()</code> in <code>try/catch</code> for resilience.</li>\n        <li>Enforce payload size budgets (<code>QuotaExceededError</code> protection) and never store unencrypted JWT secrets or PII if XSS risk exists.</li>\n      </ul>",
      "mendixComparison": {
        "inMendix": "Mendix Offline-First Native/PWA apps store local entities in SQLite/IndexedDB automatically; web apps use browser session cookies managed by the Mendix Client.",
        "inFullStack": "In browser React apps, lightweight client preferences (theme, pinned watchlist tickers) are persisted explicitly into <code>localStorage</code> via JSON serialization.",
        "mentalBridge": "Think of <code>localStorage</code> as a tiny synchronous string-only key-value drawer in the browser—you must pack objects with <code>JSON.stringify</code> going in and unpack with <code>try/catch JSON.parse</code> coming out."
      },
      "mendixRosetta": {
        "title": "Mendix Equivalent: Client-Side Persistent Preferences vs. localStorage JSON",
        "explanation": "Where Mendix stores client state in session entities or offline SQLite, standard web apps persist UI preferences in localStorage with explicit JSON serialization and quota guards."
      },
      "realtimeExample": {
        "title": "NexusTrade: Fault-Tolerant Watchlist Persistence",
        "scenario": "Loading existing cached watchlist JSON (recovering safely if corrupted), adding new ticker, and checking storage byte quota before writing.",
        "code": "function saveWatchlistSafe(rawExisting, newSymbol, maxBytes) {\n  let list = [];\n  try {\n    const parsed = rawExisting ? JSON.parse(rawExisting) : [];\n    if (Array.isArray(parsed)) list = parsed;\n  } catch {\n    list = []; // Self-heal corrupted storage\n  }\n  if (!list.includes(newSymbol)) list.push(newSymbol);\n  const serialized = JSON.stringify(list);\n  if (serialized.length > maxBytes) {\n    return { saved: false, error: 'QUOTA_EXCEEDED' };\n  }\n  return { saved: true, payload: serialized };\n}",
        "walkthrough": "Notice the self-healing <code>try/catch</code> when reading <code>rawExisting</code>—even if an older app version wrote broken JSON, the user is never locked out of the app."
      },
      "interviewQuestions": [
        {
          "targetFirms": "Amazon / Flipkart / Meta",
          "question": "Compare `localStorage`, `sessionStorage`, and HTTP Cookies (`HttpOnly`) in terms of lifetime, capacity, and security.",
          "whatInterviewerExpects": "Exact lifetime (persistent vs tab vs expiry), capacity (~5MB vs ~4KB), automatic network header transmission (cookies only), and XSS vs CSRF security trade-offs.",
          "trapToAvoid": "Recommending storing sensitive auth refresh tokens in `localStorage`.",
          "modelAnswer": "`localStorage` persists across restarts (~5MB) and is accessible by any JS on the origin (vulnerable to XSS!). `sessionStorage` (~5MB) is scoped to a single browser tab. Cookies (~4KB) are sent automatically with matching HTTP requests; setting `HttpOnly; Secure; SameSite=Lax` prevents JS/XSS theft of session tokens."
        },
        {
          "targetFirms": "Uber / Atlassian",
          "question": "Why can writing large blobs to `localStorage` freeze UI animations?",
          "whatInterviewerExpects": "Recognizing `localStorage` is a synchronous blocking I/O API on the browser main thread (unlike asynchronous IndexedDB).",
          "trapToAvoid": "Saying `localStorage` runs in a background Web Worker.",
          "modelAnswer": "`localStorage` reads and writes synchronously on the browser’s main UI thread (and `JSON.stringify` on megabytes of data blocks JS execution too). For large datasets or offline caches, use asynchronous IndexedDB instead."
        }
      ],
      "interviewQuestion": {
        "targetFirms": "Amazon / Flipkart / Meta",
        "question": "Compare `localStorage`, `sessionStorage`, and HTTP Cookies (`HttpOnly`) in terms of lifetime, capacity, and security.",
        "whatInterviewerExpects": "Exact lifetime (persistent vs tab vs expiry), capacity (~5MB vs ~4KB), automatic network header transmission (cookies only), and XSS vs CSRF security trade-offs.",
        "trapToAvoid": "Recommending storing sensitive auth refresh tokens in `localStorage`.",
        "modelAnswer": "`localStorage` persists across restarts (~5MB) and is accessible by any JS on the origin (vulnerable to XSS!). `sessionStorage` (~5MB) is scoped to a single browser tab. Cookies (~4KB) are sent automatically with matching HTTP requests; setting `HttpOnly; Secure; SameSite=Lax` prevents JS/XSS theft of session tokens."
      },
      "problemStatement": "<p>Implement <code>persistWatchlistToStorage(rawExisting, symbolToAdd, maxBytes)</code> to simulate resilient <code>localStorage</code> read/merge/quota validation.</p>\n      <ul>\n        <li>Attempt to parse <code>rawExisting</code> with <code>JSON.parse</code> inside <code>try/catch</code>:\n          <ul>\n            <li>If <code>rawExisting</code> is empty/null/invalid JSON or not an Array of strings, recover with <code>recovered = true</code> (only if <code>rawExisting</code> was non-empty &amp; invalid/non-array) and start from <code>[]</code>.</li>\n          </ul>\n        </li>\n        <li>Normalize <code>symbolToAdd</code> (<code>trim().toUpperCase()</code>); append it to the list if non-empty and not already included.</li>\n        <li>Serialize with <code>JSON.stringify(nextList)</code> and compute <code>bytesUsed = serialized.length</code>.</li>\n        <li>If <code>bytesUsed &gt; maxBytes</code>, return <code>{ stored: false, serialized: null, items: nextList, bytesUsed, recovered, error: 'QUOTA_EXCEEDED' }</code>.</li>\n        <li>Otherwise return <code>{ stored: true, serialized, items: nextList, bytesUsed, recovered, error: null }</code>.</li>\n      </ul>",
      "functionName": "persistWatchlistToStorage",
      "starterCode": "/**\n * Simulates fault-tolerant localStorage JSON read, merge, and byte-quota enforcement.\n * @param {string|null} rawExisting\n * @param {string} symbolToAdd\n * @param {number} maxBytes\n * @returns {{ stored: boolean, serialized: string|null, items: string[], bytesUsed: number, recovered: boolean, error: string|null }}\n */\nfunction persistWatchlistToStorage(rawExisting, symbolToAdd, maxBytes) {\n  // Implement here\n}",
      "referenceSolution": "function persistWatchlistToStorage(rawExisting, symbolToAdd, maxBytes) {\n  let items = [];\n  let recovered = false;\n\n  if (rawExisting !== null && rawExisting !== undefined && rawExisting !== '') {\n    try {\n      const parsed = JSON.parse(rawExisting);\n      if (Array.isArray(parsed) && parsed.every(function(x) { return typeof x === 'string'; })) {\n        items = parsed.slice();\n      } else {\n        recovered = true;\n      }\n    } catch (e) {\n      recovered = true;\n    }\n  }\n\n  const normalized = String(symbolToAdd || '').trim().toUpperCase();\n  if (normalized && !items.includes(normalized)) {\n    items.push(normalized);\n  }\n\n  const serialized = JSON.stringify(items);\n  const bytesUsed = serialized.length;\n\n  if (bytesUsed > maxBytes) {\n    return {\n      stored: false,\n      serialized: null,\n      items,\n      bytesUsed,\n      recovered,\n      error: 'QUOTA_EXCEEDED'\n    };\n  }\n\n  return {\n    stored: true,\n    serialized,\n    items,\n    bytesUsed,\n    recovered,\n    error: null\n  };\n}",
      "hints": [
        "Wrap JSON.parse(rawExisting) in try/catch and verify Array.isArray(parsed) with string elements.",
        "Set recovered = true only when rawExisting was non-empty and failed JSON/array validation."
      ],
      "tests": [
        {
          "description": "Parses existing JSON watchlist, appends unique symbol, and serializes within quota",
          "input": [
            "[\"AAPL\",\"MSFT\"]",
            " nvda ",
            100
          ],
          "expected": {
            "stored": true,
            "serialized": "[\"AAPL\",\"MSFT\",\"NVDA\"]",
            "items": [
              "AAPL",
              "MSFT",
              "NVDA"
            ],
            "bytesUsed": 22,
            "recovered": false,
            "error": null
          }
        },
        {
          "description": "Self-heals corrupted JSON storage cleanly",
          "input": [
            "{broken_json",
            "TSLA",
            50
          ],
          "expected": {
            "stored": true,
            "serialized": "[\"TSLA\"]",
            "items": [
              "TSLA"
            ],
            "bytesUsed": 8,
            "recovered": true,
            "error": null
          }
        },
        {
          "description": "Blocks write cleanly when serialized payload exceeds maxBytes quota",
          "input": [
            "[\"AAPL\",\"MSFT\"]",
            "GOOGL",
            15
          ],
          "expected": {
            "stored": false,
            "serialized": null,
            "items": [
              "AAPL",
              "MSFT",
              "GOOGL"
            ],
            "bytesUsed": 23,
            "recovered": false,
            "error": "QUOTA_EXCEEDED"
          }
        }
      ]
    },
    {
      "id": "found-31",
      "title": "Raw HTTP/1.1 Request Message Parser",
      "tier": "Tier 4: HTTP, Web Fundamentals & Dev Tooling",
      "difficulty": "Foundation",
      "xp": 175,
      "beginnerGuide": "<h3>What Actually Travels Over the Wire When You Call <code>fetch()</code></h3>\n      <p>In Mendix, you click \"Call REST Service\" and fill out a dialog box. Under the hood, every browser and backend server communicates by sending plain-text (or framed) <strong>HTTP messages</strong> over a TCP socket!</p>\n      <h4>What Breaks in Real Apps Without Understanding HTTP Framing</h4>\n      <ul>\n        <li><strong>Case-Sensitive Header Bugs:</strong> HTTP header names are case-insensitive (<code>Content-Type</code> vs <code>content-type</code>). Servers that forget to lowercase header keys fail to read auth tokens or JSON bodies!</li>\n        <li><strong>Colon Inside Header Values:</strong> Splitting a header line with <code>line.split(':')</code> breaks URLs or timestamps like <code>Host: localhost:3000</code> unless you split only on the <em>first</em> colon!</li>\n      </ul>\n      <h4>Step-by-Step Mental Model</h4>\n      <ol>\n        <li><strong>Request Line:</strong> First line is <code>METHOD /path?query HTTP/1.1</code>.</li>\n        <li><strong>Headers Section:</strong> Lines following until the first blank line (<code>\"\"</code>), each formatted <code>Key: Value</code> (normalize keys lowercase, split on first <code>:</code> only!).</li>\n        <li><strong>Blank Line Separator (<code>\\r\\n\\r\\n</code> or <code>\\n\\n</code>):</strong> Marks the boundary between metadata headers and the optional request <strong>Body</strong>.</li>\n      </ol>",
      "conceptExplanation": "<p>An <strong>HTTP/1.1 request</strong> is a structured text message composed of three parts separated by a blank line:</p>\n      <ul>\n        <li><strong>Request Line:</strong> <code>METHOD SP Request-Target SP HTTP-Version</code>.</li>\n        <li><strong>Header Lines:</strong> Case-insensitive <code>Name: Value</code> pairs (value may itself contain colons, e.g., <code>Host: api.io:8443</code>).</li>\n        <li><strong>Message Body:</strong> Everything after the blank line separator.</li>\n      </ul>",
      "mendixComparison": {
        "inMendix": "Mendix Published REST Services and Call REST actions parse and construct HTTP request lines, headers, and JSON bodies inside the runtime automatically.",
        "inFullStack": "In Express, Fastify, or raw Node <code>http.createServer</code>, you inspect <code>req.method</code>, <code>req.url</code>, lowercased <code>req.headers</code>, and the streamed body directly.",
        "mentalBridge": "Opening the \"HTTP Request\" tab in Chrome DevTools or Postman shows the exact raw HTTP message your Mendix Call REST action was sending all along."
      },
      "mendixRosetta": {
        "title": "Mendix Equivalent: Call REST / Published REST Service HTTP Wire Format",
        "explanation": "Mendix Studio Pro fills in Method, Location, Headers, and Body tabs—which serialize directly into this 3-part HTTP wire format."
      },
      "realtimeExample": {
        "title": "NexusTrade: API Gateway Request Inspector",
        "scenario": "Parsing an incoming raw HTTP/1.1 POST /api/orders frame into method, path, lowercased headers, and JSON body.",
        "code": "// Raw wire text:\n// POST /api/orders?dryRun=1 HTTP/1.1\n// Host: api.nexustrade.io:443\n// Content-Type: application/json\n//\n// {\"symbol\":\"AAPL\",\"qty\":5}\n\nconst idx = raw.indexOf(':');\nconst headerName = raw.slice(0, idx).trim().toLowerCase();\nconst headerVal = raw.slice(idx + 1).trim();",
        "walkthrough": "Using <code>indexOf(\":\")</code> instead of <code>split(\":\")[1]</code> preserves <code>:443</code> in <code>api.nexustrade.io:443</code>!"
      },
      "interviewQuestions": [
        {
          "targetFirms": "Amazon / Stripe / Cloudflare",
          "question": "Why are HTTP header names normalized to lowercase in Node.js (`req.headers`) and HTTP/2?",
          "whatInterviewerExpects": "RFC 9110 specifies header field names are case-insensitive; HTTP/2 mandates lowercase header names on the wire.",
          "trapToAvoid": "Saying `Authorization` and `authorization` are two separate headers.",
          "modelAnswer": "Per HTTP specifications, header field names are case-insensitive (`Content-Type` === `content-type`), and HTTP/2 requires lowercase names. Normalizing keys to lowercase during parsing prevents bugs where a proxy or client alters capitalization."
        },
        {
          "targetFirms": "Uber / Razorpay",
          "question": "What is the difference between `GET`, `POST`, `PUT`, `PATCH`, and `DELETE` in terms of idempotency and request body?",
          "whatInterviewerExpects": "Idempotency (`GET`, `PUT`, `DELETE` are idempotent; `POST` is not) and semantic role (`PUT` full replace vs `PATCH` partial update).",
          "trapToAvoid": "Saying `POST` is idempotent or `PUT` and `PATCH` are identical.",
          "modelAnswer": "`GET` reads resources safely without side effects. `PUT` replaces an entire resource idempotently (repeating it leaves the same final state), while `PATCH` applies partial updates. `DELETE` removes idempotently. `POST` creates new resources/actions and is NOT idempotent unless guarded by an Idempotency-Key."
        }
      ],
      "interviewQuestion": {
        "targetFirms": "Amazon / Stripe / Cloudflare",
        "question": "Why are HTTP header names normalized to lowercase in Node.js (`req.headers`) and HTTP/2?",
        "whatInterviewerExpects": "RFC 9110 specifies header field names are case-insensitive; HTTP/2 mandates lowercase header names on the wire.",
        "trapToAvoid": "Saying `Authorization` and `authorization` are two separate headers.",
        "modelAnswer": "Per HTTP specifications, header field names are case-insensitive (`Content-Type` === `content-type`), and HTTP/2 requires lowercase names. Normalizing keys to lowercase during parsing prevents bugs where a proxy or client alters capitalization."
      },
      "problemStatement": "<p>Implement <code>parseHttpRequest(rawRequest)</code> to parse a raw HTTP/1.1 request string (supporting both <code>\\r\\n</code> and <code>\\n</code> line endings).</p>\n      <ul>\n        <li>Split headers and body at the first blank line (<code>\\r\\n\\r\\n</code> or <code>\\n\\n</code>). If no blank line exists, body is <code>''</code>.</li>\n        <li>Parse the first line as <code>METHOD target version</code>:\n          <ul>\n            <li>Separate <code>target</code> on <code>'?'</code> into <code>path</code> and <code>queryString</code> (<code>''</code> if no <code>'?'</code>).</li>\n          </ul>\n        </li>\n        <li>Parse all remaining header lines into <code>headers</code> with <strong>lowercased</strong> trimmed keys and trimmed values—splitting strictly on the <strong>first</strong> <code>':'</code> so values containing colons (e.g. <code>localhost:3000</code>) stay intact!</li>\n      </ul>\n      <p>Return <code>{ method, path, queryString, version, headers, body }</code>.</p>",
      "functionName": "parseHttpRequest",
      "starterCode": "/**\n * Parses a raw HTTP/1.1 request message into method, path, queryString, version, headers, and body.\n * @param {string} rawRequest\n * @returns {{ method: string, path: string, queryString: string, version: string, headers: Object<string, string>, body: string }}\n */\nfunction parseHttpRequest(rawRequest) {\n  // Implement here\n}",
      "referenceSolution": "function parseHttpRequest(rawRequest) {\n  const normalized = String(rawRequest || '').replace(/\\r\\n/g, '\\n');\n  const sepIdx = normalized.indexOf('\\n\\n');\n  const headPart = sepIdx === -1 ? normalized : normalized.slice(0, sepIdx);\n  const body = sepIdx === -1 ? '' : normalized.slice(sepIdx + 2);\n\n  const lines = headPart.split('\\n');\n  const requestLine = (lines[0] || '').trim().split(/\\s+/);\n  const method = (requestLine[0] || '').toUpperCase();\n  const target = requestLine[1] || '/';\n  const version = requestLine[2] || 'HTTP/1.1';\n\n  const qIdx = target.indexOf('?');\n  const path = qIdx === -1 ? target : target.slice(0, qIdx);\n  const queryString = qIdx === -1 ? '' : target.slice(qIdx + 1);\n\n  const headers = {};\n  for (let i = 1; i < lines.length; i++) {\n    const line = lines[i];\n    if (!line.trim()) continue;\n    const colonIdx = line.indexOf(':');\n    if (colonIdx === -1) continue;\n    const key = line.slice(0, colonIdx).trim().toLowerCase();\n    const val = line.slice(colonIdx + 1).trim();\n    headers[key] = val;\n  }\n\n  return { method, path, queryString, version, headers, body };\n}",
      "hints": [
        "Normalize \\r\\n to \\n first, then split on the first \\n\\n into headPart and body.",
        "Use line.indexOf(\":\") and slice() so colons inside header values (like Host: localhost:8080) are preserved."
      ],
      "tests": [
        {
          "description": "Parses POST request with query string, port-containing Host header, and JSON body",
          "input": [
            "POST /api/orders?dryRun=true HTTP/1.1\r\nHost: localhost:8080\r\nContent-Type: application/json\r\n\r\n{\"symbol\":\"AAPL\"}"
          ],
          "expected": {
            "method": "POST",
            "path": "/api/orders",
            "queryString": "dryRun=true",
            "version": "HTTP/1.1",
            "headers": {
              "host": "localhost:8080",
              "content-type": "application/json"
            },
            "body": "{\"symbol\":\"AAPL\"}"
          }
        },
        {
          "description": "Parses GET request without query string or body",
          "input": [
            "GET /health HTTP/1.1\nAccept: application/json"
          ],
          "expected": {
            "method": "GET",
            "path": "/health",
            "queryString": "",
            "version": "HTTP/1.1",
            "headers": {
              "accept": "application/json"
            },
            "body": ""
          }
        },
        {
          "description": "Preserves blank body cleanly when trailing double-newline exists",
          "input": [
            "DELETE /api/orders/99 HTTP/1.1\nAuthorization: Bearer tok:123\n\n"
          ],
          "expected": {
            "method": "DELETE",
            "path": "/api/orders/99",
            "queryString": "",
            "version": "HTTP/1.1",
            "headers": {
              "authorization": "Bearer tok:123"
            },
            "body": ""
          }
        }
      ]
    },
    {
      "id": "found-32",
      "title": "HTTP Status Code Classifier & Retry Policy",
      "tier": "Tier 4: HTTP, Web Fundamentals & Dev Tooling",
      "difficulty": "Foundation",
      "xp": 175,
      "beginnerGuide": "<h3>Why Status Codes Decide What Your Client Should Do Next</h3>\n      <p>Every HTTP response starts with a 3-digit status code like <code>200</code>, <code>400</code>, <code>401</code>, <code>429</code>, or <code>503</code>. Beginners often check only <code>if (res.status === 200)</code>—which treats <code>201 Created</code> as an error and blindly retries <code>400 Bad Request</code> forever!</p>\n      <h4>What Breaks in Real Apps with Bad Status Handling</h4>\n      <ul>\n        <li><strong>Retrying <code>4xx</code> Client Errors:</strong> Retrying a <code>400</code> (bad payload) or <code>401</code> (expired token) 5 times in a loop wastes bandwidth and never succeeds!</li>\n        <li><strong>Retrying Non-Idempotent <code>POST</code> on <code>500</code>:</strong> Blindly retrying a <code>POST /orders</code> after a <code>504 Gateway Timeout</code> without an idempotency key can double-buy shares!</li>\n      </ul>\n      <h4>Step-by-Step Mental Model</h4>\n      <ol>\n        <li><strong><code>2xx</code> (200–299):</strong> Success! (e.g. <code>200 OK</code>, <code>201 Created</code>, <code>204 No Content</code>).</li>\n        <li><strong><code>3xx</code> (300–399):</strong> Redirect (client should follow <code>Location</code>).</li>\n        <li><strong><code>4xx</code> (400–499):</strong> Client Error—caller's fault (except <code>429 Too Many Requests</code>, which is retryable after backoff!).</li>\n        <li><strong><code>5xx</code> (500–599):</strong> Server Error—retryable for transient outages (<code>502</code>, <code>503</code>, <code>504</code>) when safe/idempotent.</li>\n      </ol>",
      "conceptExplanation": "<p>HTTP status codes are grouped into 5 semantic families that drive client control flow, caching, and retry logic:</p>\n      <ul>\n        <li><code>2xx</code>: Request succeeded (<code>res.ok === true</code> in Fetch API).</li>\n        <li><code>4xx</code>: Client error (invalid input <code>400</code>, unauthenticated <code>401</code>, forbidden <code>403</code>, missing <code>404</code>, rate-limited <code>429</code>).</li>\n        <li><code>5xx</code>: Server/upstream failure (<code>500</code>, <code>502 Bad Gateway</code>, <code>503 Service Unavailable</code>, <code>504 Gateway Timeout</code>).</li>\n      </ul>",
      "mendixComparison": {
        "inMendix": "Mendix Call REST exposes <code>$latestHttpResponse/StatusCode</code>; beginners often write <code>= 200</code> instead of checking the full <code>200..299</code> range.",
        "inFullStack": "In Fetch / Axios / API gateways, <code>fetch()</code> sets <code>response.ok = true</code> for ALL <code>200–299</code> codes (note: <code>fetch()</code> does NOT throw on <code>404</code> or <code>500</code>—you must check <code>response.ok</code> yourself!).",
        "mentalBridge": "Think of <code>2xx</code> as \"Green\", <code>4xx</code> as \"Fix Your Request (except 429 Slow Down)\", and <code>5xx</code> as \"Server Hickup—Safe to Backoff & Retry if Idempotent\"."
      },
      "mendixRosetta": {
        "title": "Mendix Equivalent: $latestHttpResponse/StatusCode Branching in REST Microflows",
        "explanation": "Mendix REST error handling branches on HTTP status codes. Full-stack clients formalize this into 2xx/4xx/5xx retry policies."
      },
      "realtimeExample": {
        "title": "NexusTrade: Smart Fetch Wrapper Avoiding 404/500 Silent Success",
        "scenario": "Remembering that browser fetch() resolves normally on HTTP 404 and 500—so NexusTrade explicitly inspects status codes before parsing.",
        "code": "async function safeFetchJson(url) {\n  const res = await fetch(url);\n  if (!res.ok) { // false for 4xx and 5xx!\n    throw new Error('HTTP_' + res.status);\n  }\n  return res.status === 204 ? null : res.json();\n}",
        "walkthrough": "Checking <code>!res.ok</code> catches <code>400..599</code> immediately, and checking <code>204 No Content</code> avoids crashing <code>res.json()</code> on an empty body."
      },
      "interviewQuestions": [
        {
          "targetFirms": "Amazon / Stripe / Meta",
          "question": "Does `fetch(\"/api/missing\")` reject its Promise when the server responds with `404 Not Found` or `500 Internal Server Error`?",
          "whatInterviewerExpects": "NO! `fetch()` only rejects on network failure/DNS/CORS abort—404 and 500 resolve normally with `response.ok === false`.",
          "trapToAvoid": "Saying `try { await fetch(...) } catch (e)` automatically catches 404 and 500 errors.",
          "modelAnswer": "No! The Fetch API only rejects on network-level failures (offline, DNS failure, aborted request). An HTTP 404 or 500 response resolves the Promise normally with `res.ok === false` and `res.status === 404/500`. You must explicitly check `if (!res.ok) throw ...`."
        },
        {
          "targetFirms": "Cloudflare / Uber",
          "question": "Distinguish HTTP `401 Unauthorized` vs `403 Forbidden`, and explain why `429 Too Many Requests` is treated differently from `400 Bad Request`.",
          "whatInterviewerExpects": "401 = unauthenticated (who are you?), 403 = authenticated but lacks permission; 429 is transient rate-limiting (retry after `Retry-After`) while 400 is permanent invalid payload.",
          "trapToAvoid": "Swapping 401 and 403.",
          "modelAnswer": "`401` means missing or invalid authentication credentials (retry after refreshing token). `403` means the server knows who you are, but your role lacks permission. Unlike `400 Bad Request` (permanent client bug—never retry), `429 Too Many Requests` is a transient rate limit that should be retried with exponential backoff or the `Retry-After` header."
        }
      ],
      "interviewQuestion": {
        "targetFirms": "Amazon / Stripe / Meta",
        "question": "Does `fetch(\"/api/missing\")` reject its Promise when the server responds with `404 Not Found` or `500 Internal Server Error`?",
        "whatInterviewerExpects": "NO! `fetch()` only rejects on network failure/DNS/CORS abort—404 and 500 resolve normally with `response.ok === false`.",
        "trapToAvoid": "Saying `try { await fetch(...) } catch (e)` automatically catches 404 and 500 errors.",
        "modelAnswer": "No! The Fetch API only rejects on network-level failures (offline, DNS failure, aborted request). An HTTP 404 or 500 response resolves the Promise normally with `res.ok === false` and `res.status === 404/500`. You must explicitly check `if (!res.ok) throw ...`."
      },
      "problemStatement": "<p>Implement <code>classifyHttpStatus(statusCode, method)</code> to classify an HTTP status code and determine retry behavior.</p>\n      <ul>\n        <li>Determine <code>category</code>:\n          <ul>\n            <li>100–199 -> <code>'1xx'</code>, 200–299 -> <code>'2xx'</code>, 300–399 -> <code>'3xx'</code>, 400–499 -> <code>'4xx'</code>, 500–599 -> <code>'5xx'</code>, otherwise -> <code>'invalid'</code>.</li>\n          </ul>\n        </li>\n        <li><code>ok = statusCode &gt;= 200 && statusCode &lt;= 299</code>.</li>\n        <li>Compute <code>isIdempotentMethod = ['GET', 'HEAD', 'PUT', 'DELETE', 'OPTIONS'].includes(String(method).toUpperCase())</code>.</li>\n        <li>Compute <code>retryable</code>:\n          <ul>\n            <li>Always <code>true</code> for <code>429</code> (rate limit).</li>\n            <li><code>true</code> for <code>502</code>, <code>503</code>, <code>504</code> ONLY when <code>isIdempotentMethod</code> is <code>true</code>.</li>\n            <li><code>false</code> for everything else.</li>\n          </ul>\n        </li>\n        <li>Set <code>action</code>: <code>'PROCEED'</code> if <code>ok</code>, <code>'REDIRECT'</code> if <code>3xx</code>, <code>'RETRY_WITH_BACKOFF'</code> if <code>retryable</code>, otherwise <code>'FAIL_FAST'</code>.</li>\n      </ul>\n      <p>Return <code>{ statusCode, category, ok, retryable, action }</code>.</p>",
      "functionName": "classifyHttpStatus",
      "starterCode": "/**\n * Classifies HTTP status code and computes idempotency-aware retry policy.\n * @param {number} statusCode\n * @param {string} method\n * @returns {{ statusCode: number, category: string, ok: boolean, retryable: boolean, action: string }}\n */\nfunction classifyHttpStatus(statusCode, method) {\n  // Implement here\n}",
      "referenceSolution": "function classifyHttpStatus(statusCode, method) {\n  let category = 'invalid';\n  if (statusCode >= 100 && statusCode <= 199) category = '1xx';\n  else if (statusCode >= 200 && statusCode <= 299) category = '2xx';\n  else if (statusCode >= 300 && statusCode <= 399) category = '3xx';\n  else if (statusCode >= 400 && statusCode <= 499) category = '4xx';\n  else if (statusCode >= 500 && statusCode <= 599) category = '5xx';\n\n  const ok = statusCode >= 200 && statusCode <= 299;\n  const upperMethod = String(method || '').toUpperCase();\n  const isIdempotent = ['GET', 'HEAD', 'PUT', 'DELETE', 'OPTIONS'].includes(upperMethod);\n\n  const retryable = statusCode === 429 || (isIdempotent && (statusCode === 502 || statusCode === 503 || statusCode === 504));\n\n  let action = 'FAIL_FAST';\n  if (ok) action = 'PROCEED';\n  else if (category === '3xx') action = 'REDIRECT';\n  else if (retryable) action = 'RETRY_WITH_BACKOFF';\n\n  return { statusCode, category, ok, retryable, action };\n}",
      "hints": [
        "Check statusCode === 429 first for retryable, then (isIdempotent && [502, 503, 504]).",
        "POST is NOT idempotent, so a 503 on POST returns retryable: false and action: \"FAIL_FAST\"."
      ],
      "tests": [
        {
          "description": "Treats 201 Created on POST as ok: true and PROCEED",
          "input": [
            201,
            "POST"
          ],
          "expected": {
            "statusCode": 201,
            "category": "2xx",
            "ok": true,
            "retryable": false,
            "action": "PROCEED"
          }
        },
        {
          "description": "Allows retry on 503 for idempotent GET, blocks retry for POST",
          "input": [
            503,
            "get"
          ],
          "expected": {
            "statusCode": 503,
            "category": "5xx",
            "ok": false,
            "retryable": true,
            "action": "RETRY_WITH_BACKOFF"
          }
        },
        {
          "description": "Refuses unsafe retry on 504 POST while allowing 429 rate-limit backoff",
          "input": [
            504,
            "POST"
          ],
          "expected": {
            "statusCode": 504,
            "category": "5xx",
            "ok": false,
            "retryable": false,
            "action": "FAIL_FAST"
          }
        }
      ]
    },
    {
      "id": "found-33",
      "title": "URL & Query String Parser / Builder",
      "tier": "Tier 4: HTTP, Web Fundamentals & Dev Tooling",
      "difficulty": "Foundation",
      "xp": 175,
      "beginnerGuide": "<h3>Why Manual URL String Concatenation Breaks Search &amp; Filters</h3>\n      <p>Imagine building a search URL with <code>'/api/orders?symbol=' + userInput</code>. What happens if <code>userInput</code> contains <code>&amp;admin=true</code>, a space, or <code>S&amp;P 500</code>? Without proper URL encoding (<code>encodeURIComponent</code> / <code>URLSearchParams</code>), spaces and <code>&amp;</code> corrupt query parameters or inject unintended parameters!</p>\n      <h4>What Breaks in Real Apps Without Proper URL Parsing</h4>\n      <ul>\n        <li><strong>Double-<code>?</code> Bugs:</strong> Appending <code>'?page=2'</code> onto a URL that already has <code>'?symbol=AAPL'</code> creates <code>'/orders?symbol=AAPL?page=2'</code> and breaks the backend parser!</li>\n        <li><strong>Unencoded Special Characters:</strong> Raw <code>&amp;</code>, <code>=</code>, <code>+</code>, or spaces split parameters mid-value.</li>\n      </ul>\n      <h4>Step-by-Step Mental Model</h4>\n      <ol>\n        <li><strong>Split Base &amp; Query:</strong> Separate the URL at <code>'?'</code> into base path and query string.</li>\n        <li><strong>Decode Existing Params:</strong> Split on <code>'&amp;'</code>, replace <code>'+'</code> with space, and decode with <code>decodeURIComponent()</code>.</li>\n        <li><strong>Merge Overrides &amp; Re-encode:</strong> Apply new params (delete any key mapped to <code>null</code>/<code>undefined</code>), sort keys, and rebuild cleanly with <code>encodeURIComponent()</code>.</li>\n      </ol>",
      "conceptExplanation": "<p>URL query strings encode key-value filter/pagination parameters after <code>?</code> separated by <code>&amp;</code>.</p>\n      <ul>\n        <li>Always use <code>encodeURIComponent</code> / <code>decodeURIComponent</code> (or the built-in <code>URL</code> + <code>URLSearchParams</code> APIs) so spaces, <code>&amp;</code>, and <code>=</code> inside values don't break query boundaries.</li>\n        <li>Deleting keys set to <code>null</code>/<code>undefined</code> keeps shared filter URLs clean.</li>\n      </ul>",
      "mendixComparison": {
        "inMendix": "Mendix REST Request Templates use <code>{1}</code> query placeholders in the Location URL, and Studio Pro URL-encodes parameters automatically.",
        "inFullStack": "In React Router and Fetch APIs, you construct and read filter URLs directly using <code>URLSearchParams</code> or explicit query parsers.",
        "mentalBridge": "Think of <code>URLSearchParams</code> as Mendix's automatic query-parameter builder—safely encoding special characters and avoiding double-<code>?</code> mistakes."
      },
      "mendixRosetta": {
        "title": "Mendix Equivalent: Call REST URL Query Parameter Templates",
        "explanation": "Where Mendix Studio Pro escapes REST query parameters automatically, full-stack engineers use encodeURIComponent / URLSearchParams to safely parse and merge query strings."
      },
      "realtimeExample": {
        "title": "NexusTrade: Shareable Filtered Order History URL",
        "scenario": "Updating page=2 and removing status filter while preserving symbol=S&P 500 cleanly encoded in the URL.",
        "code": "const url = new URL('https://api.nexustrade.io/orders?symbol=AAPL&status=OPEN');\nurl.searchParams.set('page', '2');\nurl.searchParams.delete('status');\n// => 'https://api.nexustrade.io/orders?symbol=AAPL&page=2'",
        "walkthrough": "Using structured query manipulation prevents double <code>?</code> errors and encodes values like <code>S&amp;P 500</code> into <code>S%26P%20500</code>."
      },
      "interviewQuestions": [
        {
          "targetFirms": "Google / Meta / Amazon",
          "question": "What is the difference between `encodeURI()` and `encodeURIComponent()`?",
          "whatInterviewerExpects": "`encodeURI` preserves URL structure characters (`:`, `/`, `?`, `&`, `=`), whereas `encodeURIComponent` encodes them too—making `encodeURIComponent` mandatory for individual query parameter values.",
          "trapToAvoid": "Using `encodeURI` on a query value containing `&` or `=`.",
          "modelAnswer": "`encodeURI` assumes you are encoding a complete URL, so it does NOT escape `?`, `&`, `=`, or `/`. If a query value is `\"AT&T\"` and you call `encodeURI`, the `&` remains unescaped and breaks the query string! Always use `encodeURIComponent` for individual query keys and values."
        },
        {
          "targetFirms": "Stripe / Flipkart",
          "question": "How does `application/x-www-form-urlencoded` represent spaces differently from `encodeURIComponent`?",
          "whatInterviewerExpects": "`URLSearchParams` / form encoding turns spaces into `+`, whereas `encodeURIComponent` turns spaces into `%20`.",
          "trapToAvoid": "Forgetting to convert `+` back to space when manually decoding query strings.",
          "modelAnswer": "`encodeURIComponent(\"a b\")` produces `\"a%20b\"`, whereas HTML form encoding (`URLSearchParams`) encodes spaces as `\"+\"` (`\"a+b\"`). When parsing raw query strings manually, replace `+` with `\" \"` before calling `decodeURIComponent`."
        }
      ],
      "interviewQuestion": {
        "targetFirms": "Google / Meta / Amazon",
        "question": "What is the difference between `encodeURI()` and `encodeURIComponent()`?",
        "whatInterviewerExpects": "`encodeURI` preserves URL structure characters (`:`, `/`, `?`, `&`, `=`), whereas `encodeURIComponent` encodes them too—making `encodeURIComponent` mandatory for individual query parameter values.",
        "trapToAvoid": "Using `encodeURI` on a query value containing `&` or `=`.",
        "modelAnswer": "`encodeURI` assumes you are encoding a complete URL, so it does NOT escape `?`, `&`, `=`, or `/`. If a query value is `\"AT&T\"` and you call `encodeURI`, the `&` remains unescaped and breaks the query string! Always use `encodeURIComponent` for individual query keys and values."
      },
      "problemStatement": "<p>Implement <code>parseAndMergeUrlQuery(rawUrl, overrides)</code> to parse an existing URL's query params, merge overrides, and emit a deterministic sorted URL.</p>\n      <ul>\n        <li>Split <code>rawUrl</code> at the first <code>'?'</code> into <code>basePath</code> and raw query string.</li>\n        <li>Parse existing <code>key=value</code> pairs (skip empty pairs; convert <code>'+'</code> to space before <code>decodeURIComponent</code>).</li>\n        <li>Apply <code>overrides</code> (default <code>{}</code>):\n          <ul>\n            <li>If <code>overrides[k] === null || overrides[k] === undefined</code>, delete key <code>k</code> from params.</li>\n            <li>Otherwise set <code>params[k] = String(overrides[k])</code>.</li>\n          </ul>\n        </li>\n        <li>Sort remaining keys alphabetically (<code>keys.sort()</code>) and build <code>fullUrl</code> using <code>encodeURIComponent(k) + '=' + encodeURIComponent(v)</code> (omit <code>'?'</code> if no params remain).</li>\n      </ul>\n      <p>Return <code>{ basePath, params, fullUrl }</code>.</p>",
      "functionName": "parseAndMergeUrlQuery",
      "starterCode": "/**\n * Parses URL query parameters, merges overrides (null deletes), and returns sorted URL.\n * @param {string} rawUrl\n * @param {Object} overrides\n * @returns {{ basePath: string, params: Object<string, string>, fullUrl: string }}\n */\nfunction parseAndMergeUrlQuery(rawUrl, overrides = {}) {\n  // Implement here\n}",
      "referenceSolution": "function parseAndMergeUrlQuery(rawUrl, overrides = {}) {\n  const qIdx = rawUrl.indexOf('?');\n  const basePath = qIdx === -1 ? rawUrl : rawUrl.slice(0, qIdx);\n  const rawQuery = qIdx === -1 ? '' : rawUrl.slice(qIdx + 1);\n\n  const params = {};\n  if (rawQuery) {\n    const pairs = rawQuery.split('&');\n    for (let i = 0; i < pairs.length; i++) {\n      const part = pairs[i];\n      if (!part) continue;\n      const eqIdx = part.indexOf('=');\n      const rawKey = eqIdx === -1 ? part : part.slice(0, eqIdx);\n      const rawVal = eqIdx === -1 ? '' : part.slice(eqIdx + 1);\n      const k = decodeURIComponent(rawKey.replace(/\\+/g, ' '));\n      const v = decodeURIComponent(rawVal.replace(/\\+/g, ' '));\n      params[k] = v;\n    }\n  }\n\n  const ov = overrides || {};\n  const ovKeys = Object.keys(ov);\n  for (let i = 0; i < ovKeys.length; i++) {\n    const key = ovKeys[i];\n    if (ov[key] === null || ov[key] === undefined) {\n      delete params[key];\n    } else {\n      params[key] = String(ov[key]);\n    }\n  }\n\n  const sortedKeys = Object.keys(params).sort();\n  const encodedPairs = sortedKeys.map(function(k) {\n    return encodeURIComponent(k) + '=' + encodeURIComponent(params[k]);\n  });\n  const fullUrl = encodedPairs.length > 0 ? basePath + '?' + encodedPairs.join('&') : basePath;\n\n  return { basePath, params, fullUrl };\n}",
      "hints": [
        "Convert + to space before decodeURIComponent when reading existing query pairs.",
        "Delete keys whose override is null or undefined, then sort remaining keys before rebuilding fullUrl."
      ],
      "tests": [
        {
          "description": "Merges overrides, deletes null params, and encodes special characters",
          "input": [
            "/api/orders?symbol=AAPL&status=OPEN",
            {
              "status": null,
              "page": 2,
              "note": "S&P 500"
            }
          ],
          "expected": {
            "basePath": "/api/orders",
            "params": {
              "symbol": "AAPL",
              "page": "2",
              "note": "S&P 500"
            },
            "fullUrl": "/api/orders?note=S%26P%20500&page=2&symbol=AAPL"
          }
        },
        {
          "description": "Decodes + spaces from existing query string cleanly",
          "input": [
            "/search?q=blue+chip&limit=10",
            {
              "limit": 25
            }
          ],
          "expected": {
            "basePath": "/search",
            "params": {
              "q": "blue chip",
              "limit": "25"
            },
            "fullUrl": "/search?limit=25&q=blue%20chip"
          }
        },
        {
          "description": "Omits trailing ? when all query parameters are removed",
          "input": [
            "/orders?filter=all",
            {
              "filter": null
            }
          ],
          "expected": {
            "basePath": "/orders",
            "params": {},
            "fullUrl": "/orders"
          }
        }
      ]
    },
    {
      "id": "found-34",
      "title": "Safe JSON Parse & Sensitive-Key Redacting Stringify",
      "tier": "Tier 4: HTTP, Web Fundamentals & Dev Tooling",
      "difficulty": "Foundation",
      "xp": 175,
      "beginnerGuide": "<h3>Why JSON Logging &amp; Parsing Need Guardrails</h3>\n      <p>JSON (JavaScript Object Notation) is the universal language of REST APIs. Every backend logger calls <code>JSON.stringify(reqBody)</code> and every client calls <code>JSON.parse(text)</code>—and both can fail or leak secrets if used carelessly!</p>\n      <h4>What Breaks in Real Apps with Naive JSON Handling</h4>\n      <ul>\n        <li><strong>Leaking Passwords &amp; API Keys in Logs:</strong> Logging raw request objects writes <code>\"apiKey\": \"sk_live_...\"</code> or <code>\"password\": \"...\"</code> straight into Datadog/CloudWatch!</li>\n        <li><strong>Losing <code>undefined</code> or <code>Date</code> Surprises:</strong> <code>JSON.stringify</code> drops keys whose value is <code>undefined</code> or functions, and throws on circular references!</li>\n      </ul>\n      <h4>Step-by-Step Mental Model</h4>\n      <ol>\n        <li><strong><code>JSON.stringify(obj, replacer)</code>:</strong> The optional second argument (<code>replacer</code> function) inspects every <code>(key, value)</code> pair recursively—returning <code>'[REDACTED]'</code> whenever <code>key</code> matches a sensitive field name!</li>\n        <li><strong>Safe Parse Wrapper:</strong> Always guard <code>JSON.parse</code> in <code>try/catch</code> when parsing external text.</li>\n      </ol>",
      "conceptExplanation": "<p><code>JSON.parse</code> and <code>JSON.stringify</code> convert between JSON strings and JS values—with important rules:</p>\n      <ul>\n        <li><code>JSON.stringify(value, replacerFn)</code> invokes <code>replacerFn(key, val)</code> at every nested property, ideal for redacting secrets (<code>password</code>, <code>token</code>, <code>apiKey</code>) before logging.</li>\n        <li>Keys are checked case-insensitively when sanitizing audit logs.</li>\n      </ul>",
      "mendixComparison": {
        "inMendix": "Mendix Export/Import Mappings convert Domain Model entities to/from JSON automatically based on schema definitions.",
        "inFullStack": "In Node.js/TypeScript, <code>JSON.parse</code> and <code>JSON.stringify</code> operate directly on plain objects—so redacting sensitive fields in middleware logs relies on a <code>replacer</code> function.",
        "mentalBridge": "A <code>JSON.stringify</code> replacer function acts like a security filter on a Mendix Export Mapping—scrubbing secrets out before JSON leaves the app."
      },
      "mendixRosetta": {
        "title": "Mendix Equivalent: Export Mapping Attribute Masking vs. JSON.stringify Replacer",
        "explanation": "Where Mendix omits sensitive fields from an Export Mapping, JavaScript uses a JSON.stringify replacer callback to mask secrets across arbitrarily nested payloads."
      },
      "realtimeExample": {
        "title": "NexusTrade: Redacting Auth Secrets in Request Audit Logs",
        "scenario": "Logging incoming broker connection payloads without exposing secretKey or password fields in plain text.",
        "code": "function sanitizeForLog(payload, secretKeys) {\n  const blocked = new Set(secretKeys.map((k) => k.toLowerCase()));\n  return JSON.stringify(payload, (key, value) => {\n    if (key && blocked.has(key.toLowerCase())) return '[REDACTED]';\n    return value;\n  });\n}",
        "walkthrough": "Notice checking <code>if (key && ...)</code> preserves the root object (whose key is <code>\"\"</code>) while masking nested keys at any depth."
      },
      "interviewQuestions": [
        {
          "targetFirms": "Stripe / Amazon / Datadog",
          "question": "What happens when you call `JSON.stringify` on `{ a: undefined, b: () => 1, c: new Date(0), d: NaN }`?",
          "whatInterviewerExpects": "Knowing `undefined`/functions are omitted from objects, `Date` becomes ISO string, and `NaN`/`Infinity` serialize to `null`.",
          "trapToAvoid": "Saying `NaN` serializes as `\"NaN\"` or throws an error.",
          "modelAnswer": "Object properties with `undefined` or function values are silently dropped (inside arrays they become `null`). `Date` instances call `.toJSON()` and become ISO strings. `NaN` and `Infinity` serialize as `null`."
        },
        {
          "targetFirms": "Google / Atlassian",
          "question": "What happens if an object has a circular reference (`a.self = a`) and you pass it to `JSON.stringify`?",
          "whatInterviewerExpects": "Throws `TypeError: Converting circular structure to JSON`; mitigated using a `WeakSet` of visited objects inside a `replacer`.",
          "trapToAvoid": "Saying it causes a stack overflow silently or outputs `\"[Circular]\"` natively.",
          "modelAnswer": "`JSON.stringify` natively throws `TypeError: Converting circular structure to JSON`. To handle cyclic objects safely in loggers, track visited object references in a `WeakSet` inside the `replacer` callback and return `\"[Circular]\"` when encountered again."
        }
      ],
      "interviewQuestion": {
        "targetFirms": "Stripe / Amazon / Datadog",
        "question": "What happens when you call `JSON.stringify` on `{ a: undefined, b: () => 1, c: new Date(0), d: NaN }`?",
        "whatInterviewerExpects": "Knowing `undefined`/functions are omitted from objects, `Date` becomes ISO string, and `NaN`/`Infinity` serialize to `null`.",
        "trapToAvoid": "Saying `NaN` serializes as `\"NaN\"` or throws an error.",
        "modelAnswer": "Object properties with `undefined` or function values are silently dropped (inside arrays they become `null`). `Date` instances call `.toJSON()` and become ISO strings. `NaN` and `Infinity` serialize as `null`."
      },
      "problemStatement": "<p>Implement <code>safeJsonRoundTrip(rawJson, sensitiveKeys)</code> to safely parse raw JSON text and re-serialize it with sensitive fields redacted.</p>\n      <ul>\n        <li>Parse <code>rawJson</code> using <code>JSON.parse</code> inside <code>try/catch</code>. If parsing fails, return <code>{ ok: false, data: null, redactedJson: null, error: 'INVALID_JSON' }</code>.</li>\n        <li>Re-serialize the parsed object using <code>JSON.stringify</code> with a <code>replacer</code> function:\n          <ul>\n            <li>Match keys case-insensitively against <code>sensitiveKeys</code> (e.g., <code>'apiKey'</code> matches <code>'apiKey'</code> and <code>'apikey'</code>).</li>\n            <li>Replace any matching key's value (at top level or nested inside objects/arrays!) with <code>'[REDACTED]'</code>.</li>\n          </ul>\n        </li>\n        <li>Also return <code>data</code> as the redacted parsed object (<code>JSON.parse(redactedJson)</code>).</li>\n      </ul>\n      <p>Return <code>{ ok: true, data, redactedJson, error: null }</code>.</p>",
      "functionName": "safeJsonRoundTrip",
      "starterCode": "/**\n * Safely parses JSON and produces a secret-redacted JSON string + object.\n * @param {string} rawJson\n * @param {string[]} sensitiveKeys\n * @returns {{ ok: boolean, data: any, redactedJson: string|null, error: string|null }}\n */\nfunction safeJsonRoundTrip(rawJson, sensitiveKeys) {\n  // Implement here\n}",
      "referenceSolution": "function safeJsonRoundTrip(rawJson, sensitiveKeys) {\n  let parsed;\n  try {\n    parsed = JSON.parse(rawJson);\n  } catch (e) {\n    return { ok: false, data: null, redactedJson: null, error: 'INVALID_JSON' };\n  }\n\n  const blocked = new Set((sensitiveKeys || []).map(function(k) {\n    return String(k).toLowerCase();\n  }));\n\n  const redactedJson = JSON.stringify(parsed, function(key, value) {\n    if (key && blocked.has(key.toLowerCase())) {\n      return '[REDACTED]';\n    }\n    return value;\n  });\n\n  return {\n    ok: true,\n    data: JSON.parse(redactedJson),\n    redactedJson,\n    error: null\n  };\n}",
      "hints": [
        "Normalize sensitiveKeys to lowercase inside a Set for fast case-insensitive lookup.",
        "Check `if (key && blocked.has(key.toLowerCase()))` inside the JSON.stringify replacer so nested secrets are caught automatically."
      ],
      "tests": [
        {
          "description": "Parses valid JSON and redacts nested sensitive keys case-insensitively",
          "input": [
            "{\"user\":\"asha\",\"auth\":{\"apiKey\":\"secret123\",\"Token\":\"abc\"},\"qty\":5}",
            [
              "apikey",
              "token"
            ]
          ],
          "expected": {
            "ok": true,
            "data": {
              "user": "asha",
              "auth": {
                "apiKey": "[REDACTED]",
                "Token": "[REDACTED]"
              },
              "qty": 5
            },
            "redactedJson": "{\"user\":\"asha\",\"auth\":{\"apiKey\":\"[REDACTED]\",\"Token\":\"[REDACTED]\"},\"qty\":5}",
            "error": null
          }
        },
        {
          "description": "Returns clean INVALID_JSON error on malformed input",
          "input": [
            "{bad:",
            [
              "password"
            ]
          ],
          "expected": {
            "ok": false,
            "data": null,
            "redactedJson": null,
            "error": "INVALID_JSON"
          }
        },
        {
          "description": "Redacts matching keys inside arrays of objects",
          "input": [
            "[{\"id\":1,\"password\":\"p1\"},{\"id\":2,\"password\":\"p2\"}]",
            [
              "password"
            ]
          ],
          "expected": {
            "ok": true,
            "data": [
              {
                "id": 1,
                "password": "[REDACTED]"
              },
              {
                "id": 2,
                "password": "[REDACTED]"
              }
            ],
            "redactedJson": "[{\"id\":1,\"password\":\"[REDACTED]\"},{\"id\":2,\"password\":\"[REDACTED]\"}]",
            "error": null
          }
        }
      ]
    },
    {
      "id": "found-35",
      "title": "CORS Preflight (OPTIONS) Policy Evaluator",
      "tier": "Tier 4: HTTP, Web Fundamentals & Dev Tooling",
      "difficulty": "Foundation",
      "xp": 175,
      "beginnerGuide": "<h3>Why \"CORS Error\" Happens (And Why It's a Browser Rule, Not a Server Bug)</h3>\n      <p>Every frontend developer hits this on day one: your React app runs on <code>http://localhost:5173</code> and calls your Node API on <code>http://localhost:3000</code>. Even though Postman works fine, Chrome blocks the request with: <em>\"Blocked by CORS policy: No Access-Control-Allow-Origin header\"</em>!</p>\n      <h4>What Breaks in Real Apps Without Proper CORS Configuration</h4>\n      <ul>\n        <li><strong>Missing Preflight <code>OPTIONS</code> Handler:</strong> Whenever a browser sends <code>Content-Type: application/json</code> or an <code>Authorization</code> header cross-origin, Chrome FIRST sends an automatic <code>OPTIONS</code> preflight check. If your server rejects <code>OPTIONS</code>, the real <code>POST</code> never even fires!</li>\n        <li><strong>Wildcard <code>*</code> + Credentials Conflict:</strong> Browsers reject <code>Access-Control-Allow-Origin: *</code> whenever <code>credentials: 'include'</code> (cookies) is used!</li>\n      </ul>\n      <h4>Step-by-Step Mental Model</h4>\n      <ol>\n        <li><strong>Same-Origin Check:</strong> Different scheme, host, OR port = cross-origin!</li>\n        <li><strong>Check Allowed Origin:</strong> Does <code>Origin</code> match the server's allowlist (or <code>'*'</code> when credentials aren't required)?</li>\n        <li><strong>Check Preflight Method &amp; Headers:</strong> Verify <code>Access-Control-Request-Method</code> and every header in <code>Access-Control-Request-Headers</code> (case-insensitively) are permitted by the server policy!</li>\n      </ol>",
      "conceptExplanation": "<p><strong>CORS (Cross-Origin Resource Sharing)</strong> is a browser security mechanism controlling which external origins may read responses from an API.</p>\n      <ul>\n        <li>For non-simple requests (e.g., custom <code>Authorization</code> header or <code>application/json</code>), the browser sends an <code>OPTIONS</code> preflight request first.</li>\n        <li>The server evaluates <code>origin</code>, <code>requestMethod</code>, and <code>requestHeaders</code> against its policy and emits <code>Access-Control-Allow-*</code> headers.</li>\n      </ul>",
      "mendixComparison": {
        "inMendix": "In Mendix, if a React frontend on another domain calls your Mendix Published REST Service, you configure a \"CORS Configuration\" document in Studio Pro listing Allowed Origins, Methods, and Headers.",
        "inFullStack": "In Node.js/Express, you configure the exact same rules via <code>cors({ origin, methods, allowedHeaders })</code> middleware—understanding preflight stops hours of local-dev debugging.",
        "mentalBridge": "The <code>cors()</code> middleware in Express is the exact programmatic twin of Mendix Studio Pro's Published REST \"CORS Settings\" dialog."
      },
      "mendixRosetta": {
        "title": "Mendix Equivalent: Published REST Service CORS Configuration Document",
        "explanation": "Mendix configures Allowed Origins, Allowed Methods, and Allowed Headers in a CORS document. Express/API Gateways enforce those exact checks on OPTIONS preflight requests."
      },
      "realtimeExample": {
        "title": "NexusTrade: Strict Origin & Header Preflight Gate",
        "scenario": "Allowing https://app.nexustrade.io to send POST /api/orders with Authorization and Content-Type headers while blocking unknown origins.",
        "code": "// Browser sends automatic preflight before POST:\n// OPTIONS /api/orders\n// Origin: https://app.nexustrade.io\n// Access-Control-Request-Method: POST\n// Access-Control-Request-Headers: authorization, content-type",
        "walkthrough": "The server echoes back <code>Access-Control-Allow-Origin: https://app.nexustrade.io</code>, <code>Access-Control-Allow-Methods</code>, and <code>Access-Control-Allow-Headers</code> only if all three checks pass."
      },
      "interviewQuestions": [
        {
          "targetFirms": "Amazon / Cloudflare / Stripe",
          "question": "Why does `curl` succeed against an API that fails with a CORS error in Chrome?",
          "whatInterviewerExpects": "Explaining CORS is enforced by browsers (Same-Origin Policy) to protect users’ browser sessions—not by `curl` or server-to-server HTTP clients.",
          "trapToAvoid": "Thinking CORS protects the server from unauthorized scripts or `curl`.",
          "modelAnswer": "CORS is strictly a browser security policy protecting logged-in users from malicious websites making cross-origin requests on their behalf. `curl`, Postman, and backend servers do not enforce browser Same-Origin Policy. To protect an API from unauthorized callers, you still need authentication/authorization."
        },
        {
          "targetFirms": "Meta / Atlassian",
          "question": "What triggers a CORS `OPTIONS` preflight request instead of a \"simple request\"?",
          "whatInterviewerExpects": "Non-simple methods (`PUT`, `DELETE`, `PATCH`), custom headers (`Authorization`, `X-Api-Key`), or `Content-Type` other than form-urlencoded/multipart/text-plain (such as `application/json`).",
          "trapToAvoid": "Saying every cross-origin `GET` triggers an `OPTIONS` preflight.",
          "modelAnswer": "A plain cross-origin `GET` or `POST` with `text/plain` and no custom headers is a \"simple request\" with no preflight. Sending `Content-Type: application/json`, custom headers like `Authorization`, or methods like `PUT`/`DELETE` triggers an automatic `OPTIONS` preflight check before the real request."
        }
      ],
      "interviewQuestion": {
        "targetFirms": "Amazon / Cloudflare / Stripe",
        "question": "Why does `curl` succeed against an API that fails with a CORS error in Chrome?",
        "whatInterviewerExpects": "Explaining CORS is enforced by browsers (Same-Origin Policy) to protect users’ browser sessions—not by `curl` or server-to-server HTTP clients.",
        "trapToAvoid": "Thinking CORS protects the server from unauthorized scripts or `curl`.",
        "modelAnswer": "CORS is strictly a browser security policy protecting logged-in users from malicious websites making cross-origin requests on their behalf. `curl`, Postman, and backend servers do not enforce browser Same-Origin Policy. To protect an API from unauthorized callers, you still need authentication/authorization."
      },
      "problemStatement": "<p>Implement <code>evaluateCorsPreflight(preflightReq, policy)</code> to validate a browser CORS preflight request.</p>\n      <ul>\n        <li><code>preflightReq = { origin: string, requestMethod: string, requestHeaders: string[] }</code></li>\n        <li><code>policy = { allowedOrigins: string[], allowedMethods: string[], allowedHeaders: string[] }</code></li>\n        <li>Check in order:\n          <ol>\n            <li>Origin allowed if <code>policy.allowedOrigins.includes('*')</code> or <code>policy.allowedOrigins.includes(preflightReq.origin)</code>. Else return <code>{ allowed: false, status: 403, reason: 'ORIGIN_NOT_ALLOWED', responseHeaders: {} }</code>.</li>\n            <li>Method allowed if <code>policy.allowedMethods</code> (case-insensitive) includes <code>preflightReq.requestMethod</code>. Else return <code>{ allowed: false, status: 405, reason: 'METHOD_NOT_ALLOWED', responseHeaders: {} }</code>.</li>\n            <li>Every header in <code>preflightReq.requestHeaders</code> (case-insensitive) must be in <code>policy.allowedHeaders</code> (case-insensitive). Else return <code>{ allowed: false, status: 403, reason: 'HEADER_NOT_ALLOWED', responseHeaders: {} }</code>.</li>\n          </ol>\n        </li>\n        <li>If all pass, return <code>{ allowed: true, status: 204, reason: 'OK', responseHeaders: { 'access-control-allow-origin': preflightReq.origin, 'access-control-allow-methods': policy.allowedMethods.join(', '), 'access-control-allow-headers': policy.allowedHeaders.join(', ') } }</code>.</li>\n      </ul>",
      "functionName": "evaluateCorsPreflight",
      "starterCode": "/**\n * Evaluates a browser CORS OPTIONS preflight request against server policy.\n * @param {{origin: string, requestMethod: string, requestHeaders: string[]}} preflightReq\n * @param {{allowedOrigins: string[], allowedMethods: string[], allowedHeaders: string[]}} policy\n * @returns {{ allowed: boolean, status: number, reason: string, responseHeaders: Object<string, string> }}\n */\nfunction evaluateCorsPreflight(preflightReq, policy) {\n  // Implement here\n}",
      "referenceSolution": "function evaluateCorsPreflight(preflightReq, policy) {\n  const originOk = policy.allowedOrigins.includes('*') || policy.allowedOrigins.includes(preflightReq.origin);\n  if (!originOk) {\n    return { allowed: false, status: 403, reason: 'ORIGIN_NOT_ALLOWED', responseHeaders: {} };\n  }\n\n  const reqMethod = String(preflightReq.requestMethod || '').toUpperCase();\n  const allowedMethodsUpper = policy.allowedMethods.map(function(m) { return m.toUpperCase(); });\n  if (!allowedMethodsUpper.includes(reqMethod)) {\n    return { allowed: false, status: 405, reason: 'METHOD_NOT_ALLOWED', responseHeaders: {} };\n  }\n\n  const allowedHeadersLower = policy.allowedHeaders.map(function(h) { return h.toLowerCase(); });\n  const reqHeaders = preflightReq.requestHeaders || [];\n  for (let i = 0; i < reqHeaders.length; i++) {\n    if (!allowedHeadersLower.includes(String(reqHeaders[i]).toLowerCase())) {\n      return { allowed: false, status: 403, reason: 'HEADER_NOT_ALLOWED', responseHeaders: {} };\n    }\n  }\n\n  return {\n    allowed: true,\n    status: 204,\n    reason: 'OK',\n    responseHeaders: {\n      'access-control-allow-origin': preflightReq.origin,\n      'access-control-allow-methods': policy.allowedMethods.join(', '),\n      'access-control-allow-headers': policy.allowedHeaders.join(', ')\n    }\n  };\n}",
      "hints": [
        "Normalize methods with .toUpperCase() and headers with .toLowerCase() during comparison.",
        "Check Origin -> Method -> Headers in exact priority order."
      ],
      "tests": [
        {
          "description": "Approves valid cross-origin POST preflight with 204 and Access-Control headers",
          "input": [
            {
              "origin": "https://app.nexustrade.io",
              "requestMethod": "post",
              "requestHeaders": [
                "Authorization",
                "Content-Type"
              ]
            },
            {
              "allowedOrigins": [
                "https://app.nexustrade.io"
              ],
              "allowedMethods": [
                "GET",
                "POST"
              ],
              "allowedHeaders": [
                "authorization",
                "content-type"
              ]
            }
          ],
          "expected": {
            "allowed": true,
            "status": 204,
            "reason": "OK",
            "responseHeaders": {
              "access-control-allow-origin": "https://app.nexustrade.io",
              "access-control-allow-methods": "GET, POST",
              "access-control-allow-headers": "authorization, content-type"
            }
          }
        },
        {
          "description": "Rejects unapproved origin with 403 ORIGIN_NOT_ALLOWED",
          "input": [
            {
              "origin": "https://evil.example",
              "requestMethod": "GET",
              "requestHeaders": []
            },
            {
              "allowedOrigins": [
                "https://app.nexustrade.io"
              ],
              "allowedMethods": [
                "GET"
              ],
              "allowedHeaders": []
            }
          ],
          "expected": {
            "allowed": false,
            "status": 403,
            "reason": "ORIGIN_NOT_ALLOWED",
            "responseHeaders": {}
          }
        },
        {
          "description": "Rejects disallowed custom header with 403 HEADER_NOT_ALLOWED",
          "input": [
            {
              "origin": "https://app.nexustrade.io",
              "requestMethod": "POST",
              "requestHeaders": [
                "X-Secret-Debug"
              ]
            },
            {
              "allowedOrigins": [
                "*"
              ],
              "allowedMethods": [
                "POST"
              ],
              "allowedHeaders": [
                "content-type"
              ]
            }
          ],
          "expected": {
            "allowed": false,
            "status": 403,
            "reason": "HEADER_NOT_ALLOWED",
            "responseHeaders": {}
          }
        }
      ]
    },
    {
      "id": "found-36",
      "title": ".env Config Parser & Required Schema Loader",
      "tier": "Tier 4: HTTP, Web Fundamentals & Dev Tooling",
      "difficulty": "Foundation",
      "xp": 175,
      "beginnerGuide": "<h3>Why Hardcoding Secrets &amp; URLs in Code Breaks Deployments</h3>\n      <p>Dev uses <code>localhost:5432</code>, Staging uses <code>staging-db</code>, and Production uses a secret password you must <strong>never</strong> commit to Git! Full-stack apps inject environment-specific settings via <code>.env</code> files and <code>process.env</code>.</p>\n      <h4>What Breaks in Real Apps with Sloppy Env Loading</h4>\n      <ul>\n        <li><strong>Failing Late in Production:</strong> If <code>DATABASE_URL</code> is missing on startup and you don't validate it immediately, the server boots \"healthy\" and crashes 2 hours later on the first user checkout!</li>\n        <li><strong>Broken Base64 Tokens on <code>split('=')</code>:</strong> Connection strings and API tokens often contain <code>=</code> signs (e.g. <code>API_KEY=abc==</code>). Naive <code>line.split('=')[1]</code> truncates the key!</li>\n      </ul>\n      <h4>Step-by-Step Mental Model</h4>\n      <ol>\n        <li><strong>Parse Line-by-Line:</strong> Skip empty lines and <code>#</code> comments.</li>\n        <li><strong>Split on First <code>=</code> Only:</strong> Keep any extra <code>=</code> signs inside the value; strip matching surrounding single/double quotes.</li>\n        <li><strong>Fail-Fast Schema Check:</strong> Apply defaults for optional keys and verify every key in <code>requiredKeys</code> is present and non-empty at boot!</li>\n      </ol>",
      "conceptExplanation": "<p><strong>12-Factor Configuration</strong> separates config/secrets from source code using <code>.env</code> files loaded into <code>process.env</code>.</p>\n      <ul>\n        <li>Ignore blank lines and <code>#</code> comments; split strictly on the first <code>=</code>.</li>\n        <li>Strip surrounding quotes (<code>\"...\"</code> or <code>'...'</code>) and validate required keys at startup (fail fast).</li>\n      </ul>",
      "mendixComparison": {
        "inMendix": "Mendix uses <strong>Module Constants</strong> overridden per environment in Mendix Cloud / Developer Portal before starting the runtime.",
        "inFullStack": "In Node.js, Vite, and Docker, those environment constants live in <code>.env</code> files (<code>.env.local</code> gitignored!) and are validated at boot via a config schema.",
        "mentalBridge": "A <code>.env</code> file is the pro-code equivalent of Mendix Cloud Environment Constants—one codebase, different runtime values per environment."
      },
      "mendixRosetta": {
        "title": "Mendix Equivalent: Environment Constants vs. .env + Fail-Fast Boot Validation",
        "explanation": "Mendix overrides Constants per cloud node. Pro-code apps load .env key-value pairs and validate required keys on startup so misconfigurations fail immediately."
      },
      "realtimeExample": {
        "title": "NexusTrade: Boot-Time .env Loader & Secret Guard",
        "scenario": "Parsing .env text containing comments, quoted strings, and base64 secrets with = padding, then validating required keys.",
        "code": "# .env.production\nPORT=8080\nAPP_NAME=\"NexusTrade Desk\"\nWEBHOOK_SECRET=aGVsbG8==",
        "walkthrough": "Splitting on the first <code>=</code> preserves <code>aGVsbG8==</code> intact, while stripping outer quotes turns <code>\"NexusTrade Desk\"</code> into <code>NexusTrade Desk</code>."
      },
      "interviewQuestions": [
        {
          "targetFirms": "Amazon / Stripe / Vercel",
          "question": "Why must `.env` (containing secrets) be listed in `.gitignore`, and what should be committed instead?",
          "whatInterviewerExpects": "Never commit real credentials to Git history; commit a `.env.example` template with placeholder keys so teammates know which variables are required.",
          "trapToAvoid": "Saying deleting `.env` in a later commit removes the secret from Git.",
          "modelAnswer": "Secrets committed to Git remain permanently in Git commit history even if deleted later. Keep `.env` in `.gitignore`, commit a `.env.example` with empty/dummy values documenting required keys, and inject real secrets via CI/CD or a secret manager."
        },
        {
          "targetFirms": "Atlassian / Uber",
          "question": "In Node.js/Vite, why is it dangerous to prefix a secret database password with `VITE_` or `NEXT_PUBLIC_`?",
          "whatInterviewerExpects": "Understanding that `VITE_` / `NEXT_PUBLIC_` variables are bundled straight into public browser JavaScript!",
          "trapToAvoid": "Thinking `.env` files are always hidden from browser users.",
          "modelAnswer": "Frontend bundlers like Vite and Next.js inline any env variable prefixed with `VITE_` or `NEXT_PUBLIC_` directly into the client JavaScript bundle shipped to every user’s browser. Only public URLs/keys belong there; private secrets must stay strictly on the backend."
        }
      ],
      "interviewQuestion": {
        "targetFirms": "Amazon / Stripe / Vercel",
        "question": "Why must `.env` (containing secrets) be listed in `.gitignore`, and what should be committed instead?",
        "whatInterviewerExpects": "Never commit real credentials to Git history; commit a `.env.example` template with placeholder keys so teammates know which variables are required.",
        "trapToAvoid": "Saying deleting `.env` in a later commit removes the secret from Git.",
        "modelAnswer": "Secrets committed to Git remain permanently in Git commit history even if deleted later. Keep `.env` in `.gitignore`, commit a `.env.example` with empty/dummy values documenting required keys, and inject real secrets via CI/CD or a secret manager."
      },
      "problemStatement": "<p>Implement <code>loadEnvConfig(envText, requiredKeys, defaults)</code> to parse a <code>.env</code> string and validate required environment variables.</p>\n      <ul>\n        <li>Split <code>envText</code> into lines. Trim each line; ignore blank lines and lines starting with <code>'#'</code>.</li>\n        <li>For each valid line containing <code>'='</code>:\n          <ul>\n            <li>Split at the <strong>first</strong> <code>'='</code> into <code>key</code> (trimmed) and <code>val</code> (trimmed).</li>\n            <li>If <code>val</code> starts and ends with matching <code>\"...\"</code> or <code>'...'</code> (length &gt;= 2), strip the outer quotes.</li>\n          </ul>\n        </li>\n        <li>Merge <code>defaults</code> (default <code>{}</code>) underneath parsed env values (parsed env overrides defaults).</li>\n        <li>Check every key in <code>requiredKeys</code>: if missing or empty string <code>''</code>, push to <code>missingKeys</code>.</li>\n      </ul>\n      <p>Return <code>{ valid: missingKeys.length === 0, config, missingKeys }</code>.</p>",
      "functionName": "loadEnvConfig",
      "starterCode": "/**\n * Parses .env text, applies defaults, and checks required keys.\n * @param {string} envText\n * @param {string[]} requiredKeys\n * @param {Object<string, string>} defaults\n * @returns {{ valid: boolean, config: Object<string, string>, missingKeys: string[] }}\n */\nfunction loadEnvConfig(envText, requiredKeys = [], defaults = {}) {\n  // Implement here\n}",
      "referenceSolution": "function loadEnvConfig(envText, requiredKeys = [], defaults = {}) {\n  const parsed = {};\n  const lines = String(envText || '').split(/\\r?\\n/);\n\n  for (let i = 0; i < lines.length; i++) {\n    const line = lines[i].trim();\n    if (!line || line.startsWith('#')) continue;\n    const eqIdx = line.indexOf('=');\n    if (eqIdx === -1) continue;\n\n    const key = line.slice(0, eqIdx).trim();\n    let val = line.slice(eqIdx + 1).trim();\n    if (val.length >= 2) {\n      const first = val[0];\n      const last = val[val.length - 1];\n      if ((first === '\"' && last === '\"') || (first === \"'\" && last === \"'\")) {\n        val = val.slice(1, -1);\n      }\n    }\n    if (key) {\n      parsed[key] = val;\n    }\n  }\n\n  const config = { ...(defaults || {}), ...parsed };\n  const missingKeys = [];\n  for (let i = 0; i < requiredKeys.length; i++) {\n    const req = requiredKeys[i];\n    if (!Object.prototype.hasOwnProperty.call(config, req) || config[req] === '') {\n      missingKeys.push(req);\n    }\n  }\n\n  return {\n    valid: missingKeys.length === 0,\n    config,\n    missingKeys\n  };\n}",
      "hints": [
        "Use line.indexOf(\"=\") so values like secret=abc== keep their trailing == characters.",
        "Merge { ...defaults, ...parsed } before checking requiredKeys so defaults can satisfy optional-override keys."
      ],
      "tests": [
        {
          "description": "Parses comments, quotes, and = inside values while applying defaults",
          "input": [
            "# NexusTrade config\n\nPORT=8080\nAPP_NAME=\"Nexus Trade\"\nTOKEN=abc==\n",
            [
              "PORT",
              "TOKEN",
              "ENV"
            ],
            {
              "ENV": "development",
              "PORT": "3000"
            }
          ],
          "expected": {
            "valid": true,
            "config": {
              "ENV": "development",
              "PORT": "8080",
              "APP_NAME": "Nexus Trade",
              "TOKEN": "abc=="
            },
            "missingKeys": []
          }
        },
        {
          "description": "Detects missing or blank required keys cleanly",
          "input": [
            "DB_URL=\nPORT=9000",
            [
              "DB_URL",
              "JWT_SECRET"
            ],
            {}
          ],
          "expected": {
            "valid": false,
            "config": {
              "DB_URL": "",
              "PORT": "9000"
            },
            "missingKeys": [
              "DB_URL",
              "JWT_SECRET"
            ]
          }
        },
        {
          "description": "Handles empty .env with defaults",
          "input": [
            "",
            [
              "NODE_ENV"
            ],
            {
              "NODE_ENV": "test"
            }
          ],
          "expected": {
            "valid": true,
            "config": {
              "NODE_ENV": "test"
            },
            "missingKeys": []
          }
        }
      ]
    },
    {
      "id": "found-37",
      "title": "package.json SemVer Constraint Checker",
      "tier": "Tier 4: HTTP, Web Fundamentals & Dev Tooling",
      "difficulty": "Foundation",
      "xp": 175,
      "beginnerGuide": "<h3>Decoding <code>^1.4.2</code> and <code>~1.4.2</code> in <code>package.json</code></h3>\n      <p>Open any JavaScript project's <code>package.json</code> and you'll see dependencies like <code>\"react\": \"^18.2.0\"</code> or <code>\"lodash\": \"~4.17.21\"</code>. Those little <code>^</code> and <code>~</code> symbols decide which library upgrades <code>npm install</code> is allowed to pull automatically!</p>\n      <h4>What Breaks in Real Apps When SemVer Ranges Surprise Teams</h4>\n      <ul>\n        <li><strong>\"Works on My Machine\" Drift:</strong> Because <code>^1.2.0</code> allows <code>1.9.0</code> on your teammate's laptop unless you commit <code>package-lock.json</code>, two machines can install different minor versions!</li>\n        <li><strong>Breaking <code>0.x.y</code> Rule:</strong> In SemVer, versions starting with <code>0.</code> treat the <em>minor</em> digit as breaking—so <code>^0.2.3</code> does NOT allow <code>0.3.0</code>!</li>\n      </ul>\n      <h4>Step-by-Step Mental Model</h4>\n      <ol>\n        <li><strong><code>MAJOR.MINOR.PATCH</code>:</strong>\n          <ul>\n            <li><strong>MAJOR:</strong> Breaking API changes (<code>1.x -> 2.0</code>).</li>\n            <li><strong>MINOR:</strong> Backwards-compatible new features (<code>1.2 -> 1.3</code>).</li>\n            <li><strong>PATCH:</strong> Backwards-compatible bug fixes (<code>1.2.0 -> 1.2.1</code>).</li>\n          </ul>\n        </li>\n        <li><strong>Caret (<code>^</code>):</strong> Allows updates that do not change the leftmost non-zero digit (for <code>&gt;=1.0.0</code>: same MAJOR, <code>&gt;=</code> base version; for <code>0.y.z</code> with <code>y &gt; 0</code>: same <code>0.y</code>!).</li>\n        <li><strong>Tilde (<code>~</code>):</strong> Allows PATCH-level updates only (same MAJOR and MINOR, <code>patch &gt;= basePatch</code>).</li>\n      </ol>",
      "conceptExplanation": "<p><strong>Semantic Versioning (SemVer)</strong> encodes compatibility in <code>MAJOR.MINOR.PATCH</code>:</p>\n      <ul>\n        <li>Exact (<code>1.4.2</code>): must match <code>[1, 4, 2]</code> identically.</li>\n        <li>Tilde (<code>~M.m.p</code>): <code>[M, m, &gt;=p]</code> (patch upgrades only).</li>\n        <li>Caret (<code>^M.m.p</code>): for <code>M &gt;= 1</code>, <code>&gt;= M.m.p</code> and <code>&lt; (M+1).0.0</code>; for <code>0.m.p</code> (<code>m &gt;= 1</code>), <code>&gt;= 0.m.p</code> and <code>&lt; 0.(m+1).0</code>.</li>\n      </ul>",
      "mendixComparison": {
        "inMendix": "Mendix Marketplace modules use manual version numbers downloaded into your <code>modules/</code> folder inside Studio Pro.",
        "inFullStack": "npm/pnpm resolves hundreds of packages dynamically using SemVer ranges in <code>package.json</code> and pins exact resolved versions in <code>package-lock.json</code>.",
        "mentalBridge": "<code>package.json</code> is your shopping list with version flexibility (<code>^18.2.0</code>); <code>package-lock.json</code> is the exact receipt guaranteeing every developer and CI server installs identical bytes."
      },
      "mendixRosetta": {
        "title": "Mendix Equivalent: Marketplace Module Versioning vs. package.json + Lockfile",
        "explanation": "Mendix pins downloaded module .mpk files in your repo. npm uses package.json SemVer ranges paired with package-lock.json for reproducible builds."
      },
      "realtimeExample": {
        "title": "NexusTrade: Dependency Upgrade Policy Check in CI",
        "scenario": "Checking whether candidate package version 1.8.0 satisfies a ^1.4.2 constraint while blocking 2.0.0 breaking upgrades.",
        "code": "// ^1.4.2 allows >=1.4.2 and <2.0.0 -> 1.8.0 PASSES, 2.0.0 FAILS\n// ~1.4.2 allows >=1.4.2 and <1.5.0 -> 1.4.9 PASSES, 1.5.0 FAILS",
        "walkthrough": "Comparing parsed <code>[major, minor, patch]</code> tuples lexicographically makes SemVer bounds exact and easy to verify."
      },
      "interviewQuestions": [
        {
          "targetFirms": "Vercel / Atlassian / Amazon",
          "question": "What is the difference between `package.json` and `package-lock.json`, and should `package-lock.json` be committed to Git?",
          "whatInterviewerExpects": "Yes—commit `package-lock.json` for applications so `npm ci` installs deterministic exact versions across dev and CI.",
          "trapToAvoid": "Saying `package-lock.json` should be gitignored.",
          "modelAnswer": "`package.json` declares allowed SemVer ranges (`^18.2.0`), whereas `package-lock.json` records the exact resolved version and integrity SHA hash of every direct and transitive package. Applications must commit `package-lock.json` and run `npm ci` in CI for deterministic builds."
        },
        {
          "targetFirms": "Stripe / Google",
          "question": "Why does `^0.4.2` reject `0.5.0` even though the major version is still `0`?",
          "whatInterviewerExpects": "Knowing SemVer treats `0.x.y` as initial unstable development where minor bumps may break APIs.",
          "trapToAvoid": "Assuming `^0.4.2` allows up to `0.99.0`.",
          "modelAnswer": "In SemVer, `0.x.y` indicates unstable pre-1.0 development where breaking changes happen on minor increments. Therefore caret `^` locks the leftmost non-zero digit: `^0.4.2` means `>=0.4.2 <0.5.0`."
        }
      ],
      "interviewQuestion": {
        "targetFirms": "Vercel / Atlassian / Amazon",
        "question": "What is the difference between `package.json` and `package-lock.json`, and should `package-lock.json` be committed to Git?",
        "whatInterviewerExpects": "Yes—commit `package-lock.json` for applications so `npm ci` installs deterministic exact versions across dev and CI.",
        "trapToAvoid": "Saying `package-lock.json` should be gitignored.",
        "modelAnswer": "`package.json` declares allowed SemVer ranges (`^18.2.0`), whereas `package-lock.json` records the exact resolved version and integrity SHA hash of every direct and transitive package. Applications must commit `package-lock.json` and run `npm ci` in CI for deterministic builds."
      },
      "problemStatement": "<p>Implement <code>satisfiesSemverRange(version, range)</code> to check whether a <code>MAJOR.MINOR.PATCH</code> version satisfies a SemVer constraint.</p>\n      <ul>\n        <li>Support <code>range</code> formats:\n          <ul>\n            <li>Exact: <code>\"1.4.2\"</code> (operator <code>'='</code>)</li>\n            <li>Tilde: <code>\"~1.4.2\"</code> (operator <code>'~'</code>: <code>&gt;= M.m.p</code> and <code>&lt; M.(m+1).0</code>)</li>\n            <li>Caret: <code>\"^1.4.2\"</code> (operator <code>'^'</code>: if <code>M &gt; 0</code>, <code>&gt;= M.m.p</code> and <code>&lt; (M+1).0.0</code>; if <code>M === 0 && m &gt; 0</code>, <code>&gt;= 0.m.p</code> and <code>&lt; 0.(m+1).0</code>; if <code>M === 0 && m === 0</code>, exact <code>0.0.p</code>)</li>\n            <li>GTE: <code>\"&gt;=1.4.2\"</code> (operator <code>'&gt;='</code>)</li>\n          </ul>\n        </li>\n      </ul>\n      <p>Return <code>{ satisfied: boolean, operator: string, parsedVersion: number[] }</code>.</p>",
      "functionName": "satisfiesSemverRange",
      "starterCode": "/**\n * Checks whether a MAJOR.MINOR.PATCH version satisfies =, ~, ^, or >= SemVer range.\n * @param {string} version\n * @param {string} range\n * @returns {{ satisfied: boolean, operator: string, parsedVersion: number[] }}\n */\nfunction satisfiesSemverRange(version, range) {\n  // Implement here\n}",
      "referenceSolution": "function satisfiesSemverRange(version, range) {\n  function parseTuple(v) {\n    return String(v).trim().split('.').map(function(n) { return parseInt(n, 10); });\n  }\n  function cmp(a, b) {\n    for (let i = 0; i < 3; i++) {\n      if (a[i] !== b[i]) return a[i] - b[i];\n    }\n    return 0;\n  }\n\n  const parsedVersion = parseTuple(version);\n  const r = String(range).trim();\n  let operator = '=';\n  let baseStr = r;\n\n  if (r.startsWith('>=')) {\n    operator = '>=';\n    baseStr = r.slice(2);\n  } else if (r.startsWith('^')) {\n    operator = '^';\n    baseStr = r.slice(1);\n  } else if (r.startsWith('~')) {\n    operator = '~';\n    baseStr = r.slice(1);\n  }\n\n  const base = parseTuple(baseStr);\n  let satisfied = false;\n\n  if (operator === '=') {\n    satisfied = cmp(parsedVersion, base) === 0;\n  } else if (operator === '>=') {\n    satisfied = cmp(parsedVersion, base) >= 0;\n  } else if (operator === '~') {\n    const upper = [base[0], base[1] + 1, 0];\n    satisfied = cmp(parsedVersion, base) >= 0 && cmp(parsedVersion, upper) < 0;\n  } else if (operator === '^') {\n    let upper;\n    if (base[0] > 0) {\n      upper = [base[0] + 1, 0, 0];\n    } else if (base[1] > 0) {\n      upper = [0, base[1] + 1, 0];\n    } else {\n      upper = [0, 0, base[2] + 1];\n    }\n    satisfied = cmp(parsedVersion, base) >= 0 && cmp(parsedVersion, upper) < 0;\n  }\n\n  return { satisfied, operator, parsedVersion };\n}",
      "hints": [
        "Write a helper cmp(tupleA, tupleB) comparing major, then minor, then patch.",
        "Express ~ and ^ as [lowerInclusive, upperExclusive) bounds using cmp(v, base) >= 0 && cmp(v, upper) < 0."
      ],
      "tests": [
        {
          "description": "Accepts minor bump under caret ^1.2.0 and rejects major bump",
          "input": [
            "1.9.4",
            "^1.2.0"
          ],
          "expected": {
            "satisfied": true,
            "operator": "^",
            "parsedVersion": [
              1,
              9,
              4
            ]
          }
        },
        {
          "description": "Enforces strict 0.x.y caret rule rejecting 0.5.0 for ^0.4.2",
          "input": [
            "0.5.0",
            "^0.4.2"
          ],
          "expected": {
            "satisfied": false,
            "operator": "^",
            "parsedVersion": [
              0,
              5,
              0
            ]
          }
        },
        {
          "description": "Enforces tilde ~1.4.2 allowing patch 1.4.9 while rejecting >= 1.5.0",
          "input": [
            "1.4.9",
            "~1.4.2"
          ],
          "expected": {
            "satisfied": true,
            "operator": "~",
            "parsedVersion": [
              1,
              4,
              9
            ]
          }
        }
      ]
    },
    {
      "id": "found-38",
      "title": "ES Modules (import/export) vs. CommonJS Dependency Graph",
      "tier": "Tier 4: HTTP, Web Fundamentals & Dev Tooling",
      "difficulty": "Intermediate",
      "xp": 175,
      "beginnerGuide": "<h3>Why JavaScript Has Two Module Systems (<code>import</code> vs <code>require</code>)</h3>\n      <p>As soon as an app grows past one file, you split code into modules (<code>pricing.js</code>, <code>orders.js</code>). Node.js originally used <strong>CommonJS</strong> (<code>require()</code> / <code>module.exports</code>), while modern JS &amp; browsers standardized <strong>ES Modules (ESM)</strong> (<code>import</code> / <code>export</code>).</p>\n      <h4>What Breaks in Real Apps with Module Graphs</h4>\n      <ul>\n        <li><strong>Circular Dependencies:</strong> If <code>orders.js</code> imports <code>portfolio.js</code> and <code>portfolio.js</code> imports <code>orders.js</code>, one file sees an incomplete/undefined export at boot!</li>\n        <li><strong>Mixing <code>require()</code> and <code>import</code>:</strong> Calling <code>require()</code> on an ESM-only package (or forgetting file extensions in strict ESM) throws <code>ERR_REQUIRE_ESM</code> or breaks tree-shaking.</li>\n      </ul>\n      <h4>Step-by-Step Mental Model</h4>\n      <ol>\n        <li><strong>ESM (<code>import/export</code>):</strong> Statically analyzed before code runs -> enables bundler tree-shaking (deleting unused exports!).</li>\n        <li><strong>CJS (<code>require/module.exports</code>):</strong> Loaded synchronously at runtime.</li>\n        <li><strong>Graph Validation:</strong> Every local import must resolve to an existing file, and DFS cycle detection catches circular loops (<code>A -> B -> A</code>) before runtime bugs appear.</li>\n      </ol>",
      "conceptExplanation": "<p>Modern toolchains analyze module dependency graphs statically:</p>\n      <ul>\n        <li><strong>ESM</strong> (<code>import / export</code>): static graph, async-capable, supports tree-shaking.</li>\n        <li><strong>CommonJS</strong> (<code>require / module.exports</code>): dynamic synchronous loading.</li>\n        <li>Dependency analyzers check for <strong>missing local targets</strong>, <strong>mixed ESM/CJS boundaries</strong>, and <strong>circular dependency cycles</strong>.</li>\n      </ul>",
      "mendixComparison": {
        "inMendix": "Mendix Studio Pro prevents circular module dependencies at design time via its App Explorer warning checks and compiles Java dependencies automatically.",
        "inFullStack": "In Vite, TypeScript, and Node.js, modules reference each other directly by file path—so ESLint/bundlers catch missing imports and circular dependency cycles.",
        "mentalBridge": "An ESM dependency graph is the pro-code equivalent of Mendix's cross-module dependency tree, where circular references cause partial initialization bugs."
      },
      "mendixRosetta": {
        "title": "Mendix Equivalent: Cross-Module Dependency Checks vs. ESM/CJS Graph",
        "explanation": "Where Mendix flags circular module references in Studio Pro, JS/TS projects use static import graphs and lint rules to prevent cycles."
      },
      "realtimeExample": {
        "title": "NexusTrade: Pre-Build Import Graph Validator",
        "scenario": "Scanning src/ modules to catch missing relative imports, mixed ESM->CJS warnings, and circular dependency cycles before bundling.",
        "code": "// orders.js -> imports risk.js -> imports orders.js (CYCLE!)\n// Extracting shared types into types.js breaks the cycle:\n// orders.js -> types.js\n// risk.js   -> types.js",
        "walkthrough": "Detecting cycles via DFS (3-color marking: unvisited / visiting / visited) finds exact loops like <code>orders.js -&gt; risk.js</code> cleanly."
      },
      "interviewQuestions": [
        {
          "targetFirms": "Vercel / Google / Meta",
          "question": "Why can bundlers like Vite/Webpack tree-shake unused ES Module (`import/export`) functions much better than CommonJS (`require`)?",
          "whatInterviewerExpects": "ESM `import`/`export` syntax is static (must be top-level, cannot be inside `if`), whereas `require()` is dynamic runtime JS that can be computed or conditional.",
          "trapToAvoid": "Saying ESM is just newer syntax with identical bundler behavior.",
          "modelAnswer": "ES Module `import` and `export` statements are statically analyzable at parse time—the bundler knows the exact dependency graph without executing code and can safely strip unused exports (tree-shaking). CommonJS `require()` is a normal runtime function call that can be conditional or dynamic, making static dead-code elimination unreliable."
        },
        {
          "targetFirms": "Amazon / Atlassian",
          "question": "What happens at runtime if File A and File B have a circular dependency in Node.js?",
          "whatInterviewerExpects": "Node returns a partial (incomplete) exports object to break the infinite loop, often causing `TypeError: X is not a function` at runtime; solved by extracting shared code to File C.",
          "trapToAvoid": "Saying Node.js always throws a CircularDependencyError at startup.",
          "modelAnswer": "Node.js does not throw an error automatically—to prevent infinite recursion, it returns an incomplete/in-progress exports object to the cycle edge. Calling an exported function before the other file finishes initializing throws `TypeError` at runtime. Fix it by extracting shared helpers/types into a third module."
        }
      ],
      "interviewQuestion": {
        "targetFirms": "Vercel / Google / Meta",
        "question": "Why can bundlers like Vite/Webpack tree-shake unused ES Module (`import/export`) functions much better than CommonJS (`require`)?",
        "whatInterviewerExpects": "ESM `import`/`export` syntax is static (must be top-level, cannot be inside `if`), whereas `require()` is dynamic runtime JS that can be computed or conditional.",
        "trapToAvoid": "Saying ESM is just newer syntax with identical bundler behavior.",
        "modelAnswer": "ES Module `import` and `export` statements are statically analyzable at parse time—the bundler knows the exact dependency graph without executing code and can safely strip unused exports (tree-shaking). CommonJS `require()` is a normal runtime function call that can be conditional or dynamic, making static dead-code elimination unreliable."
      },
      "problemStatement": "<p>Implement <code>analyzeModuleGraph(modules)</code> to validate a project's module dependency graph.</p>\n      <p><code>modules</code> is an array of <code>{ file: string, style: 'esm'|'cjs', imports: string[] }</code>.</p>\n      <ul>\n        <li><code>missingImports</code>: array of <code>{ from: string, target: string }</code> for any imported target not present in <code>modules</code>.</li>\n        <li><code>mixedBoundaryWarnings</code>: array of <code>{ from: string, target: string }</code> when an existing module with <code>style: 'cjs'</code> imports an existing module with <code>style: 'esm'</code> (since legacy <code>require()</code> of ESM fails in older Node runtimes).</li>\n        <li><code>hasCycle</code>: boolean—true if the directed graph contains any circular dependency (including self-import <code>a -&gt; a</code>).</li>\n      </ul>\n      <p>Return <code>{ moduleCount: modules.length, missingImports, mixedBoundaryWarnings, hasCycle, healthy: missingImports.length === 0 && !hasCycle }</code>.</p>",
      "functionName": "analyzeModuleGraph",
      "starterCode": "/**\n * Detects missing imports, CJS->ESM boundary warnings, and circular dependency cycles.\n * @param {Array<{file: string, style: 'esm'|'cjs', imports: string[]}>} modules\n * @returns {{ moduleCount: number, missingImports: Array<Object>, mixedBoundaryWarnings: Array<Object>, hasCycle: boolean, healthy: boolean }}\n */\nfunction analyzeModuleGraph(modules) {\n  // Implement here\n}",
      "referenceSolution": "function analyzeModuleGraph(modules) {\n  const byFile = new Map();\n  for (let i = 0; i < modules.length; i++) {\n    byFile.set(modules[i].file, modules[i]);\n  }\n\n  const missingImports = [];\n  const mixedBoundaryWarnings = [];\n\n  for (let i = 0; i < modules.length; i++) {\n    const mod = modules[i];\n    const imps = mod.imports || [];\n    for (let j = 0; j < imps.length; j++) {\n      const target = imps[j];\n      if (!byFile.has(target)) {\n        missingImports.push({ from: mod.file, target });\n      } else {\n        const targetMod = byFile.get(target);\n        if (mod.style === 'cjs' && targetMod.style === 'esm') {\n          mixedBoundaryWarnings.push({ from: mod.file, target });\n        }\n      }\n    }\n  }\n\n  // 3-state DFS: 0 = unvisited, 1 = visiting, 2 = visited\n  const state = new Map();\n  let hasCycle = false;\n\n  function dfs(file) {\n    if (hasCycle) return;\n    state.set(file, 1);\n    const mod = byFile.get(file);\n    const imps = mod ? (mod.imports || []) : [];\n    for (let i = 0; i < imps.length; i++) {\n      const next = imps[i];\n      if (!byFile.has(next)) continue;\n      const s = state.get(next) || 0;\n      if (s === 1) {\n        hasCycle = true;\n        return;\n      }\n      if (s === 0) {\n        dfs(next);\n      }\n    }\n    state.set(file, 2);\n  }\n\n  for (let i = 0; i < modules.length; i++) {\n    if ((state.get(modules[i].file) || 0) === 0) {\n      dfs(modules[i].file);\n    }\n  }\n\n  return {\n    moduleCount: modules.length,\n    missingImports,\n    mixedBoundaryWarnings,\n    hasCycle,\n    healthy: missingImports.length === 0 && !hasCycle\n  };\n}",
      "hints": [
        "Index modules into a Map by file first so lookups and missing-target checks are O(1).",
        "Use 3-color DFS (0=unvisited, 1=currently on recursion stack, 2=done) to detect directed cycles accurately."
      ],
      "tests": [
        {
          "description": "Validates clean acyclic ESM dependency graph",
          "input": [
            [
              {
                "file": "index.js",
                "style": "esm",
                "imports": [
                  "orders.js",
                  "utils.js"
                ]
              },
              {
                "file": "orders.js",
                "style": "esm",
                "imports": [
                  "utils.js"
                ]
              },
              {
                "file": "utils.js",
                "style": "esm",
                "imports": []
              }
            ]
          ],
          "expected": {
            "moduleCount": 3,
            "missingImports": [],
            "mixedBoundaryWarnings": [],
            "hasCycle": false,
            "healthy": true
          }
        },
        {
          "description": "Detects circular dependency cycle cleanly",
          "input": [
            [
              {
                "file": "orders.js",
                "style": "esm",
                "imports": [
                  "risk.js"
                ]
              },
              {
                "file": "risk.js",
                "style": "esm",
                "imports": [
                  "orders.js"
                ]
              }
            ]
          ],
          "expected": {
            "moduleCount": 2,
            "missingImports": [],
            "mixedBoundaryWarnings": [],
            "hasCycle": true,
            "healthy": false
          }
        },
        {
          "description": "Flags missing import and CJS->ESM boundary warning",
          "input": [
            [
              {
                "file": "legacy.cjs",
                "style": "cjs",
                "imports": [
                  "modern.mjs",
                  "ghost.js"
                ]
              },
              {
                "file": "modern.mjs",
                "style": "esm",
                "imports": []
              }
            ]
          ],
          "expected": {
            "moduleCount": 2,
            "missingImports": [
              {
                "from": "legacy.cjs",
                "target": "ghost.js"
              }
            ],
            "mixedBoundaryWarnings": [
              {
                "from": "legacy.cjs",
                "target": "modern.mjs"
              }
            ],
            "hasCycle": false,
            "healthy": false
          }
        }
      ]
    },
    {
      "id": "found-39",
      "title": "Git Commit, Branch & Merge Conflict Simulator",
      "tier": "Tier 4: HTTP, Web Fundamentals & Dev Tooling",
      "difficulty": "Intermediate",
      "xp": 175,
      "beginnerGuide": "<h3>How Git Branches Actually Work Under the Hood</h3>\n      <p>Many beginners picture a Git branch as copying the entire project folder. In reality, a Git branch is just a tiny <strong>40-character sticky note</strong> pointing to a commit! Moving between branches, making commits, and merging is just updating pointers and comparing file snapshots.</p>\n      <h4>What Breaks in Real Teams Without Git Branch Mastery</h4>\n      <ul>\n        <li><strong>Committing Straight to <code>main</code>:</strong> Breaks CI for the whole team when unfinished code lands on the shared branch.</li>\n        <li><strong>Fear of Merge Conflicts:</strong> A merge conflict isn't an error—it simply means two branches edited the <em>same file</em> independently since diverging, so Git asks a human which lines to keep!</li>\n      </ul>\n      <h4>Step-by-Step Mental Model</h4>\n      <ol>\n        <li><strong><code>commit</code>:</strong> Creates a new snapshot pointing to the current branch's parent commit and advances the active branch pointer forward.</li>\n        <li><strong><code>branch &amp; checkout</code>:</strong> Creates a new pointer at the current commit and switches <code>HEAD</code> to follow that branch.</li>\n        <li><strong><code>merge</code>:</strong>\n          <ul>\n            <li>If target branch is already ahead of current branch (no divergent commits on current) -> <strong>Fast-Forward</strong> (just slide pointer!).</li>\n            <li>If both branches added commits since diverging -> check modified files on both sides since their Lowest Common Ancestor; overlapping file edits produce a <strong>Merge Conflict</strong>!</li>\n          </ul>\n        </li>\n      </ol>",
      "conceptExplanation": "<p><strong>Git</strong> models history as a Directed Acyclic Graph (DAG) of immutable commits with mutable branch pointers:</p>\n      <ul>\n        <li><strong>Fast-Forward Merge:</strong> Current branch has 0 new commits since diverging; pointer simply advances to target commit.</li>\n        <li><strong>3-Way Merge:</strong> Compares Base (common ancestor), Ours, and Theirs—clean if disjoint files changed; reports conflicts on overlapping modified files.</li>\n      </ul>",
      "mendixComparison": {
        "inMendix": "Mendix Team Server uses Git (since Mendix 10!) under the hood for branches, commits, and visual Studio Pro model merge conflicts.",
        "inFullStack": "In pro-code Git CLI, you create feature branches (<code>git checkout -b feat/order-form</code>), commit file diffs, and open Pull Requests that either fast-forward or 3-way merge into <code>main</code>.",
        "mentalBridge": "Mendix 10 Team Server IS Git! Understanding commits, branches, fast-forward vs 3-way merge, and conflicts transfers directly to both Studio Pro and VS Code."
      },
      "mendixRosetta": {
        "title": "Mendix Equivalent: Team Server Branches & Merge Conflict Resolution",
        "explanation": "Mendix 10 Team Server runs on Git internally. Every branch, commit, and conflict in Studio Pro follows the exact DAG pointer mechanics modeled here."
      },
      "realtimeExample": {
        "title": "NexusTrade: Feature Branch Merge Readiness Check",
        "scenario": "Checking if feat/charts can fast-forward onto main, merges cleanly via 3-way merge, or hits a file conflict on orders.js.",
        "code": "// main:    c0 -> c1 (edited config.js)\n// feature: c0 -> c2 (edited chart.js)\n// Base = c0; Ours changed [config.js], Theirs changed [chart.js]\n// Disjoint edits => Clean 3-way merge!",
        "walkthrough": "Because <code>config.js</code> and <code>chart.js</code> do not overlap since ancestor <code>c0</code>, Git merges them automatically without conflict."
      },
      "interviewQuestions": [
        {
          "targetFirms": "Atlassian / GitHub / Amazon",
          "question": "What is the difference between a fast-forward `git merge` and a 3-way merge (merge commit), vs `git rebase`?",
          "whatInterviewerExpects": "Pointer slide when linear (fast-forward), new 2-parent merge commit when diverged (3-way), and replaying commits onto a new base to keep history linear (`rebase`, never on shared pushed branches!).",
          "trapToAvoid": "Saying `git rebase` should be run on shared `main` branches already pulled by teammates.",
          "modelAnswer": "A fast-forward merge happens when the target branch has no new commits since branching—Git simply moves the pointer forward. A 3-way merge creates a new merge commit combining two diverged histories using their common ancestor. `git rebase` rewrites commits onto a new tip for a clean linear history, but must never be used on shared public branches because it rewrites commit hashes."
        },
        {
          "targetFirms": "Meta / Microsoft",
          "question": "What is \"detached HEAD\" in Git, and how do you recover if you accidentally made commits while in detached HEAD state?",
          "whatInterviewerExpects": "`HEAD` points directly to a commit hash instead of a branch ref; creating a new branch (`git checkout -b rescue`) immediately anchors those commits.",
          "trapToAvoid": "Panicking or thinking those commits are permanently lost.",
          "modelAnswer": "Detached HEAD means `HEAD` points directly to a commit SHA rather than a branch name. Any new commits made there have no branch label, so switching away leaves them orphaned (until GC). Running `git branch rescue-work` or `git checkout -b rescue-work` right away attaches a branch pointer and saves all commits."
        }
      ],
      "interviewQuestion": {
        "targetFirms": "Atlassian / GitHub / Amazon",
        "question": "What is the difference between a fast-forward `git merge` and a 3-way merge (merge commit), vs `git rebase`?",
        "whatInterviewerExpects": "Pointer slide when linear (fast-forward), new 2-parent merge commit when diverged (3-way), and replaying commits onto a new base to keep history linear (`rebase`, never on shared pushed branches!).",
        "trapToAvoid": "Saying `git rebase` should be run on shared `main` branches already pulled by teammates.",
        "modelAnswer": "A fast-forward merge happens when the target branch has no new commits since branching—Git simply moves the pointer forward. A 3-way merge creates a new merge commit combining two diverged histories using their common ancestor. `git rebase` rewrites commits onto a new tip for a clean linear history, but must never be used on shared public branches because it rewrites commit hashes."
      },
      "problemStatement": "<p>Implement <code>simulateGitWorkflow(commands)</code> starting with a single branch <code>'main'</code> at commit <code>'c0'</code> (parent <code>null</code>, changedFiles <code>[]</code>) and <code>currentBranch = 'main'</code>.</p>\n      <p>Process each command in <code>commands</code>:</p>\n      <ul>\n        <li><code>{ op: 'branch', name }</code>: creates branch <code>name</code> pointing to current branch's tip commit (if it doesn't already exist).</li>\n        <li><code>{ op: 'checkout', name }</code>: switches <code>currentBranch = name</code>.</li>\n        <li><code>{ op: 'commit', id, files }</code>: creates commit <code>id</code> with parent = current branch's tip, <code>files</code> = array of modified file names, and advances <code>currentBranch</code> to <code>id</code>.</li>\n        <li><code>{ op: 'merge', from }</code>: merges branch <code>from</code> into <code>currentBranch</code>:\n          <ul>\n            <li>Find Lowest Common Ancestor (LCA) of <code>oursTip</code> and <code>theirsTip</code>.</li>\n            <li>If <code>oursTip === lca</code> (current branch hasn't diverged ahead): <strong>fast-forward</strong>! Move <code>currentBranch</code> tip to <code>theirsTip</code>, record <code>{ type: 'fast-forward', into: currentBranch, from }</code>.</li>\n            <li>Else if <code>theirsTip === lca</code>: already up-to-date (no-op).</li>\n            <li>Else (diverged): collect all files modified after <code>lca</code> up to <code>oursTip</code> and after <code>lca</code> up to <code>theirsTip</code>. Any file in BOTH sets is a conflict!\n              <ul>\n                <li>If conflicts exist (sorted alphabetically): record <code>{ type: 'conflict', into: currentBranch, from, files: sortedConflicts }</code> (do NOT advance branch).</li>\n                <li>If zero conflicts: create merge commit <code>'merge-' + from + '-into-' + currentBranch</code> and record <code>{ type: '3-way', into: currentBranch, from }</code>.</li>\n              </ul>\n            </li>\n          </ul>\n        </li>\n      </ul>\n      <p>Return <code>{ currentBranch, branchTips, mergeResults }</code>.</p>",
      "functionName": "simulateGitWorkflow",
      "starterCode": "/**\n * Simulates Git commit DAG, branching, fast-forward vs 3-way merges, and file conflicts.\n * @param {Array<Object>} commands\n * @returns {{ currentBranch: string, branchTips: Object<string, string>, mergeResults: Array<Object> }}\n */\nfunction simulateGitWorkflow(commands) {\n  // Implement here\n}",
      "referenceSolution": "function simulateGitWorkflow(commands) {\n  const commits = { c0: { id: 'c0', parent: null, parent2: null, files: [] } };\n  const branchTips = { main: 'c0' };\n  let currentBranch = 'main';\n  const mergeResults = [];\n\n  function getAncestors(startId) {\n    const visited = new Set();\n    const queue = [startId];\n    while (queue.length > 0) {\n      const cur = queue.shift();\n      if (!cur || visited.has(cur)) continue;\n      visited.add(cur);\n      const node = commits[cur];\n      if (node.parent) queue.push(node.parent);\n      if (node.parent2) queue.push(node.parent2);\n    }\n    return visited;\n  }\n\n  function findLca(aId, bId) {\n    const aAnc = getAncestors(aId);\n    const queue = [bId];\n    const seen = new Set();\n    while (queue.length > 0) {\n      const cur = queue.shift();\n      if (!cur || seen.has(cur)) continue;\n      seen.add(cur);\n      if (aAnc.has(cur)) return cur;\n      const node = commits[cur];\n      if (node.parent) queue.push(node.parent);\n      if (node.parent2) queue.push(node.parent2);\n    }\n    return 'c0';\n  }\n\n  function filesSince(tipId, lcaId) {\n    const set = new Set();\n    let cur = tipId;\n    while (cur && cur !== lcaId) {\n      const node = commits[cur];\n      for (let i = 0; i < node.files.length; i++) {\n        set.add(node.files[i]);\n      }\n      cur = node.parent;\n    }\n    return set;\n  }\n\n  for (let i = 0; i < commands.length; i++) {\n    const cmd = commands[i];\n    if (cmd.op === 'branch') {\n      if (!branchTips[cmd.name]) {\n        branchTips[cmd.name] = branchTips[currentBranch];\n      }\n    } else if (cmd.op === 'checkout') {\n      if (branchTips[cmd.name]) {\n        currentBranch = cmd.name;\n      }\n    } else if (cmd.op === 'commit') {\n      commits[cmd.id] = {\n        id: cmd.id,\n        parent: branchTips[currentBranch],\n        parent2: null,\n        files: cmd.files || []\n      };\n      branchTips[currentBranch] = cmd.id;\n    } else if (cmd.op === 'merge') {\n      const ours = branchTips[currentBranch];\n      const theirs = branchTips[cmd.from];\n      if (!theirs || ours === theirs) continue;\n      const lca = findLca(ours, theirs);\n      if (ours === lca) {\n        branchTips[currentBranch] = theirs;\n        mergeResults.push({ type: 'fast-forward', into: currentBranch, from: cmd.from });\n      } else if (theirs !== lca) {\n        const ourFiles = filesSince(ours, lca);\n        const theirFiles = filesSince(theirs, lca);\n        const conflicts = [];\n        ourFiles.forEach(function(f) {\n          if (theirFiles.has(f)) conflicts.push(f);\n        });\n        conflicts.sort();\n        if (conflicts.length > 0) {\n          mergeResults.push({ type: 'conflict', into: currentBranch, from: cmd.from, files: conflicts });\n        } else {\n          const mergeId = 'merge-' + cmd.from + '-into-' + currentBranch;\n          commits[mergeId] = { id: mergeId, parent: ours, parent2: theirs, files: [] };\n          branchTips[currentBranch] = mergeId;\n          mergeResults.push({ type: '3-way', into: currentBranch, from: cmd.from });\n        }\n      }\n    }\n  }\n\n  return { currentBranch, branchTips, mergeResults };\n}",
      "hints": [
        "Track each commit with { id, parent, files } and branchTips mapping branchName -> commitId.",
        "If currentBranch tip equals the LCA of ours and theirs, perform a fast-forward by setting branchTips[currentBranch] = theirs."
      ],
      "tests": [
        {
          "description": "Performs clean fast-forward merge when main has no new commits",
          "input": [
            [
              {
                "op": "branch",
                "name": "feat"
              },
              {
                "op": "checkout",
                "name": "feat"
              },
              {
                "op": "commit",
                "id": "c1",
                "files": [
                  "chart.js"
                ]
              },
              {
                "op": "checkout",
                "name": "main"
              },
              {
                "op": "merge",
                "from": "feat"
              }
            ]
          ],
          "expected": {
            "currentBranch": "main",
            "branchTips": {
              "main": "c1",
              "feat": "c1"
            },
            "mergeResults": [
              {
                "type": "fast-forward",
                "into": "main",
                "from": "feat"
              }
            ]
          }
        },
        {
          "description": "Performs 3-way merge when diverged branches edit disjoint files",
          "input": [
            [
              {
                "op": "branch",
                "name": "feat"
              },
              {
                "op": "commit",
                "id": "c1",
                "files": [
                  "config.js"
                ]
              },
              {
                "op": "checkout",
                "name": "feat"
              },
              {
                "op": "commit",
                "id": "c2",
                "files": [
                  "chart.js"
                ]
              },
              {
                "op": "checkout",
                "name": "main"
              },
              {
                "op": "merge",
                "from": "feat"
              }
            ]
          ],
          "expected": {
            "currentBranch": "main",
            "branchTips": {
              "main": "merge-feat-into-main",
              "feat": "c2"
            },
            "mergeResults": [
              {
                "type": "3-way",
                "into": "main",
                "from": "feat"
              }
            ]
          }
        },
        {
          "description": "Detects merge conflict when both diverged branches edit same file",
          "input": [
            [
              {
                "op": "branch",
                "name": "feat"
              },
              {
                "op": "commit",
                "id": "c1",
                "files": [
                  "orders.js",
                  "readme.md"
                ]
              },
              {
                "op": "checkout",
                "name": "feat"
              },
              {
                "op": "commit",
                "id": "c2",
                "files": [
                  "orders.js"
                ]
              },
              {
                "op": "checkout",
                "name": "main"
              },
              {
                "op": "merge",
                "from": "feat"
              }
            ]
          ],
          "expected": {
            "currentBranch": "main",
            "branchTips": {
              "main": "c1",
              "feat": "c2"
            },
            "mergeResults": [
              {
                "type": "conflict",
                "into": "main",
                "from": "feat",
                "files": [
                  "orders.js"
                ]
              }
            ]
          }
        }
      ]
    },
    {
      "id": "found-40",
      "title": "CLI Command, Positional Args & --flag Parser",
      "tier": "Tier 4: HTTP, Web Fundamentals & Dev Tooling",
      "difficulty": "Foundation",
      "xp": 175,
      "beginnerGuide": "<h3>How Terminal CLIs Like <code>npm</code>, <code>git</code>, and <code>vite</code> Parse Arguments</h3>\n      <p>Coming from GUI tools like Mendix Studio Pro, the command line (<code>git commit -m \"fix\"</code>, <code>vite --port=3000 --open</code>) can feel intimidating at first. Underneath, every Node.js CLI just receives an array of strings called <code>process.argv.slice(2)</code>!</p>\n      <h4>What Breaks in Real Apps with Naive <code>argv</code> Indexing</h4>\n      <ul>\n        <li><strong>Hardcoded <code>argv[0]</code> Assumptions:</strong> If a user puts <code>--verbose</code> before the target filename, hardcoded positional indices read <code>\"--verbose\"</code> as the filename!</li>\n        <li><strong>Two Flag Styles:</strong> Users pass both <code>--port=8080</code> AND <code>--port 8080</code>—both must work seamlessly!</li>\n      </ul>\n      <h4>Step-by-Step Mental Model</h4>\n      <ol>\n        <li><strong>Tokens Starting with <code>--</code>:</strong>\n          <ul>\n            <li>Contains <code>=</code> (<code>--port=8080</code>): split on first <code>=</code> -> <code>flags.port = \"8080\"</code>.</li>\n            <li>Followed by a non-flag value token (<code>--port 8080</code>): consume next token as value.</li>\n            <li>Otherwise (<code>--dry-run</code>): boolean flag <code>true</code>!</li>\n          </ul>\n        </li>\n        <li><strong>Short Flags (<code>-v</code>):</strong> Set boolean <code>true</code> per single character (even clustered like <code>-vf</code>!).</li>\n        <li><strong>Positional Args:</strong> Remaining non-flag tokens (first one is the <code>command</code>, rest are <code>positionals</code>).</li>\n      </ol>",
      "conceptExplanation": "<p>CLI tools parse an array of string tokens (<code>process.argv.slice(2)</code>) into structured <strong>command</strong>, <strong>positional arguments</strong>, and <strong>flags</strong>:</p>\n      <ul>\n        <li>Long flags: <code>--key=value</code>, <code>--key value</code>, or boolean <code>--flag</code>.</li>\n        <li>Short flags: <code>-v</code> or clustered <code>-vf</code> as booleans.</li>\n        <li>Positional tokens appear anywhere outside flag values.</li>\n      </ul>",
      "mendixComparison": {
        "inMendix": "Mendix builds and deploys are triggered via visual buttons in Studio Pro or the <code>mx</code> / <code>mxbuild</code> command-line flags.",
        "inFullStack": "In full-stack Node/React workflows, almost every build, test, migration, and deploy task runs via CLI commands like <code>npx prisma migrate deploy --preview-feature</code>.",
        "mentalBridge": "A CLI parser converts plain terminal words into a clean JavaScript config object—just like turning a Mendix Run Configurations dialog into parameters."
      },
      "mendixRosetta": {
        "title": "Mendix Equivalent: mxbuild CLI Arguments vs. Node.js process.argv Parser",
        "explanation": "Every developer tool (git, npm, vite, docker, mxbuild) parses an argv string array into commands, positionals, and key-value/boolean flags."
      },
      "realtimeExample": {
        "title": "NexusTrade: CLI Trade Backtest Runner Arguments",
        "scenario": "Parsing `backtest AAPL MSFT --days=30 --dry-run -v` cleanly regardless of flag ordering.",
        "code": "// argv tokens: ['backtest', '--dry-run', 'AAPL', '--days', '30', '-v']\n// Parsed output:\n// { command: 'backtest', positionals: ['AAPL'], flags: { 'dry-run': true, days: '30', v: true } }",
        "walkthrough": "Handling both <code>--days=30</code> and <code>--days 30</code> means users never hit frustrating CLI syntax surprises."
      },
      "interviewQuestions": [
        {
          "targetFirms": "Vercel / Cloudflare / Microsoft",
          "question": "In Node.js, what are `process.argv[0]` and `process.argv[1]`, and why do CLIs parse `process.argv.slice(2)`?",
          "whatInterviewerExpects": "Knowing `[0]` is the Node executable path, `[1]` is the script file path, and `[2..]` are actual user arguments.",
          "trapToAvoid": "Assuming `process.argv[0]` is the first user argument.",
          "modelAnswer": "In Node.js, `process.argv[0]` is the path to the `node` binary, and `process.argv[1]` is the path to the executed `.js` file. All user-supplied commands and flags start at index 2, so CLI parsers slice `process.argv.slice(2)`."
        },
        {
          "targetFirms": "Amazon / Atlassian",
          "question": "What does the `--` (double-dash separator) convention mean in POSIX/npm CLI commands like `npm test -- --watch`?",
          "whatInterviewerExpects": "Signaling end of options so everything after `--` is treated as positional args or forwarded verbatim to an underlying script.",
          "trapToAvoid": "Saying `--` is a syntax error.",
          "modelAnswer": "In POSIX CLI conventions, a standalone `--` marks the end of option parsing—any tokens after it are treated strictly as positional arguments (or, in `npm run`, forwarded directly to the underlying command rather than interpreted by `npm` itself)."
        }
      ],
      "interviewQuestion": {
        "targetFirms": "Vercel / Cloudflare / Microsoft",
        "question": "In Node.js, what are `process.argv[0]` and `process.argv[1]`, and why do CLIs parse `process.argv.slice(2)`?",
        "whatInterviewerExpects": "Knowing `[0]` is the Node executable path, `[1]` is the script file path, and `[2..]` are actual user arguments.",
        "trapToAvoid": "Assuming `process.argv[0]` is the first user argument.",
        "modelAnswer": "In Node.js, `process.argv[0]` is the path to the `node` binary, and `process.argv[1]` is the path to the executed `.js` file. All user-supplied commands and flags start at index 2, so CLI parsers slice `process.argv.slice(2)`."
      },
      "problemStatement": "<p>Implement <code>parseCliInvocation(tokens, booleanFlags = [])</code> to parse an array of CLI string tokens into <code>{ command, positionals, flags }</code>.</p>\n      <ul>\n        <li><code>--key=val</code>: always sets <code>flags[key] = val</code> (split on the first <code>'='</code>).</li>\n        <li><code>--key</code> (without <code>'='</code>): if <code>booleanFlags.includes(key)</code>, or there is no next token, or the next token starts with <code>'-'</code>, set <code>flags[key] = true</code>. Otherwise consume the next token as <code>flags[key] = nextToken</code>.</li>\n        <li>Short flag or cluster <code>-abc</code> (starts with single <code>'-'</code>, length &gt;= 2): sets <code>flags[ch] = true</code> for each character <code>ch</code>.</li>\n        <li>All remaining tokens are positional: the first positional becomes <code>command</code> (or <code>null</code> if none), and the rest go into <code>positionals</code>.</li>\n      </ul>\n      <p>Return <code>{ command, positionals, flags }</code>.</p>",
      "functionName": "parseCliInvocation",
      "starterCode": "/**\n * Parses CLI tokens into command, positional arguments, and flags.\n * @param {string[]} tokens\n * @param {string[]} booleanFlags\n * @returns {{ command: string|null, positionals: string[], flags: Object<string, string|boolean> }}\n */\nfunction parseCliInvocation(tokens, booleanFlags = []) {\n  // Implement here\n}",
      "referenceSolution": "function parseCliInvocation(tokens, booleanFlags = []) {\n  const boolSet = new Set(booleanFlags || []);\n  const allPositionals = [];\n  const flags = {};\n\n  for (let i = 0; i < tokens.length; i++) {\n    const tok = tokens[i];\n    if (tok.startsWith('--') && tok.length > 2) {\n      const body = tok.slice(2);\n      const eqIdx = body.indexOf('=');\n      if (eqIdx !== -1) {\n        const key = body.slice(0, eqIdx);\n        const val = body.slice(eqIdx + 1);\n        flags[key] = val;\n      } else if (boolSet.has(body) || i + 1 >= tokens.length || tokens[i + 1].startsWith('-')) {\n        flags[body] = true;\n      } else {\n        flags[body] = tokens[i + 1];\n        i += 1;\n      }\n    } else if (tok.startsWith('-') && tok.length > 1) {\n      for (let c = 1; c < tok.length; c++) {\n        flags[tok[c]] = true;\n      }\n    } else {\n      allPositionals.push(tok);\n    }\n  }\n\n  return {\n    command: allPositionals.length > 0 ? allPositionals[0] : null,\n    positionals: allPositionals.slice(1),\n    flags\n  };\n}",
      "hints": [
        "Check tok.startsWith(\"--\") before tok.startsWith(\"-\") so --port is not treated as short flags.",
        "Advance i += 1 whenever a non-boolean --key consumes the next token as its value."
      ],
      "tests": [
        {
          "description": "Parses command, positionals, = flags, space-separated flags, and boolean flags",
          "input": [
            [
              "deploy",
              "--env",
              "prod",
              "--dry-run",
              "us-east",
              "--port=8080",
              "-vf"
            ],
            [
              "dry-run"
            ]
          ],
          "expected": {
            "command": "deploy",
            "positionals": [
              "us-east"
            ],
            "flags": {
              "env": "prod",
              "dry-run": true,
              "port": "8080",
              "v": true,
              "f": true
            }
          }
        },
        {
          "description": "Handles trailing boolean flag at end of argv without a value",
          "input": [
            [
              "status",
              "--watch"
            ],
            []
          ],
          "expected": {
            "command": "status",
            "positionals": [],
            "flags": {
              "watch": true
            }
          }
        },
        {
          "description": "Returns command: null when only flags are passed",
          "input": [
            [
              "--help"
            ],
            [
              "help"
            ]
          ],
          "expected": {
            "command": null,
            "positionals": [],
            "flags": {
              "help": true
            }
          }
        }
      ]
    },
    {
      "id": "found-41",
      "title": "Primary Keys & Foreign Key Referential Integrity",
      "tier": "Tier 5: Core SQL, Relational Basics & Capstone 0",
      "difficulty": "Foundation",
      "xp": 200,
      "beginnerGuide": "<h3>Why Relational Databases Enforce Primary &amp; Foreign Keys</h3>\n      <p>In Mendix, you drag an Association arrow from <code>Order</code> to <code>Account</code> in the Domain Model and never worry about orphan pointers. In SQL databases (PostgreSQL, MySQL, SQLite), tables store flat rows—so <strong>Primary Keys (PK)</strong> and <strong>Foreign Keys (FK)</strong> are the constraints that keep relationships trustworthy!</p>\n      <h4>What Breaks in Real Apps Without Key Constraints</h4>\n      <ul>\n        <li><strong>Duplicate or Null Identity:</strong> Without a unique non-null <code>PRIMARY KEY</code>, two accounts can share <code>id = 42</code>—causing balance updates or logins to hit the wrong user!</li>\n        <li><strong>Orphaned Orders:</strong> Without a <code>FOREIGN KEY (account_id) REFERENCES accounts(id)</code>, deleting a user or inserting a typo <code>account_id = 999</code> leaves ghost orders belonging to nobody!</li>\n      </ul>\n      <h4>Step-by-Step Mental Model</h4>\n      <ol>\n        <li><strong>Primary Key Rule:</strong> Must be non-null/non-undefined AND 100% unique across every row in that table.</li>\n        <li><strong>Foreign Key Rule:</strong> Every non-null FK value on a child row MUST match an existing Primary Key on the parent table!</li>\n      </ol>",
      "conceptExplanation": "<p>Relational integrity rests on two foundational SQL constraints:</p>\n      <ul>\n        <li><strong>Entity Integrity (<code>PRIMARY KEY</code>):</strong> Uniquely identifies every row in a table; cannot be <code>NULL</code> or duplicated.</li>\n        <li><strong>Referential Integrity (<code>FOREIGN KEY</code>):</strong> Guarantees every child row's FK column points to an existing parent PK row (no orphan records).</li>\n      </ul>",
      "mendixComparison": {
        "inMendix": "Mendix auto-generates an internal 64-bit <code>ID</code> Primary Key for every Persistable Entity and turns Associations into Foreign Key columns or join tables in PostgreSQL.",
        "inFullStack": "In SQL / Prisma / PostgreSQL, you declare <code>id SERIAL PRIMARY KEY</code> and <code>account_id INT REFERENCES accounts(id)</code> explicitly in migrations.",
        "mentalBridge": "A SQL <code>PRIMARY KEY</code> is Mendix's internal <code>$Entity/id</code>, and a <code>FOREIGN KEY</code> is the physical database column behind a Mendix 1-to-Many Association arrow."
      },
      "mendixRosetta": {
        "title": "Mendix Equivalent: Persistable Entity ID & 1-to-Many Association Constraints",
        "explanation": "Behind Mendix’s visual Domain Model arrows, PostgreSQL stores integer Primary Keys and Foreign Key constraints to prevent duplicate IDs and orphaned child rows."
      },
      "realtimeExample": {
        "title": "NexusTrade: Pre-Migration Integrity Audit for Users & Orders",
        "scenario": "Validating legacy CSV imports before inserting into PostgreSQL tables with strict PK/FK constraints.",
        "code": "CREATE TABLE accounts (\n  id INT PRIMARY KEY,\n  email TEXT UNIQUE NOT NULL\n);\nCREATE TABLE orders (\n  order_id TEXT PRIMARY KEY,\n  account_id INT NOT NULL REFERENCES accounts(id)\n);",
        "walkthrough": "PostgreSQL rejects duplicate <code>id</code>s, null PKs, and any order whose <code>account_id</code> is absent from <code>accounts</code>."
      },
      "interviewQuestions": [
        {
          "targetFirms": "Amazon / Flipkart / Razorpay",
          "question": "What is the difference between a Primary Key, a Unique Constraint, and a Foreign Key?",
          "whatInterviewerExpects": "PK = unique + NOT NULL (one per table, identifies row); UNIQUE = unique (allows NULLs in most SQL DBs, multiple allowed per table); FK = references PK/unique key in another table to enforce parent existence.",
          "trapToAvoid": "Saying a table can have multiple Primary Keys (instead of one composite PK).",
          "modelAnswer": "A table has at most one `PRIMARY KEY` (single or composite columns) which uniquely identifies each row and forbids `NULL`. A `UNIQUE` constraint also prevents duplicates (e.g., `email`), though you can have several per table and most SQL engines allow `NULL`. A `FOREIGN KEY` links a column to a parent table’s primary/unique key, rejecting orphan child rows."
        },
        {
          "targetFirms": "Stripe / Uber",
          "question": "What do `ON DELETE CASCADE` vs `ON DELETE RESTRICT` do on a Foreign Key constraint?",
          "whatInterviewerExpects": "`CASCADE` deletes child rows automatically when parent is deleted; `RESTRICT`/`NO ACTION` blocks deleting parent while children exist.",
          "trapToAvoid": "Recommending `ON DELETE CASCADE` on financial ledger/order history tables!",
          "modelAnswer": "`ON DELETE CASCADE` automatically deletes all referencing child rows when a parent row is deleted—useful for ephemeral user settings, dangerous for financial orders/invoices where audit trails must survive! `ON DELETE RESTRICT` blocks deleting a parent if any child rows still reference it."
        }
      ],
      "interviewQuestion": {
        "targetFirms": "Amazon / Flipkart / Razorpay",
        "question": "What is the difference between a Primary Key, a Unique Constraint, and a Foreign Key?",
        "whatInterviewerExpects": "PK = unique + NOT NULL (one per table, identifies row); UNIQUE = unique (allows NULLs in most SQL DBs, multiple allowed per table); FK = references PK/unique key in another table to enforce parent existence.",
        "trapToAvoid": "Saying a table can have multiple Primary Keys (instead of one composite PK).",
        "modelAnswer": "A table has at most one `PRIMARY KEY` (single or composite columns) which uniquely identifies each row and forbids `NULL`. A `UNIQUE` constraint also prevents duplicates (e.g., `email`), though you can have several per table and most SQL engines allow `NULL`. A `FOREIGN KEY` links a column to a parent table’s primary/unique key, rejecting orphan child rows."
      },
      "problemStatement": "<p>Implement <code>validateRelationalIntegrity(accounts, orders)</code> to enforce Primary Key and Foreign Key rules across two relational tables.</p>\n      <ul>\n        <li><code>accounts</code> rows have <code>{ id }</code> (Primary Key = <code>id</code>).</li>\n        <li><code>orders</code> rows have <code>{ orderId, accountId }</code> (Primary Key = <code>orderId</code>, Foreign Key = <code>accountId -&gt; accounts.id</code>).</li>\n        <li>Collect violations in order:\n          <ol>\n            <li>Scan <code>accounts</code>: if <code>id == null</code> push <code>'NULL_PK:accounts'</code>; else if duplicate <code>id</code> push <code>'DUPLICATE_PK:accounts:' + id</code>; else register valid account ID.</li>\n            <li>Scan <code>orders</code>: if <code>orderId == null</code> push <code>'NULL_PK:orders'</code>; else if duplicate <code>orderId</code> push <code>'DUPLICATE_PK:orders:' + orderId</code>.</li>\n            <li>For each order: if <code>accountId == null</code> or not in valid account IDs, push <code>'ORPHAN_FK:orders:' + orderId + '-&gt;' + accountId</code>.</li>\n          </ol>\n        </li>\n      </ul>\n      <p>Return <code>{ valid: violations.length === 0, violations, validAccountIdsCount }</code>.</p>",
      "functionName": "validateRelationalIntegrity",
      "starterCode": "/**\n * Validates Primary Key uniqueness/non-null and Foreign Key references across tables.\n * @param {Array<{id: any}>} accounts\n * @param {Array<{orderId: any, accountId: any}>} orders\n * @returns {{ valid: boolean, violations: string[], validAccountIdsCount: number }}\n */\nfunction validateRelationalIntegrity(accounts, orders) {\n  // Implement here\n}",
      "referenceSolution": "function validateRelationalIntegrity(accounts, orders) {\n  const violations = [];\n  const accountIds = new Set();\n\n  for (let i = 0; i < accounts.length; i++) {\n    const id = accounts[i].id;\n    if (id === null || id === undefined) {\n      violations.push('NULL_PK:accounts');\n    } else if (accountIds.has(id)) {\n      violations.push('DUPLICATE_PK:accounts:' + id);\n    } else {\n      accountIds.add(id);\n    }\n  }\n\n  const orderIds = new Set();\n  for (let i = 0; i < orders.length; i++) {\n    const ord = orders[i];\n    if (ord.orderId === null || ord.orderId === undefined) {\n      violations.push('NULL_PK:orders');\n    } else if (orderIds.has(ord.orderId)) {\n      violations.push('DUPLICATE_PK:orders:' + ord.orderId);\n    } else {\n      orderIds.add(ord.orderId);\n    }\n\n    if (ord.accountId === null || ord.accountId === undefined || !accountIds.has(ord.accountId)) {\n      violations.push('ORPHAN_FK:orders:' + ord.orderId + '->' + ord.accountId);\n    }\n  }\n\n  return {\n    valid: violations.length === 0,\n    violations,\n    validAccountIdsCount: accountIds.size\n  };\n}",
      "hints": [
        "Use two Sets (accountIds and orderIds) to detect duplicate PKs in O(1) time.",
        "An order with a missing or null accountId still gets checked for orphan FK after checking its own orderId PK."
      ],
      "tests": [
        {
          "description": "Passes valid relational accounts and orders tables",
          "input": [
            [
              {
                "id": 1
              },
              {
                "id": 2
              }
            ],
            [
              {
                "orderId": "O1",
                "accountId": 1
              },
              {
                "orderId": "O2",
                "accountId": 2
              }
            ]
          ],
          "expected": {
            "valid": true,
            "violations": [],
            "validAccountIdsCount": 2
          }
        },
        {
          "description": "Catches duplicate account PK, null order PK, and orphan FK",
          "input": [
            [
              {
                "id": 1
              },
              {
                "id": 1
              }
            ],
            [
              {
                "orderId": null,
                "accountId": 99
              }
            ]
          ],
          "expected": {
            "valid": false,
            "violations": [
              "DUPLICATE_PK:accounts:1",
              "NULL_PK:orders",
              "ORPHAN_FK:orders:null->99"
            ],
            "validAccountIdsCount": 1
          }
        },
        {
          "description": "Catches duplicate order PK while FK is valid",
          "input": [
            [
              {
                "id": 10
              }
            ],
            [
              {
                "orderId": "O1",
                "accountId": 10
              },
              {
                "orderId": "O1",
                "accountId": 10
              }
            ]
          ],
          "expected": {
            "valid": false,
            "violations": [
              "DUPLICATE_PK:orders:O1"
            ],
            "validAccountIdsCount": 1
          }
        }
      ]
    },
    {
      "id": "found-42",
      "title": "SQL SELECT / WHERE Filter & Projection Engine",
      "tier": "Tier 5: Core SQL, Relational Basics & Capstone 0",
      "difficulty": "Foundation",
      "xp": 200,
      "beginnerGuide": "<h3>How SQL Reads, Filters, and Projects Table Rows</h3>\n      <p>Every SQL query starts with the fundamentals: <code>SELECT symbol, price FROM orders WHERE status = 'OPEN' AND qty &gt;= 10</code>. Notice SQL does two separate jobs: <code>WHERE</code> picks which <strong>rows</strong> survive, and <code>SELECT</code> picks which <strong>columns</strong> are returned!</p>\n      <h4>What Breaks in Real Apps with Naive <code>SELECT *</code></h4>\n      <ul>\n        <li><strong>Over-Fetching &amp; Secret Leaks:</strong> Running <code>SELECT * FROM users</code> pulls giant bio columns AND <code>password_hash</code> columns over the wire when the UI only needed <code>id, name</code>!</li>\n        <li><strong>Logical Execution Order Confusion:</strong> Beginners try to reference a column alias from <code>SELECT</code> inside <code>WHERE</code>—which fails in SQL because <code>WHERE</code> executes <em>before</em> <code>SELECT</code>!</li>\n      </ul>\n      <h4>Step-by-Step Mental Model</h4>\n      <ol>\n        <li><strong><code>FROM</code>:</strong> Start with the source table rows.</li>\n        <li><strong><code>WHERE</code>:</strong> Filter rows matching every predicate (<code>=</code>, <code>!=</code>, <code>&gt;</code>, <code>&lt;</code>, <code>&gt;=</code>, <code>&lt;=</code>, <code>IN</code>).</li>\n        <li><strong><code>SELECT</code> (Projection):</strong> Build each output row containing ONLY the requested columns (or all columns if <code>['*']</code>).</li>\n      </ol>",
      "conceptExplanation": "<p>SQL <code>SELECT ... FROM ... WHERE ...</code> combines row filtering (selection) and column subsetting (projection):</p>\n      <ul>\n        <li><code>WHERE</code> evaluates row predicates first; <code>SELECT</code> projects columns afterward.</li>\n        <li>Supporting <code>=</code>, <code>!=</code>, <code>&gt;</code>, <code>&lt;</code>, <code>&gt;=</code>, <code>&lt;=</code>, and <code>IN</code> covers 90% of operational filter queries.</li>\n      </ul>",
      "mendixComparison": {
        "inMendix": "Mendix Retrieve from Database uses <strong>XPath constraints</strong> like <code>[Status = 'OPEN' and Qty &gt;= 10]</code>—which Mendix compiles directly into a SQL <code>WHERE</code> clause.",
        "inFullStack": "In PostgreSQL / Prisma / Drizzle, you write SQL <code>SELECT cols FROM table WHERE ...</code> directly, giving you explicit control over projected columns so you never leak sensitive fields or waste bandwidth.",
        "mentalBridge": "Mendix XPath constraints ARE SQL <code>WHERE</code> clauses, and choosing specific attributes in an OQL / REST DTO is SQL <code>SELECT</code> projection."
      },
      "mendixRosetta": {
        "title": "Mendix Equivalent: Database Retrieve XPath Constraints vs. SQL SELECT/WHERE",
        "explanation": "Mendix XPath filters translate into SQL WHERE clauses under the hood. Learning SQL directly lets you project exact columns and tune queries."
      },
      "realtimeExample": {
        "title": "NexusTrade: Minimal-Column Open Buy Orders Query",
        "scenario": "Selecting only id, symbol, and qty (omitting internal audit notes) for OPEN BUY/SELL orders with qty >= 10.",
        "code": "SELECT id, symbol, qty\nFROM orders\nWHERE status = 'OPEN'\n  AND side IN ('BUY', 'SELL')\n  AND qty >= 10;",
        "walkthrough": "Filtering rows in <code>WHERE</code> first and projecting only 3 columns keeps API payloads tiny and fast."
      },
      "interviewQuestions": [
        {
          "targetFirms": "Amazon / Google / Flipkart",
          "question": "What is the logical execution order of `SELECT`, `FROM`, `WHERE`, `GROUP BY`, `HAVING`, `ORDER BY`, `LIMIT` in SQL?",
          "whatInterviewerExpects": "`FROM` -> `WHERE` -> `GROUP BY` -> `HAVING` -> `SELECT` -> `ORDER BY` -> `LIMIT`.",
          "trapToAvoid": "Thinking `SELECT` executes first because it is written first.",
          "modelAnswer": "SQL executes logically in this order: 1. `FROM` (and `JOIN`s), 2. `WHERE` (filters raw rows), 3. `GROUP BY`, 4. `HAVING` (filters groups), 5. `SELECT` (projects columns/aliases), 6. `ORDER BY`, 7. `LIMIT`/`OFFSET`. That is why `WHERE` cannot see column aliases created in `SELECT`."
        },
        {
          "targetFirms": "Stripe / Razorpay",
          "question": "Why is `SELECT *` discouraged in production backend queries?",
          "whatInterviewerExpects": "Over-fetching network/memory, breaking Index-Only Scans in Postgres, schema-change coupling, and accidentally exposing sensitive columns like `password_hash`.",
          "trapToAvoid": "Saying `SELECT *` is only a readability preference.",
          "modelAnswer": "`SELECT *` prevents Index-Only Scans (forcing heap table lookups even when an index covers the needed columns), wastes memory/bandwidth on unused large text/JSONB columns, and risks leaking sensitive fields if new columns are added later."
        }
      ],
      "interviewQuestion": {
        "targetFirms": "Amazon / Google / Flipkart",
        "question": "What is the logical execution order of `SELECT`, `FROM`, `WHERE`, `GROUP BY`, `HAVING`, `ORDER BY`, `LIMIT` in SQL?",
        "whatInterviewerExpects": "`FROM` -> `WHERE` -> `GROUP BY` -> `HAVING` -> `SELECT` -> `ORDER BY` -> `LIMIT`.",
        "trapToAvoid": "Thinking `SELECT` executes first because it is written first.",
        "modelAnswer": "SQL executes logically in this order: 1. `FROM` (and `JOIN`s), 2. `WHERE` (filters raw rows), 3. `GROUP BY`, 4. `HAVING` (filters groups), 5. `SELECT` (projects columns/aliases), 6. `ORDER BY`, 7. `LIMIT`/`OFFSET`. That is why `WHERE` cannot see column aliases created in `SELECT`."
      },
      "problemStatement": "<p>Implement <code>executeSqlSelectWhere(rows, selectColumns, whereConditions)</code> to simulate SQL <code>WHERE</code> filtering and <code>SELECT</code> column projection.</p>\n      <ul>\n        <li><code>whereConditions</code> is an array of <code>{ field, op, value }</code> combined with logical <code>AND</code>. Supported <code>op</code>: <code>'='</code>, <code>'!='</code>, <code>'&gt;'</code>, <code>'&lt;'</code>, <code>'&gt;='</code>, <code>'&lt;='</code>, <code>'IN'</code> (where <code>value</code> is an array).</li>\n        <li>If <code>selectColumns</code> is <code>['*']</code>, project all keys of each matching row (as a shallow copy). Otherwise project only the listed columns in <code>selectColumns</code>.</li>\n      </ul>\n      <p>Return the array of projected row objects.</p>",
      "functionName": "executeSqlSelectWhere",
      "starterCode": "/**\n * Executes SQL WHERE filtering (AND conditions) followed by SELECT projection.\n * @param {Array<Object>} rows\n * @param {string[]} selectColumns\n * @param {Array<{field: string, op: string, value: any}>} whereConditions\n * @returns {Array<Object>}\n */\nfunction executeSqlSelectWhere(rows, selectColumns, whereConditions) {\n  // Implement here\n}",
      "referenceSolution": "function executeSqlSelectWhere(rows, selectColumns, whereConditions) {\n  function matchesCondition(row, cond) {\n    const val = row[cond.field];\n    switch (cond.op) {\n      case '=': return val === cond.value;\n      case '!=': return val !== cond.value;\n      case '>': return val > cond.value;\n      case '<': return val < cond.value;\n      case '>=': return val >= cond.value;\n      case '<=': return val <= cond.value;\n      case 'IN': return Array.isArray(cond.value) && cond.value.includes(val);\n      default: return false;\n    }\n  }\n\n  const filtered = rows.filter(function(row) {\n    for (let i = 0; i < whereConditions.length; i++) {\n      if (!matchesCondition(row, whereConditions[i])) return false;\n    }\n    return true;\n  });\n\n  const selectAll = selectColumns.length === 1 && selectColumns[0] === '*';\n  return filtered.map(function(row) {\n    if (selectAll) return { ...row };\n    const projected = {};\n    for (let i = 0; i < selectColumns.length; i++) {\n      const col = selectColumns[i];\n      projected[col] = row[col] !== undefined ? row[col] : null;\n    }\n    return projected;\n  });\n}",
      "hints": [
        "Filter rows against ALL whereConditions first, then project columns onto new objects.",
        "Handle selectColumns = [\"*\"] by returning { ...row } so caller rows are never mutated."
      ],
      "tests": [
        {
          "description": "Filters with =, >=, and IN then projects specific columns",
          "input": [
            [
              {
                "id": 1,
                "symbol": "AAPL",
                "side": "BUY",
                "qty": 20,
                "status": "OPEN",
                "secretNote": "vip"
              },
              {
                "id": 2,
                "symbol": "MSFT",
                "side": "SELL",
                "qty": 5,
                "status": "OPEN",
                "secretNote": "x"
              },
              {
                "id": 3,
                "symbol": "NVDA",
                "side": "BUY",
                "qty": 15,
                "status": "CANCELLED",
                "secretNote": "y"
              }
            ],
            [
              "id",
              "symbol",
              "qty"
            ],
            [
              {
                "field": "status",
                "op": "=",
                "value": "OPEN"
              },
              {
                "field": "qty",
                "op": ">=",
                "value": 10
              },
              {
                "field": "symbol",
                "op": "IN",
                "value": [
                  "AAPL",
                  "NVDA"
                ]
              }
            ]
          ],
          "expected": [
            {
              "id": 1,
              "symbol": "AAPL",
              "qty": 20
            }
          ]
        },
        {
          "description": "Supports wildcard [\"*\"] projection with != and < conditions",
          "input": [
            [
              {
                "id": 1,
                "price": 50,
                "status": "OPEN"
              },
              {
                "id": 2,
                "price": 200,
                "status": "OPEN"
              }
            ],
            [
              "*"
            ],
            [
              {
                "field": "status",
                "op": "!=",
                "value": "CLOSED"
              },
              {
                "field": "price",
                "op": "<",
                "value": 100
              }
            ]
          ],
          "expected": [
            {
              "id": 1,
              "price": 50,
              "status": "OPEN"
            }
          ]
        },
        {
          "description": "Returns empty array when no rows satisfy WHERE clause",
          "input": [
            [
              {
                "id": 1,
                "qty": 2
              }
            ],
            [
              "id"
            ],
            [
              {
                "field": "qty",
                "op": ">",
                "value": 100
              }
            ]
          ],
          "expected": []
        }
      ]
    },
    {
      "id": "found-43",
      "title": "SQL ORDER BY + LIMIT / OFFSET Pagination Engine",
      "tier": "Tier 5: Core SQL, Relational Basics & Capstone 0",
      "difficulty": "Foundation",
      "xp": 200,
      "beginnerGuide": "<h3>Why Sorting + Pagination Belong Together</h3>\n      <p>Returning 50,000 rows in one API response crashes browsers and mobile apps. Instead, SQL slices pages using <code>LIMIT</code> and <code>OFFSET</code>. But here is a trap almost every beginner falls into: calling <code>LIMIT 10 OFFSET 20</code> <em>without</em> an <code>ORDER BY</code>!</p>\n      <h4>What Breaks in Real Apps Without Deterministic <code>ORDER BY</code></h4>\n      <ul>\n        <li><strong>Duplicate/Skipped Rows Across Pages:</strong> Without <code>ORDER BY</code>, databases can return rows in arbitrary disk order—meaning row #10 might show up on BOTH page 1 and page 2!</li>\n        <li><strong>Sorting Numbers Alphabetically:</strong> In JavaScript, <code>[10, 2, 100].sort()</code> sorts strings: <code>[10, 100, 2]</code>! You MUST provide a numeric comparator <code>(a, b) => a - b</code>.</li>\n      </ul>\n      <h4>Step-by-Step Mental Model</h4>\n      <ol>\n        <li><strong>Clone &amp; Sort First:</strong> Never mutate the source array; sort by <code>sortBy</code> (<code>ASC</code> or <code>DESC</code>).</li>\n        <li><strong>Calculate Offset:</strong> For 1-indexed <code>page</code> and <code>pageSize</code>: <code>offset = (page - 1) * pageSize</code>, <code>limit = pageSize</code>.</li>\n        <li><strong>Slice Window:</strong> Return <code>sorted.slice(offset, offset + limit)</code> alongside pagination totals.</li>\n      </ol>",
      "conceptExplanation": "<p>SQL <code>ORDER BY col ASC|DESC LIMIT n OFFSET m</code> delivers deterministic page windows:</p>\n      <ul>\n        <li><code>ORDER BY</code> must execute <em>before</em> <code>LIMIT/OFFSET</code> so every page slice is consistent.</li>\n        <li><code>OFFSET = (page - 1) * pageSize</code>, <code>LIMIT = pageSize</code>.</li>\n      </ul>",
      "mendixComparison": {
        "inMendix": "Mendix Data Grid 2 automatically generates SQL <code>ORDER BY ... LIMIT ... OFFSET ...</code> queries whenever you set Sort Order and Page Size.",
        "inFullStack": "In SQL and REST APIs, you write <code>ORDER BY created_at DESC LIMIT $1 OFFSET $2</code> explicitly (or switch to cursor/keyset pagination at massive scale).",
        "mentalBridge": "Every time you clicked \"Sort Ascending\" on page 3 of a Mendix Data Grid, Studio Pro executed <code>ORDER BY ... ASC LIMIT 20 OFFSET 40</code> under the hood."
      },
      "mendixRosetta": {
        "title": "Mendix Equivalent: Data Grid Sorting & Page Size -> ORDER BY + LIMIT/OFFSET",
        "explanation": "Mendix Data Grids automate sorting and paging. Full-stack backends compute OFFSET = (page - 1) * pageSize and enforce deterministic ORDER BY clauses."
      },
      "realtimeExample": {
        "title": "NexusTrade: Paginated Highest-Notional Order Leaderboard",
        "scenario": "Sorting orders by price DESC (tie-broken deterministically) and returning page 2 (LIMIT 2 OFFSET 2).",
        "code": "SELECT id, symbol, price\nFROM orders\nORDER BY price DESC, id ASC\nLIMIT 2 OFFSET 2;",
        "walkthrough": "Including a unique tie-breaker (<code>id ASC</code>) guarantees page 1 and page 2 never shuffle rows with identical prices."
      },
      "interviewQuestions": [
        {
          "targetFirms": "Amazon / Uber / Swiggy",
          "question": "Why does `LIMIT 20 OFFSET 100000` become slow on large SQL tables, and what is the alternative?",
          "whatInterviewerExpects": "Explaining that OFFSET must scan and discard 100,000 rows, whereas **Keyset / Cursor Pagination** (`WHERE id > lastSeenId ORDER BY id LIMIT 20`) uses the B-Tree index in O(log N).",
          "trapToAvoid": "Saying `OFFSET` jumps directly to row 100,000 in O(1) time.",
          "modelAnswer": "SQL `OFFSET 100000` still forces the engine to fetch, sort, and discard the first 100,000 matching rows before returning 20—getting linearly slower on deep pages. At high scale, replace `OFFSET` with **Cursor/Keyset Pagination** (`WHERE (created_at, id) < ($lastTs, $lastId) ORDER BY created_at DESC, id DESC LIMIT 20`), which seeks straight to the cursor via an index."
        },
        {
          "targetFirms": "Flipkart / Razorpay",
          "question": "What happens if you use `LIMIT 10 OFFSET 10` without an `ORDER BY` clause?",
          "whatInterviewerExpects": "Row order is undefined in relational tables—rows can repeat or disappear across pages.",
          "trapToAvoid": "Saying SQL guarantees insertion order automatically.",
          "modelAnswer": "Relational sets have no guaranteed physical order without `ORDER BY`. Concurrent updates or buffer-pool scans can reorder rows between requests, causing duplicate or skipped records across pages. Always pair `LIMIT/OFFSET` with a deterministic `ORDER BY` (including a unique tie-breaker like `id`)."
        }
      ],
      "interviewQuestion": {
        "targetFirms": "Amazon / Uber / Swiggy",
        "question": "Why does `LIMIT 20 OFFSET 100000` become slow on large SQL tables, and what is the alternative?",
        "whatInterviewerExpects": "Explaining that OFFSET must scan and discard 100,000 rows, whereas **Keyset / Cursor Pagination** (`WHERE id > lastSeenId ORDER BY id LIMIT 20`) uses the B-Tree index in O(log N).",
        "trapToAvoid": "Saying `OFFSET` jumps directly to row 100,000 in O(1) time.",
        "modelAnswer": "SQL `OFFSET 100000` still forces the engine to fetch, sort, and discard the first 100,000 matching rows before returning 20—getting linearly slower on deep pages. At high scale, replace `OFFSET` with **Cursor/Keyset Pagination** (`WHERE (created_at, id) < ($lastTs, $lastId) ORDER BY created_at DESC, id DESC LIMIT 20`), which seeks straight to the cursor via an index."
      },
      "problemStatement": "<p>Implement <code>paginateQueryRows(rows, sortBy, direction, page, pageSize)</code> simulating SQL <code>ORDER BY ... LIMIT ... OFFSET ...</code>.</p>\n      <ul>\n        <li>Clone <code>rows</code> and sort by <code>row[sortBy]</code> in <code>direction</code> (<code>'ASC'</code> or <code>'DESC'</code>):\n          <ul>\n            <li>Compare numbers numerically; compare strings via <code>localeCompare</code> (or standard <code>&lt; / &gt;</code>). Preserve original order on ties.</li>\n          </ul>\n        </li>\n        <li>Clamp <code>safePage = Math.max(1, page)</code> and <code>safeSize = Math.max(1, pageSize)</code>.</li>\n        <li>Compute <code>offset = (safePage - 1) * safeSize</code> and <code>limit = safeSize</code>.</li>\n        <li>Compute <code>totalRows = rows.length</code> and <code>totalPages = totalRows === 0 ? 0 : Math.ceil(totalRows / safeSize)</code>.</li>\n      </ul>\n      <p>Return <code>{ rows: sorted.slice(offset, offset + limit), totalRows, page: safePage, limit, offset, totalPages }</code>.</p>",
      "functionName": "paginateQueryRows",
      "starterCode": "/**\n * Simulates SQL ORDER BY + LIMIT/OFFSET pagination without mutating input rows.\n * @param {Array<Object>} rows\n * @param {string} sortBy\n * @param {'ASC'|'DESC'} direction\n * @param {number} page\n * @param {number} pageSize\n * @returns {{ rows: Array<Object>, totalRows: number, page: number, limit: number, offset: number, totalPages: number }}\n */\nfunction paginateQueryRows(rows, sortBy, direction, page, pageSize) {\n  // Implement here\n}",
      "referenceSolution": "function paginateQueryRows(rows, sortBy, direction, page, pageSize) {\n  const dir = String(direction || 'ASC').toUpperCase() === 'DESC' ? -1 : 1;\n  const sorted = rows\n    .map(function(r, idx) { return { r, idx }; })\n    .sort(function(a, b) {\n      const va = a.r[sortBy];\n      const vb = b.r[sortBy];\n      if (va === vb) return a.idx - b.idx;\n      if (typeof va === 'number' && typeof vb === 'number') {\n        return (va - vb) * dir;\n      }\n      return String(va) < String(vb) ? -1 * dir : 1 * dir;\n    })\n    .map(function(item) { return item.r; });\n\n  const safePage = Math.max(1, page);\n  const limit = Math.max(1, pageSize);\n  const offset = (safePage - 1) * limit;\n  const totalRows = rows.length;\n  const totalPages = totalRows === 0 ? 0 : Math.ceil(totalRows / limit);\n\n  return {\n    rows: sorted.slice(offset, offset + limit),\n    totalRows,\n    page: safePage,\n    limit,\n    offset,\n    totalPages\n  };\n}",
      "hints": [
        "Wrap rows with their original index before sorting so ties preserve input order deterministically.",
        "Use (va - vb) * dir for numeric columns and < / > for strings."
      ],
      "tests": [
        {
          "description": "Sorts numerically DESC and slices page 2 with LIMIT/OFFSET",
          "input": [
            [
              {
                "id": "A",
                "price": 10
              },
              {
                "id": "B",
                "price": 100
              },
              {
                "id": "C",
                "price": 25
              },
              {
                "id": "D",
                "price": 50
              }
            ],
            "price",
            "DESC",
            2,
            2
          ],
          "expected": {
            "rows": [
              {
                "id": "C",
                "price": 25
              },
              {
                "id": "A",
                "price": 10
              }
            ],
            "totalRows": 4,
            "page": 2,
            "limit": 2,
            "offset": 2,
            "totalPages": 2
          }
        },
        {
          "description": "Sorts string column ASC cleanly",
          "input": [
            [
              {
                "symbol": "TSLA"
              },
              {
                "symbol": "AAPL"
              },
              {
                "symbol": "MSFT"
              }
            ],
            "symbol",
            "ASC",
            1,
            2
          ],
          "expected": {
            "rows": [
              {
                "symbol": "AAPL"
              },
              {
                "symbol": "MSFT"
              }
            ],
            "totalRows": 3,
            "page": 1,
            "limit": 2,
            "offset": 0,
            "totalPages": 2
          }
        },
        {
          "description": "Handles empty table gracefully",
          "input": [
            [],
            "id",
            "ASC",
            1,
            10
          ],
          "expected": {
            "rows": [],
            "totalRows": 0,
            "page": 1,
            "limit": 10,
            "offset": 0,
            "totalPages": 0
          }
        }
      ]
    },
    {
      "id": "found-44",
      "title": "SQL INNER JOIN Engine",
      "tier": "Tier 5: Core SQL, Relational Basics & Capstone 0",
      "difficulty": "Foundation",
      "xp": 200,
      "beginnerGuide": "<h3>How SQL Connects Split Tables Together</h3>\n      <p>In relational databases, you don't repeat a trader's full name and email on every single order row—you store <code>accounts</code> in one table and <code>orders</code> (with <code>accountId</code>) in another. To display a table showing <em>Order ID + Trader Name + Symbol</em>, you use a SQL <strong><code>INNER JOIN</code></strong>!</p>\n      <h4>What Happens During an <code>INNER JOIN</code></h4>\n      <ul>\n        <li><strong>Intersection Only:</strong> Only rows that have a matching key in <em>both</em> tables appear in the output! An account with zero orders—or an order with no matching account—is excluded.</li>\n        <li><strong>1-to-Many Row Multiplication:</strong> If Account #1 has 3 orders, Account #1 appears 3 times in the joined result (once paired with each order).</li>\n      </ul>\n      <h4>Step-by-Step Mental Model</h4>\n      <ol>\n        <li><strong>Hash-Join Optimization (O(N + M)):</strong> Build a Map indexing the right-hand table by <code>rightKey</code> -> array of matching rows.</li>\n        <li><strong>Probe with Left Table:</strong> For each left row, look up matching right rows in O(1) and emit one combined object per match!</li>\n      </ol>",
      "conceptExplanation": "<p><code>INNER JOIN</code> returns every pair of rows from <code>leftRows</code> and <code>rightRows</code> where <code>left[leftKey] === right[rightKey]</code> (non-null).</p>\n      <ul>\n        <li>Unmatched rows from either table are excluded.</li>\n        <li>Using a hash index on <code>rightRows</code> runs the join in <code>O(N + M)</code> time instead of <code>O(N * M)</code> nested loops.</li>\n      </ul>",
      "mendixComparison": {
        "inMendix": "Mendix automatically generates SQL <code>INNER JOIN</code>s whenever you constrain across an association in XPath (e.g. <code>[Order_Account/Account/Tier = 'PRO']</code>) or display associated attributes in a Data Grid column.",
        "inFullStack": "In SQL, you write <code>FROM orders o INNER JOIN accounts a ON o.account_id = a.id</code> explicitly—understanding Hash Join vs Nested Loop Join directly improves query performance.",
        "mentalBridge": "Traversing a Mendix Association path like <code>Order_Account/Name</code> inside a Data Grid column executes a SQL <code>JOIN</code> behind the scenes."
      },
      "mendixRosetta": {
        "title": "Mendix Equivalent: XPath Association Traversal -> SQL INNER JOIN",
        "explanation": "Every time Mendix reads an associated parent attribute in a list or XPath constraint, it generates a SQL JOIN between the two underlying tables."
      },
      "realtimeExample": {
        "title": "NexusTrade: Enriching Orders with Account Tier via Hash INNER JOIN",
        "scenario": "Joining 10,000 orders with 500 accounts on accountId = id in linear time.",
        "code": "SELECT o.order_id, o.symbol, a.owner_name, a.tier\nFROM orders o\nINNER JOIN accounts a ON o.account_id = a.id;",
        "walkthrough": "Indexing <code>accounts</code> by <code>id</code> turns the join into fast O(1) lookups per order rather than scanning all accounts per order."
      },
      "interviewQuestions": [
        {
          "targetFirms": "Amazon / Google / Uber",
          "question": "Explain the three physical join algorithms SQL databases use under the hood: Nested Loop Join, Hash Join, and Merge Join.",
          "whatInterviewerExpects": "Nested Loop (good for small outer + indexed inner), Hash Join (builds hash table on smaller side—great for large unsorted equality joins), Merge Join (merges two pre-sorted/indexed inputs).",
          "trapToAvoid": "Thinking SQL always uses nested `for` loops for every `JOIN`.",
          "modelAnswer": "1. **Nested Loop Join:** Scans outer table and probes inner (fast when outer is tiny and inner join column is indexed). 2. **Hash Join:** Builds an in-memory hash map of the smaller table and streams the larger table through it in O(N + M)—great for large equality joins without indexes. 3. **Sort-Merge Join:** Walks two already-sorted/indexed inputs in a single linear pass."
        },
        {
          "targetFirms": "Flipkart / Razorpay",
          "question": "In SQL, can `NULL = NULL` ever match in an `INNER JOIN`?",
          "whatInterviewerExpects": "NO! In SQL 3-valued logic, `NULL = NULL` evaluates to `UNKNOWN` (falsy), so null keys never match in standard equality joins.",
          "trapToAvoid": "Saying two rows with `NULL` foreign keys join together.",
          "modelAnswer": "No. In SQL three-valued logic, comparing `NULL = NULL` evaluates to `UNKNOWN`, not `TRUE`. Therefore rows with `NULL` in either join column never match in an `INNER JOIN`."
        }
      ],
      "interviewQuestion": {
        "targetFirms": "Amazon / Google / Uber",
        "question": "Explain the three physical join algorithms SQL databases use under the hood: Nested Loop Join, Hash Join, and Merge Join.",
        "whatInterviewerExpects": "Nested Loop (good for small outer + indexed inner), Hash Join (builds hash table on smaller side—great for large unsorted equality joins), Merge Join (merges two pre-sorted/indexed inputs).",
        "trapToAvoid": "Thinking SQL always uses nested `for` loops for every `JOIN`.",
        "modelAnswer": "1. **Nested Loop Join:** Scans outer table and probes inner (fast when outer is tiny and inner join column is indexed). 2. **Hash Join:** Builds an in-memory hash map of the smaller table and streams the larger table through it in O(N + M)—great for large equality joins without indexes. 3. **Sort-Merge Join:** Walks two already-sorted/indexed inputs in a single linear pass."
      },
      "problemStatement": "<p>Implement <code>executeInnerJoin(leftRows, rightRows, leftKey, rightKey)</code> using an O(N + M) hash index.</p>\n      <ul>\n        <li>Only join rows where <code>left[leftKey] != null</code> and <code>left[leftKey] === right[rightKey]</code>.</li>\n        <li>For each matching pair <code>(left, right)</code>, emit a merged object combining <code>{ ...left, ...right }</code> (right fields overwrite colliding keys if any).</li>\n        <li>Preserve <code>leftRows</code> order, and within each left row preserve <code>rightRows</code> match order.</li>\n      </ul>\n      <p>Return the array of joined objects.</p>",
      "functionName": "executeInnerJoin",
      "starterCode": "/**\n * Executes a SQL INNER JOIN on leftKey === rightKey (excluding null keys).\n * @param {Array<Object>} leftRows\n * @param {Array<Object>} rightRows\n * @param {string} leftKey\n * @param {string} rightKey\n * @returns {Array<Object>}\n */\nfunction executeInnerJoin(leftRows, rightRows, leftKey, rightKey) {\n  // Implement here\n}",
      "referenceSolution": "function executeInnerJoin(leftRows, rightRows, leftKey, rightKey) {\n  const rightIndex = new Map();\n  for (let i = 0; i < rightRows.length; i++) {\n    const r = rightRows[i];\n    const key = r[rightKey];\n    if (key === null || key === undefined) continue;\n    if (!rightIndex.has(key)) {\n      rightIndex.set(key, []);\n    }\n    rightIndex.get(key).push(r);\n  }\n\n  const results = [];\n  for (let i = 0; i < leftRows.length; i++) {\n    const l = leftRows[i];\n    const key = l[leftKey];\n    if (key === null || key === undefined) continue;\n    const matches = rightIndex.get(key);\n    if (!matches) continue;\n    for (let j = 0; j < matches.length; j++) {\n      results.push({ ...l, ...matches[j] });\n    }\n  }\n  return results;\n}",
      "hints": [
        "Build a Map from rightKey -> array of matching right rows first (skipping null/undefined keys).",
        "Iterate leftRows and push { ...l, ...r } for each match in rightIndex.get(l[leftKey])."
      ],
      "tests": [
        {
          "description": "Joins matching orders and accounts while excluding unmatched rows",
          "input": [
            [
              {
                "orderId": "O1",
                "accountId": 1,
                "symbol": "AAPL"
              },
              {
                "orderId": "O2",
                "accountId": 99,
                "symbol": "MSFT"
              }
            ],
            [
              {
                "id": 1,
                "owner": "Asha"
              },
              {
                "id": 2,
                "owner": "Ravi"
              }
            ],
            "accountId",
            "id"
          ],
          "expected": [
            {
              "orderId": "O1",
              "accountId": 1,
              "symbol": "AAPL",
              "id": 1,
              "owner": "Asha"
            }
          ]
        },
        {
          "description": "Emits multiple joined rows for 1-to-many matches",
          "input": [
            [
              {
                "id": 1,
                "owner": "Asha"
              }
            ],
            [
              {
                "orderId": "O1",
                "accountId": 1
              },
              {
                "orderId": "O2",
                "accountId": 1
              }
            ],
            "id",
            "accountId"
          ],
          "expected": [
            {
              "id": 1,
              "owner": "Asha",
              "orderId": "O1",
              "accountId": 1
            },
            {
              "id": 1,
              "owner": "Asha",
              "orderId": "O2",
              "accountId": 1
            }
          ]
        },
        {
          "description": "Never joins NULL keys together",
          "input": [
            [
              {
                "orderId": "O1",
                "accountId": null
              }
            ],
            [
              {
                "id": null,
                "owner": "Ghost"
              }
            ],
            "accountId",
            "id"
          ],
          "expected": []
        }
      ]
    },
    {
      "id": "found-45",
      "title": "SQL LEFT JOIN & Null-Handling Engine",
      "tier": "Tier 5: Core SQL, Relational Basics & Capstone 0",
      "difficulty": "Foundation",
      "xp": 200,
      "beginnerGuide": "<h3>When <code>INNER JOIN</code> Accidentally Hides Zero-Activity Users</h3>\n      <p>Suppose your manager asks: <em>\"Show me every registered trader and how many orders they placed—including new users with 0 orders!\"</em> If you run an <code>INNER JOIN</code>, every trader with 0 orders disappears completely from the report! That is the exact job of a <strong><code>LEFT JOIN</code></strong>.</p>\n      <h4>What Breaks in Real Apps with Wrong Join Types</h4>\n      <ul>\n        <li><strong>Missing Inactive Accounts / Empty Categories:</strong> Using <code>INNER JOIN</code> drops accounts with zero trades from dashboards.</li>\n        <li><strong>Turning a <code>LEFT JOIN</code> Back Into an <code>INNER JOIN</code> by Mistake:</strong> Putting <code>WHERE orders.status = 'OPEN'</code> in a <code>LEFT JOIN</code> wipes out all the <code>NULL</code>-padded rows! Filter right-table conditions inside <code>ON</code> instead.</li>\n      </ul>\n      <h4>Step-by-Step Mental Model</h4>\n      <ol>\n        <li><strong>Every Left Row Survives:</strong> Iterate every row in <code>leftRows</code>.</li>\n        <li><strong>Matches Found:</strong> Emit one merged row per matching right row (just like <code>INNER JOIN</code>).</li>\n        <li><strong>Zero Matches Found:</strong> Emit the left row anyway, filling every missing right-table column with <code>null</code>!</li>\n      </ol>",
      "conceptExplanation": "<p>A <strong><code>LEFT OUTER JOIN</code></strong> preserves every row from the left table regardless of whether a match exists in the right table:</p>\n      <ul>\n        <li>Matched left rows produce 1 output row per matching right row.</li>\n        <li>Unmatched left rows produce 1 output row with all <code>rightFields</code> set to <code>null</code> (enabling \"find users with 0 orders\" via <code>WHERE right.id IS NULL</code>).</li>\n      </ul>",
      "mendixComparison": {
        "inMendix": "Mendix OQL reports use <code>LEFT OUTER JOIN</code> to list all Customers alongside optional Orders so customers without orders still appear in the grid.",
        "inFullStack": "In SQL / PostgreSQL, <code>FROM accounts a LEFT JOIN orders o ON a.id = o.account_id</code> keeps every account row and pads missing order columns with <code>NULL</code>.",
        "mentalBridge": "<code>INNER JOIN</code> = \"only pairs that match\"; <code>LEFT JOIN</code> = \"keep every left row, and attach right columns or <code>null</code> if none match\"."
      },
      "mendixRosetta": {
        "title": "Mendix Equivalent: OQL LEFT OUTER JOIN for Optional Associations",
        "explanation": "Mendix OQL queries and SQL dashboards both rely on LEFT JOIN to retain parent rows that have zero associated child records."
      },
      "realtimeExample": {
        "title": "NexusTrade: Finding Inactive Accounts with Zero Orders",
        "scenario": "Listing all accounts and flagging onboarding users who have never placed an order using LEFT JOIN + NULL check.",
        "code": "SELECT a.id, a.owner, o.order_id\nFROM accounts a\nLEFT JOIN orders o ON a.id = o.account_id;\n-- Accounts with no orders get order_id = NULL!",
        "walkthrough": "Adding <code>WHERE o.order_id IS NULL</code> after a <code>LEFT JOIN</code> is the classic SQL anti-join pattern to find unmatched records."
      },
      "interviewQuestions": [
        {
          "targetFirms": "Amazon / Meta / Swiggy",
          "question": "Why does `SELECT * FROM users u LEFT JOIN orders o ON u.id = o.user_id WHERE o.status = \"OPEN\"` silently behave like an `INNER JOIN`?",
          "whatInterviewerExpects": "Unmatched users have `o.status = NULL`; `NULL = \"OPEN\"` evaluates to UNKNOWN, so `WHERE` filters out all unmatched users! Fix by moving `AND o.status = \"OPEN\"` into the `ON` clause.",
          "trapToAvoid": "Saying `LEFT JOIN` always preserves unmatched left rows regardless of `WHERE` clauses.",
          "modelAnswer": "Because `WHERE` executes AFTER `LEFT JOIN`, any user with zero orders has `o.status = NULL`. Evaluating `WHERE o.status = \"OPEN\"` discards those `NULL` rows, collapsing the `LEFT JOIN` into an `INNER JOIN`. Move right-table filters into the `ON` clause: `LEFT JOIN orders o ON u.id = o.user_id AND o.status = \"OPEN\"`."
        },
        {
          "targetFirms": "Google / Atlassian",
          "question": "How do you find all customers who have NEVER placed an order using SQL?",
          "whatInterviewerExpects": "`LEFT JOIN` + `WHERE o.id IS NULL` (or `NOT EXISTS`), and noting why `NOT IN (subquery)` can break if the subquery contains any `NULL`!",
          "trapToAvoid": "Using `WHERE id NOT IN (SELECT user_id FROM orders)` without guarding against `NULL`s.",
          "modelAnswer": "Use `SELECT u.* FROM users u LEFT JOIN orders o ON u.id = o.user_id WHERE o.id IS NULL` (or `WHERE NOT EXISTS (...)`). Avoid `NOT IN (SELECT user_id ...)` because if even one row has `user_id IS NULL`, SQL `NOT IN` evaluates to UNKNOWN and returns 0 rows!"
        }
      ],
      "interviewQuestion": {
        "targetFirms": "Amazon / Meta / Swiggy",
        "question": "Why does `SELECT * FROM users u LEFT JOIN orders o ON u.id = o.user_id WHERE o.status = \"OPEN\"` silently behave like an `INNER JOIN`?",
        "whatInterviewerExpects": "Unmatched users have `o.status = NULL`; `NULL = \"OPEN\"` evaluates to UNKNOWN, so `WHERE` filters out all unmatched users! Fix by moving `AND o.status = \"OPEN\"` into the `ON` clause.",
        "trapToAvoid": "Saying `LEFT JOIN` always preserves unmatched left rows regardless of `WHERE` clauses.",
        "modelAnswer": "Because `WHERE` executes AFTER `LEFT JOIN`, any user with zero orders has `o.status = NULL`. Evaluating `WHERE o.status = \"OPEN\"` discards those `NULL` rows, collapsing the `LEFT JOIN` into an `INNER JOIN`. Move right-table filters into the `ON` clause: `LEFT JOIN orders o ON u.id = o.user_id AND o.status = \"OPEN\"`."
      },
      "problemStatement": "<p>Implement <code>executeLeftJoin(leftRows, rightRows, leftKey, rightKey, rightColumns)</code> simulating a SQL <code>LEFT JOIN</code>.</p>\n      <ul>\n        <li>For every row in <code>leftRows</code>:\n          <ul>\n            <li>If <code>left[leftKey] != null</code> and matching rows exist in <code>rightRows</code> (<code>right[rightKey] === left[leftKey]</code>), emit one object per match containing <code>{ ...left }</code> plus each column in <code>rightColumns</code> from the matching right row.</li>\n            <li>If zero matches exist, still emit one object containing <code>{ ...left }</code> plus each column in <code>rightColumns</code> set to <code>null</code>!</li>\n          </ul>\n        </li>\n      </ul>\n      <p>Return the resulting array of rows.</p>",
      "functionName": "executeLeftJoin",
      "starterCode": "/**\n * Executes a SQL LEFT JOIN preserving all left rows and padding missing rightColumns with null.\n * @param {Array<Object>} leftRows\n * @param {Array<Object>} rightRows\n * @param {string} leftKey\n * @param {string} rightKey\n * @param {string[]} rightColumns\n * @returns {Array<Object>}\n */\nfunction executeLeftJoin(leftRows, rightRows, leftKey, rightKey, rightColumns) {\n  // Implement here\n}",
      "referenceSolution": "function executeLeftJoin(leftRows, rightRows, leftKey, rightKey, rightColumns) {\n  const rightIndex = new Map();\n  for (let i = 0; i < rightRows.length; i++) {\n    const r = rightRows[i];\n    const key = r[rightKey];\n    if (key === null || key === undefined) continue;\n    if (!rightIndex.has(key)) {\n      rightIndex.set(key, []);\n    }\n    rightIndex.get(key).push(r);\n  }\n\n  const results = [];\n  for (let i = 0; i < leftRows.length; i++) {\n    const l = leftRows[i];\n    const key = l[leftKey];\n    const matches = (key !== null && key !== undefined) ? rightIndex.get(key) : null;\n\n    if (!matches || matches.length === 0) {\n      const padded = { ...l };\n      for (let c = 0; c < rightColumns.length; c++) {\n        padded[rightColumns[c]] = null;\n      }\n      results.push(padded);\n    } else {\n      for (let j = 0; j < matches.length; j++) {\n        const merged = { ...l };\n        for (let c = 0; c < rightColumns.length; c++) {\n          const col = rightColumns[c];\n          merged[col] = matches[j][col] !== undefined ? matches[j][col] : null;\n        }\n        results.push(merged);\n      }\n    }\n  }\n  return results;\n}",
      "hints": [
        "When no matches exist for a left row, copy { ...left } and explicitly set every key in rightColumns to null.",
        "When matches exist, project only the requested rightColumns onto { ...left } for each match."
      ],
      "tests": [
        {
          "description": "Preserves account with zero orders and pads rightColumns with null",
          "input": [
            [
              {
                "id": 1,
                "owner": "Asha"
              },
              {
                "id": 2,
                "owner": "Ravi"
              }
            ],
            [
              {
                "orderId": "O1",
                "accountId": 1,
                "symbol": "AAPL"
              }
            ],
            "id",
            "accountId",
            [
              "orderId",
              "symbol"
            ]
          ],
          "expected": [
            {
              "id": 1,
              "owner": "Asha",
              "orderId": "O1",
              "symbol": "AAPL"
            },
            {
              "id": 2,
              "owner": "Ravi",
              "orderId": null,
              "symbol": null
            }
          ]
        },
        {
          "description": "Handles 1-to-many matches alongside unmatched left row",
          "input": [
            [
              {
                "id": 1,
                "owner": "Asha"
              },
              {
                "id": 3,
                "owner": "Maya"
              }
            ],
            [
              {
                "orderId": "O1",
                "accountId": 1
              },
              {
                "orderId": "O2",
                "accountId": 1
              }
            ],
            "id",
            "accountId",
            [
              "orderId"
            ]
          ],
          "expected": [
            {
              "id": 1,
              "owner": "Asha",
              "orderId": "O1"
            },
            {
              "id": 1,
              "owner": "Asha",
              "orderId": "O2"
            },
            {
              "id": 3,
              "owner": "Maya",
              "orderId": null
            }
          ]
        },
        {
          "description": "Handles empty right table by preserving all left rows with nulls",
          "input": [
            [
              {
                "id": 10,
                "owner": "Sam"
              }
            ],
            [],
            "id",
            "accountId",
            [
              "orderId"
            ]
          ],
          "expected": [
            {
              "id": 10,
              "owner": "Sam",
              "orderId": null
            }
          ]
        }
      ]
    },
    {
      "id": "found-46",
      "title": "SQL GROUP BY + COUNT / SUM / AVG Aggregator",
      "tier": "Tier 5: Core SQL, Relational Basics & Capstone 0",
      "difficulty": "Intermediate",
      "xp": 200,
      "beginnerGuide": "<h3>How SQL Summarizes Thousands of Rows into Per-Group Metrics</h3>\n      <p>Executive dashboards rarely list raw 100,000 trades—they ask: <em>\"What is the total order count, total notional volume, average price, min, and max for each stock symbol?\"</em> In SQL, <code>GROUP BY symbol</code> collapses every row sharing a symbol into one summary bucket!</p>\n      <h4>What Breaks in Real Apps with <code>GROUP BY</code></h4>\n      <ul>\n        <li><strong>Unaggregated Column Error:</strong> Writing <code>SELECT symbol, order_id, SUM(qty) FROM orders GROUP BY symbol</code> fails in PostgreSQL because <code>order_id</code> varies per row inside the bucket—every selected column must either be in <code>GROUP BY</code> or wrapped in an aggregate (<code>COUNT</code>, <code>SUM</code>, <code>AVG</code>, <code>MIN</code>, <code>MAX</code>)!</li>\n        <li><strong>Null Skipping in <code>AVG(col)</code>:</strong> In SQL, <code>COUNT(*)</code> counts all rows, whereas <code>SUM(col)</code> and <code>AVG(col)</code> ignore <code>NULL</code> values!</li>\n      </ul>\n      <h4>Step-by-Step Mental Model</h4>\n      <ol>\n        <li><strong>Bucket by Key:</strong> Group rows by <code>row[groupByField]</code>.</li>\n        <li><strong>Accumulate Metrics:</strong> Track <code>count</code> (total rows), <code>sum</code>, <code>min</code>, <code>max</code>, and numeric count for <code>avg = sum / numericCount</code>.</li>\n      </ol>",
      "conceptExplanation": "<p>SQL <code>GROUP BY</code> partitions rows into distinct key buckets and computes aggregate summaries per bucket:</p>\n      <ul>\n        <li><code>count</code>: total rows in the group (like <code>COUNT(*)</code>).</li>\n        <li><code>sum</code>, <code>avg</code>, <code>min</code>, <code>max</code>: computed over non-null numeric values of <code>metricField</code>.</li>\n      </ul>",
      "mendixComparison": {
        "inMendix": "Mendix OQL supports <code>GROUP BY</code> with <code>COUNT/SUM/AVG/MIN/MAX</code> for reports, whereas Microflow \"Aggregate List\" only aggregates an entire list without grouping.",
        "inFullStack": "In PostgreSQL, <code>SELECT symbol, COUNT(*), SUM(qty), AVG(price) FROM orders GROUP BY symbol</code> lets the database compute summaries in C speed before sending tiny JSON rows to your API.",
        "mentalBridge": "<code>GROUP BY</code> in SQL is identical to JS <code>.reduce()</code> bucketing—except the database runs it closer to disk using indexes or hash aggregation."
      },
      "mendixRosetta": {
        "title": "Mendix Equivalent: OQL GROUP BY Aggregate Queries",
        "explanation": "Instead of pulling 50,000 rows into a Microflow Loop to sum per category, SQL GROUP BY computes exact per-group counts, sums, and averages inside the database."
      },
      "realtimeExample": {
        "title": "NexusTrade: Daily Trading Volume Summary by Symbol",
        "scenario": "Aggregating trade executions into per-symbol order count, total notional, average, min, and max trade size.",
        "code": "SELECT symbol,\n       COUNT(*) AS count,\n       SUM(notional) AS sum,\n       ROUND(AVG(notional), 2) AS avg\nFROM executions\nGROUP BY symbol;",
        "walkthrough": "Hundreds of individual fills collapse into one clean summary row per ticker symbol."
      },
      "interviewQuestions": [
        {
          "targetFirms": "Amazon / Google / Uber",
          "question": "In SQL, what is the difference between `COUNT(*)`, `COUNT(column)`, and `COUNT(DISTINCT column)`?",
          "whatInterviewerExpects": "`COUNT(*)` counts all rows (including NULLs); `COUNT(col)` counts only non-NULL values in `col`; `COUNT(DISTINCT col)` counts unique non-NULL values.",
          "trapToAvoid": "Saying `COUNT(*)` and `COUNT(col)` always return the same number.",
          "modelAnswer": "`COUNT(*)` counts every row in the group even if columns are `NULL`. `COUNT(col)` skips rows where `col IS NULL`. `COUNT(DISTINCT col)` counts how many unique non-NULL values appear in `col`."
        },
        {
          "targetFirms": "Flipkart / Razorpay",
          "question": "Why does PostgreSQL reject `SELECT symbol, price, SUM(qty) FROM orders GROUP BY symbol`?",
          "whatInterviewerExpects": "`price` is neither in the `GROUP BY` list nor wrapped in an aggregate function (`AVG(price)`, `MAX(price)`), so its value per group is ambiguous.",
          "trapToAvoid": "Saying PostgreSQL doesn’t support selecting multiple columns with `GROUP BY`.",
          "modelAnswer": "Each `GROUP BY symbol` row represents potentially dozens of underlying rows with different `price` values. Unless `price` is functionally dependent on the PK or included in `GROUP BY` or wrapped in an aggregate like `AVG(price)` or `MAX(price)`, SQL rejects the query as ambiguous."
        }
      ],
      "interviewQuestion": {
        "targetFirms": "Amazon / Google / Uber",
        "question": "In SQL, what is the difference between `COUNT(*)`, `COUNT(column)`, and `COUNT(DISTINCT column)`?",
        "whatInterviewerExpects": "`COUNT(*)` counts all rows (including NULLs); `COUNT(col)` counts only non-NULL values in `col`; `COUNT(DISTINCT col)` counts unique non-NULL values.",
        "trapToAvoid": "Saying `COUNT(*)` and `COUNT(col)` always return the same number.",
        "modelAnswer": "`COUNT(*)` counts every row in the group even if columns are `NULL`. `COUNT(col)` skips rows where `col IS NULL`. `COUNT(DISTINCT col)` counts how many unique non-NULL values appear in `col`."
      },
      "problemStatement": "<p>Implement <code>executeGroupByAggregate(rows, groupByField, metricField)</code> simulating SQL <code>GROUP BY</code> with <code>COUNT</code>, <code>SUM</code>, <code>AVG</code>, <code>MIN</code>, and <code>MAX</code>.</p>\n      <ul>\n        <li>Group rows by <code>row[groupByField]</code>.</li>\n        <li>For each group, compute:\n          <ul>\n            <li><code>count</code>: total rows in that group.</li>\n            <li>Over non-null numeric values of <code>row[metricField]</code>:\n              <ul>\n                <li><code>sum</code> (rounded to 2 decimals; <code>0</code> if no numeric values)</li>\n                <li><code>avg</code> (<code>sum / numericCount</code> rounded to 2 decimals; <code>null</code> if no numeric values)</li>\n                <li><code>min</code> (minimum numeric value; <code>null</code> if none)</li>\n                <li><code>max</code> (maximum numeric value; <code>null</code> if none)</li>\n              </ul>\n            </li>\n          </ul>\n        </li>\n      </ul>\n      <p>Return an object keyed by group key: <code>{ [groupKey]: { count, sum, avg, min, max } }</code>.</p>",
      "functionName": "executeGroupByAggregate",
      "starterCode": "/**\n * Simulates SQL GROUP BY with COUNT(*), SUM, AVG, MIN, and MAX per group.\n * @param {Array<Object>} rows\n * @param {string} groupByField\n * @param {string} metricField\n * @returns {Object<string, { count: number, sum: number, avg: number|null, min: number|null, max: number|null }>}\n */\nfunction executeGroupByAggregate(rows, groupByField, metricField) {\n  // Implement here\n}",
      "referenceSolution": "function executeGroupByAggregate(rows, groupByField, metricField) {\n  const buckets = new Map();\n\n  for (let i = 0; i < rows.length; i++) {\n    const row = rows[i];\n    const key = String(row[groupByField]);\n    if (!buckets.has(key)) {\n      buckets.set(key, { count: 0, numCount: 0, sum: 0, min: null, max: null });\n    }\n    const b = buckets.get(key);\n    b.count += 1;\n    const val = row[metricField];\n    if (typeof val === 'number' && Number.isFinite(val)) {\n      b.numCount += 1;\n      b.sum += val;\n      if (b.min === null || val < b.min) b.min = val;\n      if (b.max === null || val > b.max) b.max = val;\n    }\n  }\n\n  const out = {};\n  buckets.forEach(function(b, key) {\n    out[key] = {\n      count: b.count,\n      sum: Number(b.sum.toFixed(2)),\n      avg: b.numCount > 0 ? Number((b.sum / b.numCount).toFixed(2)) : null,\n      min: b.min,\n      max: b.max\n    };\n  });\n  return out;\n}",
      "hints": [
        "Track count (all rows in group) separately from numCount (non-null finite numbers in metricField) so SQL-style AVG ignores NULLs.",
        "Round sum and avg to 2 decimals with Number((...).toFixed(2))."
      ],
      "tests": [
        {
          "description": "Aggregates count, sum, avg, min, and max per symbol",
          "input": [
            [
              {
                "symbol": "AAPL",
                "notional": 100
              },
              {
                "symbol": "AAPL",
                "notional": 200
              },
              {
                "symbol": "MSFT",
                "notional": 500
              }
            ],
            "symbol",
            "notional"
          ],
          "expected": {
            "AAPL": {
              "count": 2,
              "sum": 300,
              "avg": 150,
              "min": 100,
              "max": 200
            },
            "MSFT": {
              "count": 1,
              "sum": 500,
              "avg": 500,
              "min": 500,
              "max": 500
            }
          }
        },
        {
          "description": "Ignores NULL metric values in sum/avg/min/max while preserving COUNT(*)",
          "input": [
            [
              {
                "symbol": "NVDA",
                "amount": 150
              },
              {
                "symbol": "NVDA",
                "amount": null
              },
              {
                "symbol": "NVDA",
                "amount": 300
              }
            ],
            "symbol",
            "amount"
          ],
          "expected": {
            "NVDA": {
              "count": 3,
              "sum": 450,
              "avg": 225,
              "min": 150,
              "max": 300
            }
          }
        },
        {
          "description": "Handles group where all metric values are null",
          "input": [
            [
              {
                "symbol": "CASH",
                "amount": null
              }
            ],
            "symbol",
            "amount"
          ],
          "expected": {
            "CASH": {
              "count": 1,
              "sum": 0,
              "avg": null,
              "min": null,
              "max": null
            }
          }
        }
      ]
    },
    {
      "id": "found-47",
      "title": "SQL WHERE vs. HAVING Post-Aggregation Filter",
      "tier": "Tier 5: Core SQL, Relational Basics & Capstone 0",
      "difficulty": "Intermediate",
      "xp": 200,
      "beginnerGuide": "<h3>The Most Common SQL Interview Question: <code>WHERE</code> vs. <code>HAVING</code></h3>\n      <p>Beginners constantly try to write <code>SELECT symbol, SUM(qty) FROM orders WHERE SUM(qty) &gt; 100 GROUP BY symbol</code>—and SQL immediately throws an error: <em>\"aggregate functions are not allowed in WHERE\"</em>! Why?</p>\n      <h4>Why Two Separate Filter Clauses Exist</h4>\n      <ul>\n        <li><strong><code>WHERE</code> filters RAW ROWS <em>before</em> grouping:</strong> For example, exclude <code>'CANCELLED'</code> orders before calculating totals.</li>\n        <li><strong><code>HAVING</code> filters GROUPED BUCKETS <em>after</em> aggregation:</strong> For example, keep only symbols whose total filled volume exceeds <code>$10,000</code>!</li>\n      </ul>\n      <h4>Step-by-Step Mental Model</h4>\n      <ol>\n        <li><strong>Step 1 — <code>WHERE</code>:</strong> Discard raw rows that fail row-level filter (e.g. <code>status === 'FILLED'</code>).</li>\n        <li><strong>Step 2 — <code>GROUP BY</code>:</strong> Aggregate remaining rows per group into <code>{ count, sum, avg }</code>.</li>\n        <li><strong>Step 3 — <code>HAVING</code>:</strong> Keep only groups whose aggregated metric satisfies the <code>HAVING</code> condition!</li>\n      </ol>",
      "conceptExplanation": "<p><code>WHERE</code> and <code>HAVING</code> operate at completely different stages of the SQL pipeline:</p>\n      <ul>\n        <li><code>WHERE</code> runs <strong>pre-aggregation</strong> on individual rows (fast, can use indexes, cannot use <code>SUM()</code>/<code>COUNT()</code>).</li>\n        <li><code>HAVING</code> runs <strong>post-aggregation</strong> on grouped buckets using aggregate metrics (<code>count</code>, <code>sum</code>, <code>avg</code>).</li>\n      </ul>",
      "mendixComparison": {
        "inMendix": "In Mendix OQL, XPath/WHERE conditions filter database rows first, while a <code>HAVING</code> clause filters aggregated <code>GROUP BY</code> result rows afterward.",
        "inFullStack": "In PostgreSQL analytics endpoints, filtering out cancelled orders in <code>WHERE</code> before <code>GROUP BY</code> and applying thresholds in <code>HAVING</code> makes queries both accurate and index-friendly.",
        "mentalBridge": "<code>WHERE</code> is the security gate at the factory entrance (checking each raw item); <code>HAVING</code> is the quality inspector checking packed shipping boxes at the end."
      },
      "mendixRosetta": {
        "title": "Mendix Equivalent: OQL WHERE Pre-Filter vs. HAVING Post-Group Filter",
        "explanation": "OQL follows the exact SQL pipeline: WHERE filters individual entity rows before GROUP BY, and HAVING filters the aggregated group summaries afterward."
      },
      "realtimeExample": {
        "title": "NexusTrade: High-Volume Active Symbols Report",
        "scenario": "Filtering to FILLED orders first (WHERE), grouping by symbol, and keeping only symbols with total notional >= 5000 (HAVING).",
        "code": "SELECT symbol, COUNT(*) AS count, SUM(notional) AS total_vol\nFROM orders\nWHERE status = 'FILLED'\nGROUP BY symbol\nHAVING SUM(notional) >= 5000;",
        "walkthrough": "Cancelled orders never pollute <code>SUM(notional)</code> because <code>WHERE</code> removes them before grouping; <code>HAVING</code> removes small-volume symbols afterward."
      },
      "interviewQuestions": [
        {
          "targetFirms": "Amazon / Google / Meta",
          "question": "If a condition does not involve an aggregate function (e.g., `symbol = \"AAPL\"`), should you put it in `WHERE` or `HAVING`, and why?",
          "whatInterviewerExpects": "Always put non-aggregate filters in `WHERE` so the database filters rows early using indexes and shrinks the input before expensive grouping!",
          "trapToAvoid": "Saying putting `symbol = \"AAPL\"` in `HAVING` has identical performance.",
          "modelAnswer": "Always put non-aggregate conditions in `WHERE`. `WHERE` executes before `GROUP BY`, can utilize B-Tree indexes directly, and avoids hashing/sorting irrelevant rows into groups only to discard them later in `HAVING`."
        },
        {
          "targetFirms": "Stripe / Uber",
          "question": "Can a SQL query use `HAVING` without a `GROUP BY` clause?",
          "whatInterviewerExpects": "Yes—treating the entire table as a single implicit group (e.g., `SELECT COUNT(*) FROM orders HAVING COUNT(*) > 0`).",
          "trapToAvoid": "Saying `HAVING` is a syntax error without `GROUP BY`.",
          "modelAnswer": "Yes. In standard SQL, omitting `GROUP BY` while using an aggregate + `HAVING` treats the entire filtered result set as one single group and returns 1 row if `HAVING` passes or 0 rows if it fails."
        }
      ],
      "interviewQuestion": {
        "targetFirms": "Amazon / Google / Meta",
        "question": "If a condition does not involve an aggregate function (e.g., `symbol = \"AAPL\"`), should you put it in `WHERE` or `HAVING`, and why?",
        "whatInterviewerExpects": "Always put non-aggregate filters in `WHERE` so the database filters rows early using indexes and shrinks the input before expensive grouping!",
        "trapToAvoid": "Saying putting `symbol = \"AAPL\"` in `HAVING` has identical performance.",
        "modelAnswer": "Always put non-aggregate conditions in `WHERE`. `WHERE` executes before `GROUP BY`, can utilize B-Tree indexes directly, and avoids hashing/sorting irrelevant rows into groups only to discard them later in `HAVING`."
      },
      "problemStatement": "<p>Implement <code>filterGroupsWithHaving(rows, whereFilter, groupByField, aggField, havingRule)</code> executing the 3-stage pipeline: <code>WHERE -&gt; GROUP BY -&gt; HAVING</code>.</p>\n      <ul>\n        <li><code>whereFilter</code>: optional <code>{ field, op: '='|'!='|'&gt;'|'&lt;'|'&gt;='|'&lt;=', value }</code> (if <code>null</code>, keep all rows).</li>\n        <li>Group surviving rows by <code>groupByField</code> and compute <code>{ group, count, sum, avg }</code> over <code>aggField</code> (<code>sum</code> &amp; <code>avg</code> rounded to 2 decimals).</li>\n        <li><code>havingRule</code>: <code>{ metric: 'count'|'sum'|'avg', op: '='|'!='|'&gt;'|'&lt;'|'&gt;='|'&lt;=', value: number }</code>. Keep only groups satisfying <code>havingRule</code>.</li>\n      </ul>\n      <p>Return an array of surviving group objects <code>[{ group, count, sum, avg }]</code> sorted alphabetically by <code>group</code>.</p>",
      "functionName": "filterGroupsWithHaving",
      "starterCode": "/**\n * Executes SQL WHERE (pre-group) -> GROUP BY -> HAVING (post-group) pipeline.\n * @param {Array<Object>} rows\n * @param {{field: string, op: string, value: any}|null} whereFilter\n * @param {string} groupByField\n * @param {string} aggField\n * @param {{metric: 'count'|'sum'|'avg', op: string, value: number}} havingRule\n * @returns {Array<{ group: string, count: number, sum: number, avg: number }>}\n */\nfunction filterGroupsWithHaving(rows, whereFilter, groupByField, aggField, havingRule) {\n  // Implement here\n}",
      "referenceSolution": "function filterGroupsWithHaving(rows, whereFilter, groupByField, aggField, havingRule) {\n  function evalOp(actual, op, target) {\n    switch (op) {\n      case '=': return actual === target;\n      case '!=': return actual !== target;\n      case '>': return actual > target;\n      case '<': return actual < target;\n      case '>=': return actual >= target;\n      case '<=': return actual <= target;\n      default: return false;\n    }\n  }\n\n  const preFiltered = whereFilter\n    ? rows.filter(function(r) { return evalOp(r[whereFilter.field], whereFilter.op, whereFilter.value); })\n    : rows;\n\n  const buckets = new Map();\n  for (let i = 0; i < preFiltered.length; i++) {\n    const r = preFiltered[i];\n    const g = String(r[groupByField]);\n    if (!buckets.has(g)) {\n      buckets.set(g, { count: 0, sum: 0 });\n    }\n    const b = buckets.get(g);\n    b.count += 1;\n    b.sum += Number(r[aggField] || 0);\n  }\n\n  const out = [];\n  buckets.forEach(function(b, group) {\n    const sum = Number(b.sum.toFixed(2));\n    const avg = Number((b.sum / b.count).toFixed(2));\n    const entry = { group, count: b.count, sum, avg };\n    if (evalOp(entry[havingRule.metric], havingRule.op, havingRule.value)) {\n      out.push(entry);\n    }\n  });\n\n  out.sort(function(a, b) {\n    return a.group < b.group ? -1 : (a.group > b.group ? 1 : 0);\n  });\n  return out;\n}",
      "hints": [
        "Apply whereFilter to raw rows BEFORE grouping into buckets so excluded rows never enter sum/count.",
        "Evaluate havingRule against the computed { count, sum, avg } of each group, then sort surviving groups by group name."
      ],
      "tests": [
        {
          "description": "Filters out CANCELLED rows in WHERE before grouping, then filters groups via HAVING sum >= 500",
          "input": [
            [
              {
                "symbol": "AAPL",
                "status": "FILLED",
                "notional": 300
              },
              {
                "symbol": "AAPL",
                "status": "FILLED",
                "notional": 400
              },
              {
                "symbol": "AAPL",
                "status": "CANCELLED",
                "notional": 9999
              },
              {
                "symbol": "MSFT",
                "status": "FILLED",
                "notional": 200
              },
              {
                "symbol": "MSFT",
                "status": "CANCELLED",
                "notional": 800
              }
            ],
            {
              "field": "status",
              "op": "=",
              "value": "FILLED"
            },
            "symbol",
            "notional",
            {
              "metric": "sum",
              "op": ">=",
              "value": 500
            }
          ],
          "expected": [
            {
              "group": "AAPL",
              "count": 2,
              "sum": 700,
              "avg": 350
            }
          ]
        },
        {
          "description": "Filters groups by HAVING count > 1 when whereFilter is null",
          "input": [
            [
              {
                "symbol": "NVDA",
                "qty": 10
              },
              {
                "symbol": "NVDA",
                "qty": 20
              },
              {
                "symbol": "TSLA",
                "qty": 50
              }
            ],
            null,
            "symbol",
            "qty",
            {
              "metric": "count",
              "op": ">",
              "value": 1
            }
          ],
          "expected": [
            {
              "group": "NVDA",
              "count": 2,
              "sum": 30,
              "avg": 15
            }
          ]
        },
        {
          "description": "Returns empty array when no group satisfies HAVING condition",
          "input": [
            [
              {
                "symbol": "AAPL",
                "qty": 5
              }
            ],
            null,
            "symbol",
            "qty",
            {
              "metric": "avg",
              "op": ">",
              "value": 100
            }
          ],
          "expected": []
        }
      ]
    },
    {
      "id": "found-48",
      "title": "Database Normalization (1NF / 2NF / 3NF) Anomaly Detector",
      "tier": "Tier 5: Core SQL, Relational Basics & Capstone 0",
      "difficulty": "Intermediate",
      "xp": 200,
      "beginnerGuide": "<h3>Why Bad Table Design Causes Data Corruption (Update &amp; Delete Anomalies)</h3>\n      <p>Imagine storing everything in one giant spreadsheet table: <code>(orderId, accountId, accountEmail, symbolsList: \"AAPL,MSFT\")</code>. What happens when a user changes their email? You have to update 500 order rows—and if one fails, the database disagrees with itself! <strong>Database Normalization (1NF, 2NF, 3NF)</strong> eliminates these anomalies.</p>\n      <h4>The Three Golden Forms (Plain English)</h4>\n      <ul>\n        <li><strong>1NF (Atomic Cells):</strong> Every cell holds a single atomic value—NO arrays or comma-packed lists like <code>\"AAPL,MSFT\"</code> in one column!</li>\n        <li><strong>2NF (No Partial Dependency on Composite PK):</strong> If the Primary Key has two columns <code>(orderId, symbol)</code>, non-key columns like <code>orderDate</code> must depend on the <em>whole</em> composite key, not just <code>orderId</code> alone!</li>\n        <li><strong>3NF (No Transitive Dependency):</strong> Non-key columns must depend ONLY on the Primary Key—never on another non-key column (e.g., storing <code>accountTier</code> AND <code>tierFeeBps</code> on an Order table means <code>tierFeeBps</code> depends on <code>accountTier</code>, not <code>orderId</code>!).</li>\n      </ul>",
      "conceptExplanation": "<p>Relational normalization removes redundancy and update anomalies across three progressive stages:</p>\n      <ul>\n        <li><strong>1NF:</strong> Atomic column values only (no repeating groups, nested arrays, or multi-value comma lists).</li>\n        <li><strong>2NF:</strong> Already 1NF + no non-key attribute depends on only a <em>proper subset</em> of a composite Primary Key.</li>\n        <li><strong>3NF:</strong> Already 2NF + no transitive dependency (non-key column determining another non-key column).</li>\n      </ul>",
      "mendixComparison": {
        "inMendix": "Mendix Domain Model best practices naturally guide you into 3NF by splitting entities like <code>Account</code>, <code>Order</code>, and <code>OrderLine</code> linked via 1-to-Many associations instead of repeating Account Email inside Order.",
        "inFullStack": "When designing PostgreSQL schemas in SQL/Prisma, you actively audit tables for 1NF/2NF/3NF violations before writing migrations.",
        "mentalBridge": "\"The key, the whole key (2NF), and nothing but the key (3NF)\" is the exact relational rule behind splitting Mendix Domain Model entities cleanly."
      },
      "mendixRosetta": {
        "title": "Mendix Equivalent: Splitting Domain Model Entities & Associations cleanly",
        "explanation": "Whenever a Mendix architect tells you \"don’t copy CustomerEmail onto Order—use the Order_Customer association!\", they are enforcing 3rd Normal Form."
      },
      "realtimeExample": {
        "title": "NexusTrade: Schema Normal-Form Linter",
        "scenario": "Auditing a proposed table schema descriptor for 1NF multi-value columns, 2NF partial dependencies, and 3NF transitive dependencies.",
        "code": "// Bad OrderLine table: PK = (orderId, lineNo)\n// Violation 2NF: orderDate depends only on [orderId] (partial PK!)\n// Violation 3NF: exchangeCountry depends on [exchangeCode] (non-key -> non-key!)\n// Violation 1NF: tags = [\"tech\", \"growth\"] (non-atomic array value!)",
        "walkthrough": "Fixing 1NF extracts a join table, fixing 2NF moves <code>orderDate</code> to <code>orders</code>, and fixing 3NF moves <code>exchangeCountry</code> to an <code>exchanges</code> lookup table."
      },
      "interviewQuestions": [
        {
          "targetFirms": "Amazon / Google / Flipkart",
          "question": "Define 1NF, 2NF, and 3NF concisely, and give an example of when you might intentionally *denormalize* back below 3NF.",
          "whatInterviewerExpects": "Clear definitions (\"atomic cells\", \"no partial dependency on composite PK\", \"no transitive dependency between non-keys\") + realistic denormalization case (read-heavy analytics/snapshots like freezing `unit_price_at_purchase` on an Invoice/OrderLine).",
          "trapToAvoid": "Thinking denormalization is always a bug (forgetting historical price snapshots on orders!).",
          "modelAnswer": "1NF requires atomic single values per cell. 2NF eliminates partial dependencies on part of a composite PK. 3NF eliminates transitive dependencies between non-key columns. In production, you intentionally denormalize for read-heavy dashboards or historical snapshots—for instance, storing `price_at_execution` on an `orders` row even though `stocks.current_price` lives in `stocks`, because historical receipts must not change when stock prices move!"
        },
        {
          "targetFirms": "Stripe / Atlassian",
          "question": "What are Insertion, Update, and Deletion Anomalies in an unnormalized table?",
          "whatInterviewerExpects": "Update anomaly (changing email in 1 of 100 rows causes inconsistency), Insertion anomaly (can’t create an Account without an Order), Deletion anomaly (deleting the only Order erases the Account’s details).",
          "trapToAvoid": "Giving vague definitions without concrete row examples.",
          "modelAnswer": "In a combined Order+Account table: **Update anomaly** occurs when updating a user’s email misses some rows. **Insertion anomaly** occurs if you cannot insert a new Account until they place an Order. **Deletion anomaly** occurs when deleting a user’s sole Order accidentally wipes out their Account record too."
        }
      ],
      "interviewQuestion": {
        "targetFirms": "Amazon / Google / Flipkart",
        "question": "Define 1NF, 2NF, and 3NF concisely, and give an example of when you might intentionally *denormalize* back below 3NF.",
        "whatInterviewerExpects": "Clear definitions (\"atomic cells\", \"no partial dependency on composite PK\", \"no transitive dependency between non-keys\") + realistic denormalization case (read-heavy analytics/snapshots like freezing `unit_price_at_purchase` on an Invoice/OrderLine).",
        "trapToAvoid": "Thinking denormalization is always a bug (forgetting historical price snapshots on orders!).",
        "modelAnswer": "1NF requires atomic single values per cell. 2NF eliminates partial dependencies on part of a composite PK. 3NF eliminates transitive dependencies between non-key columns. In production, you intentionally denormalize for read-heavy dashboards or historical snapshots—for instance, storing `price_at_execution` on an `orders` row even though `stocks.current_price` lives in `stocks`, because historical receipts must not change when stock prices move!"
      },
      "problemStatement": "<p>Implement <code>auditTableNormalization(schema)</code> to classify the highest normal form satisfied (<code>'UNNORMALIZED' | '1NF' | '2NF' | '3NF'</code>) and list violations.</p>\n      <p><code>schema</code> has:</p>\n      <ul>\n        <li><code>primaryKey: string[]</code> (1 column for simple PK, &gt;=2 columns for composite PK)</li>\n        <li><code>sampleRows: Array&lt;Object&gt;</code> (check 1NF: if any cell value is an Array OR a string containing a comma <code>','</code>, flag <code>'1NF_NON_ATOMIC:' + colName</code> once per offending column)</li>\n        <li><code>functionalDependencies: Array&lt;{ determinant: string[], dependent: string }&gt;</code>:\n          <ul>\n            <li>Ignore dependencies where <code>dependent</code> is already inside <code>primaryKey</code>.</li>\n            <li><strong>2NF check:</strong> If <code>primaryKey.length &gt; 1</code> and <code>determinant</code> is a strict non-empty proper subset of <code>primaryKey</code> (every key in <code>determinant</code> is in <code>primaryKey</code> and <code>determinant.length &lt; primaryKey.length</code>), flag <code>'2NF_PARTIAL_DEP:' + dependent</code>.</li>\n            <li><strong>3NF check:</strong> If <code>determinant</code> contains at least one non-PK column (not in <code>primaryKey</code>) and <code>dependent</code> is a non-PK column, flag <code>'3NF_TRANSITIVE_DEP:' + dependent</code>.</li>\n          </ul>\n        </li>\n      </ul>\n      <p>Determine <code>highestNormalForm</code>: if any 1NF violation -> <code>'UNNORMALIZED'</code>; else if any 2NF violation -> <code>'1NF'</code>; else if any 3NF violation -> <code>'2NF'</code>; else <code>'3NF'</code>. Return <code>{ highestNormalForm, violations }</code>.</p>",
      "functionName": "auditTableNormalization",
      "starterCode": "/**\n * Audits a table schema + sample rows for 1NF, 2NF, and 3NF violations.\n * @param {{ primaryKey: string[], sampleRows: Array<Object>, functionalDependencies: Array<{determinant: string[], dependent: string}> }} schema\n * @returns {{ highestNormalForm: 'UNNORMALIZED'|'1NF'|'2NF'|'3NF', violations: string[] }}\n */\nfunction auditTableNormalization(schema) {\n  // Implement here\n}",
      "referenceSolution": "function auditTableNormalization(schema) {\n  const pkSet = new Set(schema.primaryKey || []);\n  const violations = [];\n  let has1NF = false;\n  let has2NF = false;\n  let has3NF = false;\n\n  const flagged1NF = new Set();\n  const rows = schema.sampleRows || [];\n  for (let i = 0; i < rows.length; i++) {\n    const row = rows[i];\n    const cols = Object.keys(row);\n    for (let c = 0; c < cols.length; c++) {\n      const col = cols[c];\n      if (flagged1NF.has(col)) continue;\n      const val = row[col];\n      if (Array.isArray(val) || (typeof val === 'string' && val.includes(','))) {\n        flagged1NF.add(col);\n        violations.push('1NF_NON_ATOMIC:' + col);\n        has1NF = true;\n      }\n    }\n  }\n\n  const fds = schema.functionalDependencies || [];\n  for (let i = 0; i < fds.length; i++) {\n    const fd = fds[i];\n    if (pkSet.has(fd.dependent)) continue;\n\n    const det = fd.determinant || [];\n    const allInPk = det.length > 0 && det.every(function(d) { return pkSet.has(d); });\n    const hasNonPkInDet = det.some(function(d) { return !pkSet.has(d); });\n\n    if (pkSet.size > 1 && allInPk && det.length < pkSet.size) {\n      violations.push('2NF_PARTIAL_DEP:' + fd.dependent);\n      has2NF = true;\n    } else if (hasNonPkInDet) {\n      violations.push('3NF_TRANSITIVE_DEP:' + fd.dependent);\n      has3NF = true;\n    }\n  }\n\n  let highestNormalForm = '3NF';\n  if (has1NF) highestNormalForm = 'UNNORMALIZED';\n  else if (has2NF) highestNormalForm = '1NF';\n  else if (has3NF) highestNormalForm = '2NF';\n\n  return { highestNormalForm, violations };\n}",
      "hints": [
        "Check 1NF first across sampleRows (arrays or comma-separated strings), then check functionalDependencies for 2NF and 3NF.",
        "A table only reaches 2NF if it passes 1NF AND has zero 2NF partial dependencies."
      ],
      "tests": [
        {
          "description": "Certifies clean normalized table as 3NF",
          "input": [
            {
              "primaryKey": [
                "orderId"
              ],
              "sampleRows": [
                {
                  "orderId": "O1",
                  "accountId": 7,
                  "symbol": "AAPL",
                  "qty": 10
                }
              ],
              "functionalDependencies": [
                {
                  "determinant": [
                    "orderId"
                  ],
                  "dependent": "accountId"
                },
                {
                  "determinant": [
                    "orderId"
                  ],
                  "dependent": "symbol"
                }
              ]
            }
          ],
          "expected": {
            "highestNormalForm": "3NF",
            "violations": []
          }
        },
        {
          "description": "Detects 2NF partial dependency and 3NF transitive dependency",
          "input": [
            {
              "primaryKey": [
                "orderId",
                "lineNo"
              ],
              "sampleRows": [
                {
                  "orderId": "O1",
                  "lineNo": 1,
                  "orderDate": "2026-01-01",
                  "tier": "VIP",
                  "feeBps": 0
                }
              ],
              "functionalDependencies": [
                {
                  "determinant": [
                    "orderId"
                  ],
                  "dependent": "orderDate"
                },
                {
                  "determinant": [
                    "tier"
                  ],
                  "dependent": "feeBps"
                }
              ]
            }
          ],
          "expected": {
            "highestNormalForm": "1NF",
            "violations": [
              "2NF_PARTIAL_DEP:orderDate",
              "3NF_TRANSITIVE_DEP:feeBps"
            ]
          }
        },
        {
          "description": "Flags UNNORMALIZED when comma-packed or array cells violate 1NF",
          "input": [
            {
              "primaryKey": [
                "accountId"
              ],
              "sampleRows": [
                {
                  "accountId": 1,
                  "watchlist": "AAPL,MSFT",
                  "tags": [
                    "pro"
                  ]
                }
              ],
              "functionalDependencies": []
            }
          ],
          "expected": {
            "highestNormalForm": "UNNORMALIZED",
            "violations": [
              "1NF_NON_ATOMIC:watchlist",
              "1NF_NON_ATOMIC:tags"
            ]
          }
        }
      ]
    },
    {
      "id": "found-49",
      "title": "Full-Stack CRUD Bridge: REST Route to Parameterized SQL",
      "tier": "Tier 5: Core SQL, Relational Basics & Capstone 0",
      "difficulty": "Intermediate",
      "xp": 200,
      "beginnerGuide": "<h3>How Frontend Clicks Become Database Writes</h3>\n      <p>Every full-stack feature connects three layers: a React UI form sends an <strong>HTTP REST request</strong> (<code>POST /api/orders</code>) → your Node/Express router parses the method, URL params, and JSON body → and your database layer runs a <strong>parameterized SQL query</strong> (<code>INSERT INTO orders ... VALUES ($1, $2, $3)</code>).</p>\n      <h4>What Breaks in Real Apps: SQL Injection!</h4>\n      <ul>\n        <li><strong>String Concatenation Disaster:</strong> Writing <code>\"SELECT * FROM orders WHERE id = '\" + req.params.id + \"'\"</code> lets an attacker send <code>id = \"' OR '1'='1\"</code> and dump or drop your entire database!</li>\n        <li><strong>Parameterized Queries Fix It Completely:</strong> Sending SQL with <code>$1, $2</code> placeholders and a separate <code>params</code> array ensures Postgres treats user input strictly as data—never executable SQL!</li>\n      </ul>\n      <h4>Step-by-Step Mental Model</h4>\n      <ol>\n        <li><strong><code>GET /api/orders</code>:</strong> <code>SELECT id, symbol, side, qty, price FROM orders ORDER BY id ASC</code>.</li>\n        <li><strong><code>GET /api/orders/:id</code>:</strong> <code>SELECT id, symbol, side, qty, price FROM orders WHERE id = $1</code> with <code>[id]</code>.</li>\n        <li><strong><code>POST /api/orders</code>:</strong> Validate body, then <code>INSERT INTO orders (symbol, side, qty, price) VALUES ($1, $2, $3, $4) RETURNING *</code>.</li>\n        <li><strong><code>DELETE /api/orders/:id</code>:</strong> <code>DELETE FROM orders WHERE id = $1 RETURNING id</code>.</li>\n      </ol>",
      "conceptExplanation": "<p>A REST-to-SQL controller maps HTTP verbs and routes to <strong>parameterized SQL statements</strong>:</p>\n      <ul>\n        <li><code>GET /api/orders</code> → list rows; <code>GET /api/orders/:id</code> → fetch single row (<code>$1</code>).</li>\n        <li><code>POST /api/orders</code> → validate payload &amp; <code>INSERT ... VALUES ($1, $2, $3, $4)</code> (<code>201 Created</code>).</li>\n        <li><code>DELETE /api/orders/:id</code> → <code>DELETE ... WHERE id = $1</code>.</li>\n        <li>Never interpolate user strings directly into SQL—always bind values in a <code>params</code> array!</li>\n      </ul>",
      "mendixComparison": {
        "inMendix": "Mendix Published REST Services wire a URL path + HTTP method directly to a Microflow, which executes Retrieve / Create+Commit / Delete activities using parameterized JDBC statements automatically.",
        "inFullStack": "In Express/Fastify + <code>pg</code> (or Prisma), you write that route-to-SQL bridge explicitly—mapping REST endpoints to parameterized SQL queries with HTTP status codes.",
        "mentalBridge": "Your Express route handler IS the Mendix Published REST Microflow, and <code>pg.query(sql, [params])</code> is the safe JDBC engine underneath Mendix's Commit/Retrieve."
      },
      "mendixRosetta": {
        "title": "Mendix Equivalent: Published REST Service Microflow + Safe JDBC Queries",
        "explanation": "Mendix prevents SQL injection by compiling Retrieve/Commit actions into parameterized JDBC queries. Pro-code backends achieve that exact safety using $1, $2 SQL placeholders."
      },
      "realtimeExample": {
        "title": "NexusTrade: Injection-Proof Order Endpoint Router",
        "scenario": "Translating REST calls on /api/orders and /api/orders/:id into parameterized PostgreSQL queries with validation.",
        "code": "// Safe parameterized query (NEVER string concatenation!):\nconst sql = 'INSERT INTO orders (symbol, side, qty, price) VALUES ($1, $2, $3, $4) RETURNING *';\nconst params = [body.symbol, body.side, body.qty, body.price];\nawait db.query(sql, params);",
        "walkthrough": "Even if <code>body.symbol</code> contains quotes or semicolons, PostgreSQL binds it safely as a literal string parameter for <code>$1</code>."
      },
      "interviewQuestions": [
        {
          "targetFirms": "Stripe / Amazon / Cloudflare",
          "question": "How do parameterized SQL queries (`$1, $2`) prevent SQL Injection at the database protocol level?",
          "whatInterviewerExpects": "The SQL statement template is parsed/compiled into an execution plan BEFORE parameter values are bound, so parameters can never alter SQL syntax.",
          "trapToAvoid": "Saying parameterized queries simply escape quotes with backslashes in JavaScript.",
          "modelAnswer": "With parameterized queries (prepared statements), the database parses and compiles the SQL AST structure (`WHERE id = $1`) separately from the bound parameter values. Because `$1` is treated strictly as a scalar data slot—never re-parsed as SQL grammar—injected quotes or `OR 1=1` payloads cannot alter query structure."
        },
        {
          "targetFirms": "Atlassian / Razorpay",
          "question": "Why does `POST /api/orders` return `201 Created` (often with a `Location` header), while `DELETE /api/orders/:id` commonly returns `200` or `204`?",
          "whatInterviewerExpects": "REST semantic status codes: `201` indicates a new server resource was created; `204 No Content` indicates success with no body.",
          "trapToAvoid": "Returning `200 OK` for every single success case without distinction.",
          "modelAnswer": "`201 Created` tells REST clients a brand-new resource now exists (often accompanied by `Location: /api/orders/42` and the created record). `204 No Content` signals a successful deletion/update when no response body is returned (and clients must not call `res.json()` on a `204`)."
        }
      ],
      "interviewQuestion": {
        "targetFirms": "Stripe / Amazon / Cloudflare",
        "question": "How do parameterized SQL queries (`$1, $2`) prevent SQL Injection at the database protocol level?",
        "whatInterviewerExpects": "The SQL statement template is parsed/compiled into an execution plan BEFORE parameter values are bound, so parameters can never alter SQL syntax.",
        "trapToAvoid": "Saying parameterized queries simply escape quotes with backslashes in JavaScript.",
        "modelAnswer": "With parameterized queries (prepared statements), the database parses and compiles the SQL AST structure (`WHERE id = $1`) separately from the bound parameter values. Because `$1` is treated strictly as a scalar data slot—never re-parsed as SQL grammar—injected quotes or `OR 1=1` payloads cannot alter query structure."
      },
      "problemStatement": "<p>Implement <code>routeCrudToSqlPlan(method, path, body)</code> to map REST requests on <code>/api/orders</code> and <code>/api/orders/:id</code> into parameterized SQL plans.</p>\n      <ul>\n        <li>Normalize <code>method</code> uppercase and strip trailing slash from <code>path</code> (unless <code>'/'</code>).</li>\n        <li>Supported routes:\n          <ol>\n            <li><code>GET /api/orders</code>: <code>{ status: 200, operation: 'LIST', sql: 'SELECT id, symbol, side, qty, price FROM orders ORDER BY id ASC', params: [], error: null }</code></li>\n            <li><code>GET /api/orders/:id</code> (where <code>:id</code> is a single non-empty path segment after <code>/api/orders/</code>): <code>{ status: 200, operation: 'GET_ONE', sql: 'SELECT id, symbol, side, qty, price FROM orders WHERE id = $1', params: [id], error: null }</code></li>\n            <li><code>POST /api/orders</code>: validate <code>body</code> has non-empty string <code>symbol</code>, <code>side</code> in <code>['BUY', 'SELL']</code>, finite <code>qty &gt; 0</code>, and finite <code>price &gt; 0</code>. If invalid, return <code>{ status: 400, operation: 'VALIDATION_ERROR', sql: null, params: [], error: 'INVALID_ORDER_BODY' }</code>. If valid, return <code>{ status: 201, operation: 'CREATE', sql: 'INSERT INTO orders (symbol, side, qty, price) VALUES ($1, $2, $3, $4) RETURNING *', params: [body.symbol.trim().toUpperCase(), body.side, body.qty, body.price], error: null }</code>.</li>\n            <li><code>DELETE /api/orders/:id</code>: <code>{ status: 200, operation: 'DELETE', sql: 'DELETE FROM orders WHERE id = $1 RETURNING id', params: [id], error: null }</code></li>\n          </ol>\n        </li>\n        <li>Any other path/method returns <code>{ status: 404, operation: 'NOT_FOUND', sql: null, params: [], error: 'ROUTE_NOT_FOUND' }</code>.</li>\n      </ul>",
      "functionName": "routeCrudToSqlPlan",
      "starterCode": "/**\n * Maps REST CRUD requests on /api/orders to safe parameterized SQL plans.\n * @param {string} method\n * @param {string} path\n * @param {Object|null} body\n * @returns {{ status: number, operation: string, sql: string|null, params: Array<any>, error: string|null }}\n */\nfunction routeCrudToSqlPlan(method, path, body = null) {\n  // Implement here\n}",
      "referenceSolution": "function routeCrudToSqlPlan(method, path, body = null) {\n  const m = String(method || '').toUpperCase();\n  const cleanPath = String(path || '').replace(/\\/+$/, '') || '/';\n\n  if (cleanPath === '/api/orders') {\n    if (m === 'GET') {\n      return {\n        status: 200,\n        operation: 'LIST',\n        sql: 'SELECT id, symbol, side, qty, price FROM orders ORDER BY id ASC',\n        params: [],\n        error: null\n      };\n    }\n    if (m === 'POST') {\n      const valid = body &&\n        typeof body.symbol === 'string' && body.symbol.trim().length > 0 &&\n        (body.side === 'BUY' || body.side === 'SELL') &&\n        typeof body.qty === 'number' && Number.isFinite(body.qty) && body.qty > 0 &&\n        typeof body.price === 'number' && Number.isFinite(body.price) && body.price > 0;\n      if (!valid) {\n        return {\n          status: 400,\n          operation: 'VALIDATION_ERROR',\n          sql: null,\n          params: [],\n          error: 'INVALID_ORDER_BODY'\n        };\n      }\n      return {\n        status: 201,\n        operation: 'CREATE',\n        sql: 'INSERT INTO orders (symbol, side, qty, price) VALUES ($1, $2, $3, $4) RETURNING *',\n        params: [body.symbol.trim().toUpperCase(), body.side, body.qty, body.price],\n        error: null\n      };\n    }\n  }\n\n  if (cleanPath.startsWith('/api/orders/')) {\n    const rest = cleanPath.slice('/api/orders/'.length);\n    if (rest && !rest.includes('/')) {\n      if (m === 'GET') {\n        return {\n          status: 200,\n          operation: 'GET_ONE',\n          sql: 'SELECT id, symbol, side, qty, price FROM orders WHERE id = $1',\n          params: [rest],\n          error: null\n        };\n      }\n      if (m === 'DELETE') {\n        return {\n          status: 200,\n          operation: 'DELETE',\n          sql: 'DELETE FROM orders WHERE id = $1 RETURNING id',\n          params: [rest],\n          error: null\n        };\n      }\n    }\n  }\n\n  return {\n    status: 404,\n    operation: 'NOT_FOUND',\n    sql: null,\n    params: [],\n    error: 'ROUTE_NOT_FOUND'\n  };\n}",
      "hints": [
        "Normalize trailing slashes so \"/api/orders/\" matches \"/api/orders\".",
        "Always return parameter values inside params: [...] rather than interpolating them into the sql string."
      ],
      "tests": [
        {
          "description": "Maps valid POST /api/orders to 201 CREATE parameterized INSERT",
          "input": [
            "post",
            "/api/orders",
            {
              "symbol": " aapl ",
              "side": "BUY",
              "qty": 10,
              "price": 185
            }
          ],
          "expected": {
            "status": 201,
            "operation": "CREATE",
            "sql": "INSERT INTO orders (symbol, side, qty, price) VALUES ($1, $2, $3, $4) RETURNING *",
            "params": [
              "AAPL",
              "BUY",
              10,
              185
            ],
            "error": null
          }
        },
        {
          "description": "Maps GET /api/orders/:id cleanly without interpolating id into SQL",
          "input": [
            "GET",
            "/api/orders/ORD-42",
            null
          ],
          "expected": {
            "status": 200,
            "operation": "GET_ONE",
            "sql": "SELECT id, symbol, side, qty, price FROM orders WHERE id = $1",
            "params": [
              "ORD-42"
            ],
            "error": null
          }
        },
        {
          "description": "Rejects invalid POST body with 400 VALIDATION_ERROR",
          "input": [
            "POST",
            "/api/orders",
            {
              "symbol": "AAPL",
              "side": "HOLD",
              "qty": -1,
              "price": 100
            }
          ],
          "expected": {
            "status": 400,
            "operation": "VALIDATION_ERROR",
            "sql": null,
            "params": [],
            "error": "INVALID_ORDER_BODY"
          }
        }
      ]
    },
    {
      "id": "found-50",
      "title": "Capstone 0: NexusTrade Starter Portfolio & Order Validator",
      "tier": "Tier 5: Core SQL, Relational Basics & Capstone 0",
      "difficulty": "Intermediate",
      "xp": 350,
      "beginnerGuide": "<h3>Putting All 5 Foundations Tiers Together!</h3>\n      <p>Congratulations on reaching Unit 50! In this Capstone 0 exercise, you will combine everything you learned across Track 0:</p>\n      <ul>\n        <li><strong>Tier 1 (ES6+ JS):</strong> <code>const/let</code>, destructuring with defaults, immutable Map/object updates, and clean rounding.</li>\n        <li><strong>Tier 2 (TypeScript Mental Model &amp; Purity):</strong> Runtime contract checks, pure deterministic execution without mutating inputs, and nullish coalescing (<code>??</code>).</li>\n        <li><strong>Tier 3 (Form Constraints):</strong> Positive quantity, valid side, and normalized symbol checks.</li>\n        <li><strong>Tier 4 (Config &amp; JSON Contracts):</strong> Fee basis points (bps) configuration with safe fallback defaults.</li>\n        <li><strong>Tier 5 (Relational Joins &amp; Aggregation):</strong> Joining final holdings with live market prices to compute portfolio equity!</li>\n      </ul>\n      <h4>Step-by-Step Execution Pipeline</h4>\n      <ol>\n        <li><strong>Initialize Pure State:</strong> Copy <code>account.cashBalance</code> and seed a holdings Map from <code>initialHoldings</code> without mutating inputs.</li>\n        <li><strong>Validate &amp; Execute Orders Sequentially:</strong> Check contract fields, market price existence, fee calculation, cash sufficiency (<code>BUY</code>), and share sufficiency (<code>SELL</code>). Reject bad orders with exact reason codes without aborting subsequent valid orders!</li>\n        <li><strong>Mark-to-Market Valuation:</strong> Join remaining positive holdings against <code>marketPrices</code>, sort positions alphabetically by <code>symbol</code>, and return total equity!</li>\n      </ol>",
      "conceptExplanation": "<p><strong>Capstone 0</strong> integrates pure functional state updates, runtime schema validation, fee math, and relational price joins into NexusTrade's starter portfolio &amp; order execution validator.</p>\n      <ul>\n        <li>Never mutate input <code>account</code>, <code>initialHoldings</code>, <code>orders</code>, or <code>marketPrices</code>.</li>\n        <li>Validate every order contract and balance/position invariant sequentially before updating state.</li>\n      </ul>",
      "mendixComparison": {
        "inMendix": "In Mendix, this entire flow would span an Import Mapping, a Validation Microflow, a Loop over Order lines updating Account Cash + Position objects, and an Aggregate List calculating Total Equity.",
        "inFullStack": "In TypeScript/Node.js, a single pure domain service function validates contracts, applies sequential order ledger transitions, and emits a clean JSON portfolio snapshot.",
        "mentalBridge": "You now know how every visual Mendix building block—variables, loops, error handlers, UI layout, REST APIs, and relational queries—translates directly into clean pro-code JavaScript!"
      },
      "mendixRosetta": {
        "title": "Mendix Equivalent: End-to-End Order Validation & Portfolio Valuation Microflow",
        "explanation": "This Capstone mirrors a complete Mendix Order Submission + Portfolio Valuation Microflow written in clean, pure, testable JavaScript."
      },
      "realtimeExample": {
        "title": "NexusTrade: Starter Portfolio Settlement Engine",
        "scenario": "Validating a batch of incoming BUY/SELL orders against cash balance, existing holdings, and live market prices.",
        "code": "// For a BUY order of 10 AAPL @ $180 with 10 bps fee:\n// gross = 1800.00, fee = 1.80, totalDebit = 1801.80\n// If cashBalance >= 1801.80 -> cashBalance -= 1801.80, AAPL shares += 10\n// Else -> reject with 'INSUFFICIENT_CASH'",
        "walkthrough": "Notice how sequential validation guarantees order #2 sees the exact updated cash and shares left after order #1 settles."
      },
      "interviewQuestions": [
        {
          "targetFirms": "Stripe / Razorpay / Robinhood",
          "question": "Why must order validation and balance deduction run sequentially (or inside an atomic DB transaction) rather than checking all orders against the initial balance in parallel?",
          "whatInterviewerExpects": "Preventing Time-of-Check to Time-of-Use (TOCTOU) double-spend race conditions where two concurrent orders both pass balance check against stale cash.",
          "trapToAvoid": "Checking every order in `.filter()` against initial `cashBalance` before deducting.",
          "modelAnswer": "If an account has $1,000 and submits two $800 BUY orders simultaneously, checking both against the initial $1,000 allows both to pass validation and overdraws the account to -$600 (a TOCTOU race condition). Orders must be validated and applied sequentially against the updated state—or guarded by database transactions (`SELECT ... FOR UPDATE`) in production."
        },
        {
          "targetFirms": "Amazon / Atlassian",
          "question": "Why should financial calculations store amounts in integer cents (or Decimal libraries) in production rather than binary IEEE-754 floats?",
          "whatInterviewerExpects": "Explaining binary floating-point rounding drift (`0.1 + 0.2 === 0.30000000000000004`) and why rounding at boundaries or integer minor units prevents penny-leak bugs.",
          "trapToAvoid": "Saying JavaScript `Number` has infinite decimal precision.",
          "modelAnswer": "JavaScript `Number` uses 64-bit IEEE-754 binary floating point, which cannot represent base-10 fractions like `0.1` or `0.01` exactly (`0.1 + 0.2 !== 0.3`). Production ledgers store money in integer minor units (cents/paise) or use arbitrary-precision `Decimal` types to prevent penny drift across millions of trades."
        }
      ],
      "interviewQuestion": {
        "targetFirms": "Stripe / Razorpay / Robinhood",
        "question": "Why must order validation and balance deduction run sequentially (or inside an atomic DB transaction) rather than checking all orders against the initial balance in parallel?",
        "whatInterviewerExpects": "Preventing Time-of-Check to Time-of-Use (TOCTOU) double-spend race conditions where two concurrent orders both pass balance check against stale cash.",
        "trapToAvoid": "Checking every order in `.filter()` against initial `cashBalance` before deducting.",
        "modelAnswer": "If an account has $1,000 and submits two $800 BUY orders simultaneously, checking both against the initial $1,000 allows both to pass validation and overdraws the account to -$600 (a TOCTOU race condition). Orders must be validated and applied sequentially against the updated state—or guarded by database transactions (`SELECT ... FOR UPDATE`) in production."
      },
      "problemStatement": "<p>Implement <code>evaluateStarterPortfolioAndOrders(account, initialHoldings, orders, marketPrices)</code> for NexusTrade's Capstone 0 validator.</p>\n      <ul>\n        <li><code>account</code>: <code>{ cashBalance: number, feeBps?: number }</code> (default <code>feeBps ?? 10</code>).</li>\n        <li><code>initialHoldings</code>: <code>Array&lt;{ symbol: string, shares: number }&gt;</code>.</li>\n        <li><code>marketPrices</code>: <code>Object&lt;string, number&gt;</code> mapping uppercase symbol to current price.</li>\n        <li>Process each order <code>{ id, symbol, side, qty }</code> in <code>orders</code> sequentially:\n          <ol>\n            <li>Normalize <code>sym = typeof order.symbol === 'string' ? order.symbol.trim().toUpperCase() : ''</code>.</li>\n            <li>Validate: <code>id</code> non-empty string, <code>sym</code> non-empty, <code>side</code> is <code>'BUY'</code> or <code>'SELL'</code>, <code>qty</code> is finite number <code>&gt; 0</code>. Else reject with reason <code>'INVALID_ORDER'</code>.</li>\n            <li>Check <code>marketPrices[sym]</code> exists and is <code>&gt; 0</code>. Else reject with reason <code>'UNKNOWN_SYMBOL'</code>.</li>\n            <li>Compute <code>price = marketPrices[sym]</code>, <code>gross = Number((qty * price).toFixed(2))</code>, <code>fee = Number(((gross * feeBps) / 10000).toFixed(2))</code>.</li>\n            <li>If <code>side === 'BUY'</code>: <code>totalCost = Number((gross + fee).toFixed(2))</code>. If <code>cash &lt; totalCost</code> -> reject <code>'INSUFFICIENT_CASH'</code>; else deduct <code>totalCost</code> from <code>cash</code>, add <code>qty</code> shares to <code>sym</code>, and push <code>order.id</code> to <code>acceptedOrderIds</code>.</li>\n            <li>If <code>side === 'SELL'</code>: check current held shares for <code>sym</code> <code>&gt;= qty</code>. If not -> reject <code>'INSUFFICIENT_SHARES'</code>; else subtract <code>qty</code> shares, add <code>Number((gross - fee).toFixed(2))</code> to <code>cash</code>, and push <code>order.id</code> to <code>acceptedOrderIds</code>.</li>\n          </ol>\n        </li>\n        <li>Build <code>positions</code> for all symbols with final <code>shares &gt; 0</code>, sorted alphabetically by <code>symbol</code>: <code>{ symbol, shares, marketPrice, marketValue: Number((shares * marketPrice).toFixed(2)) }</code>.</li>\n        <li>Compute <code>holdingsValue</code> (sum of <code>marketValue</code>, 2 decimals) and <code>totalEquity = Number((cash + holdingsValue).toFixed(2))</code>.</li>\n      </ul>\n      <p>Return <code>{ cashBalance, holdingsValue, totalEquity, positions, acceptedOrderIds, rejectedOrders }</code> (where each rejected item is <code>{ id: order.id ?? null, reason }</code>).</p>",
      "functionName": "evaluateStarterPortfolioAndOrders",
      "starterCode": "/**\n * Capstone 0: Validates and settles sequential BUY/SELL orders and computes portfolio valuation.\n * @param {{cashBalance: number, feeBps?: number}} account\n * @param {Array<{symbol: string, shares: number}>} initialHoldings\n * @param {Array<{id: string, symbol: string, side: 'BUY'|'SELL', qty: number}>} orders\n * @param {Object<string, number>} marketPrices\n * @returns {{ cashBalance: number, holdingsValue: number, totalEquity: number, positions: Array<Object>, acceptedOrderIds: string[], rejectedOrders: Array<{id: string|null, reason: string}> }}\n */\nfunction evaluateStarterPortfolioAndOrders(account, initialHoldings, orders, marketPrices) {\n  // Implement here\n}",
      "referenceSolution": "function evaluateStarterPortfolioAndOrders(account, initialHoldings, orders, marketPrices) {\n  let cash = Number((account.cashBalance ?? 0).toFixed(2));\n  const feeBps = account.feeBps ?? 10;\n\n  const holdingsMap = new Map();\n  for (let i = 0; i < initialHoldings.length; i++) {\n    const h = initialHoldings[i];\n    const sym = String(h.symbol || '').trim().toUpperCase();\n    if (sym && h.shares > 0) {\n      holdingsMap.set(sym, (holdingsMap.get(sym) || 0) + h.shares);\n    }\n  }\n\n  const acceptedOrderIds = [];\n  const rejectedOrders = [];\n\n  for (let i = 0; i < orders.length; i++) {\n    const ord = orders[i] || {};\n    const ordId = typeof ord.id === 'string' && ord.id.trim() ? ord.id : null;\n    const sym = typeof ord.symbol === 'string' ? ord.symbol.trim().toUpperCase() : '';\n\n    if (!ordId || !sym || (ord.side !== 'BUY' && ord.side !== 'SELL') || typeof ord.qty !== 'number' || !Number.isFinite(ord.qty) || ord.qty <= 0) {\n      rejectedOrders.push({ id: ordId, reason: 'INVALID_ORDER' });\n      continue;\n    }\n\n    const price = marketPrices && marketPrices[sym];\n    if (typeof price !== 'number' || !Number.isFinite(price) || price <= 0) {\n      rejectedOrders.push({ id: ordId, reason: 'UNKNOWN_SYMBOL' });\n      continue;\n    }\n\n    const gross = Number((ord.qty * price).toFixed(2));\n    const fee = Number(((gross * feeBps) / 10000).toFixed(2));\n\n    if (ord.side === 'BUY') {\n      const totalCost = Number((gross + fee).toFixed(2));\n      if (cash < totalCost) {\n        rejectedOrders.push({ id: ordId, reason: 'INSUFFICIENT_CASH' });\n        continue;\n      }\n      cash = Number((cash - totalCost).toFixed(2));\n      holdingsMap.set(sym, (holdingsMap.get(sym) || 0) + ord.qty);\n      acceptedOrderIds.push(ordId);\n    } else {\n      const currentShares = holdingsMap.get(sym) || 0;\n      if (currentShares < ord.qty) {\n        rejectedOrders.push({ id: ordId, reason: 'INSUFFICIENT_SHARES' });\n        continue;\n      }\n      const nextShares = currentShares - ord.qty;\n      if (nextShares > 0) holdingsMap.set(sym, nextShares);\n      else holdingsMap.delete(sym);\n      const proceeds = Number((gross - fee).toFixed(2));\n      cash = Number((cash + proceeds).toFixed(2));\n      acceptedOrderIds.push(ordId);\n    }\n  }\n\n  const positions = [];\n  let holdingsValue = 0;\n  Array.from(holdingsMap.keys()).sort().forEach(function(sym) {\n    const shares = holdingsMap.get(sym);\n    const marketPrice = (marketPrices && marketPrices[sym]) || 0;\n    const marketValue = Number((shares * marketPrice).toFixed(2));\n    holdingsValue = Number((holdingsValue + marketValue).toFixed(2));\n    positions.push({ symbol: sym, shares, marketPrice, marketValue });\n  });\n\n  return {\n    cashBalance: cash,\n    holdingsValue,\n    totalEquity: Number((cash + holdingsValue).toFixed(2)),\n    positions,\n    acceptedOrderIds,\n    rejectedOrders\n  };\n}",
      "hints": [
        "Initialize holdingsMap from initialHoldings without mutating inputs, and update cash + holdingsMap sequentially as each order passes checks.",
        "Check INVALID_ORDER -> UNKNOWN_SYMBOL -> INSUFFICIENT_CASH / INSUFFICIENT_SHARES in exact order, and sort final positions by symbol."
      ],
      "tests": [
        {
          "description": "Executes valid BUY and SELL orders sequentially and rejects overdrafts/unknown symbols",
          "input": [
            {
              "cashBalance": 2000,
              "feeBps": 10
            },
            [
              {
                "symbol": "MSFT",
                "shares": 5
              }
            ],
            [
              {
                "id": "O1",
                "symbol": "aapl",
                "side": "BUY",
                "qty": 10
              },
              {
                "id": "O2",
                "symbol": "AAPL",
                "side": "BUY",
                "qty": 50
              },
              {
                "id": "O3",
                "symbol": "MSFT",
                "side": "SELL",
                "qty": 2
              },
              {
                "id": "O4",
                "symbol": "ZZZZ",
                "side": "BUY",
                "qty": 1
              }
            ],
            {
              "AAPL": 100,
              "MSFT": 400
            }
          ],
          "expected": {
            "cashBalance": 1798.2,
            "holdingsValue": 2200,
            "totalEquity": 3998.2,
            "positions": [
              {
                "symbol": "AAPL",
                "shares": 10,
                "marketPrice": 100,
                "marketValue": 1000
              },
              {
                "symbol": "MSFT",
                "shares": 3,
                "marketPrice": 400,
                "marketValue": 1200
              }
            ],
            "acceptedOrderIds": [
              "O1",
              "O3"
            ],
            "rejectedOrders": [
              {
                "id": "O2",
                "reason": "INSUFFICIENT_CASH"
              },
              {
                "id": "O4",
                "reason": "UNKNOWN_SYMBOL"
              }
            ]
          }
        },
        {
          "description": "Rejects invalid order contracts and insufficient share sells cleanly",
          "input": [
            {
              "cashBalance": 500
            },
            [
              {
                "symbol": "NVDA",
                "shares": 1
              }
            ],
            [
              {
                "id": "O1",
                "symbol": "NVDA",
                "side": "SELL",
                "qty": 5
              },
              {
                "id": "O2",
                "symbol": "",
                "side": "BUY",
                "qty": 1
              },
              {
                "id": "O3",
                "symbol": "NVDA",
                "side": "SELL",
                "qty": 1
              }
            ],
            {
              "NVDA": 200
            }
          ],
          "expected": {
            "cashBalance": 699.8,
            "holdingsValue": 0,
            "totalEquity": 699.8,
            "positions": [],
            "acceptedOrderIds": [
              "O3"
            ],
            "rejectedOrders": [
              {
                "id": "O1",
                "reason": "INSUFFICIENT_SHARES"
              },
              {
                "id": "O2",
                "reason": "INVALID_ORDER"
              }
            ]
          }
        },
        {
          "description": "Computes clean mark-to-market valuation when zero orders are submitted",
          "input": [
            {
              "cashBalance": 1000,
              "feeBps": 0
            },
            [
              {
                "symbol": "TSLA",
                "shares": 2
              },
              {
                "symbol": "AAPL",
                "shares": 4
              }
            ],
            [],
            {
              "AAPL": 150,
              "TSLA": 250
            }
          ],
          "expected": {
            "cashBalance": 1000,
            "holdingsValue": 1100,
            "totalEquity": 2100,
            "positions": [
              {
                "symbol": "AAPL",
                "shares": 4,
                "marketPrice": 150,
                "marketValue": 600
              },
              {
                "symbol": "TSLA",
                "shares": 2,
                "marketPrice": 250,
                "marketValue": 500
              }
            ],
            "acceptedOrderIds": [],
            "rejectedOrders": []
          }
        }
      ]
    }
  ]
};
})(window);
