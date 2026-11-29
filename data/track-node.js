/**
 * Dataford Full-Stack Enterprise Academy
 * Track 2: Node.js Runtime Internals & High-Throughput Systems
 * 50 Progressive Units + Capstone 2 (NexusTrade Market Ingestion & Streaming Engine)
 */
window.TRACK_DATA = window.TRACK_DATA || {};

window.TRACK_DATA['track-node'] = {
  id: 'track-node',
  title: 'Track 2: Node.js Runtime Internals & High-Throughput Systems',
  description: 'Master V8 memory & hidden classes, Libuv 6-phase event loop, stream backpressure, Worker Threads, Atomics, heap profiling, and NexusTrade streaming engines.',
  icon: '🟢',
  capstone: {
    id: 'capstone-node-2',
    title: 'Capstone 2: NexusTrade High-Throughput Market Ingestion & Streaming Engine',
    project: 'NexusTrade Enterprise',
    estimatedHours: '14–18 hours',
    summary: 'Architect and build a zero-drop, bounded-memory market tick ingestion daemon in pure Node.js capable of ingesting 50,000+ binary/NDJSON frames per second, enforcing backpressure across Transform/Writable pipelines, offloading OHLCV candle aggregation to Worker Threads via SharedArrayBuffer, persisting a CRC-verified Write-Ahead Log (WAL), and draining gracefully on SIGTERM.',
    architectureDiagram: `flowchart LR
    EX["Exchange TCP/WebSocket Feeds<br/>(50k ticks/sec Burst)"] --> FR["Length-Prefixed / NDJSON<br/>Binary Frame Decoder"]
    FR --> DEDUP["Bounded Sliding-Window<br/>Sequence Deduplicator"]
    DEDUP --> RB["Fixed Ring Buffer &<br/>CoDel Load Shedder"]
    RB -->|Backpressure pause/drain| WAL["Append-Only WAL<br/>(CRC32 + Segment Rotation)"]
    RB -->|Transferable / SharedArrayBuffer| WT["Worker Thread Pool<br/>(OHLCV & Risk Shards)"]
    WT --> SINK["Batch _writev Sink<br/>(PostgreSQL / Redis Stream)"]
    FR -->|Malformed / Poison Pill| DLQ["Bounded Dead-Letter<br/>Quarantine & Replay"]`,
    techStack: [
      'Node.js 22+ Streams (`Readable`, `Transform`, `Writable`, `stream.pipeline`)',
      'Binary `Buffer` Slab Pooling & LEB128/TLV Framing',
      'Worker Threads, `MessageChannel`, `SharedArrayBuffer` & `Atomics`',
      'Write-Ahead Log (WAL) with CRC Checksums & Segment Compaction',
      'Adaptive Circuit Breakers, CoDel Load Shedding & `AsyncLocalStorage`'
    ],
    steps: [
      {
        step: 1,
        title: 'Binary Frame Decoder & Memory-Safe Bounds Guard',
        description: 'Implement a chunk-boundary-safe `Transform` stream parsing LEB128 length-prefixed TLV and NDJSON frames without Buffer slab leaks or integer overflow crashes.',
        deliverables: [
          'Zero-allocation slice decoder for split TCP packets',
          'Strict `uint32` length bounds validation and Dead-Letter routing for malformed frames'
        ]
      },
      {
        step: 2,
        title: 'Bounded Ring Buffer & Backpressure Pipeline',
        description: 'Connect ingestion to storage using `stream.pipeline()` with explicit `highWaterMark` tuning, `_writev` vectored cork/uncork batching, and `drain` event signaling.',
        deliverables: [
          'Backpressure controller keeping RSS heap growth flat under 10x consumer slowdown',
          'Guaranteed FD/stream destruction on downstream errors via `pipeline()`'
        ]
      },
      {
        step: 3,
        title: 'Worker Thread Shard Pool & SharedArrayBuffer Metrics',
        description: 'Route incoming ticks by symbol using a Consistent Hash Ring across `Worker` threads for lock-free OHLCV candle reduction and `Atomics` telemetry counters.',
        deliverables: [
          'Consistent hashing router with virtual nodes minimizing shard churn',
          'Zero-copy `Transferable` handoff and lock-free `Atomics.compareExchange` counters'
        ]
      },
      {
        step: 4,
        title: 'Crash-Safe Write-Ahead Log (WAL) & Sequence Gap Recovery',
        description: 'Persist sequenced market ticks to an append-only WAL with per-record CRC verification, torn-tail truncation on restart, and gap-fill detection.',
        deliverables: [
          'CRC-protected WAL segment writer and automatic rotation at 64MB boundaries',
          'Deterministic crash recovery replaying valid prefix frames'
        ]
      },
      {
        step: 5,
        title: 'Event-Loop Lag Guard, Adaptive Load Shedding & SIGTERM Drain',
        description: 'Instrument `monitorEventLoopDelay` and CoDel sojourn-time load shedding to protect critical `ORDER` frames while shedding stale `QUOTE` frames during spikes.',
        deliverables: [
          'P99 event-loop lag < 15ms under simulated CPU spike',
          'Graceful `SIGTERM` hook flushing corked buffers and closing sockets within grace SLA'
        ]
      }
    ],
    acceptanceCriteria: [
      'Sustains 50,000 messages/sec on a 4-core container with event loop lag p99 <= 15ms.',
      'Zero memory leak over a 30-minute soak test (Old-Space heap variance < 5% after warmup).',
      'Producer pauses automatically when consumer `highWaterMark` saturates and resumes on `drain` without dropping `CRITICAL` ticks.',
      'Corrupted tail bytes in WAL after simulated `SIGKILL` truncate cleanly with zero valid record loss.',
      'Worker thread crash respawns cleanly while keeping remaining shards healthy and reporting failed batches to DLQ.',
      'Process exits with code `0` within 5,000ms of `SIGTERM` with zero in-flight WAL acks lost.'
    ],
    mendixComparison: 'In Mendix, high-volume ingestion relies on JVM Microflow loops or Scheduled Events pulling from staging tables—causing thread exhaustion, GC stop-the-world pauses, and database lock contention. Node.js handles socket multiplexing non-blockingly in Libuv, enforces memory ceilings via Stream backpressure, and isolates CPU work into dedicated V8 Worker isolates.'
  },
  challenges: [
    // =========================================================================
    // TIER 1: V8 Engine, Memory Model & Execution Stack (Units 01–08)
    // =========================================================================
    {
      id: 'node-01',
      title: 'V8 Call Stack & Stack Overflow Budget Tracker',
      tier: 'Tier 1: V8 Engine & Execution Stack',
      difficulty: 'Beginner',
      xp: 100,
      conceptExplanation: `
        <p>Every JavaScript execution context in Node.js runs on a single main thread inside a <strong>V8 Isolate</strong>. Synchronous function invocations push <strong>Stack Frames</strong> onto a fixed-size LIFO call stack (typically ~10,000–15,000 frames depending on local variable count and V8 flags like <code>--stack-size</code>).</p>
        <h4>How V8 Allocates Stack Frames</h4>
        <ul>
          <li>Each synchronous call allocates a frame containing the return instruction pointer, arguments, saved registers, and local primitive values (or pointers to heap objects).</li>
          <li>When a function returns (or throws an uncaught exception), its frame pops cleanly in <code>O(1)</code> time.</li>
          <li>Unbounded recursion or deeply nested synchronous parsing (such as recursive AST walking or unguarded tree traversal) exhausts the stack guard limit, causing V8 to throw <code>RangeError: Maximum call stack size exceeded</code>.</li>
        </ul>
        <p>In high-throughput financial engines like <strong>NexusTrade</strong>, deep recursive order-book tree walkers must track stack depth budgets or rewrite deep paths iteratively with an explicit heap-allocated stack.</p>
      `,
      mendixRosetta: {
        title: 'Mendix Equivalent: Microflow Call Hierarchy & Recursion Guard',
        explanation: 'In Mendix Runtime (JVM), calling a Sub-Microflow pushes a stack frame onto the Java thread call stack along with an IContext frame. Recursive Microflows without a depth counter throw a Java StackOverflowError and crash the active request thread—just like unguarded synchronous recursion in V8.'
      },
      interviewQuestion: {
        targetFirms: 'Amazon / Uber / Razorpay',
        question: 'Why does synchronous recursion throw "Maximum call stack size exceeded", whereas recursive setTimeout or Promise chains do not?',
        whatInterviewerExpects: 'Clear distinction between synchronous V8 call stack frames vs heap-allocated callback queues scheduled across Libuv / microtask ticks, plus awareness of V8 tail-call status (removed in V8) and heap OOM risk of infinite Promise recursion.',
        trapToAvoid: 'Claiming ES6 Tail Call Optimization (PTC) solves recursion in Node.js—V8 intentionally does NOT enable PTC in production.',
        modelAnswer: 'Synchronous recursion keeps every parent stack frame alive on the fixed V8 thread stack until the base case returns, hitting the ~1MB stack limit. By contrast, scheduling the next step via <code>setImmediate</code> or <code>setTimeout</code> lets the current call stack unwind completely to zero frames, storing only a lightweight closure object on the V8 heap to be invoked in a future Libuv tick. Note that recursive <code>Promise.then()</code> also unwinds the call stack, though an infinite microtask loop will starve I/O forever and eventually exhaust heap memory.'
      },
      problemStatement: `
        <p>Implement <code>analyzeCallStackTrace(events, maxDepth)</code> to simulate V8 call stack execution for NexusTrade's expression evaluator.</p>
        <p>Given an array of trace events <code>{ type: 'enter' | 'exit', fn: string }</code> and an integer <code>maxDepth</code>:</p>
        <ul>
          <li>On <code>'enter'</code>, push <code>fn</code> onto the active stack. Update <code>maxDepthReached</code>. If stack length exceeds <code>maxDepth</code> for the first time, set <code>overflowed = true</code> and record <code>overflowFn = fn</code>.</li>
          <li>On <code>'exit'</code>, pop the top frame if the stack is non-empty.</li>
          <li>Return <code>{ maxDepthReached, overflowed, overflowFn, remainingStack }</code> (where <code>overflowFn</code> is <code>null</code> if no overflow occurred).</li>
        </ul>
        <pre><code>analyzeCallStackTrace(
  [{ type: 'enter', fn: 'main' }, { type: 'enter', fn: 'calc' }, { type: 'exit', fn: 'calc' }],
  2
)
// => { maxDepthReached: 2, overflowed: false, overflowFn: null, remainingStack: ['main'] }</code></pre>
      `,
      functionName: 'analyzeCallStackTrace',
      starterCode: `/**
 * Simulates V8 Call Stack push/pop lifecycle and detects stack budget overflow.
 * @param {Array<{type: 'enter'|'exit', fn: string}>} events
 * @param {number} maxDepth
 * @returns {{maxDepthReached: number, overflowed: boolean, overflowFn: string|null, remainingStack: string[]}}
 */
function analyzeCallStackTrace(events, maxDepth) {
  // Implement
}`,
      referenceSolution: `function analyzeCallStackTrace(events, maxDepth) {
  const stack = [];
  let maxDepthReached = 0;
  let overflowed = false;
  let overflowFn = null;

  for (let i = 0; i < events.length; i++) {
    const ev = events[i];
    if (ev.type === 'enter') {
      stack.push(ev.fn);
      if (stack.length > maxDepthReached) {
        maxDepthReached = stack.length;
      }
      if (!overflowed && stack.length > maxDepth) {
        overflowed = true;
        overflowFn = ev.fn;
      }
    } else if (ev.type === 'exit' && stack.length > 0) {
      stack.pop();
    }
  }

  return {
    maxDepthReached,
    overflowed,
    overflowFn,
    remainingStack: stack
  };
}`,
      hints: [
        'Maintain a plain array as a LIFO stack; push on "enter" and pop on "exit" when non-empty.',
        'Only capture overflowFn the first time stack.length exceeds maxDepth so you pinpoint the exact violating frame.'
      ],
      tests: [
        {
          description: 'Tracks peak depth without overflow and returns remaining unclosed frames',
          input: [[{ type: 'enter', fn: 'main' }, { type: 'enter', fn: 'parse' }, { type: 'exit', fn: 'parse' }], 3],
          expected: { maxDepthReached: 2, overflowed: false, overflowFn: null, remainingStack: ['main'] }
        },
        {
          description: 'Detects exact first frame that exceeds maxDepth budget',
          input: [[{ type: 'enter', fn: 'a' }, { type: 'enter', fn: 'b' }, { type: 'enter', fn: 'c' }, { type: 'enter', fn: 'd' }], 2],
          expected: { maxDepthReached: 4, overflowed: true, overflowFn: 'c', remainingStack: ['a', 'b', 'c', 'd'] }
        },
        {
          description: 'Handles empty trace and redundant exit events safely',
          input: [[{ type: 'exit', fn: 'orphan' }], 1],
          expected: { maxDepthReached: 0, overflowed: false, overflowFn: null, remainingStack: [] }
        }
      ]
    },
    {
      id: 'node-02',
      title: 'V8 Hidden Classes (Maps) & Inline Cache Classifier',
      tier: 'Tier 1: V8 Engine & Execution Stack',
      difficulty: 'Beginner',
      xp: 100,
      conceptExplanation: `
        <p>JavaScript is dynamically typed, yet V8 executes property reads like <code>order.price</code> at near-C++ speed. How? Instead of performing slow hash-table dictionary lookups on every access, V8 dynamically assigns each object an internal <strong>Hidden Class</strong> (called a <code>Map</code> inside V8).</p>
        <h4>Hidden Class Transitions & Inline Caching (IC)</h4>
        <ul>
          <li>Adding properties in the <strong>exact same order</strong> lets objects share a single Hidden Class transition chain (<code>Map0 -> Map1(price) -> Map2(price, symbol)</code>).</li>
          <li>V8's <strong>Inline Cache (IC)</strong> remembers the memory offset for that Hidden Class at each call site:
            <ul>
              <li><strong>Monomorphic (1 shape):</strong> Direct memory offset load—fastest possible path!</li>
              <li><strong>Polymorphic (2–4 shapes):</strong> Small linear cache check across observed shapes.</li>
              <li><strong>Megamorphic (&gt;4 shapes):</strong> Cache overflows to a slower global hash lookup and prevents TurboFan optimization.</li>
            </ul>
          </li>
        </ul>
      `,
      mendixRosetta: {
        title: 'Mendix Equivalent: Strongly Typed Domain Model Entities vs Dynamic JSON',
        explanation: 'Mendix Domain Model Entities compile into rigid Java class metadata with fixed attribute slots at build time. JavaScript objects lack compile-time structs, so V8 constructs Hidden Classes at runtime whenever you initialize properties consistently in constructors.'
      },
      interviewQuestion: {
        targetFirms: 'Google / Meta / Flipkart',
        question: 'Why does initializing properties in different orders or using `delete obj.prop` hurt V8 performance in hot loops?',
        whatInterviewerExpects: 'Explanation of V8 Hidden Class transition trees, Inline Cache degradation from Monomorphic to Megamorphic, and `delete` transitioning an object into slow Dictionary (Hash) Mode.',
        trapToAvoid: 'Saying V8 uses hash maps for all JS objects—fast properties use fixed-offset arrays backed by Hidden Classes.',
        modelAnswer: 'Every distinct property insertion order forks a new branch in V8’s Hidden Class transition tree, producing different <code>Map</code> pointers for structurally similar objects. A hot function accessing <code>tick.price</code> then degrades from Monomorphic (1 Map, 1 offset) to Polymorphic (2–4 Maps) or Megamorphic (&gt;4 Maps), disabling TurboFan specialization. Worse, <code>delete obj.prop</code> forces V8 to abandon fast offset-based properties altogether and convert the object into slow Hash/Dictionary mode; setting <code>obj.prop = undefined</code> preserves the Hidden Class.'
      },
      problemStatement: `
        <p>Implement <code>classifyV8ShapeTransition(objects)</code> where <code>objects</code> is an array of property-initialization sequences (each an array of property names added in order, e.g. <code>['id', 'price']</code>).</p>
        <ul>
          <li>Build the Hidden Class transition prefix tree: each unique prefix path (e.g. <code>'id'</code>, <code>'id|price'</code>) is one shape node.</li>
          <li>Ignore empty property lists for final shapes unless an object has <code>[]</code> (represented as <code>'ROOT'</code>). Wait: for clarity, every non-empty sequence ends at its joined path <code>props.join('|')</code>, and empty <code>[]</code> ends at <code>'EMPTY'</code> (without adding to non-empty intermediate nodes, or treating <code>'EMPTY'</code> as a distinct final shape). Let's keep all inputs non-empty or handle empty array as final shape <code>'EMPTY'</code>!</li>
          <li>Classify <code>icState</code> based on <code>uniqueFinalShapes</code> count: <code>0 => 'UNINITIALIZED'</code>, <code>1 => 'MONOMORPHIC'</code>, <code>2..4 => 'POLYMORPHIC'</code>, <code>>= 5 => 'MEGAMORPHIC'</code>.</li>
          <li>Return <code>{ icState, uniqueFinalShapes, totalShapeNodes, finalShapes }</code> where <code>finalShapes</code> preserves first-seen order.</li>
        </ul>
        <pre><code>classifyV8ShapeTransition([['sym', 'px'], ['sym', 'px']])
// => { icState: 'MONOMORPHIC', uniqueFinalShapes: 1, totalShapeNodes: 2, finalShapes: ['sym|px'] }</code></pre>
      `,
      functionName: 'classifyV8ShapeTransition',
      starterCode: `/**
 * Tracks V8 Hidden Class transition nodes and classifies Inline Cache (IC) state.
 * @param {string[][]} objects
 * @returns {{icState: string, uniqueFinalShapes: number, totalShapeNodes: number, finalShapes: string[]}}
 */
function classifyV8ShapeTransition(objects) {
  // Implement
}`,
      referenceSolution: `function classifyV8ShapeTransition(objects) {
  if (!Array.isArray(objects) || objects.length === 0) {
    return {
      icState: 'UNINITIALIZED',
      uniqueFinalShapes: 0,
      totalShapeNodes: 0,
      finalShapes: []
    };
  }

  const shapeNodes = new Set();
  const finalShapesSet = new Set();
  const finalShapes = [];

  for (let i = 0; i < objects.length; i++) {
    const props = objects[i];
    if (!props || props.length === 0) {
      shapeNodes.add('EMPTY');
      if (!finalShapesSet.has('EMPTY')) {
        finalShapesSet.add('EMPTY');
        finalShapes.push('EMPTY');
      }
      continue;
    }

    let path = '';
    for (let j = 0; j < props.length; j++) {
      path = j === 0 ? props[j] : path + '|' + props[j];
      shapeNodes.add(path);
    }

    if (!finalShapesSet.has(path)) {
      finalShapesSet.add(path);
      finalShapes.push(path);
    }
  }

  const uniqueFinalShapes = finalShapes.length;
  let icState = 'MEGAMORPHIC';
  if (uniqueFinalShapes === 0) icState = 'UNINITIALIZED';
  else if (uniqueFinalShapes === 1) icState = 'MONOMORPHIC';
  else if (uniqueFinalShapes <= 4) icState = 'POLYMORPHIC';

  return {
    icState,
    uniqueFinalShapes,
    totalShapeNodes: shapeNodes.size,
    finalShapes
  };
}`,
      hints: [
        'Track every intermediate property prefix joined by "|" inside a Set to count totalShapeNodes.',
        'Record only each object’s final path in finalShapes (preserving first-seen order) to determine MONOMORPHIC vs POLYMORPHIC vs MEGAMORPHIC.'
      ],
      tests: [
        {
          description: 'Consistent property order stays Monomorphic and shares all shape nodes',
          input: [[['sym', 'price', 'qty'], ['sym', 'price', 'qty']]],
          expected: { icState: 'MONOMORPHIC', uniqueFinalShapes: 1, totalShapeNodes: 3, finalShapes: ['sym|price|qty'] }
        },
        {
          description: 'Swapped property insertion order forks the transition tree into Polymorphic state',
          input: [[['sym', 'price'], ['price', 'sym']]],
          expected: { icState: 'POLYMORPHIC', uniqueFinalShapes: 2, totalShapeNodes: 4, finalShapes: ['sym|price', 'price|sym'] }
        },
        {
          description: 'Five distinct shapes degrade Inline Cache to Megamorphic',
          input: [[['a'], ['b'], ['c'], ['d'], ['e']]],
          expected: { icState: 'MEGAMORPHIC', uniqueFinalShapes: 5, totalShapeNodes: 5, finalShapes: ['a', 'b', 'c', 'd', 'e'] }
        },
        {
          description: 'Empty objects array reports Uninitialized IC state',
          input: [[]],
          expected: { icState: 'UNINITIALIZED', uniqueFinalShapes: 0, totalShapeNodes: 0, finalShapes: [] }
        }
      ]
    },
    {
      id: 'node-03',
      title: 'V8 Young-Gen Scavenge GC (Cheney Semi-Space)',
      tier: 'Tier 1: V8 Engine & Execution Stack',
      difficulty: 'Beginner',
      xp: 100,
      conceptExplanation: `
        <p>V8's Orinoco Garbage Collector follows the <strong>Generational Hypothesis</strong>: most allocated objects (closures, JSON DTOs, short-lived promises) die young. V8 divides the heap into a small <strong>New Space (Young Generation)</strong> and a large <strong>Old Space</strong>.</p>
        <h4>How the Scavenger Works (Cheney's Algorithm)</h4>
        <ul>
          <li>New Space is split into two equal semi-spaces: <strong>From-Space</strong> (active allocations) and <strong>To-Space</strong> (empty).</li>
          <li>When From-Space fills up, a fast Minor GC (<em>Scavenge</em>) traces live objects starting from GC roots, copies only live objects into To-Space (compacting them contiguously!), and swaps the semi-spaces.</li>
          <li>Dead objects are never visited—making Scavenge runtime proportional only to <em>live</em> objects, not dead garbage!</li>
          <li>Objects that survive <code>maxAge</code> Scavenge cycles (typically 2 cycles in V8) are <strong>promoted to Old Space</strong> so they aren't copied repeatedly.</li>
        </ul>
      `,
      mendixRosetta: {
        title: 'Mendix Equivalent: JVM G1GC Eden/Survivor Regions',
        explanation: 'Mendix runs on the JVM whose G1/ZGC garbage collectors also divide memory into Young (Eden + Survivor) and Tenured/Old generations. High request-object churn in Microflows triggers frequent minor collections just like short-lived HTTP JSON parsing in Node.js.'
      },
      interviewQuestion: {
        targetFirms: 'Amazon / Netflix / Atlassian',
        question: 'Explain why increasing `--max-semi-space-size` can dramatically reduce GC CPU overhead in high-throughput Node.js services, and what the tradeoff is.',
        whatInterviewerExpects: 'Understanding of Scavenger promotion threshold, premature promotion into Old Space when semi-space is too small, and the RAM vs Mark-Sweep pause tradeoff.',
        trapToAvoid: 'Saying larger New Space causes slower Scavenges because there is more garbage—Scavenge cost depends on LIVE objects, not dead objects.',
        modelAnswer: 'By default V8 caps New Space semi-spaces relatively small (~16MB–32MB). Under high request concurrency (e.g. 5,000 req/s parsing JSON payloads), in-flight request objects live long enough to overflow From-Space and get prematurely promoted into Old Space. Old Space requires expensive Major Mark-Sweep-Compact cycles. Raising <code>--max-semi-space-size</code> (e.g. to 64MB–128MB) lets short-lived request trees die naturally inside Young Gen before promotion, trading slightly higher baseline RSS memory for dramatically fewer Major GC pauses.'
      },
      problemStatement: `
        <p>Implement <code>simulateScavengeGC(objects, reachableIds, maxAge)</code> to execute one V8 Minor GC Scavenge cycle.</p>
        <ul>
          <li><code>objects</code>: array of <code>{ id: string, bytes: number, age: number }</code> currently in From-Space.</li>
          <li><code>reachableIds</code>: array of <code>id</code> strings reachable from GC roots.</li>
          <li>Objects not in <code>reachableIds</code> are collected; sum their bytes into <code>collectedBytes</code>.</li>
          <li>For each reachable object (preserving input order), compute <code>nextAge = obj.age + 1</code>. If <code>nextAge &gt;= maxAge</code>, promote it (add <code>id</code> to <code>promotedIds</code> and <code>bytes</code> to <code>promotedBytes</code>); otherwise move it to <code>toSpace</code> with updated <code>age: nextAge</code> and sum into <code>toSpaceBytes</code>.</li>
        </ul>
        <pre><code>simulateScavengeGC(
  [{ id: 'req1', bytes: 120, age: 0 }, { id: 'tmp', bytes: 80, age: 0 }, { id: 'sess', bytes: 200, age: 1 }],
  ['req1', 'sess'],
  2
)
// => { toSpace: [{ id: 'req1', bytes: 120, age: 1 }], promotedIds: ['sess'], collectedBytes: 80, toSpaceBytes: 120, promotedBytes: 200 }</code></pre>
      `,
      functionName: 'simulateScavengeGC',
      starterCode: `/**
 * Simulates one Cheney semi-space Scavenge GC cycle with Old-Space promotion.
 * @param {Array<{id: string, bytes: number, age: number}>} objects
 * @param {string[]} reachableIds
 * @param {number} maxAge
 * @returns {{toSpace: Array<{id: string, bytes: number, age: number}>, promotedIds: string[], collectedBytes: number, toSpaceBytes: number, promotedBytes: number}}
 */
function simulateScavengeGC(objects, reachableIds, maxAge) {
  // Implement
}`,
      referenceSolution: `function simulateScavengeGC(objects, reachableIds, maxAge) {
  const liveSet = new Set(reachableIds);
  const toSpace = [];
  const promotedIds = [];
  let collectedBytes = 0;
  let toSpaceBytes = 0;
  let promotedBytes = 0;

  for (let i = 0; i < objects.length; i++) {
    const obj = objects[i];
    if (!liveSet.has(obj.id)) {
      collectedBytes += obj.bytes;
      continue;
    }

    const nextAge = obj.age + 1;
    if (nextAge >= maxAge) {
      promotedIds.push(obj.id);
      promotedBytes += obj.bytes;
    } else {
      toSpace.push({ id: obj.id, bytes: obj.bytes, age: nextAge });
      toSpaceBytes += obj.bytes;
    }
  }

  return {
    toSpace,
    promotedIds,
    collectedBytes,
    toSpaceBytes,
    promotedBytes
  };
}`,
      hints: [
        'Convert reachableIds into a Set for O(1) reachability checks while iterating objects.',
        'Increment age for surviving objects first; promote when nextAge >= maxAge, otherwise push a cloned object with updated age to toSpace.'
      ],
      tests: [
        {
          description: 'Separates dead garbage, surviving To-Space copies, and Old-Space promotions',
          input: [
            [
              { id: 'req1', bytes: 120, age: 0 },
              { id: 'tmp', bytes: 80, age: 0 },
              { id: 'sess', bytes: 200, age: 1 }
            ],
            ['req1', 'sess'],
            2
          ],
          expected: {
            toSpace: [{ id: 'req1', bytes: 120, age: 1 }],
            promotedIds: ['sess'],
            collectedBytes: 80,
            toSpaceBytes: 120,
            promotedBytes: 200
          }
        },
        {
          description: 'Collects 100% of From-Space when nothing is reachable',
          input: [[{ id: 'a', bytes: 50, age: 0 }, { id: 'b', bytes: 150, age: 1 }], [], 2],
          expected: { toSpace: [], promotedIds: [], collectedBytes: 200, toSpaceBytes: 0, promotedBytes: 0 }
        },
        {
          description: 'Promotes immediately when maxAge is 1',
          input: [[{ id: 'cfg', bytes: 64, age: 0 }], ['cfg'], 1],
          expected: { toSpace: [], promotedIds: ['cfg'], collectedBytes: 0, toSpaceBytes: 0, promotedBytes: 64 }
        }
      ]
    },
    {
      id: 'node-04',
      title: 'Shared Closure Context Retention & Memory Leaks',
      tier: 'Tier 1: V8 Engine & Execution Stack',
      difficulty: 'Beginner',
      xp: 100,
      conceptExplanation: `
        <p>One of the subtlest memory leaks in Node.js happens inside closures. When an outer function creates multiple inner closures, V8 allocates <strong>one shared lexical <code>Context</code> object</strong> on the heap for every variable referenced by <em>any</em> inner closure.</p>
        <h4>The Shared Context Trap</h4>
        <ul>
          <li>Suppose <code>createHandler()</code> allocates a 10MB <code>largeSnapshot</code> read only by <code>debugFn</code>, while <code>pingFn</code> only reads a tiny <code>id</code> string.</li>
          <li>Because both inner functions share the <strong>same</strong> parent lexical <code>Context</code>, keeping <code>pingFn</code> alive in an event listener or timer keeps the entire <code>Context</code> alive—preventing GC from reclaiming <code>largeSnapshot</code> even if <code>debugFn</code> is dead!</li>
          <li>Variables NOT captured by any closure remain purely in stack frames or dead objects and are collected immediately when the outer function returns.</li>
        </ul>
      `,
      mendixRosetta: {
        title: 'Mendix Equivalent: Session-Scoped Non-Persistent Entities',
        explanation: 'Attaching a large temporary XML/JSON payload to the System.Session entity or holding a reference in a singleton Java action prevents the JVM from collecting that subtree until the session expires, mirroring how an active closure pins an entire V8 lexical Context.'
      },
      interviewQuestion: {
        targetFirms: 'Stripe / Uber / Microsoft',
        question: 'How can a closure leak memory for a variable it never even references?',
        whatInterviewerExpects: 'Exact explanation of V8 allocating a single shared Context scope per outer function execution rather than per inner closure.',
        trapToAvoid: 'Claiming every closure copies only the variables it individually uses—V8 shares one Context across sibling closures.',
        modelAnswer: 'In V8, any variable in an outer scope referenced by at least one inner closure is promoted from the stack into a heap-allocated <code>Context</code> object. All sibling closures created during that invocation hold a hidden pointer to that same shared <code>Context</code>. Therefore, if Closure A holds onto a small counter and stays registered on a global emitter while Closure B (which referenced a 50MB buffer) becomes unreachable, Closure A’s pointer to the shared Context still pins the 50MB buffer in memory.'
      },
      problemStatement: `
        <p>Implement <code>detectClosureRetention(scopeVars, closures)</code> to quantify shared V8 Context retention.</p>
        <ul>
          <li><code>scopeVars</code>: array of <code>{ name: string, bytes: number }</code> defined in an outer function.</li>
          <li><code>closures</code>: array of <code>{ id: string, active: boolean, reads: string[] }</code> defined inside that function.</li>
          <li>A variable enters the shared <code>Context</code> if it appears in <code>reads</code> of <strong>any</strong> closure (active or inactive).</li>
          <li><code>contextAlive</code> is <code>true</code> if at least one closure has <code>active === true</code> AND at least one variable is in the shared Context.</li>
          <li>When <code>contextAlive</code> is <code>true</code>, ALL variables in the shared Context are retained (<code>retainedVars</code> in <code>scopeVars</code> order, sum = <code>retainedBytes</code>). Any retained variable NOT in <code>reads</code> of any <em>active</em> closure contributes to <code>leakedUnusedBytes</code>.</li>
          <li>Return <code>{ contextAlive, retainedBytes, leakedUnusedBytes, retainedVars }</code>.</li>
        </ul>
        <pre><code>detectClosureRetention(
  [{ name: 'id', bytes: 16 }, { name: 'bigBuf', bytes: 1024 }, { name: 'tmp', bytes: 512 }],
  [{ id: 'ping', active: true, reads: ['id'] }, { id: 'debug', active: false, reads: ['bigBuf'] }]
)
// => { contextAlive: true, retainedBytes: 1040, leakedUnusedBytes: 1024, retainedVars: ['id', 'bigBuf'] }</code></pre>
      `,
      functionName: 'detectClosureRetention',
      starterCode: `/**
 * Analyzes V8 shared lexical Context memory retention across sibling closures.
 * @param {Array<{name: string, bytes: number}>} scopeVars
 * @param {Array<{id: string, active: boolean, reads: string[]}>} closures
 * @returns {{contextAlive: boolean, retainedBytes: number, leakedUnusedBytes: number, retainedVars: string[]}}
 */
function detectClosureRetention(scopeVars, closures) {
  // Implement
}`,
      referenceSolution: `function detectClosureRetention(scopeVars, closures) {
  const capturedByAny = new Set();
  const readByActive = new Set();
  let hasActiveClosure = false;

  for (let i = 0; i < closures.length; i++) {
    const c = closures[i];
    if (c.active) hasActiveClosure = true;
    for (let j = 0; j < c.reads.length; j++) {
      capturedByAny.add(c.reads[j]);
      if (c.active) {
        readByActive.add(c.reads[j]);
      }
    }
  }

  const contextVars = scopeVars.filter(v => capturedByAny.has(v.name));
  const contextAlive = hasActiveClosure && contextVars.length > 0;

  if (!contextAlive) {
    return {
      contextAlive: false,
      retainedBytes: 0,
      leakedUnusedBytes: 0,
      retainedVars: []
    };
  }

  let retainedBytes = 0;
  let leakedUnusedBytes = 0;
  const retainedVars = [];

  for (let i = 0; i < contextVars.length; i++) {
    const v = contextVars[i];
    retainedBytes += v.bytes;
    retainedVars.push(v.name);
    if (!readByActive.has(v.name)) {
      leakedUnusedBytes += v.bytes;
    }
  }

  return {
    contextAlive: true,
    retainedBytes,
    leakedUnusedBytes,
    retainedVars
  };
}`,
      hints: [
        'First collect two Sets: variables read by ANY closure (defines the shared Context) and variables read by ACTIVE closures.',
        'If no closure is active (or Context is empty), nothing is retained; otherwise every Context variable not in readByActive contributes to leakedUnusedBytes.'
      ],
      tests: [
        {
          description: 'Active lightweight closure pins unused large buffer via shared Context',
          input: [
            [{ name: 'id', bytes: 16 }, { name: 'bigBuf', bytes: 1024 }, { name: 'tmp', bytes: 512 }],
            [{ id: 'ping', active: true, reads: ['id'] }, { id: 'debug', active: false, reads: ['bigBuf'] }]
          ],
          expected: { contextAlive: true, retainedBytes: 1040, leakedUnusedBytes: 1024, retainedVars: ['id', 'bigBuf'] }
        },
        {
          description: 'Allows full GC when all closures become inactive',
          input: [
            [{ name: 'bigBuf', bytes: 2048 }],
            [{ id: 'c1', active: false, reads: ['bigBuf'] }]
          ],
          expected: { contextAlive: false, retainedBytes: 0, leakedUnusedBytes: 0, retainedVars: [] }
        },
        {
          description: 'Reports zero leakedUnusedBytes when active closures actually use all Context vars',
          input: [
            [{ name: 'cfg', bytes: 64 }, { name: 'scratch', bytes: 256 }],
            [{ id: 'worker', active: true, reads: ['cfg'] }]
          ],
          expected: { contextAlive: true, retainedBytes: 64, leakedUnusedBytes: 0, retainedVars: ['cfg'] }
        }
      ]
    },
    {
      id: 'node-05',
      title: 'Node.js Buffer Slab Allocator (8KB Pool Mechanics)',
      tier: 'Tier 1: V8 Engine & Execution Stack',
      difficulty: 'Beginner',
      xp: 100,
      conceptExplanation: `
        <p>Unlike regular JS objects managed inside the V8 Heap, Node.js <code>Buffer</code> instances sit atop <code>Uint8Array</code> views backed by off-heap C++ <code>ArrayBuffer</code> memory.</p>
        <h4>How Node's Internal 8KB Slab Pool Works</h4>
        <ul>
          <li>Allocating thousands of tiny <code>ArrayBuffer</code>s directly via C++ <code>malloc</code> would overwhelm the OS allocator. Instead, Node pre-allocates a shared <code>8192</code>-byte (<code>Buffer.poolSize</code>) slab.</li>
          <li>When calling <code>Buffer.allocUnsafe(n)</code> or <code>Buffer.from(...)</code> for <code>0 &lt; n &lt; poolSize &gt;&gt;&gt; 1</code> (i.e., <code>&lt; 4096</code> bytes), Node slices <code>n</code> bytes out of the current 8KB slab!</li>
          <li>If the remaining tail of the current slab is smaller than <code>n</code>, Node discards that tail and allocates a fresh 8KB slab.</li>
          <li><code>Buffer.alloc(n)</code> (<code>zeroFill: true</code>) and large requests (<code>n &gt;= 4096</code>) bypass the slab pool entirely with dedicated allocations.</li>
        </ul>
      `,
      mendixRosetta: {
        title: 'Mendix Equivalent: Byte-Array Stream Pooling in Java FileDocuments',
        explanation: 'Mendix FileDocument binary streams allocate JVM byte[] buffers per stream operation. Understanding Node’s 8KB slab pooling explains why retaining a tiny 32-byte Buffer slice from an unpooled or large slab can accidentally retain the entire backing ArrayBuffer until GC.'
      },
      interviewQuestion: {
        targetFirms: 'Cloudflare / Datadog / Amazon',
        question: 'What is the difference between `Buffer.alloc(size)` and `Buffer.allocUnsafe(size)`, and why can `allocUnsafe` leak data OR waste memory?',
        whatInterviewerExpects: 'Zero-fill guarantee vs uninitialized C++ slab reuse (security leak), 4KB threshold for the 8KB internal pool, and how holding a slice pins the whole 8KB slab.',
        trapToAvoid: 'Saying allocUnsafe is always unsafe because it might crash—it is memory-bounds safe, but exposes old dirty bytes from prior slab memory.',
        modelAnswer: '<code>Buffer.alloc(size)</code> allocates unpooled memory and explicitly zeroes every byte, preventing stale memory disclosure at a small CPU cost. <code>Buffer.allocUnsafe(size)</code> skips zero-filling AND for sizes below <code>Buffer.poolSize >>> 1</code> (4096 bytes) slices directly from Node’s shared 8KB slab. If you serialize an uninitialized slice before overwriting all bytes, stale secrets (passwords/tokens from earlier buffers) leak onto the wire. Additionally, keeping one tiny 10-byte pooled Buffer in a global cache pins the entire underlying 8KB ArrayBuffer from being freed.'
      },
      problemStatement: `
        <p>Implement <code>poolBufferAllocations(requests, poolSize = 8192)</code> to simulate Node.js's slab allocator.</p>
        <ul>
          <li><code>requests</code>: array of <code>{ size: number, zeroFill: boolean }</code>. Let <code>poolThreshold = Math.floor(poolSize / 2)</code>.</li>
          <li>If <code>size <= 0</code>, count <code>zeroByteAllocs++</code> (no slab or unpooled alloc).</li>
          <li>If <code>zeroFill === true</code> OR <code>size >= poolThreshold</code>, increment <code>unpooledAllocs++</code>.</li>
          <li>Otherwise (<code>!zeroFill && size > 0 && size < poolThreshold</code>): if no active slab or <code>slabRemaining < size</code>, add any previous <code>slabRemaining</code> to <code>wastedTailBytes</code>, allocate a new slab (<code>slabsAllocated++</code>, <code>slabRemaining = poolSize</code>), then consume <code>size</code> from <code>slabRemaining</code> and increment <code>pooledAllocs++</code>.</li>
          <li>Return <code>{ slabsAllocated, pooledAllocs, unpooledAllocs, zeroByteAllocs, wastedTailBytes, activeSlabRemaining }</code>.</li>
        </ul>
        <pre><code>poolBufferAllocations([{ size: 3000, zeroFill: false }, { size: 3000, zeroFill: false }, { size: 3000, zeroFill: false }], 8192)
// => { slabsAllocated: 2, pooledAllocs: 3, unpooledAllocs: 0, zeroByteAllocs: 0, wastedTailBytes: 2192, activeSlabRemaining: 5192 }</code></pre>
      `,
      functionName: 'poolBufferAllocations',
      starterCode: `/**
 * Simulates Node.js Buffer 8KB slab pooling vs dedicated unpooled allocations.
 * @param {Array<{size: number, zeroFill: boolean}>} requests
 * @param {number} [poolSize=8192]
 * @returns {{slabsAllocated: number, pooledAllocs: number, unpooledAllocs: number, zeroByteAllocs: number, wastedTailBytes: number, activeSlabRemaining: number}}
 */
function poolBufferAllocations(requests, poolSize = 8192) {
  // Implement
}`,
      referenceSolution: `function poolBufferAllocations(requests, poolSize = 8192) {
  const poolThreshold = Math.floor(poolSize / 2);
  let slabsAllocated = 0;
  let pooledAllocs = 0;
  let unpooledAllocs = 0;
  let zeroByteAllocs = 0;
  let wastedTailBytes = 0;
  let slabRemaining = 0;
  let hasSlab = false;

  for (let i = 0; i < requests.length; i++) {
    const req = requests[i];
    if (req.size <= 0) {
      zeroByteAllocs++;
      continue;
    }

    if (req.zeroFill || req.size >= poolThreshold) {
      unpooledAllocs++;
      continue;
    }

    if (!hasSlab || slabRemaining < req.size) {
      if (hasSlab) {
        wastedTailBytes += slabRemaining;
      }
      slabsAllocated++;
      slabRemaining = poolSize;
      hasSlab = true;
    }

    slabRemaining -= req.size;
    pooledAllocs++;
  }

  return {
    slabsAllocated,
    pooledAllocs,
    unpooledAllocs,
    zeroByteAllocs,
    wastedTailBytes,
    activeSlabRemaining: hasSlab ? slabRemaining : 0
  };
}`,
      hints: [
        'Use poolThreshold = Math.floor(poolSize / 2) (4096 bytes for an 8192-byte pool).',
        'Only add slabRemaining to wastedTailBytes when an existing slab is replaced by a new one—not on the very first slab allocation!'
      ],
      tests: [
        {
          description: 'Packs two 3000B allocUnsafe buffers into slab 1 and wastes 2192B tail before opening slab 2',
          input: [[{ size: 3000, zeroFill: false }, { size: 3000, zeroFill: false }, { size: 3000, zeroFill: false }], 8192],
          expected: { slabsAllocated: 2, pooledAllocs: 3, unpooledAllocs: 0, zeroByteAllocs: 0, wastedTailBytes: 2192, activeSlabRemaining: 5192 }
        },
        {
          description: 'Bypasses slab pool for zeroFill (Buffer.alloc) and >= 4096B buffers',
          input: [[{ size: 128, zeroFill: true }, { size: 4096, zeroFill: false }, { size: 0, zeroFill: false }], 8192],
          expected: { slabsAllocated: 0, pooledAllocs: 0, unpooledAllocs: 2, zeroByteAllocs: 1, wastedTailBytes: 0, activeSlabRemaining: 0 }
        },
        {
          description: 'Fits exact boundary size 4095 into the shared pool',
          input: [[{ size: 4095, zeroFill: false }, { size: 4095, zeroFill: false }], 8192],
          expected: { slabsAllocated: 1, pooledAllocs: 2, unpooledAllocs: 0, zeroByteAllocs: 0, wastedTailBytes: 0, activeSlabRemaining: 2 }
        }
      ]
    },
    {
      id: 'node-06',
      title: 'Binary Framing & LEB128 Varint Buffer Decoder',
      tier: 'Tier 1: V8 Engine & Execution Stack',
      difficulty: 'Beginner',
      xp: 100,
      conceptExplanation: `
        <p>TCP is a raw byte stream, not a message stream: a single <code>socket.on('data')</code> callback might deliver half a market tick or ten concatenated ticks at once. Production binary protocols (Protobuf, gRPC, Kafka, NexusTrade binary market feeds) use <strong>Varint (LEB128)</strong> length prefixes to frame messages compactly.</p>
        <h4>Unsigned LEB128 Encoding Rules</h4>
        <ul>
          <li>Each byte uses its low 7 bits (<code>byte &amp; 0x7f</code>) for payload magnitude in <strong>little-endian</strong> group order (first byte holds bits <code>0..6</code>, second byte bits <code>7..13</code>, etc.).</li>
          <li>The high bit (<code>byte &amp; 0x80</code>) is the continuation flag: <code>1</code> means more length bytes follow; <code>0</code> terminates the varint.</li>
          <li>If the buffer ends mid-varint OR before all <code>length</code> payload bytes arrive, a streaming decoder must leave the incomplete frame untouched in <code>remainingBytes</code> until the next TCP chunk arrives!</li>
        </ul>
      `,
      mendixRosetta: {
        title: 'Mendix Equivalent: Binary Import Mapping vs Raw Socket Protocols',
        explanation: 'Mendix handles HTTP/JSON parsing inside Tomcat/Jetty automatically before Microflows run. When integrating raw financial exchange feeds in Node.js, you explicitly decode binary framing and preserve incomplete tail bytes across chunk boundaries.'
      },
      interviewQuestion: {
        targetFirms: 'Confluent / Coinbase / Goldman Sachs',
        question: 'Why does TCP require explicit length-prefix or delimiter framing in Node.js network servers, and how does Varint framing save bandwidth over fixed uint32?',
        whatInterviewerExpects: 'TCP byte-stream semantics (packet coalescing/fragmentation), fixed 4-byte overhead vs 1-byte Varint for small payloads < 128 bytes, and partial-frame buffering state.',
        trapToAvoid: 'Assuming one `socket.write(msg)` equals one `data` event on the receiver (Nagle’s algorithm and MTU splitting routinely merge or split writes).',
        modelAnswer: 'TCP offers a reliable ordered stream of bytes with zero message-boundary preservation. Two separate 50-byte writes can arrive as one 100-byte chunk or five 20-byte chunks. Using an unsigned LEB128 varint length prefix lets small market ticks (< 128 bytes) pay just 1 byte of framing overhead instead of 4 bytes for a fixed uint32 header, while still scaling cleanly to megabyte payloads. On read, the parser buffers partial bytes until both the full varint and the declared payload byte count are available.'
      },
      problemStatement: `
        <p>Implement <code>decodeVarintFrames(bytes)</code> where <code>bytes</code> is an array of unsigned byte integers (<code>0..255</code>) containing zero or more LEB128 length-prefixed payload frames.</p>
        <ul>
          <li>Decode each frame's length using LEB128 (7 bits per byte, MSB <code>0x80</code> = continuation).</li>
          <li>If the varint is incomplete OR fewer than <code>length</code> payload bytes remain after the varint, stop decoding immediately without consuming the incomplete frame.</li>
          <li>Return <code>{ frames, consumedBytes, remainingBytes }</code> where <code>frames</code> is an array of byte arrays, <code>consumedBytes</code> is the count of fully parsed bytes, and <code>remainingBytes</code> is the unconsumed tail slice.</li>
        </ul>
        <pre><code>decodeVarintFrames([3, 65, 66, 67, 2, 99])
// => { frames: [[65, 66, 67]], consumedBytes: 4, remainingBytes: [2, 99] }</code></pre>
      `,
      functionName: 'decodeVarintFrames',
      starterCode: `/**
 * Decodes LEB128 length-prefixed binary frames cleanly handling truncated tails.
 * @param {number[]} bytes
 * @returns {{frames: number[][], consumedBytes: number, remainingBytes: number[]}}
 */
function decodeVarintFrames(bytes) {
  // Implement
}`,
      referenceSolution: `function decodeVarintFrames(bytes) {
  const frames = [];
  let offset = 0;

  while (offset < bytes.length) {
    let cursor = offset;
    let length = 0;
    let shift = 0;
    let varintComplete = false;

    while (cursor < bytes.length) {
      const b = bytes[cursor++];
      length += (b & 0x7f) * Math.pow(2, shift);
      if ((b & 0x80) === 0) {
        varintComplete = true;
        break;
      }
      shift += 7;
    }

    if (!varintComplete || cursor + length > bytes.length) {
      break;
    }

    frames.push(bytes.slice(cursor, cursor + length));
    offset = cursor + length;
  }

  return {
    frames,
    consumedBytes: offset,
    remainingBytes: bytes.slice(offset)
  };
}`,
      hints: [
        'Track frame start in `offset` and speculatively advance a temporary `cursor` while reading the varint.',
        'Note that in JS bitwise left shift `<<` truncates to 32-bit signed integers; multiplying by Math.pow(2, shift) or handling shift carefully avoids negative sign wrap.'
      ],
      tests: [
        {
          description: 'Parses complete frames and retains truncated trailing payload in remainingBytes',
          input: [[3, 65, 66, 67, 2, 99]],
          expected: { frames: [[65, 66, 67]], consumedBytes: 4, remainingBytes: [2, 99] }
        },
        {
          description: 'Decodes multi-byte LEB128 varint length (130 = [0x82, 0x01]) and empty payload',
          input: [[0, 130, 1].concat(new Array(130).fill(7))],
          expected: { frames: [[], new Array(130).fill(7)], consumedBytes: 133, remainingBytes: [] }
        },
        {
          description: 'Pauses cleanly when chunk ends mid-varint (continuation bit set)',
          input: [[1, 42, 0x85]],
          expected: { frames: [[42]], consumedBytes: 2, remainingBytes: [0x85] }
        }
      ]
    },
    {
      id: 'node-07',
      title: 'CommonJS require() Cache & Circular Partial Exports',
      tier: 'Tier 1: V8 Engine & Execution Stack',
      difficulty: 'Beginner',
      xp: 100,
      conceptExplanation: `
        <p>Unlike ES Modules (ESM), which construct static live-bound module graphs prior to execution, Node.js's <strong>CommonJS (<code>require()</code>)</strong> loader executes modules synchronously on first demand and caches <code>module.exports</code> immediately in <code>require.cache</code> <em>before</em> the module finishes running.</p>
        <h4>Why Circular <code>require()</code> Leaks Partial Objects</h4>
        <ul>
          <li>Suppose <code>a.js</code> exports <code>{ step1: true }</code>, calls <code>require('./b')</code>, and later sets <code>exports.step2 = true</code>.</li>
          <li>When <code>b.js</code> executes <code>require('./a')</code>, Node sees <code>a.js</code> is already in <code>require.cache</code> with <code>loaded: false</code> and immediately returns its <strong>incomplete</strong> <code>exports</code> object!</li>
          <li>If <code>b.js</code> destructures <code>const { step2 } = require('./a')</code> during top-level evaluation, <code>step2</code> evaluates to <code>undefined</code> permanently—even though <code>a.js</code> defines it two lines later!</li>
        </ul>
      `,
      mendixRosetta: {
        title: 'Mendix Equivalent: Circular Sub-Microflow & Module Dependency Compilation',
        explanation: 'Mendix Studio Pro resolves module dependencies statically across the domain model and forbids circular App Store package references cleanly at design time. CommonJS resolves dynamically at runtime, exposing half-populated exports objects when cycles exist.'
      },
      interviewQuestion: {
        targetFirms: 'Vercel / Shopify / PayPal',
        question: 'Contrast how CommonJS `require()` and ES Modules (`import`) behave when Module A and Module B have a circular dependency.',
        whatInterviewerExpects: 'CJS caches and returns partial copies/snapshots synchronously (`loaded: false`), while ESM uses static hoisting and live read-only bindings (subject to TDZ if accessed before initialization).',
        trapToAvoid: 'Saying circular imports always throw an error in Node.js—both CJS and ESM allow cycles, with very different failure modes.',
        modelAnswer: 'In CommonJS, Node inserts an entry into <code>require.cache</code> before executing the module body, so a circular <code>require()</code> receives the partially populated <code>module.exports</code> object as it exists at that moment; destructuring or reassigning <code>module.exports = ...</code> later breaks callers. In ES Modules, imports are resolved statically before any code runs and expose <strong>live bindings</strong> to exported variables. If A and B reference each other’s functions inside function bodies (after module evaluation completes), live bindings work seamlessly; however, accessing an uninitialized <code>const/let</code> export during top-level execution triggers a Temporal Dead Zone <code>ReferenceError</code>.'
      },
      problemStatement: `
        <p>Implement <code>resolveCommonJSCache(modules, entryId)</code> to simulate synchronous CommonJS execution and circular export capture.</p>
        <p><code>modules</code> maps module IDs to arrays of instructions:</p>
        <ul>
          <li><code>{ op: 'export', key: string, value: any }</code> — assigns <code>cache[id].exports[key] = value</code>.</li>
          <li><code>{ op: 'require', target: string, pickKey?: string, saveAs?: string }</code> — loads <code>target</code> (if already in cache, reuses cached <code>exports</code>; if cached with <code>!loaded</code>, appends <code>"&lt;currentId&gt;-&gt;&lt;target&gt;"</code> to <code>circularDeps</code>). If both <code>pickKey</code> and <code>saveAs</code> are provided, saves the current snapshot <code>targetExports[pickKey] ?? null</code> into <code>current.exports[saveAs]</code>.</li>
        </ul>
        <p>Return <code>{ entryExports, cacheKeys, circularDeps }</code> where <code>cacheKeys</code> lists module IDs in the order they were first inserted into the cache.</p>
        <pre><code>resolveCommonJSCache({
  a: [{ op: 'export', key: 'x', value: 1 }, { op: 'require', target: 'b', pickKey: 'y', saveAs: 'fromB' }, { op: 'export', key: 'z', value: 2 }],
  b: [{ op: 'require', target: 'a', pickKey: 'z', saveAs: 'sawZ' }, { op: 'export', key: 'y', value: 9 }]
}, 'a')
// => { entryExports: { x: 1, fromB: 9, z: 2 }, cacheKeys: ['a', 'b'], circularDeps: ['b->a'] }</code></pre>
      `,
      functionName: 'resolveCommonJSCache',
      starterCode: `/**
 * Simulates CommonJS module cache initialization and circular partial-export snapshots.
 * @param {Record<string, Array<{op: 'export'|'require', key?: string, value?: any, target?: string, pickKey?: string, saveAs?: string}>>} modules
 * @param {string} entryId
 * @returns {{entryExports: Record<string, any>, cacheKeys: string[], circularDeps: string[]}}
 */
function resolveCommonJSCache(modules, entryId) {
  // Implement
}`,
      referenceSolution: `function resolveCommonJSCache(modules, entryId) {
  const cache = {};
  const cacheKeys = [];
  const circularDeps = [];

  function loadModule(id, callerId) {
    if (cache[id]) {
      if (!cache[id].loaded && callerId) {
        circularDeps.push(callerId + '->' + id);
      }
      return cache[id].exports;
    }

    const mod = { exports: {}, loaded: false };
    cache[id] = mod;
    cacheKeys.push(id);

    const ops = modules[id] || [];
    for (let i = 0; i < ops.length; i++) {
      const step = ops[i];
      if (step.op === 'export') {
        mod.exports[step.key] = step.value;
      } else if (step.op === 'require') {
        const targetExports = loadModule(step.target, id);
        if (step.pickKey && step.saveAs) {
          mod.exports[step.saveAs] = Object.prototype.hasOwnProperty.call(targetExports, step.pickKey)
            ? targetExports[step.pickKey]
            : null;
        }
      }
    }

    mod.loaded = true;
    return mod.exports;
  }

  const entryExports = loadModule(entryId, null);
  return {
    entryExports,
    cacheKeys,
    circularDeps
  };
}`,
      hints: [
        'Insert the module entry into `cache` with `loaded: false` BEFORE iterating its instructions.',
        'When a module hits `cache[target]` while `!cache[target].loaded`, record the cycle string and immediately return the partial `exports` object.'
      ],
      tests: [
        {
          description: 'Captures partial CJS export (null for z not yet exported) during circular require',
          input: [
            {
              a: [
                { op: 'export', key: 'x', value: 1 },
                { op: 'require', target: 'b', pickKey: 'sawZ', saveAs: 'bSawZ' },
                { op: 'export', key: 'z', value: 2 }
              ],
              b: [
                { op: 'require', target: 'a', pickKey: 'z', saveAs: 'sawZ' }
              ]
            },
            'a'
          ],
          expected: { entryExports: { x: 1, bSawZ: null, z: 2 }, cacheKeys: ['a', 'b'], circularDeps: ['b->a'] }
        },
        {
          description: 'Reuses already-loaded cache entry without duplicating execution or marking cycle',
          input: [
            {
              entry: [
                { op: 'require', target: 'cfg', pickKey: 'env', saveAs: 'env1' },
                { op: 'require', target: 'helper', pickKey: 'envCopy', saveAs: 'env2' }
              ],
              helper: [{ op: 'require', target: 'cfg', pickKey: 'env', saveAs: 'envCopy' }],
              cfg: [{ op: 'export', key: 'env', value: 'prod' }]
            },
            'entry'
          ],
          expected: { entryExports: { env1: 'prod', env2: 'prod' }, cacheKeys: ['entry', 'cfg', 'helper'], circularDeps: [] }
        },
        {
          description: 'Sees properties exported BEFORE the circular require occurred',
          input: [
            {
              a: [{ op: 'export', key: 'ready', value: true }, { op: 'require', target: 'b', pickKey: 'ack', saveAs: 'bAck' }],
              b: [{ op: 'require', target: 'a', pickKey: 'ready', saveAs: 'ack' }]
            },
            'a'
          ],
          expected: { entryExports: { ready: true, bAck: true }, cacheKeys: ['a', 'b'], circularDeps: ['b->a'] }
        }
      ]
    },
    {
      id: 'node-08',
      title: 'Microtask Queue Exhaustion (nextTick vs Promise)',
      tier: 'Tier 1: V8 Engine & Execution Stack',
      difficulty: 'Beginner',
      xp: 100,
      conceptExplanation: `
        <p>Before Libuv advances from one Event Loop phase to the next (or finishes executing a synchronous script), Node.js flushes two distinct microtask queues—and their strict priority order surprises many senior engineers.</p>
        <h4>Strict Drain Order: nextTickQueue Before promiseQueue</h4>
        <ul>
          <li><strong>1. <code>process.nextTick</code> queue:</strong> Node-native queue drained <em>completely</em> until empty—including any new <code>nextTick</code> callbacks spawned recursively during draining.</li>
          <li><strong>2. V8 <code>Promise</code> microtask queue:</strong> Only after <code>nextTickQueue</code> hits zero does V8 pop one Promise reaction from <code>promiseQueue</code>.</li>
          <li><strong>Critical Rule:</strong> If a Promise handler schedules a <code>process.nextTick</code>, Node drains <code>nextTickQueue</code> again before resuming the next pending Promise! Recursive <code>process.nextTick</code> therefore starves BOTH Promises and the Libuv Event Loop.</li>
        </ul>
      `,
      mendixRosetta: {
        title: 'Mendix Equivalent: Microflow Transaction Commit vs Asynchronous Task Queue',
        explanation: 'In Mendix, all synchronous Microflow actions and commit events run before any queued Task Queue background job executes. In Node.js, nextTick behaves like an ultra-high-priority pre-commit hook that must finish completely before Promise callbacks or Libuv I/O proceed.'
      },
      interviewQuestion: {
        targetFirms: 'Amazon / Razorpay / Bloomberg',
        question: 'In Node.js, what prints first if you mix `process.nextTick`, `Promise.resolve().then()`, and a `nextTick` nested inside a `Promise.then()`?',
        whatInterviewerExpects: 'Exact execution order demonstrating full `nextTickQueue` drain prior to `promiseQueue`, plus re-checking `nextTickQueue` after each Promise reaction (or per microtask checkpoint).',
        trapToAvoid: 'Saying Promise.then and process.nextTick sit in the same FIFO microtask queue—Node maintains nextTick in a separate higher-priority queue.',
        modelAnswer: 'Top-level <code>process.nextTick</code> callbacks always drain completely before the first <code>Promise.then()</code> runs. Once the <code>nextTickQueue</code> is empty, V8 runs queued Promises; if a Promise callback invokes <code>process.nextTick</code>, Node prioritizes draining the newly populated <code>nextTickQueue</code> after the microtask tick rather than letting Libuv proceed to timers or I/O. Because recursive <code>process.nextTick</code> keeps refilling its own queue forever, Node actually warns against it and recommends <code>setImmediate</code> when yielding across ticks.'
      },
      problemStatement: `
        <p>Implement <code>scheduleMicrotasks(initialTasks, maxSteps = 50)</code> to simulate Node.js's exact priority between <code>'nextTick'</code> and <code>'promise'</code> queues.</p>
        <ul>
          <li>Each task has shape <code>{ id: string, kind: 'nextTick' | 'promise', spawns?: Task[] }</code>.</li>
          <li>Seed <code>nextTickQueue</code> and <code>promiseQueue</code> preserving input order.</li>
          <li>Loop up to <code>maxSteps</code> executions: if <code>nextTickQueue</code> is non-empty, shift from <code>nextTickQueue</code>; else if <code>promiseQueue</code> is non-empty, shift from <code>promiseQueue</code>; else stop.</li>
          <li>Record executed <code>id</code> in <code>order</code>, then enqueue each child in <code>task.spawns || []</code> into its respective queue.</li>
          <li>If tasks remain unexecuted after <code>maxSteps</code>, set <code>starved: true</code>; otherwise <code>false</code>. Return <code>{ order, starved, remainingPromises }</code>.</li>
        </ul>
        <pre><code>scheduleMicrotasks([
  { id: 'p1', kind: 'promise', spawns: [{ id: 'nt2', kind: 'nextTick' }] },
  { id: 'p2', kind: 'promise' },
  { id: 'nt1', kind: 'nextTick' }
])
// => { order: ['nt1', 'p1', 'nt2', 'p2'], starved: false, remainingPromises: 0 }</code></pre>
      `,
      functionName: 'scheduleMicrotasks',
      starterCode: `/**
 * Drains Node.js process.nextTick queue strictly ahead of Promise microtasks.
 * @param {Array<{id: string, kind: 'nextTick'|'promise', spawns?: any[]}>} initialTasks
 * @param {number} [maxSteps=50]
 * @returns {{order: string[], starved: boolean, remainingPromises: number}}
 */
function scheduleMicrotasks(initialTasks, maxSteps = 50) {
  // Implement
}`,
      referenceSolution: `function scheduleMicrotasks(initialTasks, maxSteps = 50) {
  const nextTickQueue = [];
  const promiseQueue = [];

  for (let i = 0; i < initialTasks.length; i++) {
    if (initialTasks[i].kind === 'nextTick') {
      nextTickQueue.push(initialTasks[i]);
    } else {
      promiseQueue.push(initialTasks[i]);
    }
  }

  const order = [];
  let steps = 0;

  while ((nextTickQueue.length > 0 || promiseQueue.length > 0) && steps < maxSteps) {
    const task = nextTickQueue.length > 0 ? nextTickQueue.shift() : promiseQueue.shift();
    order.push(task.id);
    steps++;

    const spawns = task.spawns || [];
    for (let i = 0; i < spawns.length; i++) {
      if (spawns[i].kind === 'nextTick') {
        nextTickQueue.push(spawns[i]);
      } else {
        promiseQueue.push(spawns[i]);
      }
    }
  }

  return {
    order,
    starved: nextTickQueue.length > 0 || promiseQueue.length > 0,
    remainingPromises: promiseQueue.length
  };
}`,
      hints: [
        'Maintain two separate FIFO arrays: nextTickQueue and promiseQueue.',
        'At every iteration, ALWAYS check nextTickQueue.length > 0 before popping from promiseQueue.'
      ],
      tests: [
        {
          description: 'Executes nt1 before p1, then preempts p2 when p1 spawns nt2',
          input: [[
            { id: 'p1', kind: 'promise', spawns: [{ id: 'nt2', kind: 'nextTick' }] },
            { id: 'p2', kind: 'promise' },
            { id: 'nt1', kind: 'nextTick' }
          ], 50],
          expected: { order: ['nt1', 'p1', 'nt2', 'p2'], starved: false, remainingPromises: 0 }
        },
        {
          description: 'Detects Promise starvation when recursive nextTick fills maxSteps budget',
          input: [[
            { id: 'p_starved', kind: 'promise' },
            { id: 'nt_a', kind: 'nextTick', spawns: [{ id: 'nt_b', kind: 'nextTick', spawns: [{ id: 'nt_c', kind: 'nextTick' }] }] }
          ], 2],
          expected: { order: ['nt_a', 'nt_b'], starved: true, remainingPromises: 1 }
        },
        {
          description: 'Handles pure promise chain cleanly in FIFO order',
          input: [[
            { id: 'p1', kind: 'promise', spawns: [{ id: 'p3', kind: 'promise' }] },
            { id: 'p2', kind: 'promise' }
          ], 50],
          expected: { order: ['p1', 'p2', 'p3'], starved: false, remainingPromises: 0 }
        }
      ]
    },

    // =========================================================================
    // TIER 2: Libuv Event Loop Phases & Non-Blocking I/O (Units 09–17)
    // =========================================================================
    {
      id: 'node-09',
      title: 'The 6-Phase Libuv Event Loop Tick Simulator',
      tier: 'Tier 2: Libuv Event Loop & Async I/O',
      difficulty: 'Intermediate',
      xp: 150,
      conceptExplanation: `
        <p>Node.js's concurrency power comes from <strong>Libuv</strong>, a C library wrapping OS non-blocking I/O multiplexing (<code>epoll</code> on Linux, <code>kqueue</code> on macOS, <code>IOCP</code> on Windows). Each turn of <code>uv_run()</code> steps through six well-defined macro-task phases.</p>
        <h4>The Event Loop Phase Order</h4>
        <ul>
          <li><strong>1. Timers:</strong> Executes expired <code>setTimeout</code> and <code>setInterval</code> callbacks.</li>
          <li><strong>2. Pending Callbacks:</strong> Executes deferred system callbacks (e.g., TCP <code>ECONNREFUSED</code> errors).</li>
          <li><strong>3. Idle / Prepare (internal) &rarr; 4. Poll:</strong> Retrieves new I/O events (socket reads, incoming HTTP requests) and runs I/O callbacks.</li>
          <li><strong>5. Check:</strong> Executes <code>setImmediate()</code> callbacks scheduled during Poll or earlier phases.</li>
          <li><strong>6. Close Callbacks:</strong> Runs <code>socket.on('close')</code> cleanup handlers.</li>
        </ul>
        <p><strong>Crucial invariant:</strong> Between <em>every</em> macro-task phase transition, Node drains <code>nextTick</code> and <code>promise</code> microtasks completely! That is why scheduling <code>setImmediate</code> inside an <code>fs.readFile</code> (Poll) always executes <em>before</em> a <code>setTimeout(fn, 0)</code> (Timers of the next tick).</p>
      `,
      mendixRosetta: {
        title: 'Mendix Equivalent: Tomcat Thread-Per-Request vs Single Event Loop',
        explanation: 'Mendix embeds a multi-threaded Servlet container (Jetty/Tomcat) where each request blocks a dedicated OS thread waiting on JDBC/HTTP I/O. Node.js uses ONE event loop thread cycling through Libuv phases, dispatching thousands of concurrent sockets without thread-context-switch overhead.'
      },
      interviewQuestion: {
        targetFirms: 'Uber / Amazon / Netflix',
        question: 'Why is `setImmediate` guaranteed to fire before `setTimeout(fn, 0)` when both are called inside an `fs.readFile` callback, even though order is non-deterministic at top-level?',
        whatInterviewerExpects: 'Exact placement of I/O callbacks in the Poll phase, followed immediately by Check (`setImmediate`) before wrapping around to Timers (`setTimeout`) on the next tick, plus top-level 1ms timer jitter explanation.',
        trapToAvoid: 'Saying setImmediate is always faster than setTimeout(0) everywhere—at top-level module execution, timer clamping (1ms) vs startup latency causes non-deterministic ordering.',
        modelAnswer: 'An <code>fs.readFile</code> callback runs during Libuv’s <strong>Poll</strong> phase. When it finishes, the Event Loop advances straight to the <strong>Check</strong> phase—running <code>setImmediate</code> in the very same tick—before wrapping around to the <strong>Timers</strong> phase on the next loop iteration to execute <code>setTimeout(fn, 0)</code>. Conversely, at the top level of a script (outside I/O), Node clamps <code>0ms</code> to <code>1ms</code>; depending on whether OS process startup takes &lt;1ms or &ge;1ms before entering the loop, Timers may or may not be expired on Tick 1.'
      },
      problemStatement: `
        <p>Implement <code>simulateLibuvTick(initialQueues)</code> to execute exactly <strong>one</strong> full Libuv event-loop tick.</p>
        <ul>
          <li><code>initialQueues</code> has optional arrays for <code>timers</code>, <code>pending</code>, <code>poll</code>, <code>check</code>, <code>close</code>, <code>nextTick</code>, and <code>microtasks</code>. Each item is <code>{ id: string, spawns?: Array&lt;{ phase: string, item: any }&gt; }</code>.</li>
          <li>At the start of the tick and after EACH of the 5 macro phases (<code>timers</code> &rarr; <code>pending</code> &rarr; <code>poll</code> &rarr; <code>check</code> &rarr; <code>close</code>), drain <code>nextTick</code> completely, then drain <code>microtasks</code> (re-draining <code>nextTick</code> whenever microtasks spawn a <code>nextTick</code>!).</li>
          <li>When running a phase, snapshot/drain the items currently queued in that phase (items spawned into an <em>already-started</em> phase or earlier phase stay queued for the next tick; items spawned into a <em>future</em> phase like <code>check</code> during <code>poll</code> run in this tick!).</li>
          <li>Return <code>{ executionOrder, remainingCounts }</code>.</li>
        </ul>
        <pre><code>simulateLibuvTick({
  timers: [{ id: 't1' }],
  poll: [{ id: 'io1', spawns: [{ phase: 'check', item: { id: 'imm' } }, { phase: 'timers', item: { id: 't_next' } }] }],
  nextTick: [{ id: 'nt0' }]
})
// => { executionOrder: ['nt0', 't1', 'io1', 'imm'], remainingCounts: { timers: 1, pending: 0, poll: 0, check: 0, close: 0, nextTick: 0, microtasks: 0 } }</code></pre>
      `,
      functionName: 'simulateLibuvTick',
      starterCode: `/**
 * Executes one complete Libuv Event Loop tick with inter-phase microtask checkpoints.
 * @param {Record<string, Array<{id: string, spawns?: Array<{phase: string, item: any}>}>>} initialQueues
 * @returns {{executionOrder: string[], remainingCounts: Record<string, number>}}
 */
function simulateLibuvTick(initialQueues) {
  // Implement
}`,
      referenceSolution: `function simulateLibuvTick(initialQueues) {
  const allNames = ['timers', 'pending', 'poll', 'check', 'close', 'nextTick', 'microtasks'];
  const queues = {};
  for (let i = 0; i < allNames.length; i++) {
    const name = allNames[i];
    queues[name] = Array.isArray(initialQueues[name]) ? initialQueues[name].slice() : [];
  }

  const executionOrder = [];

  function enqueueSpawns(item) {
    const spawns = item.spawns || [];
    for (let i = 0; i < spawns.length; i++) {
      const sp = spawns[i];
      if (queues[sp.phase]) {
        queues[sp.phase].push(sp.item);
      }
    }
  }

  function drainMicrocheckpoints() {
    while (queues.nextTick.length > 0 || queues.microtasks.length > 0) {
      while (queues.nextTick.length > 0) {
        const nt = queues.nextTick.shift();
        executionOrder.push(nt.id);
        enqueueSpawns(nt);
      }
      if (queues.microtasks.length > 0) {
        const mt = queues.microtasks.shift();
        executionOrder.push(mt.id);
        enqueueSpawns(mt);
      }
    }
  }

  drainMicrocheckpoints();

  const macroPhases = ['timers', 'pending', 'poll', 'check', 'close'];
  for (let p = 0; p < macroPhases.length; p++) {
    const phaseName = macroPhases[p];
    const batchCount = queues[phaseName].length;
    for (let j = 0; j < batchCount; j++) {
      const task = queues[phaseName].shift();
      executionOrder.push(task.id);
      enqueueSpawns(task);
    }
    drainMicrocheckpoints();
  }

  const remainingCounts = {};
  for (let i = 0; i < allNames.length; i++) {
    remainingCounts[allNames[i]] = queues[allNames[i]].length;
  }

  return { executionOrder, remainingCounts };
}`,
      hints: [
        'Capture `const batchCount = queues[phaseName].length` before iterating a macro phase so items scheduled into that SAME phase during execution remain queued for Tick 2.',
        'Call `drainMicrocheckpoints()` right before the loop and right after every macro phase.'
      ],
      tests: [
        {
          description: 'Runs check phase spawned during poll within same tick while deferring next timer',
          input: [{
            timers: [{ id: 't1' }],
            poll: [{ id: 'io1', spawns: [{ phase: 'check', item: { id: 'imm' } }, { phase: 'timers', item: { id: 't_next' } }] }],
            nextTick: [{ id: 'nt0' }]
          }],
          expected: {
            executionOrder: ['nt0', 't1', 'io1', 'imm'],
            remainingCounts: { timers: 1, pending: 0, poll: 0, check: 0, close: 0, nextTick: 0, microtasks: 0 }
          }
        },
        {
          description: 'Drains nextTick & microtasks between timers and pending phases',
          input: [{
            timers: [{ id: 't1', spawns: [{ phase: 'microtasks', item: { id: 'p1', spawns: [{ phase: 'nextTick', item: { id: 'nt1' } }] } }] }],
            pending: [{ id: 'pend1' }],
            close: [{ id: 'cls1' }]
          }],
          expected: {
            executionOrder: ['t1', 'p1', 'nt1', 'pend1', 'cls1'],
            remainingCounts: { timers: 0, pending: 0, poll: 0, check: 0, close: 0, nextTick: 0, microtasks: 0 }
          }
        },
        {
          description: 'Leaves self-re-enqueued check tasks in remainingCounts for the next tick',
          input: [{
            check: [{ id: 'c1', spawns: [{ phase: 'check', item: { id: 'c2' } }] }]
          }],
          expected: {
            executionOrder: ['c1'],
            remainingCounts: { timers: 0, pending: 0, poll: 0, check: 1, close: 0, nextTick: 0, microtasks: 0 }
          }
        }
      ]
    },
    {
      id: 'node-10',
      title: 'Event Loop Lag & CPU Starvation Telemetry',
      tier: 'Tier 2: Libuv Event Loop & Async I/O',
      difficulty: 'Intermediate',
      xp: 150,
      conceptExplanation: `
        <p>Because all HTTP sockets, WebSocket heartbeats, and timers share Node's single Event Loop thread, a synchronous 200ms <code>JSON.parse</code> or crypto loop freezes <strong>every</strong> concurrent user for 200ms! Production systems use <code>perf_hooks.monitorEventLoopDelay()</code> to detect this lag.</p>
        <h4>How Event Loop Lag Is Measured</h4>
        <ul>
          <li>A probe schedules a high-resolution timer every <code>intervalMs</code> (e.g., 10ms) and computes <code>lagMs = actualWakeupMs - expectedWakeupMs</code>.</li>
          <li>Averages hide tail latency! SRE teams track <strong>p50</strong>, <strong>p95</strong>, and <strong>maxLagMs</strong>, triggering load-shedding or autoscaling when p95 lag breaches SLA (e.g., &gt; 20ms).</li>
        </ul>
      `,
      mendixRosetta: {
        title: 'Mendix Equivalent: Long-Running Microflow Thread Contention Monitor',
        explanation: 'In Mendix, slow synchronous Microflows tie up Tomcat worker threads from the finite thread pool, driving up queued request wait times. In Node.js, monitoring Event Loop lag is the single most critical liveness signal for synchronous CPU blocking.'
      },
      interviewQuestion: {
        targetFirms: 'Datadog / Stripe / Swiggy',
        question: 'Why does high Event Loop Lag cause health checks to fail and TLS handshakes to time out even when CPU utilization shows only 25% on a 4-core VM?',
        whatInterviewerExpects: 'Single-threaded main loop saturation (100% of 1 core = 25% total across 4 vCPUs) stalling Kubernetes liveness probes and socket ACKs.',
        trapToAvoid: 'Looking only at aggregate container CPU% instead of per-thread / Event Loop Utilization (ELU) and lag histograms.',
        modelAnswer: 'A Node.js process runs JS on a single main thread. On a 4-vCPU container, a synchronous CPU loop saturating 100% of that thread reads as just 25% total VM CPU. Meanwhile, the Event Loop cannot enter the Poll phase to accept Kubernetes <code>/healthz</code> probes or read TLS ClientHello packets, causing cascading timeouts and pod restarts. Measuring <code>monitorEventLoopDelay</code> p95/p99 and <code>performance.eventLoopUtilization()</code> exposes this immediately.'
      },
      problemStatement: `
        <p>Implement <code>measureEventLoopLag(probes, slaThresholdMs)</code> to aggregate event-loop delay telemetry.</p>
        <ul>
          <li><code>probes</code>: array of <code>{ tickId: string, expectedAt: number, actualStartAt: number, syncWorkMs: number }</code>.</li>
          <li>For each probe, <code>lagMs = Math.max(0, actualStartAt - expectedAt)</code>.</li>
          <li>Compute nearest-rank percentiles on sorted lags: index <code>Math.ceil(p * n) - 1</code> (for <code>p = 0.50</code> and <code>p = 0.95</code>).</li>
          <li><code>slaViolations</code> = count of probes with <code>lagMs &gt; slaThresholdMs</code>.</li>
          <li><code>blockingTicks</code> = array of <code>tickId</code>s whose <code>syncWorkMs &gt; slaThresholdMs</code> (preserving input order).</li>
          <li>Return <code>{ count, minLagMs, maxLagMs, p50LagMs, p95LagMs, slaViolations, blockingTicks }</code> (all numeric metrics <code>0</code> if empty).</li>
        </ul>
        <pre><code>measureEventLoopLag([
  { tickId: 't1', expectedAt: 10, actualStartAt: 12, syncWorkMs: 3 },
  { tickId: 't2', expectedAt: 20, actualStartAt: 48, syncWorkMs: 35 }
], 15)
// => { count: 2, minLagMs: 2, maxLagMs: 28, p50LagMs: 2, p95LagMs: 28, slaViolations: 1, blockingTicks: ['t2'] }</code></pre>
      `,
      functionName: 'measureEventLoopLag',
      starterCode: `/**
 * Computes event loop lag percentiles and identifies SLA-violating sync blockers.
 * @param {Array<{tickId: string, expectedAt: number, actualStartAt: number, syncWorkMs: number}>} probes
 * @param {number} slaThresholdMs
 * @returns {{count: number, minLagMs: number, maxLagMs: number, p50LagMs: number, p95LagMs: number, slaViolations: number, blockingTicks: string[]}}
 */
function measureEventLoopLag(probes, slaThresholdMs) {
  // Implement
}`,
      referenceSolution: `function measureEventLoopLag(probes, slaThresholdMs) {
  if (!Array.isArray(probes) || probes.length === 0) {
    return {
      count: 0,
      minLagMs: 0,
      maxLagMs: 0,
      p50LagMs: 0,
      p95LagMs: 0,
      slaViolations: 0,
      blockingTicks: []
    };
  }

  const lags = [];
  const blockingTicks = [];
  let slaViolations = 0;

  for (let i = 0; i < probes.length; i++) {
    const p = probes[i];
    const lag = Math.max(0, p.actualStartAt - p.expectedAt);
    lags.push(lag);
    if (lag > slaThresholdMs) slaViolations++;
    if (p.syncWorkMs > slaThresholdMs) blockingTicks.push(p.tickId);
  }

  const sorted = lags.slice().sort((a, b) => a - b);
  const n = sorted.length;
  const p50Idx = Math.max(0, Math.ceil(0.50 * n) - 1);
  const p95Idx = Math.max(0, Math.ceil(0.95 * n) - 1);

  return {
    count: n,
    minLagMs: sorted[0],
    maxLagMs: sorted[n - 1],
    p50LagMs: sorted[p50Idx],
    p95LagMs: sorted[p95Idx],
    slaViolations,
    blockingTicks
  };
}`,
      hints: [
        'Clamp negative clock jitter with Math.max(0, actualStartAt - expectedAt), then sort a copy of the lags ascending.',
        'Nearest-rank percentile index for fraction p across n items is Math.max(0, Math.ceil(p * n) - 1).'
      ],
      tests: [
        {
          description: 'Calculates lag bounds, percentiles, and identifies sync blocker ticks',
          input: [[
            { tickId: 't1', expectedAt: 10, actualStartAt: 12, syncWorkMs: 3 },
            { tickId: 't2', expectedAt: 20, actualStartAt: 48, syncWorkMs: 35 }
          ], 15],
          expected: { count: 2, minLagMs: 2, maxLagMs: 28, p50LagMs: 2, p95LagMs: 28, slaViolations: 1, blockingTicks: ['t2'] }
        },
        {
          description: 'Computes accurate p95 on 20 samples and clamps early wakeups to 0',
          input: [
            Array.from({ length: 20 }, (_, i) => ({
              tickId: 'p' + (i + 1),
              expectedAt: (i + 1) * 10,
              actualStartAt: (i + 1) * 10 + (i === 19 ? 100 : i === 0 ? -1 : i),
              syncWorkMs: i === 18 ? 25 : 2
            })),
            20
          ],
          expected: { count: 20, minLagMs: 0, maxLagMs: 100, p50LagMs: 9, p95LagMs: 18, slaViolations: 1, blockingTicks: ['p19'] }
        },
        {
          description: 'Returns zeroed metrics on empty probe input',
          input: [[], 10],
          expected: { count: 0, minLagMs: 0, maxLagMs: 0, p50LagMs: 0, p95LagMs: 0, slaViolations: 0, blockingTicks: [] }
        }
      ]
    },
    {
      id: 'node-11',
      title: 'UV_THREADPOOL_SIZE Contention & I/O Queue Scheduler',
      tier: 'Tier 2: Libuv Event Loop & Async I/O',
      difficulty: 'Intermediate',
      xp: 150,
      conceptExplanation: `
        <p>A common myth is that "Node.js has no threads." In reality, Libuv maintains a C-level <strong>Thread Pool</strong> (<code>UV_THREADPOOL_SIZE</code>, defaulting to just <strong>4 threads</strong>, max 1024) specifically for operations whose OS APIs are blocking or CPU-intensive.</p>
        <h4>What Uses Libuv's Thread Pool vs Kernel Async?</h4>
        <ul>
          <li><strong>Uses Kernel Async (NOT threadpool):</strong> TCP/UDP sockets, HTTP servers, pipes, <code>dns.resolve*</code> (c-ares).</li>
          <li><strong>Uses Libuv Thread Pool (4 threads!):</strong> All <code>fs.*</code> disk calls, <code>crypto.pbkdf2</code> / <code>scrypt</code>, <code>zlib</code> compression, and crucially <code>dns.lookup()</code> (used internally by <code>http.request</code> and <code>fetch</code>!).</li>
          <li>If 4 slow <code>pbkdf2</code> hashes or stalled NFS <code>fs.readFile</code> calls occupy all 4 threads, every subsequent <code>dns.lookup</code> or file read stalls in the Libuv queue!</li>
        </ul>
      `,
      mendixRosetta: {
        title: 'Mendix Equivalent: Scheduled Event & Task Queue Thread Pool Limits',
        explanation: 'Mendix limits concurrent background Task Queue threads (e.g. 5–10 threads) to protect JVM/DB capacity. Just as flooding Mendix’s Task Queue delays critical async emails, flooding Node’s 4-thread Libuv pool with crypto or disk calls silently stalls DNS lookups and file I/O.'
      },
      interviewQuestion: {
        targetFirms: 'Amazon / Netflix / Coinbase',
        question: 'Which Node.js APIs run on `UV_THREADPOOL_SIZE` versus OS kernel epoll/kqueue, and how can `fs` or `crypto` freeze outgoing HTTP calls?',
        whatInterviewerExpects: 'Precise mapping of fs/crypto/zlib/dns.lookup to the 4-thread Libuv pool, sockets/dns.resolve to kernel async, and tuning UV_THREADPOOL_SIZE or avoiding dns.lookup.',
        trapToAvoid: 'Saying outgoing HTTP sockets run inside the Libuv threadpool—TCP sockets use OS epoll/kqueue directly, ONLY the hostname `dns.lookup` step hits the threadpool!',
        modelAnswer: 'TCP/UDP sockets and <code>dns.resolve*()</code> use OS non-blocking multiplexing (<code>epoll</code>/<code>kqueue</code>/<code>IOCP</code>) and never touch the Libuv thread pool. However, <code>fs.*</code>, <code>crypto.pbkdf2/scrypt/randomBytes</code>, <code>zlib</code>, and crucially <code>dns.lookup()</code> (which wraps blocking POSIX <code>getaddrinfo</code>) all share Libuv’s 4-thread pool by default. If 4 slow password hashes or disk reads block those 4 threads, outgoing <code>fetch()</code> / HTTP client calls calling <code>dns.lookup()</code> queue up and stall. Mitigation: raise <code>UV_THREADPOOL_SIZE</code> (up to CPU core count), cache DNS results, or offload heavy crypto to <code>worker_threads</code>.'
      },
      problemStatement: `
        <p>Implement <code>scheduleLibuvThreadPool(tasks, poolSize = 4)</code> to simulate task queuing on Libuv's bounded worker pool.</p>
        <ul>
          <li><code>tasks</code>: array of <code>{ id: string, submitAt: number, durationMs: number }</code>. Sort tasks by <code>(submitAt ascending, originalIndex ascending)</code> before scheduling.</li>
          <li>Maintain <code>poolSize</code> workers initially free at <code>t = 0</code>. Assign each task to the worker with the smallest <code>freeAt</code> timestamp (tie-break by lowest <code>workerId</code> <code>0..poolSize-1</code>).</li>
          <li><code>startAt = Math.max(task.submitAt, workerFreeAt[workerId])</code>, <code>endAt = startAt + task.durationMs</code>, <code>waitMs = startAt - task.submitAt</code>.</li>
          <li>Sort <code>completions</code> by <code>(endAt ascending, workerId ascending)</code> and return <code>{ completions, maxWaitMs, totalFinishAt }</code>.</li>
        </ul>
        <pre><code>scheduleLibuvThreadPool([
  { id: 'c1', submitAt: 0, durationMs: 50 },
  { id: 'c2', submitAt: 0, durationMs: 50 },
  { id: 'dns', submitAt: 5, durationMs: 10 }
], 2)
// => { completions: [{ id: 'c1', workerId: 0, startAt: 0, endAt: 50, waitMs: 0 }, { id: 'c2', workerId: 1, startAt: 0, endAt: 50, waitMs: 0 }, { id: 'dns', workerId: 0, startAt: 50, endAt: 60, waitMs: 45 }], maxWaitMs: 45, totalFinishAt: 60 }</code></pre>
      `,
      functionName: 'scheduleLibuvThreadPool',
      starterCode: `/**
 * Schedules blocking fs/crypto/dns.lookup tasks onto a bounded Libuv thread pool.
 * @param {Array<{id: string, submitAt: number, durationMs: number}>} tasks
 * @param {number} [poolSize=4]
 * @returns {{completions: Array<{id: string, workerId: number, startAt: number, endAt: number, waitMs: number}>, maxWaitMs: number, totalFinishAt: number}}
 */
function scheduleLibuvThreadPool(tasks, poolSize = 4) {
  // Implement
}`,
      referenceSolution: `function scheduleLibuvThreadPool(tasks, poolSize = 4) {
  if (!Array.isArray(tasks) || tasks.length === 0) {
    return { completions: [], maxWaitMs: 0, totalFinishAt: 0 };
  }

  const ordered = tasks
    .map((t, idx) => ({ ...t, idx }))
    .sort((a, b) => a.submitAt - b.submitAt || a.idx - b.idx);

  const workerFreeAt = new Array(Math.max(1, poolSize)).fill(0);
  const completions = [];
  let maxWaitMs = 0;
  let totalFinishAt = 0;

  for (let i = 0; i < ordered.length; i++) {
    const task = ordered[i];
    let chosenWorker = 0;
    for (let w = 1; w < workerFreeAt.length; w++) {
      if (workerFreeAt[w] < workerFreeAt[chosenWorker]) {
        chosenWorker = w;
      }
    }

    const startAt = Math.max(task.submitAt, workerFreeAt[chosenWorker]);
    const endAt = startAt + task.durationMs;
    const waitMs = startAt - task.submitAt;

    workerFreeAt[chosenWorker] = endAt;
    if (waitMs > maxWaitMs) maxWaitMs = waitMs;
    if (endAt > totalFinishAt) totalFinishAt = endAt;

    completions.push({
      id: task.id,
      workerId: chosenWorker,
      startAt,
      endAt,
      waitMs
    });
  }

  completions.sort((a, b) => a.endAt - b.endAt || a.workerId - b.workerId);
  return { completions, maxWaitMs, totalFinishAt };
}`,
      hints: [
        'Track each thread’s next-available time in `workerFreeAt = new Array(poolSize).fill(0)`.',
        'Pick the lowest-index worker with the minimum `workerFreeAt` time, then advance its availability to `startAt + durationMs`.'
      ],
      tests: [
        {
          description: 'Stalls dns.lookup behind two saturated crypto jobs when poolSize is 2',
          input: [
            [
              { id: 'c1', submitAt: 0, durationMs: 50 },
              { id: 'c2', submitAt: 0, durationMs: 50 },
              { id: 'dns', submitAt: 5, durationMs: 10 }
            ],
            2
          ],
          expected: {
            completions: [
              { id: 'c1', workerId: 0, startAt: 0, endAt: 50, waitMs: 0 },
              { id: 'c2', workerId: 1, startAt: 0, endAt: 50, waitMs: 0 },
              { id: 'dns', workerId: 0, startAt: 50, endAt: 60, waitMs: 45 }
            ],
            maxWaitMs: 45,
            totalFinishAt: 60
          }
        },
        {
          description: 'Zero wait when poolSize 4 has capacity for all tasks',
          input: [
            [
              { id: 'f1', submitAt: 10, durationMs: 20 },
              { id: 'f2', submitAt: 12, durationMs: 5 }
            ],
            4
          ],
          expected: {
            completions: [
              { id: 'f2', workerId: 1, startAt: 12, endAt: 17, waitMs: 0 },
              { id: 'f1', workerId: 0, startAt: 10, endAt: 30, waitMs: 0 }
            ],
            maxWaitMs: 0,
            totalFinishAt: 30
          }
        },
        {
          description: 'Handles out-of-order submission timestamps deterministically',
          input: [
            [
              { id: 'late', submitAt: 20, durationMs: 5 },
              { id: 'early', submitAt: 0, durationMs: 15 }
            ],
            1
          ],
          expected: {
            completions: [
              { id: 'early', workerId: 0, startAt: 0, endAt: 15, waitMs: 0 },
              { id: 'late', workerId: 0, startAt: 20, endAt: 25, waitMs: 0 }
            ],
            maxWaitMs: 0,
            totalFinishAt: 25
          }
        }
      ]
    },
    {
      id: 'node-12',
      title: 'Libuv Timer Min-Heap & 1ms/32-Bit Clamping',
      tier: 'Tier 2: Libuv Event Loop & Async I/O',
      difficulty: 'Intermediate',
      xp: 150,
      conceptExplanation: `
        <p>Inside Node.js, <code>setTimeout(cb, delay)</code> does not spawn a timer per callback in the OS kernel. Instead, Node groups timeouts into linked lists per integer millisecond delay inside a <strong>Min-Heap</strong> ordered by expiration timestamp.</p>
        <h4>Node.js Timer Clamping Rules (Source-Level Truth)</h4>
        <ul>
          <li><code>TIMEOUT_MAX = 2147483647</code> (<code>2^31 - 1</code> ms, ~24.8 days).</li>
          <li>In Node's <code>internal/timers.js</code>, any delay <code>&lt; 1</code>, <code>&gt; TIMEOUT_MAX</code>, negative, or non-finite/NaN is silently <strong>clamped to <code>1ms</code></strong>! (A common production bug: setting a 30-day timeout triggers immediately in 1ms!)</li>
          <li>During Libuv's Timers phase, all timers with <code>fireAt &lt;= nowMs</code> fire in ascending order of <code>(fireAt, insertionOrder)</code>.</li>
        </ul>
      `,
      mendixRosetta: {
        title: 'Mendix Equivalent: Scheduled Events & 32-Bit Interval Overflow',
        explanation: 'Mendix Scheduled Events store next-run timestamps in the database using Java Date/Long values and evaluate cron intervals on a cluster leader. In Node.js, passing a 32-bit-overflowing millisecond delay (>24.8 days) to setTimeout silently resets it to 1 millisecond.'
      },
      interviewQuestion: {
        targetFirms: 'Amazon / PayPal / Atlassian',
        question: 'What happens in Node.js if you call `setTimeout(runCleanup, 30 * 24 * 60 * 60 * 1000)` (30 days)?',
        whatInterviewerExpects: 'Exact identification of the signed 32-bit integer limit (2,147,483,647 ms ≈ 24.85 days) and Node’s clamping to 1ms with TimeoutOverflowWarning.',
        trapToAvoid: 'Saying it throws an Error or simply caps at 24.8 days—Node emits a warning and clamps down to 1ms, firing immediately!',
        modelAnswer: '<code>30 days</code> equals <code>2,592,000,000 ms</code>, which exceeds the 32-bit signed max <code>2,147,483,647 ms</code> (~24.85 days) used by Libuv’s timer integer representation. Node logs a <code>TimeoutOverflowWarning</code> and clamps the delay down to <strong>1ms</strong>, causing your monthly cleanup job to run 1 millisecond later (and if rescheduled in an interval, loop every 1ms!). Long schedules should use cron/persistent job queues or chained multi-day timers.'
      },
      problemStatement: `
        <p>Implement <code>prioritizeTimerWheel(timers, nowMs)</code> to clamp delays and partition expired vs pending Node.js timers.</p>
        <ul>
          <li><code>TIMEOUT_MAX = 2147483647</code>.</li>
          <li><code>timers</code>: array of <code>{ id: string, scheduledAt: number, delayMs: number }</code>.</li>
          <li>If <code>typeof delayMs !== 'number' || !Number.isFinite(delayMs) || delayMs &lt; 1 || delayMs &gt; TIMEOUT_MAX</code>, clamp <code>effectiveDelay = 1</code> and include <code>id</code> in <code>clampedIds</code> (in input order). Otherwise <code>effectiveDelay = Math.trunc(delayMs)</code>.</li>
          <li>Compute <code>fireAt = scheduledAt + effectiveDelay</code>.</li>
          <li>Partition into <code>firedIds</code> (<code>fireAt &lt;= nowMs</code>) and <code>pendingIds</code> (<code>fireAt &gt; nowMs</code>), each sorted by <code>(fireAt ascending, originalIndex ascending)</code>.</li>
        </ul>
        <pre><code>prioritizeTimerWheel([
  { id: 'monthly', scheduledAt: 0, delayMs: 2592000000 },
  { id: 'zero', scheduledAt: 10, delayMs: 0 },
  { id: 'future', scheduledAt: 10, delayMs: 50 }
], 15)
// => { firedIds: ['monthly', 'zero'], pendingIds: ['future'], clampedIds: ['monthly', 'zero'] }</code></pre>
      `,
      functionName: 'prioritizeTimerWheel',
      starterCode: `/**
 * Applies Node.js 1ms/32-bit timer clamping and orders expired vs pending min-heap timers.
 * @param {Array<{id: string, scheduledAt: number, delayMs: number}>} timers
 * @param {number} nowMs
 * @returns {{firedIds: string[], pendingIds: string[], clampedIds: string[]}}
 */
function prioritizeTimerWheel(timers, nowMs) {
  // Implement
}`,
      referenceSolution: `function prioritizeTimerWheel(timers, nowMs) {
  const TIMEOUT_MAX = 2147483647;
  const fired = [];
  const pending = [];
  const clampedIds = [];

  for (let i = 0; i < timers.length; i++) {
    const t = timers[i];
    let effectiveDelay;
    if (typeof t.delayMs !== 'number' || !Number.isFinite(t.delayMs) || t.delayMs < 1 || t.delayMs > TIMEOUT_MAX) {
      effectiveDelay = 1;
      clampedIds.push(t.id);
    } else {
      effectiveDelay = Math.trunc(t.delayMs);
    }

    const entry = {
      id: t.id,
      fireAt: t.scheduledAt + effectiveDelay,
      idx: i
    };

    if (entry.fireAt <= nowMs) {
      fired.push(entry);
    } else {
      pending.push(entry);
    }
  }

  fired.sort((a, b) => a.fireAt - b.fireAt || a.idx - b.idx);
  pending.sort((a, b) => a.fireAt - b.fireAt || a.idx - b.idx);

  return {
    firedIds: fired.map(e => e.id),
    pendingIds: pending.map(e => e.id),
    clampedIds
  };
}`,
      hints: [
        'Check `delayMs < 1 || delayMs > 2147483647 || !Number.isFinite(delayMs)` before computing `fireAt`.',
        'Sort fired and pending separately using `(a.fireAt - b.fireAt || a.idx - b.idx)` to preserve FIFO order for equal timestamps.'
      ],
      tests: [
        {
          description: 'Clamps 30-day overflow and 0ms timer to 1ms and orders by expiration time',
          input: [[
            { id: 'monthly', scheduledAt: 0, delayMs: 2592000000 },
            { id: 'zero', scheduledAt: 10, delayMs: 0 },
            { id: 'future', scheduledAt: 10, delayMs: 50 }
          ], 15],
          expected: { firedIds: ['monthly', 'zero'], pendingIds: ['future'], clampedIds: ['monthly', 'zero'] }
        },
        {
          description: 'Preserves insertion order when two timers expire at the exact same tick',
          input: [[
            { id: 'first', scheduledAt: 5, delayMs: 10 },
            { id: 'second', scheduledAt: 0, delayMs: 15 },
            { id: 'neg', scheduledAt: 14, delayMs: -5 }
          ], 15],
          expected: { firedIds: ['first', 'second', 'neg'], pendingIds: [], clampedIds: ['neg'] }
        },
        {
          description: 'Does not clamp exact TIMEOUT_MAX boundary 2147483647',
          input: [[{ id: 'maxOk', scheduledAt: 0, delayMs: 2147483647 }], 1000],
          expected: { firedIds: [], pendingIds: ['maxOk'], clampedIds: [] }
        }
      ]
    },
    {
      id: 'node-13',
      title: 'Cooperative CPU Yielding via Time-Sliced Chunking',
      tier: 'Tier 2: Libuv Event Loop & Async I/O',
      difficulty: 'Intermediate',
      xp: 150,
      conceptExplanation: `
        <p>When a Node.js service must process a large in-memory batch (such as computing margin risk across 50,000 NexusTrade positions) on the main thread, doing it inside one synchronous <code>for</code> loop stalls all incoming sockets until completion.</p>
        <h4>Cooperative Yielding with <code>setImmediate</code></h4>
        <ul>
          <li>By slicing the work into chunks whose execution cost stays within a strict frame budget (e.g., <code>budgetMs = 10ms</code>) and yielding via <code>setImmediate()</code> between chunks, Libuv is permitted to enter the Poll phase and serve waiting HTTP/WebSocket traffic every 10ms!</li>
          <li><strong>Why <code>setImmediate</code> instead of <code>process.nextTick</code>?</strong> Yielding via <code>nextTick</code> never lets the Event Loop reach Poll—zero I/O gets served between chunks!</li>
        </ul>
      `,
      mendixRosetta: {
        title: 'Mendix Equivalent: Microflow Batch Processing with Offset/Limit Commits',
        explanation: 'Mendix best practices forbid retrieving and looping 100,000 records in one Microflow transaction (which locks DB tables and exhausts heap); instead you process batches of 500–1000 objects per commit cycle. In Node.js, time-sliced chunks yielding via setImmediate serve the exact same responsiveness purpose.'
      },
      interviewQuestion: {
        targetFirms: 'Amazon / Flipkart / Shopify',
        question: 'If you partition a 200ms CPU loop into 20 chunks of 10ms, why must you yield using `setImmediate` rather than `Promise.resolve()` or `process.nextTick()`?',
        whatInterviewerExpects: 'Understanding that Poll I/O sits between macro-task phases, whereas microtasks/nextTick drain completely before Poll ever runs.',
        trapToAvoid: 'Assuming `await Promise.resolve()` yields to incoming network requests—it stays inside the microtask checkpoint and still starves I/O.',
        modelAnswer: 'Both <code>process.nextTick()</code> and <code>await Promise.resolve()</code> run inside microtask checkpoints that drain entirely before Libuv can advance to the Poll phase to accept or flush TCP sockets. Chunking a 200ms loop with <code>await Promise.resolve()</code> still freezes the server for 200ms! By awaiting <code>new Promise(r => setImmediate(r))</code>, you schedule resumption in Libuv’s Check phase, allowing timers and pending network I/O in Poll to execute cleanly between every 10ms slice.'
      },
      problemStatement: `
        <p>Implement <code>partitionCpuTask(items, itemCostMs, budgetMs)</code> to plan cooperative Event-Loop chunks.</p>
        <ul>
          <li><code>items</code>: array of task identifiers (any JSON values).</li>
          <li><code>itemCostMs</code>: positive duration per item; <code>budgetMs</code>: maximum duration budget per tick slice.</li>
          <li>Compute <code>perChunk = Math.max(1, Math.floor(budgetMs / itemCostMs))</code>.</li>
          <li>Slice <code>items</code> sequentially into chunks of length at most <code>perChunk</code>.</li>
          <li>Return <code>{ chunks, totalYields, maxChunkMs }</code> where <code>totalYields = Math.max(0, chunks.length - 1)</code> and <code>maxChunkMs</code> is the highest chunk duration (<code>0</code> if empty).</li>
        </ul>
        <pre><code>partitionCpuTask(['a', 'b', 'c', 'd', 'e'], 4, 10)
// perChunk = 2 => { chunks: [['a','b'], ['c','d'], ['e']], totalYields: 2, maxChunkMs: 8 }</code></pre>
      `,
      functionName: 'partitionCpuTask',
      starterCode: `/**
 * Partitions a CPU-bound array into Event-Loop-friendly slices within budgetMs.
 * @param {any[]} items
 * @param {number} itemCostMs
 * @param {number} budgetMs
 * @returns {{chunks: any[][], totalYields: number, maxChunkMs: number}}
 */
function partitionCpuTask(items, itemCostMs, budgetMs) {
  // Implement
}`,
      referenceSolution: `function partitionCpuTask(items, itemCostMs, budgetMs) {
  if (!Array.isArray(items) || items.length === 0) {
    return { chunks: [], totalYields: 0, maxChunkMs: 0 };
  }

  const perChunk = Math.max(1, Math.floor(budgetMs / itemCostMs));
  const chunks = [];
  let maxChunkMs = 0;

  for (let i = 0; i < items.length; i += perChunk) {
    const slice = items.slice(i, i + perChunk);
    chunks.push(slice);
    const cost = slice.length * itemCostMs;
    if (cost > maxChunkMs) maxChunkMs = cost;
  }

  return {
    chunks,
    totalYields: Math.max(0, chunks.length - 1),
    maxChunkMs
  };
}`,
      hints: [
        'Use `Math.max(1, Math.floor(budgetMs / itemCostMs))` so an item cost larger than budgetMs still processes 1 item at a time without infinite looping.',
        'totalYields is chunks.length - 1 (or 0 for empty/single chunk) since no yield is needed after the final chunk.'
      ],
      tests: [
        {
          description: 'Slices 5 items cleanly into chunks of 2 under 10ms budget',
          input: [['a', 'b', 'c', 'd', 'e'], 4, 10],
          expected: { chunks: [['a', 'b'], ['c', 'd'], ['e']], totalYields: 2, maxChunkMs: 8 }
        },
        {
          description: 'Processes 1 item per chunk when single item exceeds budgetMs',
          input: [[1, 2], 25, 10],
          expected: { chunks: [[1], [2]], totalYields: 1, maxChunkMs: 25 }
        },
        {
          description: 'Returns zero yields when all items fit within one slice or input is empty',
          input: [[], 5, 20],
          expected: { chunks: [], totalYields: 0, maxChunkMs: 0 }
        }
      ]
    },
    {
      id: 'node-14',
      title: 'AsyncLocalStorage Context Isolation & Propagation',
      tier: 'Tier 2: Libuv Event Loop & Async I/O',
      difficulty: 'Intermediate',
      xp: 150,
      conceptExplanation: `
        <p>Unlike multi-threaded servers (Java/Go) that use thread-local storage, thousands of interleaved requests share the <strong>single main thread</strong> in Node.js. Storing <code>global.currentRequestId</code> immediately causes cross-request data leaks across every <code>await</code> boundary!</p>
        <h4>How Node's <code>AsyncLocalStorage</code> Solves Implicit Context</h4>
        <ul>
          <li>Backed by V8's internal <code>async_hooks</code> / <code>AsyncContextFrame</code> propagation, <code>als.run(store, fn)</code> binds a lexical execution context across Promises, Timers, EventEmitters, and Libuv callbacks automatically.</li>
          <li>When execution exits <code>run()</code> (or awaits a concurrent request), V8 automatically restores the previous frame's store with zero cross-request leakage.</li>
          <li><code>enterWith(store)</code> mutates the <em>current</em> asynchronous execution context in place without creating a scoped callback wrapper—dangerous if called outside an isolated frame!</li>
        </ul>
      `,
      mendixRosetta: {
        title: 'Mendix Equivalent: Implicit IContext Passed to Every Java Action & Microflow',
        explanation: 'Mendix threads an explicit IContext object (containing current User, Session, and Transaction) into every Microflow and Java Action automatically. AsyncLocalStorage provides that same seamless per-request context propagation in Node.js without manually threading `ctx` through 12 function signatures.'
      },
      interviewQuestion: {
        targetFirms: 'Datadog / Vercel / Stripe',
        question: 'How does `AsyncLocalStorage` propagate correlation IDs across `await` and `setTimeout` without leaking between concurrent HTTP requests, and what is a common pitfall that breaks context propagation?',
        whatInterviewerExpects: 'AsyncContextFrame / Promise resource binding across async boundaries, plus pitfalls like custom user-space callback queues / connection pools initialized outside `als.run()`.',
        trapToAvoid: 'Saying AsyncLocalStorage uses OS thread-local storage—Node.js runs multiple requests concurrently on ONE thread.',
        modelAnswer: 'In Node 20+, <code>AsyncLocalStorage</code> uses V8’s <code>AsyncContextFrame</code> (and previously <code>async_hooks</code>) to capture the active store reference whenever a Promise, timer, or async resource is created, and automatically swaps it back onto the current execution context when that continuation resumes. The biggest pitfall is <strong>user-space callback pooling</strong> (for example, an older DB pool or custom batch queue created at app startup): callbacks enqueued in a shared array inherit the async context of whoever pushed them or whoever initialized the pool unless explicitly wrapped with <code>AsyncResource.bind()</code>.'
      },
      problemStatement: `
        <p>Implement <code>traceAsyncLocalContext(ops)</code> to model scoped <code>als.run()</code>, <code>enterWith()</code>, and snapshot logging.</p>
        <ul>
          <li>Start with a single root frame whose store is <code>null</code>.</li>
          <li><code>{ op: 'run', store: object }</code>: push a new frame holding a shallow copy of <code>store</code> (independent of parent, matching <code>als.run(store, fn)</code>).</li>
          <li><code>{ op: 'exit' }</code>: pop the top frame if depth &gt; 1 (never pop the root frame).</li>
          <li><code>{ op: 'enterWith', store: object }</code>: replace the top frame's store with a shallow copy of <code>store</code>.</li>
          <li><code>{ op: 'log', label: string }</code>: record <code>{ label, store }</code> where <code>store</code> is a copy of the active frame's store (or <code>null</code>).</li>
          <li>Return <code>{ logs, activeDepth }</code> (<code>activeDepth = stack.length - 1</code>, i.e., <code>0</code> at root).</li>
        </ul>
        <pre><code>traceAsyncLocalContext([
  { op: 'log', label: 'boot' },
  { op: 'run', store: { reqId: 'r1' } },
  { op: 'log', label: 'handler' },
  { op: 'exit' },
  { op: 'log', label: 'after' }
])
// => { logs: [{ label: 'boot', store: null }, { label: 'handler', store: { reqId: 'r1' } }, { label: 'after', store: null }], activeDepth: 0 }</code></pre>
      `,
      functionName: 'traceAsyncLocalContext',
      starterCode: `/**
 * Simulates AsyncLocalStorage scoped frame push/exit and enterWith mutations.
 * @param {Array<{op: 'run'|'exit'|'enterWith'|'log', store?: Record<string, any>, label?: string}>} ops
 * @returns {{logs: Array<{label: string, store: Record<string, any>|null}>, activeDepth: number}}
 */
function traceAsyncLocalContext(ops) {
  // Implement
}`,
      referenceSolution: `function traceAsyncLocalContext(ops) {
  const stack = [null];
  const logs = [];

  for (let i = 0; i < ops.length; i++) {
    const item = ops[i];
    if (item.op === 'run') {
      stack.push(item.store ? { ...item.store } : null);
    } else if (item.op === 'exit') {
      if (stack.length > 1) stack.pop();
    } else if (item.op === 'enterWith') {
      stack[stack.length - 1] = item.store ? { ...item.store } : null;
    } else if (item.op === 'log') {
      const current = stack[stack.length - 1];
      logs.push({
        label: item.label,
        store: current ? { ...current } : null
      });
    }
  }

  return {
    logs,
    activeDepth: stack.length - 1
  };
}`,
      hints: [
        'Initialize `stack = [null]` so root context is always cleanly isolated as `null`.',
        'Clone store objects on both `run`/`enterWith` and `log` to ensure logged snapshots are immutable.'
      ],
      tests: [
        {
          description: 'Isolates nested als.run contexts and restores null on exit',
          input: [[
            { op: 'log', label: 'boot' },
            { op: 'run', store: { reqId: 'r1' } },
            { op: 'log', label: 'handler' },
            { op: 'exit' },
            { op: 'log', label: 'after' }
          ]],
          expected: {
            logs: [
              { label: 'boot', store: null },
              { label: 'handler', store: { reqId: 'r1' } },
              { label: 'after', store: null }
            ],
            activeDepth: 0
          }
        },
        {
          description: 'Restores outer frame store after inner run exits and reflects enterWith mutation',
          input: [[
            { op: 'run', store: { reqId: 'outer', user: 'u1' } },
            { op: 'run', store: { reqId: 'inner' } },
            { op: 'log', label: 'inside' },
            { op: 'exit' },
            { op: 'log', label: 'backOuter' },
            { op: 'enterWith', store: { reqId: 'mutated' } },
            { op: 'log', label: 'afterEnterWith' }
          ]],
          expected: {
            logs: [
              { label: 'inside', store: { reqId: 'inner' } },
              { label: 'backOuter', store: { reqId: 'outer', user: 'u1' } },
              { label: 'afterEnterWith', store: { reqId: 'mutated' } }
            ],
            activeDepth: 1
          }
        },
        {
          description: 'Safely ignores extra exit operations at root depth',
          input: [[{ op: 'exit' }, { op: 'log', label: 'root' }]],
          expected: { logs: [{ label: 'root', store: null }], activeDepth: 0 }
        }
      ]
    },
    {
      id: 'node-15',
      title: 'EventEmitter Sync Dispatch, once() & Leak Guard',
      tier: 'Tier 2: Libuv Event Loop & Async I/O',
      difficulty: 'Intermediate',
      xp: 150,
      conceptExplanation: `
        <p>Almost every core Node.js primitive—<code>Stream</code>, <code>net.Socket</code>, <code>http.Server</code>, <code>process</code>, and <code>ChildProcess</code>—inherits from <code>events.EventEmitter</code>. Two subtleties trip up developers in production:</p>
        <h4>Synchronous Dispatch & Listener Snapshot Semantics</h4>
        <ul>
          <li><code>emitter.emit()</code> invokes listeners <strong>synchronously</strong> in registration order (not on the next tick!).</li>
          <li>Before iterating listeners during <code>emit()</code>, Node takes a shallow copy of the listener array. Listeners added <em>inside</em> an active listener won't run until the next <code>emit()</code>, while <code>once()</code> listeners remove themselves before invocation.</li>
          <li>When more than <code>defaultMaxListeners</code> (<code>10</code>) listeners accumulate on one event name, Node emits a <code>MaxListenersExceededWarning</code> to expose missing <code>off()</code> cleanup leaks!</li>
        </ul>
      `,
      mendixRosetta: {
        title: 'Mendix Equivalent: Domain Entity Before/After Event Handlers',
        explanation: 'Mendix Entity Event Handlers (BeforeCommit, AfterCreate) fire synchronously within the current transaction in configured order. Similarly, Node’s EventEmitter dispatches handlers synchronously—meaning heavy work or forgotten listener deregistration inside `on()` directly leaks memory and stalls the loop.'
      },
      interviewQuestion: {
        targetFirms: 'Microsoft / Salesforce / Atlassian',
        question: 'Is `EventEmitter.emit()` synchronous or asynchronous, and what happens if Listener A attaches Listener B (or throws/unregisters) during `emit()`?',
        whatInterviewerExpects: 'Confirmation of synchronous FIFO dispatch, snapshot copy protecting against mutation during iteration, and special "error" event crash behavior when no "error" listener is attached.',
        trapToAvoid: 'Saying emit() schedules listeners on the Event Loop—it calls them synchronously on the active stack.',
        modelAnswer: '<code>EventEmitter.emit()</code> is 100% <strong>synchronous</strong>; listeners execute on the same call stack before <code>emit()</code> returns. Node snapshots the listener array at the start of <code>emit()</code>, so if Listener A calls <code>on(event, listenerB)</code> during emission, <code>listenerB</code> will NOT run until the next <code>emit()</code>. Similarly, <code>once()</code> removes itself right before calling its target function so re-entrant emits don’t double-fire. Also remember Node’s special rule: emitting <code>"error"</code> with zero listeners throws an uncaught exception and crashes the process.'
      },
      problemStatement: `
        <p>Implement <code>dispatchEventEmitter(ops, maxListeners = 10)</code> supporting <code>'on'</code>, <code>'once'</code>, <code>'off'</code>, and <code>'emit'</code>.</p>
        <ul>
          <li><code>{ op: 'on'|'once', event, fnName }</code>: append listener. If the new listener count on <code>event</code> equals <code>maxListeners + 1</code> (first threshold crossing), record <code>event</code> in <code>leakWarnings</code>.</li>
          <li><code>{ op: 'off', event, fnName }</code>: remove the <strong>most recently added</strong> matching listener for <code>(event, fnName)</code> (matching Node's LIFO removal in <code>removeListener</code>).</li>
          <li><code>{ op: 'emit', event, payload }</code>: snapshot current listeners for <code>event</code>; remove any <code>once</code> listeners from live registry before running, and push <code>{ event, fnName, payload }</code> to <code>invocations</code>.</li>
          <li>Return <code>{ invocations, leakWarnings, activeCounts }</code> where <code>activeCounts</code> maps every seen event name to its remaining listener count.</li>
        </ul>
        <pre><code>dispatchEventEmitter([
  { op: 'once', event: 'tick', fnName: 'init' },
  { op: 'on', event: 'tick', fnName: 'log' },
  { op: 'emit', event: 'tick', payload: 100 },
  { op: 'emit', event: 'tick', payload: 101 }
], 10)
// => { invocations: [{ event: 'tick', fnName: 'init', payload: 100 }, { event: 'tick', fnName: 'log', payload: 100 }, { event: 'tick', fnName: 'log', payload: 101 }], leakWarnings: [], activeCounts: { tick: 1 } }</code></pre>
      `,
      functionName: 'dispatchEventEmitter',
      starterCode: `/**
 * Models EventEmitter synchronous snapshot dispatch, once() cleanup, and maxListeners leak warnings.
 * @param {Array<{op: 'on'|'once'|'off'|'emit', event: string, fnName?: string, payload?: any}>} ops
 * @param {number} [maxListeners=10]
 * @returns {{invocations: Array<{event: string, fnName: string, payload: any}>, leakWarnings: string[], activeCounts: Record<string, number>}}
 */
function dispatchEventEmitter(ops, maxListeners = 10) {
  // Implement
}`,
      referenceSolution: `function dispatchEventEmitter(ops, maxListeners = 10) {
  const registry = {};
  const warned = new Set();
  const leakWarnings = [];
  const invocations = [];

  for (let i = 0; i < ops.length; i++) {
    const step = ops[i];
    if (!Object.prototype.hasOwnProperty.call(registry, step.event)) {
      registry[step.event] = [];
    }
    const list = registry[step.event];

    if (step.op === 'on' || step.op === 'once') {
      list.push({ fnName: step.fnName, once: step.op === 'once' });
      if (list.length > maxListeners && !warned.has(step.event)) {
        warned.add(step.event);
        leakWarnings.push(step.event);
      }
    } else if (step.op === 'off') {
      for (let j = list.length - 1; j >= 0; j--) {
        if (list[j].fnName === step.fnName) {
          list.splice(j, 1);
          break;
        }
      }
    } else if (step.op === 'emit') {
      const snapshot = list.slice();
      registry[step.event] = list.filter(item => !item.once);
      for (let j = 0; j < snapshot.length; j++) {
        invocations.push({
          event: step.event,
          fnName: snapshot[j].fnName,
          payload: step.payload === undefined ? null : step.payload
        });
      }
    }
  }

  const activeCounts = {};
  const events = Object.keys(registry);
  for (let i = 0; i < events.length; i++) {
    activeCounts[events[i]] = registry[events[i]].length;
  }

  return { invocations, leakWarnings, activeCounts };
}`,
      hints: [
        'Take a shallow copy (`list.slice()`) at emit time and strip `once` listeners from `registry[event]` before iterating the snapshot.',
        'In `off`, iterate backwards from `list.length - 1` to remove only the most recently registered matching listener.'
      ],
      tests: [
        {
          description: 'Fires once listener exactly once while keeping persistent listener active',
          input: [[
            { op: 'once', event: 'tick', fnName: 'init' },
            { op: 'on', event: 'tick', fnName: 'log' },
            { op: 'emit', event: 'tick', payload: 100 },
            { op: 'emit', event: 'tick', payload: 101 }
          ], 10],
          expected: {
            invocations: [
              { event: 'tick', fnName: 'init', payload: 100 },
              { event: 'tick', fnName: 'log', payload: 100 },
              { event: 'tick', fnName: 'log', payload: 101 }
            ],
            leakWarnings: [],
            activeCounts: { tick: 1 }
          }
        },
        {
          description: 'Emits leak warning once when listener count exceeds maxListeners',
          input: [[
            { op: 'on', event: 'data', fnName: 'h1' },
            { op: 'on', event: 'data', fnName: 'h2' },
            { op: 'on', event: 'data', fnName: 'h3' },
            { op: 'on', event: 'data', fnName: 'h4' }
          ], 2],
          expected: { invocations: [], leakWarnings: ['data'], activeCounts: { data: 4 } }
        },
        {
          description: 'Removes only one matching listener per off() call',
          input: [[
            { op: 'on', event: 'msg', fnName: 'cb' },
            { op: 'on', event: 'msg', fnName: 'cb' },
            { op: 'off', event: 'msg', fnName: 'cb' },
            { op: 'emit', event: 'msg', payload: 'ok' }
          ], 10],
          expected: {
            invocations: [{ event: 'msg', fnName: 'cb', payload: 'ok' }],
            leakWarnings: [],
            activeCounts: { msg: 1 }
          }
        }
      ]
    },
    {
      id: 'node-16',
      title: 'Cascading Cancellation with AbortController Tree',
      tier: 'Tier 2: Libuv Event Loop & Async I/O',
      difficulty: 'Intermediate',
      xp: 150,
      conceptExplanation: `
        <p>When an HTTP client disconnects or a request hits a timeout deadline, continuing to run downstream DB queries, <code>fetch()</code> calls, and Stream reads wastes CPU and connection pool capacity. Modern Node.js standardizes cancellation across all APIs using Web-standard <strong><code>AbortController</code> / <code>AbortSignal</code></strong> (including <code>AbortSignal.any()</code> and <code>AbortSignal.timeout()</code>).</p>
        <h4>Cancellation Tree & Idempotency Rules</h4>
        <ul>
          <li>Aborting a parent signal immediately cascades the abort reason downward to linked child signals (e.g., request signal &rarr; BFF fanout signals &rarr; DB query signals).</li>
          <li><strong>Idempotency:</strong> Calling <code>abort('second')</code> on an already-aborted signal is a no-op; the original <code>signal.reason</code> stays immutable.</li>
          <li>Listeners attached to an aborted signal must be cleaned up (or never double-invoked) to prevent retaining request closures inside long-lived parent controllers!</li>
        </ul>
      `,
      mendixRosetta: {
        title: 'Mendix Equivalent: Client Disconnect & Microflow Timeout Rollback',
        explanation: 'Mendix Java actions can check connection/transaction status or configure database query timeouts, but lack a native composable tree cancellation token across parallel REST integrations. Node’s AbortSignal lets one top-level timeout abort an entire tree of HTTP, stream, and timer operations cleanly.'
      },
      interviewQuestion: {
        targetFirms: 'Vercel / Cloudflare / Google',
        question: 'How can `AbortSignal` cause a memory leak if you pass a long-lived singleton `AbortSignal` into thousands of short-lived requests, and how does `AbortSignal.any()` / `{ once: true }` prevent it?',
        whatInterviewerExpects: 'Understanding that adding abort event listeners onto a long-lived controller retains request closures until abort or explicit `removeEventListener`, and using cleanup or `AbortSignal.any()` weak references.',
        trapToAvoid: 'Assuming AbortSignal listeners automatically disappear when a fetch Promise resolves—without `removeEventListener` or WeakRef-backed `AbortSignal.any()`, the parent retains the listener!',
        modelAnswer: 'If a global shutdown <code>AbortController</code> registers an <code>abort</code> listener for every incoming request and you forget to call <code>removeEventListener</code> in a <code>finally</code> block when the request finishes normally, the global controller retains every request closure forever—an instant OOM leak! Modern Node mitigates this by cleaning up via <code>finally { signal.removeEventListener(...) }</code> or composing signals with <code>AbortSignal.any()</code>, which uses weak references internally so completed child signals can be garbage collected.'
      },
      problemStatement: `
        <p>Implement <code>propagateAbortSignal(nodes, triggers)</code> to execute cascading signal cancellation across a hierarchy.</p>
        <ul>
          <li><code>nodes</code>: array of <code>{ id: string, parentId: string | null, listenerName: string }</code>.</li>
          <li><code>triggers</code>: array of <code>{ id: string, reason: string }</code> fired sequentially.</li>
          <li>When node <code>X</code> is triggered and not yet aborted: mark <code>X</code> and traverse descendants (children in <code>nodes</code> input order via DFS pre-order) that are not yet aborted, marking each with the same <code>reason</code> and <code>sourceId: trigger.id</code>.</li>
          <li>Already-aborted nodes keep their first <code>reason</code> and are NOT re-triggered.</li>
          <li>Return <code>{ aborted: Array&lt;{ id, reason, sourceId, listenerName }&gt;, unAbortedIds: string[] }</code>.</li>
        </ul>
        <pre><code>propagateAbortSignal(
  [{ id: 'req', parentId: null, listenerName: 'closeReq' }, { id: 'db', parentId: 'req', listenerName: 'cancelSql' }],
  [{ id: 'req', reason: 'CLIENT_CLOSED' }, { id: 'db', reason: 'TIMEOUT' }]
)
// => { aborted: [{ id: 'req', reason: 'CLIENT_CLOSED', sourceId: 'req', listenerName: 'closeReq' }, { id: 'db', reason: 'CLIENT_CLOSED', sourceId: 'req', listenerName: 'cancelSql' }], unAbortedIds: [] }</code></pre>
      `,
      functionName: 'propagateAbortSignal',
      starterCode: `/**
 * Propagates idempotent AbortSignal cancellation down a signal hierarchy.
 * @param {Array<{id: string, parentId: string|null, listenerName: string}>} nodes
 * @param {Array<{id: string, reason: string}>} triggers
 * @returns {{aborted: Array<{id: string, reason: string, sourceId: string, listenerName: string}>, unAbortedIds: string[]}}
 */
function propagateAbortSignal(nodes, triggers) {
  // Implement
}`,
      referenceSolution: `function propagateAbortSignal(nodes, triggers) {
  const nodeMap = {};
  const childrenMap = {};
  for (let i = 0; i < nodes.length; i++) {
    const n = nodes[i];
    nodeMap[n.id] = n;
    childrenMap[n.id] = [];
  }
  for (let i = 0; i < nodes.length; i++) {
    const n = nodes[i];
    if (n.parentId && childrenMap[n.parentId]) {
      childrenMap[n.parentId].push(n.id);
    }
  }

  const abortedSet = new Set();
  const aborted = [];

  function abortSubtree(nodeId, reason, sourceId) {
    if (!nodeMap[nodeId] || abortedSet.has(nodeId)) return;
    abortedSet.add(nodeId);
    aborted.push({
      id: nodeId,
      reason,
      sourceId,
      listenerName: nodeMap[nodeId].listenerName
    });

    const children = childrenMap[nodeId] || [];
    for (let i = 0; i < children.length; i++) {
      abortSubtree(children[i], reason, sourceId);
    }
  }

  for (let i = 0; i < triggers.length; i++) {
    const tr = triggers[i];
    abortSubtree(tr.id, tr.reason, tr.id);
  }

  const unAbortedIds = [];
  for (let i = 0; i < nodes.length; i++) {
    if (!abortedSet.has(nodes[i].id)) {
      unAbortedIds.push(nodes[i].id);
    }
  }

  return { aborted, unAbortedIds };
}`,
      hints: [
        'Build a parentId -> children array adjacency list preserving the order nodes appear.',
        'Check `abortedSet.has(nodeId)` before recording or recursing so duplicate/subsequent aborts preserve the original reason.'
      ],
      tests: [
        {
          description: 'Cascades parent abort down to child and ignores subsequent child abort trigger',
          input: [
            [
              { id: 'req', parentId: null, listenerName: 'closeReq' },
              { id: 'db', parentId: 'req', listenerName: 'cancelSql' }
            ],
            [
              { id: 'req', reason: 'CLIENT_CLOSED' },
              { id: 'db', reason: 'TIMEOUT' }
            ]
          ],
          expected: {
            aborted: [
              { id: 'req', reason: 'CLIENT_CLOSED', sourceId: 'req', listenerName: 'closeReq' },
              { id: 'db', reason: 'CLIENT_CLOSED', sourceId: 'req', listenerName: 'cancelSql' }
            ],
            unAbortedIds: []
          }
        },
        {
          description: 'Child abort preserves its own reason while parent abort later skips already-aborted child',
          input: [
            [
              { id: 'root', parentId: null, listenerName: 'onRoot' },
              { id: 'c1', parentId: 'root', listenerName: 'onC1' },
              { id: 'c2', parentId: 'root', listenerName: 'onC2' }
            ],
            [
              { id: 'c1', reason: 'CACHE_HIT' },
              { id: 'root', reason: 'SHUTDOWN' }
            ]
          ],
          expected: {
            aborted: [
              { id: 'c1', reason: 'CACHE_HIT', sourceId: 'c1', listenerName: 'onC1' },
              { id: 'root', reason: 'SHUTDOWN', sourceId: 'root', listenerName: 'onRoot' },
              { id: 'c2', reason: 'SHUTDOWN', sourceId: 'root', listenerName: 'onC2' }
            ],
            unAbortedIds: []
          }
        },
        {
          description: 'Leaves unlinked sibling trees unAborted',
          input: [
            [
              { id: 'a', parentId: null, listenerName: 'onA' },
              { id: 'b', parentId: null, listenerName: 'onB' }
            ],
            [{ id: 'a', reason: 'ABORT_A' }]
          ],
          expected: {
            aborted: [{ id: 'a', reason: 'ABORT_A', sourceId: 'a', listenerName: 'onA' }],
            unAbortedIds: ['b']
          }
        }
      ]
    },
    {
      id: 'node-17',
      title: 'Graceful SIGTERM Draining & Keep-Alive Termination',
      tier: 'Tier 2: Libuv Event Loop & Async I/O',
      difficulty: 'Intermediate',
      xp: 150,
      conceptExplanation: `
        <p>When Kubernetes rolls out a new deployment, it sends <code>SIGTERM</code> to the pod and starts a <code>terminationGracePeriodSeconds</code> countdown (default 30s) before sending an uncatchable <code>SIGKILL</code>. Naively exiting immediately drops active database transactions and returns 502s to users.</p>
        <h4>The Keep-Alive Shutdown Trap</h4>
        <ul>
          <li>Calling <code>httpServer.close()</code> stops accepting <em>new</em> TCP connections, yet keeps existing HTTP/1.1 <strong>Keep-Alive</strong> idle sockets open until their keep-alive timeout expires!</li>
          <li>In Node 18.2+, <code>server.closeIdleConnections()</code> destroys idle sockets immediately while letting active requests finish, and <code>server.closeAllConnections()</code> acts as the hard deadline hammer if stragglers exceed <code>graceTimeoutMs</code>.</li>
          <li>During draining, readiness probes return <code>503 Service Unavailable</code> so load balancers stop routing new traffic.</li>
        </ul>
      `,
      mendixRosetta: {
        title: 'Mendix Equivalent: Mendix Cloud Runtime Graceful Stop & Drain',
        explanation: 'Stopping a Mendix node puts the load balancer into maintenance mode, awaits in-flight Microflow actions up to a shutdown timeout, and then halts the JVM. In Node.js, you explicitly wire `process.on("SIGTERM")` to reject new readiness checks, close idle keep-alive sockets, drain in-flight promises, and bound total shutdown time.'
      },
      interviewQuestion: {
        targetFirms: 'Amazon / Uber / Shopify',
        question: 'Why does `server.close(cb)` often hang for 5–60 seconds during a zero-downtime deployment, and how do you guarantee fast graceful shutdown in Node.js?',
        whatInterviewerExpects: 'HTTP Keep-Alive sockets holding the server open even when idle, `Connection: close` header during drain, `server.closeIdleConnections()`, and bounded timeout fallback.',
        trapToAvoid: 'Calling `process.exit(0)` inside the SIGTERM handler immediately without draining active DB commits or WAL flushes.',
        modelAnswer: '<code>server.close()</code> stops new TCP accepts, but HTTP/1.1 clients and ALBs hold persistent Keep-Alive connections open. Until every TCP socket closes, <code>close()</code> will not fire its callback. A production shutdown sequence: (1) flip an <code>isShuttingDown</code> flag so <code>/readyz</code> returns <code>503</code> and new HTTP responses add <code>Connection: close</code>; (2) call <code>server.close()</code> plus <code>server.closeIdleConnections()</code> (Node 18.2+); (3) flush database pools/streams; and (4) arm a <code>timer.unref()</code> hard timeout calling <code>server.closeAllConnections()</code> and exiting cleanly before Kubernetes sends <code>SIGKILL</code>.'
      },
      problemStatement: `
        <p>Implement <code>manageGracefulShutdown(requests, graceTimeoutMs)</code> where <code>SIGTERM</code> arrives at <code>t = 0</code>.</p>
        <ul>
          <li><code>requests</code>: array of <code>{ id: string, arrivalMs: number, durationMs: number }</code>.</li>
          <li>Requests with <code>arrivalMs &gt;= 0</code> arrived after <code>SIGTERM</code> &rarr; push <code>id</code> to <code>rejectedIds</code> (HTTP 503).</li>
          <li>Requests with <code>arrivalMs &lt; 0</code> were in-flight at <code>t = 0</code> with completion time <code>finishMs = arrivalMs + durationMs</code>.</li>
          <li>If <code>finishMs &lt;= graceTimeoutMs</code>, add <code>id</code> to <code>drainedIds</code>; else add to <code>forceClosedIds</code>.</li>
          <li><code>shutdownDurationMs</code> = <code>0</code> if no in-flight requests exist; otherwise <code>Math.min(graceTimeoutMs, Math.max(0, maxInflightFinishMs))</code>.</li>
          <li><code>cleanExit</code> = <code>forceClosedIds.length === 0</code>.</li>
        </ul>
        <pre><code>manageGracefulShutdown([
  { id: 'r1', arrivalMs: -100, durationMs: 250 },
  { id: 'r2', arrivalMs: -50, durationMs: 500 },
  { id: 'r3', arrivalMs: 10, durationMs: 20 }
], 300)
// => { drainedIds: ['r1'], rejectedIds: ['r3'], forceClosedIds: ['r2'], shutdownDurationMs: 300, cleanExit: false }</code></pre>
      `,
      functionName: 'manageGracefulShutdown',
      starterCode: `/**
 * Orchestrates SIGTERM connection draining, 503 rejection, and grace-deadline termination.
 * @param {Array<{id: string, arrivalMs: number, durationMs: number}>} requests
 * @param {number} graceTimeoutMs
 * @returns {{drainedIds: string[], rejectedIds: string[], forceClosedIds: string[], shutdownDurationMs: number, cleanExit: boolean}}
 */
function manageGracefulShutdown(requests, graceTimeoutMs) {
  // Implement
}`,
      referenceSolution: `function manageGracefulShutdown(requests, graceTimeoutMs) {
  const drainedIds = [];
  const rejectedIds = [];
  const forceClosedIds = [];
  let maxFinish = 0;
  let hasInflight = false;

  for (let i = 0; i < requests.length; i++) {
    const req = requests[i];
    if (req.arrivalMs >= 0) {
      rejectedIds.push(req.id);
      continue;
    }

    hasInflight = true;
    const finishMs = req.arrivalMs + req.durationMs;
    if (finishMs > maxFinish) maxFinish = finishMs;

    if (finishMs <= graceTimeoutMs) {
      drainedIds.push(req.id);
    } else {
      forceClosedIds.push(req.id);
    }
  }

  const shutdownDurationMs = hasInflight ? Math.min(graceTimeoutMs, Math.max(0, maxFinish)) : 0;

  return {
    drainedIds,
    rejectedIds,
    forceClosedIds,
    shutdownDurationMs,
    cleanExit: forceClosedIds.length === 0
  };
}`,
      hints: [
        'Use `arrivalMs >= 0` as the exact boundary for post-SIGTERM requests that must be rejected with 503.',
        'If an in-flight request started at -100ms with duration 40ms, its finishMs is -60 (already finished at t=0), so clamp shutdownDurationMs >= 0.'
      ],
      tests: [
        {
          description: 'Drains fast in-flight requests, rejects post-SIGTERM arrivals, and force-closes stragglers',
          input: [[
            { id: 'r1', arrivalMs: -100, durationMs: 250 },
            { id: 'r2', arrivalMs: -50, durationMs: 500 },
            { id: 'r3', arrivalMs: 10, durationMs: 20 }
          ], 300],
          expected: { drainedIds: ['r1'], rejectedIds: ['r3'], forceClosedIds: ['r2'], shutdownDurationMs: 300, cleanExit: false }
        },
        {
          description: 'Exits cleanly ahead of graceTimeoutMs when all in-flight work finishes early',
          input: [[
            { id: 'a', arrivalMs: -20, durationMs: 80 },
            { id: 'b', arrivalMs: -10, durationMs: 50 }
          ], 500],
          expected: { drainedIds: ['a', 'b'], rejectedIds: [], forceClosedIds: [], shutdownDurationMs: 60, cleanExit: true }
        },
        {
          description: 'Exits in 0ms when server is idle at SIGTERM',
          input: [[{ id: 'late', arrivalMs: 0, durationMs: 10 }], 500],
          expected: { drainedIds: [], rejectedIds: ['late'], forceClosedIds: [], shutdownDurationMs: 0, cleanExit: true }
        }
      ]
    },

    // =========================================================================
    // TIER 3: Streams, Backpressure & High-Throughput Pipelines (Units 18–26)
    // =========================================================================
    {
      id: 'node-18',
      title: 'Readable Stream Internal Queue & highWaterMark Pull',
      tier: 'Tier 3: Streams & Backpressure',
      difficulty: 'Intermediate',
      xp: 150,
      conceptExplanation: `
        <p>Node.js <code>stream.Readable</code> maintains an internal FIFO buffer capped around a soft threshold called <code>highWaterMark</code> (default <strong>16KB</strong> for byte streams, <strong>16 objects</strong> in <code>objectMode</code>). Unlike a naive array that grows endlessly, Readable communicates backpressure to its data source through the return value of <code>this.push(chunk)</code>.</p>
        <h4>How the Pull Protocol Works</h4>
        <ul>
          <li>When the producer calls <code>push(chunk)</code>, Node appends the bytes into the internal linked buffer.</li>
          <li>If <code>buffered &gt;= highWaterMark</code>, <code>push()</code> returns <strong><code>false</code></strong>—signaling the source (e.g., an upstream TCP socket or file descriptor) to <code>pause()</code> reading from the OS kernel!</li>
          <li>When the downstream consumer calls <code>read(n)</code> and drains the buffer strictly below <code>highWaterMark</code>, the Readable calls <code>_read()</code> again to resume upstream production.</li>
        </ul>
      `,
      mendixRosetta: {
        title: 'Mendix Equivalent: Streaming FileDocument vs In-Memory List Loading',
        explanation: 'Loading an entire 500MB CSV export into a Mendix List causes JVM OutOfMemoryError. Node Readable streams avoid full-file buffering by holding only 16KB-64KB chunks in memory at a time and halting OS socket reads whenever buffered bytes hit highWaterMark.'
      },
      interviewQuestion: {
        targetFirms: 'Netflix / Amazon / Datadog',
        question: 'Does reaching `highWaterMark` inside `readable.push(chunk)` drop incoming data or throw an error?',
        whatInterviewerExpects: 'Explanation that `highWaterMark` is a soft cooperative watermark (not a hard cap): `push()` returns `false` as an advisory stop signal; ignoring it causes unbounded heap growth.',
        trapToAvoid: 'Saying highWaterMark automatically drops chunks or pauses the source—if a custom Readable ignores `push() === false` and keeps pushing, Node buffers infinitely until V8 OOM!',
        modelAnswer: 'No—<code>highWaterMark</code> is a cooperative advisory threshold, not a hard memory cap. Calling <code>this.push(chunk)</code> still appends the chunk even after crossing <code>highWaterMark</code>, returning <code>false</code> so the upstream source knows to pause (for instance calling <code>upstreamSocket.pause()</code>). If a poorly written <code>_read()</code> implementation ignores <code>push() === false</code> and keeps pushing chunks synchronously, the internal buffer grows without bound until the process hits an Out-Of-Memory crash.'
      },
      problemStatement: `
        <p>Implement <code>simulateReadableBuffer(events, highWaterMark)</code> to track Readable internal buffering and pull state.</p>
        <ul>
          <li><code>events</code>: array of <code>{ op: 'push' | 'read', size: number }</code>.</li>
          <li>Initialize <code>buffered = 0</code>, <code>pushMore = true</code>, <code>pauseCount = 0</code>, <code>resumeCount = 0</code>, <code>totalRead = 0</code>, <code>peakBuffered = 0</code>.</li>
          <li>On <code>'push'</code>: add <code>size</code> to <code>buffered</code>, update <code>peakBuffered</code>. If <code>pushMore && buffered &gt;= highWaterMark</code>, flip <code>pushMore = false</code> and increment <code>pauseCount</code>.</li>
          <li>On <code>'read'</code>: consume <code>consumed = Math.min(size, buffered)</code>, subtract from <code>buffered</code>, add to <code>totalRead</code>. If <code>!pushMore && buffered &lt; highWaterMark</code>, flip <code>pushMore = true</code> and increment <code>resumeCount</code>.</li>
          <li>Return <code>{ buffered, pushMore, pauseCount, resumeCount, totalRead, peakBuffered }</code>.</li>
        </ul>
        <pre><code>simulateReadableBuffer(
  [{ op: 'push', size: 10 }, { op: 'push', size: 8 }, { op: 'read', size: 5 }],
  16
)
// => { buffered: 13, pushMore: true, pauseCount: 1, resumeCount: 1, totalRead: 5, peakBuffered: 18 }</code></pre>
      `,
      functionName: 'simulateReadableBuffer',
      starterCode: `/**
 * Models Readable stream internal buffer depth and highWaterMark push/read signaling.
 * @param {Array<{op: 'push'|'read', size: number}>} events
 * @param {number} highWaterMark
 * @returns {{buffered: number, pushMore: boolean, pauseCount: number, resumeCount: number, totalRead: number, peakBuffered: number}}
 */
function simulateReadableBuffer(events, highWaterMark) {
  // Implement
}`,
      referenceSolution: `function simulateReadableBuffer(events, highWaterMark) {
  let buffered = 0;
  let pushMore = true;
  let pauseCount = 0;
  let resumeCount = 0;
  let totalRead = 0;
  let peakBuffered = 0;

  for (let i = 0; i < events.length; i++) {
    const ev = events[i];
    if (ev.op === 'push') {
      buffered += ev.size;
      if (buffered > peakBuffered) peakBuffered = buffered;
      if (pushMore && buffered >= highWaterMark) {
        pushMore = false;
        pauseCount++;
      }
    } else if (ev.op === 'read') {
      const consumed = Math.min(ev.size, buffered);
      buffered -= consumed;
      totalRead += consumed;
      if (!pushMore && buffered < highWaterMark) {
        pushMore = true;
        resumeCount++;
      }
    }
  }

  return { buffered, pushMore, pauseCount, resumeCount, totalRead, peakBuffered };
}`,
      hints: [
        'Signal pause when buffered >= highWaterMark, and signal resume only when buffered drops strictly below highWaterMark (< highWaterMark).',
        'Track peakBuffered immediately after every push before reads shrink the buffer.'
      ],
      tests: [
        {
          description: 'Transitions pushMore false at >= highWaterMark and resumes below it',
          input: [[{ op: 'push', size: 10 }, { op: 'push', size: 8 }, { op: 'read', size: 5 }], 16],
          expected: { buffered: 13, pushMore: true, pauseCount: 1, resumeCount: 1, totalRead: 5, peakBuffered: 18 }
        },
        {
          description: 'Stays paused when partial read leaves buffered equal to highWaterMark',
          input: [[{ op: 'push', size: 20 }, { op: 'read', size: 4 }, { op: 'read', size: 1 }], 16],
          expected: { buffered: 15, pushMore: true, pauseCount: 1, resumeCount: 1, totalRead: 5, peakBuffered: 20 }
        },
        {
          description: 'Clamps read size when consumer asks for more bytes than buffered',
          input: [[{ op: 'push', size: 6 }, { op: 'read', size: 100 }], 16],
          expected: { buffered: 0, pushMore: true, pauseCount: 0, resumeCount: 0, totalRead: 6, peakBuffered: 6 }
        }
      ]
    },
    {
      id: 'node-19',
      title: 'Writable Backpressure & drain Event Loop',
      tier: 'Tier 3: Streams & Backpressure',
      difficulty: 'Hard',
      xp: 200,
      conceptExplanation: `
        <p>Consider reading a local NVMe SSD file at 2 GB/s and writing it over a 5 MB/s mobile TCP connection. Without <strong>backpressure</strong>, Node would buffer 1.995 GB per second into V8/C++ heap and crash with Out-Of-Memory in seconds!</p>
        <h4>The Writable write() + drain Protocol</h4>
        <ul>
          <li><code>writable.write(chunk)</code> returns <code>true</code> while internal queued bytes remain below <code>highWaterMark</code>.</li>
          <li>The moment queued bytes hit <code>&gt;= highWaterMark</code>, <code>write()</code> returns <code>false</code>. The producer MUST stop writing immediately!</li>
          <li>As the slow kernel socket drains bytes onto the wire, once the writable buffer drops below <code>highWaterMark</code> (or hits 0 in Node's internal drain check), the Writable emits a <code>'drain'</code> event—telling the producer to resume emitting chunks.</li>
        </ul>
      `,
      mendixRosetta: {
        title: 'Mendix Equivalent: Synchronous Microflow Blocking vs Async Backpressure',
        explanation: 'Mendix avoids memory blowup by blocking the calling Java thread synchronously on OutputStream.write(). Node.js cannot block its single Event Loop thread on slow sockets, so Writable streams decouple speed via write() === false and the asynchronous drain event.'
      },
      interviewQuestion: {
        targetFirms: 'Uber / Cloudflare / Amazon',
        question: 'Explain the exact bug in writing `for (const chunk of hugeStream) { res.write(chunk); }` and how you fix it with backpressure.',
        whatInterviewerExpects: 'Recognizing that ignoring `res.write()` returning `false` buffers the entire stream in RAM, and fixing via `await once(res, "drain")` or `stream.pipeline()`.',
        trapToAvoid: 'Putting `await res.write(chunk)`—`Writable.write()` does NOT return a Promise!',
        modelAnswer: '<code>Writable.write()</code> is synchronous for queuing and returns a boolean, NOT a Promise. Calling <code>res.write(chunk)</code> inside an unthrottled loop ignores backpressure whenever the TCP socket send buffer fills up, queueing gigabytes in Node’s user-space heap until OOM. The fix is either using <code>stream.pipeline(source, res)</code> (which wires <code>pause()</code>/<code>drain</code> automatically) or checking <code>if (!res.write(chunk)) await events.once(res, "drain");</code> inside an <code>async</code> iterator loop.'
      },
      problemStatement: `
        <p>Implement <code>pipeWithBackpressure(chunks, highWaterMark, drainPerTick)</code> to simulate a fast producer feeding a slow Writable consumer over discrete ticks.</p>
        <ul>
          <li><code>chunks</code>: array of positive byte sizes to send sequentially.</li>
          <li>Maintain <code>queueBytes = 0</code>, <code>paused = false</code>, <code>pauseEvents = 0</code>, <code>drainEvents = 0</code>, <code>peakQueueBytes = 0</code>, <code>totalDrained = 0</code>, <code>ticks = 0</code>.</li>
          <li>On each tick while <code>chunkIdx &lt; chunks.length || queueBytes &gt; 0</code>:
            <ol>
              <li>Increment <code>ticks</code>.</li>
              <li>If <code>!paused &amp;&amp; chunkIdx &lt; chunks.length</code>: enqueue <code>chunks[chunkIdx++]</code> into <code>queueBytes</code>, update <code>peakQueueBytes</code>, and if <code>queueBytes &gt;= highWaterMark</code>, set <code>paused = true</code> and <code>pauseEvents++</code>.</li>
              <li>Slow consumer drains <code>consumed = Math.min(drainPerTick, queueBytes)</code>: subtract from <code>queueBytes</code>, add to <code>totalDrained</code>.</li>
              <li>If <code>paused &amp;&amp; queueBytes &lt; highWaterMark</code>: emit drain (<code>paused = false</code>, <code>drainEvents++</code>).</li>
            </ol>
          </li>
          <li>Return <code>{ ticks, pauseEvents, drainEvents, peakQueueBytes, totalDrained }</code>.</li>
        </ul>
        <pre><code>pipeWithBackpressure([10, 10, 10], 15, 4)
// Tick1: +10 (q=10) -4 -> q=6
// Tick2: +10 (q=16>=15 pause!) -4 -> q=12 (<15 drain!)
// Tick3: +10 (q=22>=15 pause!) -4 -> q=18 (still paused)
// ... drains remaining cleanly</code></pre>
      `,
      functionName: 'pipeWithBackpressure',
      starterCode: `/**
 * Simulates producer-consumer backpressure across discrete ticks with highWaterMark and drain.
 * @param {number[]} chunks
 * @param {number} highWaterMark
 * @param {number} drainPerTick
 * @returns {{ticks: number, pauseEvents: number, drainEvents: number, peakQueueBytes: number, totalDrained: number}}
 */
function pipeWithBackpressure(chunks, highWaterMark, drainPerTick) {
  // Implement
}`,
      referenceSolution: `function pipeWithBackpressure(chunks, highWaterMark, drainPerTick) {
  let chunkIdx = 0;
  let queueBytes = 0;
  let paused = false;
  let pauseEvents = 0;
  let drainEvents = 0;
  let peakQueueBytes = 0;
  let totalDrained = 0;
  let ticks = 0;

  while (chunkIdx < chunks.length || queueBytes > 0) {
    ticks++;
    if (!paused && chunkIdx < chunks.length) {
      queueBytes += chunks[chunkIdx++];
      if (queueBytes > peakQueueBytes) peakQueueBytes = queueBytes;
      if (queueBytes >= highWaterMark) {
        paused = true;
        pauseEvents++;
      }
    }

    const consumed = Math.min(drainPerTick, queueBytes);
    queueBytes -= consumed;
    totalDrained += consumed;

    if (paused && queueBytes < highWaterMark) {
      paused = false;
      drainEvents++;
    }
  }

  return { ticks, pauseEvents, drainEvents, peakQueueBytes, totalDrained };
}`,
      hints: [
        'Each tick runs: (1) conditional produce if !paused, (2) drain up to drainPerTick bytes, (3) conditional resume ("drain" event) if paused && queueBytes < highWaterMark.',
        'Keep looping while either unproduced chunks remain OR queueBytes > 0 so the final queued bytes drain completely.'
      ],
      tests: [
        {
          description: 'Applies backpressure pause/drain cycles and bounds peakQueueBytes near highWaterMark',
          input: [[10, 10, 10], 15, 4],
          expected: { ticks: 8, pauseEvents: 2, drainEvents: 2, peakQueueBytes: 22, totalDrained: 30 }
        },
        {
          description: 'Streams smoothly with zero pauses when consumer drains faster than producer',
          input: [[5, 5, 5], 15, 5],
          expected: { ticks: 3, pauseEvents: 0, drainEvents: 0, peakQueueBytes: 5, totalDrained: 15 }
        },
        {
          description: 'Handles empty chunk list in zero ticks',
          input: [[], 16, 4],
          expected: { ticks: 0, pauseEvents: 0, drainEvents: 0, peakQueueBytes: 0, totalDrained: 0 }
        }
      ]
    },
    {
      id: 'node-20',
      title: 'Chunk-Safe Transform Stream (NDJSON Line Framing)',
      tier: 'Tier 3: Streams & Backpressure',
      difficulty: 'Intermediate',
      xp: 150,
      conceptExplanation: `
        <p>A <code>stream.Transform</code> sits between a Readable source and Writable sink, implementing <code>_transform(chunk, encoding, cb)</code> and <code>_flush(cb)</code>. When parsing Newline-Delimited JSON (<strong>NDJSON</strong>) market feeds, raw socket chunks routinely slice right across the middle of a JSON record!</p>
        <h4>The Two Invariants of Stateful Transform Streams</h4>
        <ul>
          <li><strong>Carry-over Tail Buffer:</strong> Concatenate incoming chunk onto <code>this._remainder</code>, split on <code>\\n</code>, and save the final trailing element back into <code>this._remainder</code> because it might be incomplete!</li>
          <li><strong><code>_flush()</code> Finalization:</strong> When the upstream emits <code>end</code>, any non-empty trimmed string still sitting in <code>this._remainder</code> MUST be parsed and emitted inside <code>_flush()</code>—otherwise the last record disappears silently!</li>
          <li>Malformed lines should be isolated into a dead-letter list rather than throwing an uncaught error that tears down the entire pipeline.</li>
        </ul>
      `,
      mendixRosetta: {
        title: 'Mendix Equivalent: Streaming JSON Import Mapping vs Line-Buffered Transform',
        explanation: 'Mendix REST Import Mappings expect a complete HTTP body buffered into memory before mapping begins. Node Transform streams process multi-gigabyte NDJSON logs line-by-line across arbitrary TCP boundaries while maintaining constant memory.'
      },
      interviewQuestion: {
        targetFirms: 'Datadog / Stripe / Confluent',
        question: 'When writing a Node.js `Transform` stream to parse line-delimited JSON from a TCP socket, why is `_flush()` essential and what happens with multi-byte UTF-8 characters split across chunks?',
        whatInterviewerExpects: 'Handling final trailing line without trailing newline in `_flush()`, plus `StringDecoder` preventing corrupted replacement characters (U+FFFD) when a 4-byte emoji/UTF-8 sequence splits across two Buffer chunks.',
        trapToAvoid: 'Calling `chunk.toString("utf8")` directly on arbitrary TCP binary chunks—multi-byte UTF-8 characters split mid-sequence turn into !',
        modelAnswer: 'First, if the final line lacks a trailing <code>\\n</code> before EOF, it sits inside the internal line buffer when <code>end</code> fires; <code>_flush(cb)</code> runs right before emitting <code>finish</code> so you parse and push that final record. Second, raw TCP chunks can split a multi-byte UTF-8 character across two <code>Buffer</code> callbacks. Calling <code>chunk.toString("utf8")</code> naively corrupts the split bytes into replacement characters; instead, wrap incoming chunks through <code>new StringDecoder("utf8").write(chunk)</code> and <code>decoder.end()</code> in <code>_flush</code>.'
      },
      problemStatement: `
        <p>Implement <code>transformNdjsonStream(chunks)</code> to parse arbitrarily split NDJSON string chunks with <code>_flush()</code> and dead-letter isolation.</p>
        <ul>
          <li><code>chunks</code>: array of raw UTF-8 string chunks (may contain <code>\\r\\n</code> or <code>\\n</code>, multiple lines per chunk, JSON split across chunks, blank lines, and invalid JSON lines).</li>
          <li>Maintain a carry-over line buffer across chunks. Ignore blank/whitespace-only lines.</li>
          <li>For each complete line (and remaining buffered text during final flush), trim whitespace and attempt <code>JSON.parse</code>: valid objects/values go to <code>records</code>; invalid JSON strings go (trimmed) to <code>deadLetters</code>.</li>
          <li>Return <code>{ records, deadLetters }</code>.</li>
        </ul>
        <pre><code>transformNdjsonStream(['{"sym":"AAPL"}\n{"sym":"NV', 'DA"}\nBAD_LINE\n{"sym":"MSFT"}'])
// => { records: [{ sym: 'AAPL' }, { sym: 'NVDA' }, { sym: 'MSFT' }], deadLetters: ['BAD_LINE'] }</code></pre>
      `,
      functionName: 'transformNdjsonStream',
      starterCode: `/**
 * Parses NDJSON chunks split at arbitrary boundaries including final _flush() and dead-letter lines.
 * @param {string[]} chunks
 * @returns {{records: any[], deadLetters: string[]}}
 */
function transformNdjsonStream(chunks) {
  // Implement
}`,
      referenceSolution: `function transformNdjsonStream(chunks) {
  let remainder = '';
  const records = [];
  const deadLetters = [];

  function processLine(raw) {
    const trimmed = raw.trim();
    if (!trimmed) return;
    try {
      records.push(JSON.parse(trimmed));
    } catch (e) {
      deadLetters.push(trimmed);
    }
  }

  for (let i = 0; i < chunks.length; i++) {
    remainder += chunks[i];
    const parts = remainder.split(/\\r?\\n/);
    remainder = parts.pop() || '';
    for (let j = 0; j < parts.length; j++) {
      processLine(parts[j]);
    }
  }

  if (remainder.trim()) {
    processLine(remainder);
  }

  return { records, deadLetters };
}`,
      hints: [
        'Append each chunk to `remainder`, split with `/\\r?\\n/`, and immediately `parts.pop()` back into `remainder` so incomplete lines wait for the next chunk.',
        'After the loop ends, run the parser one final time on `remainder` to replicate Transform._flush().'
      ],
      tests: [
        {
          description: 'Reassembles split JSON across chunks, ignores blanks, isolates bad lines, and flushes EOF line',
          input: [['{"sym":"AAPL"}\r\n{"sym":"NV', 'DA"}\n\nBAD_LINE\n{"sym":"MSFT"}']],
          expected: {
            records: [{ sym: 'AAPL' }, { sym: 'NVDA' }, { sym: 'MSFT' }],
            deadLetters: ['BAD_LINE']
          }
        },
        {
          description: 'Handles single JSON object split across four tiny chunks',
          input: [['{"id"', ':42,', '"ok":', 'true}\n']],
          expected: { records: [{ id: 42, ok: true }], deadLetters: [] }
        },
        {
          description: 'Handles empty and whitespace-only stream cleanly',
          input: [['\n  \r\n', '']],
          expected: { records: [], deadLetters: [] }
        }
      ]
    },
    {
      id: 'node-21',
      title: 'stream.pipeline() Error Propagation & FD Leak Prevention',
      tier: 'Tier 3: Streams & Backpressure',
      difficulty: 'Hard',
      xp: 200,
      conceptExplanation: `
        <p>Legacy Node.js code often chains streams using <code>src.pipe(transform).pipe(dest)</code>. In production, raw <code>.pipe()</code> is a notorious source of <strong>file-descriptor (FD) leaks</strong> and uncaught process crashes!</p>
        <h4>Why <code>stream.pipeline()</code> Replaced <code>.pipe()</code></h4>
        <ul>
          <li><code>.pipe()</code> forwards data and backpressure, <strong>NOT errors or premature closes</strong>. If an HTTP client disconnects or <code>dest</code> emits an error, <code>src</code> (e.g., an open <code>fs.createReadStream</code> FD or Gzip C++ zlib context) stays open in memory forever until <code>EMFILE: too many open files</code> crashes the server!</li>
          <li>Furthermore, <code>.pipe()</code> returns <code>dest</code>, so attaching <code>.on('error')</code> at the end misses errors emitted by <code>src</code> or <code>transform</code>.</li>
          <li><code>stream.pipeline(src, transform, dest, cb)</code> (or <code>stream/promises</code> <code>pipeline()</code>) binds bidirectional lifecycle hooks: if <strong>any</strong> stream fails or closes prematurely, <code>pipeline()</code> calls <code>.destroy()</code> on every other stream in the chain and invokes a single unified error callback.</li>
        </ul>
      `,
      mendixRosetta: {
        title: 'Mendix Equivalent: Java try-with-resources AutoCloseable Chains',
        explanation: 'In Java/Mendix custom actions, wrapping nested InputStreams in try-with-resources guarantees every underlying socket and file handle closes even if a downstream parser throws an exception. stream.pipeline() brings that exact try-with-resources guarantee to Node.js streams.'
      },
      interviewQuestion: {
        targetFirms: 'Amazon / Netflix / Cloudflare',
        question: 'Why is `readable.pipe(gzip).pipe(res)` dangerous in production HTTP servers, and how does `stream.pipeline()` fix it?',
        whatInterviewerExpects: 'Lack of error forwarding and lack of upstream `.destroy()` on client disconnect (`res.close`) in `.pipe()`, leading to FD/zlib memory leaks vs deterministic teardown in `stream.pipeline()`.',
        trapToAvoid: 'Saying `.pipe()` crashes because it lacks backpressure—`.pipe()` DOES handle backpressure, its fatal flaw is missing error/close cleanup!',
        modelAnswer: 'While <code>.pipe()</code> handles backpressure properly, it does <strong>not</strong> propagate errors or premature close events backward or forward. If a browser cancels a download mid-stream (closing <code>res</code>), <code>readable</code> (an open file handle) and <code>gzip</code> (off-heap C++ zlib state) are never destroyed—leaking OS file descriptors and native C++ memory on every aborted request. <code>stream.pipeline()</code> attaches unified error/close listeners across every stage and automatically calls <code>.destroy()</code> on all remaining streams the instant any stage finishes, closes prematurely, or errors.'
      },
      problemStatement: `
        <p>Implement <code>pipelineErrorCleanup(stages, event)</code> to contrast raw <code>.pipe()</code> vs <code>stream.pipeline()</code> cleanup behavior.</p>
        <ul>
          <li><code>stages</code>: ordered array of <code>{ name: string, openFds: number }</code> (e.g. <code>source -> gzip -> socket</code>).</li>
          <li><code>event</code>: <code>{ triggerStage: string, kind: 'error' | 'premature_close' | 'complete', mode: 'pipe' | 'pipeline' }</code>.</li>
          <li>In <code>'pipeline'</code> mode: regardless of which stage triggers <code>'error'</code>, <code>'premature_close'</code>, or <code>'complete'</code>, ALL stages are cleanly destroyed (<code>destroyedStages</code> = all stage names in order, <code>leakedFds = 0</code>, <code>unhandledCrash = false</code>).</li>
          <li>In <code>'pipe'</code> mode:
            <ul>
              <li>On <code>'complete'</code>, all stages close normally (<code>destroyedStages</code> = all, <code>leakedFds = 0</code>, <code>unhandledCrash = false</code>).</li>
              <li>On <code>'error'</code> or <code>'premature_close'</code>, ONLY <code>triggerStage</code> closes (if found in <code>stages</code>); every other stage stays open and leaks its <code>openFds</code>! Also <code>unhandledCrash = (event.kind === 'error')</code>.</li>
            </ul>
          </li>
        </ul>
        <pre><code>pipelineErrorCleanup(
  [{ name: 'fileSrc', openFds: 1 }, { name: 'gzip', openFds: 2 }, { name: 'httpRes', openFds: 1 }],
  { triggerStage: 'httpRes', kind: 'premature_close', mode: 'pipe' }
)
// => { destroyedStages: ['httpRes'], leakedFds: 3, unhandledCrash: false }</code></pre>
      `,
      functionName: 'pipelineErrorCleanup',
      starterCode: `/**
 * Contrasts stream.pipeline() full-chain teardown against raw .pipe() descriptor leaks.
 * @param {Array<{name: string, openFds: number}>} stages
 * @param {{triggerStage: string, kind: 'error'|'premature_close'|'complete', mode: 'pipe'|'pipeline'}} event
 * @returns {{destroyedStages: string[], leakedFds: number, unhandledCrash: boolean}}
 */
function pipelineErrorCleanup(stages, event) {
  // Implement
}`,
      referenceSolution: `function pipelineErrorCleanup(stages, event) {
  if (event.mode === 'pipeline' || event.kind === 'complete') {
    return {
      destroyedStages: stages.map(s => s.name),
      leakedFds: 0,
      unhandledCrash: false
    };
  }

  const destroyedStages = [];
  let leakedFds = 0;

  for (let i = 0; i < stages.length; i++) {
    if (stages[i].name === event.triggerStage) {
      destroyedStages.push(stages[i].name);
    } else {
      leakedFds += stages[i].openFds;
    }
  }

  return {
    destroyedStages,
    leakedFds,
    unhandledCrash: event.kind === 'error'
  };
}`,
      hints: [
        'In "pipeline" mode (or on normal "complete"), every stage is destroyed and leakedFds is 0.',
        'In raw "pipe" mode on error or premature_close, only triggerStage gets destroyed while all other stages sum into leakedFds.'
      ],
      tests: [
        {
          description: 'Raw .pipe() leaks upstream file and zlib descriptors when client closes prematurely',
          input: [
            [{ name: 'fileSrc', openFds: 1 }, { name: 'gzip', openFds: 2 }, { name: 'httpRes', openFds: 1 }],
            { triggerStage: 'httpRes', kind: 'premature_close', mode: 'pipe' }
          ],
          expected: { destroyedStages: ['httpRes'], leakedFds: 3, unhandledCrash: false }
        },
        {
          description: 'stream.pipeline() destroys entire chain cleanly with zero leaked descriptors on transform error',
          input: [
            [{ name: 'fileSrc', openFds: 1 }, { name: 'gzip', openFds: 2 }, { name: 'httpRes', openFds: 1 }],
            { triggerStage: 'gzip', kind: 'error', mode: 'pipeline' }
          ],
          expected: { destroyedStages: ['fileSrc', 'gzip', 'httpRes'], leakedFds: 0, unhandledCrash: false }
        },
        {
          description: 'Raw .pipe() triggers unhandledCrash on error while leaking sibling stages',
          input: [
            [{ name: 'src', openFds: 1 }, { name: 'dst', openFds: 1 }],
            { triggerStage: 'src', kind: 'error', mode: 'pipe' }
          ],
          expected: { destroyedStages: ['src'], leakedFds: 1, unhandledCrash: true }
        }
      ]
    },
    {
      id: 'node-22',
      title: 'Writable _writev Cork/Uncork Vectored Batching',
      tier: 'Tier 3: Streams & Backpressure',
      difficulty: 'Hard',
      xp: 200,
      conceptExplanation: `
        <p>Executing 1,000 tiny <code>socket.write()</code> calls inside one synchronous loop triggers 1,000 separate kernel syscalls and TCP packet fragments unless buffered. Node's <code>Writable</code> solves this via <strong><code>stream.cork()</code></strong>, <strong><code>stream.uncork()</code></strong>, and the vectored <strong><code>_writev(chunks, cb)</code></strong> hook!</p>
        <h4>Nesting Depth & Vectored Syscall Coalescing</h4>
        <ul>
          <li><code>cork()</code> increments an internal integer counter <code>corked++</code>; writes buffer in user-space instead of invoking <code>_write()</code> immediately.</li>
          <li>Every <code>cork()</code> MUST be paired with a matching <code>uncork()</code> (<code>corked--</code>) in a <code>try/finally</code> block; flushing only happens when <code>corked === 0</code>!</li>
          <li>When flushing multiple buffered chunks, Node invokes <code>_writev()</code> (OS <code>writev(2)</code> scatter/gather I/O) in <strong>one single syscall</strong>, dramatically cutting kernel context switches.</li>
          <li>To avoid unbounded RAM buffering during huge corked bursts, production writers also auto-flush whenever buffered bytes reach <code>maxBatchBytes</code>.</li>
        </ul>
      `,
      mendixRosetta: {
        title: 'Mendix Equivalent: Database Batch Commit / BufferedOutputStream',
        explanation: 'Wrapping 500 individual Mendix commits inside a loop generates 500 JDBC round-trips, whereas accumulating objects into a single Commit List sends one bulk SQL batch. Node cork()/uncork() + _writev performs that same batching at the OS socket syscall layer.'
      },
      interviewQuestion: {
        targetFirms: 'Cloudflare / Uber / MongoDB',
        question: 'How do `stream.cork()`, `stream.uncork()`, and `_writev()` interact, and what happens if a function calls `cork()` twice but `uncork()` once?',
        whatInterviewerExpects: 'Counter-based nesting (must match cork/uncork calls 1:1), batched flush via `_writev` on zero-transition, and risk of permanently stalled writes if uncork is missed.',
        trapToAvoid: 'Thinking `cork()` is a simple boolean toggle—it is a nested reference count, so two `cork()` calls require two `uncork()` calls!',
        modelAnswer: '<code>stream.cork()</code> increments an internal reference counter rather than flipping a boolean. Every <code>write()</code> while <code>corked &gt; 0</code> buffers in memory; when matching <code>uncork()</code> calls bring the counter back to <code>0</code>, Node batches all queued chunks into a single <code>_writev(chunks, cb)</code> call (saving N-1 kernel syscalls). If a helper throws before calling <code>uncork()</code> (missing <code>try/finally</code>), the counter stays non-zero and future writes stay stuck in RAM forever—which is why pairing <code>cork()</code> with <code>process.nextTick(() => stream.uncork())</code> or <code>try/finally</code> is mandatory.'
      },
      problemStatement: `
        <p>Implement <code>coalesceBatchWriter(ops, maxBatchBytes)</code> to model nested cork/uncork and vectored <code>writev</code> batching.</p>
        <ul>
          <li><code>ops</code>: array of <code>{ op: 'cork' | 'uncork' | 'write', data?: string, bytes?: number }</code>.</li>
          <li><code>'cork'</code>: increments <code>corkDepth++</code>.</li>
          <li><code>'write'</code>: pushes item onto pending buffer and adds <code>bytes</code> to <code>bufferBytes</code>.
            <ul>
              <li>If <code>corkDepth === 0</code>: flush immediately as <code>type: 'write'</code> (or <code>'writev'</code> if &gt;1 item).</li>
              <li>Else if <code>bufferBytes &gt;= maxBatchBytes</code>: auto-flush pending buffer immediately (<code>type: buffer.length &gt; 1 ? 'writev' : 'write'</code>) to cap memory.</li>
            </ul>
          </li>
          <li><code>'uncork'</code>: decrements <code>corkDepth = Math.max(0, corkDepth - 1)</code>; if <code>corkDepth === 0 &amp;&amp; buffer.length &gt; 0</code>, flush pending buffer (<code>type: buffer.length &gt; 1 ? 'writev' : 'write'</code>).</li>
          <li>Each flushed syscall object has shape <code>{ type: 'write' | 'writev', items: string[], totalBytes: number }</code>.</li>
          <li>After processing all <code>ops</code>, report <code>danglingCork = corkDepth &gt; 0</code> (do NOT flush dangling corked bytes if still corked, keeping <code>pendingBytes: bufferBytes</code>).</li>
          <li>Return <code>{ syscalls, syscallCount: syscalls.length, danglingCork, pendingBytes }</code>.</li>
        </ul>
        <pre><code>coalesceBatchWriter([
  { op: 'cork' }, { op: 'write', data: 'H', bytes: 10 }, { op: 'write', data: 'B', bytes: 20 }, { op: 'uncork' }
], 100)
// => { syscalls: [{ type: 'writev', items: ['H', 'B'], totalBytes: 30 }], syscallCount: 1, danglingCork: false, pendingBytes: 0 }</code></pre>
      `,
      functionName: 'coalesceBatchWriter',
      starterCode: `/**
 * Coalesces sequential writes during corked periods into vectored _writev flushes.
 * @param {Array<{op: 'cork'|'uncork'|'write', data?: string, bytes?: number}>} ops
 * @param {number} maxBatchBytes
 * @returns {{syscalls: Array<{type: 'write'|'writev', items: string[], totalBytes: number}>, syscallCount: number, danglingCork: boolean, pendingBytes: number}}
 */
function coalesceBatchWriter(ops, maxBatchBytes) {
  // Implement
}`,
      referenceSolution: `function coalesceBatchWriter(ops, maxBatchBytes) {
  let corkDepth = 0;
  let buffer = [];
  let bufferBytes = 0;
  const syscalls = [];

  function flushBuffer() {
    if (buffer.length === 0) return;
    syscalls.push({
      type: buffer.length > 1 ? 'writev' : 'write',
      items: buffer.map(x => x.data),
      totalBytes: bufferBytes
    });
    buffer = [];
    bufferBytes = 0;
  }

  for (let i = 0; i < ops.length; i++) {
    const step = ops[i];
    if (step.op === 'cork') {
      corkDepth++;
    } else if (step.op === 'write') {
      buffer.push({ data: step.data, bytes: step.bytes });
      bufferBytes += step.bytes;
      if (corkDepth === 0 || bufferBytes >= maxBatchBytes) {
        flushBuffer();
      }
    } else if (step.op === 'uncork') {
      corkDepth = Math.max(0, corkDepth - 1);
      if (corkDepth === 0) {
        flushBuffer();
      }
    }
  }

  return {
    syscalls,
    syscallCount: syscalls.length,
    danglingCork: corkDepth > 0,
    pendingBytes: bufferBytes
  };
}`,
      hints: [
        'Use a counter `corkDepth` rather than a boolean so nested cork/uncork pairs behave like Node’s WritableState.',
        'Flush inside "write" when `corkDepth === 0 || bufferBytes >= maxBatchBytes`, and inside "uncork" when `corkDepth` reaches `0`.'
      ],
      tests: [
        {
          description: 'Batches two corked writes into a single writev syscall upon uncork',
          input: [[
            { op: 'cork' },
            { op: 'write', data: 'HDR', bytes: 12 },
            { op: 'write', data: 'BODY', bytes: 40 },
            { op: 'uncork' }
          ], 100],
          expected: {
            syscalls: [{ type: 'writev', items: ['HDR', 'BODY'], totalBytes: 52 }],
            syscallCount: 1,
            danglingCork: false,
            pendingBytes: 0
          }
        },
        {
          description: 'Detects dangling cork holding pendingBytes when nested cork misses final uncork',
          input: [[
            { op: 'cork' },
            { op: 'cork' },
            { op: 'write', data: 'A', bytes: 10 },
            { op: 'uncork' }
          ], 100],
          expected: { syscalls: [], syscallCount: 0, danglingCork: true, pendingBytes: 10 }
        },
        {
          description: 'Auto-flushes when corked buffer hits maxBatchBytes before uncork',
          input: [[
            { op: 'cork' },
            { op: 'write', data: 'X', bytes: 30 },
            { op: 'write', data: 'Y', bytes: 30 },
            { op: 'write', data: 'Z', bytes: 10 },
            { op: 'uncork' }
          ], 50],
          expected: {
            syscalls: [
              { type: 'writev', items: ['X', 'Y'], totalBytes: 60 },
              { type: 'write', items: ['Z'], totalBytes: 10 }
            ],
            syscallCount: 2,
            danglingCork: false,
            pendingBytes: 0
          }
        }
      ]
    },
    {
      id: 'node-23',
      title: 'Fixed-Capacity Zero-GC Ring Buffer for Ticks',
      tier: 'Tier 3: Streams & Backpressure',
      difficulty: 'Hard',
      xp: 200,
      conceptExplanation: `
        <p>Using <code>array.shift()</code> on a 10,000-element market queue is <code>O(N)</code> per pop—re-indexing 9,999 elements every tick and thrashing V8's GC. Ultra-low-latency ingestion pipelines use a pre-allocated <strong>Ring Buffer (Circular Queue)</strong> with wrap-around <code>head</code> and <code>tail</code> indices.</p>
        <h4>Overflow Policies in Financial Ingestion</h4>
        <ul>
          <li>All operations (<code>push</code>, <code>pop</code>) run in strict <strong><code>O(1)</code> time with zero heap allocations</strong> after startup.</li>
          <li><strong><code>overwrite-oldest</code> (Conflation / Latest Quote):</strong> When full, new market prices overwrite the oldest unread slot and advance <code>head</code>—ideal for live price tickers where only fresh data matters.</li>
          <li><strong><code>drop-newest</code> (Tail Drop):</strong> When full, incoming items are rejected without corrupting earlier unacknowledged events.</li>
        </ul>
      `,
      mendixRosetta: {
        title: 'Mendix Equivalent: Bounded In-Memory Queue vs Unbounded Entity Growth',
        explanation: 'Persisting every real-time price tick to a Mendix entity bloats disk and transaction logs. A fixed-capacity Ring Buffer in Node holds only the active sliding window in pre-allocated slots with O(1) wrap-around indexing and deterministic memory.'
      },
      interviewQuestion: {
        targetFirms: 'Jane Street / Citadel / Coinbase',
        question: 'Why is `Array.prototype.shift()` disastrous for a streaming queue in Node.js, and how does a fixed-capacity Ring Buffer solve both latency and GC pressure?',
        whatInterviewerExpects: 'O(N) element shifting vs O(1) modular head/tail pointers, pre-allocated contiguous backing array avoiding V8 array resizing and GC churn.',
        trapToAvoid: 'Using `new Map()` or linked-list nodes as "O(1)" without mentioning pointer chasing & per-node heap allocation GC pressure.',
        modelAnswer: 'Calling <code>queue.shift()</code> on an array of size N shifts every remaining element down one slot in <code>O(N)</code> time (turning 50,000 pops into 1.25 billion operations), while dynamic push/pop reallocates V8 backing stores and triggers Scavenge GC pauses. A pre-allocated fixed-capacity Ring Buffer uses modular <code>head</code> and <code>tail</code> indices (<code>(idx + 1) % capacity</code>) for strict <code>O(1)</code> enqueue/dequeue, zero runtime allocations, and CPU-cache-friendly contiguous memory access.'
      },
      problemStatement: `
        <p>Implement <code>applyZeroCopyRingBuffer(capacity, ops, policy)</code> to operate a circular buffer.</p>
        <ul>
          <li><code>capacity</code>: positive integer slot count.</li>
          <li><code>ops</code>: array of <code>{ op: 'push' | 'pop', value?: any }</code>.</li>
          <li><code>policy</code>: <code>'drop-newest'</code> or <code>'overwrite-oldest'</code>.</li>
          <li>On <code>'push'</code>: if not full, insert at <code>tail</code>; if full and <code>policy === 'drop-newest'</code>, increment <code>droppedCount</code>; if full and <code>policy === 'overwrite-oldest'</code>, overwrite oldest slot at <code>head</code>, advance both <code>head</code> and <code>tail</code>, and increment <code>overwrittenCount</code>.</li>
          <li>On <code>'pop'</code>: if empty, append <code>null</code> to <code>popped</code>; else dequeue oldest element at <code>head</code> into <code>popped</code>.</li>
          <li>Return <code>{ popped, contents, droppedCount, overwrittenCount }</code> where <code>contents</code> lists remaining elements from oldest to newest.</li>
        </ul>
        <pre><code>applyZeroCopyRingBuffer(2, [
  { op: 'push', value: 10 }, { op: 'push', value: 20 }, { op: 'push', value: 30 }, { op: 'pop' }
], 'overwrite-oldest')
// => { popped: [20], contents: [30], droppedCount: 0, overwrittenCount: 1 }</code></pre>
      `,
      functionName: 'applyZeroCopyRingBuffer',
      starterCode: `/**
 * Operates a fixed-capacity O(1) circular ring buffer with drop-newest or overwrite-oldest policy.
 * @param {number} capacity
 * @param {Array<{op: 'push'|'pop', value?: any}>} ops
 * @param {'drop-newest'|'overwrite-oldest'} policy
 * @returns {{popped: any[], contents: any[], droppedCount: number, overwrittenCount: number}}
 */
function applyZeroCopyRingBuffer(capacity, ops, policy) {
  // Implement
}`,
      referenceSolution: `function applyZeroCopyRingBuffer(capacity, ops, policy) {
  const buf = new Array(capacity);
  let head = 0;
  let tail = 0;
  let size = 0;
  let droppedCount = 0;
  let overwrittenCount = 0;
  const popped = [];

  for (let i = 0; i < ops.length; i++) {
    const step = ops[i];
    if (step.op === 'push') {
      if (size < capacity) {
        buf[tail] = step.value;
        tail = (tail + 1) % capacity;
        size++;
      } else if (policy === 'overwrite-oldest') {
        buf[tail] = step.value;
        head = (head + 1) % capacity;
        tail = (tail + 1) % capacity;
        overwrittenCount++;
      } else {
        droppedCount++;
      }
    } else if (step.op === 'pop') {
      if (size === 0) {
        popped.push(null);
      } else {
        popped.push(buf[head]);
        buf[head] = undefined;
        head = (head + 1) % capacity;
        size--;
      }
    }
  }

  const contents = [];
  for (let i = 0; i < size; i++) {
    contents.push(buf[(head + i) % capacity]);
  }

  return { popped, contents, droppedCount, overwrittenCount };
}`,
      hints: [
        'Use modular arithmetic `(index + 1) % capacity` for wrap-around and maintain an explicit `size` counter.',
        'When overwriting oldest on a full buffer, `tail === head`, so writing at `tail` and advancing BOTH `head` and `tail` preserves FIFO order.'
      ],
      tests: [
        {
          description: 'Overwrites oldest element in-place when full under overwrite-oldest policy',
          input: [2, [{ op: 'push', value: 10 }, { op: 'push', value: 20 }, { op: 'push', value: 30 }, { op: 'pop' }], 'overwrite-oldest'],
          expected: { popped: [20], contents: [30], droppedCount: 0, overwrittenCount: 1 }
        },
        {
          description: 'Rejects new element when full under drop-newest policy and wraps head/tail properly',
          input: [2, [
            { op: 'push', value: 'A' },
            { op: 'push', value: 'B' },
            { op: 'push', value: 'C' },
            { op: 'pop' },
            { op: 'push', value: 'D' }
          ], 'drop-newest'],
          expected: { popped: ['A'], contents: ['B', 'D'], droppedCount: 1, overwrittenCount: 0 }
        },
        {
          description: 'Returns null when popping from an empty buffer',
          input: [3, [{ op: 'pop' }, { op: 'push', value: 99 }], 'drop-newest'],
          expected: { popped: [null], contents: [99], droppedCount: 0, overwrittenCount: 0 }
        }
      ]
    },
    {
      id: 'node-24',
      title: 'Binary Stream Multiplexer & Demultiplexer (Mux/Demux)',
      tier: 'Tier 3: Streams & Backpressure',
      difficulty: 'Hard',
      xp: 200,
      conceptExplanation: `
        <p>Opening 50 separate TCP connections between two microservices wastes ephemeral ports, TLS handshakes, and kernel buffers. Instead, protocols like HTTP/2, gRPC, and Docker attach logs use <strong>Stream Multiplexing (Mux/Demux)</strong>: framing multiple logical channels over a single shared socket.</p>
        <h4>Header Layout & Demultiplexing</h4>
        <ul>
          <li>Each logical packet is prefixed with a fixed 4-byte binary header: <code>[channelId (1B), seqHi (1B), seqLo (1B), length (1B)]</code> followed by <code>length</code> payload bytes.</li>
          <li>The multiplexed byte stream can be arbitrarily chunked into transport segments (<code>maxChunkSize</code>) across the wire without breaking frame boundaries!</li>
          <li>On the receiving end, the demultiplexer reassembles the fragmented byte stream, parses each packet header, routes bytes into per-channel buckets, and sorts packets by 16-bit sequence number <code>seq</code>.</li>
        </ul>
      `,
      mendixRosetta: {
        title: 'Mendix Equivalent: Single Connection Pool vs Multiplexed RPC Streams',
        explanation: 'Mendix HTTP connectors typically open separate TCP/TLS sockets per outbound REST microflow call (often suffering port exhaustion under load). Multiplexing logical channel frames over one persistent TCP stream eliminates handshake latency and connection churn.'
      },
      interviewQuestion: {
        targetFirms: 'Cloudflare / Google / Confluent',
        question: 'How does stream multiplexing over a single TCP connection work, and what is its biggest performance limitation compared to QUIC/HTTP3?',
        whatInterviewerExpects: 'Length+ChannelID packet framing over shared stream, and TCP Head-of-Line (HoL) blocking where one dropped IP packet stalls ALL logical channels at the OS kernel level.',
        trapToAvoid: 'Confusing HTTP/1.1 HoL blocking (fixed by HTTP/2 mux) with TCP transport-layer HoL blocking (only fixed by QUIC/UDP).',
        modelAnswer: 'Multiplexing wraps each logical message with a fixed header carrying <code>channelId</code> and byte <code>length</code>, interleaving frames onto one persistent TCP socket so no handshake overhead is paid per stream. On the receiver, a demultiplexer reads headers and dispatches frames to independent channel handlers. The tradeoff is <strong>TCP Head-of-Line blocking</strong>: if a single TCP packet drops on the network, the OS kernel pauses delivery to ALL multiplexed channels until retransmission completes—a bottleneck eliminated only by QUIC (HTTP/3) over UDP.'
      },
      problemStatement: `
        <p>Implement <code>muxDemuxBinaryFrames(packets, maxChunkSize)</code> to encode, transport-chunk, and demultiplex packets.</p>
        <ul>
          <li><code>packets</code>: array of <code>{ channelId: number, seq: number, payload: number[] }</code> (<code>channelId</code> 0..255, <code>seq</code> 0..65535, <code>payload.length</code> 0..255).</li>
          <li>Encode each packet as <code>[channelId &amp; 0xff, (seq &gt;&gt; 8) &amp; 0xff, seq &amp; 0xff, payload.length &amp; 0xff, ...payload]</code> into one concatenated byte buffer.</li>
          <li>Split that byte buffer into transport chunks of size <code>&lt;= maxChunkSize</code> (counting <code>wireChunkCount</code>).</li>
          <li>Feed those transport chunks into a stateful demultiplexer that reconstructs frames across arbitrary chunk splits and groups decoded <code>{ seq, payload }</code> by <code>String(channelId)</code>, sorted by <code>seq</code> ascending per channel.</li>
          <li>Return <code>{ wireChunkCount, totalWireBytes, channels }</code>.</li>
        </ul>
        <pre><code>muxDemuxBinaryFrames([
  { channelId: 1, seq: 2, payload: [10, 20] },
  { channelId: 2, seq: 1, payload: [99] },
  { channelId: 1, seq: 1, payload: [5] }
], 4)
// => { wireChunkCount: 4, totalWireBytes: 16, channels: { '1': [{ seq: 1, payload: [5] }, { seq: 2, payload: [10, 20] }], '2': [{ seq: 1, payload: [99] }] } }</code></pre>
      `,
      functionName: 'muxDemuxBinaryFrames',
      starterCode: `/**
 * Multiplexes multi-channel packets into chunked binary frames and demultiplexes by channel/seq.
 * @param {Array<{channelId: number, seq: number, payload: number[]}>} packets
 * @param {number} maxChunkSize
 * @returns {{wireChunkCount: number, totalWireBytes: number, channels: Record<string, Array<{seq: number, payload: number[]}>>}}
 */
function muxDemuxBinaryFrames(packets, maxChunkSize) {
  // Implement
}`,
      referenceSolution: `function muxDemuxBinaryFrames(packets, maxChunkSize) {
  const wire = [];
  for (let i = 0; i < packets.length; i++) {
    const p = packets[i];
    wire.push(
      p.channelId & 0xff,
      (p.seq >> 8) & 0xff,
      p.seq & 0xff,
      p.payload.length & 0xff
    );
    for (let j = 0; j < p.payload.length; j++) {
      wire.push(p.payload[j] & 0xff);
    }
  }

  const wireChunks = [];
  const step = Math.max(1, maxChunkSize);
  for (let i = 0; i < wire.length; i += step) {
    wireChunks.push(wire.slice(i, i + step));
  }

  // Stateful receiver reassembly across arbitrary wire chunks
  const rxBuffer = [];
  const channels = {};
  let offset = 0;

  for (let c = 0; c < wireChunks.length; c++) {
    const chunk = wireChunks[c];
    for (let k = 0; k < chunk.length; k++) rxBuffer.push(chunk[k]);

    while (offset + 4 <= rxBuffer.length) {
      const len = rxBuffer[offset + 3];
      if (offset + 4 + len > rxBuffer.length) break;

      const chId = String(rxBuffer[offset]);
      const seq = (rxBuffer[offset + 1] << 8) | rxBuffer[offset + 2];
      const payload = rxBuffer.slice(offset + 4, offset + 4 + len);
      offset += 4 + len;

      if (!channels[chId]) channels[chId] = [];
      channels[chId].push({ seq, payload });
    }
  }

  const chKeys = Object.keys(channels);
  for (let i = 0; i < chKeys.length; i++) {
    channels[chKeys[i]].sort((a, b) => a.seq - b.seq);
  }

  return {
    wireChunkCount: wireChunks.length,
    totalWireBytes: wire.length,
    channels
  };
}`,
      hints: [
        'Use big-endian 16-bit encoding `(seq >> 8) & 0xff` and `seq & 0xff`, then reconstruct via `(hi << 8) | lo`.',
        'During demuxing across transport chunks, check BOTH header availability (`offset + 4 <= rxBuffer.length`) and full payload availability (`offset + 4 + len <= rxBuffer.length`).'
      ],
      tests: [
        {
          description: 'Encodes, splits across 4-byte wire chunks, demuxes, and sorts packets per channel',
          input: [[
            { channelId: 1, seq: 2, payload: [10, 20] },
            { channelId: 2, seq: 1, payload: [99] },
            { channelId: 1, seq: 1, payload: [5] }
          ], 4],
          expected: {
            wireChunkCount: 4,
            totalWireBytes: 16,
            channels: {
              '1': [{ seq: 1, payload: [5] }, { seq: 2, payload: [10, 20] }],
              '2': [{ seq: 1, payload: [99] }]
            }
          }
        },
        {
          description: 'Handles 16-bit sequence numbers > 255 and empty payloads cleanly',
          input: [[{ channelId: 7, seq: 300, payload: [] }], 2],
          expected: {
            wireChunkCount: 2,
            totalWireBytes: 4,
            channels: { '7': [{ seq: 300, payload: [] }] }
          }
        },
        {
          description: 'Returns empty channels for empty packet stream',
          input: [[], 8],
          expected: { wireChunkCount: 0, totalWireBytes: 0, channels: {} }
        }
      ]
    },
    {
      id: 'node-25',
      title: 'Token Bucket Stream Traffic Shaper',
      tier: 'Tier 3: Streams & Backpressure',
      difficulty: 'Hard',
      xp: 200,
      conceptExplanation: `
        <p>When ingesting bursts from third-party exchanges or streaming data into a rate-capped downstream PostgreSQL/Kafka cluster, you need <strong>traffic shaping</strong>: smoothing sharp spikes into a steady byte/message rate while allowing brief configured bursts.</p>
        <h4>Token Bucket Mechanics</h4>
        <ul>
          <li>A bucket holds up to <code>capacity</code> tokens (the maximum allowed burst size) and starts full (<code>tokens = capacity</code>).</li>
          <li>Tokens continuously replenish at <code>refillPerMs</code> tokens per millisecond: <code>tokens = Math.min(capacity, tokens + elapsedMs * refillPerMs)</code>.</li>
          <li>When an event of <code>cost</code> tokens arrives: if <code>tokens &gt;= cost</code>, deduct <code>cost</code> and pass immediately; otherwise compute exact backoff delay <code>waitMs = Math.ceil((cost - tokens) / refillPerMs)</code> so the stream Transform pauses before forwarding.</li>
        </ul>
      `,
      mendixRosetta: {
        title: 'Mendix Equivalent: Outbound REST Call Throttling Queue',
        explanation: 'Calling an external ERP/broker API inside a Mendix Microflow loop frequently hits HTTP 429 rate limits because calls fire sequentially at full speed. A Token Bucket Transform stream in Node meters outgoing throughput deterministically without overwhelming downstream APIs.'
      },
      interviewQuestion: {
        targetFirms: 'Stripe / Razorpay / Amazon',
        question: 'Compare Token Bucket vs Leaky Bucket traffic shaping for streaming ingestion pipelines.',
        whatInterviewerExpects: 'Token Bucket permits controlled bursts up to `capacity` while maintaining average rate `r`; Leaky Bucket enforces strict constant outflow smoothing bursts completely.',
        trapToAvoid: 'Assuming Token Bucket drops traffic on burst—shapers buffer/delay by `waitMs`, whereas API rate limiters reject with 429.',
        modelAnswer: 'A <strong>Token Bucket</strong> starts with <code>capacity</code> tokens and refills at rate <code>r</code>, which permits short instantaneous bursts up to <code>capacity</code> while bounding the long-term average rate to <code>r</code>. A <strong>Leaky Bucket</strong> (FIFO queue draining at fixed interval <code>1/r</code>) smooths ALL bursts into a strictly uniform cadence, eliminating micro-spikes to sensitive downstream databases at the cost of higher average queuing latency for small bursts.'
      },
      problemStatement: `
        <p>Implement <code>rateShapeTokenStream(events, capacity, refillPerMs)</code> to pace incoming variable-cost frames.</p>
        <ul>
          <li><code>events</code>: array of <code>{ id: string, atMs: number, cost: number }</code> in chronological order.</li>
          <li>Initialize <code>tokens = capacity</code>, <code>lastMs = events.length ? events[0].atMs : 0</code>.</li>
          <li>For each event: replenish <code>tokens = Math.min(capacity, tokens + (ev.atMs - lastMs) * refillPerMs)</code>, then set <code>lastMs = ev.atMs</code>.</li>
          <li>If <code>tokens &gt;= ev.cost</code>, deduct <code>ev.cost</code> and push <code>ev.id</code> to <code>passedIds</code>.</li>
          <li>Else compute <code>waitMs = Math.ceil((ev.cost - tokens) / refillPerMs)</code> and push <code>{ id: ev.id, waitMs }</code> to <code>throttled</code> (without deducting tokens).</li>
          <li>Return <code>{ passedIds, throttled, finalTokens: Math.round(tokens * 100) / 100 }</code>.</li>
        </ul>
        <pre><code>rateShapeTokenStream([
  { id: 'e1', atMs: 0, cost: 8 },
  { id: 'e2', atMs: 2, cost: 5 },
  { id: 'e3', atMs: 10, cost: 6 }
], 10, 0.5)
// e1: tokens=10->2 (pass); e2 at t=2: tokens=2+1=3 < 5 (waitMs=4); e3 at t=10: tokens=3+4=7->1 (pass)</code></pre>
      `,
      functionName: 'rateShapeTokenStream',
      starterCode: `/**
 * Shapes bursty stream events through a refillable Token Bucket.
 * @param {Array<{id: string, atMs: number, cost: number}>} events
 * @param {number} capacity
 * @param {number} refillPerMs
 * @returns {{passedIds: string[], throttled: Array<{id: string, waitMs: number}>, finalTokens: number}}
 */
function rateShapeTokenStream(events, capacity, refillPerMs) {
  // Implement
}`,
      referenceSolution: `function rateShapeTokenStream(events, capacity, refillPerMs) {
  if (!Array.isArray(events) || events.length === 0) {
    return { passedIds: [], throttled: [], finalTokens: capacity };
  }

  let tokens = capacity;
  let lastMs = events[0].atMs;
  const passedIds = [];
  const throttled = [];

  for (let i = 0; i < events.length; i++) {
    const ev = events[i];
    const elapsed = Math.max(0, ev.atMs - lastMs);
    tokens = Math.min(capacity, tokens + elapsed * refillPerMs);
    lastMs = ev.atMs;

    if (tokens >= ev.cost) {
      tokens -= ev.cost;
      passedIds.push(ev.id);
    } else {
      const waitMs = Math.ceil((ev.cost - tokens) / refillPerMs);
      throttled.push({ id: ev.id, waitMs });
    }
  }

  return {
    passedIds,
    throttled,
    finalTokens: Math.round(tokens * 100) / 100
  };
}`,
      hints: [
        'Always cap refilled tokens at `capacity` using `Math.min(capacity, tokens + elapsed * refillPerMs)`.',
        'Do not subtract cost when an event is throttled, and use `Math.ceil((ev.cost - tokens) / refillPerMs)` for waitMs.'
      ],
      tests: [
        {
          description: 'Allows initial burst, throttles excess with exact waitMs, and passes after refill',
          input: [
            [
              { id: 'e1', atMs: 0, cost: 8 },
              { id: 'e2', atMs: 2, cost: 5 },
              { id: 'e3', atMs: 10, cost: 6 }
            ],
            10,
            0.5
          ],
          expected: { passedIds: ['e1', 'e3'], throttled: [{ id: 'e2', waitMs: 4 }], finalTokens: 1 }
        },
        {
          description: 'Caps accumulated tokens at capacity after long idle gaps',
          input: [
            [
              { id: 'a', atMs: 0, cost: 10 },
              { id: 'b', atMs: 10000, cost: 12 }
            ],
            10,
            1
          ],
          expected: { passedIds: ['a'], throttled: [{ id: 'b', waitMs: 2 }], finalTokens: 10 }
        },
        {
          description: 'Handles empty event stream cleanly',
          input: [[], 20, 2],
          expected: { passedIds: [], throttled: [], finalTokens: 20 }
        }
      ]
    },
    {
      id: 'node-26',
      title: 'Bounded Sliding-Window Stream Deduplicator',
      tier: 'Tier 3: Streams & Backpressure',
      difficulty: 'Hard',
      xp: 200,
      conceptExplanation: `
        <p>Exchange TCP feeds and Kafka consumer groups guarantee <strong>at-least-once delivery</strong>—meaning network reconnects routinely replay duplicate sequence IDs. Storing every seen ID forever in a <code>new Set()</code> guarantees a slow, fatal OOM leak over days of uptime!</p>
        <h4>Time + Capacity Bounded Deduplication</h4>
        <ul>
          <li>To guarantee strictly <code>O(maxCacheSize)</code> memory and fast <code>O(1)</code> lookups, combine a JavaScript <code>Map</code> (which preserves insertion order!) with two eviction bounds:</li>
          <li><strong>1. Time TTL Eviction:</strong> Before checking an incoming <code>seqId</code> at <code>atMs</code>, evict entries from the front of the Map while <code>atMs - entryAtMs &gt;= windowMs</code>.</li>
          <li><strong>2. Hard Capacity Cap:</strong> If an unseen key arrives when <code>map.size &gt;= maxCacheSize</code>, evict the oldest entry (<code>map.keys().next().value</code>) so RAM never exceeds budget even under a burst flood.</li>
        </ul>
      `,
      mendixRosetta: {
        title: 'Mendix Equivalent: Database Unique Constraint Deduplication vs Bounded In-Memory Window',
        explanation: 'Mendix microflows check duplicates via SELECT queries against an indexed database table, hitting disk I/O on every tick. A bounded insertion-ordered JS Map in Node filters 99.9% of reconnect duplicates in O(1) RAM with zero OOM risk.'
      },
      interviewQuestion: {
        targetFirms: 'Coinbase / Confluent / Uber',
        question: 'How do you deduplicate millions of streaming events in Node.js memory without leaking heap over months of runtime?',
        whatInterviewerExpects: 'Time-window + max-capacity bounded eviction using an insertion-ordered Map/Ring Buffer or Bloom Filter + exact backing window.',
        trapToAvoid: 'Using an unbounded `Set` or `Object` dictionary without TTL/LRU eviction—V8 heap will hit 4GB and crash.',
        modelAnswer: 'Never store IDs in an unbounded <code>Set</code>. Because JS <code>Map</code> iterates in exact insertion order in <code>O(1)</code> amortized time per delete/insert, we keep a bounded sliding window: on every tick timestamp <code>t</code>, evict front entries older than <code>windowMs</code>, and also cap total entries at <code>maxCacheSize</code> by evicting the oldest entry on overflow. For even tighter memory budgets across 100M keys, layer a rotating generational Bloom Filter in front of a durable key store.'
      },
      problemStatement: `
        <p>Implement <code>deduplicateSlidingWindow(events, windowMs, maxCacheSize)</code> to filter streaming duplicates within bounded memory.</p>
        <ul>
          <li><code>events</code>: array of <code>{ seqId: string, atMs: number }</code> in non-decreasing timestamp order.</li>
          <li>For each event: first evict all oldest entries whose age satisfies <code>ev.atMs - entryAtMs &gt;= windowMs</code>.</li>
          <li>If <code>seqId</code> is still present in the active window map, append <code>ev.seqId</code> to <code>duplicateIds</code> (do NOT refresh its timestamp).</li>
          <li>Else: if <code>map.size &gt;= maxCacheSize</code>, evict the oldest active entry and increment <code>evictedForCap</code>; then insert <code>seqId =&gt; ev.atMs</code> and push <code>ev.seqId</code> to <code>acceptedIds</code>.</li>
          <li>Return <code>{ acceptedIds, duplicateIds, evictedForCap, activeWindowSize }</code>.</li>
        </ul>
        <pre><code>deduplicateSlidingWindow([
  { seqId: 's1', atMs: 0 },
  { seqId: 's1', atMs: 50 },
  { seqId: 's1', atMs: 100 }
], 100, 10)
// At t=100, entry at 0 has age 100 >= 100 so evicted => accepted again!
// => { acceptedIds: ['s1', 's1'], duplicateIds: ['s1'], evictedForCap: 0, activeWindowSize: 1 }</code></pre>
      `,
      functionName: 'deduplicateSlidingWindow',
      starterCode: `/**
 * Filters streaming sequence duplicates using an insertion-ordered Map bounded by TTL and maxCacheSize.
 * @param {Array<{seqId: string, atMs: number}>} events
 * @param {number} windowMs
 * @param {number} maxCacheSize
 * @returns {{acceptedIds: string[], duplicateIds: string[], evictedForCap: number, activeWindowSize: number}}
 */
function deduplicateSlidingWindow(events, windowMs, maxCacheSize) {
  // Implement
}`,
      referenceSolution: `function deduplicateSlidingWindow(events, windowMs, maxCacheSize) {
  const windowMap = new Map();
  const acceptedIds = [];
  const duplicateIds = [];
  let evictedForCap = 0;

  for (let i = 0; i < events.length; i++) {
    const ev = events[i];
    for (const [key, ts] of windowMap) {
      if (ev.atMs - ts >= windowMs) {
        windowMap.delete(key);
      } else {
        break;
      }
    }

    if (windowMap.has(ev.seqId)) {
      duplicateIds.push(ev.seqId);
      continue;
    }

    if (maxCacheSize > 0) {
      if (windowMap.size >= maxCacheSize) {
        const oldestKey = windowMap.keys().next().value;
        windowMap.delete(oldestKey);
        evictedForCap++;
      }
      windowMap.set(ev.seqId, ev.atMs);
    }
    acceptedIds.push(ev.seqId);
  }

  return {
    acceptedIds,
    duplicateIds,
    evictedForCap,
    activeWindowSize: windowMap.size
  };
}`,
      hints: [
        'Since events arrive in non-decreasing timestamp order, a JS Map keeps entries sorted by insertion timestamp, so you can `break` early as soon as an entry is within `windowMs`.',
        'Use `windowMap.keys().next().value` to evict the oldest entry in O(1) when hitting `maxCacheSize`.'
      ],
      tests: [
        {
          description: 'Rejects duplicate within windowMs and accepts again once expired at >= windowMs',
          input: [
            [{ seqId: 's1', atMs: 0 }, { seqId: 's1', atMs: 50 }, { seqId: 's1', atMs: 100 }],
            100,
            10
          ],
          expected: { acceptedIds: ['s1', 's1'], duplicateIds: ['s1'], evictedForCap: 0, activeWindowSize: 1 }
        },
        {
          description: 'Enforces hard maxCacheSize cap by evicting oldest live entry',
          input: [
            [
              { seqId: 'a', atMs: 1 },
              { seqId: 'b', atMs: 2 },
              { seqId: 'c', atMs: 3 },
              { seqId: 'a', atMs: 4 }
            ],
            1000,
            2
          ],
          expected: { acceptedIds: ['a', 'b', 'c', 'a'], duplicateIds: [], evictedForCap: 2, activeWindowSize: 2 }
        },
        {
          description: 'Handles empty stream gracefully',
          input: [[], 500, 5],
          expected: { acceptedIds: [], duplicateIds: [], evictedForCap: 0, activeWindowSize: 0 }
        }
      ]
    },

    // =========================================================================
    // TIER 4: Concurrency, Worker Threads, Clustering & IPC (Units 27–35)
    // =========================================================================
    {
      id: 'node-27',
      title: 'node:cluster Round-Robin vs Least-Connections LB',
      tier: 'Tier 4: Workers, Clustering & IPC',
      difficulty: 'Hard',
      xp: 200,
      conceptExplanation: `
        <p>A single Node.js process uses just 1 CPU core. On an 8-core production server, the built-in <strong><code>node:cluster</code></strong> module forks multiple isolated Node processes sharing the same TCP listening port via IPC socket handoff from the Primary process.</p>
        <h4>Primary Dispatch Policies</h4>
        <ul>
          <li><strong>Round-Robin (Linux/macOS default <code>SCHED_RR</code>):</strong> Primary accepts all incoming TCP connections and distributes socket descriptors sequentially across healthy workers—preventing OS thundering herd wakeups.</li>
          <li><strong>Least-Connections:</strong> Superior when request durations vary wildly (e.g., fast cache hit vs heavy PDF/SQL export), routing new work to whichever healthy worker currently holds the fewest active connections!</li>
        </ul>
      `,
      mendixRosetta: {
        title: 'Mendix Equivalent: Horizontal Container Scaling Behind Cloud Load Balancer',
        explanation: 'Mendix scales across CPU cores by spinning up multiple stateless Mendix runtime containers behind an AWS ALB or Kubernetes Ingress. In Node.js, node:cluster (or PM2 cluster mode) coordinates multi-core port sharing inside a single host or VM.'
      },
      interviewQuestion: {
        targetFirms: 'Amazon / Flipkart / PayPal',
        question: 'How does `node:cluster` allow 8 worker processes to listen on the same port 443 without throwing `EADDRINUSE`, and why does it break sticky WebSocket sessions unless handled?',
        whatInterviewerExpects: 'Primary binds socket and hands off accepted descriptors over IPC (no shared port conflict), and in-memory state/WS handshake breaks across workers without Redis Pub/Sub or sticky IP/cookie routing.',
        trapToAvoid: 'Thinking every worker independently calls `listen(443)` and races—on POSIX, Node’s Primary binds the socket and round-robins sockets over IPC.',
        modelAnswer: 'Under <code>node:cluster</code>, only the Primary process calls <code>bind/listen</code> on port 443; workers receive an IPC handle proxy instead of binding directly, avoiding <code>EADDRINUSE</code>. When the Primary accepts a connection, it passes the socket file descriptor over an OS Unix domain socket (IPC) to a worker. Because each worker has a completely separate V8 heap, round-robin dispatch breaks multi-step Socket.IO/WebSocket handshakes or local in-memory caches unless you enable IP-hash sticky routing at the load balancer and back shared state with Redis.'
      },
      problemStatement: `
        <p>Implement <code>routeClusterWorkers(workers, requests, strategy)</code> to distribute incoming requests across cluster workers.</p>
        <ul>
          <li><code>workers</code>: array of <code>{ id: string, alive: boolean, activeConns: number }</code>.</li>
          <li><code>requests</code>: array of request ID strings.</li>
          <li>Filter to healthy workers (<code>alive === true</code>). If none are alive, return all requests in <code>unrouted</code>.</li>
          <li>If <code>strategy === 'round-robin'</code>: cycle sequentially through the healthy workers array, assigning each request and incrementing that worker's <code>activeConns</code>.</li>
          <li>If <code>strategy === 'least-connections'</code>: pick the healthy worker with minimum <code>activeConns</code> (tie-break by earliest appearance in <code>workers</code>), assign request, and increment its <code>activeConns</code>.</li>
          <li>Return <code>{ assignments, workerLoads, unrouted }</code> where <code>workerLoads</code> maps every worker ID (alive or dead) to its final <code>activeConns</code>.</li>
        </ul>
        <pre><code>routeClusterWorkers(
  [{ id: 'w1', alive: true, activeConns: 5 }, { id: 'w2', alive: true, activeConns: 1 }, { id: 'w3', alive: false, activeConns: 0 }],
  ['r1', 'r2', 'r3'],
  'least-connections'
)
// => { assignments: { r1: 'w2', r2: 'w2', r3: 'w2' }, workerLoads: { w1: 5, w2: 4, w3: 0 }, unrouted: [] }</code></pre>
      `,
      functionName: 'routeClusterWorkers',
      starterCode: `/**
 * Routes incoming cluster requests across healthy workers using round-robin or least-connections.
 * @param {Array<{id: string, alive: boolean, activeConns: number}>} workers
 * @param {string[]} requests
 * @param {'round-robin'|'least-connections'} strategy
 * @returns {{assignments: Record<string, string>, workerLoads: Record<string, number>, unrouted: string[]}}
 */
function routeClusterWorkers(workers, requests, strategy) {
  // Implement
}`,
      referenceSolution: `function routeClusterWorkers(workers, requests, strategy) {
  const cloned = workers.map(w => ({ ...w }));
  const healthy = cloned.filter(w => w.alive);
  const assignments = {};
  const unrouted = [];

  if (healthy.length === 0) {
    for (let i = 0; i < requests.length; i++) unrouted.push(requests[i]);
  } else if (strategy === 'round-robin') {
    for (let i = 0; i < requests.length; i++) {
      const target = healthy[i % healthy.length];
      assignments[requests[i]] = target.id;
      target.activeConns++;
    }
  } else {
    for (let i = 0; i < requests.length; i++) {
      let best = healthy[0];
      for (let j = 1; j < healthy.length; j++) {
        if (healthy[j].activeConns < best.activeConns) {
          best = healthy[j];
        }
      }
      assignments[requests[i]] = best.id;
      best.activeConns++;
    }
  }

  const workerLoads = {};
  for (let i = 0; i < cloned.length; i++) {
    workerLoads[cloned[i].id] = cloned[i].activeConns;
  }

  return { assignments, workerLoads, unrouted };
}`,
      hints: [
        'Skip dead workers (`alive === false`) from routing while preserving their counts inside `workerLoads`.',
        'Clone worker objects before incrementing `activeConns` so you never mutate caller inputs.'
      ],
      tests: [
        {
          description: 'Routes to least-loaded healthy worker while ignoring dead worker w3',
          input: [
            [{ id: 'w1', alive: true, activeConns: 5 }, { id: 'w2', alive: true, activeConns: 1 }, { id: 'w3', alive: false, activeConns: 0 }],
            ['r1', 'r2', 'r3'],
            'least-connections'
          ],
          expected: { assignments: { r1: 'w2', r2: 'w2', r3: 'w2' }, workerLoads: { w1: 5, w2: 4, w3: 0 }, unrouted: [] }
        },
        {
          description: 'Distributes evenly across healthy workers in round-robin mode',
          input: [
            [{ id: 'w1', alive: true, activeConns: 0 }, { id: 'w2', alive: false, activeConns: 2 }, { id: 'w3', alive: true, activeConns: 0 }],
            ['r1', 'r2', 'r3'],
            'round-robin'
          ],
          expected: { assignments: { r1: 'w1', r2: 'w3', r3: 'w1' }, workerLoads: { w1: 2, w2: 2, w3: 1 }, unrouted: [] }
        },
        {
          description: 'Marks all requests unrouted when zero healthy workers exist',
          input: [[{ id: 'w1', alive: false, activeConns: 0 }], ['r1', 'r2'], 'round-robin'],
          expected: { assignments: {}, workerLoads: { w1: 0 }, unrouted: ['r1', 'r2'] }
        }
      ]
    },
    {
      id: 'node-28',
      title: 'Worker Thread Pool with Chase-Lev Work Stealing',
      tier: 'Tier 4: Workers, Clustering & IPC',
      difficulty: 'Hard',
      xp: 200,
      conceptExplanation: `
        <p>Unlike <code>node:cluster</code> (separate OS processes), <strong><code>node:worker_threads</code></strong> spawns lightweight OS threads within the same process, each running an independent V8 Isolate and Libuv Event Loop—perfect for offloading CPU-heavy tasks like cryptographic verification, PDF rendering, or options pricing without blocking the main loop.</p>
        <h4>Task Affinity & Work Stealing</h4>
        <ul>
          <li>Assigning tasks to a worker's local deque via <code>preferredWorker</code> preserves CPU L1/L2 cache locality.</li>
          <li>When one worker gets skewed heavy tasks, idle siblings shouldn't sit idle! Using a <strong>Work-Stealing</strong> scheduler, an idle worker checks its own queue first (FIFO from front) and, if empty, steals a task from the <strong>back</strong> of the most loaded sibling queue.</li>
        </ul>
      `,
      mendixRosetta: {
        title: 'Mendix Equivalent: Java ForkJoinPool Work-Stealing Executor',
        explanation: 'Java’s ForkJoinPool (and parallel streams inside custom Java Actions) relies on per-thread work-stealing deques to balance uneven CPU tasks across cores. Worker Thread pools in Node.js apply the identical pattern when partitioning CPU workloads across V8 Isolates.'
      },
      interviewQuestion: {
        targetFirms: 'Google / Amazon / Bloomberg',
        question: 'When should you choose `worker_threads` over `cluster` or `child_process`, and why should you pool workers instead of spawning `new Worker()` per request?',
        whatInterviewerExpects: 'SharedArrayBuffer/Transferable zero-copy memory sharing & lower overhead vs OS processes; each Worker boots an entire V8 Isolate (~30-100ms + ~15MB RAM), requiring fixed pooling (like Piscina).',
        trapToAvoid: 'Saying Worker Threads share the same V8 heap—every Worker Thread has its OWN isolated V8 Heap; only `SharedArrayBuffer` shares bytes!',
        modelAnswer: 'Use <code>worker_threads</code> for CPU-bound JS/Wasm work (image transforms, risk pricing, compression) because workers stay in one OS process and can exchange memory zero-copy via <code>Transferable</code> buffers or <code>SharedArrayBuffer</code>, whereas <code>cluster</code> isolates crashes/memory across full OS processes for horizontal HTTP scaling. Never call <code>new Worker()</code> per request: spinning up a fresh V8 Isolate costs tens of milliseconds and megabytes of RAM, so production systems maintain a fixed pool sized to <code>os.availableParallelism()</code> with work queuing or work-stealing.'
      },
      problemStatement: `
        <p>Implement <code>computeWorkerPoolSchedule(workerCount, tasks)</code> to simulate local-affinity scheduling with Chase-Lev work stealing.</p>
        <ul>
          <li><code>tasks</code>: array of <code>{ id: string, preferredWorker: number, durationMs: number }</code>. Enqueue each task onto the back of <code>queues[preferredWorker % workerCount]</code>.</li>
          <li>Maintain <code>workerCount</code> workers initially idle at <code>t = 0</code> (<code>busyUntil[w] = 0</code>, <code>busyMs[w] = 0</code>).</li>
          <li>Run event-time simulation: whenever one or more workers are idle at current time <code>t</code> (iterating <code>w = 0..workerCount-1</code>):
            <ul>
              <li>If <code>queues[w].length &gt; 0</code>, pop from the <strong>front</strong> (<code>shift()</code>), <code>stolen = false</code>.</li>
              <li>Else find the victim worker with the longest queue (<code>queues[v].length &gt; 0</code>, tie-break lowest index <code>v</code>); steal from the <strong>back</strong> (<code>pop()</code>), <code>stolen = true</code>, <code>stolenCount++</code>.</li>
              <li>Assign task: <code>startAt = t</code>, <code>endAt = t + task.durationMs</code>, update <code>busyUntil[w] = endAt</code>, <code>busyMs[w] += task.durationMs</code>, push <code>{ id, workerId: w, stolen, startAt, endAt }</code> to <code>trace</code>.</li>
            </ul>
          </li>
          <li>Advance <code>t</code> to the minimum <code>busyUntil</code> among currently busy workers until all queues are empty.</li>
          <li>Return <code>{ totalTimeMs, stolenCount, workerUtilization, trace }</code> where <code>totalTimeMs = Math.max(0, ...busyUntil)</code> and <code>workerUtilization</code> maps <code>"0".."N-1"</code> to busy ms.</li>
        </ul>
        <pre><code>computeWorkerPoolSchedule(2, [
  { id: 't1', preferredWorker: 0, durationMs: 10 },
  { id: 't2', preferredWorker: 0, durationMs: 10 }
])
// Worker 0 takes t1 (0->10), Worker 1 steals t2 (0->10)!
// => { totalTimeMs: 10, stolenCount: 1, workerUtilization: { '0': 10, '1': 10 }, trace: [...] }</code></pre>
      `,
      functionName: 'computeWorkerPoolSchedule',
      starterCode: `/**
 * Simulates a fixed Worker Thread pool with local FIFO execution and back-end work stealing.
 * @param {number} workerCount
 * @param {Array<{id: string, preferredWorker: number, durationMs: number}>} tasks
 * @returns {{totalTimeMs: number, stolenCount: number, workerUtilization: Record<string, number>, trace: Array<{id: string, workerId: number, stolen: boolean, startAt: number, endAt: number}>}}
 */
function computeWorkerPoolSchedule(workerCount, tasks) {
  // Implement
}`,
      referenceSolution: `function computeWorkerPoolSchedule(workerCount, tasks) {
  const n = Math.max(1, workerCount);
  const queues = Array.from({ length: n }, () => []);
  for (let i = 0; i < tasks.length; i++) {
    const t = tasks[i];
    const target = ((t.preferredWorker % n) + n) % n;
    queues[target].push(t);
  }

  const busyUntil = new Array(n).fill(0);
  const busyMs = new Array(n).fill(0);
  const trace = [];
  let stolenCount = 0;
  let currentTime = 0;

  function hasQueuedTasks() {
    for (let i = 0; i < n; i++) {
      if (queues[i].length > 0) return true;
    }
    return false;
  }

  while (hasQueuedTasks()) {
    for (let w = 0; w < n; w++) {
      if (busyUntil[w] <= currentTime) {
        let task = null;
        let stolen = false;
        if (queues[w].length > 0) {
          task = queues[w].shift();
        } else {
          let victim = -1;
          let maxLen = 0;
          for (let v = 0; v < n; v++) {
            if (queues[v].length > maxLen) {
              maxLen = queues[v].length;
              victim = v;
            }
          }
          if (victim !== -1) {
            task = queues[victim].pop();
            stolen = true;
            stolenCount++;
          }
        }

        if (task) {
          const endAt = currentTime + task.durationMs;
          busyUntil[w] = endAt;
          busyMs[w] += task.durationMs;
          trace.push({
            id: task.id,
            workerId: w,
            stolen,
            startAt: currentTime,
            endAt
          });
        }
      }
    }

    if (!hasQueuedTasks()) break;
    let nextTime = Infinity;
    for (let w = 0; w < n; w++) {
      if (busyUntil[w] > currentTime && busyUntil[w] < nextTime) {
        nextTime = busyUntil[w];
      }
    }
    if (nextTime === Infinity) break;
    currentTime = nextTime;
  }

  let totalTimeMs = 0;
  const workerUtilization = {};
  for (let w = 0; w < n; w++) {
    if (busyUntil[w] > totalTimeMs) totalTimeMs = busyUntil[w];
    workerUtilization[String(w)] = busyMs[w];
  }

  return { totalTimeMs, stolenCount, workerUtilization, trace };
}`,
      hints: [
        'Local execution pops from the front (`shift()`), while work stealing steals from the victim’s back (`pop()`) to minimize contention.',
        'Jump `currentTime` directly to the earliest `busyUntil[w] > currentTime` rather than stepping 1ms at a time.'
      ],
      tests: [
        {
          description: 'Idle worker steals skewed task from sibling back queue in parallel at t=0',
          input: [2, [
            { id: 't1', preferredWorker: 0, durationMs: 10 },
            { id: 't2', preferredWorker: 0, durationMs: 10 }
          ]],
          expected: {
            totalTimeMs: 10,
            stolenCount: 1,
            workerUtilization: { '0': 10, '1': 10 },
            trace: [
              { id: 't1', workerId: 0, stolen: false, startAt: 0, endAt: 10 },
              { id: 't2', workerId: 1, stolen: true, startAt: 0, endAt: 10 }
            ]
          }
        },
        {
          description: 'Fast worker steals remaining tail task after finishing its shorter local queue',
          input: [2, [
            { id: 'a1', preferredWorker: 0, durationMs: 5 },
            { id: 'b1', preferredWorker: 1, durationMs: 20 },
            { id: 'b2', preferredWorker: 1, durationMs: 8 },
            { id: 'b3', preferredWorker: 1, durationMs: 6 }
          ]],
          expected: {
            totalTimeMs: 20,
            stolenCount: 2,
            workerUtilization: { '0': 19, '1': 20 },
            trace: [
              { id: 'a1', workerId: 0, stolen: false, startAt: 0, endAt: 5 },
              { id: 'b1', workerId: 1, stolen: false, startAt: 0, endAt: 20 },
              { id: 'b3', workerId: 0, stolen: true, startAt: 5, endAt: 11 },
              { id: 'b2', workerId: 0, stolen: true, startAt: 11, endAt: 19 }
            ]
          }
        },
        {
          description: 'Handles empty task list cleanly',
          input: [3, []],
          expected: { totalTimeMs: 0, stolenCount: 0, workerUtilization: { '0': 0, '1': 0, '2': 0 }, trace: [] }
        }
      ]
    },
    {
      id: 'node-29',
      title: 'SharedArrayBuffer & Atomics.compareExchange (CAS)',
      tier: 'Tier 4: Workers, Clustering & IPC',
      difficulty: 'Hard',
      xp: 200,
      conceptExplanation: `
        <p>When multiple <code>worker_threads</code> share a <code>SharedArrayBuffer</code> wrapped in an <code>Int32Array</code>, naive read-modify-write code like <code>buf[0] = buf[0] + 1</code> suffers fatal <strong>lost-update race conditions</strong> across CPU cores!</p>
        <h4>Hardware Atomics & Compare-And-Swap (CAS)</h4>
        <ul>
          <li><code>Atomics.add(typedArray, index, value)</code> issues a CPU-level atomic lock instruction guaranteeing zero lost updates.</li>
          <li><code>Atomics.compareExchange(typedArray, index, expected, replacement)</code> performs an indivisible Compare-And-Swap: it writes <code>replacement</code> <strong>only if</strong> the slot currently equals <code>expected</code>, returning the old value found.</li>
          <li>Lock-free spinlocks and atomic state machines loop on <code>compareExchange</code> until their expected snapshot still matches—detecting concurrent contention cleanly!</li>
        </ul>
      `,
      mendixRosetta: {
        title: 'Mendix Equivalent: Optimistic Locking (`changedDate` Check) vs CPU CAS',
        explanation: 'Mendix database optimistic locking checks whether an entity’s changedDate still matches what your Microflow read before committing, failing if another user modified it first. Atomics.compareExchange implements that exact compare-and-swap pattern directly in shared RAM at nanosecond speed.'
      },
      interviewQuestion: {
        targetFirms: 'Stripe / Datadog / Jane Street',
        question: 'Why does `int32View[0]++` lose updates across Worker Threads sharing a `SharedArrayBuffer`, and why must you never call `Atomics.wait()` on Node’s main Event Loop thread?',
        whatInterviewerExpects: 'Non-atomic load-increment-store interleaving across CPU cores vs `Atomics.add`/`compareExchange`; `Atomics.wait()` blocks the thread synchronously (throwing TypeError on main browser/event-loop thread or freezing I/O in Node!).',
        trapToAvoid: 'Saying `Atomics.wait()` works everywhere safely—blocking the main thread with `Atomics.wait()` freezes the entire Event Loop (and throws in browser main threads; use `Atomics.waitAsync()` instead!).',
        modelAnswer: '<code>int32View[0]++</code> compiles to three separate instructions: load, add, store. Two CPU cores reading <code>10</code> concurrently both compute and write <code>11</code>, silently losing an increment. <code>Atomics.add()</code> and <code>Atomics.compareExchange()</code> compile to atomic hardware instructions (<code>LOCK XADD</code> / <code>LOCK CMPXCHG</code>) preventing torn updates. Furthermore, <code>Atomics.wait()</code> puts the calling OS thread to sleep synchronously—calling it inside Worker Threads is fine, but calling it on the main Event Loop thread halts all socket I/O and timers (use <code>Atomics.waitAsync()</code> on the main thread).'
      },
      problemStatement: `
        <p>Implement <code>simulateAtomicsSpinLock(initialVal, operations)</code> operating on a shared 32-bit signed integer cell.</p>
        <ul>
          <li><code>operations</code>: array of <code>{ workerId: string, op: 'cas' | 'add', expected?: number, replacement: number }</code>.</li>
          <li>For <code>'cas'</code>: compare current value with <code>expected</code>. If equal, update value to <code>replacement | 0</code>, increment <code>casSuccesses</code>, record <code>succeeded: true</code>; else leave value unchanged, increment <code>casFailures</code>, record <code>succeeded: false</code>.</li>
          <li>For <code>'add'</code>: atomically set <code>newValue = (prevValue + replacement) | 0</code>, record <code>succeeded: true</code>.</li>
          <li>Return <code>{ finalValue, casSuccesses, casFailures, log }</code> where each log entry is <code>{ workerId, op, succeeded, prevValue, newValue }</code>.</li>
        </ul>
        <pre><code>simulateAtomicsSpinLock(10, [
  { workerId: 'w1', op: 'cas', expected: 10, replacement: 15 },
  { workerId: 'w2', op: 'cas', expected: 10, replacement: 20 },
  { workerId: 'w2', op: 'add', replacement: 5 }
])
// => { finalValue: 20, casSuccesses: 1, casFailures: 1, log: [...] }</code></pre>
      `,
      functionName: 'simulateAtomicsSpinLock',
      starterCode: `/**
 * Simulates Atomics.compareExchange and Atomics.add operations on a SharedArrayBuffer Int32 slot.
 * @param {number} initialVal
 * @param {Array<{workerId: string, op: 'cas'|'add', expected?: number, replacement: number}>} operations
 * @returns {{finalValue: number, casSuccesses: number, casFailures: number, log: Array<{workerId: string, op: string, succeeded: boolean, prevValue: number, newValue: number}>}}
 */
function simulateAtomicsSpinLock(initialVal, operations) {
  // Implement
}`,
      referenceSolution: `function simulateAtomicsSpinLock(initialVal, operations) {
  let mem = initialVal | 0;
  let casSuccesses = 0;
  let casFailures = 0;
  const log = [];

  for (let i = 0; i < operations.length; i++) {
    const step = operations[i];
    const prevValue = mem;
    if (step.op === 'cas') {
      if (mem === (step.expected | 0)) {
        mem = step.replacement | 0;
        casSuccesses++;
        log.push({ workerId: step.workerId, op: 'cas', succeeded: true, prevValue, newValue: mem });
      } else {
        casFailures++;
        log.push({ workerId: step.workerId, op: 'cas', succeeded: false, prevValue, newValue: mem });
      }
    } else if (step.op === 'add') {
      mem = (mem + step.replacement) | 0;
      log.push({ workerId: step.workerId, op: 'add', succeeded: true, prevValue, newValue: mem });
    }
  }

  return { finalValue: mem, casSuccesses, casFailures, log };
}`,
      hints: [
        'Use bitwise `| 0` to match Int32Array 32-bit signed integer wrap semantics.',
        'In CAS, failed comparisons return `succeeded: false` with `newValue === prevValue` so callers know to reload and retry.'
      ],
      tests: [
        {
          description: 'Detects stale CAS race from w2 after w1 swaps slot, followed by atomic add',
          input: [10, [
            { workerId: 'w1', op: 'cas', expected: 10, replacement: 15 },
            { workerId: 'w2', op: 'cas', expected: 10, replacement: 20 },
            { workerId: 'w2', op: 'add', replacement: 5 }
          ]],
          expected: {
            finalValue: 20,
            casSuccesses: 1,
            casFailures: 1,
            log: [
              { workerId: 'w1', op: 'cas', succeeded: true, prevValue: 10, newValue: 15 },
              { workerId: 'w2', op: 'cas', succeeded: false, prevValue: 15, newValue: 15 },
              { workerId: 'w2', op: 'add', succeeded: true, prevValue: 15, newValue: 20 }
            ]
          }
        },
        {
          description: 'Wraps signed 32-bit integer overflow cleanly via Int32 arithmetic',
          input: [2147483647, [{ workerId: 'w1', op: 'add', replacement: 1 }]],
          expected: {
            finalValue: -2147483648,
            casSuccesses: 0,
            casFailures: 0,
            log: [{ workerId: 'w1', op: 'add', succeeded: true, prevValue: 2147483647, newValue: -2147483648 }]
          }
        },
        {
          description: 'Handles empty operation list without changing initial value',
          input: [42, []],
          expected: { finalValue: 42, casSuccesses: 0, casFailures: 0, log: [] }
        }
      ]
    },
    {
      id: 'node-30',
      title: 'Zero-Copy Transferable ArrayBuffer vs Structured Clone',
      tier: 'Tier 4: Workers, Clustering & IPC',
      difficulty: 'Hard',
      xp: 200,
      conceptExplanation: `
        <p>Sending a 100MB binary market snapshot across <code>worker.postMessage(payload)</code> normally triggers the <strong>Structured Clone Algorithm</strong>: serializing and copying all 100MB byte-for-byte into the destination Isolate's heap—doubling RAM and spending tens of milliseconds copying!</p>
        <h4>Zero-Copy Transferables (<code>transferList</code>)</h4>
        <ul>
          <li>Passing the underlying <code>ArrayBuffer</code> inside the second argument (<code>worker.postMessage(buf, [buf])</code>) transfers C++ memory pointer ownership to the receiving thread in <strong><code>O(1)</code> constant time</strong> (~microseconds, zero bytes copied!).</li>
          <li><strong>Crucial Detach Semantics:</strong> Once transferred, the sender's source buffer becomes <strong>detached</strong> (<code>byteLength === 0</code>). Attempting to clone or transfer a detached buffer a second time throws a DataCloneError!</li>
        </ul>
      `,
      mendixRosetta: {
        title: 'Mendix Equivalent: Copying FileDocument Bytes vs Moving Stream Ownership',
        explanation: 'Passing large byte[] payloads across Mendix Java modules copies arrays unless wrapped in an unbuffered InputStream reference. Worker postMessage transferList achieves true zero-copy pointer handoff while enforcing single-owner memory safety by detaching the sender.'
      },
      interviewQuestion: {
        targetFirms: 'Cloudflare / Figma / Netflix',
        question: 'How does passing an `ArrayBuffer` in the `transferList` of `postMessage(msg, [buf])` differ from default structured cloning, and what happens to the original buffer?',
        whatInterviewerExpects: 'O(1) ownership handoff without copying payload bytes vs O(N) deep serialization, and immediate detachment (`byteLength === 0`, unusable) on the sender side to prevent data races.',
        trapToAvoid: 'Passing a `Uint8Array` or `Buffer` view directly in `transferList`—only raw `ArrayBuffer` (via `uint8.buffer`) or `MessagePort` can appear in `transferList`!',
        modelAnswer: 'Default <code>postMessage(data)</code> runs the Structured Clone algorithm, walking and copying all bytes into the target Worker’s V8 heap in <code>O(N)</code> time. By passing the underlying <code>ArrayBuffer</code> in the <code>transferList</code> argument (<code>postMessage(view, [view.buffer])</code>), Node transfers ownership of the C++ memory allocation pointer to the receiving Isolate in <code>O(1)</code> time with zero byte copying. To prevent race conditions without locks, the sender’s original <code>ArrayBuffer</code> is immediately <strong>detached</strong> (its <code>byteLength</code> drops to <code>0</code> and any subsequent read/transfer throws).'
      },
      problemStatement: `
        <p>Implement <code>transferArrayBufferOwnership(initialBuffers, ops)</code> to track memory ownership, copies, and detach errors.</p>
        <ul>
          <li><code>initialBuffers</code>: object mapping <code>bufId</code> &rarr; <code>{ byteLength: number, owner: string }</code>.</li>
          <li><code>ops</code>: array of <code>{ mode: 'clone' | 'transfer', fromId: string, toId: string, targetOwner: string }</code>.</li>
          <li>If <code>fromId</code> does not exist or is already <code>detached === true</code>, push <code>'ERR_DETACHED:' + fromId</code> to <code>errors</code> and skip.</li>
          <li>If <code>mode === 'clone'</code>: create <code>state[toId] = { byteLength, owner: targetOwner, detached: false }</code> and add <code>byteLength</code> to <code>copiedBytes</code> (source stays attached!).</li>
          <li>If <code>mode === 'transfer'</code>: create <code>state[toId] = { byteLength, owner: targetOwner, detached: false }</code>, add <code>byteLength</code> to <code>zeroCopyBytes</code>, and detach source: <code>state[fromId].byteLength = 0; state[fromId].detached = true</code>.</li>
          <li>Return <code>{ state, copiedBytes, zeroCopyBytes, errors }</code>.</li>
        </ul>
        <pre><code>transferArrayBufferOwnership(
  { b1: { byteLength: 4096, owner: 'main' } },
  [
    { mode: 'transfer', fromId: 'b1', toId: 'b2', targetOwner: 'worker1' },
    { mode: 'clone', fromId: 'b1', toId: 'b3', targetOwner: 'worker2' }
  ]
)
// b1 is detached after transfer, so second op records ERR_DETACHED:b1</code></pre>
      `,
      functionName: 'transferArrayBufferOwnership',
      starterCode: `/**
 * Models Structured Clone byte copying vs zero-copy Transferable ArrayBuffer detachment.
 * @param {Record<string, {byteLength: number, owner: string}>} initialBuffers
 * @param {Array<{mode: 'clone'|'transfer', fromId: string, toId: string, targetOwner: string}>} ops
 * @returns {{state: Record<string, {byteLength: number, owner: string, detached: boolean}>, copiedBytes: number, zeroCopyBytes: number, errors: string[]}}
 */
function transferArrayBufferOwnership(initialBuffers, ops) {
  // Implement
}`,
      referenceSolution: `function transferArrayBufferOwnership(initialBuffers, ops) {
  const state = {};
  const keys = Object.keys(initialBuffers);
  for (let i = 0; i < keys.length; i++) {
    const id = keys[i];
    state[id] = {
      byteLength: initialBuffers[id].byteLength,
      owner: initialBuffers[id].owner,
      detached: false
    };
  }

  let copiedBytes = 0;
  let zeroCopyBytes = 0;
  const errors = [];

  for (let i = 0; i < ops.length; i++) {
    const op = ops[i];
    const src = state[op.fromId];
    if (!src || src.detached) {
      errors.push('ERR_DETACHED:' + op.fromId);
      continue;
    }

    const size = src.byteLength;
    state[op.toId] = {
      byteLength: size,
      owner: op.targetOwner,
      detached: false
    };

    if (op.mode === 'clone') {
      copiedBytes += size;
    } else if (op.mode === 'transfer') {
      zeroCopyBytes += size;
      src.byteLength = 0;
      src.detached = true;
    }
  }

  return { state, copiedBytes, zeroCopyBytes, errors };
}`,
      hints: [
        'Initialize every buffer in `state` with `detached: false` so initial metadata stays normalized.',
        'On `transfer`, set `src.byteLength = 0` and `src.detached = true` immediately so any later clone or transfer from `fromId` produces `ERR_DETACHED:`.'
      ],
      tests: [
        {
          description: 'Transfers ownership with zero copy and rejects subsequent reuse of detached source',
          input: [
            { b1: { byteLength: 4096, owner: 'main' } },
            [
              { mode: 'transfer', fromId: 'b1', toId: 'b2', targetOwner: 'worker1' },
              { mode: 'clone', fromId: 'b1', toId: 'b3', targetOwner: 'worker2' }
            ]
          ],
          expected: {
            state: {
              b1: { byteLength: 0, owner: 'main', detached: true },
              b2: { byteLength: 4096, owner: 'worker1', detached: false }
            },
            copiedBytes: 0,
            zeroCopyBytes: 4096,
            errors: ['ERR_DETACHED:b1']
          }
        },
        {
          description: 'Allows multiple clones while retaining source attachment, then transfers',
          input: [
            { raw: { byteLength: 1024, owner: 'main' } },
            [
              { mode: 'clone', fromId: 'raw', toId: 'c1', targetOwner: 'w1' },
              { mode: 'transfer', fromId: 'raw', toId: 't1', targetOwner: 'w2' }
            ]
          ],
          expected: {
            state: {
              raw: { byteLength: 0, owner: 'main', detached: true },
              c1: { byteLength: 1024, owner: 'w1', detached: false },
              t1: { byteLength: 1024, owner: 'w2', detached: false }
            },
            copiedBytes: 1024,
            zeroCopyBytes: 1024,
            errors: []
          }
        },
        {
          description: 'Reports missing buffer ID safely',
          input: [{}, [{ mode: 'transfer', fromId: 'ghost', toId: 'x', targetOwner: 'w1' }]],
          expected: { state: {}, copiedBytes: 0, zeroCopyBytes: 0, errors: ['ERR_DETACHED:ghost'] }
        }
      ]
    },
    {
      id: 'node-31',
      title: 'Fencing Token Distributed Lease Coordinator',
      tier: 'Tier 4: Workers, Clustering & IPC',
      difficulty: 'Hard',
      xp: 200,
      conceptExplanation: `
        <p>Suppose Node Worker A acquires a distributed Redis/etcd lease on partition <code>AAPL</code>, hits a 15-second Major GC Stop-The-World pause, and wakes up thinking it still holds the lock—right after the lease expired and Worker B acquired it! If Worker A now writes to storage, it silently corrupts Worker B's state.</p>
        <h4>Martin Kleppmann's Fencing Token Pattern</h4>
        <ul>
          <li>Every lease acquisition returns a strictly monotonically increasing integer <strong>Fencing Token</strong> (<code>1, 2, 3...</code>).</li>
          <li>The downstream storage engine remembers the highest fencing token it has observed (<code>maxSeenToken</code>) per partition.</li>
          <li>Any write carrying <code>token &lt; maxSeenToken</code> is deterministically rejected as a stale zombie worker—solving the GC-pause split-brain problem completely!</li>
        </ul>
      `,
      mendixRosetta: {
        title: 'Mendix Equivalent: Cluster Leader Election & Stale Batch Worker Guard',
        explanation: 'In clustered Mendix deployments, a paused cluster node executing a long Scheduled Event can wake up after leader failover. Fencing tokens solve split-brain writes cleanly by making the persistence tier reject any stale generation token.'
      },
      interviewQuestion: {
        targetFirms: 'Stripe / Confluent / Google',
        question: 'Why are TTL-based Redis locks (Redlock) alone unsafe for distributed mutual exclusion in GC languages like Node.js or Java, and how do Fencing Tokens fix it?',
        whatInterviewerExpects: 'Process pauses (Major GC / VM snapshot / CPU starvation) outliving lock TTL while client still assumes lock ownership, solved via monotonic fencing tokens validated by the storage server.',
        trapToAvoid: 'Saying shorter timeouts or `GET/DEL` Lua scripts fix the issue—Lua scripts only protect lock release, NOT delayed storage writes after lock expiry!',
        modelAnswer: 'Even with atomic Redis Lua acquire/release scripts, a Node worker holding a 5-second lease can suffer a 6-second Major GC pause or OS scheduling stall right before flushing its DB write. When it resumes, Redis has already expired the lock and granted it to Worker B, yet Worker A still fires its stale write into PostgreSQL! Fixing this requires a <strong>Fencing Token</strong>: the lock service assigns an ever-increasing epoch number on every grant, and the storage tier atomically rejects writes whose fencing token is smaller than the highest token already accepted.'
      },
      problemStatement: `
        <p>Implement <code>coordinateDistributedLease(events)</code> to enforce fencing-token lease safety across partitions.</p>
        <ul>
          <li><code>events</code>: array of <code>{ op: 'acquire' | 'write', partition: string, workerId: string, token?: number, value?: any }</code>.</li>
          <li>Per partition, track monotonic <code>nextToken</code> (starting at 1) and storage <code>maxFencedToken</code> (starting at 0).</li>
          <li>On <code>'acquire'</code>: assign <code>token = nextToken++</code> and push <code>{ partition, workerId, token }</code> to <code>grants</code>.</li>
          <li>On <code>'write'</code>:
            <ul>
              <li>If <code>op.token &lt; maxFencedToken</code> (stale fencing token!): push <code>{ partition, workerId, token: op.token, reason: 'STALE_FENCING_TOKEN' }</code> to <code>rejectedWrites</code>.</li>
              <li>Else set <code>maxFencedToken = op.token</code> and push <code>{ partition, workerId, token: op.token, value: op.value }</code> to <code>acceptedWrites</code>.</li>
            </ul>
          </li>
          <li>Return <code>{ grants, acceptedWrites, rejectedWrites }</code>.</li>
        </ul>
        <pre><code>coordinateDistributedLease([
  { op: 'acquire', partition: 'BTC', workerId: 'w1' },
  { op: 'acquire', partition: 'BTC', workerId: 'w2' },
  { op: 'write', partition: 'BTC', workerId: 'w2', token: 2, value: 95000 },
  { op: 'write', partition: 'BTC', workerId: 'w1', token: 1, value: 91000 }
])
// w1's delayed write with token 1 is rejected!</code></pre>
      `,
      functionName: 'coordinateDistributedLease',
      starterCode: `/**
 * Enforces monotonic fencing tokens so GC-paused workers cannot overwrite newer leases.
 * @param {Array<{op: 'acquire'|'write', partition: string, workerId: string, token?: number, value?: any}>} events
 * @returns {{grants: Array<{partition: string, workerId: string, token: number}>, acceptedWrites: Array<{partition: string, workerId: string, token: number, value: any}>, rejectedWrites: Array<{partition: string, workerId: string, token: number, reason: string}>}}
 */
function coordinateDistributedLease(events) {
  // Implement
}`,
      referenceSolution: `function coordinateDistributedLease(events) {
  const partitions = {};
  const grants = [];
  const acceptedWrites = [];
  const rejectedWrites = [];

  function getPart(name) {
    if (!partitions[name]) {
      partitions[name] = { nextToken: 1, maxFencedToken: 0 };
    }
    return partitions[name];
  }

  for (let i = 0; i < events.length; i++) {
    const ev = events[i];
    const part = getPart(ev.partition);
    if (ev.op === 'acquire') {
      const token = part.nextToken++;
      grants.push({ partition: ev.partition, workerId: ev.workerId, token });
    } else if (ev.op === 'write') {
      if (ev.token < part.maxFencedToken) {
        rejectedWrites.push({
          partition: ev.partition,
          workerId: ev.workerId,
          token: ev.token,
          reason: 'STALE_FENCING_TOKEN'
        });
      } else {
        part.maxFencedToken = ev.token;
        acceptedWrites.push({
          partition: ev.partition,
          workerId: ev.workerId,
          token: ev.token,
          value: ev.value === undefined ? null : ev.value
        });
      }
    }
  }

  return { grants, acceptedWrites, rejectedWrites };
}`,
      hints: [
        'Track lease counters per `partition` independently so an AAPL lease does not block or fence an NVDA lease.',
        'Allow repeated writes carrying the CURRENT highest token (`ev.token >= part.maxFencedToken`), rejecting strictly older tokens (`ev.token < part.maxFencedToken`).'
      ],
      tests: [
        {
          description: 'Blocks delayed GC-paused worker write carrying stale token 1 after token 2 commits',
          input: [[
            { op: 'acquire', partition: 'BTC', workerId: 'w1' },
            { op: 'acquire', partition: 'BTC', workerId: 'w2' },
            { op: 'write', partition: 'BTC', workerId: 'w2', token: 2, value: 95000 },
            { op: 'write', partition: 'BTC', workerId: 'w1', token: 1, value: 91000 }
          ]],
          expected: {
            grants: [
              { partition: 'BTC', workerId: 'w1', token: 1 },
              { partition: 'BTC', workerId: 'w2', token: 2 }
            ],
            acceptedWrites: [{ partition: 'BTC', workerId: 'w2', token: 2, value: 95000 }],
            rejectedWrites: [{ partition: 'BTC', workerId: 'w1', token: 1, reason: 'STALE_FENCING_TOKEN' }]
          }
        },
        {
          description: 'Allows valid holder to perform multiple sequential writes with same active token',
          input: [[
            { op: 'acquire', partition: 'ETH', workerId: 'w1' },
            { op: 'write', partition: 'ETH', workerId: 'w1', token: 1, value: 'v1' },
            { op: 'write', partition: 'ETH', workerId: 'w1', token: 1, value: 'v2' }
          ]],
          expected: {
            grants: [{ partition: 'ETH', workerId: 'w1', token: 1 }],
            acceptedWrites: [
              { partition: 'ETH', workerId: 'w1', token: 1, value: 'v1' },
              { partition: 'ETH', workerId: 'w1', token: 1, value: 'v2' }
            ],
            rejectedWrites: []
          }
        },
        {
          description: 'Isolates fencing tokens independently per partition',
          input: [[
            { op: 'acquire', partition: 'P1', workerId: 'w1' },
            { op: 'acquire', partition: 'P1', workerId: 'w2' },
            { op: 'acquire', partition: 'P2', workerId: 'w1' },
            { op: 'write', partition: 'P2', workerId: 'w1', token: 1, value: 'ok' }
          ]],
          expected: {
            grants: [
              { partition: 'P1', workerId: 'w1', token: 1 },
              { partition: 'P1', workerId: 'w2', token: 2 },
              { partition: 'P2', workerId: 'w1', token: 1 }
            ],
            acceptedWrites: [{ partition: 'P2', workerId: 'w1', token: 1, value: 'ok' }],
            rejectedWrites: []
          }
        }
      ]
    },
    {
      id: 'node-32',
      title: 'IPC Channel Framing & Coalescing Under Saturation',
      tier: 'Tier 4: Workers, Clustering & IPC',
      difficulty: 'Hard',
      xp: 200,
      conceptExplanation: `
        <p>Sending 50,000 tiny <code>worker.postMessage({ price: 101.2 })</code> JSON payloads per second saturates V8's Structured Clone serializer and the IPC pipe—often consuming more CPU serializing messages than doing actual work!</p>
        <h4>Micro-Batching & Priority Bypass</h4>
        <ul>
          <li>Coalescing small messages into array batches up to <code>maxBatchBytes</code> cuts IPC serialization crossings by 10x–50x.</li>
          <li><strong>Urgent Bypass:</strong> Critical control/cancel packets (<code>urgent: true</code>) flush the active batch immediately rather than waiting for the batch to fill—bounding tail latency.</li>
          <li><strong>Queue Depth Cap:</strong> When the downstream worker IPC channel reaches <code>maxBatches</code> in-flight, excess messages are deferred/backpressured instead of blowing up IPC memory.</li>
        </ul>
      `,
      mendixRosetta: {
        title: 'Mendix Equivalent: Grouping Rest/Queue Calls vs Per-Row Microflow Triggers',
        explanation: 'Sending 1,000 single-row REST requests to an integration endpoint triggers 1,000 JSON marshals and HTTP round-trips. Coalescing messages into bounded micro-batches over Worker IPC follows the exact same bulk-dispatch efficiency principle.'
      },
      interviewQuestion: {
        targetFirms: 'Figma / Uber / Datadog',
        question: 'Why can sending 20,000 small `postMessage()` calls per second make a Worker Thread SLOWER than running on the main thread?',
        whatInterviewerExpects: 'Structured Clone serialization/deserialization overhead per message + Libuv async wakeup interrupts, solved via message batching or SharedArrayBuffer ring buffers.',
        trapToAvoid: 'Assuming `postMessage` is free because threads share memory—every JSON `postMessage` serializes and deserializes across separate V8 Isolates!',
        modelAnswer: 'Every <code>postMessage(obj)</code> executes Structured Cloning on the sender V8 Isolate, writes across the async message port, wakes up the receiver’s event loop, and allocates fresh V8 heap objects on the receiver Isolate. For small frequent ticks, serialization overhead completely dwarfs computation time. Grouping ticks into bounded micro-batches (e.g., flushing every 64KB or on urgent frames) amortizes IPC crossings by an order of magnitude—or eliminates them entirely using a <code>SharedArrayBuffer</code> ring buffer.'
      },
      problemStatement: `
        <p>Implement <code>batchIpcMessages(messages, maxBatchBytes, maxBatches)</code> to coalesce IPC payloads with urgent flushes and queue depth limits.</p>
        <ul>
          <li><code>messages</code>: array of <code>{ id: string, bytes: number, urgent?: boolean }</code>.</li>
          <li>Accumulate items into a current batch <code>{ ids: string[], totalBytes: number }</code>.</li>
          <li>Before adding <code>msg</code>, if adding it would make <code>currBytes + msg.bytes &gt; maxBatchBytes</code> (and current batch is non-empty), push current batch to <code>batches</code> (if <code>batches.length &lt; maxBatches</code>; if full, route <code>msg</code> and all remaining messages to <code>deferredIds</code>!).</li>
          <li>Check if <code>batches.length &gt;= maxBatches</code> before adding into a new batch; if full, push <code>msg.id</code> to <code>deferredIds</code>.</li>
          <li>Add <code>msg</code> to current batch; if <code>msg.urgent === true</code> or <code>currBytes &gt;= maxBatchBytes</code>, flush current batch immediately (checking <code>batches.length &lt; maxBatches</code>).</li>
          <li>Flush any remaining non-empty batch at the end (if room in <code>maxBatches</code>; else its IDs move to <code>deferredIds</code>).</li>
          <li>Return <code>{ batches, deferredIds, ipcCalls: batches.length }</code>.</li>
        </ul>
        <pre><code>batchIpcMessages([
  { id: 'm1', bytes: 30 },
  { id: 'm2', bytes: 40 },
  { id: 'cancel', bytes: 10, urgent: true },
  { id: 'm3', bytes: 50 }
], 80, 5)
// m1+m2=70, +cancel=80 (urgent flush -> [m1,m2,cancel]), then [m3]</code></pre>
      `,
      functionName: 'batchIpcMessages',
      starterCode: `/**
 * Coalesces Worker IPC messages into byte-bounded batches with urgent flushes and depth caps.
 * @param {Array<{id: string, bytes: number, urgent?: boolean}>} messages
 * @param {number} maxBatchBytes
 * @param {number} maxBatches
 * @returns {{batches: Array<{ids: string[], totalBytes: number}>, deferredIds: string[], ipcCalls: number}}
 */
function batchIpcMessages(messages, maxBatchBytes, maxBatches) {
  // Implement
}`,
      referenceSolution: `function batchIpcMessages(messages, maxBatchBytes, maxBatches) {
  const batches = [];
  const deferredIds = [];
  let currIds = [];
  let currBytes = 0;

  function tryFlush() {
    if (currIds.length === 0) return true;
    if (batches.length < maxBatches) {
      batches.push({ ids: currIds, totalBytes: currBytes });
      currIds = [];
      currBytes = 0;
      return true;
    }
    return false;
  }

  for (let i = 0; i < messages.length; i++) {
    const msg = messages[i];
    if (currIds.length > 0 && currBytes + msg.bytes > maxBatchBytes) {
      if (!tryFlush()) {
        for (let k = 0; k < currIds.length; k++) deferredIds.push(currIds[k]);
        currIds = [];
        currBytes = 0;
      }
    }

    if (batches.length >= maxBatches) {
      deferredIds.push(msg.id);
      continue;
    }

    currIds.push(msg.id);
    currBytes += msg.bytes;

    if (msg.urgent || currBytes >= maxBatchBytes) {
      if (!tryFlush()) {
        for (let k = 0; k < currIds.length; k++) deferredIds.push(currIds[k]);
        currIds = [];
        currBytes = 0;
      }
    }
  }

  if (currIds.length > 0 && !tryFlush()) {
    for (let k = 0; k < currIds.length; k++) deferredIds.push(currIds[k]);
  }

  return { batches, deferredIds, ipcCalls: batches.length };
}`,
      hints: [
        'Flush the current batch right BEFORE adding a message that would overflow `maxBatchBytes`, and right AFTER adding an `urgent` message.',
        'If `batches.length >= maxBatches`, route messages to `deferredIds` instead of creating extra batches.'
      ],
      tests: [
        {
          description: 'Coalesces regular messages and flushes immediately on urgent boundary',
          input: [[
            { id: 'm1', bytes: 30 },
            { id: 'm2', bytes: 40 },
            { id: 'cancel', bytes: 10, urgent: true },
            { id: 'm3', bytes: 50 }
          ], 80, 5],
          expected: {
            batches: [
              { ids: ['m1', 'm2', 'cancel'], totalBytes: 80 },
              { ids: ['m3'], totalBytes: 50 }
            ],
            deferredIds: [],
            ipcCalls: 2
          }
        },
        {
          description: 'Defers excess messages once maxBatches IPC saturation cap is reached',
          input: [[
            { id: 'a', bytes: 60 },
            { id: 'b', bytes: 60 },
            { id: 'c', bytes: 20 }
          ], 80, 1],
          expected: {
            batches: [{ ids: ['a'], totalBytes: 60 }],
            deferredIds: ['b', 'c'],
            ipcCalls: 1
          }
        },
        {
          description: 'Starts fresh batch when message fits individually even if > maxBatchBytes',
          input: [[{ id: 'big', bytes: 120 }], 80, 2],
          expected: {
            batches: [{ ids: ['big'], totalBytes: 120 }],
            deferredIds: [],
            ipcCalls: 1
          }
        }
      ]
    },
    {
      id: 'node-33',
      title: 'Consistent Hashing Ring with Virtual Nodes',
      tier: 'Tier 4: Workers, Clustering & IPC',
      difficulty: 'Hard',
      xp: 200,
      conceptExplanation: `
        <p>In NexusTrade, routing all <code>AAPL</code> market ticks to the same Worker Thread shard keeps its local OHLCV cache hot and lock-free. Using naive <code>hash(symbol) % N</code> breaks catastrophically when a worker crashes or scales from 4 to 5—remapping ~80% of all keys simultaneously!</p>
        <h4>Consistent Hashing + Virtual Nodes (VNodes)</h4>
        <ul>
          <li>Map both worker shards and symbols onto a 32-bit circular hash ring <code>[0, 2^32 - 1]</code> using a fast deterministic hash like <strong>FNV-1a</strong>.</li>
          <li>Each physical worker places <code>vnodesPerNode</code> virtual points (e.g., <code>"w1#0", "w1#1", ...</code>) evenly around the ring to avoid hot-spot skew when <code>N</code> is small.</li>
          <li>Each key routes clockwise to the first virtual node whose hash is <code>&gt;= hash(key)</code> (wrapping to index 0). Adding/removing 1 worker only moves <code>~1/N</code> of keys!</li>
        </ul>
      `,
      mendixRosetta: {
        title: 'Mendix Equivalent: Sticky Session Partitioning vs Stateful Worker Shards',
        explanation: 'Mendix keeps stateless web containers interchangeable via a central DB, which bottlenecks on hot row locks. Node worker clusters partition hot symbols deterministically in RAM via Consistent Hashing so each worker owns an isolated shard cleanly.'
      },
      interviewQuestion: {
        targetFirms: 'Amazon / Discord / Netflix',
        question: 'Why does naive `hash(key) % N` fail during autoscaling, and why does Consistent Hashing require Virtual Nodes?',
        whatInterviewerExpects: 'Massive ~((N-1)/N) cache invalidation storm on resize with modulo hashing; uneven hash-space clustering & skewed load distribution solved by multiple Virtual Nodes per physical worker.',
        trapToAvoid: 'Using `crypto.createHash("sha256")` without noting performance or forgetting that 3 nodes on a 32-bit ring without vnodes can assign 70% of keys to one node.',
        modelAnswer: 'With <code>hash(key) % N</code>, changing <code>N</code> from 4 to 5 changes the remainder for ~80% of keys, causing massive cache misses and stateful shard rebalances. Consistent Hashing maps keys and nodes onto a fixed <code>0..2^32-1</code> ring so adding a node only migrates <code>~1/N</code> keys. However, with few physical nodes (like 4 workers), random placement creates severe gaps where one node captures 60% of the ring. Creating 50–150 <strong>Virtual Nodes</strong> per physical worker smooths standard deviation under 5% and splits recovery load across all surviving peers when one node dies.'
      },
      problemStatement: `
        <p>Implement <code>balanceConsistentHashRing(nodes, vnodesPerNode, keys)</code> using 32-bit FNV-1a hashing.</p>
        <ul>
          <li>Use standard FNV-1a 32-bit hash: init <code>h = 0x811c9dc5</code>; for each char code <code>c</code> of string, <code>h ^= c; h = Math.imul(h, 0x01000193) &gt;&gt;&gt; 0</code>.</li>
          <li>For each <code>nodeId</code> in <code>nodes</code> and <code>v = 0 .. vnodesPerNode - 1</code>, compute ring point <code>{ hash: fnv1a(nodeId + '#' + v), nodeId }</code>. Sort ring ascending by <code>(hash, nodeId)</code>.</li>
          <li>Initialize <code>distribution[nodeId] = 0</code> for all <code>nodes</code>.</li>
          <li>For each <code>key</code> in <code>keys</code>: compute <code>kh = fnv1a(key)</code>, binary search (or find first) ring entry with <code>entry.hash &gt;= kh</code> (wrapping around to <code>ring[0]</code> if none), record <code>assignments[key] = chosen.nodeId</code>, and increment <code>distribution[chosen.nodeId]</code>.</li>
          <li>Return <code>{ assignments, distribution, ringSize: ring.length }</code>.</li>
        </ul>
        <pre><code>// Deterministic FNV-1a routing across virtual nodes
balanceConsistentHashRing(['w1', 'w2'], 8, ['AAPL', 'NVDA', 'MSFT'])</code></pre>
      `,
      functionName: 'balanceConsistentHashRing',
      starterCode: `/**
 * Routes keys across a sorted FNV-1a Consistent Hash Ring with virtual nodes.
 * @param {string[]} nodes
 * @param {number} vnodesPerNode
 * @param {string[]} keys
 * @returns {{assignments: Record<string, string>, distribution: Record<string, number>, ringSize: number}}
 */
function balanceConsistentHashRing(nodes, vnodesPerNode, keys) {
  // Implement
}`,
      referenceSolution: `function balanceConsistentHashRing(nodes, vnodesPerNode, keys) {
  function fnv1a(str) {
    let h = 0x811c9dc5;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 0x01000193) >>> 0;
    }
    return h;
  }

  const ring = [];
  const distribution = {};
  for (let i = 0; i < nodes.length; i++) {
    const nodeId = nodes[i];
    distribution[nodeId] = 0;
    for (let v = 0; v < vnodesPerNode; v++) {
      ring.push({ hash: fnv1a(nodeId + '#' + v), nodeId });
    }
  }

  ring.sort((a, b) => (a.hash - b.hash) || (a.nodeId < b.nodeId ? -1 : a.nodeId > b.nodeId ? 1 : 0));

  const assignments = {};
  if (ring.length === 0) {
    return { assignments, distribution, ringSize: 0 };
  }

  for (let i = 0; i < keys.length; i++) {
    const key = keys[i];
    const kh = fnv1a(key);
    let lo = 0;
    let hi = ring.length - 1;
    let chosenIdx = 0;
    while (lo <= hi) {
      const mid = (lo + hi) >>> 1;
      if (ring[mid].hash >= kh) {
        chosenIdx = mid;
        hi = mid - 1;
      } else {
        lo = mid + 1;
      }
    }
    const targetNode = ring[chosenIdx].nodeId;
    assignments[key] = targetNode;
    distribution[targetNode]++;
  }

  return { assignments, distribution, ringSize: ring.length };
}`,
      hints: [
        'Use `Math.imul(h, 0x01000193) >>> 0` so FNV-1a multiplies stay exact 32-bit unsigned integers in JavaScript.',
        'Default `chosenIdx = 0` before binary searching for the smallest `ring[mid].hash >= kh`, which handles ring wrap-around automatically.'
      ],
      tests: [
        {
          description: 'Assigns every key deterministically and builds exact ringSize',
          input: [['w1', 'w2'], 8, ['AAPL', 'NVDA', 'MSFT', 'RELIANCE']],
          expected: {
            assignments: { AAPL: 'w1', NVDA: 'w1', MSFT: 'w2', RELIANCE: 'w2' },
            distribution: { w1: 2, w2: 2 },
            ringSize: 16
          }
        },
        {
          description: 'Preserves existing assignments on remaining node when w2 is removed (minimal churn)',
          input: [['w1'], 8, ['AAPL', 'NVDA', 'MSFT', 'RELIANCE']],
          expected: {
            assignments: { AAPL: 'w1', NVDA: 'w1', MSFT: 'w1', RELIANCE: 'w1' },
            distribution: { w1: 4 },
            ringSize: 8
          }
        },
        {
          description: 'Handles empty nodes list without crashing',
          input: [[], 4, ['AAPL']],
          expected: { assignments: {}, distribution: {}, ringSize: 0 }
        }
      ]
    },
    {
      id: 'node-34',
      title: 'Cross-Worker Resource Deadlock Wait-Graph Detector',
      tier: 'Tier 4: Workers, Clustering & IPC',
      difficulty: 'Hard',
      xp: 200,
      conceptExplanation: `
        <p>Once Node.js engineers introduce <code>SharedArrayBuffer</code> spinlocks, distributed Redis locks, or multi-partition Worker coordination, classic multi-threaded bugs appear: <strong>Deadlocks</strong>! Worker A holds Lock X waiting on Lock Y while Worker B holds Lock Y waiting on Lock X.</p>
        <h4>Wait-For Graph Cycle Detection</h4>
        <ul>
          <li>Build a directed <strong>Wait-For Graph</strong> where an edge <code>W1 &rarr; W2</code> exists whenever Worker <code>W1</code> is waiting for a resource currently held by Worker <code>W2</code> (<code>W1 !== W2</code>).</li>
          <li>Run 3-color Depth-First Search (<code>0 = Unvisited</code>, <code>1 = Visiting / On Active Stack</code>, <code>2 = Visited</code>).</li>
          <li>Hitting a node already marked <code>Visiting</code> proves a circular wait deadlock—and slicing the DFS recursion stack from that node gives the exact deadlock cycle!</li>
        </ul>
      `,
      mendixRosetta: {
        title: 'Mendix Equivalent: Database Row Lock Deadlocks Across Concurrent Microflows',
        explanation: 'When Microflow 1 updates Order A then Account B while Microflow 2 updates Account B then Order A, PostgreSQL detects a Wait-For Graph cycle and kills one transaction with SQLSTATE 40P01 (deadlock detected). Wait-for cycle detection applies the identical algorithm across Worker Thread locks.'
      },
      interviewQuestion: {
        targetFirms: 'Amazon / Microsoft / Oracle',
        question: 'How do you detect and prevent circular lock deadlocks in multi-worker resource coordinators?',
        whatInterviewerExpects: 'Directed Wait-For Graph DFS cycle detection for detection, plus canonical global lock acquisition ordering (`sort(resourceIds)`) or bounded lock timeouts (`Atomics.wait(..., timeout)`) for prevention.',
        trapToAvoid: 'Checking only direct 2-node A<->B pairs—real production deadlocks frequently span 3+ workers (A -> B -> C -> A).',
        modelAnswer: 'To <strong>detect</strong> deadlocks across N workers, construct a directed Wait-For Graph where an edge <code>W_waiter -> W_holder</code> represents waiting on a held lock, and run 3-color DFS to catch any back-edge cycle of arbitrary length. To <strong>prevent</strong> deadlocks altogether, enforce a global canonical acquisition ordering (always acquire locks sorted alphabetically by resource ID) and pair every wait with bounded timeouts so blocked workers unwind cleanly instead of hanging forever.'
      },
      problemStatement: `
        <p>Implement <code>detectDeadlockWaitGraph(locks, waits)</code> to detect circular waits across workers.</p>
        <ul>
          <li><code>locks</code>: object mapping <code>resourceId &rarr; holderWorkerId</code>.</li>
          <li><code>waits</code>: array of <code>{ workerId: string, resourceId: string }</code>.</li>
          <li>For each wait where <code>holder = locks[resourceId]</code> exists and <code>holder !== workerId</code>, add directed edge <code>workerId &rarr; holder</code> (avoiding duplicate edges in adjacency list).</li>
          <li>Collect all vertices sorted alphabetically, then run deterministic 3-color DFS preserving edge insertion order.</li>
          <li>If a cycle is encountered (edge to a node currently on the recursion stack), extract the first cycle path ending with the repeated start vertex (e.g. <code>['w1', 'w2', 'w1']</code>) and return immediately.</li>
          <li>Return <code>{ hasDeadlock, cyclePath, edgeCount }</code>.</li>
        </ul>
        <pre><code>detectDeadlockWaitGraph(
  { resA: 'w1', resB: 'w2' },
  [{ workerId: 'w1', resourceId: 'resB' }, { workerId: 'w2', resourceId: 'resA' }]
)
// => { hasDeadlock: true, cyclePath: ['w1', 'w2', 'w1'], edgeCount: 2 }</code></pre>
      `,
      functionName: 'detectDeadlockWaitGraph',
      starterCode: `/**
 * Builds a Wait-For Graph across worker locks and detects circular deadlocks via 3-color DFS.
 * @param {Record<string, string>} locks
 * @param {Array<{workerId: string, resourceId: string}>} waits
 * @returns {{hasDeadlock: boolean, cyclePath: string[], edgeCount: number}}
 */
function detectDeadlockWaitGraph(locks, waits) {
  // Implement
}`,
      referenceSolution: `function detectDeadlockWaitGraph(locks, waits) {
  const adj = {};
  const nodeSet = new Set();
  let edgeCount = 0;

  for (let i = 0; i < waits.length; i++) {
    const w = waits[i];
    const holder = locks[w.resourceId];
    nodeSet.add(w.workerId);
    if (holder) nodeSet.add(holder);
    if (holder && holder !== w.workerId) {
      if (!adj[w.workerId]) adj[w.workerId] = [];
      if (!adj[w.workerId].includes(holder)) {
        adj[w.workerId].push(holder);
        edgeCount++;
      }
    }
  }

  const nodes = Array.from(nodeSet).sort();
  const state = {};
  const stack = [];
  let cyclePath = [];

  function dfs(u) {
    state[u] = 1;
    stack.push(u);
    const neighbors = adj[u] || [];
    for (let i = 0; i < neighbors.length; i++) {
      const v = neighbors[i];
      if (state[v] === 1) {
        const idx = stack.indexOf(v);
        cyclePath = stack.slice(idx).concat(v);
        return true;
      }
      if (!state[v] && dfs(v)) {
        return true;
      }
    }
    stack.pop();
    state[u] = 2;
    return false;
  }

  let hasDeadlock = false;
  for (let i = 0; i < nodes.length; i++) {
    const node = nodes[i];
    if (!state[node] && dfs(node)) {
      hasDeadlock = true;
      break;
    }
  }

  return { hasDeadlock, cyclePath, edgeCount };
}`,
      hints: [
        'Use 3 states: unvisited (`undefined`), visiting (`1`, currently on DFS stack), and visited (`2`, completely explored).',
        'When hitting a neighbor `v` with `state[v] === 1`, slice `stack.slice(stack.indexOf(v))` and append `v` to show the exact loop.'
      ],
      tests: [
        {
          description: 'Detects 2-worker circular wait deadlock and returns exact cyclePath',
          input: [
            { resA: 'w1', resB: 'w2' },
            [{ workerId: 'w1', resourceId: 'resB' }, { workerId: 'w2', resourceId: 'resA' }]
          ],
          expected: { hasDeadlock: true, cyclePath: ['w1', 'w2', 'w1'], edgeCount: 2 }
        },
        {
          description: 'Detects 3-worker deadlock cycle w1 -> w2 -> w3 -> w1',
          input: [
            { r1: 'w1', r2: 'w2', r3: 'w3' },
            [
              { workerId: 'w1', resourceId: 'r2' },
              { workerId: 'w2', resourceId: 'r3' },
              { workerId: 'w3', resourceId: 'r1' }
            ]
          ],
          expected: { hasDeadlock: true, cyclePath: ['w1', 'w2', 'w3', 'w1'], edgeCount: 3 }
        },
        {
          description: 'Reports acyclic wait chain (w1 -> w2 -> w3) as deadlock-free',
          input: [
            { r2: 'w2', r3: 'w3' },
            [{ workerId: 'w1', resourceId: 'r2' }, { workerId: 'w2', resourceId: 'r3' }]
          ],
          expected: { hasDeadlock: false, cyclePath: [], edgeCount: 2 }
        }
      ]
    },
    {
      id: 'node-35',
      title: 'Map-Reduce OHLCV Candle Shard Merger',
      tier: 'Tier 4: Workers, Clustering & IPC',
      difficulty: 'Hard',
      xp: 200,
      conceptExplanation: `
        <p>When parallel Worker Threads compute financial aggregations (Open-High-Low-Close-Volume market candles) over partitioned slices of a stream, partial results arrive back at the coordinator <strong>out of order</strong>!</p>
        <h4>Associative vs Sequence-Sensitive Merging</h4>
        <ul>
          <li><code>high</code> (<code>Math.max</code>), <code>low</code> (<code>Math.min</code>), and <code>volume</code> (<code>sum</code>) are commutative/associative—merging in any order gives the right answer.</li>
          <li><strong><code>open</code> and <code>close</code> are strictly sequence-dependent!</strong> The merged <code>open</code> MUST come from the shard with the earliest <code>minSeq</code>, and <code>close</code> MUST come from the shard with the highest <code>maxSeq</code>!</li>
        </ul>
      `,
      mendixRosetta: {
        title: 'Mendix Equivalent: Parallel Sub-Process Map-Reduce Aggregation',
        explanation: 'Aggregating financial time-series candles across Mendix Task Queue workers fails if results overwrite each other out of chronological sequence. Sorting partial worker summaries by sequence span before reducing ensures Open/Close prices remain exact.'
      },
      interviewQuestion: {
        targetFirms: 'Bloomberg / Coinbase / Databricks',
        question: 'When performing Map-Reduce across parallel Node.js Worker Threads for financial OHLCV candlesticks, why can partial worker results not simply be reduced in arrival order?',
        whatInterviewerExpects: 'Distinguishing commutative aggregations (High, Low, Volume) from order-sensitive boundaries (Open = minSeq, Close = maxSeq) requiring shard sequence sorting.',
        trapToAvoid: 'Assuming all streaming reductions are commutative—taking the first-arriving worker’s Open price corrupts candlestick charts whenever Thread 2 finishes before Thread 1!',
        modelAnswer: 'While <code>high</code>, <code>low</code>, and <code>volume</code> are associative and commutative, <code>open</code> and <code>close</code> are strictly time/sequence-ordered. Because OS thread scheduling lets Worker 2 finish ticks 501–1000 before Worker 1 finishes ticks 1–500, reducing in IPC arrival order would wrongly use tick 501 as the Open price! Each partial shard must carry <code>[minSeq, maxSeq]</code> bounds so the coordinator sorts shards per symbol by <code>minSeq</code> before taking first-shard <code>open</code> and last-shard <code>close</code>.'
      },
      problemStatement: `
        <p>Implement <code>mergeWorkerAggregations(partials)</code> to combine out-of-order OHLCV worker shards.</p>
        <ul>
          <li><code>partials</code>: array of <code>{ symbol: string, open: number, high: number, low: number, close: number, volume: number, minSeq: number, maxSeq: number }</code>.</li>
          <li>Group shards by <code>symbol</code>, sort each symbol's shards by <code>minSeq</code> ascending, and merge into <code>{ open, high, low, close, volume, minSeq, maxSeq }</code>.</li>
          <li>Return an object keyed by <code>symbol</code> in alphabetical symbol key order.</li>
        </ul>
        <pre><code>mergeWorkerAggregations([
  { symbol: 'AAPL', open: 155, high: 160, low: 152, close: 158, volume: 400, minSeq: 101, maxSeq: 200 },
  { symbol: 'AAPL', open: 150, high: 156, low: 149, close: 154, volume: 300, minSeq: 1, maxSeq: 100 }
])
// => { AAPL: { open: 150, high: 160, low: 149, close: 158, volume: 700, minSeq: 1, maxSeq: 200 } }</code></pre>
      `,
      functionName: 'mergeWorkerAggregations',
      starterCode: `/**
 * Merges out-of-order Worker Thread OHLCV candle shards deterministically by sequence bounds.
 * @param {Array<{symbol: string, open: number, high: number, low: number, close: number, volume: number, minSeq: number, maxSeq: number}>} partials
 * @returns {Record<string, {open: number, high: number, low: number, close: number, volume: number, minSeq: number, maxSeq: number}>}
 */
function mergeWorkerAggregations(partials) {
  // Implement
}`,
      referenceSolution: `function mergeWorkerAggregations(partials) {
  const grouped = {};
  for (let i = 0; i < partials.length; i++) {
    const p = partials[i];
    if (!grouped[p.symbol]) grouped[p.symbol] = [];
    grouped[p.symbol].push(p);
  }

  const result = {};
  const symbols = Object.keys(grouped).sort();
  for (let i = 0; i < symbols.length; i++) {
    const sym = symbols[i];
    const shards = grouped[sym].slice().sort((a, b) => a.minSeq - b.minSeq || a.maxSeq - b.maxSeq);
    let high = shards[0].high;
    let low = shards[0].low;
    let volume = 0;
    let minSeq = shards[0].minSeq;
    let maxSeq = shards[0].maxSeq;

    for (let j = 0; j < shards.length; j++) {
      const s = shards[j];
      if (s.high > high) high = s.high;
      if (s.low < low) low = s.low;
      if (s.minSeq < minSeq) minSeq = s.minSeq;
      if (s.maxSeq > maxSeq) maxSeq = s.maxSeq;
      volume += s.volume;
    }

    result[sym] = {
      open: shards[0].open,
      high,
      low,
      close: shards[shards.length - 1].close,
      volume,
      minSeq,
      maxSeq
    };
  }

  return result;
}`,
      hints: [
        'Sort each symbol’s shards by `minSeq` ascending BEFORE reading `open` from `shards[0]` and `close` from `shards[shards.length - 1]`.',
        'Sort symbol keys alphabetically when constructing the final output object.'
      ],
      tests: [
        {
          description: 'Merges out-of-order AAPL shards preserving earliest open and latest close',
          input: [[
            { symbol: 'AAPL', open: 155, high: 160, low: 152, close: 158, volume: 400, minSeq: 101, maxSeq: 200 },
            { symbol: 'AAPL', open: 150, high: 156, low: 149, close: 154, volume: 300, minSeq: 1, maxSeq: 100 }
          ]],
          expected: {
            AAPL: { open: 150, high: 160, low: 149, close: 158, volume: 700, minSeq: 1, maxSeq: 200 }
          }
        },
        {
          description: 'Groups multiple symbols cleanly in alphabetical order',
          input: [[
            { symbol: 'NVDA', open: 90, high: 95, low: 88, close: 92, volume: 50, minSeq: 1, maxSeq: 10 },
            { symbol: 'BTC', open: 60000, high: 61000, low: 59500, close: 60500, volume: 12, minSeq: 5, maxSeq: 9 }
          ]],
          expected: {
            BTC: { open: 60000, high: 61000, low: 59500, close: 60500, volume: 12, minSeq: 5, maxSeq: 9 },
            NVDA: { open: 90, high: 95, low: 88, close: 92, volume: 50, minSeq: 1, maxSeq: 10 }
          }
        },
        {
          description: 'Returns empty object for empty partials list',
          input: [[]],
          expected: {}
        }
      ]
    },

    // =========================================================================
    // TIER 5: Diagnostics, Profiling, Memory Safety & C++ / N-API (Units 36–43)
    // =========================================================================
    {
      id: 'node-36',
      title: 'V8 Heap Snapshot Retained Size & Dominator Tree',
      tier: 'Tier 5: Diagnostics & Native Boundaries',
      difficulty: 'Expert',
      xp: 250,
      conceptExplanation: `
        <p>When debugging a memory leak using <code>v8.writeHeapSnapshot()</code> in Chrome DevTools, beginners chase objects with the largest <strong>Shallow Size</strong> (bytes directly occupied by the object itself). Senior engineers inspect <strong>Retained Size</strong>—the memory that would be freed if an object were deleted!</p>
        <h4>Shallow vs Retained Size & Shared References</h4>
        <ul>
          <li><strong>Shallow Size:</strong> Bytes held directly by one node (e.g. a 64-byte wrapper object).</li>
          <li><strong>Retained Size:</strong> <code>shallowBytes(u)</code> plus the sum of <code>shallowBytes(v)</code> for every reachable node <code>v</code> whose <em>every</em> path from GC roots passes through <code>u</code> (meaning <code>u</code> <strong>dominates</strong> <code>v</code>!).</li>
          <li>If object <code>leaf</code> is referenced by BOTH <code>cacheA</code> and <code>cacheB</code>, deleting <code>cacheA</code> alone does NOT free <code>leaf</code>—so neither <code>cacheA</code> nor <code>cacheB</code> retains <code>leaf</code>; their lowest common dominator (e.g. <code>root</code>) retains it!</li>
        </ul>
      `,
      mendixRosetta: {
        title: 'Mendix Equivalent: JVM Heap Dump Dominator Tree (MAT / VisualVM)',
        explanation: 'Diagnosing JVM leaks in Mendix uses Eclipse MAT’s Dominator Tree to distinguish Shallow vs Retained Heap across microflow caches. V8 heap snapshots work identically using dominator graph analysis over GC root references.'
      },
      interviewQuestion: {
        targetFirms: 'Google / Datadog / Netflix',
        question: 'In a V8 Heap Snapshot, why can an array wrapper with a tiny 32-byte Shallow Size show a 400MB Retained Size—and why might two objects referencing the same 200MB buffer BOTH show small Retained Sizes?',
        whatInterviewerExpects: 'Precise definition of Shallow vs Retained Size, Dominator definition (all paths from GC roots pass through node U), and shared multi-parent references lowering individual retained sizes up to their common dominator.',
        trapToAvoid: 'Saying Retained Size simply sums the entire reachable subgraph below a node—that double-counts shared nodes reachable through another live path!',
        modelAnswer: '<strong>Shallow Size</strong> only measures an object’s own header and direct slots, whereas <strong>Retained Size</strong> measures total memory exclusively dominated by that object (freed immediately if it became unreachable). A 32-byte <code>Map</code> wrapper holding exclusive references to 400MB of cached ticks has a 400MB Retained Size. Conversely, if BOTH <code>CacheA</code> and <code>CacheB</code> reference the same 200MB buffer, deleting either one leaves the buffer reachable through the other—so neither owns the 200MB in its Retained Size; instead, their lowest common dominator (e.g. <code>global</code>) retains it.'
      },
      problemStatement: `
        <p>Implement <code>analyzeHeapSnapshotDominators(roots, nodes)</code> to compute exact Shallow vs Retained Size across a directed GC graph (supporting cycles and shared paths).</p>
        <ul>
          <li><code>roots</code>: array of root object IDs.</li>
          <li><code>nodes</code>: map <code>{ [id]: { shallowBytes: number, refs: string[] } }</code>.</li>
          <li>First find all live nodes reachable from <code>roots</code>; compute <code>totalLiveBytes</code>.</li>
          <li>For each live node <code>u</code>: compute the set of live nodes that become <strong>unreachable</strong> from <code>roots</code> if <code>u</code> is removed from the graph (including <code>u</code> itself). Sum their <code>shallowBytes</code> as <code>retainedBytes</code>.</li>
          <li>Return <code>{ totalLiveBytes, dominators, topLeakRoot }</code> where <code>dominators</code> is sorted by <code>retainedBytes</code> descending then <code>id</code> ascending, with items <code>{ id, shallowBytes, retainedBytes }</code>.</li>
        </ul>
        <pre><code>analyzeHeapSnapshotDominators(['root'], {
  root: { shallowBytes: 10, refs: ['a', 'b'] },
  a: { shallowBytes: 20, refs: ['shared'] },
  b: { shallowBytes: 20, refs: ['shared'] },
  shared: { shallowBytes: 500, refs: [] }
})
// shared is reachable via BOTH a and b, so only root dominates shared (550 bytes)!</code></pre>
      `,
      functionName: 'analyzeHeapSnapshotDominators',
      starterCode: `/**
 * Computes exact Shallow vs Retained Size dominator metrics over a V8 GC reference graph.
 * @param {string[]} roots
 * @param {Record<string, {shallowBytes: number, refs: string[]}>} nodes
 * @returns {{totalLiveBytes: number, dominators: Array<{id: string, shallowBytes: number, retainedBytes: number}>, topLeakRoot: string|null}}
 */
function analyzeHeapSnapshotDominators(roots, nodes) {
  // Implement
}`,
      referenceSolution: `function analyzeHeapSnapshotDominators(roots, nodes) {
  function bfs(skipId) {
    const visited = new Set();
    const queue = [];
    for (let i = 0; i < roots.length; i++) {
      const r = roots[i];
      if (r !== skipId && nodes[r] && !visited.has(r)) {
        visited.add(r);
        queue.push(r);
      }
    }
    let head = 0;
    while (head < queue.length) {
      const curr = queue[head++];
      const refs = (nodes[curr] && nodes[curr].refs) || [];
      for (let i = 0; i < refs.length; i++) {
        const nxt = refs[i];
        if (nxt !== skipId && nodes[nxt] && !visited.has(nxt)) {
          visited.add(nxt);
          queue.push(nxt);
        }
      }
    }
    return visited;
  }

  const live = bfs(null);
  if (live.size === 0) {
    return { totalLiveBytes: 0, dominators: [], topLeakRoot: null };
  }

  let totalLiveBytes = 0;
  for (const id of live) {
    totalLiveBytes += nodes[id].shallowBytes;
  }

  const dominators = [];
  for (const u of live) {
    const withoutU = bfs(u);
    let retainedBytes = 0;
    for (const v of live) {
      if (!withoutU.has(v)) {
        retainedBytes += nodes[v].shallowBytes;
      }
    }
    dominators.push({
      id: u,
      shallowBytes: nodes[u].shallowBytes,
      retainedBytes
    });
  }

  dominators.sort((a, b) => (b.retainedBytes - a.retainedBytes) || (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));

  return {
    totalLiveBytes,
    dominators,
    topLeakRoot: dominators[0].id
  };
}`,
      hints: [
        'Write a reusable `bfs(skipId)` helper that traverses reachable nodes from `roots` while refusing to step onto `skipId`.',
        'Every live node `v` missing from `bfs(u)` is exclusively retained (dominated) by `u`, handling cycles and diamond paths cleanly.'
      ],
      tests: [
        {
          description: 'Attributes shared diamond leaf only to common dominator root, not sibling caches',
          input: [
            ['root'],
            {
              root: { shallowBytes: 10, refs: ['a', 'b'] },
              a: { shallowBytes: 20, refs: ['shared'] },
              b: { shallowBytes: 20, refs: ['shared'] },
              shared: { shallowBytes: 500, refs: [] }
            }
          ],
          expected: {
            totalLiveBytes: 550,
            dominators: [
              { id: 'root', shallowBytes: 10, retainedBytes: 550 },
              { id: 'shared', shallowBytes: 500, retainedBytes: 500 },
              { id: 'a', shallowBytes: 20, retainedBytes: 20 },
              { id: 'b', shallowBytes: 20, retainedBytes: 20 }
            ],
            topLeakRoot: 'root'
          }
        },
        {
          description: 'Handles reference cycles cleanly and ignores unreachable dead islands',
          input: [
            ['app'],
            {
              app: { shallowBytes: 16, refs: ['pool'] },
              pool: { shallowBytes: 32, refs: ['nodeA'] },
              nodeA: { shallowBytes: 100, refs: ['nodeB'] },
              nodeB: { shallowBytes: 200, refs: ['nodeA'] },
              dead: { shallowBytes: 9999, refs: ['dead'] }
            }
          ],
          expected: {
            totalLiveBytes: 348,
            dominators: [
              { id: 'app', shallowBytes: 16, retainedBytes: 348 },
              { id: 'pool', shallowBytes: 32, retainedBytes: 332 },
              { id: 'nodeA', shallowBytes: 100, retainedBytes: 300 },
              { id: 'nodeB', shallowBytes: 200, retainedBytes: 200 }
            ],
            topLeakRoot: 'app'
          }
        },
        {
          description: 'Returns empty metrics when roots do not exist',
          input: [['missing'], {}],
          expected: { totalLiveBytes: 0, dominators: [], topLeakRoot: null }
        }
      ]
    },
    {
      id: 'node-37',
      title: 'V8 CPU Flamegraph Sample Folder (Self vs Total Time)',
      tier: 'Tier 5: Diagnostics & Native Boundaries',
      difficulty: 'Expert',
      xp: 250,
      conceptExplanation: `
        <p>When CPU spikes in Node.js, <code>node --cpu-prof</code> samples the V8 call stack every ~1ms and emits folded stack traces for Flamegraphs (e.g. 0x / Clinic.js Flame). Reading a Flamegraph requires separating <strong>Self Time</strong> from <strong>Total Time</strong>.</p>
        <h4>Flamegraph Attribution Rules</h4>
        <ul>
          <li><strong>Self Time:</strong> Attributed ONLY to the function at the <em>top/leaf</em> of the sampled call stack (where the CPU program counter was actually executing).</li>
          <li><strong>Total Time:</strong> Attributed to every function active anywhere on the stack—<strong>deduplicated per sample</strong> so recursive functions (<code>['main', 'parse', 'parse']</code>) never get double-counted above 100% total CPU!</li>
        </ul>
      `,
      mendixRosetta: {
        title: 'Mendix Equivalent: Mendix Performance Profiler vs V8 Sampling Flamegraph',
        explanation: 'Mendix’s Application Performance Monitor measures microflow action timings synchronously via instrumentation hooks, whereas V8’s sampling profiler interrupts the main thread periodically to capture zero-instrumentation stack frames and fold them into Self vs Total time.'
      },
      interviewQuestion: {
        targetFirms: 'Datadog / Netflix / Uber',
        question: 'In a Node.js CPU Flamegraph, how do you distinguish a function with high Total Time but near-zero Self Time from a function with high Self Time, and how do you avoid >100% Total Time on recursion?',
        whatInterviewerExpects: 'High Total + low Self means a thin orchestrator calling slow children (look higher in the flame); high Self means actual CPU hotspot on that function’s own lines (wide flat plateau); deduplicate frames per sample to prevent recursive double-counting.',
        trapToAvoid: 'Assuming the widest bar at the bottom (`main` or `run`) is the bottleneck—bottom bars have huge Total Time simply because they sit at the root!',
        modelAnswer: 'A wide bar near the bottom of a Flamegraph with high <strong>Total Time</strong> and ~0% <strong>Self Time</strong> is merely an orchestrator sitting on the stack while child functions burn CPU—the true bottleneck lies in the widest plateau with high <strong>Self Time</strong> at the leaves (top edge of the flame), such as synchronous <code>JSON.parse</code> or regex backtracking. When folding samples, each sample adds <code>durationMs</code> only to the leaf frame’s Self Time, and adds <code>durationMs</code> at most <strong>once</strong> per unique function name in that stack for Total Time so recursion never inflates Total Time past 100%.'
      },
      problemStatement: `
        <p>Implement <code>flamegraphHotspotAnalyzer(samples)</code> to aggregate folded V8 CPU samples.</p>
        <ul>
          <li><code>samples</code>: array of <code>{ stack: string[], durationMs: number }</code> ordered root-to-leaf (last element = active leaf).</li>
          <li>Ignore samples with empty stacks. Sum valid sample durations into <code>totalMs</code>.</li>
          <li>Add <code>durationMs</code> to <code>selfMs</code> of ONLY the leaf frame <code>stack[stack.length - 1]</code>.</li>
          <li>Add <code>durationMs</code> to <code>totalMs</code> ONCE per unique function name present in <code>stack</code>.</li>
          <li>Compute <code>selfPct = totalMs &gt; 0 ? Math.round((selfMs / totalMs) * 10000) / 100 : 0</code>.</li>
          <li>Return <code>{ totalMs, hotspots }</code> sorted by <code>selfMs</code> descending, then <code>totalMs</code> descending, then <code>fn</code> ascending.</li>
        </ul>
        <pre><code>flamegraphHotspotAnalyzer([
  { stack: ['main', 'walk', 'walk', 'hash'], durationMs: 60 },
  { stack: ['main', 'parse'], durationMs: 40 }
])
// hash selfMs=60; parse selfMs=40; walk totalMs=60 (not 120!)</code></pre>
      `,
      functionName: 'flamegraphHotspotAnalyzer',
      starterCode: `/**
 * Aggregates V8 CPU profiler call-stack samples into Self-Time and Total-Time hotspots.
 * @param {Array<{stack: string[], durationMs: number}>} samples
 * @returns {{totalMs: number, hotspots: Array<{fn: string, selfMs: number, totalMs: number, selfPct: number}>}}
 */
function flamegraphHotspotAnalyzer(samples) {
  // Implement
}`,
      referenceSolution: `function flamegraphHotspotAnalyzer(samples) {
  const stats = {};
  let totalMs = 0;

  function ensure(fn) {
    if (!stats[fn]) {
      stats[fn] = { fn, selfMs: 0, totalMs: 0 };
    }
    return stats[fn];
  }

  for (let i = 0; i < samples.length; i++) {
    const s = samples[i];
    if (!s.stack || s.stack.length === 0) continue;
    totalMs += s.durationMs;

    const leaf = s.stack[s.stack.length - 1];
    ensure(leaf).selfMs += s.durationMs;

    const seenInStack = new Set(s.stack);
    for (const fn of seenInStack) {
      ensure(fn).totalMs += s.durationMs;
    }
  }

  const hotspots = Object.values(stats).map(entry => ({
    fn: entry.fn,
    selfMs: entry.selfMs,
    totalMs: entry.totalMs,
    selfPct: totalMs > 0 ? Math.round((entry.selfMs / totalMs) * 10000) / 100 : 0
  }));

  hotspots.sort((a, b) => (b.selfMs - a.selfMs) || (b.totalMs - a.totalMs) || (a.fn < b.fn ? -1 : a.fn > b.fn ? 1 : 0));

  return { totalMs, hotspots };
}`,
      hints: [
        'Use `new Set(s.stack)` before incrementing `totalMs` so recursive frames appearing multiple times in one stack only count once.',
        'Attribute `selfMs` strictly to `s.stack[s.stack.length - 1]`.'
      ],
      tests: [
        {
          description: 'Prevents recursive double-counting in totalMs and ranks by selfMs descending',
          input: [[
            { stack: ['main', 'walk', 'walk', 'hash'], durationMs: 60 },
            { stack: ['main', 'parse'], durationMs: 40 }
          ]],
          expected: {
            totalMs: 100,
            hotspots: [
              { fn: 'hash', selfMs: 60, totalMs: 60, selfPct: 60 },
              { fn: 'parse', selfMs: 40, totalMs: 40, selfPct: 40 },
              { fn: 'main', selfMs: 0, totalMs: 100, selfPct: 0 },
              { fn: 'walk', selfMs: 0, totalMs: 60, selfPct: 0 }
            ]
          }
        },
        {
          description: 'Computes accurate fractional selfPct rounded to 2 decimals',
          input: [[
            { stack: ['a', 'b'], durationMs: 1 },
            { stack: ['a', 'c'], durationMs: 2 }
          ]],
          expected: {
            totalMs: 3,
            hotspots: [
              { fn: 'c', selfMs: 2, totalMs: 2, selfPct: 66.67 },
              { fn: 'b', selfMs: 1, totalMs: 1, selfPct: 33.33 },
              { fn: 'a', selfMs: 0, totalMs: 3, selfPct: 0 }
            ]
          }
        },
        {
          description: 'Ignores empty stack samples cleanly',
          input: [[{ stack: [], durationMs: 50 }]],
          expected: { totalMs: 0, hotspots: [] }
        }
      ]
    },
    {
      id: 'node-38',
      title: 'Old-Space Incremental GC Marking Budget Scheduler',
      tier: 'Tier 5: Diagnostics & Native Boundaries',
      difficulty: 'Expert',
      xp: 250,
      conceptExplanation: `
        <p>When Old Space fills up, running a monolithic Mark-Sweep-Compact cycle over a 1.5GB V8 heap would pause JavaScript for 400ms+ (freezing the entire Node.js server!). V8 Orinoco prevents this via <strong>Incremental &amp; Concurrent Marking</strong>.</p>
        <h4>Latency-Bounded Marking Slices</h4>
        <ul>
          <li>V8 breaks graph marking into small time-sliced steps bounded by <code>maxSliceMs</code>, fitting them inside Event Loop idle windows without violating tail-latency SLAs.</li>
          <li>Each idle window processes <code>Math.min(Math.floor(idleMs / unitCostMs), Math.floor(maxSliceMs / unitCostMs))</code> marking work units.</li>
          <li>If incremental marking cannot finish before the Old-Space allocation limit triggers at <code>oomAtWindow</code>, V8 is forced into an emergency Stop-The-World pause!</li>
        </ul>
      `,
      mendixRosetta: {
        title: 'Mendix Equivalent: JVM G1GC MaxGCPauseMillis vs Concurrent Marking',
        explanation: 'Tuning -XX:MaxGCPauseMillis on Mendix cloud nodes hints G1GC to slice collection increments inside latency budgets before falling back to a Full GC pause. V8 incremental marking enforces that same slice budget across Event Loop idle windows.'
      },
      interviewQuestion: {
        targetFirms: 'Google / Amazon / Coinbase',
        question: 'How does V8 Orinoco perform Major GC without freezing a Node.js server for hundreds of milliseconds, and what causes a dreaded Stop-The-World fallback?',
        whatInterviewerExpects: 'Incremental marking slices + parallel background marking threads + lazy sweeping vs allocation rate exceeding marking speed forcing synchronous compaction/OOM.',
        trapToAvoid: 'Assuming V8 Major GC is always completely pause-free—mutator write-barriers and final root/stack remarking still pause briefly, and excessive allocation rate forces Stop-The-World fallback.',
        modelAnswer: 'V8 splits Old-Space collection into <strong>Concurrent Marking</strong> (background helper threads tracing reachable graphs while JS executes using write-barriers), <strong>Incremental Marking</strong> (small main-thread slices bounded to a few milliseconds), and <strong>Concurrent/Lazy Sweeping</strong>. However, if user code allocates Old-Space objects faster than incremental marking can trace the heap before hitting <code>--max-old-space-size</code>, V8 must halt JS execution for a synchronous Stop-The-World Mark-Compact pause (or abort with <code>ERR_HEAP_OUT_OF_MEMORY</code>).'
      },
      problemStatement: `
        <p>Implement <code>calculateGcPauseBudget(windows, totalWorkUnits, unitCostMs, maxSliceMs, oomWindowIdx)</code> to schedule incremental GC marking slices.</p>
        <ul>
          <li><code>windows</code>: array of <code>{ id: string, idleMs: number }</code> representing upcoming Event Loop idle slots.</li>
          <li>Iterate windows up to index <code>Math.min(windows.length - 1, oomWindowIdx)</code> while <code>remainingWork &gt; 0</code>:
            <ul>
              <li><code>capUnits = Math.floor(Math.min(w.idleMs, maxSliceMs) / unitCostMs)</code>.</li>
              <li><code>doneUnits = Math.min(remainingWork, capUnits)</code>; <code>pauseMs = doneUnits * unitCostMs</code>.</li>
              <li>If <code>doneUnits &gt; 0</code>, push <code>{ windowId: w.id, unitsMarked: doneUnits, pauseMs }</code> to <code>slices</code> and decrement <code>remainingWork</code>.</li>
              <li>Update <code>maxPauseMs</code>. If <code>remainingWork === 0</code>, record <code>finishedAtWindow = w.id</code> and stop.</li>
            </ul>
          </li>
          <li>Return <code>{ completed: remainingWork === 0, finishedAtWindow, remainingWork, maxPauseMs, slices }</code>.</li>
        </ul>
        <pre><code>calculateGcPauseBudget(
  [{ id: 'w1', idleMs: 12 }, { id: 'w2', idleMs: 4 }, { id: 'w3', idleMs: 10 }],
  7, 2, 6, 2
)
// w1 caps at 6ms (3 units), w2 caps at 4ms (2 units), w3 caps at 6ms (2 left -> 4ms)
// => completed: true, finishedAtWindow: 'w3', maxPauseMs: 6</code></pre>
      `,
      functionName: 'calculateGcPauseBudget',
      starterCode: `/**
 * Schedules V8 incremental GC marking slices within per-window idle & maxSliceMs bounds.
 * @param {Array<{id: string, idleMs: number}>} windows
 * @param {number} totalWorkUnits
 * @param {number} unitCostMs
 * @param {number} maxSliceMs
 * @param {number} oomWindowIdx
 * @returns {{completed: boolean, finishedAtWindow: string|null, remainingWork: number, maxPauseMs: number, slices: Array<{windowId: string, unitsMarked: number, pauseMs: number}>}}
 */
function calculateGcPauseBudget(windows, totalWorkUnits, unitCostMs, maxSliceMs, oomWindowIdx) {
  // Implement
}`,
      referenceSolution: `function calculateGcPauseBudget(windows, totalWorkUnits, unitCostMs, maxSliceMs, oomWindowIdx) {
  let remainingWork = totalWorkUnits;
  let maxPauseMs = 0;
  let finishedAtWindow = null;
  const slices = [];

  if (remainingWork <= 0) {
    return { completed: true, finishedAtWindow: null, remainingWork: 0, maxPauseMs: 0, slices: [] };
  }

  const limitIdx = Math.min(windows.length - 1, oomWindowIdx);
  for (let i = 0; i <= limitIdx && remainingWork > 0; i++) {
    const w = windows[i];
    const allowedMs = Math.min(w.idleMs, maxSliceMs);
    const capUnits = Math.floor(allowedMs / unitCostMs);
    const doneUnits = Math.min(remainingWork, capUnits);

    if (doneUnits > 0) {
      const pauseMs = doneUnits * unitCostMs;
      slices.push({ windowId: w.id, unitsMarked: doneUnits, pauseMs });
      if (pauseMs > maxPauseMs) maxPauseMs = pauseMs;
      remainingWork -= doneUnits;
      if (remainingWork === 0) {
        finishedAtWindow = w.id;
      }
    }
  }

  return {
    completed: remainingWork === 0,
    finishedAtWindow,
    remainingWork,
    maxPauseMs,
    slices
  };
}`,
      hints: [
        'For each window, cap usable time via `Math.min(w.idleMs, maxSliceMs)` and floor-divide by `unitCostMs`.',
        'Stop inspecting windows strictly after `oomWindowIdx` so remaining work reports `completed: false` when allocation pressure outpaces incremental slices.'
      ],
      tests: [
        {
          description: 'Completes marking within maxSliceMs budget across three idle windows',
          input: [[{ id: 'w1', idleMs: 12 }, { id: 'w2', idleMs: 4 }, { id: 'w3', idleMs: 10 }], 7, 2, 6, 2],
          expected: {
            completed: true,
            finishedAtWindow: 'w3',
            remainingWork: 0,
            maxPauseMs: 6,
            slices: [
              { windowId: 'w1', unitsMarked: 3, pauseMs: 6 },
              { windowId: 'w2', unitsMarked: 2, pauseMs: 4 },
              { windowId: 'w3', unitsMarked: 2, pauseMs: 4 }
            ]
          }
        },
        {
          description: 'Reports incomplete incremental cycle when oomWindowIdx arrives first',
          input: [[{ id: 'w1', idleMs: 5 }, { id: 'w2', idleMs: 5 }, { id: 'w3', idleMs: 50 }], 10, 2, 6, 1],
          expected: {
            completed: false,
            finishedAtWindow: null,
            remainingWork: 6,
            maxPauseMs: 4,
            slices: [
              { windowId: 'w1', unitsMarked: 2, pauseMs: 4 },
              { windowId: 'w2', unitsMarked: 2, pauseMs: 4 }
            ]
          }
        },
        {
          description: 'Skips tiny windows smaller than unitCostMs cleanly',
          input: [[{ id: 'tiny', idleMs: 1 }, { id: 'good', idleMs: 6 }], 2, 3, 6, 5],
          expected: {
            completed: true,
            finishedAtWindow: 'good',
            remainingWork: 0,
            maxPauseMs: 6,
            slices: [{ windowId: 'good', unitsMarked: 2, pauseMs: 6 }]
          }
        }
      ]
    },
    {
      id: 'node-39',
      title: 'Memory-Safe Binary TLV Bounds & Overflow Guard',
      tier: 'Tier 5: Diagnostics & Native Boundaries',
      difficulty: 'Expert',
      xp: 250,
      conceptExplanation: `
        <p>In JavaScript, bit-shifting a byte &ge; 128 left by 24 bits (<code>0x80 &lt;&lt; 24</code>) evaluates to a <strong>negative 32-bit signed integer</strong> (<code>-2147483648</code>)! In binary network parsers, negative lengths or unchecked 4GB <code>uint32</code> headers trigger catastrophic Buffer allocations, <code>ERR_OUT_OF_RANGE</code> crashes, or DoS memory exhaustion.</p>
        <h4>Defensive Binary Parsing Rules</h4>
        <ul>
          <li>Always decode unsigned 32-bit big-endian lengths safely using unsigned arithmetic (<code>((b0 * 16777216) + ((b1 &lt;&lt; 16) | (b2 &lt;&lt; 8) | b3))</code> or <code>&gt;&gt;&gt; 0</code>) so MSB-set lengths never flip negative!</li>
          <li>Validate <code>length &lt;= maxPayloadLen</code> <strong>before</strong> slicing or allocating any buffer.</li>
          <li>Explicitly check header bounds (<code>offset + 5 &lt;= bytes.length</code>) and payload bounds (<code>offset + 5 + length &lt;= bytes.length</code>) to fail safely with deterministic reason codes.</li>
        </ul>
      `,
      mendixRosetta: {
        title: 'Mendix Equivalent: Max File Size & Import Schema Bounds Checks',
        explanation: 'Mendix HTTP endpoints enforce request payload caps at the reverse proxy/Jetty layer before deserialization. Low-level Node TCP/UDP binary parsers must enforce uint32 length bounds explicitly on raw byte headers to prevent allocation DoS attacks.'
      },
      interviewQuestion: {
        targetFirms: 'Cloudflare / Palo Alto Networks / Coinbase',
        question: 'Why does `(buf[0] << 24) | (buf[1] << 16) | (buf[2] << 8) | buf[3]` produce a bug in JavaScript binary parsers when `buf[0] >= 128`, and how do you protect against malicious packet length headers?',
        whatInterviewerExpects: 'JS bitwise operators cast operands to 32-bit SIGNED integers (so MSB=1 yields negative values), fixed via `>>> 0` or `DataView.getUint32` / `buf.readUInt32BE()`, plus pre-allocation cap checks against `maxPayloadLen`.',
        trapToAvoid: 'Checking only `if (len > maxLen)` without `>>> 0`—a malicious header `[0xFF, 0, 0, 10]` evaluates to `-16777206`, which passes `len > maxLen` as false and crashes `Buffer.alloc(len)`!',
        modelAnswer: 'JavaScript bitwise operators treat operands as <strong>signed</strong> 32-bit two’s-complement integers. If byte 0 has bit 7 set (<code>&gt;= 0x80</code>), <code>buf[0] &lt;&lt; 24</code> becomes negative—silently bypassing a naive <code>if (len &gt; maxPayloadLen)</code> security check! Always coerce to unsigned with <code>&gt;&gt;&gt; 0</code> (or use <code>readUInt32BE()</code>), verify <code>len &lt;= maxPayloadLen</code> BEFORE calling <code>Buffer.alloc()</code>, and confirm <code>offset + headerSize + len &lt;= packet.length</code> before slicing.'
      },
      problemStatement: `
        <p>Implement <code>enforceBufferBoundsGuard(packetBytes, maxPayloadLen)</code> to parse big-endian TLV frames <code>[type (1B), len (uint32 BE 4B), ...payload]</code> safely.</p>
        <ul>
          <li>Loop from <code>offset = 0</code> while <code>offset &lt; packetBytes.length</code>:
            <ol>
              <li>If <code>offset + 5 &gt; packetBytes.length</code>: stop and set <code>rejectedReason = 'ERR_TRUNCATED_HEADER'</code>.</li>
              <li>Read <code>type = packetBytes[offset]</code> and unsigned 32-bit length <code>len = (((b0 &lt;&lt; 24) | (b1 &lt;&lt; 16) | (b2 &lt;&lt; 8) | b3) &gt;&gt;&gt; 0)</code>.</li>
              <li>If <code>len &gt; maxPayloadLen</code>: stop and set <code>rejectedReason = 'ERR_BOUNDS_EXCEEDED'</code>.</li>
              <li>If <code>offset + 5 + len &gt; packetBytes.length</code>: stop and set <code>rejectedReason = 'ERR_TRUNCATED_PAYLOAD'</code>.</li>
              <li>Push <code>{ type, length: len, payload: packetBytes.slice(offset + 5, offset + 5 + len) }</code> to <code>validFrames</code> and advance <code>offset += 5 + len</code>.</li>
            </ol>
          </li>
          <li>Return <code>{ validFrames, rejectedReason, bytesRead: offset }</code> (<code>rejectedReason = null</code> if all frames clean).</li>
        </ul>
        <pre><code>enforceBufferBoundsGuard([1, 0, 0, 0, 2, 65, 66, 9, 0x80, 0, 0, 1], 1024)
// First frame ok; second frame uint32 length = 2147483649 > 1024 => ERR_BOUNDS_EXCEEDED!</code></pre>
      `,
      functionName: 'enforceBufferBoundsGuard',
      starterCode: `/**
 * Safely parses uint32 big-endian TLV frames while guarding against signed wrap and OOB attacks.
 * @param {number[]} packetBytes
 * @param {number} maxPayloadLen
 * @returns {{validFrames: Array<{type: number, length: number, payload: number[]}>, rejectedReason: string|null, bytesRead: number}}
 */
function enforceBufferBoundsGuard(packetBytes, maxPayloadLen) {
  // Implement
}`,
      referenceSolution: `function enforceBufferBoundsGuard(packetBytes, maxPayloadLen) {
  const validFrames = [];
  let offset = 0;
  let rejectedReason = null;

  while (offset < packetBytes.length) {
    if (offset + 5 > packetBytes.length) {
      rejectedReason = 'ERR_TRUNCATED_HEADER';
      break;
    }

    const type = packetBytes[offset] & 0xff;
    const len = (
      ((packetBytes[offset + 1] & 0xff) << 24) |
      ((packetBytes[offset + 2] & 0xff) << 16) |
      ((packetBytes[offset + 3] & 0xff) << 8) |
      (packetBytes[offset + 4] & 0xff)
    ) >>> 0;

    if (len > maxPayloadLen) {
      rejectedReason = 'ERR_BOUNDS_EXCEEDED';
      break;
    }

    if (offset + 5 + len > packetBytes.length) {
      rejectedReason = 'ERR_TRUNCATED_PAYLOAD';
      break;
    }

    validFrames.push({
      type,
      length: len,
      payload: packetBytes.slice(offset + 5, offset + 5 + len)
    });
    offset += 5 + len;
  }

  return {
    validFrames,
    rejectedReason,
    bytesRead: offset
  };
}`,
      hints: [
        'Use `>>> 0` on the combined 32-bit value so MSB-set lengths stay positive unsigned uint32 instead of negative signed numbers.',
        'Check `len > maxPayloadLen` BEFORE checking `offset + 5 + len > packetBytes.length` so maliciously huge lengths report ERR_BOUNDS_EXCEEDED.'
      ],
      tests: [
        {
          description: 'Blocks malicious MSB-set uint32 length with ERR_BOUNDS_EXCEEDED after parsing valid frame 1',
          input: [[1, 0, 0, 0, 2, 65, 66, 9, 0x80, 0, 0, 1], 1024],
          expected: {
            validFrames: [{ type: 1, length: 2, payload: [65, 66] }],
            rejectedReason: 'ERR_BOUNDS_EXCEEDED',
            bytesRead: 7
          }
        },
        {
          description: 'Detects truncated header and truncated payload safely',
          input: [[2, 0, 0, 0, 4, 10, 20], 1024],
          expected: { validFrames: [], rejectedReason: 'ERR_TRUNCATED_PAYLOAD', bytesRead: 0 }
        },
        {
          description: 'Parses multiple valid TLV frames cleanly with null rejectedReason',
          input: [[1, 0, 0, 0, 1, 99, 2, 0, 0, 0, 0], 64],
          expected: {
            validFrames: [
              { type: 1, length: 1, payload: [99] },
              { type: 2, length: 0, payload: [] }
            ],
            rejectedReason: null,
            bytesRead: 11
          }
        }
      ]
    },
    {
      id: 'node-40',
      title: 'N-API / C++ Boundary Crossing Batch Cost Optimizer',
      tier: 'Tier 5: Diagnostics & Native Boundaries',
      difficulty: 'Expert',
      xp: 250,
      conceptExplanation: `
        <p>Many developers assume rewriting a hot loop in a C++ N-API / Rust napi-rs native addon automatically speeds up Node.js. In practice, calling a fast C++ function 100,000 times inside a JS <code>for</code> loop is often <strong>slower</strong> than pure TurboFan JS due to <strong>FFI / N-API Boundary Crossing Overhead</strong>!</p>
        <h4>Why Crossing JS &harr; C++ Is Expensive</h4>
        <ul>
          <li>Every N-API crossing enters a <code>napi_handle_scope</code>, unwraps V8 JS types into C primitives, runs C++ logic, and allocates return JS wrappers.</li>
          <li><strong>The Batching Rule:</strong> Instead of crossing the boundary once per tick (<code>N</code> crossings), pack data into a contiguous <code>Float64Array</code> / <code>Buffer</code> and cross the N-API boundary once per batch of <code>maxBatchSize</code> items!</li>
        </ul>
      `,
      mendixRosetta: {
        title: 'Mendix Equivalent: Microflow Loop Calling Java Action vs Bulk List Java Action',
        explanation: 'Invoking a Mendix Java Action 5,000 times inside a Microflow loop pays 5,000 IMendixObject reflection/wrapping penalties; passing the whole List into ONE Java Action eliminates 4,999 bridge crossings. N-API TypedArray batching solves the identical boundary tax in Node.js.'
      },
      interviewQuestion: {
        targetFirms: 'Figma / Cloudflare / MongoDB',
        question: 'Why did calling your tiny C++ N-API helper inside a 1M-iteration JS loop run SLOWER than plain JavaScript, and how do you architect a native addon properly?',
        whatInterviewerExpects: 'N-API `napi_handle_scope` + V8 value marshaling overhead vs V8 TurboFan inlining; architectural fix via contiguous `TypedArray`/`Buffer` batching or keeping big loops inside C++/Rust/libuv workers.',
        trapToAvoid: 'Claiming C++ is always faster than V8—V8’s TurboFan JIT inlines pure JS functions cleanly, whereas N-API crosses an un-inlinable ABI boundary on every call.',
        modelAnswer: 'V8’s TurboFan JIT compiler aggressively optimizes and inlines tight pure-JS numeric loops. By contrast, calling a C++ N-API function prevents inlining and pays fixed ABI marshaling overhead per call (setting up <code>napi_handle_scope</code>, type-checking <code>napi_value</code> arguments, and unboxing handles). To make native addons (C++ / Rust <code>napi-rs</code>) faster than JS, move the iteration <em>inside</em> native code by packing inputs into a contiguous <code>Buffer</code> or <code>Float64Array</code> and crossing the N-API boundary once per large batch (or asynchronously on a Libuv worker).'
      },
      problemStatement: `
        <p>Implement <code>marshalNapiBridgeCost(itemCount, workPerItemNs, ffiCrossingCostNs, batchSetupNs, maxBatchSize)</code> to evaluate per-item vs batched TypedArray FFI cost.</p>
        <ul>
          <li><code>perItemTotalNs = itemCount * (workPerItemNs + ffiCrossingCostNs)</code>.</li>
          <li><code>batches = itemCount === 0 ? 0 : Math.ceil(itemCount / maxBatchSize)</code>.</li>
          <li><code>batchedTotalNs = batches * (ffiCrossingCostNs + batchSetupNs) + itemCount * workPerItemNs</code>.</li>
          <li><code>speedupFactor = batchedTotalNs &gt; 0 ? Math.round((perItemTotalNs / batchedTotalNs) * 100) / 100 : 1</code>.</li>
          <li><code>recommendation = batchedTotalNs &lt; perItemTotalNs ? 'BATCH_TYPED_ARRAY' : 'PER_ITEM_FFI'</code>.</li>
          <li>Return <code>{ perItemTotalNs, batchedTotalNs, batches, speedupFactor, recommendation }</code>.</li>
        </ul>
        <pre><code>marshalNapiBridgeCost(1000, 10, 50, 200, 250)
// perItem: 1000 * 60 = 60000ns
// batched: 4 * 250 + 1000 * 10 = 11000ns => speedupFactor: 5.45, BATCH_TYPED_ARRAY</code></pre>
      `,
      functionName: 'marshalNapiBridgeCost',
      starterCode: `/**
 * Compares per-item N-API FFI crossing cost vs contiguous TypedArray batched crossing cost.
 * @param {number} itemCount
 * @param {number} workPerItemNs
 * @param {number} ffiCrossingCostNs
 * @param {number} batchSetupNs
 * @param {number} maxBatchSize
 * @returns {{perItemTotalNs: number, batchedTotalNs: number, batches: number, speedupFactor: number, recommendation: string}}
 */
function marshalNapiBridgeCost(itemCount, workPerItemNs, ffiCrossingCostNs, batchSetupNs, maxBatchSize) {
  // Implement
}`,
      referenceSolution: `function marshalNapiBridgeCost(itemCount, workPerItemNs, ffiCrossingCostNs, batchSetupNs, maxBatchSize) {
  if (itemCount <= 0) {
    return {
      perItemTotalNs: 0,
      batchedTotalNs: 0,
      batches: 0,
      speedupFactor: 1,
      recommendation: 'PER_ITEM_FFI'
    };
  }

  const perItemTotalNs = itemCount * (workPerItemNs + ffiCrossingCostNs);
  const batches = Math.ceil(itemCount / Math.max(1, maxBatchSize));
  const batchedTotalNs = batches * (ffiCrossingCostNs + batchSetupNs) + itemCount * workPerItemNs;
  const speedupFactor = batchedTotalNs > 0 ? Math.round((perItemTotalNs / batchedTotalNs) * 100) / 100 : 1;

  return {
    perItemTotalNs,
    batchedTotalNs,
    batches,
    speedupFactor,
    recommendation: batchedTotalNs < perItemTotalNs ? 'BATCH_TYPED_ARRAY' : 'PER_ITEM_FFI'
  };
}`,
      hints: [
        'Handle `itemCount <= 0` upfront returning `batches: 0` and `speedupFactor: 1`.',
        'Notice that per-item FFI pays `ffiCrossingCostNs` itemCount times, whereas batched mode pays `(ffiCrossingCostNs + batchSetupNs)` only `Math.ceil(itemCount / maxBatchSize)` times.'
      ],
      tests: [
        {
          description: 'Shows 5.45x speedup for TypedArray batching across 1000 small ticks',
          input: [1000, 10, 50, 200, 250],
          expected: { perItemTotalNs: 60000, batchedTotalNs: 11000, batches: 4, speedupFactor: 5.45, recommendation: 'BATCH_TYPED_ARRAY' }
        },
        {
          description: 'Selects PER_ITEM_FFI when batchSetupNs exceeds single-item crossing savings',
          input: [2, 100, 10, 500, 10],
          expected: { perItemTotalNs: 220, batchedTotalNs: 710, batches: 1, speedupFactor: 0.31, recommendation: 'PER_ITEM_FFI' }
        },
        {
          description: 'Handles zero items cleanly',
          input: [0, 10, 50, 100, 64],
          expected: { perItemTotalNs: 0, batchedTotalNs: 0, batches: 0, speedupFactor: 1, recommendation: 'PER_ITEM_FFI' }
        }
      ]
    },
    {
      id: 'node-41',
      title: 'OS File Descriptor (ulimit -n) & Socket Leak Auditor',
      tier: 'Tier 5: Diagnostics & Native Boundaries',
      difficulty: 'Expert',
      xp: 250,
      conceptExplanation: `
        <p>Every open file handle, TCP socket, pipe, or Watcher in Node.js consumes an integer OS <strong>File Descriptor (FD)</strong> constrained by <code>ulimit -n</code> (often just 1,024 or 4,096 per container). Missing a single <code>fh.close()</code> on an exception path leaks descriptors until Node fails fatally with <code>EMFILE: too many open files</code>!</p>
        <h4>Common Node.js FD Leak Vectors</h4>
        <ul>
          <li>Opening <code>fsPromises.open()</code> without <code>try { ... } finally { await fh.close(); }</code> (or ES2024 <code>using</code> explicit resource management).</li>
          <li>Calling <code>fs.createReadStream()</code> and abandoning it before reading without calling <code>.destroy()</code>.</li>
          <li><strong>Double-Close Hazard:</strong> Calling <code>close(fd)</code> twice after the OS reuses that FD number for a new socket silently kills another request's live connection!</li>
        </ul>
      `,
      mendixRosetta: {
        title: 'Mendix Equivalent: Unclosed JDBC / InputStream Handles in Java Actions',
        explanation: 'Forgetting try-with-resources around InputStreams or database Connections in custom Mendix Java Actions exhausts container sockets and connection pools identically to unclosed fsPromises.open() handles triggering EMFILE in Node.js.'
      },
      interviewQuestion: {
        targetFirms: 'Amazon / Datadog / Cloudflare',
        question: 'Your Node.js service works fine locally, then starts throwing `EMFILE: too many open files` after 4 hours in production. How do you diagnose and eliminate the leak?',
        whatInterviewerExpects: 'Inspecting `/proc/<pid>/fd` or `lsof -p <pid>`, auditing `fs.open` / HTTP Keep-Alive agents / `.pipe()` without `pipeline()`, and enforcing `try/finally` `fh.close()` + `stream.pipeline()`.',
        trapToAvoid: 'Just bumping `ulimit -n` to 1,000,000 as a permanent fix—that only delays an unbounded leak!',
        modelAnswer: 'Raising <code>ulimit -n</code> only buys time if descriptors are leaking. First, run <code>lsof -p &lt;pid&gt;</code> (or check <code>/proc/&lt;pid&gt;/fd</code> and <code>process.getActiveResourcesInfo()</code>) to see whether leaked FDs are sockets (<code>CLOSE_WAIT</code>) or regular files. Regular file leaks usually stem from <code>fs.promises.open</code> without <code>try/finally { await handle.close(); }</code> or raw <code>.pipe()</code> chains missing <code>.destroy()</code> on error—replace them with <code>stream.pipeline()</code>. Socket leaks come from unpooled outbound <code>http.Agent</code> instances or missing timeouts on upstream connections.'
      },
      problemStatement: `
        <p>Implement <code>trackFileDescriptorLeaks(events, ulimitMax)</code> to audit FD lifecycles.</p>
        <ul>
          <li><code>events</code>: array of <code>{ op: 'open' | 'close', fd: number, handler: string }</code>.</li>
          <li>Maintain <code>openMap</code> (<code>fd &rarr; handler</code>).</li>
          <li>On <code>'open'</code>: if <code>openMap.has(fd)</code> OR <code>openMap.size &gt;= ulimitMax</code>, increment <code>emfileCount</code> (when size &gt;= ulimitMax and not already open) and skip opening; otherwise record <code>openMap.set(fd, handler)</code> and update <code>peakOpen</code>.</li>
          <li>On <code>'close'</code>: if <code>openMap.has(fd)</code>, delete <code>fd</code>; else increment <code>doubleCloses</code>.</li>
          <li>Return <code>{ leakedFds, doubleCloses, emfileCount, peakOpen }</code> where <code>leakedFds</code> is sorted ascending by <code>fd</code> containing <code>{ fd, handler }</code>.</li>
        </ul>
        <pre><code>trackFileDescriptorLeaks([
  { op: 'open', fd: 10, handler: 'upload' },
  { op: 'open', fd: 11, handler: 'export' },
  { op: 'close', fd: 10, handler: 'upload' },
  { op: 'close', fd: 10, handler: 'upload' }
], 2)
// => { leakedFds: [{ fd: 11, handler: 'export' }], doubleCloses: 1, emfileCount: 0, peakOpen: 2 }</code></pre>
      `,
      functionName: 'trackFileDescriptorLeaks',
      starterCode: `/**
 * Audits open/close file descriptor events for leaks, double-closes, and EMFILE saturation.
 * @param {Array<{op: 'open'|'close', fd: number, handler: string}>} events
 * @param {number} ulimitMax
 * @returns {{leakedFds: Array<{fd: number, handler: string}>, doubleCloses: number, emfileCount: number, peakOpen: number}}
 */
function trackFileDescriptorLeaks(events, ulimitMax) {
  // Implement
}`,
      referenceSolution: `function trackFileDescriptorLeaks(events, ulimitMax) {
  const openMap = new Map();
  let doubleCloses = 0;
  let emfileCount = 0;
  let peakOpen = 0;

  for (let i = 0; i < events.length; i++) {
    const ev = events[i];
    if (ev.op === 'open') {
      if (openMap.size >= ulimitMax && !openMap.has(ev.fd)) {
        emfileCount++;
        continue;
      }
      if (!openMap.has(ev.fd)) {
        openMap.set(ev.fd, ev.handler);
        if (openMap.size > peakOpen) peakOpen = openMap.size;
      }
    } else if (ev.op === 'close') {
      if (openMap.has(ev.fd)) {
        openMap.delete(ev.fd);
      } else {
        doubleCloses++;
      }
    }
  }

  const leakedFds = Array.from(openMap.entries())
    .sort((a, b) => a[0] - b[0])
    .map(([fd, handler]) => ({ fd, handler }));

  return { leakedFds, doubleCloses, emfileCount, peakOpen };
}`,
      hints: [
        'Check `openMap.size >= ulimitMax` before accepting a new `open` event to detect EMFILE failures.',
        'Sort remaining `openMap` entries by numeric `fd` ascending before building `leakedFds`.'
      ],
      tests: [
        {
          description: 'Flags unclosed fd 11 and catches redundant double-close on fd 10',
          input: [[
            { op: 'open', fd: 10, handler: 'upload' },
            { op: 'open', fd: 11, handler: 'export' },
            { op: 'close', fd: 10, handler: 'upload' },
            { op: 'close', fd: 10, handler: 'upload' }
          ], 2],
          expected: { leakedFds: [{ fd: 11, handler: 'export' }], doubleCloses: 1, emfileCount: 0, peakOpen: 2 }
        },
        {
          description: 'Rejects new open calls with emfileCount when ulimitMax is exhausted',
          input: [[
            { op: 'open', fd: 5, handler: 'a' },
            { op: 'open', fd: 6, handler: 'b' },
            { op: 'open', fd: 7, handler: 'c' }
          ], 2],
          expected: {
            leakedFds: [{ fd: 5, handler: 'a' }, { fd: 6, handler: 'b' }],
            doubleCloses: 0,
            emfileCount: 1,
            peakOpen: 2
          }
        },
        {
          description: 'Reports zero leaks when every opened descriptor closes cleanly',
          input: [[
            { op: 'open', fd: 3, handler: 'wal' },
            { op: 'close', fd: 3, handler: 'wal' }
          ], 4],
          expected: { leakedFds: [], doubleCloses: 0, emfileCount: 0, peakOpen: 1 }
        }
      ]
    },
    {
      id: 'node-42',
      title: 'Stale-While-Revalidate DNS Cache (Libuv Pool Bypass)',
      tier: 'Tier 5: Diagnostics & Native Boundaries',
      difficulty: 'Expert',
      xp: 250,
      conceptExplanation: `
        <p>Unlike Python or Go, <strong>Node.js has NO built-in user-space DNS cache!</strong> Every single <code>fetch()</code>, <code>axios.get()</code>, or <code>http.request()</code> invokes <code>dns.lookup()</code> (which occupies one of Libuv's 4 threadpool threads via POSIX <code>getaddrinfo</code>)—meaning 1,000 req/s to a downstream API triggers 1,000 blocking OS DNS lookups per second!</p>
        <h4>Stale-While-Revalidate (SWR) Custom DNS Resolver</h4>
        <ul>
          <li>A custom <code>lookup</code> cache (like <code>cacheable-lookup</code>) stores <code>{ ip, expiresAt, staleUntil }</code>.</li>
          <li><strong>HIT (<code>atMs &lt; expiresAt</code>):</strong> Returns cached IP in <code>0.001ms</code> with zero Libuv threadpool usage!</li>
          <li><strong>STALE (<code>expiresAt &lt;= atMs &lt; staleUntil</code>):</strong> Immediately serves the stale IP (zero latency spike!) while triggering 1 background refresh to update the IP for the next caller.</li>
          <li><strong>MISS (<code>not cached || atMs &gt;= staleUntil</code>):</strong> Falls back to blocking Libuv resolution and repopulates the cache.</li>
        </ul>
      `,
      mendixRosetta: {
        title: 'Mendix Equivalent: JVM InetAddress DNS Cache (`networkaddress.cache.ttl`)',
        explanation: 'The JVM caches resolved DNS hostnames globally inside InetAddress by default (sometimes even too aggressively!). Node.js skips DNS caching completely, requiring engineers to plug in an SWR DNS cache on HTTP Agents to protect the 4-thread Libuv pool.'
      },
      interviewQuestion: {
        targetFirms: 'Stripe / Uber / Shopify',
        question: 'Why does making 2,000 outbound HTTP `fetch()` calls/sec to `api.partner.com` in Node.js saturate `UV_THREADPOOL_SIZE` even though TCP sockets are non-blocking?',
        whatInterviewerExpects: 'Node has no built-in DNS cache; `http/fetch` calls `dns.lookup()` (blocking POSIX `getaddrinfo` on the 4-thread Libuv pool), solved via SWR DNS cache or `dns.resolve4()` / HTTP keep-alive connection pooling.',
        trapToAvoid: 'Saying Node.js caches DNS automatically for 5 minutes—it does NOT cache DNS at all by default!',
        modelAnswer: 'Every new outbound TCP connection in Node.js resolves its hostname via <code>dns.lookup()</code>, which wraps synchronous OS <code>getaddrinfo()</code> inside Libuv’s 4-thread pool—and Node performs <strong>zero</strong> DNS caching out of the box. Under high outbound traffic (or connection churn without HTTP Keep-Alive), thousands of <code>getaddrinfo</code> calls saturate those 4 threads and stall <code>fs</code> and <code>crypto</code> too. Production fixes combine persistent HTTP Keep-Alive pooling (<code>undici</code>) with an in-memory <strong>Stale-While-Revalidate DNS cache</strong> (or <code>c-ares</code> async <code>dns.resolve4</code>).'
      },
      problemStatement: `
        <p>Implement <code>simulateDnsCacheWithTtl(queries, ttlMs, staleGraceMs)</code> implementing Stale-While-Revalidate DNS caching.</p>
        <ul>
          <li><code>queries</code>: array of <code>{ host: string, atMs: number, resolvedIp: string }</code> in chronological order.</li>
          <li>Cache entry structure: <code>{ ip, expiresAt, staleUntil }</code>.</li>
          <li>On each query:
            <ul>
              <li><strong>HIT</strong> (<code>entry &amp;&amp; atMs &lt; entry.expiresAt</code>): serve <code>entry.ip</code>, <code>status = 'HIT'</code>, <code>cacheHits++</code> (0 threadpool calls).</li>
              <li><strong>STALE</strong> (<code>entry &amp;&amp; atMs &gt;= entry.expiresAt &amp;&amp; atMs &lt; entry.staleUntil</code>): serve <code>entry.ip</code> immediately (<code>status = 'STALE'</code>, <code>staleHits++</code>), AND trigger background refresh (<code>threadpoolCalls++</code>) updating entry to <code>{ ip: q.resolvedIp, expiresAt: atMs + ttlMs, staleUntil: atMs + ttlMs + staleGraceMs }</code>.</li>
              <li><strong>MISS</strong> (otherwise): trigger lookup (<code>threadpoolCalls++</code>, <code>misses++</code>), store new entry, and serve <code>q.resolvedIp</code> (<code>status = 'MISS'</code>).</li>
            </ul>
          </li>
          <li>Return <code>{ results: Array&lt;{ host, atMs, status, ip }&gt;, threadpoolCalls, cacheHits, staleHits, misses }</code>.</li>
        </ul>
        <pre><code>simulateDnsCacheWithTtl([
  { host: 'db.local', atMs: 0, resolvedIp: '10.0.0.1' },
  { host: 'db.local', atMs: 50, resolvedIp: '10.0.0.2' },
  { host: 'db.local', atMs: 120, resolvedIp: '10.0.0.2' },
  { host: 'db.local', atMs: 130, resolvedIp: '10.0.0.3' }
], 100, 50)
// t=0 MISS->10.0.0.1; t=50 HIT->10.0.0.1; t=120 STALE->10.0.0.1 (bg refresh 10.0.0.2); t=130 HIT->10.0.0.2</code></pre>
      `,
      functionName: 'simulateDnsCacheWithTtl',
      starterCode: `/**
 * Simulates an SWR DNS cache reducing Libuv dns.lookup() threadpool contention.
 * @param {Array<{host: string, atMs: number, resolvedIp: string}>} queries
 * @param {number} ttlMs
 * @param {number} staleGraceMs
 * @returns {{results: Array<{host: string, atMs: number, status: string, ip: string}>, threadpoolCalls: number, cacheHits: number, staleHits: number, misses: number}}
 */
function simulateDnsCacheWithTtl(queries, ttlMs, staleGraceMs) {
  // Implement
}`,
      referenceSolution: `function simulateDnsCacheWithTtl(queries, ttlMs, staleGraceMs) {
  const cache = {};
  const results = [];
  let threadpoolCalls = 0;
  let cacheHits = 0;
  let staleHits = 0;
  let misses = 0;

  for (let i = 0; i < queries.length; i++) {
    const q = queries[i];
    const entry = cache[q.host];

    if (entry && q.atMs < entry.expiresAt) {
      cacheHits++;
      results.push({ host: q.host, atMs: q.atMs, status: 'HIT', ip: entry.ip });
    } else if (entry && q.atMs < entry.staleUntil) {
      staleHits++;
      threadpoolCalls++;
      results.push({ host: q.host, atMs: q.atMs, status: 'STALE', ip: entry.ip });
      cache[q.host] = {
        ip: q.resolvedIp,
        expiresAt: q.atMs + ttlMs,
        staleUntil: q.atMs + ttlMs + staleGraceMs
      };
    } else {
      misses++;
      threadpoolCalls++;
      cache[q.host] = {
        ip: q.resolvedIp,
        expiresAt: q.atMs + ttlMs,
        staleUntil: q.atMs + ttlMs + staleGraceMs
      };
      results.push({ host: q.host, atMs: q.atMs, status: 'MISS', ip: q.resolvedIp });
    }
  }

  return { results, threadpoolCalls, cacheHits, staleHits, misses };
}`,
      hints: [
        'During a STALE hit, push the EXISTING `entry.ip` to results BEFORE overwriting `cache[q.host]` with the background-refreshed `q.resolvedIp`.',
        'Test boundary ordering carefully: `< expiresAt` -> HIT, `< staleUntil` -> STALE, otherwise -> MISS.'
      ],
      tests: [
        {
          description: 'Serves HIT cleanly, returns stale IP immediately during SWR window, then serves refreshed IP',
          input: [[
            { host: 'db.local', atMs: 0, resolvedIp: '10.0.0.1' },
            { host: 'db.local', atMs: 50, resolvedIp: '10.0.0.2' },
            { host: 'db.local', atMs: 120, resolvedIp: '10.0.0.2' },
            { host: 'db.local', atMs: 130, resolvedIp: '10.0.0.3' }
          ], 100, 50],
          expected: {
            results: [
              { host: 'db.local', atMs: 0, status: 'MISS', ip: '10.0.0.1' },
              { host: 'db.local', atMs: 50, status: 'HIT', ip: '10.0.0.1' },
              { host: 'db.local', atMs: 120, status: 'STALE', ip: '10.0.0.1' },
              { host: 'db.local', atMs: 130, status: 'HIT', ip: '10.0.0.2' }
            ],
            threadpoolCalls: 2,
            cacheHits: 2,
            staleHits: 1,
            misses: 1
          }
        },
        {
          description: 'Forces synchronous MISS after passing staleUntil deadline',
          input: [[
            { host: 'api.x', atMs: 0, resolvedIp: '1.1.1.1' },
            { host: 'api.x', atMs: 200, resolvedIp: '2.2.2.2' }
          ], 100, 50],
          expected: {
            results: [
              { host: 'api.x', atMs: 0, status: 'MISS', ip: '1.1.1.1' },
              { host: 'api.x', atMs: 200, status: 'MISS', ip: '2.2.2.2' }
            ],
            threadpoolCalls: 2,
            cacheHits: 0,
            staleHits: 0,
            misses: 2
          }
        },
        {
          description: 'Handles empty queries cleanly',
          input: [[], 100, 50],
          expected: { results: [], threadpoolCalls: 0, cacheHits: 0, staleHits: 0, misses: 0 }
        }
      ]
    },
    {
      id: 'node-43',
      title: 'V8 Zero-Cost Async Stack Trace Reconstruction',
      tier: 'Tier 5: Diagnostics & Native Boundaries',
      difficulty: 'Expert',
      xp: 250,
      conceptExplanation: `
        <p>In old callback/Promise code, throwing inside a resumed <code>.then()</code> lost all stack frames of who initiated the operation because the synchronous stack had already unwound! V8 solved this with <strong>Zero-Cost Async Stack Traces</strong> (enabled by default in modern Node.js).</p>
        <h4>How V8 Walks <code>await</code> Parent Links</h4>
        <ul>
          <li>When an <code>async</code> function suspends at <code>await</code>, its suspended coroutine frame remains in heap inside the awaited <code>Promise</code> reaction object.</li>
          <li>On exception capture, V8 walks backwards along those suspended promise reaction links (<code>awaitedById</code>) without paying allocation overhead on the happy path—labeling crossed async boundaries as <code>at async fn (file:line)</code>!</li>
        </ul>
      `,
      mendixRosetta: {
        title: 'Mendix Equivalent: Microflow Call Stack Trace vs Async Task Queue Origin',
        explanation: 'When a Mendix Task Queue job fails, logs only show the background worker stack unless you pass correlation metadata from the originating Microflow. V8 automatically links suspended async frames via Promise reaction pointers to reconstruct the causal caller chain.'
      },
      interviewQuestion: {
        targetFirms: 'Google / Vercel / Amazon',
        question: 'How does V8 capture Async Stack Traces (`at async ...`) with near-zero runtime overhead, and why does `return promiseFn()` instead of `return await promiseFn()` drop a frame from the async stack trace?',
        whatInterviewerExpects: 'Walking live Promise reaction chain on Error.captureStackTrace instead of recording stacks on every async call; returning a raw Promise exits the current async frame so it is no longer suspended on the reaction chain!',
        trapToAvoid: 'Saying async stack traces save a snapshot of `new Error().stack` on every `await`—that would destroy performance; V8 walks live suspended frames lazily ONLY when an Error is constructed.',
        modelAnswer: 'V8 implements zero-cost async stack traces by walking the chain of suspended <code>async</code> function frames already referenced through Promise reaction records—doing <strong>zero extra work</strong> unless an <code>Error</code> is actually instantiated. Crucially, if an outer <code>async</code> function writes <code>return fetchOrder()</code> instead of <code>return await fetchOrder()</code>, that outer function exits immediately rather than suspending on a Promise reaction, vanishing from the async stack trace if <code>fetchOrder()</code> later rejects!'
      },
      problemStatement: `
        <p>Implement <code>reconstructAsyncStackTrace(frames, leafId)</code> to reconstruct causal async stack traces from suspended frame links.</p>
        <ul>
          <li><code>frames</code>: array of <code>{ id: string, fn: string, file: string, line: number, isAsyncBoundary: boolean, awaitedById: string | null }</code>.</li>
          <li>Starting at <code>leafId</code>, walk <code>awaitedById</code> parent pointers up to root (stopping cleanly if an ID is missing or already visited to prevent cycles).</li>
          <li>Format each frame as <code>"at " + (frame.isAsyncBoundary ? "async " : "") + frame.fn + " (" + frame.file + ":" + frame.line + ")"</code>.</li>
          <li>Count <code>asyncHopCount</code> (number of frames traversed with <code>isAsyncBoundary === true</code>).</li>
          <li>Return <code>{ traceLines, asyncHopCount, depth: traceLines.length }</code>.</li>
        </ul>
        <pre><code>reconstructAsyncStackTrace([
  { id: 'f1', fn: 'handleOrder', file: 'api.js', line: 12, isAsyncBoundary: true, awaitedById: null },
  { id: 'f2', fn: 'queryDb', file: 'db.js', line: 45, isAsyncBoundary: false, awaitedById: 'f1' }
], 'f2')
// => { traceLines: ['at queryDb (db.js:45)', 'at async handleOrder (api.js:12)'], asyncHopCount: 1, depth: 2 }</code></pre>
      `,
      functionName: 'reconstructAsyncStackTrace',
      starterCode: `/**
 * Reconstructs causal async stack traces along V8 suspended await chains.
 * @param {Array<{id: string, fn: string, file: string, line: number, isAsyncBoundary: boolean, awaitedById: string|null}>} frames
 * @param {string} leafId
 * @returns {{traceLines: string[], asyncHopCount: number, depth: number}}
 */
function reconstructAsyncStackTrace(frames, leafId) {
  // Implement
}`,
      referenceSolution: `function reconstructAsyncStackTrace(frames, leafId) {
  const map = {};
  for (let i = 0; i < frames.length; i++) {
    map[frames[i].id] = frames[i];
  }

  const traceLines = [];
  const visited = new Set();
  let asyncHopCount = 0;
  let currId = leafId;

  while (currId && map[currId] && !visited.has(currId)) {
    visited.add(currId);
    const f = map[currId];
    if (f.isAsyncBoundary) asyncHopCount++;
    const prefix = f.isAsyncBoundary ? 'at async ' : 'at ';
    traceLines.push(prefix + f.fn + ' (' + f.file + ':' + f.line + ')');
    currId = f.awaitedById;
  }

  return {
    traceLines,
    asyncHopCount,
    depth: traceLines.length
  };
}`,
      hints: [
        'Index `frames` by `id` into a lookup map first for O(1) parent traversal.',
        'Maintain a `visited` Set so malformed cyclic links terminate safely without infinite looping.'
      ],
      tests: [
        {
          description: 'Walks synchronous leaf through async boundary callers cleanly',
          input: [[
            { id: 'f1', fn: 'handleOrder', file: 'api.js', line: 12, isAsyncBoundary: true, awaitedById: null },
            { id: 'f2', fn: 'queryDb', file: 'db.js', line: 45, isAsyncBoundary: false, awaitedById: 'f1' }
          ], 'f2'],
          expected: {
            traceLines: ['at queryDb (db.js:45)', 'at async handleOrder (api.js:12)'],
            asyncHopCount: 1,
            depth: 2
          }
        },
        {
          description: 'Traverses multi-hop async chain and prevents cycle loops',
          input: [[
            { id: 'a', fn: 'router', file: 'app.js', line: 5, isAsyncBoundary: true, awaitedById: 'b' },
            { id: 'b', fn: 'auth', file: 'mw.js', line: 19, isAsyncBoundary: true, awaitedById: 'a' },
            { id: 'c', fn: 'verify', file: 'jwt.js', line: 88, isAsyncBoundary: false, awaitedById: 'b' }
          ], 'c'],
          expected: {
            traceLines: ['at verify (jwt.js:88)', 'at async auth (mw.js:19)', 'at async router (app.js:5)'],
            asyncHopCount: 2,
            depth: 3
          }
        },
        {
          description: 'Returns empty trace for unknown leafId',
          input: [[], 'missing'],
          expected: { traceLines: [], asyncHopCount: 0, depth: 0 }
        }
      ]
    },

    // =========================================================================
    // TIER 6: Production Resilience & NexusTrade Ingestion (Units 44–50)
    // =========================================================================
    {
      id: 'node-44',
      title: 'Adaptive Circuit Breaker (CLOSED / OPEN / HALF_OPEN)',
      tier: 'Tier 6: NexusTrade Production Systems',
      difficulty: 'Expert',
      xp: 300,
      conceptExplanation: `
        <p>When a downstream exchange or PostgreSQL shard stalls for 5 seconds per request, retrying endlessly piles up tens of thousands of pending Promises and sockets in Node's heap until the entire process collapses! A <strong>Circuit Breaker</strong> isolates downstream outages via fast-fail state transitions.</p>
        <h4>The Three Circuit States</h4>
        <ul>
          <li><strong><code>CLOSED</code>:</strong> Normal flow. Consecutive failures count up; hitting <code>failureThreshold</code> trips the breaker to <code>OPEN</code>.</li>
          <li><strong><code>OPEN</code>:</strong> Every request fails fast immediately in <code>0.01ms</code> without touching the network until <code>openTimeoutMs</code> elapses.</li>
          <li><strong><code>HALF_OPEN</code>:</strong> Once cooldown expires, allow limited test probes through; <code>halfOpenSuccessTarget</code> consecutive successes close the circuit, while a single failure trips straight back to <code>OPEN</code>!</li>
        </ul>
      `,
      mendixRosetta: {
        title: 'Mendix Equivalent: Integration Retry Fallback vs Fail-Fast Circuit Breaker',
        explanation: 'A Mendix REST call with a 30s timeout ties up a JVM worker thread on every single user click during an outage. Wrapping outbound calls in a Circuit Breaker fast-fails within microseconds once failure thresholds trip, protecting Event Loop and socket capacity.'
      },
      interviewQuestion: {
        targetFirms: 'Netflix / Amazon / Razorpay',
        question: 'Walk through the exact state machine transitions of a Circuit Breaker and explain how Half-Open prevents a thundering herd during recovery.',
        whatInterviewerExpects: 'CLOSED -> OPEN -> HALF_OPEN state machine, fast-fail during OPEN cooldown, and bounded probe concurrency in HALF_OPEN so 10,000 waiting requests do not simultaneously slam a recovering service.',
        trapToAvoid: 'Letting ALL requests pass simultaneously as soon as `openTimeoutMs` expires—HALF_OPEN must gate to 1 or N test probes before closing.',
        modelAnswer: 'In <code>CLOSED</code>, the breaker tracks consecutive failures (or failure rate over a rolling window). Crossing the threshold trips it to <code>OPEN</code>, immediately rejecting calls without hitting the socket for <code>openTimeoutMs</code> so the downstream node can recover. Once the cooldown expires, the breaker enters <code>HALF_OPEN</code>, permitting only a small bounded number of probe requests (e.g., 1–3). If those probes succeed cleanly, it resets to <code>CLOSED</code>; if a probe fails, it trips directly back to <code>OPEN</code> for another cooldown period.'
      },
      problemStatement: `
        <p>Implement <code>evaluateCircuitBreaker(events, config)</code> to drive a deterministic circuit breaker state machine.</p>
        <ul>
          <li><code>config</code>: <code>{ failureThreshold: number, halfOpenSuccessTarget: number, openTimeoutMs: number }</code>.</li>
          <li><code>events</code>: chronological array of <code>{ atMs: number, outcome: 'success' | 'failure' }</code>.</li>
          <li>Start in <code>state = 'CLOSED'</code>, <code>consecutiveFailures = 0</code>, <code>halfOpenSuccesses = 0</code>, <code>openedAt = 0</code>, <code>executed = 0</code>, <code>rejected = 0</code>, <code>openTransitions = 0</code>.</li>
          <li>For each event:
            <ul>
              <li>If <code>state === 'OPEN'</code>: if <code>ev.atMs - openedAt &lt; config.openTimeoutMs</code>, increment <code>rejected</code> and continue! Otherwise transition to <code>state = 'HALF_OPEN'</code>, <code>halfOpenSuccesses = 0</code>, and execute this event as a probe.</li>
              <li>Increment <code>executed</code>.</li>
              <li>If <code>state === 'CLOSED'</code>: on <code>'success'</code> reset <code>consecutiveFailures = 0</code>; on <code>'failure'</code> increment <code>consecutiveFailures</code> and if <code>&gt;= config.failureThreshold</code>, set <code>state = 'OPEN'</code>, <code>openedAt = ev.atMs</code>, <code>openTransitions++</code>.</li>
              <li>Else if <code>state === 'HALF_OPEN'</code>: on <code>'failure'</code> set <code>state = 'OPEN'</code>, <code>openedAt = ev.atMs</code>, <code>openTransitions++</code>; on <code>'success'</code> increment <code>halfOpenSuccesses</code> and if <code>&gt;= config.halfOpenSuccessTarget</code>, set <code>state = 'CLOSED'</code>, <code>consecutiveFailures = 0</code>.</li>
            </ul>
          </li>
          <li>Return <code>{ finalState: state, executed, rejected, openTransitions }</code>.</li>
        </ul>
        <pre><code>evaluateCircuitBreaker([
  { atMs: 0, outcome: 'failure' },
  { atMs: 10, outcome: 'failure' },
  { atMs: 20, outcome: 'success' },
  { atMs: 110, outcome: 'success' }
], { failureThreshold: 2, halfOpenSuccessTarget: 1, openTimeoutMs: 100 })
// Trips at t=10, rejects t=20, recovers via HALF_OPEN probe at t=110 => finalState: 'CLOSED'</code></pre>
      `,
      functionName: 'evaluateCircuitBreaker',
      starterCode: `/**
 * Evaluates CLOSED -> OPEN -> HALF_OPEN circuit breaker transitions and fast-fail counts.
 * @param {Array<{atMs: number, outcome: 'success'|'failure'}>} events
 * @param {{failureThreshold: number, halfOpenSuccessTarget: number, openTimeoutMs: number}} config
 * @returns {{finalState: string, executed: number, rejected: number, openTransitions: number}}
 */
function evaluateCircuitBreaker(events, config) {
  // Implement
}`,
      referenceSolution: `function evaluateCircuitBreaker(events, config) {
  let state = 'CLOSED';
  let consecutiveFailures = 0;
  let halfOpenSuccesses = 0;
  let openedAt = 0;
  let executed = 0;
  let rejected = 0;
  let openTransitions = 0;

  for (let i = 0; i < events.length; i++) {
    const ev = events[i];
    if (state === 'OPEN') {
      if (ev.atMs - openedAt < config.openTimeoutMs) {
        rejected++;
        continue;
      }
      state = 'HALF_OPEN';
      halfOpenSuccesses = 0;
    }

    executed++;
    if (state === 'CLOSED') {
      if (ev.outcome === 'success') {
        consecutiveFailures = 0;
      } else {
        consecutiveFailures++;
        if (consecutiveFailures >= config.failureThreshold) {
          state = 'OPEN';
          openedAt = ev.atMs;
          openTransitions++;
        }
      }
    } else if (state === 'HALF_OPEN') {
      if (ev.outcome === 'failure') {
        state = 'OPEN';
        openedAt = ev.atMs;
        openTransitions++;
      } else {
        halfOpenSuccesses++;
        if (halfOpenSuccesses >= config.halfOpenSuccessTarget) {
          state = 'CLOSED';
          consecutiveFailures = 0;
        }
      }
    }
  }

  return { finalState: state, executed, rejected, openTransitions };
}`,
      hints: [
        'Check cooldown expiry (`ev.atMs - openedAt >= config.openTimeoutMs`) at the start of an OPEN event so that event acts as the HALF_OPEN probe.',
        'Any single failure during HALF_OPEN immediately trips state back to OPEN with an updated openedAt timestamp.'
      ],
      tests: [
        {
          description: 'Trips OPEN at threshold, fast-fails during cooldown, and closes on HALF_OPEN success',
          input: [
            [
              { atMs: 0, outcome: 'failure' },
              { atMs: 10, outcome: 'failure' },
              { atMs: 20, outcome: 'success' },
              { atMs: 110, outcome: 'success' }
            ],
            { failureThreshold: 2, halfOpenSuccessTarget: 1, openTimeoutMs: 100 }
          ],
          expected: { finalState: 'CLOSED', executed: 3, rejected: 1, openTransitions: 1 }
        },
        {
          description: 'Re-trips back to OPEN when HALF_OPEN probe fails',
          input: [
            [
              { atMs: 0, outcome: 'failure' },
              { atMs: 50, outcome: 'failure' },
              { atMs: 60, outcome: 'success' }
            ],
            { failureThreshold: 1, halfOpenSuccessTarget: 1, openTimeoutMs: 50 }
          ],
          expected: { finalState: 'OPEN', executed: 2, rejected: 1, openTransitions: 2 }
        },
        {
          description: 'Resets consecutive failure streak on intervening success',
          input: [
            [
              { atMs: 0, outcome: 'failure' },
              { atMs: 5, outcome: 'success' },
              { atMs: 10, outcome: 'failure' }
            ],
            { failureThreshold: 2, halfOpenSuccessTarget: 1, openTimeoutMs: 50 }
          ],
          expected: { finalState: 'CLOSED', executed: 3, rejected: 0, openTransitions: 0 }
        }
      ]
    },
    {
      id: 'node-45',
      title: 'Full-Jitter Exponential Backoff & Retry Budget',
      tier: 'Tier 6: NexusTrade Production Systems',
      difficulty: 'Expert',
      xp: 300,
      conceptExplanation: `
        <p>When a database restarts and 5,000 Node.js client instances reconnect using deterministic <code>1s, 2s, 4s</code> exponential backoff, they still fire in synchronized waves—creating a <strong>Thundering Herd</strong> that knocks the recovering server back offline!</p>
        <h4>AWS Full Jitter + Retry Budget</h4>
        <ul>
          <li><strong>Full Jitter:</strong> Pick a random delay uniformly in <code>[0, min(maxDelayMs, baseMs * 2^attempt)]</code>, completely desynchronizing client retries across time.</li>
          <li><strong>Retry Budget:</strong> A service experiencing 100% outage shouldn't amplify load 5x by retrying every single call! Bounding total retries across attempts via a shared retry budget protects downstream recovery.</li>
        </ul>
      `,
      mendixRosetta: {
        title: 'Mendix Equivalent: Task Queue Exponential Retry Policy',
        explanation: 'Mendix’s built-in Task Queue supports fixed or exponential retry intervals for failed background Microflows. Adding Full Jitter and a global retry token budget prevents simultaneous cluster-wide retry storms when an external ERP recovers.'
      },
      interviewQuestion: {
        targetFirms: 'Amazon / Stripe / Uber',
        question: 'Why does standard Exponential Backoff without jitter still cause cascading outages, and what is the difference between Full Jitter and a Retry Budget?',
        whatInterviewerExpects: 'Synchronized retry spikes across concurrent callers solved by randomizing delay in `[0, cap]`; retry amplification (3x–5x traffic storm during brownouts) bounded by capping total retry ratio/budget.',
        trapToAvoid: 'Adding tiny +/-10% jitter—clients dropped by the same 5-second outage still collide tightly around the same wave without Full Jitter!',
        modelAnswer: 'Without jitter, thousands of callers failing during the same 1-second outage all compute identical <code>2s</code>, <code>4s</code>, and <code>8s</code> backoff timers, colliding repeatedly in synchronized thundering herds. AWS’s <strong>Full Jitter</strong> spreads retries uniformly across <code>[0, min(maxDelay, base * 2^attempt)]</code>, minimizing both collisions and completion time. Complementing jitter, a <strong>Retry Budget</strong> caps total retry attempts (e.g. max 20% of traffic or finite token pool) so a brownout cannot trigger 5x retry amplification across microservices.'
      },
      problemStatement: `
        <p>Implement <code>computeFullJitterBackoff(baseMs, maxDelayMs, maxAttempts, jitterSamples, retryBudget)</code>.</p>
        <ul>
          <li><code>jitterSamples</code>: array of deterministic fractions in <code>[0, 1)</code> for each retry attempt <code>attempt = 0 .. maxAttempts - 1</code>.</li>
          <li>Loop <code>attempt</code> from <code>0</code> while <code>attempt &lt; maxAttempts</code> and <code>attempt &lt; jitterSamples.length</code>:
            <ul>
              <li>If <code>budgetRemaining &lt;= 0</code>, set <code>budgetExhausted = true</code> and break.</li>
              <li>Compute <code>cap = Math.min(maxDelayMs, baseMs * Math.pow(2, attempt))</code>.</li>
              <li>Compute <code>delay = Math.floor(jitterSamples[attempt] * cap)</code>.</li>
              <li>Push <code>delay</code> to <code>delaysMs</code>, add to <code>totalWaitMs</code>, decrement <code>budgetRemaining--</code>.</li>
            </ul>
          </li>
          <li>Return <code>{ delaysMs, totalWaitMs, attemptsUsed: delaysMs.length, budgetExhausted }</code>.</li>
        </ul>
        <pre><code>computeFullJitterBackoff(100, 500, 4, [0.5, 0.25, 0.75, 0.5], 3)
// Attempt 0: floor(0.5 * 100)=50; Attempt 1: floor(0.25 * 200)=50; Attempt 2: floor(0.75 * 400)=300
// Attempt 3 hits budget=0 => { delaysMs: [50, 50, 300], totalWaitMs: 400, attemptsUsed: 3, budgetExhausted: true }</code></pre>
      `,
      functionName: 'computeFullJitterBackoff',
      starterCode: `/**
 * Calculates AWS-style Full-Jitter exponential backoff schedules constrained by a retry budget.
 * @param {number} baseMs
 * @param {number} maxDelayMs
 * @param {number} maxAttempts
 * @param {number[]} jitterSamples
 * @param {number} retryBudget
 * @returns {{delaysMs: number[], totalWaitMs: number, attemptsUsed: number, budgetExhausted: boolean}}
 */
function computeFullJitterBackoff(baseMs, maxDelayMs, maxAttempts, jitterSamples, retryBudget) {
  // Implement
}`,
      referenceSolution: `function computeFullJitterBackoff(baseMs, maxDelayMs, maxAttempts, jitterSamples, retryBudget) {
  const delaysMs = [];
  let totalWaitMs = 0;
  let budgetRemaining = retryBudget;
  let budgetExhausted = false;

  const limit = Math.min(maxAttempts, jitterSamples.length);
  for (let attempt = 0; attempt < limit; attempt++) {
    if (budgetRemaining <= 0) {
      budgetExhausted = true;
      break;
    }
    const cap = Math.min(maxDelayMs, baseMs * Math.pow(2, attempt));
    const delay = Math.floor(jitterSamples[attempt] * cap);
    delaysMs.push(delay);
    totalWaitMs += delay;
    budgetRemaining--;
  }

  return {
    delaysMs,
    totalWaitMs,
    attemptsUsed: delaysMs.length,
    budgetExhausted
  };
}`,
      hints: [
        'Cap exponential growth with `Math.min(maxDelayMs, baseMs * Math.pow(2, attempt))` before multiplying by `jitterSamples[attempt]`.',
        'Check `budgetRemaining <= 0` at the start of the loop so `budgetExhausted` only flips true when an actual attempt had to be skipped.'
      ],
      tests: [
        {
          description: 'Computes jittered delays and stops with budgetExhausted when budget hits 0 before 4th attempt',
          input: [100, 500, 4, [0.5, 0.25, 0.75, 0.5], 3],
          expected: { delaysMs: [50, 50, 300], totalWaitMs: 400, attemptsUsed: 3, budgetExhausted: true }
        },
        {
          description: 'Clamps exponential ceiling at maxDelayMs and finishes within ample budget',
          input: [100, 300, 3, [0.5, 0.5, 0.5], 10],
          expected: { delaysMs: [50, 100, 150], totalWaitMs: 300, attemptsUsed: 3, budgetExhausted: false }
        },
        {
          description: 'Handles zero budget immediately',
          input: [100, 500, 2, [0.5, 0.5], 0],
          expected: { delaysMs: [], totalWaitMs: 0, attemptsUsed: 0, budgetExhausted: true }
        }
      ]
    },
    {
      id: 'node-46',
      title: 'Write-Ahead Log (WAL) CRC Verification & Segment Rotation',
      tier: 'Tier 6: NexusTrade Production Systems',
      difficulty: 'Expert',
      xp: 300,
      conceptExplanation: `
        <p>Before acknowledging a fast market order or tick ingestion in NexusTrade, appending sequentially to an on-disk <strong>Write-Ahead Log (WAL)</strong> achieves 100k+ durable writes/sec—far faster than random B-Tree page updates. However, a sudden power loss or <code>SIGKILL</code> can leave a half-written <strong>torn tail record</strong>!</p>
        <h4>WAL Checksums & Bounded Segment Rotation</h4>
        <ul>
          <li>Every appended WAL entry embeds a deterministic integrity checksum over <code>(seq, payload)</code>.</li>
          <li>During crash recovery, sequentially scan records: the very first checksum mismatch proves a torn write—stop and truncate there so only verified valid prefix records replay!</li>
          <li>To avoid multi-gigabyte uncompactable files, rotate to a new WAL segment file whenever appending the next record would push the current segment past <code>maxSegmentBytes</code>.</li>
        </ul>
      `,
      mendixRosetta: {
        title: 'Mendix Equivalent: PostgreSQL pg_wal Durability & Crash Recovery',
        explanation: 'PostgreSQL achieves ACID durability by writing every transaction first into checksummed sequential WAL segments before updating heap tables. Building a CRC-verified WAL in Node applies that exact database storage primitive to NexusTrade tick ingestion.'
      },
      interviewQuestion: {
        targetFirms: 'Confluent / Databricks / CockroachLabs',
        question: 'How does an append-only Write-Ahead Log recover cleanly from a mid-write `SIGKILL` crash, and why must WAL segments rotate at fixed size limits?',
        whatInterviewerExpects: 'Per-record CRC/checksum verification stopping and truncating at torn tail frames; segment rotation enabling safe archival, compaction, and bounded recovery time.',
        trapToAvoid: 'Continuing to scan past a checksum failure—a torn length prefix shifts byte alignment, so everything beyond the torn tail is unparseable.',
        modelAnswer: 'Each WAL record stores a length prefix, sequence number, payload, and CRC checksum. On recovery after <code>SIGKILL</code>, the engine scans sequentially from segment start and verifies every checksum; the first corrupted record marks a torn tail write from the crash, so the engine truncates the log at that exact byte offset—recovering 100% of acknowledged prefix records cleanly. Rotating segments (e.g., at 64MB) lets old checkpointed segments be compacted or deleted cleanly without rewriting an active gigabyte file.'
      },
      problemStatement: `
        <p>Implement <code>partitionWriteAheadLog(records, maxSegmentBytes)</code> to validate record checksums and pack valid prefix records into size-bounded WAL segments.</p>
        <ul>
          <li><code>records</code>: array of <code>{ seq: number, payload: string, checksum: number }</code>.</li>
          <li>Expected checksum formula: <code>((sum of payload char codes) % 65535) + seq</code>.</li>
          <li>Scan sequentially: on the first record where <code>rec.checksum !== expectedChecksum</code>, stop immediately and set <code>tornAtSeq = rec.seq</code> (discarding this torn frame and all later records).</li>
          <li>Pack each valid record's <code>seq</code> into segments: if adding <code>rec.payload.length</code> bytes would make current segment bytes <code>&gt; maxSegmentBytes</code> (and current segment is non-empty), push current segment and start a new segment!</li>
          <li>Return <code>{ segments: Array&lt;{ segmentId: number, seqs: number[], totalBytes: number }&gt;, validCount, tornAtSeq }</code> (1-indexed <code>segmentId</code>, <code>tornAtSeq = null</code> if clean).</li>
        </ul>
        <pre><code>// For payload 'AB': charSum = 65 + 66 = 131; seq 1 => checksum 132
partitionWriteAheadLog([
  { seq: 1, payload: 'AB', checksum: 132 },
  { seq: 2, payload: 'CD', checksum: 137 },
  { seq: 3, payload: 'EF', checksum: 999 }
], 3)
// Segment 1: [1] (2B), Segment 2: [2] (2B), tornAtSeq: 3</code></pre>
      `,
      functionName: 'partitionWriteAheadLog',
      starterCode: `/**
 * Validates WAL record checksums against torn writes and rotates segments at maxSegmentBytes.
 * @param {Array<{seq: number, payload: string, checksum: number}>} records
 * @param {number} maxSegmentBytes
 * @returns {{segments: Array<{segmentId: number, seqs: number[], totalBytes: number}>, validCount: number, tornAtSeq: number|null}}
 */
function partitionWriteAheadLog(records, maxSegmentBytes) {
  // Implement
}`,
      referenceSolution: `function partitionWriteAheadLog(records, maxSegmentBytes) {
  function expectedChecksum(seq, payload) {
    let sum = 0;
    for (let i = 0; i < payload.length; i++) {
      sum += payload.charCodeAt(i);
    }
    return (sum % 65535) + seq;
  }

  const segments = [];
  let currSeqs = [];
  let currBytes = 0;
  let validCount = 0;
  let tornAtSeq = null;

  for (let i = 0; i < records.length; i++) {
    const rec = records[i];
    if (rec.checksum !== expectedChecksum(rec.seq, rec.payload)) {
      tornAtSeq = rec.seq;
      break;
    }

    validCount++;
    const byteLen = rec.payload.length;
    if (currSeqs.length > 0 && currBytes + byteLen > maxSegmentBytes) {
      segments.push({
        segmentId: segments.length + 1,
        seqs: currSeqs,
        totalBytes: currBytes
      });
      currSeqs = [];
      currBytes = 0;
    }

    currSeqs.push(rec.seq);
    currBytes += byteLen;
  }

  if (currSeqs.length > 0) {
    segments.push({
      segmentId: segments.length + 1,
      seqs: currSeqs,
      totalBytes: currBytes
    });
  }

  return { segments, validCount, tornAtSeq };
}`,
      hints: [
        'Stop the scan immediately with `break` on the first checksum mismatch so torn tail corruption never leaks into segments.',
        'Rotate a non-empty segment BEFORE pushing a new record whose `payload.length` would push `currBytes` past `maxSegmentBytes`.'
      ],
      tests: [
        {
          description: 'Rotates segments at maxSegmentBytes and truncates cleanly at torn tail checksum mismatch',
          input: [[
            { seq: 1, payload: 'AB', checksum: 132 },
            { seq: 2, payload: 'CD', checksum: 137 },
            { seq: 3, payload: 'EF', checksum: 999 },
            { seq: 4, payload: 'GH', checksum: 147 }
          ], 3],
          expected: {
            segments: [
              { segmentId: 1, seqs: [1], totalBytes: 2 },
              { segmentId: 2, seqs: [2], totalBytes: 2 }
            ],
            validCount: 2,
            tornAtSeq: 3
          }
        },
        {
          description: 'Packs multiple small valid records into one segment without rotation',
          input: [[
            { seq: 1, payload: 'A', checksum: 66 },
            { seq: 2, payload: 'B', checksum: 68 }
          ], 10],
          expected: {
            segments: [{ segmentId: 1, seqs: [1, 2], totalBytes: 2 }],
            validCount: 2,
            tornAtSeq: null
          }
        },
        {
          description: 'Handles torn first record cleanly returning zero segments',
          input: [[{ seq: 1, payload: 'BAD', checksum: 1 }], 10],
          expected: { segments: [], validCount: 0, tornAtSeq: 1 }
        }
      ]
    },
    {
      id: 'node-47',
      title: 'CoDel-Style Priority Adaptive Load Shedding',
      tier: 'Tier 6: NexusTrade Production Systems',
      difficulty: 'Expert',
      xp: 300,
      conceptExplanation: `
        <p>When incoming traffic spikes 3x above server capacity, serving every request slowly means <em>every single user</em> experiences a 10-second timeout—including high-value order executions! Based on <strong>Little's Law</strong> (<code>L = &lambda; &times; W</code>) and CoDel (Controlled Delay), production Node servers use <strong>Adaptive Load Shedding</strong>.</p>
        <h4>Priority-Aware Queue Sojourn Shedding</h4>
        <ul>
          <li>Rather than dropping blindly when total queue count rises, shed requests based on <strong>queue sojourn wait time</strong> (<code>queueWaitMs</code>) AND business criticality!</li>
          <li><strong><code>CRITICAL</code> (Order Fills / Cancels):</strong> Never shed—always preserved.</li>
          <li><strong><code>LOW</code> (Analytics / Telemetry):</strong> Shed aggressively whenever <code>queueWaitMs &gt; targetSojournMs</code>.</li>
          <li><strong><code>NORMAL</code> (Quotes / Portfolio Views):</strong> Shed only under deeper saturation (<code>queueWaitMs &gt; targetSojournMs * 2</code>).</li>
        </ul>
      `,
      mendixRosetta: {
        title: 'Mendix Equivalent: Reverse Proxy Rate Limit vs App-Level Priority Shedding',
        explanation: 'Nginx/ALB rate limits drop requests blindly by IP without knowing whether a JSON payload is a critical trade execution or a background telemetry ping. App-level CoDel load shedding inspects Event Loop lag and message priority inside Node to preserve critical traffic.'
      },
      interviewQuestion: {
        targetFirms: 'Uber / Netflix / Cloudflare',
        question: 'Why does Adaptive Load Shedding measure queue sojourn time (event-loop delay) rather than fixed requests-per-second (RPS) limits?',
        whatInterviewerExpects: 'Understanding that request cost varies 100x (cached read vs heavy write) and hardware capacity shifts across noisy neighbors; queue wait time (via Little’s Law) directly detects saturation regardless of RPS.',
        trapToAvoid: 'Using a global fixed RPS threshold—if a heavy query drops capacity from 5000 RPS to 800 RPS, a static 4000 RPS limit still lets the node OOM!',
        modelAnswer: 'A static RPS limit assumes every request costs the same CPU and downstream latency never shifts. In reality, one complex query or slow DB replica can halve server throughput overnight, causing unbounded queuing even below the RPS cap. Measuring <strong>queue sojourn time</strong> (or Node’s <code>monitorEventLoopDelay</code>) directly reflects real saturation via Little’s Law: the moment wait time exceeds <code>targetSojournMs</code>, shedding low-priority requests immediately with HTTP 503 / Retry-After keeps latency flat and preserves 100% of critical traffic.'
      },
      problemStatement: `
        <p>Implement <code>applyAdaptiveLoadShedding(requests, targetSojournMs)</code> to shed low/normal traffic during queue lag spikes while preserving critical traffic.</p>
        <ul>
          <li><code>requests</code>: array of <code>{ id: string, priority: 'CRITICAL' | 'NORMAL' | 'LOW', queueWaitMs: number }</code>.</li>
          <li>Admission rules:
            <ul>
              <li><code>'CRITICAL'</code>: always admitted (increment <code>criticalPreserved</code>).</li>
              <li><code>'LOW'</code>: shed if <code>queueWaitMs &gt; targetSojournMs</code>; else admitted.</li>
              <li><code>'NORMAL'</code>: shed if <code>queueWaitMs &gt; targetSojournMs * 2</code>; else admitted.</li>
            </ul>
          </li>
          <li>Return <code>{ admittedIds, shedIds, criticalPreserved }</code>.</li>
        </ul>
        <pre><code>applyAdaptiveLoadShedding([
  { id: 'ping', priority: 'LOW', queueWaitMs: 25 },
  { id: 'quote', priority: 'NORMAL', queueWaitMs: 30 },
  { id: 'order', priority: 'CRITICAL', queueWaitMs: 90 }
], 20)
// LOW > 20 => shed; NORMAL 30 <= 40 => admit; CRITICAL => always admit</code></pre>
      `,
      functionName: 'applyAdaptiveLoadShedding',
      starterCode: `/**
 * Enforces CoDel-style queue sojourn load shedding preserving CRITICAL operations.
 * @param {Array<{id: string, priority: 'CRITICAL'|'NORMAL'|'LOW', queueWaitMs: number}>} requests
 * @param {number} targetSojournMs
 * @returns {{admittedIds: string[], shedIds: string[], criticalPreserved: number}}
 */
function applyAdaptiveLoadShedding(requests, targetSojournMs) {
  // Implement
}`,
      referenceSolution: `function applyAdaptiveLoadShedding(requests, targetSojournMs) {
  const admittedIds = [];
  const shedIds = [];
  let criticalPreserved = 0;

  for (let i = 0; i < requests.length; i++) {
    const req = requests[i];
    if (req.priority === 'CRITICAL') {
      admittedIds.push(req.id);
      criticalPreserved++;
    } else if (req.priority === 'LOW') {
      if (req.queueWaitMs > targetSojournMs) {
        shedIds.push(req.id);
      } else {
        admittedIds.push(req.id);
      }
    } else {
      if (req.queueWaitMs > targetSojournMs * 2) {
        shedIds.push(req.id);
      } else {
        admittedIds.push(req.id);
      }
    }
  }

  return { admittedIds, shedIds, criticalPreserved };
}`,
      hints: [
        'Use strict greater-than (`>`) on both `targetSojournMs` (LOW) and `targetSojournMs * 2` (NORMAL).',
        'Never drop `CRITICAL` requests regardless of `queueWaitMs`.'
      ],
      tests: [
        {
          description: 'Sheds LOW at > targetSojournMs, keeps NORMAL <= 2x target, and preserves CRITICAL',
          input: [[
            { id: 'ping', priority: 'LOW', queueWaitMs: 25 },
            { id: 'quote', priority: 'NORMAL', queueWaitMs: 30 },
            { id: 'order', priority: 'CRITICAL', queueWaitMs: 90 }
          ], 20],
          expected: { admittedIds: ['quote', 'order'], shedIds: ['ping'], criticalPreserved: 1 }
        },
        {
          description: 'Sheds both LOW and NORMAL under severe 50ms queue delay while preserving CRITICAL',
          input: [[
            { id: 'q1', priority: 'NORMAL', queueWaitMs: 50 },
            { id: 'c1', priority: 'CRITICAL', queueWaitMs: 50 },
            { id: 'l1', priority: 'LOW', queueWaitMs: 20 }
          ], 20],
          expected: { admittedIds: ['c1', 'l1'], shedIds: ['q1'], criticalPreserved: 1 }
        },
        {
          description: 'Handles empty batch cleanly',
          input: [[], 15],
          expected: { admittedIds: [], shedIds: [], criticalPreserved: 0 }
        }
      ]
    },
    {
      id: 'node-48',
      title: 'Market Tick Reordering Buffer & Sequence Gap Detector',
      tier: 'Tier 6: NexusTrade Production Systems',
      difficulty: 'Expert',
      xp: 300,
      conceptExplanation: `
        <p>UDP multicast exchange feeds and multi-path WebSocket streams routinely deliver ticks <strong>out of order</strong> or with <strong>missing sequence numbers</strong> (e.g., receiving <code>seq 101, 102, 105, 106</code>—missing <code>103–104</code>!). Downstream order-book engines MUST never commit <code>105</code> ahead of missing <code>103</code>!</p>
        <h4>Reassembly & Gap Detection</h4>
        <ul>
          <li>Deduplicate ticks by <code>seq</code> and ignore stale ticks below <code>expectedStartSeq</code>.</li>
          <li>Walk strictly contiguous integers starting at <code>expectedStartSeq</code>: emit every consecutive tick into <code>emitted</code> until hitting the first gap, advancing <code>nextExpectedSeq</code>.</li>
          <li>Hold later ticks (<code>seq &gt; nextExpectedSeq</code>) inside <code>bufferedOutOfOrder</code> while outputting exact missing <code>{ fromSeq, toSeq }</code> ranges so a REST gap-fill snapshot job can fetch missing ticks immediately!</li>
        </ul>
      `,
      mendixRosetta: {
        title: 'Mendix Equivalent: Sequence-Ordered Message Staging Entity',
        explanation: 'In Mendix enterprise integrations, out-of-order JMS/Kafka messages are staged in an inbox table and processed in strict sequence order by a Scheduled Event. In Node.js, an in-memory sequence reassembly buffer emits contiguous prefixes instantly and requests precise gap-fill ranges.'
      },
      interviewQuestion: {
        targetFirms: 'Jane Street / Coinbase / Bloomberg',
        question: 'When consuming live exchange feeds over dual redundant UDP/WebSocket paths, how do you merge out-of-order packets, deduplicate overlaps, and detect sequence gaps cleanly?',
        whatInterviewerExpects: 'Sequence-indexed jitter buffer advancing `nextExpectedSeq` strictly across contiguous integers, first-seen deduplication for A/B dual-feed arbitration, and gap timer/range extraction for snapshot recovery.',
        trapToAvoid: 'Simply sorting incoming ticks in each batch and forwarding them—without checking against `nextExpectedSeq`, a packet missing between Batch 1 and Batch 2 is silently skipped!',
        modelAnswer: 'Maintain a watermark <code>nextExpectedSeq</code> plus a lookahead map/min-heap for future ticks. Ignore ticks with <code>seq &lt; nextExpectedSeq</code> and deduplicate identical sequence numbers across redundant A/B feeds. Whenever <code>lookahead.has(nextExpectedSeq)</code>, pop and emit it downstream while incrementing <code>nextExpectedSeq</code>. If higher sequences accumulate beyond a small reorder window, compute exact missing <code>[fromSeq, toSeq]</code> ranges and trigger an out-of-band TCP/REST gap-fill request.'
      },
      problemStatement: `
        <p>Implement <code>compactTimeSeriesTicks(ticks, expectedStartSeq)</code> to deduplicate, reorder contiguous ticks, buffer future ticks, and report gaps.</p>
        <ul>
          <li><code>ticks</code>: array of <code>{ seq: number, symbol: string, price: number }</code>.</li>
          <li>Ignore ticks with <code>seq &lt; expectedStartSeq</code> and deduplicate by <code>seq</code> (keeping first seen).</li>
          <li>Advance <code>cursor = expectedStartSeq</code> while <code>bySeq.has(cursor)</code>: push those contiguous ticks into <code>emitted</code> and delete from <code>bySeq</code>, incrementing <code>cursor++</code>.</li>
          <li>Sort remaining ticks in <code>bySeq</code> by <code>seq</code> ascending into <code>bufferedOutOfOrder</code>.</li>
          <li>Find contiguous missing ranges between <code>cursor</code> and the maximum buffered <code>seq</code> (if <code>bufferedOutOfOrder.length &gt; 0</code>): push <code>{ fromSeq, toSeq }</code> to <code>gaps</code>.</li>
          <li>Return <code>{ emitted, bufferedOutOfOrder, gaps, nextExpectedSeq: cursor }</code>.</li>
        </ul>
        <pre><code>compactTimeSeriesTicks([
  { seq: 103, symbol: 'AAPL', price: 182 },
  { seq: 101, symbol: 'AAPL', price: 180 },
  { seq: 101, symbol: 'AAPL', price: 999 },
  { seq: 105, symbol: 'AAPL', price: 184 }
], 101)
// emits [101], nextExpectedSeq: 102, buffers [103, 105], gaps: [{ fromSeq: 102, toSeq: 102 }, { fromSeq: 104, toSeq: 104 }]</code></pre>
      `,
      functionName: 'compactTimeSeriesTicks',
      starterCode: `/**
 * Deduplicates market ticks, emits contiguous prefix from expectedStartSeq, and identifies gaps.
 * @param {Array<{seq: number, symbol: string, price: number}>} ticks
 * @param {number} expectedStartSeq
 * @returns {{emitted: Array<{seq: number, symbol: string, price: number}>, bufferedOutOfOrder: Array<{seq: number, symbol: string, price: number}>, gaps: Array<{fromSeq: number, toSeq: number}>, nextExpectedSeq: number}}
 */
function compactTimeSeriesTicks(ticks, expectedStartSeq) {
  // Implement
}`,
      referenceSolution: `function compactTimeSeriesTicks(ticks, expectedStartSeq) {
  const bySeq = new Map();
  for (let i = 0; i < ticks.length; i++) {
    const t = ticks[i];
    if (t.seq >= expectedStartSeq && !bySeq.has(t.seq)) {
      bySeq.set(t.seq, { seq: t.seq, symbol: t.symbol, price: t.price });
    }
  }

  const emitted = [];
  let cursor = expectedStartSeq;
  while (bySeq.has(cursor)) {
    emitted.push(bySeq.get(cursor));
    bySeq.delete(cursor);
    cursor++;
  }

  const bufferedOutOfOrder = Array.from(bySeq.values()).sort((a, b) => a.seq - b.seq);
  const gaps = [];

  if (bufferedOutOfOrder.length > 0) {
    let expected = cursor;
    for (let i = 0; i < bufferedOutOfOrder.length; i++) {
      const s = bufferedOutOfOrder[i].seq;
      if (s > expected) {
        gaps.push({ fromSeq: expected, toSeq: s - 1 });
      }
      expected = s + 1;
    }
  }

  return {
    emitted,
    bufferedOutOfOrder,
    gaps,
    nextExpectedSeq: cursor
  };
}`,
      hints: [
        'Use a Map keyed by `seq` to handle both `< expectedStartSeq` filtering and first-seen deduplication in one pass.',
        'To extract exact gap ranges from `bufferedOutOfOrder` (already sorted ascending), track `expected = cursor` and whenever `s > expected`, emit `{ fromSeq: expected, toSeq: s - 1 }`.'
      ],
      tests: [
        {
          description: 'Deduplicates A/B overlap, emits contiguous prefix, buffers later ticks, and computes exact gaps',
          input: [[
            { seq: 103, symbol: 'AAPL', price: 182 },
            { seq: 101, symbol: 'AAPL', price: 180 },
            { seq: 101, symbol: 'AAPL', price: 999 },
            { seq: 105, symbol: 'AAPL', price: 184 }
          ], 101],
          expected: {
            emitted: [{ seq: 101, symbol: 'AAPL', price: 180 }],
            bufferedOutOfOrder: [
              { seq: 103, symbol: 'AAPL', price: 182 },
              { seq: 105, symbol: 'AAPL', price: 184 }
            ],
            gaps: [{ fromSeq: 102, toSeq: 102 }, { fromSeq: 104, toSeq: 104 }],
            nextExpectedSeq: 102
          }
        },
        {
          description: 'Merges multi-tick contiguous gap range cleanly',
          input: [[
            { seq: 1, symbol: 'NVDA', price: 90 },
            { seq: 5, symbol: 'NVDA', price: 95 },
            { seq: 6, symbol: 'NVDA', price: 96 }
          ], 1],
          expected: {
            emitted: [{ seq: 1, symbol: 'NVDA', price: 90 }],
            bufferedOutOfOrder: [
              { seq: 5, symbol: 'NVDA', price: 95 },
              { seq: 6, symbol: 'NVDA', price: 96 }
            ],
            gaps: [{ fromSeq: 2, toSeq: 4 }],
            nextExpectedSeq: 2
          }
        },
        {
          description: 'Emits 100% cleanly with zero gaps when sequence arrives reversed without missing items',
          input: [[
            { seq: 12, symbol: 'BTC', price: 62 },
            { seq: 10, symbol: 'BTC', price: 60 },
            { seq: 11, symbol: 'BTC', price: 61 }
          ], 10],
          expected: {
            emitted: [
              { seq: 10, symbol: 'BTC', price: 60 },
              { seq: 11, symbol: 'BTC', price: 61 },
              { seq: 12, symbol: 'BTC', price: 62 }
            ],
            bufferedOutOfOrder: [],
            gaps: [],
            nextExpectedSeq: 13
          }
        }
      ]
    },
    {
      id: 'node-49',
      title: 'Bounded Dead-Letter Queue (DLQ) & Poison-Pill Isolation',
      tier: 'Tier 6: NexusTrade Production Systems',
      difficulty: 'Expert',
      xp: 300,
      conceptExplanation: `
        <p>A single malformed <strong>Poison-Pill</strong> message (e.g. an invalid UTF-8 payload or unexpected null crashing a parser) in an unguarded stream consumer causes an infinite crash-retry loop that halts all healthy messages behind it!</p>
        <h4>Poison-Pill Quarantine & Bounded DLQ Replay</h4>
        <ul>
          <li>Track consecutive failed deliveries per message ID. Below <code>maxAttempts</code>, schedule for retry without halting the partition.</li>
          <li>On reaching <code>maxAttempts</code>, quarantine the poison-pill into a <strong>Dead-Letter Queue (DLQ)</strong> capped at <code>dlqCapacity</code> (evicting oldest quarantined items if an outage floods the DLQ).</li>
          <li>Once operators fix the schema bug, trigger bounded <code>replay</code> to drain DLQ messages cleanly with reset retry counters.</li>
        </ul>
      `,
      mendixRosetta: {
        title: 'Mendix Equivalent: Error Queue / Failed Microflow Dead-Letter Table',
        explanation: 'Mendix Task Queue marks jobs exceeding max retries as Failed in System.ProcessedQueueTask so healthy background jobs aren’t blocked. A bounded DLQ with deterministic replay gives Node streams the same self-healing poison-pill defense.'
      },
      interviewQuestion: {
        targetFirms: 'Confluent / Uber / Shopify',
        question: 'What is a Poison-Pill message in a streaming consumer, and why must a Dead-Letter Queue also enforce a bounded capacity?',
        whatInterviewerExpects: 'Infinite retry-loop head-of-line blocking vs quarantining after `maxAttempts`, plus bounded DLQ capacity preventing disk/RAM exhaustion if a schema mismatch breaks 100% of traffic.',
        trapToAvoid: 'Letting the DLQ grow infinitely—if a bad deployment fails 100% of 50k msg/s traffic, an unbounded DLQ crashes your storage/memory in minutes!',
        modelAnswer: 'A <strong>poison-pill</strong> is an unprocessable message (bad schema, corrupted bytes, invariant violation) that fails deterministically on every retry. Without isolation, consumer groups re-fetch and crash on it infinitely, stalling the entire partition. Moving the message to a <strong>Dead-Letter Queue</strong> after <code>maxAttempts</code> keeps healthy traffic flowing. Crucially, the DLQ itself must be <strong>bounded</strong> (ring buffer/TTL eviction): if an upstream schema change breaks 100% of messages simultaneously, an unbounded in-memory or Redis DLQ would trigger an OOM cascading failure.'
      },
      problemStatement: `
        <p>Implement <code>routeDeadLetterPipeline(events, maxAttempts, dlqCapacity)</code> to isolate poison pills and support DLQ replay.</p>
        <ul>
          <li><code>events</code>: array of <code>{ op: 'deliver', id: string, ok: boolean }</code> or <code>{ op: 'replay' }</code>.</li>
          <li>On <code>'deliver'</code> with <code>ok === true</code>: push <code>id</code> to <code>processedIds</code> and clear its fail count.</li>
          <li>On <code>'deliver'</code> with <code>ok === false</code>: increment <code>failCounts[id]</code>.
            <ul>
              <li>If <code>failCounts[id] &lt; maxAttempts</code>: push <code>id</code> to <code>retriedIds</code>.</li>
              <li>Else (poison pill!): remove from active retries, push <code>id</code> to <code>dlq</code> (if <code>dlq.length &gt;= dlqCapacity</code>, shift oldest from <code>dlq</code> into <code>evictedDlqIds</code> first; if <code>dlqCapacity &lt;= 0</code>, push <code>id</code> straight to <code>evictedDlqIds</code>).</li>
            </ul>
          </li>
          <li>On <code>'replay'</code>: drain all current <code>dlq</code> IDs in FIFO order into <code>replayedIds</code>, clear <code>dlq</code>, and delete their <code>failCounts</code>.</li>
          <li>Return <code>{ processedIds, retriedIds, dlqIds: dlq, evictedDlqIds, replayedIds }</code>.</li>
        </ul>
        <pre><code>routeDeadLetterPipeline([
  { op: 'deliver', id: 'm1', ok: false },
  { op: 'deliver', id: 'm1', ok: false },
  { op: 'deliver', id: 'm2', ok: true },
  { op: 'replay' }
], 2, 5)
// m1 fails twice -> quarantined to DLQ -> m2 processes cleanly -> replay drains m1!</code></pre>
      `,
      functionName: 'routeDeadLetterPipeline',
      starterCode: `/**
 * Quarantines poison-pill failures into a bounded DLQ and supports FIFO operator replay.
 * @param {Array<{op: 'deliver'|'replay', id?: string, ok?: boolean}>} events
 * @param {number} maxAttempts
 * @param {number} dlqCapacity
 * @returns {{processedIds: string[], retriedIds: string[], dlqIds: string[], evictedDlqIds: string[], replayedIds: string[]}}
 */
function routeDeadLetterPipeline(events, maxAttempts, dlqCapacity) {
  // Implement
}`,
      referenceSolution: `function routeDeadLetterPipeline(events, maxAttempts, dlqCapacity) {
  const failCounts = {};
  const processedIds = [];
  const retriedIds = [];
  const dlq = [];
  const evictedDlqIds = [];
  const replayedIds = [];

  for (let i = 0; i < events.length; i++) {
    const ev = events[i];
    if (ev.op === 'deliver') {
      if (ev.ok) {
        processedIds.push(ev.id);
        delete failCounts[ev.id];
      } else {
        failCounts[ev.id] = (failCounts[ev.id] || 0) + 1;
        if (failCounts[ev.id] < maxAttempts) {
          retriedIds.push(ev.id);
        } else {
          if (dlqCapacity <= 0) {
            evictedDlqIds.push(ev.id);
          } else {
            if (dlq.length >= dlqCapacity) {
              evictedDlqIds.push(dlq.shift());
            }
            dlq.push(ev.id);
          }
        }
      }
    } else if (ev.op === 'replay') {
      while (dlq.length > 0) {
        const id = dlq.shift();
        delete failCounts[id];
        replayedIds.push(id);
      }
    }
  }

  return {
    processedIds,
    retriedIds,
    dlqIds: dlq,
    evictedDlqIds,
    replayedIds
  };
}`,
      hints: [
        'Only move a failing message to `dlq` when `failCounts[id] >= maxAttempts`; earlier failures belong in `retriedIds`.',
        'On `replay`, empty `dlq` FIFO and delete each replayed ID from `failCounts` so subsequent retries start fresh.'
      ],
      tests: [
        {
          description: 'Retries once, quarantines poison pill on 2nd failure, lets healthy messages pass, and replays DLQ',
          input: [[
            { op: 'deliver', id: 'm1', ok: false },
            { op: 'deliver', id: 'm1', ok: false },
            { op: 'deliver', id: 'm2', ok: true },
            { op: 'replay' }
          ], 2, 5],
          expected: {
            processedIds: ['m2'],
            retriedIds: ['m1'],
            dlqIds: [],
            evictedDlqIds: [],
            replayedIds: ['m1']
          }
        },
        {
          description: 'Evicts oldest quarantined item when DLQ hits dlqCapacity',
          input: [[
            { op: 'deliver', id: 'p1', ok: false },
            { op: 'deliver', id: 'p2', ok: false },
            { op: 'deliver', id: 'p3', ok: false }
          ], 1, 2],
          expected: {
            processedIds: [],
            retriedIds: [],
            dlqIds: ['p2', 'p3'],
            evictedDlqIds: ['p1'],
            replayedIds: []
          }
        },
        {
          description: 'Resets retry counter when a previously retried message succeeds',
          input: [[
            { op: 'deliver', id: 'flaky', ok: false },
            { op: 'deliver', id: 'flaky', ok: true },
            { op: 'deliver', id: 'flaky', ok: false }
          ], 2, 3],
          expected: {
            processedIds: ['flaky'],
            retriedIds: ['flaky', 'flaky'],
            dlqIds: [],
            evictedDlqIds: [],
            replayedIds: []
          }
        }
      ]
    },
    {
      id: 'node-50',
      title: 'End-to-End NexusTrade Market Ingestion Coordinator',
      tier: 'Tier 6: NexusTrade Production Systems',
      difficulty: 'Expert',
      xp: 300,
      conceptExplanation: `
        <p>Welcome to the culmination of Track 2! In production at <strong>NexusTrade Enterprise</strong>, framing guards, bounded sliding-window deduplication, CoDel adaptive load shedding, backpressure watermarks, and WAL commit isolation work together inside one unified ingestion pipeline.</p>
        <h4>Unified Ingestion Execution Order</h4>
        <ol>
          <li><strong>Stage 1 — Bounds &amp; CRC Framing Guard:</strong> Reject malformed checksums or oversized frames straight to the Dead-Letter Queue before wasting deduplication or heap memory.</li>
          <li><strong>Stage 2 — Sliding-Window Deduplicator:</strong> Evict expired sequence IDs older than <code>windowMs</code>, bound map size at <code>maxDedupSize</code>, and drop replay duplicates.</li>
          <li><strong>Stage 3 — Adaptive Load Shedding:</strong> Protect <code>CRITICAL</code> ticks while shedding delayed <code>LOW</code> (<code>&gt; targetSojournMs</code>) and <code>NORMAL</code> (<code>&gt; 2 * targetSojournMs</code>) traffic.</li>
          <li><strong>Stage 4 — Backpressure &amp; WAL Commit:</strong> Track queued WAL bytes against <code>highWaterMark</code> (flagging backpressure when crossed) and emit acknowledged <code>walCommittedIds</code>!</li>
        </ol>
      `,
      mendixRosetta: {
        title: 'Mendix Equivalent: Decoupling Ingestion Out of Mendix into a Node Streaming Edge',
        explanation: 'Instead of hammering Mendix Microflows and PostgreSQL with 50,000 raw exchange frames/sec, NexusTrade places this exact 4-stage Node.js streaming daemon in front of Mendix/PostgreSQL—forwarding only deduplicated, validated, backpressure-paced batches.'
      },
      interviewQuestion: {
        targetFirms: 'Stripe / Coinbase / Amazon',
        question: 'Design a Node.js market-data ingestion pipeline handling 50k messages/sec with zero OOM crashes, replay safety, and graceful degradation under slow database writes.',
        whatInterviewerExpects: 'End-to-end architecture combining binary bounds framing + bounded Map dedup + CoDel priority load shedding + Stream highWaterMark backpressure + CRC WAL + Worker Thread sharding.',
        trapToAvoid: 'Putting deduplication AFTER database writes or letting unvalidated frames allocate giant Buffers before bounds checking.',
        modelAnswer: 'Order matters for survival under load: (1) Validate binary framing, uint32 bounds, and checksums at socket edge, quarantining poison pills straight to a bounded DLQ; (2) Deduplicate against a time+capacity-bounded Map so reconnect floods never reach storage; (3) Apply CoDel sojourn-time load shedding so <code>LOW</code> telemetry drops before <code>CRITICAL</code> order events feel latency; (4) Enforce <code>stream.pipeline()</code> <code>highWaterMark</code> backpressure into a CRC-verified WAL and Worker Thread shards so RSS memory stays completely flat even if PostgreSQL slows down.'
      },
      problemStatement: `
        <p>Implement <code>orchestrateIngestionEngine(ticks, config)</code> combining all 4 NexusTrade ingestion stages.</p>
        <ul>
          <li><code>config</code>: <code>{ windowMs, maxDedupSize, highWaterMark, maxPayloadBytes, targetSojournMs }</code>.</li>
          <li><code>ticks</code>: chronological array of <code>{ seqId: string, atMs: number, priority: 'CRITICAL'|'NORMAL'|'LOW', payloadBytes: number, queueWaitMs: number, checksumValid: boolean }</code>.</li>
          <li>Execute stages in strict order for each tick:
            <ol>
              <li><strong>Framing Guard:</strong> if <code>!tick.checksumValid || tick.payloadBytes &gt; config.maxPayloadBytes</code> &rarr; push <code>tick.seqId</code> to <code>dlqIds</code> and continue.</li>
              <li><strong>Sliding Dedup:</strong> evict dedup Map entries where <code>tick.atMs - ts &gt;= config.windowMs</code>. If <code>seqId</code> is in Map &rarr; push to <code>duplicateIds</code> and continue. Else enforce <code>maxDedupSize</code> (evict oldest if full) and record <code>seqId =&gt; tick.atMs</code>.</li>
              <li><strong>Load Shedding:</strong> shed <code>'LOW'</code> if <code>queueWaitMs &gt; targetSojournMs</code>; shed <code>'NORMAL'</code> if <code>queueWaitMs &gt; targetSojournMs * 2</code>; never shed <code>'CRITICAL'</code> &rarr; shed ticks go to <code>shedIds</code> and continue.</li>
              <li><strong>Backpressure &amp; WAL Commit:</strong> add <code>payloadBytes</code> to <code>queuedBytes</code>, update <code>peakQueuedBytes</code>, set <code>backpressureTriggered = true</code> if <code>queuedBytes &gt;= config.highWaterMark</code>, and push <code>tick.seqId</code> to <code>walCommittedIds</code>.</li>
            </ol>
          </li>
          <li>Return <code>{ walCommittedIds, duplicateIds, shedIds, dlqIds, peakQueuedBytes, backpressureTriggered }</code>.</li>
        </ul>
        <pre><code>orchestrateIngestionEngine([
  { seqId: 't1', atMs: 0, priority: 'CRITICAL', payloadBytes: 60, queueWaitMs: 90, checksumValid: true },
  { seqId: 't1', atMs: 10, priority: 'CRITICAL', payloadBytes: 60, queueWaitMs: 0, checksumValid: true },
  { seqId: 'bad', atMs: 20, priority: 'NORMAL', payloadBytes: 10, queueWaitMs: 0, checksumValid: false },
  { seqId: 'ping', atMs: 30, priority: 'LOW', payloadBytes: 50, queueWaitMs: 50, checksumValid: true }
], { windowMs: 100, maxDedupSize: 10, highWaterMark: 50, maxPayloadBytes: 256, targetSojournMs: 20 })</code></pre>
      `,
      functionName: 'orchestrateIngestionEngine',
      starterCode: `/**
 * Orchestrates the complete NexusTrade 4-stage market ingestion pipeline.
 * @param {Array<{seqId: string, atMs: number, priority: 'CRITICAL'|'NORMAL'|'LOW', payloadBytes: number, queueWaitMs: number, checksumValid: boolean}>} ticks
 * @param {{windowMs: number, maxDedupSize: number, highWaterMark: number, maxPayloadBytes: number, targetSojournMs: number}} config
 * @returns {{walCommittedIds: string[], duplicateIds: string[], shedIds: string[], dlqIds: string[], peakQueuedBytes: number, backpressureTriggered: boolean}}
 */
function orchestrateIngestionEngine(ticks, config) {
  // Implement
}`,
      referenceSolution: `function orchestrateIngestionEngine(ticks, config) {
  const dedupMap = new Map();
  const walCommittedIds = [];
  const duplicateIds = [];
  const shedIds = [];
  const dlqIds = [];
  let queuedBytes = 0;
  let peakQueuedBytes = 0;
  let backpressureTriggered = false;

  for (let i = 0; i < ticks.length; i++) {
    const t = ticks[i];

    // Stage 1: Framing & Bounds Guard
    if (!t.checksumValid || t.payloadBytes > config.maxPayloadBytes) {
      dlqIds.push(t.seqId);
      continue;
    }

    // Stage 2: Bounded Sliding-Window Deduplication
    for (const [k, ts] of dedupMap) {
      if (t.atMs - ts >= config.windowMs) {
        dedupMap.delete(k);
      } else {
        break;
      }
    }
    if (dedupMap.has(t.seqId)) {
      duplicateIds.push(t.seqId);
      continue;
    }
    if (config.maxDedupSize > 0) {
      if (dedupMap.size >= config.maxDedupSize) {
        dedupMap.delete(dedupMap.keys().next().value);
      }
      dedupMap.set(t.seqId, t.atMs);
    }

    // Stage 3: Priority Adaptive Load Shedding
    if (t.priority === 'LOW' && t.queueWaitMs > config.targetSojournMs) {
      shedIds.push(t.seqId);
      continue;
    }
    if (t.priority === 'NORMAL' && t.queueWaitMs > config.targetSojournMs * 2) {
      shedIds.push(t.seqId);
      continue;
    }

    // Stage 4: Backpressure & WAL Commit
    queuedBytes += t.payloadBytes;
    if (queuedBytes > peakQueuedBytes) peakQueuedBytes = queuedBytes;
    if (queuedBytes >= config.highWaterMark) {
      backpressureTriggered = true;
    }
    walCommittedIds.push(t.seqId);
  }

  return {
    walCommittedIds,
    duplicateIds,
    shedIds,
    dlqIds,
    peakQueuedBytes,
    backpressureTriggered
  };
}`,
      hints: [
        'Run Stage 1 (DLQ/checksum/size guard) before Stage 2 (dedup) so corrupted packets do not pollute your deduplication cache.',
        'Order Stage 2 (dedup) before Stage 3 (load shedding) so duplicates are accounted accurately without slipping into shed metrics.'
      ],
      tests: [
        {
          description: 'Routes bad checksum to DLQ, duplicate to duplicateIds, stale LOW to shedIds, and commits CRITICAL with backpressure flag',
          input: [
            [
              { seqId: 't1', atMs: 0, priority: 'CRITICAL', payloadBytes: 60, queueWaitMs: 90, checksumValid: true },
              { seqId: 't1', atMs: 10, priority: 'CRITICAL', payloadBytes: 60, queueWaitMs: 0, checksumValid: true },
              { seqId: 'bad', atMs: 20, priority: 'NORMAL', payloadBytes: 10, queueWaitMs: 0, checksumValid: false },
              { seqId: 'ping', atMs: 30, priority: 'LOW', payloadBytes: 50, queueWaitMs: 50, checksumValid: true }
            ],
            { windowMs: 100, maxDedupSize: 10, highWaterMark: 50, maxPayloadBytes: 256, targetSojournMs: 20 }
          ],
          expected: {
            walCommittedIds: ['t1'],
            duplicateIds: ['t1'],
            shedIds: ['ping'],
            dlqIds: ['bad'],
            peakQueuedBytes: 60,
            backpressureTriggered: true
          }
        },
        {
          description: 'Sends oversized payload to DLQ and accepts expired sequence ID after windowMs',
          input: [
            [
              { seqId: 'huge', atMs: 0, priority: 'CRITICAL', payloadBytes: 500, queueWaitMs: 0, checksumValid: true },
              { seqId: 'q1', atMs: 0, priority: 'NORMAL', payloadBytes: 20, queueWaitMs: 10, checksumValid: true },
              { seqId: 'q1', atMs: 100, priority: 'NORMAL', payloadBytes: 20, queueWaitMs: 10, checksumValid: true }
            ],
            { windowMs: 100, maxDedupSize: 5, highWaterMark: 100, maxPayloadBytes: 256, targetSojournMs: 20 }
          ],
          expected: {
            walCommittedIds: ['q1', 'q1'],
            duplicateIds: [],
            shedIds: [],
            dlqIds: ['huge'],
            peakQueuedBytes: 40,
            backpressureTriggered: false
          }
        },
        {
          description: 'Handles empty tick batch cleanly',
          input: [[], { windowMs: 100, maxDedupSize: 5, highWaterMark: 50, maxPayloadBytes: 256, targetSojournMs: 20 }],
          expected: {
            walCommittedIds: [],
            duplicateIds: [],
            shedIds: [],
            dlqIds: [],
            peakQueuedBytes: 0,
            backpressureTriggered: false
          }
        }
      ]
    }
  ]
};
