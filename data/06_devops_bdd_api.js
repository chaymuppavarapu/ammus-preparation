window.ROADMAP_DATA.push({
  id: "w9-13",
  phase: "Weeks 9–13",
  title: "Framework, DevOps, BDD & API",
  groups: [
    {
      id: "framework-design",
      title: "Automation Framework Design",
      topics: [
        {
          id: "hybrid-framework",
          title: "Hybrid Framework",
          quick: "A framework that combines multiple approaches (POM + data-driven + keyword-driven, etc.) instead of relying on just one rigid style.",
          body: `
            <p>By this point you've learned several individual pieces: POM, data-driven testing, TestNG. A "framework" is what you get when you combine all these pieces into one cohesive, reusable system that the whole team can build tests on top of consistently. A "Hybrid" framework specifically means mixing more than one design approach to get the best of each.</p>
            <h4>Typical structure of a Hybrid Framework</h4>
            <pre><code>src/
 ├─ pages/          (Page Object classes — one per page)
 ├─ tests/          (actual @Test methods, organized by feature)
 ├─ utils/          (reusable helper methods — see Reusable Components below)
 ├─ data/           (Excel/CSV/JSON test data files)
 ├─ reports/        (generated test execution reports)
 └─ config/         (environment URLs, browser settings, credentials)</code></pre>
            <h4>Why "hybrid" specifically</h4>
            <p>Pure data-driven frameworks are great for varying inputs but don't organize page logic well on their own. Pure POM organizes pages well but doesn't inherently handle varying data. A Hybrid framework layers POM (for structure) + Data-Driven (for varying inputs) + sometimes Keyword-Driven (where test steps are described in plain English/Excel and mapped to code, letting non-coders contribute test cases).</p>
            <p><strong>Why this matters for your job:</strong> "Describe the automation framework you've worked with" is close to a guaranteed interview question — being able to clearly draw out a folder structure like the one above, and explain WHY each piece exists, demonstrates real understanding rather than memorized buzzwords.</p>
          `
        },
        {
          id: "reusable-components",
          title: "Reusable Components",
          quick: "Writing common actions ONCE, in a shared place, so you never copy-paste the same logic across dozens of tests.",
          body: `
            <p>If 50 different tests all need to click a button and wait for it first, writing that wait-then-click logic 50 separate times is wasteful and a maintenance nightmare. Reusable components solve this by centralizing common actions into helper methods used everywhere.</p>
            <h4>Example: a reusable "click with wait" helper</h4>
            <pre><code>public class ActionUtils {
    WebDriver driver;
    WebDriverWait wait;

    public ActionUtils(WebDriver driver) {
        this.driver = driver;
        this.wait = new WebDriverWait(driver, Duration.ofSeconds(10));
    }

    public void clickWhenReady(By locator) {
        WebElement element = wait.until(ExpectedConditions.elementToBeClickable(locator));
        element.click();
    }

    public void typeText(By locator, String text) {
        WebElement element = wait.until(ExpectedConditions.visibilityOfElementLocated(locator));
        element.clear();
        element.sendKeys(text);
    }
}</code></pre>
            <p>Now every Page Object class can simply call <code>actionUtils.clickWhenReady(loginButton)</code> instead of repeating the wait-and-click pattern manually each time.</p>
            <h4>A common base class pattern</h4>
            <p>Many frameworks create a <code>BasePage</code> class that all Page Objects extend, containing shared methods like waits, screenshot capture, or scrolling — avoiding repetition across every single page class.</p>
            <p><strong>Why this matters for your job:</strong> this is the difference between automation code that scales cleanly to hundreds of tests, versus a tangled mess. It's directly assessed in the Hackathon Project coming up.</p>
          `
        },
        {
          id: "framework-utilities",
          title: "Utilities",
          quick: "Small, general-purpose helper tools your framework needs constantly — config readers, screenshot helpers, logging, etc.",
          body: `
            <p>Beyond reusable browser actions, a real framework needs supporting "utility" classes that handle housekeeping tasks.</p>
            <h4>Common utility classes in a real framework</h4>
            <ul>
              <li><strong>ConfigReader:</strong> reads settings (base URL, browser type, timeouts) from a properties/config file, instead of hardcoding them inside test code.</li>
              <li><strong>ScreenshotUtil:</strong> captures and saves a screenshot, typically used on test failure.</li>
              <li><strong>ExcelUtil:</strong> wraps your Apache POI logic into simple reusable methods like <code>getData(sheetName, row, col)</code>.</li>
              <li><strong>LogUtil:</strong> writes structured log messages as tests run, helping you debug failures after the fact without re-running everything.</li>
            </ul>
            <pre><code>// Example: reading config instead of hardcoding
Properties config = new Properties();
config.load(new FileInputStream("config.properties"));
String baseUrl = config.getProperty("baseUrl");
driver.get(baseUrl);</code></pre>
            <p><strong>Why this matters for your job:</strong> hardcoding values like URLs directly in test code means changing environments (e.g. testing vs staging vs production) requires editing code everywhere. Reading from config means changing ONE file.</p>
          `
        },
        {
          id: "framework-reporting",
          title: "Reporting (Framework-level)",
          quick: "Going beyond TestNG's default report to build clear, shareable results that non-technical stakeholders can understand at a glance.",
          body: `
            <p>You met basic TestNG reporting earlier. At the framework level, teams typically integrate a richer reporting library (commonly <strong>ExtentReports</strong>) that produces a polished, visual HTML report — including embedded screenshots for failed tests, execution time per test, and pass/fail breakdowns by category.</p>
            <pre><code>ExtentReports extent = new ExtentReports();
ExtentTest test = extent.createTest("Login Test");

test.log(Status.PASS, "Login successful");
test.log(Status.FAIL, "Dashboard did not load");
extent.flush(); // generates the final HTML report</code></pre>
            <p>Connecting this to a TestNG <strong>Listener</strong> (mentioned earlier) means reports get populated automatically as tests run — no manual logging needed inside every single test method.</p>
            <p><strong>Why this matters for your job:</strong> a framework that produces clean, evidence-backed reports is what allows a non-technical manager to glance at a dashboard and instantly know if a release is safe to ship — this is a real, valued business outcome of your automation work, not just a "nice to have."</p>
          `
        }
      ]
    },
    {
      id: "framework-project",
      title: "Project",
      topics: [
        {
          id: "hackathon-project",
          title: "Hackathon Project",
          quick: "A timed, intensive project where you build a working automation framework largely from scratch — your biggest hands-on milestone so far.",
          body: `
            <p>This is where everything (Selenium, POM, TestNG, data-driven testing, utilities) comes together into one real, working deliverable, usually under time pressure — simulating a real-world sprint deadline.</p>
            <h4>What a strong Hackathon submission typically demonstrates</h4>
            <ul>
              <li>A clear, organized folder structure (pages, tests, utils, data, config).</li>
              <li>At least one full data-driven test flow (e.g. login with multiple Excel-sourced credential sets).</li>
              <li>Proper waits — no Thread.sleep() scattered through the code.</li>
              <li>A generated report at the end (TestNG default or ExtentReports) showing clear pass/fail results.</li>
              <li>Code that's readable — sensible naming, no giant duplicated blocks.</li>
            </ul>
            <p><strong>Interview tip:</strong> this Hackathon Project becomes one of your best concrete interview answers. Be ready to describe it in detail: what it tested, how you structured it, and at least one real problem you ran into and how you solved it — interviewers consistently respond better to specific stories than generic statements.</p>
          `
        },
        {
          id: "mentor-reviews",
          title: "Mentor Reviews",
          quick: "Getting structured feedback on your project from someone more experienced — treat this like a real code review at work.",
          body: `
            <p>A mentor review is essentially a practice run for the code reviews you'll receive constantly in a real job. Expect feedback on things like: naming conventions, whether your locators are stable, whether your waits are correct, and whether your code avoids unnecessary duplication.</p>
            <p><strong>The most valuable mindset here:</strong> don't treat feedback defensively. Ask "why" when something is flagged — understanding the reasoning behind a suggested change is what actually improves your skill, far more than just applying the fix without understanding it.</p>
          `
        }
      ]
    },
    {
      id: "devops",
      title: "DevOps: Git",
      topics: [
        {
          id: "git-repositories",
          title: "Repositories",
          quick: "A repository (\"repo\") is a project folder that Git tracks — recording every change ever made to its files over time.",
          body: `
            <p>Git is a "version control system" — it remembers every saved snapshot ("commit") of your code over time, letting you see history, undo mistakes, and collaborate without overwriting each other's work.</p>
            <h4>Core commands you'll use constantly</h4>
            <pre><code>git init                      # turn a folder into a Git repository
git clone &lt;url&gt;               # copy an existing repo to your computer
git status                    # see what's changed since the last commit
git add .                     # stage all changed files for the next commit
git commit -m "message"       # save a snapshot with a description
git push                      # upload your commits to the remote (e.g. GitHub)
git pull                      # download and merge the latest changes from remote</code></pre>
            <h4>Local vs Remote</h4>
            <p>Your <strong>local</strong> repository lives on your own computer. The <strong>remote</strong> repository (commonly hosted on GitHub) is the shared version everyone on the team pushes to and pulls from — like a shared, central master copy.</p>
            <p><strong>Why this matters for your job:</strong> every automation framework you build lives in a Git repo, and your CI/CD pipeline (Jenkins, coming up) pulls your latest code from this repo automatically to run tests.</p>
          `
        },
        {
          id: "git-branching",
          title: "Branching",
          quick: "Working on a separate, isolated copy of the code, so your in-progress changes don't disturb the stable main version until you're ready.",
          body: `
            <p>A branch is like a parallel timeline of your code. The "main" (or "master") branch usually holds the stable, working version. When you want to add a new feature or fix something, you create a new branch off of main, make your changes there safely, and merge them back once they're tested and ready.</p>
            <pre><code>git branch feature-login-tests        # create a new branch
git checkout feature-login-tests      # switch to it
# or in one step:
git checkout -b feature-login-tests

# ...make changes, commit them...

git checkout main                     # switch back to main
git merge feature-login-tests         # bring your changes into main</code></pre>
            <h4>Merge Conflicts</h4>
            <p>If two people changed the SAME lines of the SAME file differently, Git can't automatically decide which version is correct — it flags a "merge conflict" and asks you to manually choose (or combine) the correct final version.</p>
            <pre><code>&lt;&lt;&lt;&lt;&lt;&lt;&lt; HEAD
your version of the line
=======
their version of the line
&gt;&gt;&gt;&gt;&gt;&gt;&gt; feature-branch</code></pre>
            <p>You edit the file to keep the correct content, remove those marker lines, then commit the resolved version.</p>
            <h4>Pull Requests (PRs)</h4>
            <p>Before merging a branch into main on platforms like GitHub, teams typically open a Pull Request — a formal request asking teammates to review your changes before they're approved and merged. This is standard professional practice, not optional ceremony.</p>
            <p><strong>Why this matters for your job:</strong> "Have you used Git branching and resolved merge conflicts?" is an extremely common interview question — having even one real example (even from this training) makes your answer concrete.</p>
          `,
          quiz: {
            q: "What's a merge conflict?",
            options: ["When Git crashes", "When two people changed the same lines of the same file differently, and Git needs you to manually choose the correct version", "When you forget to commit", "When a branch is deleted accidentally"],
            correct: 1,
            explain: "Git can automatically merge changes to different parts of a file, but when the SAME lines are changed differently, it cannot decide for you — you must resolve it manually."
          }
        }
      ]
    },
    {
      id: "devops-maven",
      title: "DevOps: Maven",
      topics: [
        {
          id: "build-management",
          title: "Build Management (Maven)",
          quick: "A tool that manages your project's dependencies (external libraries) and automates compiling/running/packaging your code.",
          body: `
            <p>Your Selenium project needs external libraries (Selenium itself, TestNG, Apache POI) to function. Maven automatically downloads the exact right versions of these libraries for you, and standardizes how a Java project is built and run — instead of you manually hunting down and managing .jar files yourself.</p>
            <h4>The pom.xml file — the heart of a Maven project</h4>
            <pre><code>&lt;project&gt;
    &lt;dependencies&gt;
        &lt;dependency&gt;
            &lt;groupId&gt;org.seleniumhq.selenium&lt;/groupId&gt;
            &lt;artifactId&gt;selenium-java&lt;/artifactId&gt;
            &lt;version&gt;4.21.0&lt;/version&gt;
        &lt;/dependency&gt;
        &lt;dependency&gt;
            &lt;groupId&gt;org.testng&lt;/groupId&gt;
            &lt;artifactId&gt;testng&lt;/artifactId&gt;
            &lt;version&gt;7.10.2&lt;/version&gt;
        &lt;/dependency&gt;
    &lt;/dependencies&gt;
&lt;/project&gt;</code></pre>
            <p>You simply declare WHAT you need (and which version), and Maven handles downloading it and making it available to your code — including any other libraries THAT library depends on internally (called "transitive dependencies").</p>
            <h4>Common Maven commands</h4>
            <pre><code>mvn clean       # delete previously compiled files, start fresh
mvn compile     # compile the source code
mvn test        # run the tests (typically driven by testng.xml)
mvn package     # bundle everything into a runnable .jar file</code></pre>
            <p><strong>Why this matters for your job:</strong> Jenkins (next topic) will typically run a Maven command like <code>mvn clean test</code> as the actual step that triggers your whole automated test suite within a CI/CD pipeline.</p>
          `
        }
      ]
    },
    {
      id: "devops-jenkins",
      title: "DevOps: Jenkins",
      topics: [
        {
          id: "cicd",
          title: "CI/CD with Jenkins",
          quick: "Automatically building and testing code every time someone pushes a change — catching problems within minutes instead of days.",
          body: `
            <p><strong>CI (Continuous Integration):</strong> every time a developer pushes new code, it's automatically built and tested right away — catching integration problems immediately instead of discovering them weeks later when changes pile up. <strong>CD (Continuous Delivery/Deployment):</strong> extending that automation further, so code that passes all tests can be automatically prepared for (or directly pushed to) release.</p>
            <h4>Jenkins' role in this</h4>
            <p>Jenkins is a widely-used automation server that watches your Git repository, and whenever new code is pushed, it automatically: pulls the latest code → builds it (often via Maven) → runs your automated tests (your Selenium/TestNG suite) → reports the results, often notifying the team if anything failed.</p>
            <h4>A simplified Jenkins pipeline concept</h4>
            <pre><code>pipeline {
    agent any
    stages {
        stage('Checkout') {
            steps { git 'https://github.com/yourrepo/project.git' }
        }
        stage('Build') {
            steps { sh 'mvn clean compile' }
        }
        stage('Test') {
            steps { sh 'mvn test' }
        }
        stage('Report') {
            steps { echo 'Publishing test results...' }
        }
    }
}</code></pre>
            <p>Read this top to bottom as: "get the latest code, build it, run the tests, then publish the results" — all automatically, with zero manual steps, every single time code changes.</p>
            <p><strong>Why this matters for your job:</strong> this is literally what "continuous testing" means in a modern company — your automated test suite isn't useful sitting on your laptop; its real value comes from running automatically on every code change, catching regressions within minutes. Understanding this pipeline conceptually is essential, even if you're not the one configuring Jenkins itself in a junior role.</p>
          `
        }
      ]
    },
    {
      id: "selenium-grid-section",
      title: "DevOps: Selenium Grid",
      topics: [
        {
          id: "selenium-grid",
          title: "Selenium Grid",
          quick: "Running your automated tests across MULTIPLE machines/browsers AT THE SAME TIME, instead of one by one on your own laptop.",
          body: `
            <p>Imagine needing to verify your app works correctly on Chrome, Firefox, and Edge, across both Windows and Mac. Running all those combinations one-by-one on your own machine would take forever. Selenium Grid lets you distribute your tests across many machines (real or virtual) simultaneously.</p>
            <h4>The Hub-and-Node concept</h4>
            <p>A central <strong>Hub</strong> receives your test requests and distributes them out to multiple <strong>Nodes</strong> — separate machines (or containers) each running a different browser/OS combination. Your test code talks to the Hub; the Hub figures out which Node should actually execute that specific test.</p>
            <pre><code>WebDriver driver = new RemoteWebDriver(
    new URL("http://hub-address:4444/wd/hub"),
    new ChromeOptions()
);
// this same test code can run on ANY node the hub assigns it to</code></pre>
            <h4>Why this matters in practice</h4>
            <ul>
              <li><strong>Speed:</strong> running 50 tests in parallel across 5 machines finishes roughly 5x faster than running them one at a time.</li>
              <li><strong>Cross-browser coverage:</strong> easily test the exact same suite against Chrome, Firefox, and Edge without manually switching setups.</li>
            </ul>
            <p>In modern setups, Selenium Grid is often run using Docker containers (Week 12-13's Docker topic connects directly here) rather than physical machines — making it fast and easy to spin up many disposable browser environments.</p>
          `
        }
      ]
    },
    {
      id: "integrated-automation-project",
      title: "Integrated Automation Project",
      topics: [
        {
          id: "integrated-automation-project-topic",
          title: "Integrated Automation Project",
          quick: "Tying Git, Maven, Jenkins, and Selenium Grid together into one real, end-to-end working pipeline.",
          body: `
            <p>This project is about proving the FULL chain works together, not just each piece in isolation: code lives in Git → Maven manages dependencies and builds it → Jenkins automatically triggers the build and test run on every push → tests (optionally) run across Selenium Grid for speed/coverage → results get reported back to the team.</p>
            <p><strong>Why this matters for your job:</strong> this is essentially a simplified version of what a real "DevOps-integrated QA pipeline" looks like at almost any modern tech company. Being able to describe this full flow in an interview — even from a training project — signals that you understand how automation fits into the bigger software delivery picture, not just how to write a single Selenium script in isolation.</p>
          `
        }
      ]
    },
    {
      id: "bdd",
      title: "BDD: Cucumber",
      topics: [
        {
          id: "gherkin",
          title: "Gherkin",
          quick: "A plain-English, structured language for writing test scenarios — readable by both technical AND non-technical people.",
          body: `
            <p>Behavior-Driven Development (BDD) is built on the idea that tests should be written in language that business stakeholders, not just engineers, can read and understand. Gherkin is the specific syntax used to write these readable scenarios.</p>
            <h4>The core keywords</h4>
            <pre><code>Feature: Login functionality

  Scenario: Successful login with valid credentials
    Given the user is on the login page
    When the user enters valid username and password
    And the user clicks the login button
    Then the user should be redirected to the dashboard</code></pre>
            <p><strong>Given</strong> sets up the starting context. <strong>When</strong> describes the action taken. <strong>Then</strong> describes the expected outcome. <strong>And</strong> simply chains additional steps onto any of the above.</p>
            <h4>Scenario Outline — Gherkin's version of data-driven testing</h4>
            <pre><code>Scenario Outline: Login attempts with different credentials
    Given the user is on the login page
    When the user enters "&lt;username&gt;" and "&lt;password&gt;"
    Then the result should be "&lt;result&gt;"

    Examples:
      | username | password    | result  |
      | asha     | correctPass | success |
      | asha     | wrongPass   | failure |</code></pre>
            <p>This runs the same scenario once per row in the Examples table — directly mirroring the data-driven concept you already learned, just expressed in Gherkin's readable format.</p>
            <p><strong>Why this matters for your job:</strong> Gherkin bridges the gap between Product Owners/Business Analysts (who write Acceptance Criteria, Week 4-5) and your actual automated tests — a feature file can literally BE a refined version of the acceptance criteria.</p>
          `
        },
        {
          id: "feature-files",
          title: "Feature Files",
          quick: "The actual .feature files where Gherkin scenarios are written and saved — Cucumber's main input.",
          body: `
            <p>A Feature File is simply a text file (with a .feature extension) containing one or more related Gherkin scenarios, grouped under a single Feature heading. Cucumber (the tool that runs Gherkin-based tests) reads these files to know what to test.</p>
            <pre><code>Feature: Shopping Cart

  Scenario: Add item to cart
    Given the user is viewing a product page
    When the user clicks "Add to Cart"
    Then the cart icon should show 1 item

  Scenario: Remove item from cart
    Given the user has 1 item in their cart
    When the user clicks "Remove" on that item
    Then the cart icon should show 0 items</code></pre>
            <p>One feature file usually covers one cohesive piece of functionality (here, "Shopping Cart"), containing multiple related scenarios — this organization mirrors how user stories were broken down back in Week 4-5.</p>
          `
        },
        {
          id: "step-definitions",
          title: "Step Definitions",
          quick: "The actual Java code that connects each plain-English Gherkin line to real Selenium actions.",
          body: `
            <p>A Feature File alone is just text — it doesn't know how to actually click anything. Step Definitions are Java methods that match each Gherkin line (using a special annotation) and contain the real Selenium code to execute that step.</p>
            <pre><code>public class LoginSteps {

    WebDriver driver;

    @Given("the user is on the login page")
    public void userIsOnLoginPage() {
        driver.get("https://example.com/login");
    }

    @When("the user enters {string} and {string}")
    public void userEntersCredentials(String username, String password) {
        driver.findElement(By.id("username")).sendKeys(username);
        driver.findElement(By.id("password")).sendKeys(password);
        driver.findElement(By.id("loginBtn")).click();
    }

    @Then("the result should be {string}")
    public void verifyResult(String expectedResult) {
        // Assertion logic comparing actual outcome to expectedResult
    }
}</code></pre>
            <p>Notice the text inside the annotations (<code>@Given("the user is on the login page")</code>) must match the wording in your Feature File exactly (Cucumber matches them using pattern matching, including the <code>{string}</code> placeholders for dynamic values like username/password).</p>
            <h4>The full picture: how it all connects</h4>
            <p>Feature File (plain English, written collaboratively with the team) → Step Definitions (Java code matching each line) → underlying Selenium/WebDriver code (the actual browser automation, using everything you've already learned: locators, waits, POM).</p>
            <p><strong>Why this matters for your job:</strong> BDD with Cucumber is heavily used in companies that want business stakeholders involved in defining test scenarios. Knowing how Feature Files and Step Definitions connect is a common practical interview topic, especially for roles explicitly mentioning "BDD" or "Cucumber" in the job description.</p>
          `,
          quiz: {
            q: "What's the relationship between a Feature File and Step Definitions?",
            options: ["They are the same file", "Feature Files contain plain-English scenarios; Step Definitions contain the Java code that executes each line", "Step Definitions replace the need for Selenium", "Feature Files run automatically without any code"],
            correct: 1,
            explain: "Feature Files describe WHAT should happen in plain English; Step Definitions are the Java methods that actually DO it, using underlying Selenium code."
          }
        }
      ]
    },
    {
      id: "api-testing",
      title: "API Testing",
      topics: [
        {
          id: "postman",
          title: "Postman",
          quick: "A tool for manually sending requests to an API and inspecting the response — no code required.",
          body: `
            <p>Before you automate API tests in code, Postman lets you explore and manually test an API by sending requests and viewing responses through a simple visual interface — extremely useful for understanding an API before writing any automation against it.</p>
            <h4>The basics of an HTTP request</h4>
            <ul>
              <li><strong>GET:</strong> retrieve data (e.g. get a list of users) — doesn't change anything on the server.</li>
              <li><strong>POST:</strong> create new data (e.g. create a new user).</li>
              <li><strong>PUT:</strong> update existing data, usually replacing it entirely.</li>
              <li><strong>PATCH:</strong> update existing data partially (just specific fields).</li>
              <li><strong>DELETE:</strong> remove data.</li>
            </ul>
            <h4>Status codes — what the response tells you</h4>
            <ul>
              <li><strong>200 OK:</strong> request succeeded.</li>
              <li><strong>201 Created:</strong> something new was successfully created.</li>
              <li><strong>400 Bad Request:</strong> the request itself was malformed/invalid.</li>
              <li><strong>401 Unauthorized:</strong> missing or invalid authentication.</li>
              <li><strong>404 Not Found:</strong> the requested resource doesn't exist.</li>
              <li><strong>500 Internal Server Error:</strong> something broke on the server's side.</li>
            </ul>
            <h4>A typical Postman workflow</h4>
            <p>Choose a method (e.g. POST) → enter the URL (endpoint) → add any needed headers (like authentication tokens) → add a request body (the data you're sending, usually in JSON format) → hit Send → inspect the response status code and body.</p>
            <pre><code>// Example request body for creating a user (POST)
{
  "name": "Asha",
  "email": "asha@mail.com"
}</code></pre>
            <p><strong>Why this matters for your job:</strong> API testing is often faster and more stable than UI testing (no browser rendering, no flaky locators) — many teams test the same business logic at both the API level (fast, frequent) and the UI level (fewer, slower, full end-to-end checks).</p>
          `,
          quiz: {
            q: "A request returns status code 404. What does that generally mean?",
            options: ["The server crashed", "The request succeeded", "The requested resource doesn't exist", "Authentication failed"],
            correct: 2,
            explain: "404 Not Found means the specific resource/endpoint you requested could not be located on the server."
          }
        },
        {
          id: "rest-apis",
          title: "REST APIs",
          quick: "The most common modern style of API — using standard HTTP methods and (usually) JSON to exchange data.",
          body: `
            <p>REST (Representational State Transfer) is a set of conventions for designing APIs that's become the dominant standard for modern web and mobile applications. A REST API exposes "resources" (like users, orders, products) at predictable URLs, and you interact with them using the standard HTTP methods covered in the Postman topic.</p>
            <h4>Example REST endpoints for a "users" resource</h4>
            <pre><code>GET    /users          -> get a list of all users
GET    /users/5        -> get the user with id 5
POST   /users          -> create a new user
PUT    /users/5        -> update user 5 (replace entirely)
DELETE /users/5        -> delete user 5</code></pre>
            <h4>JSON — the data format REST APIs typically use</h4>
            <pre><code>{
  "id": 5,
  "name": "Asha",
  "email": "asha@mail.com",
  "roles": ["admin", "tester"]
}</code></pre>
            <p>This is just structured text: <code>{}</code> defines an object (a set of key-value pairs), <code>[]</code> defines a list. Any language (Java, JavaScript, Python) can easily read and write this format, which is why it's so universally used.</p>
            <h4>Key REST principles worth knowing</h4>
            <ul>
              <li><strong>Stateless:</strong> each request is independent — the server doesn't remember previous requests; any needed context (like an auth token) must be sent again with every request.</li>
              <li><strong>Resource-based URLs:</strong> URLs represent "things" (nouns), not actions — <code>/users/5</code> not <code>/getUser?id=5</code>.</li>
            </ul>
            <p><strong>Why this matters for your job:</strong> nearly every modern application you'll test has a REST API behind its UI — understanding this layer lets you test business logic directly and quickly, instead of always going through slower UI automation.</p>
          `
        },
        {
          id: "soap-apis",
          title: "SOAP APIs",
          quick: "An older, more rigid API style, still common in banking, insurance, and other legacy enterprise systems.",
          body: `
            <p>SOAP (Simple Object Access Protocol) is an older API standard that, unlike REST's flexibility, follows a strict, formal structure based on XML. While REST has become dominant for new applications, you'll still encounter SOAP frequently in large enterprise systems (banking, insurance, government) that were built years ago and haven't been replaced.</p>
            <h4>Key differences from REST</h4>
            <table>
              <tr><th>REST</th><th>SOAP</th></tr>
              <tr><td>Usually JSON</td><td>Always XML</td></tr>
              <tr><td>Flexible, lightweight</td><td>Strict, formal structure (a defined "contract")</td></tr>
              <tr><td>Multiple HTTP methods (GET, POST, etc.)</td><td>Almost always just POST</td></tr>
            </table>
            <h4>What a SOAP request roughly looks like</h4>
            <pre><code>&lt;soap:Envelope&gt;
  &lt;soap:Body&gt;
    &lt;GetUser&gt;
      &lt;UserId&gt;5&lt;/UserId&gt;
    &lt;/GetUser&gt;
  &lt;/soap:Body&gt;
&lt;/soap:Envelope&gt;</code></pre>
            <p><strong>Why this matters for your job:</strong> if you join a company with older enterprise systems, you may still need to test SOAP-based services — knowing it exists and roughly how it differs from REST prevents confusion if you encounter it.</p>
          `
        },
        {
          id: "wsdl",
          title: "WSDL",
          quick: "The 'contract' document that describes exactly what a SOAP API can do and how to call it — REST's looser equivalent is usually Swagger/OpenAPI.",
          body: `
            <p>WSDL (Web Services Description Language) is an XML document that formally defines a SOAP API: what operations (functions) are available, what input each expects, and what output it returns. Think of it as a strict instruction manual that both the API provider and consumer agree to follow exactly.</p>
            <p>For testers, the practical use is: when given a WSDL file/URL, tools (including Postman and SOAP-specific tools like SoapUI) can read it and automatically generate the correct request structure for you — you don't need to guess the format of a SOAP request from scratch.</p>
            <p><strong>The REST equivalent concept</strong> (good to mention in an interview to show broader understanding) is <strong>Swagger/OpenAPI</strong> — documentation that describes a REST API's available endpoints, expected inputs, and possible responses, often in an interactive format you can test directly from the docs page.</p>
          `
        }
      ]
    },
    {
      id: "rest-assured",
      title: "Rest Assured",
      topics: [
        {
          id: "api-automation-framework",
          title: "API Automation Framework (Rest Assured)",
          quick: "A Java library specifically built to automate REST API testing — the API equivalent of what Selenium is for UI testing.",
          body: `
            <p>Rest Assured lets you write Java code that sends API requests and validates the responses, in a very readable style. It's the standard tool for automating the kind of manual testing you'd otherwise do by hand in Postman.</p>
            <h4>A basic GET request and validation</h4>
            <pre><code>given()
    .baseUri("https://api.example.com")
.when()
    .get("/users/5")
.then()
    .statusCode(200)
    .body("name", equalTo("Asha"));</code></pre>
            <p>Read this as a sentence: "Given this base URL, when I GET /users/5, then the status code should be 200 AND the response body's 'name' field should equal 'Asha'." This <code>given() / when() / then()</code> structure deliberately mirrors the Gherkin Given/When/Then style you just learned in BDD.</p>
            <h4>A POST request with a JSON body</h4>
            <pre><code>String requestBody = "{ \\"name\\": \\"Ravi\\", \\"email\\": \\"ravi@mail.com\\" }";

given()
    .baseUri("https://api.example.com")
    .contentType(ContentType.JSON)
    .body(requestBody)
.when()
    .post("/users")
.then()
    .statusCode(201)
    .body("name", equalTo("Ravi"));</code></pre>
            <h4>Extracting and reusing response data</h4>
            <pre><code>Response response = given()
    .baseUri("https://api.example.com")
.when()
    .get("/users/5")
.then()
    .extract().response();

String email = response.jsonPath().getString("email");
int statusCode = response.getStatusCode();</code></pre>
            <h4>Adding headers (e.g. authentication)</h4>
            <pre><code>given()
    .header("Authorization", "Bearer " + token)
    .baseUri("https://api.example.com")
.when()
    .get("/profile")
.then()
    .statusCode(200);</code></pre>
            <p><strong>Why this matters for your job:</strong> Rest Assured combined with TestNG (data providers, assertions) lets you build a fast, reliable API test suite that often runs in seconds rather than the minutes a UI suite takes — and it's a near-universal expectation for SDET roles today, often weighted just as heavily as Selenium skills in interviews.</p>
          `,
          quiz: {
            q: "In Rest Assured, what does `.then().statusCode(200)` do?",
            options: ["Sends the request", "Asserts that the response status code equals 200, failing the test if not", "Sets the request timeout to 200ms", "Defines the request body"],
            correct: 1,
            explain: "statusCode(200) is an assertion — it checks the actual response status code matches 200 and fails the test otherwise."
          }
        }
      ]
    },
    {
      id: "final-tools",
      title: "Final Tools: DevOps",
      topics: [
        {
          id: "docker",
          title: "Docker",
          quick: "A way to package an application (and everything it needs to run) into a portable, consistent 'container' that runs the same way anywhere.",
          body: `
            <p>The classic problem Docker solves: "it works on my machine but not on the server" — caused by differences in installed software versions, OS settings, etc. Docker packages your application together with its exact environment (OS libraries, dependencies, configuration) into a single unit called a <strong>container</strong>, which behaves identically no matter where it runs.</p>
            <h4>Image vs Container — the key distinction</h4>
            <p>A Docker <strong>Image</strong> is the blueprint/template (read-only) — like a recipe. A <strong>Container</strong> is a running instance created FROM that image — like an actual dish cooked from the recipe. You can run many containers from the same image.</p>
            <h4>Basic Docker commands</h4>
            <pre><code>docker build -t my-app .         # build an image from a Dockerfile
docker run my-app                 # start a container from that image
docker ps                         # list currently running containers
docker stop &lt;container_id&gt;        # stop a running container</code></pre>
            <h4>A simple Dockerfile example</h4>
            <pre><code>FROM openjdk:17
COPY . /app
WORKDIR /app
RUN mvn clean package
CMD ["mvn", "test"]</code></pre>
            <p>This says: "Start from a base image with Java 17 already installed, copy my project files in, build it, and run the tests" — completely self-contained, regardless of what's installed on the actual host machine.</p>
            <h4>Why this connects to Selenium Grid</h4>
            <p>Remember Selenium Grid's Hub-and-Node setup? In modern practice, each "Node" (a specific browser environment) is usually just a Docker container — making it fast and cheap to spin up dozens of isolated browser instances for parallel test runs, then tear them down afterward.</p>
            <p><strong>Why this matters for your job:</strong> Docker knowledge signals that you understand modern infrastructure, not just test scripting — increasingly expected for SDET roles that touch CI/CD pipelines.</p>
          `,
          quiz: {
            q: "What's the difference between a Docker Image and a Docker Container?",
            options: ["They're the same thing", "An Image is the blueprint/template; a Container is a running instance created from that image", "A Container is bigger than an Image", "Images run code, Containers store it"],
            correct: 1,
            explain: "The Image is a static blueprint (like a recipe); the Container is a live, running instance created from that blueprint (like the cooked dish)."
          }
        },
        {
          id: "containers",
          title: "Containers (deep dive)",
          quick: "Why containers are lighter and faster than traditional virtual machines, and what that means practically.",
          body: `
            <p>Before Docker, teams often used full Virtual Machines (VMs) to isolate environments — but a VM includes an entire separate operating system, making it heavy and slow to start. Containers share the host machine's underlying OS kernel but isolate everything else (files, processes, network) — making them dramatically lighter and faster to start (seconds, not minutes).</p>
            <h4>Practical implication for testing</h4>
            <p>Need to test against 10 different environment configurations? Spinning up 10 lightweight containers takes seconds and minimal resources, versus 10 full virtual machines which would be slow and resource-heavy. This is exactly why Docker became the standard for scalable, parallel test execution (tying back into Selenium Grid).</p>
            <h4>Docker Compose — running multiple containers together</h4>
            <p>Real applications often need several containers working together (e.g. one for the app, one for the database, several for Selenium Grid nodes). Docker Compose lets you define and start all of them together with one command, using a single configuration file.</p>
            <pre><code># docker-compose.yml (simplified concept)
services:
  selenium-hub:
    image: selenium/hub
  chrome-node:
    image: selenium/node-chrome
  firefox-node:
    image: selenium/node-firefox</code></pre>
          `
        }
      ]
    },
    {
      id: "final-evaluation",
      title: "Final Evaluation",
      topics: [
        {
          id: "final-project",
          title: "Final Project",
          quick: "Your capstone deliverable — a complete automation framework demonstrating everything from the entire 13-week program.",
          body: `
            <p>This is the single most important artifact to walk into your interview with. A strong Final Project should demonstrate, all together: a POM-structured Selenium framework, data-driven tests, TestNG with proper assertions and reporting, at least some API tests via Rest Assured, and ideally BDD-style feature files for at least one flow — version controlled in Git, and ideally connected to a Jenkins pipeline.</p>
            <p><strong>The single best interview prep tip in this entire roadmap:</strong> be ready to walk through this project end-to-end, out loud, in under 3 minutes — what it tests, how it's structured, and one specific challenge you solved. This is worth more in an interview than reciting any individual definition from this whole roadmap.</p>
          `
        },
        {
          id: "final-technical-evaluation",
          title: "Final Technical Evaluation",
          quick: "The comprehensive assessment covering the full program — your last checkpoint before real interviews.",
          body: `
            <p>Expect this to test your ability to connect concepts across the ENTIRE roadmap, not just isolated facts: Java fundamentals feeding into Selenium logic, SQL for backend validation, Selenium + TestNG + POM as a cohesive framework, API testing with Rest Assured, and DevOps concepts (Git, Maven, Jenkins, Docker) tying it all into a real delivery pipeline.</p>
            <p><strong>How to use this site for final review:</strong> use the progress checklist on the left to confirm every topic across all weeks is marked complete, then go back through the quizzes in each section one more time — getting 100% on those is a strong signal you're ready.</p>
          `
        },
        {
          id: "hackathon-presentation",
          title: "Hackathon Project Presentation",
          quick: "Presenting your work clearly and confidently to an audience — a skill just as important as the technical work itself.",
          body: `
            <p>Being able to explain your own project clearly is a distinct skill from building it. A strong presentation covers: the problem/goal (what were you testing and why), your approach (framework structure, tools chosen and why), a live or recorded demo if possible, challenges you faced and how you solved them, and what you'd improve given more time.</p>
            <p><strong>Why this matters for your job:</strong> this is essentially a dry run for the "tell me about a project you're proud of" interview question — the single most common open-ended question in technical interviews. Practicing this presentation now means you'll have a polished, confident answer ready when it actually counts.</p>
          `
        }
      ]
    }
  ]
});
