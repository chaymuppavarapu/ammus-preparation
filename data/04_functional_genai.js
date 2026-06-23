window.ROADMAP_DATA.push({
  id: "w4-5",
  phase: "Weeks 4–5",
  title: "Functional Testing & GenAI",
  groups: [
    {
      id: "agile-jira",
      title: "Agile & Jira",
      topics: [
        {
          id: "agile-methodology",
          title: "Agile Methodology",
          quick: "A way of building software in small, frequent chunks instead of one giant plan delivered at the end.",
          body: `
            <p>Imagine two ways to cook a 10-course meal for a guest. Method A (old-school "Waterfall"): you plan every single course in advance, cook all 10, and only then let the guest taste anything — if they hate course 3, you find out after everything is done. Method B (Agile): you cook one course, let them taste it, adjust based on feedback, then cook the next — catching problems early and constantly.</p>
            <h4>Core Agile values</h4>
            <ul>
              <li>Working software delivered frequently, in small pieces, rather than one massive release.</li>
              <li>Constant collaboration with the customer/stakeholders, not just at the start and end.</li>
              <li>Responding to change easily, instead of rigidly following an original plan.</li>
            </ul>
            <h4>Scrum — the most common way teams actually "do" Agile</h4>
            <ul>
              <li><strong>Sprint:</strong> a fixed time box (usually 1-2 weeks) where the team commits to delivering a specific set of work.</li>
              <li><strong>Daily Standup:</strong> a quick (10-15 min) daily meeting where each person says: what I did yesterday, what I'll do today, any blockers.</li>
              <li><strong>Sprint Planning:</strong> at the start of a sprint, the team decides what work to take on.</li>
              <li><strong>Sprint Review:</strong> at the end, the team demos what was built.</li>
              <li><strong>Retrospective:</strong> the team discusses what went well and what to improve for next time.</li>
            </ul>
            <h4>Key roles</h4>
            <ul>
              <li><strong>Product Owner:</strong> decides WHAT needs to be built and in what order (priority).</li>
              <li><strong>Scrum Master:</strong> helps the team follow the process and removes blockers — not a traditional "boss."</li>
              <li><strong>Development Team:</strong> the people actually building and testing the product (this is where you fit in as a QA).</li>
            </ul>
            <p><strong>Why this matters for your job:</strong> almost every modern company runs on some flavor of Agile/Scrum. In interviews, you'll be asked to describe your role in a sprint — being able to say "I attended standups, picked up test stories from the backlog, wrote test cases during the sprint, and reported bugs in real time" sounds far more credible than vague textbook definitions.</p>
          `,
          quiz: {
            q: "In Scrum, whose job is it to decide WHAT gets built and in what priority order?",
            options: ["Scrum Master", "Product Owner", "QA Engineer", "CEO"],
            correct: 1,
            explain: "The Product Owner owns the product backlog and decides priority — the Scrum Master facilitates process, and the team executes."
          }
        },
        {
          id: "jira",
          title: "Jira",
          quick: "The most widely used tool for tracking Agile work — tickets, sprints, and bugs all live here.",
          body: `
            <p>Jira is essentially a digital board where every piece of work — a feature, a task, a bug — becomes a "ticket" (also called an "issue") that moves through stages like a physical sticky note moving across a wall: To Do → In Progress → In Review → Done.</p>
            <h4>Key Jira concepts</h4>
            <ul>
              <li><strong>Epic:</strong> a large body of work, like "Redesign Checkout Flow" — too big to finish in one sprint, so it's broken into smaller pieces.</li>
              <li><strong>Story:</strong> a specific piece of functionality within an epic, written from the user's perspective (e.g. "As a user, I want to save my card details so I don't re-enter them every time").</li>
              <li><strong>Task:</strong> a unit of work that isn't necessarily user-facing (e.g. "Set up test environment").</li>
              <li><strong>Bug:</strong> a defect — something that's broken and needs fixing.</li>
              <li><strong>Sub-task:</strong> a smaller piece of work under a Story or Task.</li>
            </ul>
            <h4>A typical bug ticket includes</h4>
            <ul>
              <li><strong>Summary:</strong> a one-line description.</li>
              <li><strong>Steps to reproduce:</strong> exact clicks/inputs needed to see the bug.</li>
              <li><strong>Expected vs Actual result.</strong></li>
              <li><strong>Priority/Severity:</strong> how urgent and how damaging it is.</li>
              <li><strong>Attachments:</strong> screenshots, logs, screen recordings.</li>
            </ul>
            <h4>Boards and Backlogs</h4>
            <p>The <strong>Backlog</strong> is the master list of all upcoming work, not yet assigned to a sprint. The <strong>Board</strong> (often called a Kanban or Scrum board) shows only the current sprint's tickets, organized by status column.</p>
            <p><strong>Why this matters for your job:</strong> you'll live inside Jira daily as a QA — picking up stories, writing test cases against them, and logging every bug you find here. Knowing the vocabulary fluently (Epic vs Story vs Task) makes you sound experienced in interviews even before you've used the real tool extensively.</p>
          `
        },
        {
          id: "stlc",
          title: "STLC (Software Testing Life Cycle)",
          quick: "The official step-by-step phases testing goes through, from planning to closure.",
          body: `
            <p>STLC describes the structured journey testing takes, regardless of company or tool — think of it as the "recipe steps" for doing testing properly rather than randomly.</p>
            <ol>
              <li><strong>Requirement Analysis:</strong> understand what needs to be built and, crucially, what needs to be tested. Ask questions about anything unclear now.</li>
              <li><strong>Test Planning:</strong> decide the scope, approach, tools, timeline, and who does what.</li>
              <li><strong>Test Case Design:</strong> write out the actual test cases — step by step instructions of what to check.</li>
              <li><strong>Test Environment Setup:</strong> prepare the servers, databases, and test data needed before testing can start.</li>
              <li><strong>Test Execution:</strong> actually run the test cases and record pass/fail.</li>
              <li><strong>Test Cycle Closure:</strong> review what was tested, what bugs were found, and document lessons learned for next time.</li>
            </ol>
            <p><strong>Why this matters for your job:</strong> interviewers commonly ask "walk me through your testing process" — STLC gives you a structured, professional-sounding answer instead of a vague description.</p>
          `,
          quiz: {
            q: "Which STLC phase comes BEFORE you start writing actual test cases?",
            options: ["Test Execution", "Test Cycle Closure", "Requirement Analysis", "Test Environment Setup"],
            correct: 2,
            explain: "You must understand the requirements first — you can't write meaningful test cases for something you haven't analyzed."
          }
        },
        {
          id: "test-planning",
          title: "Test Planning",
          quick: "Deciding the WHAT, WHO, and HOW of testing before you actually start — your game plan.",
          body: `
            <p>A Test Plan is a document that answers: what are we testing, what are we NOT testing (scope), what approach/tools will we use, who is responsible for what, and what's our timeline.</p>
            <h4>Key parts of a Test Plan</h4>
            <ul>
              <li><strong>Scope:</strong> which features are in scope, and explicitly which are out of scope (very important to avoid confusion later).</li>
              <li><strong>Test Strategy:</strong> manual vs automated, which types of testing will be done (functional, regression, etc.).</li>
              <li><strong>Entry/Exit Criteria:</strong> conditions that must be true to START testing (e.g. "build is deployed to QA environment") and to consider testing DONE (e.g. "95% of test cases passed, no critical bugs open").</li>
              <li><strong>Risks:</strong> what could go wrong (e.g. "third-party payment API might be unstable") and how you'll handle it.</li>
              <li><strong>Resources & Schedule:</strong> who's doing what, and by when.</li>
            </ul>
            <p><strong>Why this matters for your job:</strong> even as a junior tester, you'll be expected to understand a test plan written by a senior QA or lead, and to contribute test cases that fit within its defined scope.</p>
          `
        },
        {
          id: "test-design",
          title: "Test Design",
          quick: "The techniques for figuring out WHAT to test, so you cover the important cases without testing forever.",
          body: `
            <p>You can never test every possible input — Test Design techniques help you pick a smart, manageable set of test cases that still catch most real bugs.</p>
            <h4>Equivalence Partitioning</h4>
            <p>Group inputs into "classes" that should behave the same way, then test just one value from each group instead of every possible value. Example: an age field accepting 18-60. Instead of testing every number from 18-60, test one valid value (e.g. 30), one below range (17), one above range (61).</p>
            <h4>Boundary Value Analysis</h4>
            <p>Bugs love to hide exactly at the edges. For a field accepting 18-60, specifically test 17, 18, 60, 61 — the values right at and just outside the boundary.</p>
            <h4>Decision Table Testing</h4>
            <p>When a result depends on multiple combined conditions (e.g. "discount applies IF user is a member AND cart total > $50"), a decision table lists every combination of true/false conditions and the expected outcome for each, so you don't miss a combination.</p>
            <h4>Error Guessing</h4>
            <p>Based on experience, intentionally trying things likely to break the system — empty fields, special characters, extremely long text, uploading the wrong file type.</p>
            <p><strong>Why this matters for your job:</strong> "Boundary Value Analysis" and "Equivalence Partitioning" are two of the single most commonly asked manual testing interview terms — know these cold, with an example ready.</p>
          `,
          quiz: {
            q: "An input field accepts ages 18 to 60. Using Boundary Value Analysis, which values should you test?",
            options: ["Only 18 and 60", "17, 18, 60, 61", "Every number from 18 to 60", "Only random values like 25, 40, 55"],
            correct: 1,
            explain: "Boundary Value Analysis focuses on the edges of valid ranges — just inside and just outside the boundary, since bugs often hide there."
          }
        },
        {
          id: "test-execution",
          title: "Test Execution",
          quick: "Actually running your test cases and recording exactly what happened, step by step.",
          body: `
            <p>This is where you follow each written test case exactly as documented, perform the steps in the actual application, and compare the actual result to the expected result.</p>
            <h4>What you record for each test case</h4>
            <ul>
              <li><strong>Status:</strong> Pass, Fail, Blocked (couldn't even attempt it, e.g. environment is down), or Skipped.</li>
              <li><strong>Actual result:</strong> what really happened.</li>
              <li><strong>Evidence:</strong> screenshots or logs, especially for failures.</li>
              <li><strong>Defect link:</strong> if it failed, link to the bug ticket you raised in Jira.</li>
            </ul>
            <h4>Test execution is iterative</h4>
            <p>You rarely execute a test suite just once. As developers fix bugs, you re-test (called "retesting") to confirm the fix works, and you re-run related tests (called "regression testing," covered later) to make sure the fix didn't break anything else.</p>
            <p><strong>Why this matters for your job:</strong> being precise and methodical here — not skipping steps, not guessing results — is literally the core skill of being a good manual tester, and it's what builds trust with your team.</p>
          `
        },
        {
          id: "defect-lifecycle",
          title: "Defect Lifecycle",
          quick: "The journey a bug takes from being discovered to being officially closed.",
          body: `
            <p>A defect (bug) doesn't just get found and forgotten — it moves through clear stages, usually tracked inside Jira.</p>
            <ol>
              <li><strong>New:</strong> tester finds and logs the bug.</li>
              <li><strong>Assigned:</strong> a developer is assigned to investigate/fix it.</li>
              <li><strong>Open/In Progress:</strong> the developer is actively working on a fix.</li>
              <li><strong>Fixed:</strong> developer believes it's resolved and hands it back.</li>
              <li><strong>Retest:</strong> the tester verifies the fix actually works.</li>
              <li><strong>Verified/Closed:</strong> confirmed fixed — bug closed.</li>
              <li><strong>Reopened:</strong> if the retest still shows the bug, it goes back to the developer instead of staying closed.</li>
            </ol>
            <h4>Other useful statuses</h4>
            <ul>
              <li><strong>Duplicate:</strong> the same bug was already logged by someone else.</li>
              <li><strong>Rejected/Not a bug:</strong> the behavior was actually intended, not a defect.</li>
              <li><strong>Deferred:</strong> valid bug, but the team decides to fix it later, not now.</li>
            </ul>
            <p><strong>Why this matters for your job:</strong> "Walk me through what happens after you find a bug" is an extremely common interview question — being able to recite this lifecycle confidently and naturally shows you understand the real QA workflow, not just theory.</p>
          `,
          quiz: {
            q: "A bug was marked 'Fixed' by the developer, but when you retest it, the issue still happens. What should you do?",
            options: ["Close the ticket anyway", "Mark it as Reopened and send it back", "Delete the ticket", "Ignore it since the developer said it's fixed"],
            correct: 1,
            explain: "If a retest fails, the defect should be Reopened — never trust a 'Fixed' status without verifying it yourself."
          }
        },
        {
          id: "bug-tracking",
          title: "Bug Tracking",
          quick: "Writing a bug report so clear that anyone — developer, manager, or another tester — instantly understands the problem.",
          body: `
            <p>A great bug report removes back-and-forth questions. A vague one ("login doesn't work") wastes everyone's time. Here's a strong structure to always follow:</p>
            <h4>The anatomy of a good bug report</h4>
            <ul>
              <li><strong>Title:</strong> short, specific. "Login fails with valid credentials on Chrome" — not "Login broken."</li>
              <li><strong>Environment:</strong> browser, OS, app version, URL/environment (staging vs production).</li>
              <li><strong>Steps to Reproduce:</strong> numbered, exact steps anyone could follow to see the bug themselves.</li>
              <li><strong>Expected Result:</strong> what should have happened.</li>
              <li><strong>Actual Result:</strong> what actually happened.</li>
              <li><strong>Severity:</strong> how badly it breaks the system (e.g. Critical = app crashes/data loss, Major = key feature broken, Minor = cosmetic issue).</li>
              <li><strong>Priority:</strong> how urgently it needs fixing (can differ from severity — a typo on the homepage is low severity but might be high priority if a VIP client just saw it).</li>
              <li><strong>Attachments:</strong> screenshot, screen recording, console logs.</li>
            </ul>
            <h4>Severity vs Priority — a classic interview trap</h4>
            <p>Severity = how bad the technical impact is. Priority = how urgently it should be fixed. They are NOT the same thing. A misspelled word on a splash page is low severity (doesn't break anything) but could be high priority (visible to every user, embarrassing to the brand).</p>
          `,
          quiz: {
            q: "What's the difference between Severity and Priority in a bug report?",
            options: ["They are the same thing", "Severity = technical impact, Priority = urgency to fix", "Priority is only set by developers", "Severity is decided by the customer"],
            correct: 1,
            explain: "Severity measures how serious the technical impact is. Priority measures how urgently it needs attention — these can differ."
          }
        },
        {
          id: "reporting",
          title: "Reporting",
          quick: "Summarizing test results into something stakeholders (often non-technical) can quickly understand.",
          body: `
            <p>After test execution, you need to communicate the results clearly — usually to people who don't want to read every individual test case, just the overall picture.</p>
            <h4>What a test summary report usually includes</h4>
            <ul>
              <li>Total test cases planned vs executed.</li>
              <li>Pass / Fail / Blocked counts (often shown as percentages or a simple chart).</li>
              <li>Number of defects found, broken down by severity.</li>
              <li>Key risks or areas not fully covered, and why.</li>
              <li>A clear recommendation: ready to release, or not, and why.</li>
            </ul>
            <h4>Daily status updates (common in Agile teams)</h4>
            <p>A short, simple message like: "Tested 12/15 stories today. 2 critical bugs found (linked below), both assigned to dev. On track to finish remaining 3 stories tomorrow." Clear, factual, no fluff.</p>
            <p><strong>Why this matters for your job:</strong> clear communication is just as valued as technical testing skill — interviewers often judge this through how clearly YOU explain your past testing experience to them.</p>
          `
        }
      ]
    },
    {
      id: "testing-types",
      title: "Testing Types",
      topics: [
        {
          id: "unit-testing",
          title: "Unit Testing",
          quick: "Testing the smallest possible piece of code (usually a single function/method) in complete isolation.",
          body: `
            <p>A "unit" is the smallest testable piece of code — typically one method or function. Unit testing checks that this one piece does exactly what it's supposed to, without involving the database, the UI, or other parts of the system.</p>
            <pre><code>// The method being tested
public int add(int a, int b) {
    return a + b;
}

// A unit test for it (using JUnit)
@Test
public void testAdd() {
    Calculator calc = new Calculator();
    assertEquals(5, calc.add(2, 3));
}</code></pre>
            <p><strong>Who usually writes these?</strong> Typically developers write unit tests for their own code, but understanding them matters for QA too — especially as SDETs increasingly contribute to or review unit tests.</p>
            <p><strong>Key trait:</strong> unit tests are fast (run in milliseconds) and isolated — if a unit test fails, you know the problem is in that exact function, not somewhere else in the system.</p>
          `
        },
        {
          id: "integration-testing",
          title: "Integration Testing",
          quick: "Testing how multiple pieces work TOGETHER, after each piece has already been unit tested individually.",
          body: `
            <p>Even if every individual piece (unit) works fine on its own, problems often appear only when pieces are connected — like two gears that each spin fine alone, but grind when meshed together. Integration testing checks these connections.</p>
            <h4>Example</h4>
            <p>A "Place Order" feature might involve: the Order Service, the Payment Service, and the Inventory Service. Each might pass its own unit tests perfectly, but integration testing checks: does placing an order correctly trigger a payment AND correctly reduce inventory, all together, in the right order?</p>
            <h4>Common integration testing approaches</h4>
            <ul>
              <li><strong>Big Bang:</strong> integrate everything at once and test (risky — hard to isolate where a failure came from).</li>
              <li><strong>Top-down:</strong> test from the highest-level module downward, using "stubs" (fake placeholders) for lower modules not yet built.</li>
              <li><strong>Bottom-up:</strong> test from the lowest-level modules upward, using "drivers" (fake callers) for upper modules not yet built.</li>
            </ul>
            <p><strong>Why this matters for your job:</strong> as a QA, you'll frequently test "flows" that touch multiple services — this IS integration testing, even if no one explicitly labels it that way day to day.</p>
          `
        },
        {
          id: "regression-testing",
          title: "Regression Testing",
          quick: "Re-running existing tests after a change, to make sure the change didn't accidentally break something that used to work.",
          body: `
            <p>"Regression" means going backward — a regression bug is something that used to work fine but broke because of a recent, unrelated change. Regression testing is specifically about catching these.</p>
            <h4>Why this happens so often</h4>
            <p>Software is interconnected. A developer fixes Bug A in the checkout page, but that change accidentally breaks the discount code feature that was working perfectly before. Without regression testing, this would only be discovered by real users — much worse than catching it before release.</p>
            <h4>How it's typically done</h4>
            <p>Teams maintain a "regression suite" — a set of test cases covering the most important, stable features of the app. After any new change, this suite is re-run (often automated, since running it manually every time would be very slow) to confirm nothing broke.</p>
            <p><strong>Why this matters for your job:</strong> this is the single biggest reason automation (Selenium, TestNG — coming up in Weeks 6-9) exists at all. Running hundreds of regression test cases by hand every release is unsustainable — automating them is the entire point of an SDET role.</p>
          `,
          quiz: {
            q: "A new feature is added, and an unrelated old feature that used to work now breaks. This is called a:",
            options: ["Unit test failure", "Regression bug", "Boundary error", "Integration success"],
            correct: 1,
            explain: "A regression bug is when previously working functionality breaks due to a new, often unrelated change."
          }
        },
        {
          id: "functional-testing",
          title: "Functional Testing",
          quick: "Checking that the application DOES what it's supposed to do, based on the requirements — ignoring how pretty or fast it looks.",
          body: `
            <p>Functional testing answers one question: does each feature work the way it was specified to work? Click the "Add to Cart" button — does the item actually get added? Submit a form with valid data — does it actually save?</p>
            <h4>This is different from Non-functional testing</h4>
            <p>Functional testing = WHAT the system does (does it work correctly). Non-functional testing = HOW WELL it does it (performance, security, usability, load handling — generally outside the scope of this specific roadmap, but good to know the distinction exists).</p>
            <h4>How functional test cases are usually written</h4>
            <pre><code>Test Case: Verify successful login with valid credentials
Precondition: User has a registered account
Steps:
  1. Navigate to login page
  2. Enter valid username
  3. Enter valid password
  4. Click "Login" button
Expected Result: User is redirected to the dashboard page</code></pre>
            <p><strong>Why this matters for your job:</strong> this is the bread-and-butter, day-to-day work of QA — and it's also exactly what you'll later automate with Selenium. Every functional test case you write manually now becomes the blueprint for an automated test script later.</p>
          `
        }
      ]
    },
    {
      id: "integrated-project-1",
      title: "Integrated Project (Functional Testing)",
      topics: [
        {
          id: "jira-project-setup",
          title: "Jira Project Setup",
          quick: "Setting up a fresh Jira project — the structure that all your sprint work will live inside.",
          body: `
            <p>This is hands-on practice: creating a Jira project (typically a "Scrum" template for sprint-based work), setting up issue types (Epic, Story, Task, Bug), and configuring a board so the team can visually track progress.</p>
            <p><strong>Why this matters for your job:</strong> understanding HOW a Jira project is structured (not just how to use an existing one) helps you in interviews when asked how your previous team organized work, and it's a useful skill if you ever join a small team or startup setting things up from scratch.</p>
          `
        },
        {
          id: "backlog-management",
          title: "Backlog Management",
          quick: "Keeping the master to-do list of all future work organized, prioritized, and ready to be picked up.",
          body: `
            <p>The backlog is where every idea, feature, and bug lives before it's scheduled into a sprint. Good backlog management means: items are clearly written, properly prioritized (most important/urgent near the top), and "groomed" regularly (reviewed, re-prioritized, broken down, or removed if no longer relevant).</p>
            <p><strong>Backlog grooming/refinement</strong> is a regular meeting where the team reviews upcoming backlog items together, asks clarifying questions, and makes sure items are detailed enough to actually start work on — this avoids the team picking up a sprint item that's too vague to begin.</p>
          `
        },
        {
          id: "user-stories",
          title: "User Stories",
          quick: "A short description of a feature written from the END USER's point of view, not the system's.",
          body: `
            <p>A User Story follows a simple, standard format:</p>
            <pre><code>As a [type of user],
I want [some goal],
so that [some reason/benefit].</code></pre>
            <p>Example: <em>"As a registered customer, I want to save items to a wishlist, so that I can purchase them later without searching again."</em></p>
            <h4>Acceptance Criteria — the part testers care about most</h4>
            <p>Every good user story comes with Acceptance Criteria: specific, testable conditions that must be true for the story to be considered "done." This is essentially a head-start on your test cases.</p>
            <pre><code>Acceptance Criteria:
- User must be logged in to add items to wishlist
- Wishlist icon shows a count of saved items
- Items remain in wishlist across sessions (after logout/login)
- Removing an item updates the count immediately</code></pre>
            <p><strong>Why this matters for your job:</strong> as a QA, you'll directly turn Acceptance Criteria into test cases — each criterion usually becomes at least one test case, sometimes several (positive case, negative case, edge case).</p>
          `
        },
        {
          id: "test-cases-project",
          title: "Test Cases (applied)",
          quick: "Applying everything from Test Design directly onto real user stories — your actual hands-on practice.",
          body: `
            <p>This is where you stop reading about test case writing and actually do it: take a real user story with Acceptance Criteria, and write a complete set of test cases covering positive paths (it works as expected), negative paths (it correctly rejects bad input), and edge cases (boundary values, unusual but valid scenarios).</p>
            <h4>A well-rounded set of test cases for "Add to Wishlist" might include</h4>
            <ul>
              <li>Logged-in user successfully adds an item (positive).</li>
              <li>Logged-out user attempts to add an item — should be prompted to log in (negative).</li>
              <li>User adds the same item twice — should not duplicate it (edge case).</li>
              <li>Wishlist count updates immediately after adding (UI verification).</li>
              <li>Item remains after logging out and back in (data persistence check).</li>
            </ul>
            <p><strong>Pro tip for interviews:</strong> when asked to "write test cases for X" live in an interview, always state your positive case first, then explicitly mention you're covering negative and edge cases too — this signals structured thinking, not random guessing.</p>
          `
        },
        {
          id: "sprint-planning",
          title: "Sprint Planning (applied)",
          quick: "Hands-on practice deciding what testing work fits into a sprint, and estimating how long it'll take.",
          body: `
            <p>During sprint planning, the team looks at backlog items and decides what's realistically achievable in the sprint, often using "story points" (a relative measure of effort/complexity, not actual hours) to estimate size. As a tester, you'd estimate how much time test case design + execution + automation will take for each story being pulled into the sprint.</p>
            <p><strong>A common mistake to avoid:</strong> underestimating testing time because "the feature looks simple." Always factor in time for negative/edge cases, retesting after bug fixes, and regression checks — not just the happy path.</p>
          `
        },
        {
          id: "retrospectives",
          title: "Retrospectives",
          quick: "A regular team check-in: what went well, what didn't, and what we'll change going forward.",
          body: `
            <p>At the end of a sprint, the team holds a Retrospective — a blame-free conversation structured around three simple questions: What went well? What didn't go well? What will we do differently next time?</p>
            <h4>A common simple format</h4>
            <table>
              <tr><th>Keep doing</th><th>Stop doing</th><th>Start doing</th></tr>
              <tr><td>Daily standups stayed short and focused</td><td>Picking up stories without clear acceptance criteria</td><td>Pairing testers with devs earlier in the sprint</td></tr>
            </table>
            <p><strong>Why this matters for your job:</strong> showing that you actively contribute to process improvement (not just execute tasks silently) makes you look like a more mature, team-oriented candidate in interviews.</p>
          `
        },
        {
          id: "status-reporting",
          title: "Status Reporting (applied)",
          quick: "Hands-on practice writing the kind of daily/sprint summary a real QA sends to their team or manager.",
          body: `
            <p>Practice writing a short daily update and a sprint-end summary, using the structure covered earlier in "Reporting." The skill here is brevity with substance — busy stakeholders want the headline first, details only if needed.</p>
            <pre><code>Daily Update – June 24
- Completed: 8/10 test cases for "Wishlist" story (all passed)
- Found: 1 bug — wishlist count doesn't update without page refresh (JIRA-245, Major)
- Blocked: none
- Plan for tomorrow: finish remaining 2 test cases, start regression pass</code></pre>
          `
        }
      ]
    },
    {
      id: "assessment-ft",
      title: "Assessment",
      topics: [
        {
          id: "functional-testing-ict",
          title: "Functional Testing ICT (Checkpoint)",
          quick: "The Week 4–5 checkpoint proving you can run an actual QA process end-to-end, not just define terms.",
          body: `
            <p>"ICT" here means an Integrated/Individual Comprehensive Test — essentially a practical exam covering everything from this phase. Before moving on, make sure you can confidently:</p>
            <ul>
              <li>Explain the full STLC and Defect Lifecycle from memory, in order.</li>
              <li>Write a complete, well-structured test case AND a clear bug report from scratch.</li>
              <li>Apply Boundary Value Analysis and Equivalence Partitioning to a sample input field.</li>
              <li>Explain the difference between Unit, Integration, Regression, and Functional testing clearly and correctly — this exact question shows up constantly in interviews.</li>
              <li>Navigate Jira comfortably: create a story, add acceptance criteria, log a bug, link it to a story.</li>
            </ul>
          `
        }
      ]
    },
    {
      id: "genai",
      title: "GenAI: Prompt Engineering",
      topics: [
        {
          id: "genai-fundamentals",
          title: "GenAI Fundamentals",
          quick: "What Generative AI actually is, in plain terms — and why it matters for a tester's day-to-day work now.",
          body: `
            <p>Generative AI (GenAI) refers to AI systems that can CREATE new content — text, code, images — rather than just analyzing existing data. Tools like ChatGPT or Claude are GenAI; they generate new text in response to your input ("prompt").</p>
            <h4>How it loosely works (no math needed)</h4>
            <p>These models are trained on enormous amounts of text and learn patterns of language so well that they can predict, piece by piece, what a coherent, relevant response should look like — given your input. They don't "know" facts the way a database does; they generate plausible, pattern-based responses, which is why they can occasionally be confidently wrong (this is called "hallucination").</p>
            <h4>Why testers specifically need to care about this now</h4>
            <ul>
              <li>GenAI tools (like GitHub Copilot, covered next) are becoming standard in writing test scripts faster.</li>
              <li>Some companies are now testing AI-powered FEATURES themselves (chatbots, recommendation engines) — which requires new testing thinking, since outputs aren't always 100% deterministic.</li>
              <li>Knowing how to prompt well is becoming as basic a skill as knowing how to use a search engine.</li>
            </ul>
          `
        },
        {
          id: "responsible-ai",
          title: "Responsible AI",
          quick: "Using AI tools thoughtfully — being aware of their limits, biases, and the ethical lines around their use.",
          body: `
            <p>As AI tools become part of daily work, understanding their limitations responsibly is just as important as knowing how to use them.</p>
            <h4>Key things to know</h4>
            <ul>
              <li><strong>Hallucination:</strong> AI can generate confident-sounding but factually wrong answers. Always verify critical facts, especially in technical or legal contexts.</li>
              <li><strong>Bias:</strong> since AI learns from existing data (which reflects real-world human biases), its outputs can sometimes reflect or amplify those biases unintentionally.</li>
              <li><strong>Data privacy:</strong> avoid pasting confidential company data, customer information, or credentials into public AI tools unless your company has explicitly approved and configured that tool for such use.</li>
              <li><strong>Accountability:</strong> AI-generated code or test cases still need human review before being trusted in production — you, not the AI, are responsible for what you ship.</li>
            </ul>
            <p><strong>Why this matters for your job:</strong> as companies adopt Copilot and similar tools in QA workflows, being someone who uses AI thoughtfully (verifying outputs, not blindly trusting them) is a real, valued professional trait — and a good thing to mention in interviews.</p>
          `
        },
        {
          id: "prompt-engineering",
          title: "Prompt Engineering",
          quick: "The skill of writing clear, specific instructions to get useful, accurate output from an AI tool.",
          body: `
            <p>"Garbage in, garbage out" applies directly to AI: a vague prompt gets a vague, generic answer. A specific, well-structured prompt gets a far more useful one.</p>
            <h4>Weak vs strong prompt example</h4>
            <p><strong>Weak:</strong> "Write a test case for login."</p>
            <p><strong>Strong:</strong> "Write 5 functional test cases for a login page that requires email and password. Include one valid login, one invalid password, one empty email field, and one SQL-injection attempt. Format as a table with Test Case ID, Steps, Expected Result."</p>
            <h4>Core techniques</h4>
            <ul>
              <li><strong>Be specific:</strong> state the exact format, length, and context you want.</li>
              <li><strong>Give context/role:</strong> "Act as a senior QA engineer reviewing this test plan..." often improves the relevance of the response.</li>
              <li><strong>Provide examples:</strong> showing the AI one example of the format you want ("few-shot prompting") dramatically improves consistency.</li>
              <li><strong>Iterate:</strong> treat it as a conversation — refine your prompt based on what you get back, rather than expecting perfection on the first try.</li>
            </ul>
            <p><strong>Why this matters for your job:</strong> good prompt engineering directly speeds up writing test cases, generating test data, and even debugging automation scripts — increasingly an expected skill, not just a nice-to-have, for SDET roles.</p>
          `,
          quiz: {
            q: "Which prompt is more likely to get a useful, specific result from an AI tool?",
            options: ["'Write some tests'", "'Help with QA'", "'Write 5 functional test cases for a login form, covering valid login, invalid password, and empty fields, formatted as a table'", "'Test case please'"],
            correct: 2,
            explain: "Specific prompts that define scope, examples to cover, and desired format consistently produce far more useful AI output than vague requests."
          }
        }
      ]
    },
    {
      id: "github-copilot",
      title: "GenAI: GitHub Copilot",
      topics: [
        {
          id: "copilot-basics",
          title: "Copilot Basics",
          quick: "An AI assistant built into your code editor that suggests code as you type, based on context.",
          body: `
            <p>GitHub Copilot reads the code you're already writing (and comments you leave) and suggests the next lines — sometimes a single line, sometimes whole functions — which you can accept, reject, or edit.</p>
            <h4>A simple example</h4>
            <pre><code>// Type a comment describing what you want:
// function to check if a string is a palindrome

// Copilot suggests:
public static boolean isPalindrome(String str) {
    String reversed = new StringBuilder(str).reverse().toString();
    return str.equalsIgnoreCase(reversed);
}</code></pre>
            <p><strong>Important mindset:</strong> Copilot is a fast first-draft generator, not an infallible expert. Always read and understand suggested code before accepting it — especially in test automation, where a wrong assertion could let real bugs slip through silently.</p>
          `
        },
        {
          id: "ai-coding",
          title: "AI Coding (with Copilot)",
          quick: "Practical ways Copilot speeds up everyday coding tasks you'll do as an SDET.",
          body: `
            <ul>
              <li><strong>Boilerplate generation:</strong> writing repetitive setup code (like Page Object class skeletons) much faster.</li>
              <li><strong>Test data generation:</strong> quickly generating sample JSON, sample user records, or edge-case input values.</li>
              <li><strong>Explaining unfamiliar code:</strong> ask Copilot Chat to explain what a confusing block of legacy code does.</li>
              <li><strong>Refactoring suggestions:</strong> spotting repeated code and proposing a cleaner, reusable version.</li>
            </ul>
            <p><strong>Realistic interview answer:</strong> "I use Copilot to speed up writing repetitive code like locators and test data setup, but I always review and adjust assertions myself, since test correctness is my responsibility, not the AI's."</p>
          `
        },
        {
          id: "automation-use-cases",
          title: "Automation Use Cases (GenAI)",
          quick: "Where AI tools genuinely help within test automation work specifically.",
          body: `
            <ul>
              <li>Generating a first draft of Selenium locators or Page Object methods from a description of the page.</li>
              <li>Suggesting TestNG assertions based on a described scenario.</li>
              <li>Converting manual test case steps into a skeleton automated test script.</li>
              <li>Generating realistic-looking test data (names, emails, addresses) for data-driven tests.</li>
              <li>Drafting Gherkin feature files (Week 12, BDD) from a plain-English user story.</li>
            </ul>
            <p><strong>The honest limitation:</strong> AI doesn't know YOUR application's actual HTML structure or business rules — it can draft a plausible starting point, but you still need to verify locators against the real page and adjust logic to match actual requirements.</p>
          `
        },
        {
          id: "copilot-for-testing",
          title: "Copilot for Testing",
          quick: "Specific ways Copilot accelerates the QA/testing side of the job, distinct from general coding.",
          body: `
            <p>Beyond writing automation code, Copilot (and GenAI tools generally) can help with:</p>
            <ul>
              <li><strong>Generating test case ideas:</strong> describe a feature, ask for edge cases you might have missed.</li>
              <li><strong>Writing assertions faster:</strong> describe expected behavior in a comment, let it draft the assertion code.</li>
              <li><strong>Summarizing bug reports:</strong> turning a long, messy bug description into a clean, structured ticket.</li>
              <li><strong>Generating mock API responses:</strong> useful for testing how your app handles different response shapes before a real backend is ready.</li>
            </ul>
            <p><strong>Why this matters for your job:</strong> employers increasingly expect SDETs to use these tools productively — being able to say "I use AI tools to accelerate repetitive testing work while still validating everything myself" is a strong, modern answer in interviews.</p>
          `
        }
      ]
    }
  ]
});
