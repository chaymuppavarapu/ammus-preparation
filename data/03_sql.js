window.ROADMAP_DATA[0].groups.push({
  id: "sql",
  title: "SQL",
  topics: [
    {
      id: "sql-crud",
      title: "CRUD",
      quick: "The 4 basic things you can do to data: Create, Read, Update, Delete.",
      body: `
        <p>Almost every interaction with a database boils down to these four actions. Think of a database table like a spreadsheet — CRUD is everything you can do to the rows in it.</p>
        <h4>Create — INSERT</h4>
        <pre><code>INSERT INTO users (name, email, age)
VALUES ('Asha', 'asha@mail.com', 25);</code></pre>
        <h4>Read — SELECT</h4>
        <pre><code>SELECT * FROM users;                    -- get every column, every row
SELECT name, email FROM users;          -- only specific columns
SELECT * FROM users WHERE age > 20;     -- only rows matching a condition</code></pre>
        <h4>Update — UPDATE</h4>
        <pre><code>UPDATE users
SET age = 26
WHERE name = 'Asha';</code></pre>
        <p><strong>Critical warning:</strong> if you forget the <code>WHERE</code> clause on an UPDATE or DELETE, it applies to <em>every single row</em> in the table. This is one of the most common (and dangerous) real-world mistakes — always double-check your WHERE clause before running these.</p>
        <h4>Delete — DELETE</h4>
        <pre><code>DELETE FROM users WHERE name = 'Asha';</code></pre>
        <p><strong>Why this matters for your job:</strong> as a tester, you'll constantly use SELECT to verify data after a UI action (e.g. "did this order actually get created in the database?"), and occasionally INSERT/UPDATE/DELETE to set up or clean up test data directly.</p>
      `,
      quiz: {
        q: "What happens if you run UPDATE users SET age = 0; with no WHERE clause?",
        options: ["Nothing happens, SQL blocks it", "Only the first row updates", "Every single row in the table gets age set to 0", "It throws an error"],
        correct: 2,
        explain: "Without a WHERE clause, UPDATE (and DELETE) applies to every row in the table — a very common and costly mistake."
      }
    },
    {
      id: "sql-joins",
      title: "Joins",
      quick: "Combining data from two or more tables based on a shared column — like matching puzzle pieces.",
      body: `
        <p>Real databases split data across multiple tables to avoid repetition (e.g. a "users" table and a separate "orders" table, linked by a user ID). Joins let you pull related data from both tables in a single query.</p>
        <h4>Sample tables</h4>
        <p><strong>users:</strong> id, name &nbsp;&nbsp; | &nbsp;&nbsp; <strong>orders:</strong> id, user_id, product</p>
        <h4>INNER JOIN — only matching rows from both tables</h4>
        <pre><code>SELECT users.name, orders.product
FROM users
INNER JOIN orders ON users.id = orders.user_id;</code></pre>
        <p>Only shows users who actually have an order. A user with zero orders won't appear at all.</p>
        <h4>LEFT JOIN — everything from the left table, matched data if it exists</h4>
        <pre><code>SELECT users.name, orders.product
FROM users
LEFT JOIN orders ON users.id = orders.user_id;</code></pre>
        <p>Shows ALL users, even those with no orders — for those, the product column shows NULL (empty).</p>
        <h4>RIGHT JOIN — the mirror opposite of LEFT JOIN</h4>
        <p>Shows everything from the right table (orders), with matched user data if it exists.</p>
        <h4>The easiest way to remember it</h4>
        <p>Picture two overlapping circles (a Venn diagram). INNER JOIN = only the overlap. LEFT JOIN = the whole left circle plus the overlap. RIGHT JOIN = the whole right circle plus the overlap. FULL JOIN = both circles entirely.</p>
        <p><strong>Why this matters for your job:</strong> when validating test data, you'll often need to join a "users" table with an "orders" or "transactions" table to verify the full picture matches what the UI displays.</p>
      `,
      quiz: {
        q: "You want to list ALL users, including ones who never placed an order. Which join do you use?",
        options: ["INNER JOIN", "LEFT JOIN", "Neither — joins always hide unmatched rows", "You can't show users without orders"],
        correct: 1,
        explain: "LEFT JOIN keeps every row from the left table (users) regardless of whether a match exists in the right table."
      }
    },
    {
      id: "sql-functions",
      title: "Functions",
      quick: "Built-in tools that transform or calculate values for you, instead of doing it manually.",
      body: `
        <h4>String functions</h4>
        <pre><code>SELECT UPPER(name) FROM users;               -- ASHA
SELECT LOWER(name) FROM users;               -- asha
SELECT LENGTH(name) FROM users;              -- 4
SELECT CONCAT(name, ' - ', email) FROM users; -- Asha - asha@mail.com
SELECT SUBSTRING(name, 1, 2) FROM users;     -- As</code></pre>
        <h4>Date functions</h4>
        <pre><code>SELECT NOW();                       -- current date and time
SELECT YEAR(order_date) FROM orders; -- extracts just the year</code></pre>
        <h4>Conditional logic inside a query: CASE</h4>
        <pre><code>SELECT name,
  CASE
    WHEN age < 18 THEN 'Minor'
    WHEN age >= 18 THEN 'Adult'
  END AS category
FROM users;</code></pre>
        <p><strong>Why this matters for your job:</strong> functions let you write smarter verification queries without pulling all the raw data into Java first — e.g. checking that an email column is properly lowercase, or that a date falls in the expected year.</p>
      `
    },
    {
      id: "sql-aggregates",
      title: "Aggregates",
      quick: "Functions that take many rows and boil them down into ONE summary value — totals, counts, averages.",
      body: `
        <pre><code>SELECT COUNT(*) FROM users;             -- how many rows total
SELECT AVG(age) FROM users;             -- average age
SELECT SUM(price) FROM orders;          -- total of all prices
SELECT MAX(price) FROM orders;          -- highest price
SELECT MIN(price) FROM orders;          -- lowest price</code></pre>
        <h4>GROUP BY — aggregate within categories</h4>
        <p>Without GROUP BY, COUNT/SUM/AVG apply to the whole table. With GROUP BY, they apply separately to each group.</p>
        <pre><code>SELECT user_id, COUNT(*) AS order_count
FROM orders
GROUP BY user_id;</code></pre>
        <p>This answers: "how many orders did EACH user place?" — one row per user, with their personal count.</p>
        <h4>HAVING — filtering on the aggregate result itself</h4>
        <p>You can't use WHERE to filter on an aggregated value (like COUNT) — that's what HAVING is for.</p>
        <pre><code>SELECT user_id, COUNT(*) AS order_count
FROM orders
GROUP BY user_id
HAVING COUNT(*) > 3;  -- only users with more than 3 orders</code></pre>
        <p><strong>The rule to remember:</strong> WHERE filters rows <em>before</em> grouping happens. HAVING filters groups <em>after</em> aggregation happens.</p>
      `,
      quiz: {
        q: "You want to find only the users who placed more than 5 orders. Which clause do you need?",
        options: ["WHERE COUNT(*) > 5", "HAVING COUNT(*) > 5", "GROUP BY > 5", "ORDER BY COUNT(*) > 5"],
        correct: 1,
        explain: "WHERE cannot filter on aggregate functions like COUNT(). HAVING is specifically designed to filter grouped/aggregated results."
      }
    },
    {
      id: "sql-subqueries",
      title: "Subqueries",
      quick: "A query nested inside another query — use the result of one question to help answer a bigger question.",
      body: `
        <p>A subquery is a SELECT statement placed inside another SQL statement, usually inside parentheses. It runs first, and its result gets used by the outer query.</p>
        <pre><code>-- Find users who placed at least one order
SELECT name FROM users
WHERE id IN (SELECT user_id FROM orders);</code></pre>
        <p>Read it inside-out: first the inner query finds all user_ids that appear in orders. Then the outer query finds the names of users matching those IDs.</p>
        <h4>Subquery in WHERE with a comparison</h4>
        <pre><code>-- Find orders priced above the average order price
SELECT * FROM orders
WHERE price > (SELECT AVG(price) FROM orders);</code></pre>
        <h4>Subquery as a temporary table (in FROM)</h4>
        <pre><code>SELECT user_id, total
FROM (
    SELECT user_id, SUM(price) AS total
    FROM orders
    GROUP BY user_id
) AS order_totals
WHERE total > 1000;</code></pre>
        <p><strong>Why this matters for your job:</strong> complex test data validation often needs "find me records where X relates to a calculated condition from another table" — exactly what subqueries solve, without writing two separate queries and combining results manually in Java.</p>
      `
    },
    {
      id: "sql-ddl",
      title: "DDL (Data Definition Language)",
      quick: "Commands that define or change the STRUCTURE of a database — tables and their columns, not the data inside them.",
      body: `
        <h4>CREATE — make a new table</h4>
        <pre><code>CREATE TABLE users (
    id INT PRIMARY KEY,
    name VARCHAR(50),
    age INT,
    email VARCHAR(100) UNIQUE
);</code></pre>
        <p><code>PRIMARY KEY</code> means this column uniquely identifies each row (no duplicates, never empty). <code>UNIQUE</code> means no two rows can share the same value in that column.</p>
        <h4>ALTER — change an existing table's structure</h4>
        <pre><code>ALTER TABLE users ADD COLUMN phone VARCHAR(15);
ALTER TABLE users DROP COLUMN phone;
ALTER TABLE users MODIFY COLUMN name VARCHAR(100);</code></pre>
        <h4>DROP — delete an entire table (structure AND all data)</h4>
        <pre><code>DROP TABLE users;</code></pre>
        <h4>TRUNCATE — empty a table's data but keep its structure</h4>
        <pre><code>TRUNCATE TABLE users;</code></pre>
        <p><strong>DROP vs DELETE vs TRUNCATE — a classic interview question:</strong> <code>DELETE</code> removes specific rows (you can filter with WHERE) and can be undone (rolled back). <code>TRUNCATE</code> wipes all rows instantly and resets things like auto-increment counters, but keeps the table itself. <code>DROP</code> destroys the table entirely, structure included.</p>
      `,
      quiz: {
        q: "Which command removes ALL rows from a table but keeps the table structure intact?",
        options: ["DROP TABLE", "DELETE FROM table (no WHERE)", "TRUNCATE TABLE", "ALTER TABLE"],
        correct: 2,
        explain: "TRUNCATE clears all data quickly while keeping the table's structure. DROP removes the table itself, and DELETE without WHERE also clears rows but is typically slower and fully logged."
      }
    },
    {
      id: "sql-dml",
      title: "DML (Data Manipulation Language)",
      quick: "Commands that work with the DATA inside tables — this is actually the same as the CRUD operations you already learned, grouped under one official name.",
      body: `
        <p>This topic is mostly a vocabulary clarification you'll want for interviews: SQL commands are grouped into categories, and DML is the official name for the commands that manipulate data (as opposed to DDL, which manipulates structure).</p>
        <table>
          <tr><th>Category</th><th>Commands</th><th>Affects</th></tr>
          <tr><td>DDL</td><td>CREATE, ALTER, DROP, TRUNCATE</td><td>Table structure</td></tr>
          <tr><td>DML</td><td>SELECT, INSERT, UPDATE, DELETE</td><td>The actual data/rows</td></tr>
        </table>
        <p>Some textbooks separate SELECT into its own category called "DQL" (Data Query Language), but most interviews and job contexts just lump it into DML — don't stress over which bucket SELECT goes into, the important thing is knowing what each command actually does, which you already covered in CRUD.</p>
        <h4>Transactions — making multiple DML changes safely together</h4>
        <pre><code>START TRANSACTION;
UPDATE accounts SET balance = balance - 100 WHERE id = 1;
UPDATE accounts SET balance = balance + 100 WHERE id = 2;
COMMIT;  -- save both changes permanently
-- or: ROLLBACK; to undo everything if something went wrong</code></pre>
        <p><strong>Why this matters for your job:</strong> interviewers love asking "what's the difference between DDL and DML" as a quick warm-up question — now you have a clean, confident answer.</p>
      `
    },
    {
      id: "sql-assessment",
      title: "Java Coding Assessment (Checkpoint)",
      quick: "The Week 1–3 checkpoint where you prove you can apply Core Java + DSA + SQL together, not just recite definitions.",
      body: `
        <p>This is your milestone for the Foundation phase. By now you should be comfortable enough to, without notes:</p>
        <ul>
          <li>Write a Java program using a class, a loop, and an if/else condition from scratch.</li>
          <li>Use at least one Collection (List, Set, or Map) correctly in a small program.</li>
          <li>Explain Big-O for at least Arrays, ArrayLists, and HashMaps in plain words.</li>
          <li>Write a SQL query combining a JOIN with a WHERE and a GROUP BY.</li>
          <li>Explain the difference between DDL and DML confidently.</li>
        </ul>
        <p><strong>How to actually prepare:</strong> don't just re-read — close this page and try writing 3 small Java programs and 3 SQL queries completely from memory. The gap between "I understood it when I read it" and "I can produce it under pressure" is exactly what this assessment (and your real interview) will test.</p>
      `
    }
  ]
});
