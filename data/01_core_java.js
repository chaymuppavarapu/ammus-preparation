window.ROADMAP_DATA = window.ROADMAP_DATA || [];
window.ROADMAP_DATA.push({
  id: "w1-3",
  phase: "Weeks 1–3",
  title: "Foundation",
  groups: [
    {
      id: "core-java",
      title: "Core Java",
      topics: [
        {
          id: "java-basics",
          title: "Java Basics",
          quick: "The grammar of Java — how you write a program it can actually run.",
          body: `
            <p>Think of Java like a language you're learning to speak, except the "listener" is your computer, and it only understands very exact sentences. Get one word wrong and it refuses to listen at all. That's what "basics" means here: the building blocks you need before you can say anything meaningful.</p>
            <h4>Every Java program needs a class</h4>
            <p>Java forces you to put all your code inside a "class" (think of a class as a labeled box). Inside that box, the program always starts running from one special method called <code>main</code>.</p>
            <pre><code>public class HelloWorld {
    public static void main(String[] args) {
        System.out.println("Hello, world!");
    }
}</code></pre>
            <p>Read that like a sentence: "Make a public box called HelloWorld. Inside it, the program starts at main. Print the text Hello, world!"</p>
            <h4>Variables — labeled storage boxes</h4>
            <p>A variable is just a named container that holds one piece of data. You must tell Java what <em>type</em> of data goes in the box before you use it.</p>
            <pre><code>int age = 25;          // whole numbers
double price = 19.99;  // decimal numbers
char grade = 'A';      // a single character
boolean isPassed = true; // true or false only
String name = "Asha";  // text</code></pre>
            <h4>Operators — the verbs of the language</h4>
            <p><strong>Arithmetic:</strong> <code>+ - * / %</code> (the <code>%</code> is "modulus" — it gives you the remainder after division, e.g. <code>10 % 3</code> is <code>1</code>).</p>
            <p><strong>Comparison:</strong> <code>== != &gt; &lt; &gt;= &lt;=</code> — these always give back <code>true</code> or <code>false</code>.</p>
            <p><strong>Logical:</strong> <code>&& (AND)</code>, <code>|| (OR)</code>, <code>! (NOT)</code> — used to combine conditions.</p>
            <h4>Control flow — making decisions and repeating</h4>
            <pre><code>// Decision
if (age >= 18) {
    System.out.println("Adult");
} else {
    System.out.println("Minor");
}

// Repeat 5 times
for (int i = 0; i < 5; i++) {
    System.out.println("Loop run: " + i);
}

// Repeat while a condition holds
int count = 0;
while (count < 3) {
    count++;
}</code></pre>
            <p><strong>Why this matters for your job:</strong> Every Selenium test, every TestNG assertion, every line of automation code you'll write later is built entirely out of these same pieces — variables, conditions, and loops. There is no shortcut around this; it is the alphabet for everything else in this roadmap.</p>
          `,
          quiz: {
            q: "What does 10 % 3 evaluate to in Java?",
            options: ["3.33", "1", "3", "0"],
            correct: 1,
            explain: "% is the modulus operator — it returns the remainder after division. 10 divided by 3 is 3 with a remainder of 1."
          }
        },
        {
          id: "oop",
          title: "OOP (Object-Oriented Programming)",
          quick: "A way of modeling real things (a Car, a User, a TestCase) as code, instead of writing one giant messy script.",
          body: `
            <p>Imagine instead of writing instructions as one long to-do list, you organize your code around "things" — the same way you'd describe the real world. A <strong>Car</strong> has properties (color, speed) and abilities (start, brake). OOP lets you describe code the same way.</p>
            <h4>The 4 pillars — explained with zero jargon</h4>
            <p><strong>1. Encapsulation —</strong> keeping the data and the actions that work on it bundled together, and hiding the inner details from the outside world. Like a TV remote: you press a button, you don't need to see the circuit board.</p>
            <pre><code>public class BankAccount {
    private double balance; // hidden — no one outside can touch this directly

    public void deposit(double amount) {
        balance += amount;
    }
    public double getBalance() {
        return balance;
    }
}</code></pre>
            <p><strong>2. Inheritance —</strong> a new class can reuse another class's blueprint and add its own extras. A "SportsCar" is still a "Car", but faster.</p>
            <pre><code>class Animal {
    void eat() { System.out.println("This animal eats food"); }
}
class Dog extends Animal {
    void bark() { System.out.println("Woof!"); }
}
// A Dog automatically has eat() AND bark()</code></pre>
            <p><strong>3. Polymorphism —</strong> the same action behaves differently depending on which object does it. "Speak" means something different for a Dog than for a Duck.</p>
            <pre><code>class Animal {
    void speak() { System.out.println("..."); }
}
class Dog extends Animal {
    void speak() { System.out.println("Woof"); }
}
class Duck extends Animal {
    void speak() { System.out.println("Quack"); }
}</code></pre>
            <p><strong>4. Abstraction —</strong> showing only what's necessary and hiding the complicated machinery. When you drive a car, you use a steering wheel — you don't need to understand the engine.</p>
            <h4>Class vs Object — the most common confusion</h4>
            <p>A <strong>class</strong> is the blueprint (e.g. the design for "Car"). An <strong>object</strong> is an actual thing built from that blueprint (e.g. "my red Honda"). You can make many objects from one class.</p>
            <pre><code>Car myCar = new Car();   // "new" builds an actual object from the Car blueprint</code></pre>
            <p><strong>Why this matters for your job:</strong> Selenium Page Object Model (you'll meet this in Week 7–8) is 100% built on OOP — each web page in an app becomes a "class," and you create "objects" of that page to interact with it in your tests.</p>
          `,
          quiz: {
            q: "A LoginPage class and a HomePage class both have a clickButton() method that does different things. This is an example of:",
            options: ["Encapsulation", "Polymorphism", "Abstraction", "A bug"],
            correct: 1,
            explain: "Polymorphism means the same method name behaves differently depending on the object calling it — exactly what Page Object Model relies on."
          }
        },
        {
          id: "arrays-strings",
          title: "Arrays & Strings",
          quick: "Arrays hold many values in one box. Strings are text, and Java treats text as a special, very common kind of object.",
          body: `
            <h4>Arrays</h4>
            <p>An array is a fixed-size row of boxes, all holding the same type of data, numbered starting from 0.</p>
            <pre><code>int[] scores = {90, 85, 78, 92};
System.out.println(scores[0]); // 90  (first item)
System.out.println(scores[3]); // 92  (4th item — index starts at 0!)
System.out.println(scores.length); // 4</code></pre>
            <p>The single most common beginner mistake: trying to access <code>scores[4]</code> when there are only 4 items (indexes 0,1,2,3). That throws an <code>ArrayIndexOutOfBoundsException</code> — Java's way of saying "that box doesn't exist."</p>
            <h4>2D Arrays — a grid</h4>
            <pre><code>int[][] grid = {
    {1, 2, 3},
    {4, 5, 6}
};
System.out.println(grid[1][2]); // 6 (row 1, column 2)</code></pre>
            <h4>Strings</h4>
            <p>A String is text wrapped in double quotes. Strings in Java are <strong>immutable</strong> — meaning once created, a String's content can never change. Every "change" actually creates a brand-new String behind the scenes.</p>
            <pre><code>String name = "selenium";
System.out.println(name.length());          // 8
System.out.println(name.toUpperCase());     // SELENIUM
System.out.println(name.substring(0, 3));   // sel
System.out.println(name.charAt(0));          // s
System.out.println(name.contains("len"));    // true
System.out.println(name.replace("s", "S"));  // Selenium
String[] parts = "a,b,c".split(",");         // ["a", "b", "c"]</code></pre>
            <p><strong>Why immutability matters:</strong> if you write a loop that keeps doing <code>name = name + "x"</code> thousands of times, Java is secretly creating thousands of new String objects — that's why <code>StringBuilder</code> exists, for when you need to build text efficiently inside a loop.</p>
            <pre><code>StringBuilder sb = new StringBuilder();
sb.append("Hello").append(" ").append("World");
System.out.println(sb.toString()); // Hello World</code></pre>
            <p><strong>Why this matters for your job:</strong> you'll constantly read text from web pages in Selenium (<code>element.getText()</code>) and need to trim, compare, or split it to verify your test assertions are correct.</p>
          `,
          quiz: {
            q: "What happens when you try to access index 5 of an array that has only 5 elements (indexes 0–4)?",
            options: ["It returns null", "It returns 0", "ArrayIndexOutOfBoundsException is thrown", "Java auto-expands the array"],
            correct: 2,
            explain: "Arrays are fixed size, and indexing starts at 0 — so an array of 5 elements has valid indexes 0 to 4 only."
          }
        },
        {
          id: "collections",
          title: "Collections",
          quick: "Flexible, resizable containers — the upgrade from arrays when you don't know how many items you'll have.",
          body: `
            <p>Arrays have a fixed size decided up front. In real programs, you usually don't know how many items you'll need to store — collections solve that by growing and shrinking automatically.</p>
            <h4>List — an ordered, resizable collection (allows duplicates)</h4>
            <pre><code>List&lt;String&gt; names = new ArrayList&lt;&gt;();
names.add("Asha");
names.add("Ravi");
names.add("Asha"); // duplicates allowed
System.out.println(names.get(0));   // Asha
names.remove("Ravi");
System.out.println(names.size());  // 2</code></pre>
            <h4>Set — no duplicates allowed</h4>
            <pre><code>Set&lt;String&gt; uniqueNames = new HashSet&lt;&gt;();
uniqueNames.add("Asha");
uniqueNames.add("Asha"); // ignored — already exists
System.out.println(uniqueNames.size()); // 1</code></pre>
            <h4>Map — key-value pairs (like a real dictionary)</h4>
            <pre><code>Map&lt;String, Integer&gt; ages = new HashMap&lt;&gt;();
ages.put("Asha", 25);
ages.put("Ravi", 30);
System.out.println(ages.get("Asha")); // 25
for (String key : ages.keySet()) {
    System.out.println(key + " is " + ages.get(key));
}</code></pre>
            <h4>Which one do I use?</h4>
            <p>Need order and duplicates allowed → <strong>List</strong>. Need to guarantee no duplicates → <strong>Set</strong>. Need to look something up by a name/ID instantly → <strong>Map</strong>.</p>
            <p><strong>Why this matters for your job:</strong> when Selenium finds multiple matching elements on a page (<code>findElements</code>), it returns a <strong>List</strong> of elements. You'll loop through that list constantly to check each row of a table, each item in a dropdown, etc.</p>
          `,
          quiz: {
            q: "You need to store usernames and make absolutely sure there are no duplicates, with no need to look anything up by a key. Which collection fits best?",
            options: ["ArrayList", "HashMap", "HashSet", "Array"],
            correct: 2,
            explain: "A Set automatically rejects duplicate values, which is exactly the requirement here."
          }
        },
        {
          id: "exception-handling",
          title: "Exception Handling",
          quick: "How Java deals with things going wrong — without crashing the whole program.",
          body: `
            <p>An exception is Java's way of saying "something unexpected happened" — like dividing by zero, or a file that doesn't exist. Without handling, one error crashes your entire program. Exception handling lets you catch the problem and decide what to do instead of letting everything fall apart.</p>
            <h4>try / catch / finally</h4>
            <pre><code>try {
    int result = 10 / 0; // this will fail
} catch (ArithmeticException e) {
    System.out.println("Can't divide by zero: " + e.getMessage());
} finally {
    System.out.println("This always runs, error or not");
}</code></pre>
            <p>Read it as: "Try this risky code. If a specific problem happens, catch it and handle it gracefully. Either way, always run the finally block at the end (often used to close files or browser connections)."</p>
            <h4>Checked vs Unchecked exceptions</h4>
            <p><strong>Checked</strong> exceptions are ones Java forces you to handle at compile time (e.g. <code>IOException</code> when reading a file — the file might not exist, so Java insists you plan for that). <strong>Unchecked</strong> exceptions (like <code>NullPointerException</code> or <code>ArrayIndexOutOfBoundsException</code>) are bugs that show up only when the program runs — Java doesn't force you to handle these in advance, but a good program still should.</p>
            <h4>Throwing your own exceptions</h4>
            <pre><code>public void setAge(int age) {
    if (age < 0) {
        throw new IllegalArgumentException("Age cannot be negative");
    }
}</code></pre>
            <h4>Multiple catch blocks</h4>
            <pre><code>try {
    // risky code
} catch (NullPointerException e) {
    System.out.println("Something was null");
} catch (Exception e) {
    System.out.println("Some other problem: " + e.getMessage());
}</code></pre>
            <p><strong>Why this matters for your job:</strong> in Selenium, an element might not be on the page yet, or might disappear right when you click it — these throw exceptions like <code>NoSuchElementException</code> or <code>StaleElementReferenceException</code>. Real-world automation frameworks are full of try/catch to keep one failed step from crashing an entire test suite.</p>
          `,
          quiz: {
            q: "What's the main purpose of a finally block?",
            options: ["It only runs if there's an error", "It runs no matter what — error or not", "It replaces the try block", "It stops the program"],
            correct: 1,
            explain: "finally always executes, whether an exception was thrown or not — commonly used for cleanup like closing a browser or file."
          }
        },
        {
          id: "file-handling",
          title: "File Handling",
          quick: "Reading from and writing to files — like Excel sheets and config files your tests will use constantly.",
          body: `
            <p>Programs often need to read data from files (think: a list of test usernames in an Excel file) or write results to files (think: a test report). File handling is how Java talks to your hard disk.</p>
            <h4>Writing to a file</h4>
            <pre><code>FileWriter writer = new FileWriter("output.txt");
writer.write("Test passed!");
writer.close(); // always close — otherwise data might not actually save</code></pre>
            <h4>Reading from a file</h4>
            <pre><code>BufferedReader reader = new BufferedReader(new FileReader("input.txt"));
String line;
while ((line = reader.readLine()) != null) {
    System.out.println(line);
}
reader.close();</code></pre>
            <h4>The safer, modern way: try-with-resources</h4>
            <p>This automatically closes the file for you, even if an error happens — no risk of forgetting <code>.close()</code>.</p>
            <pre><code>try (BufferedReader reader = new BufferedReader(new FileReader("input.txt"))) {
    String line;
    while ((line = reader.readLine()) != null) {
        System.out.println(line);
    }
} catch (IOException e) {
    System.out.println("File error: " + e.getMessage());
}</code></pre>
            <p><strong>Why this matters for your job:</strong> this is the foundation for "Data Driven Testing" (Week 7–8), where instead of hardcoding test data, you read login credentials, search terms, or expected results from an Excel/CSV file so the same test can run with 100 different sets of data.</p>
          `,
          quiz: {
            q: "Why is try-with-resources preferred over manually calling .close()?",
            options: ["It's faster to type", "It automatically closes the file even if an error occurs", "It avoids needing exception handling", "Files don't need closing in Java"],
            correct: 1,
            explain: "try-with-resources guarantees the file is closed automatically, even if an exception is thrown mid-way — preventing resource leaks."
          }
        },
        {
          id: "jdbc",
          title: "JDBC",
          quick: "Java's bridge to talk to a database — send SQL, get results back as Java objects.",
          body: `
            <p>JDBC (Java Database Connectivity) is the standard way a Java program connects to a database, runs SQL queries, and gets the results back to use in code.</p>
            <h4>The basic flow — 5 steps, every time</h4>
            <pre><code>// 1. Load the driver & connect
Connection conn = DriverManager.getConnection(
    "jdbc:mysql://localhost:3306/testdb", "username", "password");

// 2. Create a statement
Statement stmt = conn.createStatement();

// 3. Run a query
ResultSet rs = stmt.executeQuery("SELECT * FROM users");

// 4. Read the results
while (rs.next()) {
    System.out.println(rs.getString("name") + " - " + rs.getInt("age"));
}

// 5. Close everything
rs.close();
stmt.close();
conn.close();</code></pre>
            <h4>PreparedStatement — the safer way to run queries with variables</h4>
            <p>If you build a query by gluing strings together with user input, you open the door to SQL Injection (a security hole where someone sneaks SQL commands into your input). <code>PreparedStatement</code> avoids this by treating input strictly as data, never as code.</p>
            <pre><code>PreparedStatement ps = conn.prepareStatement(
    "SELECT * FROM users WHERE username = ?");
ps.setString(1, userInput);
ResultSet rs = ps.executeQuery();</code></pre>
            <p><strong>Why this matters for your job:</strong> as a tester, you'll often need to verify that what shows up on a web page actually matches what's stored in the database — for example, after a user signs up via the UI, you query the database directly with JDBC to confirm the record was created correctly. This is called "back-end validation."</p>
          `,
          quiz: {
            q: "Why use PreparedStatement instead of plain Statement when a query includes user input?",
            options: ["It's faster to write", "It prevents SQL injection by treating input as data, not code", "It works without a database connection", "It's required by Java syntax"],
            correct: 1,
            explain: "PreparedStatement separates the query structure from the data values, which protects against SQL injection attacks."
          }
        },
        {
          id: "java8",
          title: "Java 8 Features",
          quick: "A major upgrade to Java that introduced shorter, more powerful ways to write code — especially for working with collections.",
          body: `
            <h4>Lambda Expressions — a function written in one line</h4>
            <p>Before Java 8, writing a small piece of behavior (like "compare two numbers") required a lot of boilerplate code. Lambdas let you write just the logic itself.</p>
            <pre><code>// Old way
Runnable r1 = new Runnable() {
    public void run() {
        System.out.println("Running");
    }
};
// Java 8 lambda way
Runnable r2 = () -> System.out.println("Running");</code></pre>
            <h4>Streams — processing collections in a pipeline</h4>
            <p>Streams let you describe <em>what</em> you want done to a list (filter it, transform it, count it) without manually writing loops.</p>
            <pre><code>List&lt;Integer&gt; numbers = Arrays.asList(1, 2, 3, 4, 5, 6);

List&lt;Integer&gt; evenSquares = numbers.stream()
    .filter(n -> n % 2 == 0)   // keep only even numbers
    .map(n -> n * n)            // square each one
    .collect(Collectors.toList());

System.out.println(evenSquares); // [4, 16, 36]</code></pre>
            <p>Read it left to right like a sentence: "Take the numbers, keep the even ones, square each, collect into a list."</p>
            <h4>Optional — a safer way to say "this might not have a value"</h4>
            <pre><code>Optional&lt;String&gt; name = Optional.ofNullable(getName());
if (name.isPresent()) {
    System.out.println(name.get());
} else {
    System.out.println("No name found");
}</code></pre>
            <p>This avoids a huge number of <code>NullPointerException</code> bugs by forcing you to explicitly check before using a value that might be missing.</p>
            <h4>Method References</h4>
            <pre><code>List&lt;String&gt; names = Arrays.asList("Asha", "ravi", "Tom");
names.forEach(System.out::println); // shorthand for: name -> System.out.println(name)</code></pre>
            <p><strong>Why this matters for your job:</strong> modern automation frameworks (especially Rest Assured for API testing, Week 12–13) use streams and lambdas heavily to filter and validate JSON response data in just a couple of lines.</p>
          `,
          quiz: {
            q: "What does numbers.stream().filter(n -> n % 2 == 0) do?",
            options: ["Doubles every number", "Removes all numbers", "Keeps only even numbers", "Sorts the numbers"],
            correct: 2,
            explain: "filter() keeps only the elements where the condition (n % 2 == 0, meaning 'is even') is true."
          }
        },
        {
          id: "code-challenges",
          title: "Code Challenges (Practice)",
          quick: "This isn't a new topic — it's where you actually prove you understood Java Basics through Java 8 by solving problems.",
          body: `
            <p>This checkpoint exists because reading about Java and actually writing it under pressure (like in an interview) are very different skills. Treat this as "test yourself" time before moving on.</p>
            <h4>Try writing these yourself before checking any solution online</h4>
            <ul>
              <li>Reverse a String without using the built-in <code>reverse()</code> method.</li>
              <li>Find the largest number in an array.</li>
              <li>Count how many times each character appears in a String (hint: use a HashMap).</li>
              <li>Check if a String is a palindrome (reads the same forwards and backwards).</li>
              <li>Remove duplicate elements from an ArrayList.</li>
              <li>Write a custom exception class and throw it when an input is invalid.</li>
            </ul>
            <h4>Example: Palindrome check</h4>
            <pre><code>public static boolean isPalindrome(String str) {
    String reversed = new StringBuilder(str).reverse().toString();
    return str.equalsIgnoreCase(reversed);
}
// isPalindrome("madam") -> true
// isPalindrome("hello") -> false</code></pre>
            <p><strong>Interview tip:</strong> interviewers care less about whether you memorized the "trick" and more about whether you can explain your thinking out loud step by step. Practice narrating your logic as you code, not just typing silently.</p>
          `
        }
      ]
    }
  ]
});
