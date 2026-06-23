window.ROADMAP_DATA.push({
  id: "w6-9",
  phase: "Weeks 6–9",
  title: "Selenium & TestNG",
  groups: [
    {
      id: "selenium-basics",
      title: "Selenium (Basics)",
      topics: [
        {
          id: "automation-concepts",
          title: "Automation Concepts",
          quick: "Why and when we automate tests, instead of doing everything manually forever.",
          body: `
            <p>Automated testing means writing code that performs test steps and checks results, instead of a human clicking through the app manually each time. It doesn't replace manual testing — it complements it, especially for repetitive checks.</p>
            <h4>When automation makes sense</h4>
            <ul>
              <li>Tests that need to be run repeatedly (every build, every release) — regression suites are the classic case.</li>
              <li>Tests with many data combinations (data-driven testing).</li>
              <li>Tests that are tedious and error-prone for a human to repeat precisely every time.</li>
            </ul>
            <h4>When manual testing is still better</h4>
            <ul>
              <li>Exploratory testing — creatively poking around to find unexpected issues.</li>
              <li>Usability/look-and-feel testing — "does this feel right to a human?"</li>
              <li>One-off tests that will never be run again — not worth the setup cost.</li>
            </ul>
            <h4>The Automation Pyramid (a common mental model)</h4>
            <p>Most automated tests should be fast Unit tests (base of the pyramid, most numerous), fewer Integration/API tests (middle), and the fewest should be slow, brittle UI/end-to-end tests (top) — though as an SDET focused on UI automation, you'll work mostly at that top layer, it helps to know it shouldn't be the ONLY layer.</p>
            <p><strong>Why this matters for your job:</strong> interviewers love asking "what would you NOT automate?" — showing you understand automation has limits, not just benefits, signals real-world maturity.</p>
          `,
          quiz: {
            q: "Which type of testing is generally a poor fit for automation?",
            options: ["Regression testing", "Repetitive login tests across many browsers", "Exploratory, creative testing to find unexpected bugs", "Data-driven tests with 100 input combinations"],
            correct: 2,
            explain: "Exploratory testing relies on human intuition and creativity to find unexpected issues — it's inherently manual by nature."
          }
        },
        {
          id: "selenium-configuration",
          title: "Selenium Configuration",
          quick: "Getting Selenium WebDriver actually set up and running in your project — the practical first step.",
          body: `
            <p>Selenium WebDriver is a tool/library that lets your code control a real web browser — clicking buttons, typing text, reading page content — exactly as a human user would, but automatically.</p>
            <h4>Setup with Maven (covered more in DevOps, Week 10-11)</h4>
            <pre><code>&lt;dependency&gt;
    &lt;groupId&gt;org.seleniumhq.selenium&lt;/groupId&gt;
    &lt;artifactId&gt;selenium-java&lt;/artifactId&gt;
    &lt;version&gt;4.21.0&lt;/version&gt;
&lt;/dependency&gt;</code></pre>
            <h4>Launching a browser</h4>
            <pre><code>WebDriver driver = new ChromeDriver();
driver.get("https://example.com");
driver.manage().window().maximize();
System.out.println(driver.getTitle());
driver.quit(); // always close the browser when done</code></pre>
            <p>Modern Selenium (version 4+) auto-manages browser drivers for you in most setups — you no longer need to manually download a separate "chromedriver.exe" file and point to it like older Selenium versions required.</p>
            <h4>Common setup gotchas</h4>
            <ul>
              <li>Browser version mismatch with the driver — usually self-resolved in Selenium 4+, but a classic troubleshooting question.</li>
              <li>Forgetting <code>driver.quit()</code> — leaves browser processes running in the background, eating memory.</li>
            </ul>
          `
        },
        {
          id: "webdriver",
          title: "WebDriver",
          quick: "The core API/interface that lets your Java code actually talk to and control the browser.",
          body: `
            <p>WebDriver is the main object you'll use throughout almost every Selenium script — it represents "the browser" itself, and every action (navigate, click, type, read) happens through it.</p>
            <h4>Core actions every tester uses constantly</h4>
            <pre><code>driver.get("https://example.com");        // navigate to a URL
driver.navigate().back();                  // go back
driver.navigate().forward();                // go forward
driver.navigate().refresh();                // refresh the page

WebElement searchBox = driver.findElement(By.id("search"));
searchBox.sendKeys("Selenium");             // type text
searchBox.clear();                           // clear a field
searchBox.submit();                          // submit a form

WebElement button = driver.findElement(By.id("submit"));
button.click();                              // click

String pageTitle = driver.getTitle();
String currentUrl = driver.getCurrentUrl();</code></pre>
            <h4>Waits — the most important concept beginners skip</h4>
            <p>Web pages don't load instantly. If your script tries to click a button before it exists on the page, it crashes with a "NoSuchElementException." Waits tell Selenium to pause and retry instead of failing immediately.</p>
            <pre><code>// Explicit wait — waits for a SPECIFIC condition, up to a max time
WebDriverWait wait = new WebDriverWait(driver, Duration.ofSeconds(10));
WebElement el = wait.until(ExpectedConditions.visibilityOfElementLocated(By.id("submit")));
el.click();</code></pre>
            <p><strong>Avoid <code>Thread.sleep()</code></strong> (a hard, fixed pause) wherever possible — it either wastes time waiting too long, or fails because it didn't wait long enough. Explicit waits are smarter because they check repeatedly and move on as soon as the condition is met.</p>
            <p><strong>Why this matters for your job:</strong> "Explain the difference between implicit and explicit waits" is one of THE most frequently asked Selenium interview questions — know it cold.</p>
          `,
          quiz: {
            q: "Why is Thread.sleep(5000) generally considered bad practice in Selenium scripts?",
            options: ["It's not valid Java syntax", "It always waits exactly 5 seconds regardless of whether the element is ready sooner or needs longer", "It only works in Chrome", "It deletes the browser cache"],
            correct: 1,
            explain: "Thread.sleep() is a rigid, fixed pause — it wastes time if the element loads faster, and still fails if it takes longer. Explicit waits adapt dynamically."
          }
        },
        {
          id: "locators",
          title: "Locators",
          quick: "The different strategies for telling Selenium exactly WHICH element on the page you mean.",
          body: `
            <p>A web page is full of elements — buttons, inputs, links. Before Selenium can click or read something, you must tell it precisely which element you mean, using a "locator."</p>
            <h4>The main locator strategies, ranked by general preference</h4>
            <pre><code>driver.findElement(By.id("username"));            // best when available — unique & stable
driver.findElement(By.name("email"));               // good when id is missing
driver.findElement(By.className("btn-primary"));   // ok, but classes are often reused/shared
driver.findElement(By.tagName("input"));            // very broad, rarely specific enough alone
driver.findElement(By.linkText("Sign Up"));         // exact link text match
driver.findElement(By.partialLinkText("Sign"));     // partial link text match
driver.findElement(By.cssSelector("#login button")); // flexible, fast, widely used
driver.findElement(By.xpath("//button[@type='submit']")); // most powerful, most flexible</code></pre>
            <h4>Why ID is usually preferred</h4>
            <p>IDs are (in well-built apps) unique on the page and rarely change, making them the most stable choice. CSS selectors and XPath are more powerful for complex cases but can be slower and more fragile if the page structure changes.</p>
            <h4>Finding ONE vs MANY elements</h4>
            <pre><code>WebElement single = driver.findElement(By.id("logo"));      // first match, throws error if none found
List&lt;WebElement&gt; many = driver.findElements(By.tagName("li")); // returns ALL matches as a List (empty list if none found, no error)</code></pre>
          `,
          quiz: {
            q: "Why is By.id() usually the most preferred locator strategy when available?",
            options: ["It's the only one Selenium supports", "IDs are typically unique and stable, making locators less likely to break", "It's the fastest to type", "CSS and XPath don't work in Chrome"],
            correct: 1,
            explain: "A well-built page gives each element a unique ID, which rarely changes — making ID-based locators the most stable and reliable choice."
          }
        },
        {
          id: "dynamic-xpath",
          title: "Dynamic XPath",
          quick: "Writing XPath that still works even when an element's attributes change slightly or unpredictably between page loads.",
          body: `
            <p>Sometimes an element's ID or class changes every time the page loads (e.g. <code>id="btn-4821"</code> becomes <code>id="btn-9273"</code> on next load) — often because the ID is auto-generated. A locator that depends on the exact value will break constantly. Dynamic XPath solves this with more flexible matching.</p>
            <h4>contains() — match part of an attribute's value</h4>
            <pre><code>//button[contains(@id, 'btn-')]
// matches any id that STARTS WITH "btn-", regardless of what follows</code></pre>
            <h4>starts-with() — match the beginning of an attribute</h4>
            <pre><code>//input[starts-with(@id, 'user-')]</code></pre>
            <h4>Matching by visible text instead of attributes</h4>
            <pre><code>//button[text()='Submit']
//button[contains(text(), 'Sub')]</code></pre>
            <h4>Combining conditions with "and" / "or"</h4>
            <pre><code>//input[@type='text' and @name='email']</code></pre>
            <h4>Navigating relative to a known element (parent/child/sibling)</h4>
            <pre><code>//label[text()='Email']/following-sibling::input
// finds the input right after a label that says "Email" —
// useful when the input itself has no helpful id or name</code></pre>
            <p><strong>Why this matters for your job:</strong> dynamic XPath is one of the most practically important Selenium skills — real-world apps are full of auto-generated IDs, and being able to write a resilient locator that survives this is what separates a junior automation engineer from a confident one. This is also a near-guaranteed live coding interview topic.</p>
          `,
          quiz: {
            q: "An element's id changes every time the page reloads (e.g. id='item-2839', then id='item-7714'). Which XPath approach handles this best?",
            options: ["//div[@id='item-2839'] (hardcode the current id)", "//div[contains(@id, 'item-')]", "Give up and use Thread.sleep()", "//div[@id='']"],
            correct: 1,
            explain: "contains() matches any id containing the stable part of the string ('item-'), ignoring the unpredictable changing number."
          }
        }
      ]
    },
    {
      id: "selenium-assessment-1",
      title: "Assessment",
      topics: [
        {
          id: "selenium-challenge",
          title: "Selenium Challenge (Checkpoint)",
          quick: "The Week 6–7 checkpoint: write real Selenium scripts from scratch under time pressure.",
          body: `
            <p>Before moving to advanced Selenium, make sure you can, without help:</p>
            <ul>
              <li>Launch a browser, navigate to a page, and interact with at least 3 different element types (text field, button, dropdown).</li>
              <li>Use explicit waits correctly instead of Thread.sleep().</li>
              <li>Write a dynamic XPath locator for an element with an unstable/auto-generated attribute.</li>
              <li>Explain clearly, out loud, the difference between findElement and findElements.</li>
            </ul>
          `
        }
      ]
    },
    {
      id: "selenium-advanced",
      title: "Selenium (Advanced): POM & Apache POI",
      topics: [
        {
          id: "page-object-model",
          title: "Page Object Model (POM)",
          quick: "An organization pattern: one Java class per web page, keeping your test code clean and easy to maintain.",
          body: `
            <p>Without POM, automation scripts often repeat the same locators in every test, so if a button's locator changes, you'd need to update it in dozens of places. POM solves this by creating one class per page, containing that page's locators and actions — used everywhere else by reference, not by repetition.</p>
            <h4>Without POM (messy, repeated everywhere)</h4>
            <pre><code>driver.findElement(By.id("username")).sendKeys("asha");
driver.findElement(By.id("password")).sendKeys("pass123");
driver.findElement(By.id("loginBtn")).click();
// ...this exact code copy-pasted in every test that needs to log in</code></pre>
            <h4>With POM — one class represents the Login Page</h4>
            <pre><code>public class LoginPage {
    WebDriver driver;

    By usernameField = By.id("username");
    By passwordField = By.id("password");
    By loginButton = By.id("loginBtn");

    public LoginPage(WebDriver driver) {
        this.driver = driver;
    }

    public void login(String username, String password) {
        driver.findElement(usernameField).sendKeys(username);
        driver.findElement(passwordField).sendKeys(password);
        driver.findElement(loginButton).click();
    }
}</code></pre>
            <h4>Using it in a test — much cleaner</h4>
            <pre><code>LoginPage loginPage = new LoginPage(driver);
loginPage.login("asha", "pass123");</code></pre>
            <p>Now, if the username field's locator ever changes, you fix it in ONE place (the LoginPage class), and every test using <code>login()</code> automatically benefits — instead of hunting through dozens of test files.</p>
            <h4>Page Factory — a slight enhancement to POM</h4>
            <pre><code>public class LoginPage {
    @FindBy(id = "username")
    WebElement usernameField;

    public LoginPage(WebDriver driver) {
        PageFactory.initElements(driver, this);
    }
}</code></pre>
            <p>This uses annotations (<code>@FindBy</code>) instead of manually writing <code>By</code> locators and calling <code>findElement</code> every time — Selenium initializes the elements for you automatically.</p>
            <p><strong>Why this matters for your job:</strong> POM is the single most expected design pattern in real-world Selenium frameworks. Nearly every automation interview will ask you to explain or even live-code a basic POM structure.</p>
          `,
          quiz: {
            q: "What's the main benefit of Page Object Model (POM)?",
            options: ["It makes tests run faster", "It eliminates the need for locators entirely", "It centralizes locators and page actions in one place, so changes need updating in only one location", "It only works with Chrome"],
            correct: 2,
            explain: "POM's core value is maintainability — when a page's structure changes, you update one class instead of hunting through every test file."
          }
        },
        {
          id: "excel-handling",
          title: "Excel Handling (Apache POI)",
          quick: "Reading and writing Excel files from Java code — the foundation for data-driven testing.",
          body: `
            <p>Apache POI is a Java library specifically for reading and writing Microsoft Office files, most commonly Excel (.xlsx). For testers, this is mainly used to pull test data (usernames, search terms, expected results) from a spreadsheet instead of hardcoding it in your test scripts.</p>
            <h4>Reading data from an Excel file</h4>
            <pre><code>FileInputStream fis = new FileInputStream("testdata.xlsx");
Workbook workbook = new XSSFWorkbook(fis);
Sheet sheet = workbook.getSheetAt(0);

for (Row row : sheet) {
    for (Cell cell : row) {
        System.out.print(cell.toString() + "\\t");
    }
    System.out.println();
}
workbook.close();</code></pre>
            <h4>Reading one specific cell's value</h4>
            <pre><code>Row row = sheet.getRow(1);       // 2nd row (0-indexed)
Cell cell = row.getCell(0);      // 1st column
String username = cell.getStringCellValue();</code></pre>
            <h4>Writing data to an Excel file (e.g. to log results)</h4>
            <pre><code>Workbook workbook = new XSSFWorkbook();
Sheet sheet = workbook.createSheet("Results");
Row row = sheet.createRow(0);
row.createCell(0).setCellValue("Test Case");
row.createCell(1).setCellValue("Status");

FileOutputStream fos = new FileOutputStream("results.xlsx");
workbook.write(fos);
workbook.close();</code></pre>
            <p><strong>Why this matters for your job:</strong> this connects directly to "File Handling" from Week 1-3 and sets up "Data Driven Testing" next — Apache POI is simply the specific tool that lets your Java code open real Excel files used as test data sources.</p>
          `
        },
        {
          id: "data-driven-testing",
          title: "Data Driven Testing",
          quick: "Running the SAME test logic repeatedly, with DIFFERENT sets of input data each time — instead of writing a separate test for every combination.",
          body: `
            <p>Imagine testing a login form with 10 different username/password combinations. Writing 10 separate, nearly identical test methods would be repetitive and hard to maintain. Data-driven testing runs one test method 10 times, feeding it a different row of data each time — usually pulled from an Excel file (via Apache POI) or a TestNG DataProvider (covered in the TestNG section).</p>
            <h4>The typical flow</h4>
            <ol>
              <li>Store test data in an Excel sheet (username, password, expected result columns).</li>
              <li>Use Apache POI to read each row into your Java code.</li>
              <li>Feed each row into your test method (commonly via a TestNG <code>@DataProvider</code>).</li>
              <li>The same Selenium login logic runs once per row, asserting the expected result for each.</li>
            </ol>
            <pre><code>@DataProvider(name = "loginData")
public Object[][] getData() {
    // In practice, this reads from your Excel file via Apache POI
    return new Object[][] {
        {"asha", "correctPass", true},
        {"asha", "wrongPass", false},
        {"", "correctPass", false}
    };
}

@Test(dataProvider = "loginData")
public void testLogin(String username, String password, boolean expectedSuccess) {
    loginPage.login(username, password);
    boolean actualSuccess = dashboardPage.isDisplayed();
    Assert.assertEquals(actualSuccess, expectedSuccess);
}</code></pre>
            <p><strong>Why this matters for your job:</strong> this single technique massively multiplies your test coverage without multiplying your code — a hallmark skill of a strong SDET, and an extremely common interview/practical-test topic.</p>
          `
        },
        {
          id: "mini-project-selenium",
          title: "Mini Project (Selenium Advanced)",
          quick: "Hands-on practice combining POM, Apache POI, and data-driven testing into one small working framework.",
          body: `
            <p>This is where the previous three topics come together. A typical mini project: build a small automation suite for a sample login/registration flow, structured with:</p>
            <ul>
              <li>A <strong>Page Object</strong> class for each page involved (LoginPage, RegistrationPage, etc).</li>
              <li>An Excel file holding multiple sets of test data.</li>
              <li>A data-driven test that reads from that Excel file and runs the same login flow for each row.</li>
            </ul>
            <p><strong>Why this matters for your job:</strong> being able to describe a small project like this clearly in an interview ("I built a POM-based framework that pulled test data from Excel and validated multiple login scenarios") is far more convincing than just listing tool names on a resume.</p>
          `
        }
      ]
    },
    {
      id: "selenium-assessment-2",
      title: "Assessment",
      topics: [
        {
          id: "selenium-pom-challenge",
          title: "Selenium POM Challenge (Checkpoint)",
          quick: "The Week 7–8 checkpoint: build a small but properly structured POM framework with data-driven tests.",
          body: `
            <p>Confirm you can, independently:</p>
            <ul>
              <li>Structure a multi-page test scenario using separate Page Object classes.</li>
              <li>Read test data from an Excel file using Apache POI.</li>
              <li>Combine the two into a working data-driven automated test.</li>
            </ul>
          `
        }
      ]
    },
    {
      id: "testng",
      title: "TestNG",
      topics: [
        {
          id: "testng-annotations",
          title: "Annotations",
          quick: "Special markers (@Test, @BeforeMethod, etc.) that tell TestNG how and when to run each piece of your test code.",
          body: `
            <p>TestNG is a testing framework for Java (an upgrade over the older JUnit, with more built-in features) that controls test execution order, grouping, and reporting. Annotations are how you label your methods so TestNG knows their role.</p>
            <h4>The core lifecycle annotations</h4>
            <pre><code>@BeforeSuite   // runs once, before ALL tests in the entire suite
@BeforeClass   // runs once, before the first test method in this class
@BeforeMethod  // runs before EVERY test method
@Test          // marks an actual test
@AfterMethod   // runs after EVERY test method
@AfterClass    // runs once, after all test methods in this class finish
@AfterSuite    // runs once, after everything in the suite finishes</code></pre>
            <h4>A typical pattern: open browser before, close after</h4>
            <pre><code>public class LoginTest {

    WebDriver driver;

    @BeforeMethod
    public void setUp() {
        driver = new ChromeDriver();
        driver.get("https://example.com/login");
    }

    @Test
    public void testValidLogin() {
        // test logic here
    }

    @AfterMethod
    public void tearDown() {
        driver.quit();
    }
}</code></pre>
            <p>This means: before EACH test method runs, open a fresh browser. After EACH test method finishes, close it. This keeps tests independent — one test's leftover state never leaks into the next.</p>
            <h4>Execution order</h4>
            <p>@BeforeSuite → @BeforeClass → @BeforeMethod → @Test → @AfterMethod → (repeat BeforeMethod/Test/AfterMethod for each test) → @AfterClass → @AfterSuite.</p>
          `,
          quiz: {
            q: "If you have 3 @Test methods in a class, how many times does @BeforeMethod run?",
            options: ["Once, before the first test", "3 times — once before each test", "Never, unless called manually", "Only if all 3 tests pass"],
            correct: 1,
            explain: "@BeforeMethod runs before EVERY single @Test method — so with 3 tests, it runs 3 times."
          }
        },
        {
          id: "testng-assertions",
          title: "Assertions",
          quick: "The actual checks that decide whether a test passes or fails — comparing what actually happened to what should have happened.",
          body: `
            <p>An assertion is a statement that must be true, or the test fails immediately. This is how TestNG actually knows if your test passed — without assertions, your code might run perfectly but never actually verify anything meaningful.</p>
            <pre><code>Assert.assertEquals(actual, expected);              // fails if not equal
Assert.assertTrue(condition);                          // fails if condition is false
Assert.assertFalse(condition);                          // fails if condition is true
Assert.assertNull(object);                              // fails if object is not null
Assert.assertNotNull(object);                           // fails if object IS null</code></pre>
            <h4>Hard Assert vs Soft Assert — a key interview distinction</h4>
            <p><strong>Hard Assert</strong> (the default, shown above): the moment one assertion fails, the test STOPS immediately — any code after it never runs.</p>
            <pre><code>Assert.assertEquals(title, "Dashboard");  // if this fails, test stops here
Assert.assertTrue(isLogoVisible);          // this line never even runs</code></pre>
            <p><strong>Soft Assert:</strong> failures are recorded, but the test keeps running through ALL assertions, then reports everything that failed at the very end.</p>
            <pre><code>SoftAssert softAssert = new SoftAssert();
softAssert.assertEquals(title, "Dashboard");
softAssert.assertTrue(isLogoVisible);
softAssert.assertAll(); // NOW it actually reports any failures collected above</code></pre>
            <p><strong>When to use which:</strong> Hard Assert when a failure means continuing makes no sense (e.g. login failed, so checking the dashboard is pointless). Soft Assert when you want to check several independent things on one page and see ALL failures at once, instead of fixing one and re-running to find the next.</p>
          `,
          quiz: {
            q: "You want to check 4 independent UI elements on a page and see ALL failures in one test run, not just the first one. What should you use?",
            options: ["Hard Assert (regular Assert)", "Soft Assert", "No assertions at all", "Thread.sleep()"],
            correct: 1,
            explain: "Soft Assert collects all failures and reports them together at the end, instead of stopping at the first one — ideal for checking multiple independent things."
          }
        },
        {
          id: "testng-suites",
          title: "Test Suites",
          quick: "A way to group and organize multiple test classes together, controlling exactly what runs and in what order.",
          body: `
            <p>As your number of test classes grows, you need a way to organize and selectively run them — a Test Suite (defined in an XML file) is how TestNG handles this.</p>
            <h4>Grouping tests with @Test(groups=...)</h4>
            <pre><code>@Test(groups = "smoke")
public void testLogin() { }

@Test(groups = "regression")
public void testCheckoutFlow() { }</code></pre>
            <p>This lets you run just your fast "smoke" tests before a deploy, and the full "regression" suite less frequently — a very real, practical use of grouping.</p>
            <h4>Dependencies between tests</h4>
            <pre><code>@Test
public void login() { }

@Test(dependsOnMethods = "login")
public void addToCart() { } // only runs if login() passed first</code></pre>
            <p>Use dependencies carefully — over-using them can make your test suite fragile (one failure cascades and skips many other tests). Generally, tests should stay as independent as possible.</p>
          `
        },
        {
          id: "testng-xml",
          title: "XML Configuration (testng.xml)",
          quick: "The control file that tells TestNG WHICH classes/groups to run, and HOW (in what order, in parallel or not).",
          body: `
            <p>Rather than running test classes one by one manually, <code>testng.xml</code> lets you define an entire run configuration in one file.</p>
            <pre><code>&lt;suite name="RegressionSuite"&gt;
    &lt;test name="LoginTests"&gt;
        &lt;classes&gt;
            &lt;class name="tests.LoginTest"/&gt;
            &lt;class name="tests.RegistrationTest"/&gt;
        &lt;/classes&gt;
    &lt;/test&gt;
&lt;/suite&gt;</code></pre>
            <h4>Running only specific groups</h4>
            <pre><code>&lt;suite name="SmokeSuite"&gt;
    &lt;test name="SmokeTests"&gt;
        &lt;groups&gt;
            &lt;run&gt;
                &lt;include name="smoke"/&gt;
            &lt;/run&gt;
        &lt;/groups&gt;
        &lt;classes&gt;
            &lt;class name="tests.LoginTest"/&gt;
        &lt;/classes&gt;
    &lt;/test&gt;
&lt;/suite&gt;</code></pre>
            <h4>Running tests in parallel</h4>
            <pre><code>&lt;suite name="ParallelSuite" parallel="tests" thread-count="3"&gt;</code></pre>
            <p>This dramatically reduces total run time for large suites by running multiple tests simultaneously instead of one after another — a real practical benefit teams care about, since faster test runs mean faster feedback to developers.</p>
            <p><strong>Why this matters for your job:</strong> CI/CD pipelines (Jenkins, Week 10-11) typically trigger test runs by pointing to a <code>testng.xml</code> file — understanding this file is essential to connecting your automation to the broader DevOps pipeline.</p>
          `
        },
        {
          id: "testng-reporting",
          title: "Reporting (TestNG)",
          quick: "TestNG automatically generates reports showing what passed, failed, or was skipped — without you building this yourself.",
          body: `
            <p>After a test run, TestNG automatically generates an HTML report (usually in a <code>test-output</code> folder) showing pass/fail/skip counts, execution time, and failure details/stack traces for anything that failed.</p>
            <h4>Common enhancements teams add on top</h4>
            <ul>
              <li><strong>ExtentReports:</strong> a popular third-party library that produces much more polished, visual HTML reports with screenshots embedded for failures.</li>
              <li><strong>Listeners:</strong> TestNG lets you "listen" for events (like a test failing) and automatically trigger actions — e.g. take a screenshot the instant a test fails, before the browser closes.</li>
            </ul>
            <pre><code>public class ScreenshotListener implements ITestListener {
    public void onTestFailure(ITestResult result) {
        // capture and save a screenshot here
        System.out.println("Test failed: " + result.getName());
    }
}</code></pre>
            <p><strong>Why this matters for your job:</strong> good reporting is what makes automation actually USEFUL to a team — a failing test with no clear evidence of why it failed wastes everyone's time. Screenshot-on-failure is a near-universal expectation in real automation frameworks.</p>
          `
        }
      ]
    },
    {
      id: "testng-assessments",
      title: "Assessments",
      topics: [
        {
          id: "mock-selenium-assessment",
          title: "Mock Selenium Assessment",
          quick: "A practice/dry-run assessment before the real ICT — designed to reveal gaps while there's still time to fix them.",
          body: `
            <p>Treat this exactly like the real thing: time yourself, don't look up answers mid-way, and afterward honestly review what you struggled with. The entire point of a "mock" exam is catching weaknesses BEFORE they cost you in the real evaluation or, more importantly, in your actual interview.</p>
            <p><strong>Focus areas to self-check:</strong> locators (especially dynamic XPath), waits, POM structure, TestNG annotations and assertions, and reading/writing basic Excel data.</p>
          `
        },
        {
          id: "ict-selenium-assessment",
          title: "ICT Selenium Assessment",
          quick: "The official Weeks 6–9 checkpoint covering the full Selenium + TestNG skill set.",
          body: `
            <p>This is the formal evaluation point for everything from Selenium Basics through TestNG. Make sure you can build, without assistance, a small but complete automated test: a POM-structured page, data pulled from Excel, run through TestNG with proper annotations and assertions, executed via a testng.xml file.</p>
          `
        }
      ]
    },
    {
      id: "interim-evaluation",
      title: "Interim Evaluation",
      topics: [
        {
          id: "technical-evaluation",
          title: "Technical Evaluation",
          quick: "A checkpoint assessing your hands-on technical skill across everything covered so far — Java through TestNG.",
          body: `
            <p>This is a broader checkpoint than the individual topic assessments — it typically tests whether you can connect concepts across the whole program so far, not just recall isolated facts. Expect questions or tasks that blend Java logic, Selenium actions, and TestNG structure together, since that's what real automation work actually looks like.</p>
          `
        },
        {
          id: "project-evaluation",
          title: "Project Evaluation",
          quick: "A review of your hands-on project work (the mini-projects from Selenium Advanced) — judged on structure and quality, not just whether it 'works.'</p>",
          body: `
            <p>This typically looks at things like: is your code organized using POM properly? Is your data-driven testing implemented cleanly? Are your tests independent of each other? Did you handle waits properly instead of relying on Thread.sleep()? This is good practice for real-world code reviews you'll face on the job.</p>
          `
        }
      ]
    }
  ]
});
