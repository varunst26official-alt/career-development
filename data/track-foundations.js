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
      "problemStatement": "<p>Write <code>calculateOrderTotal(prices, applyTax)</code> using <code>const</code> and <code>let</code>.</p>\n      <ul>\n        <li>Declare <code>const TAX_RATE = 0.1</code> (10% tax) because the tax rate never changes.</li>\n        <li>Declare <code>let total = 0</code> as a running total, then loop through <code>prices</code> and add each price to <code>total</code>.</li>\n        <li>If <code>applyTax</code> is <code>true</code>, compute a block-scoped <code>const tax = total * TAX_RATE</code> inside the <code>if</code> block and add it to <code>total</code>.</li>\n        <li>Return the final <code>total</code> rounded to 2 decimal places using <code>Number(total.toFixed(2))</code>.</li>\n      </ul>",
      "functionName": "calculateOrderTotal",
      "starterCode": "/**\n * Calculates an order total using const for fixed values and let for the running sum.\n * @param {number[]} prices\n * @param {boolean} applyTax\n * @returns {number}\n */\nfunction calculateOrderTotal(prices, applyTax) {\n  // Implement here\n}",
      "referenceSolution": "function calculateOrderTotal(prices, applyTax) {\n  // Use const because TAX_RATE should never be reassigned\n  const TAX_RATE = 0.1;\n  // Use let because total changes as we add each item price\n  let total = 0;\n\n  // Add each price from the array to the running total\n  for (const price of prices) {\n    total += price;\n  }\n\n  // Only add tax inside this block when applyTax is true\n  if (applyTax) {\n    const tax = total * TAX_RATE;\n    total = total + tax;\n  }\n\n  // Round to 2 decimal places to avoid floating-point drift\n  return Number(total.toFixed(2));\n}",
      "hints": [
        "Use `const TAX_RATE = 0.1;` at the top and `let total = 0;` for the running sum.",
        "Loop with `for (const price of prices)` and add `total * TAX_RATE` only when `applyTax` is true."
      ],
      "tests": [
        {
          "description": "Sums prices and adds 10% tax when applyTax is true",
          "input": [
            [
              100,
              50
            ],
            true
          ],
          "expected": 165
        },
        {
          "description": "Returns untaxed sum when applyTax is false",
          "input": [
            [
              25.5,
              14.5
            ],
            false
          ],
          "expected": 40
        },
        {
          "description": "Returns 0 for an empty prices array",
          "input": [
            [],
            true
          ],
          "expected": 0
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
      "problemStatement": "<p>Write <code>formatOrderSummary(order)</code> using a JavaScript <strong>template literal</strong> (<code>`...`</code> with <code>${...}</code>).</p>\n      <p>Given <code>order = { customerName, symbol, shares, total }</code>, return the exact formatted string:</p>\n      <p><code>\"&lt;customerName&gt; bought &lt;shares&gt; shares of &lt;SYMBOL&gt; for $&lt;total with 2 decimals&gt;\"</code></p>\n      <p>Uppercase <code>symbol</code> and format <code>total</code> with <code>.toFixed(2)</code>.</p>",
      "functionName": "formatOrderSummary",
      "starterCode": "/**\n * Formats an order summary string using template literal interpolation.\n * @param {{customerName: string, symbol: string, shares: number, total: number}} order\n * @returns {string}\n */\nfunction formatOrderSummary(order) {\n  // Implement here\n}",
      "referenceSolution": "function formatOrderSummary(order) {\n  // Normalize ticker symbol to uppercase for consistent display\n  const ticker = order.symbol.toUpperCase();\n  // Format dollar total with exactly 2 decimal places\n  const amount = order.total.toFixed(2);\n\n  // Build the final sentence cleanly using template literal interpolation\n  return `${order.customerName} bought ${order.shares} shares of ${ticker} for $${amount}`;\n}",
      "hints": [
        "Use backticks (`...`) instead of quotes and wrap variables inside `${...}`.",
        "Call `order.symbol.toUpperCase()` and `order.total.toFixed(2)` before or inside the template literal."
      ],
      "tests": [
        {
          "description": "Formats standard order summary with uppercase ticker and 2 decimals",
          "input": [
            {
              "customerName": "Asha",
              "symbol": "aapl",
              "shares": 5,
              "total": 925
            }
          ],
          "expected": "Asha bought 5 shares of AAPL for $925.00"
        },
        {
          "description": "Preserves decimal cents accurately",
          "input": [
            {
              "customerName": "Liam",
              "symbol": "MSFT",
              "shares": 2,
              "total": 840.5
            }
          ],
          "expected": "Liam bought 2 shares of MSFT for $840.50"
        },
        {
          "description": "Handles single share order cleanly",
          "input": [
            {
              "customerName": "Maya",
              "symbol": "nvda",
              "shares": 1,
              "total": 120.75
            }
          ],
          "expected": "Maya bought 1 shares of NVDA for $120.75"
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
      "problemStatement": "<p>Write <code>applyDiscount(prices, discountPercent)</code> using an <strong>arrow function</strong>.</p>\n      <ul>\n        <li>Create an arrow function <code>const calcDiscount = (price) =&gt; ...</code> that reduces a price by <code>discountPercent</code>% and rounds to 2 decimals.</li>\n        <li>Use <code>prices.map(calcDiscount)</code> to return the new array of discounted prices.</li>\n      </ul>",
      "functionName": "applyDiscount",
      "starterCode": "/**\n * Applies a percentage discount to every price in the array using an arrow function.\n * @param {number[]} prices\n * @param {number} discountPercent\n * @returns {number[]}\n */\nfunction applyDiscount(prices, discountPercent) {\n  // Implement here\n}",
      "referenceSolution": "function applyDiscount(prices, discountPercent) {\n  // Calculate the remaining fraction (e.g., 20% off means pay 80% = 0.8)\n  const multiplier = 1 - discountPercent / 100;\n\n  // Arrow function transforms a single price and rounds to 2 decimal places\n  const calcDiscount = (price) => Number((price * multiplier).toFixed(2));\n\n  // Apply the arrow function to every price in the array\n  return prices.map(calcDiscount);\n}",
      "hints": [
        "A percentage discount multiplier is `1 - discountPercent / 100`.",
        "Pass your arrow function `(price) => Number((price * multiplier).toFixed(2))` into `prices.map(...)`."
      ],
      "tests": [
        {
          "description": "Applies a 20% discount to an array of prices",
          "input": [
            [
              100,
              50,
              25
            ],
            20
          ],
          "expected": [
            80,
            40,
            20
          ]
        },
        {
          "description": "Handles 0% discount without changing prices",
          "input": [
            [
              19.99,
              10
            ],
            0
          ],
          "expected": [
            19.99,
            10
          ]
        },
        {
          "description": "Rounds fractional discounted cents cleanly",
          "input": [
            [
              33.33,
              15
            ],
            10
          ],
          "expected": [
            30,
            13.5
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
      "problemStatement": "<p>Write <code>extractUserProfile(user)</code> using <strong>object destructuring with default values</strong>.</p>\n      <ul>\n        <li>Extract <code>name</code>, <code>role</code> (default <code>'STUDENT'</code>), and <code>city</code> (default <code>'Remote'</code>) from <code>user</code>.</li>\n        <li>If <code>name</code> is missing, default it to <code>'Guest'</code>.</li>\n        <li>Return <code>{ name, role, city }</code>.</li>\n      </ul>",
      "functionName": "extractUserProfile",
      "starterCode": "/**\n * Extracts name, role, and city from a user object with sensible defaults.\n * @param {{name?: string, role?: string, city?: string}} user\n * @returns {{ name: string, role: string, city: string }}\n */\nfunction extractUserProfile(user) {\n  // Implement here\n}",
      "referenceSolution": "function extractUserProfile(user) {\n  // Guard against null/undefined user, then destructure with default values\n  const {\n    name = 'Guest',\n    role = 'STUDENT',\n    city = 'Remote'\n  } = user || {};\n\n  // Return a clean object using ES6 shorthand property names\n  return { name, role, city };\n}",
      "hints": [
        "Use `const { name = 'Guest', role = 'STUDENT', city = 'Remote' } = user || {};`.",
        "Return `{ name, role, city }` directly using shorthand properties."
      ],
      "tests": [
        {
          "description": "Uses default role and city when omitted from user object",
          "input": [
            {
              "name": "Asha"
            }
          ],
          "expected": {
            "name": "Asha",
            "role": "STUDENT",
            "city": "Remote"
          }
        },
        {
          "description": "Preserves provided role and city values",
          "input": [
            {
              "name": "Liam",
              "role": "ADMIN",
              "city": "Austin"
            }
          ],
          "expected": {
            "name": "Liam",
            "role": "ADMIN",
            "city": "Austin"
          }
        },
        {
          "description": "Applies all defaults when an empty object is passed",
          "input": [
            {}
          ],
          "expected": {
            "name": "Guest",
            "role": "STUDENT",
            "city": "Remote"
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
      "problemStatement": "<p>Write <code>mergeConfig(defaultConfig, userConfig)</code> using the <strong>spread operator (<code>...</code>)</strong>.</p>\n      <ul>\n        <li>Combine <code>defaultConfig</code> and <code>userConfig</code> into a brand-new object where <code>userConfig</code> properties override <code>defaultConfig</code>.</li>\n        <li>Do <strong>not</strong> mutate either input object.</li>\n      </ul>",
      "functionName": "mergeConfig",
      "starterCode": "/**\n * Immutably merges defaultConfig and userConfig into a new object.\n * @param {Object} defaultConfig\n * @param {Object} userConfig\n * @returns {Object}\n */\nfunction mergeConfig(defaultConfig, userConfig) {\n  // Implement here\n}",
      "referenceSolution": "function mergeConfig(defaultConfig, userConfig) {\n  // Spread defaultConfig first, then spread userConfig so user keys override defaults\n  // Neither input object is mutated because {} creates a brand-new object\n  return {\n    ...(defaultConfig || {}),\n    ...(userConfig || {})\n  };\n}",
      "hints": [
        "Create a new object `{ ...defaultConfig, ...userConfig }` so later keys overwrite earlier keys.",
        "Fallback with `(userConfig || {})` in case an argument is missing or null."
      ],
      "tests": [
        {
          "description": "Overrides default values with userConfig without mutating defaults",
          "input": [
            {
              "theme": "light",
              "retries": 3
            },
            {
              "theme": "dark"
            }
          ],
          "expected": {
            "theme": "dark",
            "retries": 3
          }
        },
        {
          "description": "Adds new keys from userConfig alongside defaults",
          "input": [
            {
              "currency": "USD"
            },
            {
              "locale": "en-US"
            }
          ],
          "expected": {
            "currency": "USD",
            "locale": "en-US"
          }
        },
        {
          "description": "Returns a copy of defaultConfig when userConfig is empty",
          "input": [
            {
              "pageSize": 20,
              "sort": "asc"
            },
            {}
          ],
          "expected": {
            "pageSize": 20,
            "sort": "asc"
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
      "problemStatement": "<p>Write <code>addTaxToItems(items, taxRate)</code> using <code>.map()</code>.</p>\n      <ul>\n        <li>Each item in <code>items</code> has <code>{ name, price }</code>.</li>\n        <li>Transform each item into <code>{ name, priceWithTax }</code> where <code>priceWithTax</code> is <code>Number((item.price * (1 + taxRate)).toFixed(2))</code>.</li>\n      </ul>",
      "functionName": "addTaxToItems",
      "starterCode": "/**\n * Transforms an array of { name, price } items into { name, priceWithTax }.\n * @param {Array<{name: string, price: number}>} items\n * @param {number} taxRate\n * @returns {Array<{name: string, priceWithTax: number}>}\n */\nfunction addTaxToItems(items, taxRate) {\n  // Implement here\n}",
      "referenceSolution": "function addTaxToItems(items, taxRate) {\n  // Use .map() to create a new array without mutating the original items\n  return items.map((item) => {\n    // Compute price including tax and round to 2 decimals\n    const priceWithTax = Number((item.price * (1 + taxRate)).toFixed(2));\n    return {\n      name: item.name,\n      priceWithTax\n    };\n  });\n}",
      "hints": [
        "`.map()` takes a callback `(item) => ...` and returns an array of the exact same length.",
        "Inside the callback, return `{ name: item.name, priceWithTax: Number((item.price * (1 + taxRate)).toFixed(2)) }`."
      ],
      "tests": [
        {
          "description": "Adds 10% tax to each item cleanly",
          "input": [
            [
              {
                "name": "Book",
                "price": 20
              },
              {
                "name": "Pen",
                "price": 5
              }
            ],
            0.1
          ],
          "expected": [
            {
              "name": "Book",
              "priceWithTax": 22
            },
            {
              "name": "Pen",
              "priceWithTax": 5.5
            }
          ]
        },
        {
          "description": "Handles 0 tax rate",
          "input": [
            [
              {
                "name": "Desk",
                "price": 150
              }
            ],
            0
          ],
          "expected": [
            {
              "name": "Desk",
              "priceWithTax": 150
            }
          ]
        },
        {
          "description": "Returns empty array when items is empty",
          "input": [
            [],
            0.08
          ],
          "expected": []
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
      "problemStatement": "<p>Write <code>filterOpenOrders(orders, minAmount)</code> using <code>.filter()</code>.</p>\n      <ul>\n        <li>Keep only orders where <code>order.status === 'OPEN'</code> <strong>and</strong> <code>order.amount &gt;= minAmount</code>.</li>\n        <li>Return the filtered array without modifying the original <code>orders</code> array.</li>\n      </ul>",
      "functionName": "filterOpenOrders",
      "starterCode": "/**\n * Filters orders that are 'OPEN' and meet the minimum amount threshold.\n * @param {Array<{id: string, status: string, amount: number}>} orders\n * @param {number} minAmount\n * @returns {Array<{id: string, status: string, amount: number}>}\n */\nfunction filterOpenOrders(orders, minAmount) {\n  // Implement here\n}",
      "referenceSolution": "function filterOpenOrders(orders, minAmount) {\n  // .filter() keeps only items for which the callback returns true\n  return orders.filter((order) => {\n    // Must match both status 'OPEN' and minimum amount\n    return order.status === 'OPEN' && order.amount >= minAmount;\n  });\n}",
      "hints": [
        "Use `orders.filter((order) => ...)` and combine both checks with `&&`.",
        "Check `order.status === 'OPEN'` and `order.amount >= minAmount`."
      ],
      "tests": [
        {
          "description": "Keeps OPEN orders meeting minAmount and drops others",
          "input": [
            [
              {
                "id": "O1",
                "status": "OPEN",
                "amount": 500
              },
              {
                "id": "O2",
                "status": "CLOSED",
                "amount": 900
              },
              {
                "id": "O3",
                "status": "OPEN",
                "amount": 150
              }
            ],
            200
          ],
          "expected": [
            {
              "id": "O1",
              "status": "OPEN",
              "amount": 500
            }
          ]
        },
        {
          "description": "Includes orders exactly equal to minAmount",
          "input": [
            [
              {
                "id": "O1",
                "status": "OPEN",
                "amount": 100
              }
            ],
            100
          ],
          "expected": [
            {
              "id": "O1",
              "status": "OPEN",
              "amount": 100
            }
          ]
        },
        {
          "description": "Returns empty array when no orders match",
          "input": [
            [
              {
                "id": "O1",
                "status": "CANCELLED",
                "amount": 300
              }
            ],
            100
          ],
          "expected": []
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
      "problemStatement": "<p>Write <code>calculatePortfolioValue(holdings)</code> using <code>.reduce()</code>.</p>\n      <ul>\n        <li>Each holding has <code>{ symbol, qty, price }</code>.</li>\n        <li>Sum <code>qty * price</code> across all holdings starting from <code>0</code>.</li>\n        <li>Return the total value rounded to 2 decimal places.</li>\n      </ul>",
      "functionName": "calculatePortfolioValue",
      "starterCode": "/**\n * Sums the total market value (qty * price) of all portfolio holdings using .reduce().\n * @param {Array<{symbol: string, qty: number, price: number}>} holdings\n * @returns {number}\n */\nfunction calculatePortfolioValue(holdings) {\n  // Implement here\n}",
      "referenceSolution": "function calculatePortfolioValue(holdings) {\n  // Use .reduce() starting from 0 to accumulate qty * price across all holdings\n  const total = holdings.reduce((sum, item) => {\n    return sum + item.qty * item.price;\n  }, 0);\n\n  // Round to 2 decimal places for clean currency output\n  return Number(total.toFixed(2));\n}",
      "hints": [
        "Pass `0` as the second argument to `holdings.reduce((sum, item) => ..., 0)`.",
        "Add `item.qty * item.price` to `sum` in each step, then round with `Number(total.toFixed(2))`."
      ],
      "tests": [
        {
          "description": "Sums multiple holdings accurately",
          "input": [
            [
              {
                "symbol": "AAPL",
                "qty": 4,
                "price": 150
              },
              {
                "symbol": "MSFT",
                "qty": 2,
                "price": 400
              }
            ]
          ],
          "expected": 1400
        },
        {
          "description": "Handles fractional prices cleanly",
          "input": [
            [
              {
                "symbol": "NVDA",
                "qty": 3,
                "price": 120.25
              }
            ]
          ],
          "expected": 360.75
        },
        {
          "description": "Returns 0 for an empty holdings list",
          "input": [
            []
          ],
          "expected": 0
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
      "problemStatement": "<p>Write <code>multiplyWithClosure(factor, value)</code> to practice JavaScript <strong>closures</strong>.</p>\n      <ul>\n        <li>Inside <code>multiplyWithClosure</code>, define a helper <code>createMultiplier(f)</code> that returns a new function <code>(num) =&gt; f * num</code>.</li>\n        <li>Notice how the inner function remembers <code>f</code> even after <code>createMultiplier</code> finishes!</li>\n        <li>Create <code>const multiply = createMultiplier(factor)</code> and return <code>multiply(value)</code>.</li>\n      </ul>",
      "functionName": "multiplyWithClosure",
      "starterCode": "/**\n * Demonstrates a closure by creating a multiplier function and invoking it on value.\n * @param {number} factor\n * @param {number} value\n * @returns {number}\n */\nfunction multiplyWithClosure(factor, value) {\n  // Define createMultiplier(f) returning a closure, then call it with value\n}",
      "referenceSolution": "function multiplyWithClosure(factor, value) {\n  // Outer function captures parameter 'f' in its lexical closure scope\n  function createMultiplier(f) {\n    // Inner function remembers 'f' even after createMultiplier returns\n    return function (num) {\n      return f * num;\n    };\n  }\n\n  // Create a specialized multiplier function and invoke it with value\n  const multiply = createMultiplier(factor);\n  return multiply(value);\n}",
      "hints": [
        "Write `function createMultiplier(f) { return function(num) { return f * num; }; }`.",
        "Call `const multiply = createMultiplier(factor); return multiply(value);`."
      ],
      "tests": [
        {
          "description": "Multiplies positive numbers using the captured factor",
          "input": [
            3,
            12
          ],
          "expected": 36
        },
        {
          "description": "Handles zero factor cleanly",
          "input": [
            0,
            99
          ],
          "expected": 0
        },
        {
          "description": "Handles negative factor",
          "input": [
            -2,
            15
          ],
          "expected": -30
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
      "problemStatement": "<p>Write <code>safeParseJson(rawText)</code> using <code>try / catch</code> so malformed JSON never crashes your app.</p>\n      <ul>\n        <li>Inside <code>try</code>, call <code>JSON.parse(rawText)</code> and return <code>{ ok: true, data }</code>.</li>\n        <li>Inside <code>catch (err)</code>, return <code>{ ok: false, error: err.message }</code>.</li>\n      </ul>",
      "functionName": "safeParseJson",
      "starterCode": "/**\n * Safely parses a JSON string without throwing uncaught exceptions.\n * @param {string} rawText\n * @returns {{ ok: true, data: any } | { ok: false, error: string }}\n */\nfunction safeParseJson(rawText) {\n  // Implement here\n}",
      "referenceSolution": "function safeParseJson(rawText) {\n  // Try parsing the raw text; JSON.parse throws SyntaxError if invalid\n  try {\n    const data = JSON.parse(rawText);\n    return { ok: true, data };\n  } catch (err) {\n    // Catch any parse error and return a safe failure object\n    return { ok: false, error: err.message };\n  }\n}",
      "hints": [
        "Wrap `const data = JSON.parse(rawText);` inside a `try { ... } catch (err) { ... }` block.",
        "Return `{ ok: true, data }` on success and `{ ok: false, error: err.message }` in `catch`."
      ],
      "tests": [
        {
          "description": "Parses a valid JSON object string",
          "input": [
            "{\"symbol\":\"AAPL\",\"qty\":5}"
          ],
          "expected": {
            "ok": true,
            "data": {
              "symbol": "AAPL",
              "qty": 5
            }
          }
        },
        {
          "description": "Parses a valid JSON array string",
          "input": [
            "[10, 20, 30]"
          ],
          "expected": {
            "ok": true,
            "data": [
              10,
              20,
              30
            ]
          }
        },
        {
          "description": "Catches invalid empty JSON string and returns err.message",
          "input": [
            ""
          ],
          "expected": {
            "ok": false,
            "error": "Unexpected end of JSON input"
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
      "problemStatement": "<p>Write <code>summarizePromiseResults(results)</code> to inspect settled Promise outcome objects.</p>\n      <p>Each item in <code>results</code> looks like <code>{ name, status }</code> where <code>status</code> is <code>'fulfilled'</code> or <code>'rejected'</code>.</p>\n      <ul>\n        <li>Return <code>{ succeeded, failed }</code> where <code>succeeded</code> is an array of <code>name</code>s with <code>status === 'fulfilled'</code>, and <code>failed</code> is an array of <code>name</code>s with <code>status === 'rejected'</code>.</li>\n      </ul>",
      "functionName": "summarizePromiseResults",
      "starterCode": "/**\n * Separates settled Promise result objects into succeeded and failed task names.\n * @param {Array<{name: string, status: 'fulfilled'|'rejected'}>} results\n * @returns {{ succeeded: string[], failed: string[] }}\n */\nfunction summarizePromiseResults(results) {\n  // Implement here\n}",
      "referenceSolution": "function summarizePromiseResults(results) {\n  const succeeded = [];\n  const failed = [];\n\n  // Sort each settled task name into succeeded or failed based on its status\n  for (const item of results) {\n    if (item.status === 'fulfilled') {\n      succeeded.push(item.name);\n    } else if (item.status === 'rejected') {\n      failed.push(item.name);\n    }\n  }\n\n  return { succeeded, failed };\n}",
      "hints": [
        "Initialize two empty arrays: `succeeded = []` and `failed = []`.",
        "Loop over `results` and push `item.name` based on `item.status === 'fulfilled'` vs `'rejected'`."
      ],
      "tests": [
        {
          "description": "Separates fulfilled and rejected task names",
          "input": [
            [
              {
                "name": "auth",
                "status": "fulfilled"
              },
              {
                "name": "quotes",
                "status": "rejected"
              },
              {
                "name": "orders",
                "status": "fulfilled"
              }
            ]
          ],
          "expected": {
            "succeeded": [
              "auth",
              "orders"
            ],
            "failed": [
              "quotes"
            ]
          }
        },
        {
          "description": "Handles all fulfilled results",
          "input": [
            [
              {
                "name": "db",
                "status": "fulfilled"
              }
            ]
          ],
          "expected": {
            "succeeded": [
              "db"
            ],
            "failed": []
          }
        },
        {
          "description": "Handles empty results array",
          "input": [
            []
          ],
          "expected": {
            "succeeded": [],
            "failed": []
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
      "problemStatement": "<p>Write <code>compareAsyncTiming(durationsMs)</code> to compare sequential <code>await</code> vs. parallel <code>Promise.all</code> timing.</p>\n      <ul>\n        <li><code>sequentialMs</code>: sum of all task durations in <code>durationsMs</code>.</li>\n        <li><code>parallelMs</code>: the longest single duration (or <code>0</code> if the array is empty).</li>\n        <li><code>savedMs</code>: <code>sequentialMs - parallelMs</code>.</li>\n        <li>Return <code>{ sequentialMs, parallelMs, savedMs }</code>.</li>\n      </ul>",
      "functionName": "compareAsyncTiming",
      "starterCode": "/**\n * Computes sequential vs. parallel total execution time in milliseconds.\n * @param {number[]} durationsMs\n * @returns {{ sequentialMs: number, parallelMs: number, savedMs: number }}\n */\nfunction compareAsyncTiming(durationsMs) {\n  // Implement here\n}",
      "referenceSolution": "function compareAsyncTiming(durationsMs) {\n  // Sequential awaits run one after another, so times add up\n  const sequentialMs = durationsMs.reduce((sum, ms) => sum + ms, 0);\n  // Parallel Promise.all waits only for the slowest task\n  const parallelMs = durationsMs.length > 0 ? Math.max(...durationsMs) : 0;\n\n  return {\n    sequentialMs,\n    parallelMs,\n    savedMs: sequentialMs - parallelMs\n  };\n}",
      "hints": [
        "Sum durations with `.reduce((sum, ms) => sum + ms, 0)`.",
        "Use `Math.max(...durationsMs)` when the array is non-empty, or `0` when empty."
      ],
      "tests": [
        {
          "description": "Compares sequential sum against parallel max duration",
          "input": [
            [
              100,
              250,
              150
            ]
          ],
          "expected": {
            "sequentialMs": 500,
            "parallelMs": 250,
            "savedMs": 250
          }
        },
        {
          "description": "Single task saves 0 ms",
          "input": [
            [
              120
            ]
          ],
          "expected": {
            "sequentialMs": 120,
            "parallelMs": 120,
            "savedMs": 0
          }
        },
        {
          "description": "Empty task array returns all zeros",
          "input": [
            []
          ],
          "expected": {
            "sequentialMs": 0,
            "parallelMs": 0,
            "savedMs": 0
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
      "problemStatement": "<p>Write <code>collectHealthyQuotes(feedResults)</code> to model <code>Promise.allSettled</code> batch resilience.</p>\n      <p>Each entry in <code>feedResults</code> is <code>{ exchange, ok, price }</code>.</p>\n      <ul>\n        <li>Return <code>{ healthyPrices, failedExchanges }</code> where:\n          <ul>\n            <li><code>healthyPrices</code> contains <code>{ exchange, price }</code> for every entry with <code>ok === true</code>.</li>\n            <li><code>failedExchanges</code> contains the <code>exchange</code> string for every entry with <code>ok === false</code>.</li>\n          </ul>\n        </li>\n      </ul>",
      "functionName": "collectHealthyQuotes",
      "starterCode": "/**\n * Keeps healthy exchange prices and lists failed exchanges without crashing the whole batch.\n * @param {Array<{exchange: string, ok: boolean, price?: number}>} feedResults\n * @returns {{ healthyPrices: Array<{exchange: string, price: number}>, failedExchanges: string[] }}\n */\nfunction collectHealthyQuotes(feedResults) {\n  // Implement here\n}",
      "referenceSolution": "function collectHealthyQuotes(feedResults) {\n  const healthyPrices = [];\n  const failedExchanges = [];\n\n  // Process every exchange result independently so one failure never drops the rest\n  for (const feed of feedResults) {\n    if (feed.ok) {\n      healthyPrices.push({ exchange: feed.exchange, price: feed.price });\n    } else {\n      failedExchanges.push(feed.exchange);\n    }\n  }\n\n  return { healthyPrices, failedExchanges };\n}",
      "hints": [
        "Loop through `feedResults` and check `if (feed.ok)`.",
        "Push `{ exchange: feed.exchange, price: feed.price }` to `healthyPrices`, or `feed.exchange` to `failedExchanges`."
      ],
      "tests": [
        {
          "description": "Preserves healthy quotes even when one exchange fails",
          "input": [
            [
              {
                "exchange": "NYSE",
                "ok": true,
                "price": 185
              },
              {
                "exchange": "LSE",
                "ok": false
              },
              {
                "exchange": "NASDAQ",
                "ok": true,
                "price": 186
              }
            ]
          ],
          "expected": {
            "healthyPrices": [
              {
                "exchange": "NYSE",
                "price": 185
              },
              {
                "exchange": "NASDAQ",
                "price": 186
              }
            ],
            "failedExchanges": [
              "LSE"
            ]
          }
        },
        {
          "description": "Handles all healthy feeds",
          "input": [
            [
              {
                "exchange": "NYSE",
                "ok": true,
                "price": 100
              }
            ]
          ],
          "expected": {
            "healthyPrices": [
              {
                "exchange": "NYSE",
                "price": 100
              }
            ],
            "failedExchanges": []
          }
        },
        {
          "description": "Handles all failed feeds",
          "input": [
            [
              {
                "exchange": "LSE",
                "ok": false
              }
            ]
          ],
          "expected": {
            "healthyPrices": [],
            "failedExchanges": [
              "LSE"
            ]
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
      "problemStatement": "<p>Write <code>validateUserContract(user)</code> to enforce a TypeScript-style runtime contract: <code>{ name: string, age: number, isActive: boolean }</code>.</p>\n      <ul>\n        <li>Check <code>typeof user.name === 'string' &amp;&amp; user.name.trim().length &gt; 0</code> (else push <code>'name'</code> to <code>errors</code>).</li>\n        <li>Check <code>typeof user.age === 'number' &amp;&amp; Number.isFinite(user.age) &amp;&amp; user.age &gt; 0</code> (else push <code>'age'</code>).</li>\n        <li>Check <code>typeof user.isActive === 'boolean'</code> (else push <code>'isActive'</code>).</li>\n        <li>Return <code>{ valid: errors.length === 0, errors }</code>.</li>\n      </ul>",
      "functionName": "validateUserContract",
      "starterCode": "/**\n * Validates that a user object matches the { name, age, isActive } structural contract.\n * @param {Object} user\n * @returns {{ valid: boolean, errors: string[] }}\n */\nfunction validateUserContract(user) {\n  // Implement here\n}",
      "referenceSolution": "function validateUserContract(user) {\n  const errors = [];\n  const data = user || {};\n\n  // Validate required string field\n  if (typeof data.name !== 'string' || data.name.trim().length === 0) {\n    errors.push('name');\n  }\n  // Validate positive finite number field\n  if (typeof data.age !== 'number' || !Number.isFinite(data.age) || data.age <= 0) {\n    errors.push('age');\n  }\n  // Validate boolean flag field\n  if (typeof data.isActive !== 'boolean') {\n    errors.push('isActive');\n  }\n\n  return { valid: errors.length === 0, errors };\n}",
      "hints": [
        "Check each field type with `typeof` and push the field name into `errors` if invalid.",
        "Return `{ valid: errors.length === 0, errors }`."
      ],
      "tests": [
        {
          "description": "Accepts a valid user contract",
          "input": [
            {
              "name": "Asha",
              "age": 28,
              "isActive": true
            }
          ],
          "expected": {
            "valid": true,
            "errors": []
          }
        },
        {
          "description": "Reports invalid age and isActive fields",
          "input": [
            {
              "name": "Liam",
              "age": -5,
              "isActive": "yes"
            }
          ],
          "expected": {
            "valid": false,
            "errors": [
              "age",
              "isActive"
            ]
          }
        },
        {
          "description": "Reports all three fields when empty object is passed",
          "input": [
            {}
          ],
          "expected": {
            "valid": false,
            "errors": [
              "name",
              "age",
              "isActive"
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
      "problemStatement": "<p>Write <code>getOrderStatusLabel(event)</code> using a <code>switch</code> statement on a discriminated union <code>event.type</code>.</p>\n      <ul>\n        <li><code>'CREATED'</code> -&gt; <code>\"Pending: &lt;qty&gt; &lt;symbol&gt;\"</code></li>\n        <li><code>'FILLED'</code> -&gt; <code>\"Completed: &lt;qty&gt; &lt;symbol&gt;\"</code></li>\n        <li><code>'CANCELLED'</code> -&gt; <code>\"Cancelled: &lt;symbol&gt;\"</code></li>\n        <li>Any other <code>type</code> -&gt; <code>\"Unknown event\"</code></li>\n      </ul>",
      "functionName": "getOrderStatusLabel",
      "starterCode": "/**\n * Formats an order event label by switching on its discriminated type field.\n * @param {{type: string, symbol?: string, qty?: number}} event\n * @returns {string}\n */\nfunction getOrderStatusLabel(event) {\n  // Implement here\n}",
      "referenceSolution": "function getOrderStatusLabel(event) {\n  // Branch cleanly on the discriminated 'type' property\n  switch (event.type) {\n    case 'CREATED':\n      return `Pending: ${event.qty} ${event.symbol}`;\n    case 'FILLED':\n      return `Completed: ${event.qty} ${event.symbol}`;\n    case 'CANCELLED':\n      return `Cancelled: ${event.symbol}`;\n    default:\n      // Fallback for any unexpected event type\n      return 'Unknown event';\n  }\n}",
      "hints": [
        "Use `switch (event.type)` with `case 'CREATED'`, `case 'FILLED'`, `case 'CANCELLED'`, and `default`.",
        "Use template literals like `` `Pending: ${event.qty} ${event.symbol}` ``."
      ],
      "tests": [
        {
          "description": "Formats CREATED event",
          "input": [
            {
              "type": "CREATED",
              "symbol": "AAPL",
              "qty": 10
            }
          ],
          "expected": "Pending: 10 AAPL"
        },
        {
          "description": "Formats CANCELLED event",
          "input": [
            {
              "type": "CANCELLED",
              "symbol": "TSLA"
            }
          ],
          "expected": "Cancelled: TSLA"
        },
        {
          "description": "Handles unknown event type via default branch",
          "input": [
            {
              "type": "EXPIRED",
              "symbol": "MSFT"
            }
          ],
          "expected": "Unknown event"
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
      "problemStatement": "<p>Write <code>createPageResponse(items, page, pageSize)</code> to wrap any array into a reusable paginated response envelope.</p>\n      <ul>\n        <li>Compute <code>start = (page - 1) * pageSize</code> and slice <code>items.slice(start, start + pageSize)</code>.</li>\n        <li>Compute <code>hasMore = start + pageSize &lt; items.length</code>.</li>\n        <li>Return <code>{ items: pageItems, page, totalItems: items.length, hasMore }</code>.</li>\n      </ul>",
      "functionName": "createPageResponse",
      "starterCode": "/**\n * Wraps a slice of any item array into a standard paginated response object.\n * @param {Array<any>} items\n * @param {number} page\n * @param {number} pageSize\n * @returns {{ items: Array<any>, page: number, totalItems: number, hasMore: boolean }}\n */\nfunction createPageResponse(items, page, pageSize) {\n  // Implement here\n}",
      "referenceSolution": "function createPageResponse(items, page, pageSize) {\n  // Convert 1-based page number into a 0-based array start index\n  const start = (page - 1) * pageSize;\n  // Extract only the items for the requested page\n  const pageItems = items.slice(start, start + pageSize);\n  // Check whether more items remain after this page\n  const hasMore = start + pageSize < items.length;\n\n  return {\n    items: pageItems,\n    page,\n    totalItems: items.length,\n    hasMore\n  };\n}",
      "hints": [
        "Calculate `const start = (page - 1) * pageSize;` and use `items.slice(start, start + pageSize)`.",
        "`hasMore` is `true` when `start + pageSize < items.length`."
      ],
      "tests": [
        {
          "description": "Returns page 1 with hasMore true",
          "input": [
            [
              "a",
              "b",
              "c",
              "d",
              "e"
            ],
            1,
            2
          ],
          "expected": {
            "items": [
              "a",
              "b"
            ],
            "page": 1,
            "totalItems": 5,
            "hasMore": true
          }
        },
        {
          "description": "Returns final partial page with hasMore false",
          "input": [
            [
              "a",
              "b",
              "c",
              "d",
              "e"
            ],
            3,
            2
          ],
          "expected": {
            "items": [
              "e"
            ],
            "page": 3,
            "totalItems": 5,
            "hasMore": false
          }
        },
        {
          "description": "Handles empty items array",
          "input": [
            [],
            1,
            5
          ],
          "expected": {
            "items": [],
            "page": 1,
            "totalItems": 0,
            "hasMore": false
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
      "problemStatement": "<p>Write <code>indexProductsById(products)</code> to build an O(1) lookup dictionary (<code>Record&lt;string, Product&gt;</code>).</p>\n      <ul>\n        <li>Given an array of product objects <code>{ id, name, price }</code>, return a plain object mapping each <code>product.id</code> to that product object.</li>\n      </ul>",
      "functionName": "indexProductsById",
      "starterCode": "/**\n * Indexes an array of products into a dictionary keyed by product.id for O(1) lookup.\n * @param {Array<{id: string, name: string, price: number}>} products\n * @returns {Object<string, {id: string, name: string, price: number}>}\n */\nfunction indexProductsById(products) {\n  // Implement here\n}",
      "referenceSolution": "function indexProductsById(products) {\n  // Start with an empty lookup object\n  const lookup = {};\n\n  // Store each product under its unique id key for instant O(1) access\n  for (const product of products) {\n    lookup[product.id] = product;\n  }\n\n  return lookup;\n}",
      "hints": [
        "Create `const lookup = {};` and loop through `products`.",
        "Assign `lookup[product.id] = product;` for each item."
      ],
      "tests": [
        {
          "description": "Indexes products by their id key",
          "input": [
            [
              {
                "id": "P1",
                "name": "Mouse",
                "price": 25
              },
              {
                "id": "P2",
                "name": "Keyboard",
                "price": 75
              }
            ]
          ],
          "expected": {
            "P1": {
              "id": "P1",
              "name": "Mouse",
              "price": 25
            },
            "P2": {
              "id": "P2",
              "name": "Keyboard",
              "price": 75
            }
          }
        },
        {
          "description": "Handles single product",
          "input": [
            [
              {
                "id": "P9",
                "name": "Monitor",
                "price": 300
              }
            ]
          ],
          "expected": {
            "P9": {
              "id": "P9",
              "name": "Monitor",
              "price": 300
            }
          }
        },
        {
          "description": "Returns empty object for empty array",
          "input": [
            []
          ],
          "expected": {}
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
      "problemStatement": "<p>Write <code>addTagImmutably(post, newTag)</code> to add a tag without mutating <code>post</code> or <code>post.tags</code>.</p>\n      <ul>\n        <li>If <code>post.tags</code> already includes <code>newTag</code>, return a shallow copy of <code>post</code> with a copied <code>tags</code> array.</li>\n        <li>Otherwise, return a new object with <code>tags: [...post.tags, newTag]</code>.</li>\n      </ul>",
      "functionName": "addTagImmutably",
      "starterCode": "/**\n * Returns a new post object with newTag added (if not already present) without mutating inputs.\n * @param {{id: number, title: string, tags: string[]}} post\n * @param {string} newTag\n * @returns {{id: number, title: string, tags: string[]}}\n */\nfunction addTagImmutably(post, newTag) {\n  // Implement here\n}",
      "referenceSolution": "function addTagImmutably(post, newTag) {\n  // Check whether the tag is already in the array\n  const alreadyExists = post.tags.includes(newTag);\n  // Build a fresh tags array instead of calling post.tags.push()\n  const updatedTags = alreadyExists ? [...post.tags] : [...post.tags, newTag];\n\n  // Return a brand-new post object preserving all other fields\n  return {\n    ...post,\n    tags: updatedTags\n  };\n}",
      "hints": [
        "Never call `post.tags.push(newTag)` because that mutates the original array!",
        "Use `[...post.tags, newTag]` inside `{ ...post, tags: ... }`."
      ],
      "tests": [
        {
          "description": "Appends a new tag immutably",
          "input": [
            {
              "id": 1,
              "title": "Intro",
              "tags": [
                "js"
              ]
            },
            "es6"
          ],
          "expected": {
            "id": 1,
            "title": "Intro",
            "tags": [
              "js",
              "es6"
            ]
          }
        },
        {
          "description": "Does not duplicate an existing tag",
          "input": [
            {
              "id": 2,
              "title": "Guide",
              "tags": [
                "sql",
                "db"
              ]
            },
            "sql"
          ],
          "expected": {
            "id": 2,
            "title": "Guide",
            "tags": [
              "sql",
              "db"
            ]
          }
        },
        {
          "description": "Works when initial tags array is empty",
          "input": [
            {
              "id": 3,
              "title": "New",
              "tags": []
            },
            "react"
          ],
          "expected": {
            "id": 3,
            "title": "New",
            "tags": [
              "react"
            ]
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
      "problemStatement": "<p>Write a pure function <code>calculateTradeFee(amount, feePercent)</code> with zero side effects.</p>\n      <ul>\n        <li>Compute <code>fee = Number((amount * (feePercent / 100)).toFixed(2))</code>.</li>\n        <li>Compute <code>netAmount = Number((amount - fee).toFixed(2))</code>.</li>\n        <li>Return <code>{ amount, fee, netAmount }</code>.</li>\n      </ul>",
      "functionName": "calculateTradeFee",
      "starterCode": "/**\n * Purely calculates the trading fee and net amount after fee.\n * @param {number} amount\n * @param {number} feePercent\n * @returns {{ amount: number, fee: number, netAmount: number }}\n */\nfunction calculateTradeFee(amount, feePercent) {\n  // Implement here\n}",
      "referenceSolution": "function calculateTradeFee(amount, feePercent) {\n  // Calculate fee from percentage and round to 2 decimal places\n  const fee = Number((amount * (feePercent / 100)).toFixed(2));\n  // Subtract fee from gross amount to get the net value\n  const netAmount = Number((amount - fee).toFixed(2));\n\n  // Pure functions always return the same output for the same inputs\n  return { amount, fee, netAmount };\n}",
      "hints": [
        "Multiply `amount * (feePercent / 100)` and round with `Number(...toFixed(2))`.",
        "Subtract `fee` from `amount` and round `netAmount` as well."
      ],
      "tests": [
        {
          "description": "Computes 1% fee on $1000",
          "input": [
            1000,
            1
          ],
          "expected": {
            "amount": 1000,
            "fee": 10,
            "netAmount": 990
          }
        },
        {
          "description": "Computes 0.25% fee with clean rounding",
          "input": [
            500,
            0.25
          ],
          "expected": {
            "amount": 500,
            "fee": 1.25,
            "netAmount": 498.75
          }
        },
        {
          "description": "Handles 0% fee cleanly",
          "input": [
            250,
            0
          ],
          "expected": {
            "amount": 250,
            "fee": 0,
            "netAmount": 250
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
      "problemStatement": "<p>Write <code>getUserTheme(user)</code> using <strong>optional chaining (<code>?.</code>)</strong> and <strong>nullish coalescing (<code>??</code>)</strong>.</p>\n      <ul>\n        <li>Read <code>theme = user?.settings?.theme ?? 'light'</code>.</li>\n        <li>Read <code>itemsPerPage = user?.settings?.itemsPerPage ?? 20</code> (note: <code>0</code> must stay <code>0</code>, not fall back to <code>20</code>!).</li>\n        <li>Return <code>{ theme, itemsPerPage }</code>.</li>\n      </ul>",
      "functionName": "getUserTheme",
      "starterCode": "/**\n * Safely reads nested user settings using optional chaining (?.) and nullish coalescing (??).\n * @param {Object|null} user\n * @returns {{ theme: string, itemsPerPage: number }}\n */\nfunction getUserTheme(user) {\n  // Implement here\n}",
      "referenceSolution": "function getUserTheme(user) {\n  // ?. safely stops and returns undefined if user or settings is null/undefined\n  // ?? only falls back when the left side is null or undefined (preserving 0!)\n  const theme = user?.settings?.theme ?? 'light';\n  const itemsPerPage = user?.settings?.itemsPerPage ?? 20;\n\n  return { theme, itemsPerPage };\n}",
      "hints": [
        "Chain `user?.settings?.theme` and `user?.settings?.itemsPerPage` with `??`.",
        "Use `??` instead of `||` so that `itemsPerPage: 0` is preserved instead of replaced with `20`."
      ],
      "tests": [
        {
          "description": "Reads nested settings when present",
          "input": [
            {
              "settings": {
                "theme": "dark",
                "itemsPerPage": 50
              }
            }
          ],
          "expected": {
            "theme": "dark",
            "itemsPerPage": 50
          }
        },
        {
          "description": "Preserves 0 for itemsPerPage instead of treating it as falsy",
          "input": [
            {
              "settings": {
                "itemsPerPage": 0
              }
            }
          ],
          "expected": {
            "theme": "light",
            "itemsPerPage": 0
          }
        },
        {
          "description": "Falls back safely when user is null",
          "input": [
            null
          ],
          "expected": {
            "theme": "light",
            "itemsPerPage": 20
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
      "problemStatement": "<p>Write <code>buildAccessibleImageTag(src, alt, fallbackAlt)</code> to generate an accessible HTML5 <code>&lt;img&gt;</code> tag string.</p>\n      <ul>\n        <li>Trim <code>alt</code> (if provided). If it is empty, use trimmed <code>fallbackAlt</code>, or <code>'Image'</code> if both are empty.</li>\n        <li>Return <code>`&lt;img src=\"${src}\" alt=\"${safeAlt}\" /&gt;`</code>.</li>\n      </ul>",
      "functionName": "buildAccessibleImageTag",
      "starterCode": "/**\n * Builds an HTML <img> tag string with a guaranteed non-empty alt attribute for accessibility.\n * @param {string} src\n * @param {string} alt\n * @param {string} fallbackAlt\n * @returns {string}\n */\nfunction buildAccessibleImageTag(src, alt, fallbackAlt) {\n  // Implement here\n}",
      "referenceSolution": "function buildAccessibleImageTag(src, alt, fallbackAlt) {\n  // Trim whitespace from primary and fallback alt text\n  const primary = (alt || '').trim();\n  const fallback = (fallbackAlt || '').trim();\n  // Choose primary alt if non-empty, otherwise fallback, otherwise 'Image'\n  const safeAlt = primary || fallback || 'Image';\n\n  // Return the accessible HTML img element string\n  return `<img src=\"${src}\" alt=\"${safeAlt}\" />`;\n}",
      "hints": [
        "Trim both `alt` and `fallbackAlt` safely using `(alt || '').trim()`.",
        "Use `primary || fallback || 'Image'` and interpolate into `<img src=\"...\" alt=\"...\" />`."
      ],
      "tests": [
        {
          "description": "Uses primary alt when provided",
          "input": [
            "/logo.png",
            "NexusTrade Logo",
            "Brand"
          ],
          "expected": "<img src=\"/logo.png\" alt=\"NexusTrade Logo\" />"
        },
        {
          "description": "Falls back to fallbackAlt when alt is blank",
          "input": [
            "/chart.png",
            "   ",
            "Portfolio Chart"
          ],
          "expected": "<img src=\"/chart.png\" alt=\"Portfolio Chart\" />"
        },
        {
          "description": "Defaults to Image when both alt texts are empty",
          "input": [
            "/icon.png",
            "",
            ""
          ],
          "expected": "<img src=\"/icon.png\" alt=\"Image\" />"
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
      "problemStatement": "<p>Write <code>buildCssClassList(baseClass, flags)</code> to conditionally assemble CSS classes (like DOM <code>classList</code> toggles).</p>\n      <ul>\n        <li>Start an array with <code>baseClass</code> (if non-empty).</li>\n        <li>For every key in <code>flags</code>, include the key if its value is truthy.</li>\n        <li>Join all classes with a single space <code>' '</code>.</li>\n      </ul>",
      "functionName": "buildCssClassList",
      "starterCode": "/**\n * Builds a space-separated CSS class string from a baseClass and conditional flag object.\n * @param {string} baseClass\n * @param {Object<string, boolean>} flags\n * @returns {string}\n */\nfunction buildCssClassList(baseClass, flags) {\n  // Implement here\n}",
      "referenceSolution": "function buildCssClassList(baseClass, flags) {\n  // Start with the base class if provided\n  const classes = baseClass ? [baseClass] : [];\n\n  // Add each flag name whose boolean value is true\n  for (const [className, isEnabled] of Object.entries(flags || {})) {\n    if (isEnabled) {\n      classes.push(className);\n    }\n  }\n\n  // Join all active classes with a single space\n  return classes.join(' ');\n}",
      "hints": [
        "Initialize `const classes = baseClass ? [baseClass] : [];`.",
        "Loop with `Object.entries(flags || {})` and push `className` when `isEnabled` is truthy."
      ],
      "tests": [
        {
          "description": "Includes only truthy flag classes after baseClass",
          "input": [
            "btn",
            {
              "active": true,
              "disabled": false,
              "primary": true
            }
          ],
          "expected": "btn active primary"
        },
        {
          "description": "Returns just baseClass when all flags are false",
          "input": [
            "card",
            {
              "highlighted": false
            }
          ],
          "expected": "card"
        },
        {
          "description": "Handles empty flags object",
          "input": [
            "badge",
            {}
          ],
          "expected": "badge"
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
      "problemStatement": "<p>Write <code>findDelegatedTarget(ancestorChain, matchClass)</code> to simulate DOM event delegation (<code>event.target.closest('.class')</code>).</p>\n      <p><code>ancestorChain</code> is ordered from the clicked element up to the parent container: <code>[{ id, classes }]</code>.</p>\n      <ul>\n        <li>Return the <code>id</code> of the <strong>first</strong> element whose <code>classes</code> array includes <code>matchClass</code>, or <code>null</code> if none match.</li>\n      </ul>",
      "functionName": "findDelegatedTarget",
      "starterCode": "/**\n * Walks up an element ancestor chain (closest-first) and returns the first id matching matchClass.\n * @param {Array<{id: string, classes: string[]}>} ancestorChain\n * @param {string} matchClass\n * @returns {string|null}\n */\nfunction findDelegatedTarget(ancestorChain, matchClass) {\n  // Implement here\n}",
      "referenceSolution": "function findDelegatedTarget(ancestorChain, matchClass) {\n  // Walk from clicked element upward (just like DOM .closest())\n  for (const el of ancestorChain) {\n    if (el.classes.includes(matchClass)) {\n      // Return the first matching element's id immediately\n      return el.id;\n    }\n  }\n\n  // Return null if the event bubbled past without a match\n  return null;\n}",
      "hints": [
        "Use a `for (const el of ancestorChain)` loop or `.find(...)`.",
        "Check `el.classes.includes(matchClass)` and return `el.id`, or `null` at the end."
      ],
      "tests": [
        {
          "description": "Matches parent button when inner icon span is clicked",
          "input": [
            [
              {
                "id": "icon-1",
                "classes": [
                  "icon"
                ]
              },
              {
                "id": "btn-buy",
                "classes": [
                  "btn",
                  "buy"
                ]
              },
              {
                "id": "toolbar",
                "classes": [
                  "bar"
                ]
              }
            ],
            "btn"
          ],
          "expected": "btn-buy"
        },
        {
          "description": "Matches element directly if it already has matchClass",
          "input": [
            [
              {
                "id": "btn-sell",
                "classes": [
                  "btn"
                ]
              }
            ],
            "btn"
          ],
          "expected": "btn-sell"
        },
        {
          "description": "Returns null when no ancestor has matchClass",
          "input": [
            [
              {
                "id": "text",
                "classes": [
                  "label"
                ]
              },
              {
                "id": "box",
                "classes": [
                  "card"
                ]
              }
            ],
            "btn"
          ],
          "expected": null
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
      "problemStatement": "<p>Write <code>validateSignupInput(form)</code> to validate signup form inputs.</p>\n      <p>Given <code>form = { email, password, minLength }</code> (default <code>minLength</code> to <code>8</code> if omitted):</p>\n      <ul>\n        <li><code>emailError</code>: <code>null</code> if <code>email</code> includes <code>'@'</code> and <code>'.'</code>, else <code>'Invalid email'</code>.</li>\n        <li><code>passwordError</code>: <code>null</code> if <code>password.length &gt;= minLength</code>, else <code>'Password too short'</code>.</li>\n        <li>Return <code>{ isValid: !emailError &amp;&amp; !passwordError, emailError, passwordError }</code>.</li>\n      </ul>",
      "functionName": "validateSignupInput",
      "starterCode": "/**\n * Validates signup email and password constraints and returns field-level error messages.\n * @param {{email: string, password: string, minLength?: number}} form\n * @returns {{ isValid: boolean, emailError: string|null, passwordError: string|null }}\n */\nfunction validateSignupInput(form) {\n  // Implement here\n}",
      "referenceSolution": "function validateSignupInput(form) {\n  const minLength = form.minLength ?? 8;\n  const email = form.email || '';\n  const password = form.password || '';\n\n  // Check basic email format and minimum password length\n  const emailError = email.includes('@') && email.includes('.') ? null : 'Invalid email';\n  const passwordError = password.length >= minLength ? null : 'Password too short';\n\n  return {\n    isValid: !emailError && !passwordError,\n    emailError,\n    passwordError\n  };\n}",
      "hints": [
        "Default `minLength` with `form.minLength ?? 8`.",
        "Set each error to `null` when valid, or the exact string message when invalid."
      ],
      "tests": [
        {
          "description": "Accepts valid email and password",
          "input": [
            {
              "email": "asha@example.com",
              "password": "secretpassword"
            }
          ],
          "expected": {
            "isValid": true,
            "emailError": null,
            "passwordError": null
          }
        },
        {
          "description": "Reports invalid email and short password",
          "input": [
            {
              "email": "asha",
              "password": "123"
            }
          ],
          "expected": {
            "isValid": false,
            "emailError": "Invalid email",
            "passwordError": "Password too short"
          }
        },
        {
          "description": "Respects custom minLength",
          "input": [
            {
              "email": "liam@site.io",
              "password": "abcde",
              "minLength": 5
            }
          ],
          "expected": {
            "isValid": true,
            "emailError": null,
            "passwordError": null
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
      "problemStatement": "<p>Write <code>calculateFlexRowWidth(itemWidths, gap)</code> to calculate total horizontal space used by a Flexbox row.</p>\n      <ul>\n        <li>If <code>itemWidths</code> is empty, return <code>0</code>.</li>\n        <li>Otherwise, sum all widths in <code>itemWidths</code> and add <code>gap * (itemWidths.length - 1)</code> (gaps appear only <em>between</em> items).</li>\n      </ul>",
      "functionName": "calculateFlexRowWidth",
      "starterCode": "/**\n * Calculates the total width of a flex row including gaps between items.\n * @param {number[]} itemWidths\n * @param {number} gap\n * @returns {number}\n */\nfunction calculateFlexRowWidth(itemWidths, gap) {\n  // Implement here\n}",
      "referenceSolution": "function calculateFlexRowWidth(itemWidths, gap) {\n  // Empty row takes zero width and has zero gaps\n  if (itemWidths.length === 0) {\n    return 0;\n  }\n\n  // Sum the widths of all flex items\n  const itemsTotal = itemWidths.reduce((sum, w) => sum + w, 0);\n  // N items have (N - 1) gaps between them\n  const gapsTotal = gap * (itemWidths.length - 1);\n\n  return itemsTotal + gapsTotal;\n}",
      "hints": [
        "Return `0` early if `itemWidths.length === 0`.",
        "For `N` items, there are `N - 1` gaps between them."
      ],
      "tests": [
        {
          "description": "Calculates total width of 3 items with 2 gaps",
          "input": [
            [
              100,
              150,
              100
            ],
            10
          ],
          "expected": 370
        },
        {
          "description": "Single item has zero gaps",
          "input": [
            [
              200
            ],
            16
          ],
          "expected": 200
        },
        {
          "description": "Empty array returns 0",
          "input": [
            [],
            12
          ],
          "expected": 0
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
      "problemStatement": "<p>Write <code>calculateGridColumnWidths(containerWidth, frTracks, gap)</code> to compute pixel widths for CSS Grid <code>fr</code> columns.</p>\n      <ul>\n        <li>Subtract total gaps: <code>available = containerWidth - gap * (frTracks.length - 1)</code>.</li>\n        <li>Sum <code>totalFr</code> across <code>frTracks</code>, then map each track <code>fr</code> to <code>Math.round((fr / totalFr) * available)</code>.</li>\n        <li>Return <code>[]</code> if <code>frTracks</code> is empty.</li>\n      </ul>",
      "functionName": "calculateGridColumnWidths",
      "starterCode": "/**\n * Converts CSS Grid fr track weights into pixel widths inside a container.\n * @param {number} containerWidth\n * @param {number[]} frTracks\n * @param {number} gap\n * @returns {number[]}\n */\nfunction calculateGridColumnWidths(containerWidth, frTracks, gap) {\n  // Implement here\n}",
      "referenceSolution": "function calculateGridColumnWidths(containerWidth, frTracks, gap) {\n  if (frTracks.length === 0) return [];\n\n  // Subtract gaps between columns before dividing remaining space\n  const totalGaps = gap * (frTracks.length - 1);\n  const availableWidth = containerWidth - totalGaps;\n  // Sum total fr units (e.g. [1, 2, 1] -> 4fr)\n  const totalFr = frTracks.reduce((sum, fr) => sum + fr, 0);\n\n  // Allocate available width proportionally to each column's fr share\n  return frTracks.map((fr) => Math.round((fr / totalFr) * availableWidth));\n}",
      "hints": [
        "Compute `availableWidth = containerWidth - gap * (frTracks.length - 1)`.",
        "Divide each `fr` by `totalFr`, multiply by `availableWidth`, and wrap with `Math.round(...)`."
      ],
      "tests": [
        {
          "description": "Splits 1fr 2fr 1fr across 820px with 10px gap",
          "input": [
            820,
            [
              1,
              2,
              1
            ],
            10
          ],
          "expected": [
            200,
            400,
            200
          ]
        },
        {
          "description": "Splits two equal 1fr columns with 0 gap",
          "input": [
            600,
            [
              1,
              1
            ],
            0
          ],
          "expected": [
            300,
            300
          ]
        },
        {
          "description": "Returns empty array when frTracks is empty",
          "input": [
            500,
            [],
            10
          ],
          "expected": []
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
      "problemStatement": "<p>Write <code>computeSpecificityScore(selector)</code> to calculate a <code>[ids, classes, tags]</code> CSS specificity tuple for a space-separated selector.</p>\n      <ul>\n        <li>Split <code>selector.trim()</code> on whitespace (<code>/\\s+/</code>).</li>\n        <li>Tokens starting with <code>'#'</code> increment <code>ids</code>.</li>\n        <li>Tokens starting with <code>'.'</code> increment <code>classes</code>.</li>\n        <li>All other non-empty tokens increment <code>tags</code>.</li>\n        <li>Return <code>[ids, classes, tags]</code>.</li>\n      </ul>",
      "functionName": "computeSpecificityScore",
      "starterCode": "/**\n * Computes [ids, classes, tags] specificity counts for a space-separated CSS selector.\n * @param {string} selector\n * @returns {[number, number, number]}\n */\nfunction computeSpecificityScore(selector) {\n  // Implement here\n}",
      "referenceSolution": "function computeSpecificityScore(selector) {\n  let ids = 0;\n  let classes = 0;\n  let tags = 0;\n\n  // Split selector into individual tokens by whitespace\n  const tokens = selector.trim().split(/\\s+/).filter(Boolean);\n\n  for (const token of tokens) {\n    if (token.startsWith('#')) {\n      ids += 1;\n    } else if (token.startsWith('.')) {\n      classes += 1;\n    } else {\n      tags += 1;\n    }\n  }\n\n  return [ids, classes, tags];\n}",
      "hints": [
        "Split by `/\\s+/` and filter out empty strings with `.filter(Boolean)`.",
        "Check `token.startsWith('#')` for IDs, `token.startsWith('.')` for classes, and `else` for tags."
      ],
      "tests": [
        {
          "description": "Counts ID, class, and tag tokens accurately",
          "input": [
            "#header .nav ul li"
          ],
          "expected": [
            1,
            1,
            2
          ]
        },
        {
          "description": "Counts multiple classes and tags",
          "input": [
            ".card .title span"
          ],
          "expected": [
            0,
            2,
            1
          ]
        },
        {
          "description": "Returns [0, 0, 0] for empty selector",
          "input": [
            "   "
          ],
          "expected": [
            0,
            0,
            0
          ]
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
      "problemStatement": "<p>Write <code>getRenderedBoxWidth(width, paddingX, borderX, boxSizing)</code> to compare CSS <code>content-box</code> vs. <code>border-box</code>.</p>\n      <ul>\n        <li>If <code>boxSizing === 'border-box'</code>, return <code>width</code> directly (padding and border stay inside).</li>\n        <li>Otherwise (<code>'content-box'</code>), return <code>width + paddingX * 2 + borderX * 2</code> (left + right padding and border are added outside).</li>\n      </ul>",
      "functionName": "getRenderedBoxWidth",
      "starterCode": "/**\n * Computes total rendered horizontal width under border-box vs. content-box sizing.\n * @param {number} width\n * @param {number} paddingX\n * @param {number} borderX\n * @param {'border-box'|'content-box'} boxSizing\n * @returns {number}\n */\nfunction getRenderedBoxWidth(width, paddingX, borderX, boxSizing) {\n  // Implement here\n}",
      "referenceSolution": "function getRenderedBoxWidth(width, paddingX, borderX, boxSizing) {\n  // Under border-box, width already includes padding and border\n  if (boxSizing === 'border-box') {\n    return width;\n  }\n\n  // Under content-box, left+right padding and border add onto content width\n  return width + paddingX * 2 + borderX * 2;\n}",
      "hints": [
        "Check `if (boxSizing === 'border-box') return width;`.",
        "Remember padding and border apply to BOTH left and right sides (`* 2`)."
      ],
      "tests": [
        {
          "description": "border-box keeps total rendered width equal to width",
          "input": [
            300,
            16,
            2,
            "border-box"
          ],
          "expected": 300
        },
        {
          "description": "content-box adds left+right padding and border",
          "input": [
            300,
            16,
            2,
            "content-box"
          ],
          "expected": 336
        },
        {
          "description": "content-box with zero padding and border matches width",
          "input": [
            200,
            0,
            0,
            "content-box"
          ],
          "expected": 200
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
      "problemStatement": "<p>Write <code>getResponsiveColumns(viewportWidth)</code> following a mobile-first responsive breakpoint cascade.</p>\n      <ul>\n        <li><code>viewportWidth &lt; 640</code> (mobile) -&gt; return <code>1</code></li>\n        <li><code>640 &lt;= viewportWidth &lt; 1024</code> (tablet) -&gt; return <code>2</code></li>\n        <li><code>viewportWidth &gt;= 1024</code> (desktop) -&gt; return <code>3</code></li>\n      </ul>",
      "functionName": "getResponsiveColumns",
      "starterCode": "/**\n * Returns the grid column count (1, 2, or 3) for a given viewport width in pixels.\n * @param {number} viewportWidth\n * @returns {number}\n */\nfunction getResponsiveColumns(viewportWidth) {\n  // Implement here\n}",
      "referenceSolution": "function getResponsiveColumns(viewportWidth) {\n  // Mobile screens (< 640px) stack in 1 column\n  if (viewportWidth < 640) {\n    return 1;\n  }\n  // Tablet screens (640px to 1023px) use 2 columns\n  if (viewportWidth < 1024) {\n    return 2;\n  }\n  // Desktop screens (1024px and wider) expand to 3 columns\n  return 3;\n}",
      "hints": [
        "Use sequential `if` checks starting from the smallest breakpoint (`< 640`, then `< 1024`).",
        "Return `3` as the desktop fallback when width is 1024 or larger."
      ],
      "tests": [
        {
          "description": "Mobile viewport (375px) returns 1 column",
          "input": [
            375
          ],
          "expected": 1
        },
        {
          "description": "Tablet viewport (768px) returns 2 columns",
          "input": [
            768
          ],
          "expected": 2
        },
        {
          "description": "Desktop viewport (1280px) returns 3 columns",
          "input": [
            1280
          ],
          "expected": 3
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
      "problemStatement": "<p>Write <code>saveItemToMockStorage(key, value, maxBytes)</code> to safely serialize data for <code>localStorage</code> with a size guard.</p>\n      <ul>\n        <li>Serialize <code>const serialized = JSON.stringify(value)</code> and measure <code>const bytes = serialized.length</code>.</li>\n        <li>If <code>bytes &gt; maxBytes</code>, return <code>{ saved: false, reason: 'QUOTA_EXCEEDED', bytes }</code>.</li>\n        <li>Otherwise return <code>{ saved: true, key, serialized, bytes }</code>.</li>\n      </ul>",
      "functionName": "saveItemToMockStorage",
      "starterCode": "/**\n * Serializes a value to JSON and checks it against a byte quota before saving.\n * @param {string} key\n * @param {any} value\n * @param {number} maxBytes\n * @returns {Object}\n */\nfunction saveItemToMockStorage(key, value, maxBytes) {\n  // Implement here\n}",
      "referenceSolution": "function saveItemToMockStorage(key, value, maxBytes) {\n  // localStorage only stores strings, so convert the value with JSON.stringify\n  const serialized = JSON.stringify(value);\n  const bytes = serialized.length;\n\n  // Reject writes that exceed the allowed storage quota\n  if (bytes > maxBytes) {\n    return { saved: false, reason: 'QUOTA_EXCEEDED', bytes };\n  }\n\n  return { saved: true, key, serialized, bytes };\n}",
      "hints": [
        "Use `JSON.stringify(value)` and check `serialized.length > maxBytes`.",
        "Return the exact `{ saved: false, reason: 'QUOTA_EXCEEDED', bytes }` shape on overflow."
      ],
      "tests": [
        {
          "description": "Saves serialized payload when within quota",
          "input": [
            "watchlist",
            [
              "AAPL",
              "MSFT"
            ],
            100
          ],
          "expected": {
            "saved": true,
            "key": "watchlist",
            "serialized": "[\"AAPL\",\"MSFT\"]",
            "bytes": 15
          }
        },
        {
          "description": "Blocks payload that exceeds maxBytes",
          "input": [
            "watchlist",
            [
              "AAPL",
              "MSFT"
            ],
            10
          ],
          "expected": {
            "saved": false,
            "reason": "QUOTA_EXCEEDED",
            "bytes": 15
          }
        },
        {
          "description": "Allows payload exactly equal to maxBytes",
          "input": [
            "prefs",
            {
              "dark": true
            },
            13
          ],
          "expected": {
            "saved": true,
            "key": "prefs",
            "serialized": "{\"dark\":true}",
            "bytes": 13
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
      "problemStatement": "<p>Write <code>buildHttpRequestHead(method, path, host)</code> to format a clean HTTP/1.1 request start-line and <code>Host</code> header.</p>\n      <ul>\n        <li>Uppercase <code>method</code> (e.g. <code>'get'</code> -&gt; <code>'GET'</code>).</li>\n        <li>Ensure <code>path</code> begins with <code>'/'</code> (prepend <code>'/'</code> if missing).</li>\n        <li>Return <code>`${upperMethod} ${cleanPath} HTTP/1.1\\nHost: ${host}`</code>.</li>\n      </ul>",
      "functionName": "buildHttpRequestHead",
      "starterCode": "/**\n * Formats an HTTP/1.1 request line and Host header.\n * @param {string} method\n * @param {string} path\n * @param {string} host\n * @returns {string}\n */\nfunction buildHttpRequestHead(method, path, host) {\n  // Implement here\n}",
      "referenceSolution": "function buildHttpRequestHead(method, path, host) {\n  // HTTP methods like GET and POST are uppercase by convention\n  const upperMethod = method.trim().toUpperCase();\n  // Ensure the path always starts with a leading slash\n  const cleanPath = path.startsWith('/') ? path : '/' + path;\n\n  // Format the HTTP/1.1 request line followed by the Host header\n  return `${upperMethod} ${cleanPath} HTTP/1.1\\nHost: ${host}`;\n}",
      "hints": [
        "Normalize the method with `method.trim().toUpperCase()`.",
        "Check `path.startsWith('/')` and prepend `'/'` if needed."
      ],
      "tests": [
        {
          "description": "Formats GET request with leading slash",
          "input": [
            "get",
            "/api/orders",
            "api.nexustrade.dev"
          ],
          "expected": "GET /api/orders HTTP/1.1\nHost: api.nexustrade.dev"
        },
        {
          "description": "Prepends leading slash when omitted",
          "input": [
            "post",
            "login",
            "auth.local"
          ],
          "expected": "POST /login HTTP/1.1\nHost: auth.local"
        },
        {
          "description": "Formats root path cleanly",
          "input": [
            "DELETE",
            "/",
            "example.com"
          ],
          "expected": "DELETE / HTTP/1.1\nHost: example.com"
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
      "problemStatement": "<p>Write <code>getHttpStatusCategory(statusCode)</code> to classify HTTP status codes and decide whether a client should retry.</p>\n      <ul>\n        <li><code>200–299</code> -&gt; <code>{ category: 'SUCCESS', retryable: false }</code></li>\n        <li><code>400–499</code> -&gt; <code>{ category: 'CLIENT_ERROR', retryable: false }</code></li>\n        <li><code>500–599</code> -&gt; <code>{ category: 'SERVER_ERROR', retryable: true }</code></li>\n        <li>Any other code -&gt; <code>{ category: 'OTHER', retryable: false }</code></li>\n      </ul>",
      "functionName": "getHttpStatusCategory",
      "starterCode": "/**\n * Classifies an HTTP status code into a category and retryability flag.\n * @param {number} statusCode\n * @returns {{ category: string, retryable: boolean }}\n */\nfunction getHttpStatusCategory(statusCode) {\n  // Implement here\n}",
      "referenceSolution": "function getHttpStatusCategory(statusCode) {\n  // 2xx means the request succeeded; no retry needed\n  if (statusCode >= 200 && statusCode <= 299) {\n    return { category: 'SUCCESS', retryable: false };\n  }\n  // 4xx means the client sent bad input or lacked auth; retrying won't help\n  if (statusCode >= 400 && statusCode <= 499) {\n    return { category: 'CLIENT_ERROR', retryable: false };\n  }\n  // 5xx means temporary server failure; safe to retry\n  if (statusCode >= 500 && statusCode <= 599) {\n    return { category: 'SERVER_ERROR', retryable: true };\n  }\n\n  return { category: 'OTHER', retryable: false };\n}",
      "hints": [
        "Use range checks like `statusCode >= 200 && statusCode <= 299`.",
        "Only `500–599` (`SERVER_ERROR`) should have `retryable: true`."
      ],
      "tests": [
        {
          "description": "Classifies 201 Created as SUCCESS",
          "input": [
            201
          ],
          "expected": {
            "category": "SUCCESS",
            "retryable": false
          }
        },
        {
          "description": "Classifies 404 Not Found as non-retryable CLIENT_ERROR",
          "input": [
            404
          ],
          "expected": {
            "category": "CLIENT_ERROR",
            "retryable": false
          }
        },
        {
          "description": "Classifies 503 Service Unavailable as retryable SERVER_ERROR",
          "input": [
            503
          ],
          "expected": {
            "category": "SERVER_ERROR",
            "retryable": true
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
      "problemStatement": "<p>Write <code>buildQueryUrl(baseUrl, params)</code> to build a URL with properly encoded query parameters.</p>\n      <ul>\n        <li>Loop over <code>Object.entries(params || {})</code> and skip entries where value is <code>null</code>, <code>undefined</code>, or <code>''</code>.</li>\n        <li>Encode each key and value with <code>encodeURIComponent</code> as <code>key=value</code>, joined by <code>'&amp;'</code>.</li>\n        <li>If no query pairs remain, return <code>baseUrl</code>; otherwise return <code>`${baseUrl}?${queryString}`</code>.</li>\n      </ul>",
      "functionName": "buildQueryUrl",
      "starterCode": "/**\n * Appends URL-encoded query parameters to a base URL, skipping empty values.\n * @param {string} baseUrl\n * @param {Object} params\n * @returns {string}\n */\nfunction buildQueryUrl(baseUrl, params) {\n  // Implement here\n}",
      "referenceSolution": "function buildQueryUrl(baseUrl, params) {\n  const pairs = [];\n\n  // Build encoded key=value pairs, skipping empty/null/undefined values\n  for (const [key, value] of Object.entries(params || {})) {\n    if (value !== null && value !== undefined && value !== '') {\n      pairs.push(`${encodeURIComponent(key)}=${encodeURIComponent(String(value))}`);\n    }\n  }\n\n  // Only append '?' if there is at least one query parameter\n  return pairs.length > 0 ? `${baseUrl}?${pairs.join('&')}` : baseUrl;\n}",
      "hints": [
        "Filter out `null`, `undefined`, and `''` before calling `encodeURIComponent`.",
        "Join the encoded pairs with `'&'` and attach after `'?'` only when `pairs.length > 0`."
      ],
      "tests": [
        {
          "description": "Builds encoded query string and skips empty fields",
          "input": [
            "/api/orders",
            {
              "symbol": "AAPL",
              "status": "",
              "page": 2
            }
          ],
          "expected": "/api/orders?symbol=AAPL&page=2"
        },
        {
          "description": "Encodes spaces safely with encodeURIComponent",
          "input": [
            "/search",
            {
              "q": "tech stocks"
            }
          ],
          "expected": "/search?q=tech%20stocks"
        },
        {
          "description": "Returns baseUrl unchanged when all params are null or empty",
          "input": [
            "/api/health",
            {
              "filter": null,
              "tag": ""
            }
          ],
          "expected": "/api/health"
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
      "problemStatement": "<p>Write <code>redactSensitiveFields(record, secretKeys)</code> so passwords or API tokens are never leaked in logs.</p>\n      <ul>\n        <li>Return a new shallow copy of <code>record</code> where every key listed in <code>secretKeys</code> is replaced with <code>'[REDACTED]'</code>.</li>\n        <li>Do <strong>not</strong> mutate the original <code>record</code> object.</li>\n      </ul>",
      "functionName": "redactSensitiveFields",
      "starterCode": "/**\n * Returns a copy of record with any keys in secretKeys replaced by '[REDACTED]'.\n * @param {Object} record\n * @param {string[]} secretKeys\n * @returns {Object}\n */\nfunction redactSensitiveFields(record, secretKeys) {\n  // Implement here\n}",
      "referenceSolution": "function redactSensitiveFields(record, secretKeys) {\n  // Copy the record first so the original object stays untouched\n  const safeCopy = { ...record };\n\n  // Replace each sensitive key (if present on the object) with '[REDACTED]'\n  for (const key of secretKeys) {\n    if (Object.prototype.hasOwnProperty.call(safeCopy, key)) {\n      safeCopy[key] = '[REDACTED]';\n    }\n  }\n\n  return safeCopy;\n}",
      "hints": [
        "Start with `const safeCopy = { ...record };` so you never mutate `record`.",
        "Check if each `key` in `secretKeys` exists on `safeCopy`, then set `safeCopy[key] = '[REDACTED]'`."
      ],
      "tests": [
        {
          "description": "Redacts password and apiKey while keeping public fields",
          "input": [
            {
              "user": "asha",
              "password": "123",
              "apiKey": "xyz"
            },
            [
              "password",
              "apiKey"
            ]
          ],
          "expected": {
            "user": "asha",
            "password": "[REDACTED]",
            "apiKey": "[REDACTED]"
          }
        },
        {
          "description": "Ignores secretKeys not present on the record",
          "input": [
            {
              "user": "liam",
              "role": "user"
            },
            [
              "token"
            ]
          ],
          "expected": {
            "user": "liam",
            "role": "user"
          }
        },
        {
          "description": "Handles empty secretKeys array",
          "input": [
            {
              "id": 1,
              "name": "Order"
            },
            []
          ],
          "expected": {
            "id": 1,
            "name": "Order"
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
      "problemStatement": "<p>Write <code>isCorsOriginAllowed(origin, allowedOrigins)</code> to evaluate a server CORS origin policy.</p>\n      <ul>\n        <li>If <code>allowedOrigins</code> includes <code>'*'</code> or includes <code>origin</code>, return <code>{ allowed: true, headerOrigin: origin }</code>.</li>\n        <li>Otherwise, return <code>{ allowed: false, headerOrigin: null }</code>.</li>\n      </ul>",
      "functionName": "isCorsOriginAllowed",
      "starterCode": "/**\n * Checks whether a request Origin is permitted by an allowlist.\n * @param {string} origin\n * @param {string[]} allowedOrigins\n * @returns {{ allowed: boolean, headerOrigin: string|null }}\n */\nfunction isCorsOriginAllowed(origin, allowedOrigins) {\n  // Implement here\n}",
      "referenceSolution": "function isCorsOriginAllowed(origin, allowedOrigins) {\n  // Allow if wildcard '*' is configured or the exact origin is in the allowlist\n  const allowed = Boolean(origin) && (allowedOrigins.includes('*') || allowedOrigins.includes(origin));\n\n  // Return the decision and the Access-Control-Allow-Origin header value\n  return {\n    allowed,\n    headerOrigin: allowed ? origin : null\n  };\n}",
      "hints": [
        "Use `allowedOrigins.includes('*') || allowedOrigins.includes(origin)`.",
        "Set `headerOrigin` to `origin` when allowed, or `null` when blocked."
      ],
      "tests": [
        {
          "description": "Allows an origin listed in allowedOrigins",
          "input": [
            "https://app.nexustrade.com",
            [
              "https://app.nexustrade.com",
              "http://localhost:3000"
            ]
          ],
          "expected": {
            "allowed": true,
            "headerOrigin": "https://app.nexustrade.com"
          }
        },
        {
          "description": "Allows any origin when wildcard * is present",
          "input": [
            "http://localhost:5173",
            [
              "*"
            ]
          ],
          "expected": {
            "allowed": true,
            "headerOrigin": "http://localhost:5173"
          }
        },
        {
          "description": "Blocks an unlisted origin",
          "input": [
            "https://evil.example",
            [
              "https://app.nexustrade.com"
            ]
          ],
          "expected": {
            "allowed": false,
            "headerOrigin": null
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
      "problemStatement": "<p>Write <code>parseEnvLines(envText)</code> to parse a <code>.env</code> configuration file into a key-value object.</p>\n      <ul>\n        <li>Split <code>envText</code> by newline (<code>'\\n'</code>) and trim each line.</li>\n        <li>Skip blank lines and comment lines starting with <code>'#'</code>.</li>\n        <li>Split on the <strong>first</strong> <code>'='</code> (so values containing <code>'='</code> stay intact) and store <code>config[key] = value</code> (trimmed).</li>\n      </ul>",
      "functionName": "parseEnvLines",
      "starterCode": "/**\n * Parses .env file text into a plain key-value configuration object.\n * @param {string} envText\n * @returns {Object<string, string>}\n */\nfunction parseEnvLines(envText) {\n  // Implement here\n}",
      "referenceSolution": "function parseEnvLines(envText) {\n  const config = {};\n  const lines = envText.split('\\n');\n\n  for (const rawLine of lines) {\n    const line = rawLine.trim();\n    // Skip empty lines and # comments\n    if (!line || line.startsWith('#')) continue;\n\n    // Split only at the first '=' in case the value itself contains '='\n    const eqIndex = line.indexOf('=');\n    if (eqIndex > 0) {\n      const key = line.slice(0, eqIndex).trim();\n      const value = line.slice(eqIndex + 1).trim();\n      config[key] = value;\n    }\n  }\n\n  return config;\n}",
      "hints": [
        "Skip lines where `!line || line.startsWith('#')`.",
        "Use `line.indexOf('=')` with `.slice()` instead of `.split('=')` so Base64 secrets containing `=` are not cut off."
      ],
      "tests": [
        {
          "description": "Parses keys and skips comments and blank lines",
          "input": [
            "# App config\nPORT=3000\n\nNODE_ENV=production"
          ],
          "expected": {
            "PORT": "3000",
            "NODE_ENV": "production"
          }
        },
        {
          "description": "Preserves equals signs inside secret values",
          "input": [
            "API_TOKEN=abc==xyz\nHOST=localhost"
          ],
          "expected": {
            "API_TOKEN": "abc==xyz",
            "HOST": "localhost"
          }
        },
        {
          "description": "Returns empty object when only comments exist",
          "input": [
            "# nothing set yet\n   "
          ],
          "expected": {}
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
      "problemStatement": "<p>Write <code>compareSemver(versionA, versionB)</code> to compare two <code>major.minor.patch</code> semantic versions.</p>\n      <ul>\n        <li>Split both strings by <code>'.'</code> and convert parts to numbers.</li>\n        <li>Compare <code>major</code>, then <code>minor</code>, then <code>patch</code>.</li>\n        <li>Return <code>1</code> if <code>versionA &gt; versionB</code>, <code>-1</code> if <code>versionA &lt; versionB</code>, or <code>0</code> if equal.</li>\n      </ul>",
      "functionName": "compareSemver",
      "starterCode": "/**\n * Compares two SemVer strings (\"major.minor.patch\") returning 1, -1, or 0.\n * @param {string} versionA\n * @param {string} versionB\n * @returns {number}\n */\nfunction compareSemver(versionA, versionB) {\n  // Implement here\n}",
      "referenceSolution": "function compareSemver(versionA, versionB) {\n  // Convert \"1.10.2\" into [1, 10, 2] so we compare numerically, not alphabetically\n  const partsA = versionA.split('.').map(Number);\n  const partsB = versionB.split('.').map(Number);\n\n  // Compare major (0), then minor (1), then patch (2)\n  for (let i = 0; i < 3; i++) {\n    if (partsA[i] > partsB[i]) return 1;\n    if (partsA[i] < partsB[i]) return -1;\n  }\n\n  // All three parts matched\n  return 0;\n}",
      "hints": [
        "Use `.split('.').map(Number)` so `1.10.0` is compared numerically as `10 > 2` rather than as strings.",
        "Loop `i` from `0` to `2` and return `1` or `-1` on the first difference."
      ],
      "tests": [
        {
          "description": "Compares minor versions numerically (1.10.0 > 1.2.0)",
          "input": [
            "1.10.0",
            "1.2.0"
          ],
          "expected": 1
        },
        {
          "description": "Detects older major version",
          "input": [
            "1.9.9",
            "2.0.0"
          ],
          "expected": -1
        },
        {
          "description": "Returns 0 for identical versions",
          "input": [
            "3.4.1",
            "3.4.1"
          ],
          "expected": 0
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
      "problemStatement": "<p>Write <code>detectModuleStyle(codeSnippet)</code> to identify whether a JavaScript file uses <strong>ES Modules (ESM)</strong> or <strong>CommonJS (CJS)</strong>.</p>\n      <ul>\n        <li>Return <code>'ESM'</code> if <code>codeSnippet</code> contains <code>'import '</code> or <code>'export '</code>.</li>\n        <li>Else return <code>'CJS'</code> if it contains <code>'require('</code> or <code>'module.exports'</code>.</li>\n        <li>Otherwise return <code>'UNKNOWN'</code>.</li>\n      </ul>",
      "functionName": "detectModuleStyle",
      "starterCode": "/**\n * Detects whether a JS code snippet uses ESM (import/export) or CommonJS (require/module.exports).\n * @param {string} codeSnippet\n * @returns {'ESM'|'CJS'|'UNKNOWN'}\n */\nfunction detectModuleStyle(codeSnippet) {\n  // Implement here\n}",
      "referenceSolution": "function detectModuleStyle(codeSnippet) {\n  // Check for modern ES Module syntax first\n  if (codeSnippet.includes('import ') || codeSnippet.includes('export ')) {\n    return 'ESM';\n  }\n  // Check for Node CommonJS syntax\n  if (codeSnippet.includes('require(') || codeSnippet.includes('module.exports')) {\n    return 'CJS';\n  }\n  // Plain script with no module keywords\n  return 'UNKNOWN';\n}",
      "hints": [
        "Use `.includes(...)` to check for `import ` / `export ` first, then `require(` / `module.exports`.",
        "Return `'UNKNOWN'` when none of those patterns appear."
      ],
      "tests": [
        {
          "description": "Detects ES Module import/export syntax",
          "input": [
            "import express from 'express';\nexport default express;"
          ],
          "expected": "ESM"
        },
        {
          "description": "Detects CommonJS require/module.exports syntax",
          "input": [
            "const fs = require('fs');\nmodule.exports = fs;"
          ],
          "expected": "CJS"
        },
        {
          "description": "Returns UNKNOWN for plain code without module syntax",
          "input": [
            "const x = 42; console.log(x);"
          ],
          "expected": "UNKNOWN"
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
      "problemStatement": "<p>Write <code>formatConventionalCommit(type, scope, message)</code> to generate clean Git Conventional Commit titles.</p>\n      <ul>\n        <li>Trim <code>type</code>, <code>scope</code> (optional), and <code>message</code>.</li>\n        <li>If <code>scope</code> is non-empty, return <code>`${type}(${scope}): ${message}`</code>.</li>\n        <li>If <code>scope</code> is empty or null, return <code>`${type}: ${message}`</code>.</li>\n      </ul>",
      "functionName": "formatConventionalCommit",
      "starterCode": "/**\n * Formats a Git Conventional Commit message with optional scope.\n * @param {string} type\n * @param {string} scope\n * @param {string} message\n * @returns {string}\n */\nfunction formatConventionalCommit(type, scope, message) {\n  // Implement here\n}",
      "referenceSolution": "function formatConventionalCommit(type, scope, message) {\n  const cleanType = type.trim();\n  const cleanScope = (scope || '').trim();\n  const cleanMsg = message.trim();\n\n  // Include (scope) only when a non-empty scope was provided\n  if (cleanScope) {\n    return `${cleanType}(${cleanScope}): ${cleanMsg}`;\n  }\n  return `${cleanType}: ${cleanMsg}`;\n}",
      "hints": [
        "Trim `type`, `scope`, and `message` first (guard `scope` with `(scope || '').trim()`).",
        "Format as `type(scope): message` when scope exists, or `type: message` otherwise."
      ],
      "tests": [
        {
          "description": "Formats scoped feat commit",
          "input": [
            "feat",
            "orders",
            "add order fee preview"
          ],
          "expected": "feat(orders): add order fee preview"
        },
        {
          "description": "Omits parentheses when scope is empty",
          "input": [
            "fix",
            "",
            "handle empty watchlist"
          ],
          "expected": "fix: handle empty watchlist"
        },
        {
          "description": "Trims extra whitespace around inputs",
          "input": [
            " docs ",
            " readme ",
            "  update setup steps  "
          ],
          "expected": "docs(readme): update setup steps"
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
      "problemStatement": "<p>Write <code>parseCliFlags(args)</code> to parse CLI arguments like <code>['--port=3000', '--verbose', 'start']</code>.</p>\n      <ul>\n        <li>Tokens starting with <code>'--'</code> go into <code>flags</code>:\n          <ul>\n            <li>If the token contains <code>'='</code> (e.g. <code>'--port=3000'</code>), set <code>flags.port = '3000'</code>.</li>\n            <li>Otherwise (e.g. <code>'--verbose'</code>), set <code>flags.verbose = true</code>.</li>\n          </ul>\n        </li>\n        <li>All other tokens go into the <code>positional</code> array in order.</li>\n        <li>Return <code>{ flags, positional }</code>.</li>\n      </ul>",
      "functionName": "parseCliFlags",
      "starterCode": "/**\n * Parses CLI argument tokens into { flags, positional }.\n * @param {string[]} args\n * @returns {{ flags: Object, positional: string[] }}\n */\nfunction parseCliFlags(args) {\n  // Implement here\n}",
      "referenceSolution": "function parseCliFlags(args) {\n  const flags = {};\n  const positional = [];\n\n  for (const token of args) {\n    if (token.startsWith('--')) {\n      // Strip leading '--' and split on '=' if present\n      const body = token.slice(2);\n      const eqIndex = body.indexOf('=');\n      if (eqIndex !== -1) {\n        flags[body.slice(0, eqIndex)] = body.slice(eqIndex + 1);\n      } else {\n        flags[body] = true;\n      }\n    } else {\n      // Non-flag tokens are positional arguments\n      positional.push(token);\n    }\n  }\n\n  return { flags, positional };\n}",
      "hints": [
        "Check `token.startsWith('--')` and strip the first 2 characters with `token.slice(2)`.",
        "If `=` is present, assign the string value; otherwise assign boolean `true`."
      ],
      "tests": [
        {
          "description": "Parses key=value flags, boolean flags, and positional args",
          "input": [
            [
              "--port=3000",
              "--verbose",
              "start"
            ]
          ],
          "expected": {
            "flags": {
              "port": "3000",
              "verbose": true
            },
            "positional": [
              "start"
            ]
          }
        },
        {
          "description": "Handles positional args only",
          "input": [
            [
              "build",
              "dist"
            ]
          ],
          "expected": {
            "flags": {},
            "positional": [
              "build",
              "dist"
            ]
          }
        },
        {
          "description": "Handles empty args array",
          "input": [
            []
          ],
          "expected": {
            "flags": {},
            "positional": []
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
      "problemStatement": "<p>Write <code>findOrphanOrders(orders, validUserIds)</code> to check SQL foreign-key referential integrity.</p>\n      <ul>\n        <li>Each order has <code>{ id, userId }</code>.</li>\n        <li>Return an array of all orders whose <code>userId</code> does <strong>not</strong> exist in <code>validUserIds</code>.</li>\n      </ul>",
      "functionName": "findOrphanOrders",
      "starterCode": "/**\n * Finds orders whose userId foreign key does not exist in validUserIds.\n * @param {Array<{id: string, userId: number}>} orders\n * @param {number[]} validUserIds\n * @returns {Array<{id: string, userId: number}>}\n */\nfunction findOrphanOrders(orders, validUserIds) {\n  // Implement here\n}",
      "referenceSolution": "function findOrphanOrders(orders, validUserIds) {\n  // Put valid user IDs in a Set for fast lookup\n  const validSet = new Set(validUserIds);\n\n  // Keep orders whose userId foreign key is missing from validSet\n  return orders.filter((order) => !validSet.has(order.userId));\n}",
      "hints": [
        "Convert `validUserIds` to `new Set(validUserIds)` or use `validUserIds.includes(...)`.",
        "Use `.filter()` to return orders where `!validSet.has(order.userId)`."
      ],
      "tests": [
        {
          "description": "Detects orders referencing non-existent user IDs",
          "input": [
            [
              {
                "id": "O1",
                "userId": 1
              },
              {
                "id": "O2",
                "userId": 99
              },
              {
                "id": "O3",
                "userId": 2
              }
            ],
            [
              1,
              2
            ]
          ],
          "expected": [
            {
              "id": "O2",
              "userId": 99
            }
          ]
        },
        {
          "description": "Returns empty array when all foreign keys are valid",
          "input": [
            [
              {
                "id": "O1",
                "userId": 1
              }
            ],
            [
              1,
              2
            ]
          ],
          "expected": []
        },
        {
          "description": "Marks all orders as orphans when validUserIds is empty",
          "input": [
            [
              {
                "id": "O1",
                "userId": 1
              }
            ],
            []
          ],
          "expected": [
            {
              "id": "O1",
              "userId": 1
            }
          ]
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
      "problemStatement": "<p>Write <code>selectActiveUserEmails(users)</code> to mirror the SQL query: <code>SELECT id, email FROM users WHERE active = true</code>.</p>\n      <ul>\n        <li>Filter <code>users</code> to keep only those with <code>user.active === true</code>.</li>\n        <li>Map each matching user to <code>{ id: user.id, email: user.email }</code>.</li>\n      </ul>",
      "functionName": "selectActiveUserEmails",
      "starterCode": "/**\n * Mirrors SELECT id, email FROM users WHERE active = true.\n * @param {Array<{id: number, email: string, active: boolean}>} users\n * @returns {Array<{id: number, email: string}>}\n */\nfunction selectActiveUserEmails(users) {\n  // Implement here\n}",
      "referenceSolution": "function selectActiveUserEmails(users) {\n  // Step 1 (WHERE): filter down to active users only\n  // Step 2 (SELECT): project only the id and email columns\n  return users\n    .filter((user) => user.active === true)\n    .map((user) => ({ id: user.id, email: user.email }));\n}",
      "hints": [
        "Chain `.filter((user) => user.active === true)` followed by `.map(...)`.",
        "In `.map()`, return `{ id: user.id, email: user.email }`."
      ],
      "tests": [
        {
          "description": "Filters active users and projects id and email",
          "input": [
            [
              {
                "id": 1,
                "email": "a@x.com",
                "active": true,
                "role": "ADMIN"
              },
              {
                "id": 2,
                "email": "b@x.com",
                "active": false,
                "role": "USER"
              }
            ]
          ],
          "expected": [
            {
              "id": 1,
              "email": "a@x.com"
            }
          ]
        },
        {
          "description": "Returns empty array when no users are active",
          "input": [
            [
              {
                "id": 1,
                "email": "a@x.com",
                "active": false
              }
            ]
          ],
          "expected": []
        },
        {
          "description": "Handles empty users array",
          "input": [
            []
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
      "problemStatement": "<p>Write <code>sortAndLimitRows(rows, limit, offset)</code> to mirror <code>ORDER BY score DESC LIMIT &lt;limit&gt; OFFSET &lt;offset&gt;</code>.</p>\n      <ul>\n        <li>Sort a copy of <code>rows</code> in <strong>descending</strong> order by <code>row.score</code> without mutating <code>rows</code>.</li>\n        <li>Slice from <code>offset</code> to <code>offset + limit</code> and return the resulting array.</li>\n      </ul>",
      "functionName": "sortAndLimitRows",
      "starterCode": "/**\n * Immutably sorts rows by score descending and applies offset/limit pagination.\n * @param {Array<{id: string, score: number}>} rows\n * @param {number} limit\n * @param {number} offset\n * @returns {Array<{id: string, score: number}>}\n */\nfunction sortAndLimitRows(rows, limit, offset) {\n  // Implement here\n}",
      "referenceSolution": "function sortAndLimitRows(rows, limit, offset) {\n  // Copy with [...rows] first because .sort() mutates arrays in place\n  const sorted = [...rows].sort((a, b) => b.score - a.score);\n\n  // Apply OFFSET and LIMIT using Array.slice(start, end)\n  return sorted.slice(offset, offset + limit);\n}",
      "hints": [
        "Use `[...rows].sort((a, b) => b.score - a.score)` so you don't mutate the input array.",
        "Use `.slice(offset, offset + limit)` for pagination."
      ],
      "tests": [
        {
          "description": "Sorts descending and returns top 2 rows from offset 0",
          "input": [
            [
              {
                "id": "A",
                "score": 10
              },
              {
                "id": "B",
                "score": 30
              },
              {
                "id": "C",
                "score": 20
              }
            ],
            2,
            0
          ],
          "expected": [
            {
              "id": "B",
              "score": 30
            },
            {
              "id": "C",
              "score": 20
            }
          ]
        },
        {
          "description": "Skips offset rows cleanly",
          "input": [
            [
              {
                "id": "A",
                "score": 10
              },
              {
                "id": "B",
                "score": 30
              },
              {
                "id": "C",
                "score": 20
              }
            ],
            2,
            1
          ],
          "expected": [
            {
              "id": "C",
              "score": 20
            },
            {
              "id": "A",
              "score": 10
            }
          ]
        },
        {
          "description": "Returns empty array when offset is past the end",
          "input": [
            [
              {
                "id": "A",
                "score": 10
              }
            ],
            5,
            3
          ],
          "expected": []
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
      "problemStatement": "<p>Write <code>innerJoinOrdersWithUsers(orders, users)</code> to simulate a SQL <code>INNER JOIN</code> on <code>orders.userId = users.id</code>.</p>\n      <ul>\n        <li>For each order <code>{ id, userId, total }</code>, find the matching user <code>{ id, name }</code> in <code>users</code>.</li>\n        <li>If a matching user exists, include <code>{ orderId: order.id, userName: user.name, total: order.total }</code>.</li>\n        <li>Orders with no matching user are excluded (just like <code>INNER JOIN</code>!).</li>\n      </ul>",
      "functionName": "innerJoinOrdersWithUsers",
      "starterCode": "/**\n * Performs an INNER JOIN between orders and users on order.userId === user.id.\n * @param {Array<{id: string, userId: number, total: number}>} orders\n * @param {Array<{id: number, name: string}>} users\n * @returns {Array<{orderId: string, userName: string, total: number}>}\n */\nfunction innerJoinOrdersWithUsers(orders, users) {\n  // Implement here\n}",
      "referenceSolution": "function innerJoinOrdersWithUsers(orders, users) {\n  // Build a fast id -> name map from users\n  const userById = {};\n  for (const u of users) {\n    userById[u.id] = u.name;\n  }\n\n  // Keep only orders that match a valid user (INNER JOIN)\n  const joined = [];\n  for (const order of orders) {\n    if (userById[order.userId] !== undefined) {\n      joined.push({\n        orderId: order.id,\n        userName: userById[order.userId],\n        total: order.total\n      });\n    }\n  }\n  return joined;\n}",
      "hints": [
        "Index `users` by `id` (or use `users.find((u) => u.id === order.userId)`).",
        "Only push to the result array when a matching user is found."
      ],
      "tests": [
        {
          "description": "Joins matching orders with user names and excludes unmatched orders",
          "input": [
            [
              {
                "id": "O1",
                "userId": 1,
                "total": 100
              },
              {
                "id": "O2",
                "userId": 99,
                "total": 50
              }
            ],
            [
              {
                "id": 1,
                "name": "Asha"
              }
            ]
          ],
          "expected": [
            {
              "orderId": "O1",
              "userName": "Asha",
              "total": 100
            }
          ]
        },
        {
          "description": "Joins multiple orders for the same user",
          "input": [
            [
              {
                "id": "O1",
                "userId": 2,
                "total": 40
              },
              {
                "id": "O2",
                "userId": 2,
                "total": 60
              }
            ],
            [
              {
                "id": 2,
                "name": "Liam"
              }
            ]
          ],
          "expected": [
            {
              "orderId": "O1",
              "userName": "Liam",
              "total": 40
            },
            {
              "orderId": "O2",
              "userName": "Liam",
              "total": 60
            }
          ]
        },
        {
          "description": "Returns empty array when no orders match",
          "input": [
            [
              {
                "id": "O1",
                "userId": 5,
                "total": 10
              }
            ],
            []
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
      "problemStatement": "<p>Write <code>leftJoinUsersWithOrders(users, orders)</code> to simulate a SQL <code>LEFT JOIN</code> keeping every user.</p>\n      <ul>\n        <li>Every user <code>{ id, name }</code> in <code>users</code> must appear in the returned array.</li>\n        <li>For each user, compute <code>orderCount</code> (number of orders with <code>order.userId === user.id</code>) and <code>firstOrderId</code> (the first matching order's <code>id</code>, or <code>null</code> if the user has 0 orders).</li>\n        <li>Return <code>{ userId: user.id, name: user.name, orderCount, firstOrderId }</code> for each user.</li>\n      </ul>",
      "functionName": "leftJoinUsersWithOrders",
      "starterCode": "/**\n * Performs a LEFT JOIN keeping all users and attaching orderCount and firstOrderId (or null).\n * @param {Array<{id: number, name: string}>} users\n * @param {Array<{id: string, userId: number}>} orders\n * @returns {Array<{userId: number, name: string, orderCount: number, firstOrderId: string|null}>}\n */\nfunction leftJoinUsersWithOrders(users, orders) {\n  // Implement here\n}",
      "referenceSolution": "function leftJoinUsersWithOrders(users, orders) {\n  // Keep every user from the left table, even if they have zero orders\n  return users.map((user) => {\n    const userOrders = orders.filter((o) => o.userId === user.id);\n    return {\n      userId: user.id,\n      name: user.name,\n      orderCount: userOrders.length,\n      // Use null when no right-table row matches (SQL LEFT JOIN NULL behavior)\n      firstOrderId: userOrders.length > 0 ? userOrders[0].id : null\n    };\n  });\n}",
      "hints": [
        "Use `users.map(...)` so every user stays in the output.",
        "Filter `orders` for `o.userId === user.id` and set `firstOrderId` to `null` when none exist."
      ],
      "tests": [
        {
          "description": "Preserves users with 0 orders alongside users with orders",
          "input": [
            [
              {
                "id": 1,
                "name": "Asha"
              },
              {
                "id": 2,
                "name": "Liam"
              }
            ],
            [
              {
                "id": "O1",
                "userId": 1
              },
              {
                "id": "O2",
                "userId": 1
              }
            ]
          ],
          "expected": [
            {
              "userId": 1,
              "name": "Asha",
              "orderCount": 2,
              "firstOrderId": "O1"
            },
            {
              "userId": 2,
              "name": "Liam",
              "orderCount": 0,
              "firstOrderId": null
            }
          ]
        },
        {
          "description": "Sets null firstOrderId for all users when orders is empty",
          "input": [
            [
              {
                "id": 1,
                "name": "Maya"
              }
            ],
            []
          ],
          "expected": [
            {
              "userId": 1,
              "name": "Maya",
              "orderCount": 0,
              "firstOrderId": null
            }
          ]
        },
        {
          "description": "Returns empty array when users is empty",
          "input": [
            [],
            [
              {
                "id": "O1",
                "userId": 1
              }
            ]
          ],
          "expected": []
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
      "problemStatement": "<p>Write <code>groupTotalsByCategory(items)</code> to simulate <code>SELECT category, COUNT(*), SUM(amount) FROM items GROUP BY category</code>.</p>\n      <ul>\n        <li>Each item has <code>{ category, amount }</code>.</li>\n        <li>Return an object mapping each <code>category</code> to <code>{ count, total }</code> (where <code>total</code> is rounded to 2 decimals).</li>\n      </ul>",
      "functionName": "groupTotalsByCategory",
      "starterCode": "/**\n * Groups items by category and computes count and total sum for each group.\n * @param {Array<{category: string, amount: number}>} items\n * @returns {Object<string, {count: number, total: number}>}\n */\nfunction groupTotalsByCategory(items) {\n  // Implement here\n}",
      "referenceSolution": "function groupTotalsByCategory(items) {\n  const groups = {};\n\n  for (const item of items) {\n    // Initialize the group bucket the first time we see a category\n    if (!groups[item.category]) {\n      groups[item.category] = { count: 0, total: 0 };\n    }\n    // Increment count and add to the group's running sum\n    groups[item.category].count += 1;\n    groups[item.category].total = Number((groups[item.category].total + item.amount).toFixed(2));\n  }\n\n  return groups;\n}",
      "hints": [
        "Initialize `groups[item.category] = { count: 0, total: 0 }` when a category appears for the first time.",
        "Increment `count` by `1` and add `item.amount` to `total`."
      ],
      "tests": [
        {
          "description": "Aggregates count and sum per category",
          "input": [
            [
              {
                "category": "TECH",
                "amount": 100
              },
              {
                "category": "FOOD",
                "amount": 25
              },
              {
                "category": "TECH",
                "amount": 50.5
              }
            ]
          ],
          "expected": {
            "TECH": {
              "count": 2,
              "total": 150.5
            },
            "FOOD": {
              "count": 1,
              "total": 25
            }
          }
        },
        {
          "description": "Handles single item",
          "input": [
            [
              {
                "category": "BOOKS",
                "amount": 19.99
              }
            ]
          ],
          "expected": {
            "BOOKS": {
              "count": 1,
              "total": 19.99
            }
          }
        },
        {
          "description": "Returns empty object for empty items",
          "input": [
            []
          ],
          "expected": {}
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
      "problemStatement": "<p>Write <code>filterHighVolumeCategories(groupedTotals, minTotal)</code> to mirror SQL <code>HAVING SUM(amount) &gt;= minTotal</code>.</p>\n      <ul>\n        <li>Given an object like <code>{ TECH: 500, FOOD: 80, ENERGY: 300 }</code>, keep only entries where <code>total &gt;= minTotal</code>.</li>\n        <li>Return an array of <code>{ category, total }</code> sorted alphabetically by <code>category</code>.</li>\n      </ul>",
      "functionName": "filterHighVolumeCategories",
      "starterCode": "/**\n * Filters grouped category totals using a HAVING-style threshold and sorts alphabetically.\n * @param {Object<string, number>} groupedTotals\n * @param {number} minTotal\n * @returns {Array<{category: string, total: number}>}\n */\nfunction filterHighVolumeCategories(groupedTotals, minTotal) {\n  // Implement here\n}",
      "referenceSolution": "function filterHighVolumeCategories(groupedTotals, minTotal) {\n  // Convert object to [category, total] pairs, filter by HAVING threshold, and sort A-Z\n  return Object.entries(groupedTotals)\n    .filter(([, total]) => total >= minTotal)\n    .map(([category, total]) => ({ category, total }))\n    .sort((a, b) => a.category.localeCompare(b.category));\n}",
      "hints": [
        "Use `Object.entries(groupedTotals)` to get `[category, total]` pairs.",
        "Chain `.filter(...)`, `.map(...)`, and `.sort((a, b) => a.category.localeCompare(b.category))`."
      ],
      "tests": [
        {
          "description": "Keeps categories meeting minTotal sorted alphabetically",
          "input": [
            {
              "TECH": 500,
              "FOOD": 80,
              "ENERGY": 300
            },
            200
          ],
          "expected": [
            {
              "category": "ENERGY",
              "total": 300
            },
            {
              "category": "TECH",
              "total": 500
            }
          ]
        },
        {
          "description": "Returns empty array when no category meets minTotal",
          "input": [
            {
              "BOOKS": 50,
              "GAMES": 40
            },
            100
          ],
          "expected": []
        },
        {
          "description": "Includes exact boundary match when minTotal is 100",
          "input": [
            {
              "BOOKS": 100,
              "GAMES": 99
            },
            100
          ],
          "expected": [
            {
              "category": "BOOKS",
              "total": 100
            }
          ]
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
      "problemStatement": "<p>Write <code>checkFirstNormalForm(rows, columnName)</code> to check First Normal Form (1NF): every cell must hold a single atomic value (no arrays or comma-separated lists).</p>\n      <ul>\n        <li>Inspect <code>row[columnName]</code> for each row <code>{ id, ... }</code>.</li>\n        <li>A row violates 1NF if <code>Array.isArray(val)</code> or if <code>typeof val === 'string' &amp;&amp; val.includes(',')</code>.</li>\n        <li>Return <code>{ is1NF: failingRowIds.length === 0, failingRowIds }</code>.</li>\n      </ul>",
      "functionName": "checkFirstNormalForm",
      "starterCode": "/**\n * Audits a table column for First Normal Form (1NF) atomicity violations.\n * @param {Array<Object>} rows\n * @param {string} columnName\n * @returns {{ is1NF: boolean, failingRowIds: Array<number|string> }}\n */\nfunction checkFirstNormalForm(rows, columnName) {\n  // Implement here\n}",
      "referenceSolution": "function checkFirstNormalForm(rows, columnName) {\n  const failingRowIds = [];\n\n  for (const row of rows) {\n    const val = row[columnName];\n    // 1NF requires atomic values: arrays or comma-separated strings violate 1NF\n    const isMultiValued = Array.isArray(val) || (typeof val === 'string' && val.includes(','));\n    if (isMultiValued) {\n      failingRowIds.push(row.id);\n    }\n  }\n\n  return {\n    is1NF: failingRowIds.length === 0,\n    failingRowIds\n  };\n}",
      "hints": [
        "Check `Array.isArray(val) || (typeof val === 'string' && val.includes(','))`.",
        "Push `row.id` to `failingRowIds` whenever a row fails the check."
      ],
      "tests": [
        {
          "description": "Flags arrays and comma-separated values as 1NF violations",
          "input": [
            [
              {
                "id": 1,
                "tags": "sql"
              },
              {
                "id": 2,
                "tags": "sql,js"
              },
              {
                "id": 3,
                "tags": [
                  "a",
                  "b"
                ]
              }
            ],
            "tags"
          ],
          "expected": {
            "is1NF": false,
            "failingRowIds": [
              2,
              3
            ]
          }
        },
        {
          "description": "Passes when every row holds a single atomic value",
          "input": [
            [
              {
                "id": 1,
                "tags": "sql"
              },
              {
                "id": 2,
                "tags": "react"
              }
            ],
            "tags"
          ],
          "expected": {
            "is1NF": true,
            "failingRowIds": []
          }
        },
        {
          "description": "Passes on empty table",
          "input": [
            [],
            "tags"
          ],
          "expected": {
            "is1NF": true,
            "failingRowIds": []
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
      "problemStatement": "<p>Write <code>buildParameterizedInsert(tableName, data)</code> to generate a SQL-injection-safe parameterized <code>INSERT</code> query.</p>\n      <ul>\n        <li>Extract <code>keys = Object.keys(data)</code> and <code>values = Object.values(data)</code>.</li>\n        <li>Build placeholders <code>$1, $2, ...</code> matching the length of <code>keys</code>.</li>\n        <li>Return <code>{ sql: `INSERT INTO ${tableName} (${keys.join(', ')}) VALUES (${placeholders.join(', ')})`, values }</code>.</li>\n      </ul>",
      "functionName": "buildParameterizedInsert",
      "starterCode": "/**\n * Builds a parameterized SQL INSERT statement with $1, $2... placeholders.\n * @param {string} tableName\n * @param {Object} data\n * @returns {{ sql: string, values: Array<any> }}\n */\nfunction buildParameterizedInsert(tableName, data) {\n  // Implement here\n}",
      "referenceSolution": "function buildParameterizedInsert(tableName, data) {\n  const keys = Object.keys(data);\n  const values = Object.values(data);\n  // Create $1, $2, ... placeholders instead of interpolating values directly into SQL\n  const placeholders = keys.map((_, idx) => `$${idx + 1}`);\n\n  const sql = `INSERT INTO ${tableName} (${keys.join(', ')}) VALUES (${placeholders.join(', ')})`;\n  return { sql, values };\n}",
      "hints": [
        "Use `Object.keys(data)` for columns and `Object.values(data)` for the bound `values` array.",
        "Generate placeholders with `keys.map((_, idx) => `$${idx + 1}`)`."
      ],
      "tests": [
        {
          "description": "Builds parameterized INSERT for users table",
          "input": [
            "users",
            {
              "name": "Asha",
              "role": "ADMIN"
            }
          ],
          "expected": {
            "sql": "INSERT INTO users (name, role) VALUES ($1, $2)",
            "values": [
              "Asha",
              "ADMIN"
            ]
          }
        },
        {
          "description": "Safely keeps suspicious input inside values array instead of SQL string",
          "input": [
            "orders",
            {
              "symbol": "AAPL'); DROP TABLE orders;--"
            }
          ],
          "expected": {
            "sql": "INSERT INTO orders (symbol) VALUES ($1)",
            "values": [
              "AAPL'); DROP TABLE orders;--"
            ]
          }
        },
        {
          "description": "Handles three columns cleanly",
          "input": [
            "holdings",
            {
              "user_id": 1,
              "symbol": "MSFT",
              "qty": 5
            }
          ],
          "expected": {
            "sql": "INSERT INTO holdings (user_id, symbol, qty) VALUES ($1, $2, $3)",
            "values": [
              1,
              "MSFT",
              5
            ]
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
      "problemStatement": "<p><strong>Capstone 0:</strong> Write <code>validateAndExecuteOrder(account, order, price)</code> to validate and execute a single BUY or SELL trade.</p>\n      <ul>\n        <li><code>account</code> is <code>{ cashBalance, sharesHeld }</code>; <code>order</code> is <code>{ side: 'BUY'|'SELL', qty }</code>; <code>price</code> is a positive number.</li>\n        <li>If <code>order.qty &lt;= 0</code> or <code>price &lt;= 0</code>, return <code>{ ok: false, reason: 'INVALID_INPUT' }</code>.</li>\n        <li>Compute <code>orderCost = Number((order.qty * price).toFixed(2))</code>.</li>\n        <li>For <code>'BUY'</code>: if <code>account.cashBalance &lt; orderCost</code>, return <code>{ ok: false, reason: 'INSUFFICIENT_CASH' }</code>; else return <code>{ ok: true, cashBalance: Number((account.cashBalance - orderCost).toFixed(2)), sharesHeld: account.sharesHeld + order.qty }</code>.</li>\n        <li>For <code>'SELL'</code>: if <code>account.sharesHeld &lt; order.qty</code>, return <code>{ ok: false, reason: 'INSUFFICIENT_SHARES' }</code>; else return <code>{ ok: true, cashBalance: Number((account.cashBalance + orderCost).toFixed(2)), sharesHeld: account.sharesHeld - order.qty }</code>.</li>\n        <li>For any other <code>side</code>, return <code>{ ok: false, reason: 'INVALID_SIDE' }</code>.</li>\n      </ul>",
      "functionName": "validateAndExecuteOrder",
      "starterCode": "/**\n * Capstone 0: Validates and settles a single BUY or SELL order against account balances.\n * @param {{cashBalance: number, sharesHeld: number}} account\n * @param {{side: 'BUY'|'SELL', qty: number}} order\n * @param {number} price\n * @returns {Object}\n */\nfunction validateAndExecuteOrder(account, order, price) {\n  // Implement here\n}",
      "referenceSolution": "function validateAndExecuteOrder(account, order, price) {\n  // Reject non-positive quantities or prices up front\n  if (order.qty <= 0 || price <= 0) {\n    return { ok: false, reason: 'INVALID_INPUT' };\n  }\n\n  const orderCost = Number((order.qty * price).toFixed(2));\n\n  // Handle BUY: ensure enough cash, then subtract cash and add shares\n  if (order.side === 'BUY') {\n    if (account.cashBalance < orderCost) {\n      return { ok: false, reason: 'INSUFFICIENT_CASH' };\n    }\n    return {\n      ok: true,\n      cashBalance: Number((account.cashBalance - orderCost).toFixed(2)),\n      sharesHeld: account.sharesHeld + order.qty\n    };\n  }\n\n  // Handle SELL: ensure enough shares, then add cash and subtract shares\n  if (order.side === 'SELL') {\n    if (account.sharesHeld < order.qty) {\n      return { ok: false, reason: 'INSUFFICIENT_SHARES' };\n    }\n    return {\n      ok: true,\n      cashBalance: Number((account.cashBalance + orderCost).toFixed(2)),\n      sharesHeld: account.sharesHeld - order.qty\n    };\n  }\n\n  return { ok: false, reason: 'INVALID_SIDE' };\n}",
      "hints": [
        "Guard invalid `qty` or `price` first, then compute `orderCost = Number((order.qty * price).toFixed(2))`.",
        "Branch on `order.side === 'BUY'` and `order.side === 'SELL'` without mutating `account`."
      ],
      "tests": [
        {
          "description": "Executes valid BUY order and updates cash and shares",
          "input": [
            {
              "cashBalance": 1000,
              "sharesHeld": 2
            },
            {
              "side": "BUY",
              "qty": 3
            },
            150
          ],
          "expected": {
            "ok": true,
            "cashBalance": 550,
            "sharesHeld": 5
          }
        },
        {
          "description": "Rejects BUY order when cashBalance is too low",
          "input": [
            {
              "cashBalance": 200,
              "sharesHeld": 0
            },
            {
              "side": "BUY",
              "qty": 2
            },
            150
          ],
          "expected": {
            "ok": false,
            "reason": "INSUFFICIENT_CASH"
          }
        },
        {
          "description": "Executes valid SELL order and adds proceeds to cashBalance",
          "input": [
            {
              "cashBalance": 500,
              "sharesHeld": 4
            },
            {
              "side": "SELL",
              "qty": 3
            },
            100
          ],
          "expected": {
            "ok": true,
            "cashBalance": 800,
            "sharesHeld": 1
          }
        }
      ]
    }
  ]
};
})(window);
