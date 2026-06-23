window.ROADMAP_DATA[0].groups.push({
  id: "dsa",
  title: "DSA (Data Structures & Algorithms)",
  topics: [
    {
      id: "dsa-arrays",
      title: "Arrays (DSA view)",
      quick: "You met arrays in Java basics. In DSA, you study HOW operations on arrays cost time — this is what interviewers actually probe.",
      body: `
        <p>In DSA, every operation has a "cost" measured in Big-O notation — basically, "how much slower does this get as the data grows bigger?" For arrays:</p>
        <ul>
          <li><strong>Access by index</strong> (e.g. <code>arr[3]</code>): instant, O(1) — Java jumps straight to that memory spot.</li>
          <li><strong>Search for a value:</strong> O(n) — in the worst case, you check every single item.</li>
          <li><strong>Insert/delete in the middle:</strong> O(n) — everything after that spot has to shift over.</li>
        </ul>
        <p>"O(1)" means constant time (always fast, no matter the size). "O(n)" means the time grows in direct proportion to the number of items (n). These two letters, O(...), describe the worst-case growth pattern — this single idea is the backbone of almost every DSA interview question.</p>
        <h4>Two-pointer technique (a very common interview pattern)</h4>
        <pre><code>// Check if array has two numbers that sum to target
int[] arr = {2, 7, 11, 15};
int left = 0, right = arr.length - 1, target = 9;
while (left < right) {
    int sum = arr[left] + arr[right];
    if (sum == target) {
        System.out.println("Found: " + arr[left] + ", " + arr[right]);
        break;
    } else if (sum < target) left++;
    else right--;
}</code></pre>
        <p><strong>Why this matters for your job:</strong> SDET interviews routinely include 1-2 DSA/array questions even for "testing" roles, because they want to see if you can think logically under pressure — not because you'll use this daily in Selenium.</p>
      `,
      quiz: {
        q: "What does O(n) mean in plain terms?",
        options: ["The code never finishes", "Time stays the same no matter the input size", "Time grows proportionally with the input size", "The code uses n loops always"],
        correct: 2,
        explain: "O(n) means as the number of items (n) grows, the time taken grows at roughly the same rate — directly proportional."
      }
    },
    {
      id: "arraylist",
      title: "ArrayList (DSA view)",
      quick: "A resizable array under the hood — understanding when it's fast and when it's slow.",
      body: `
        <p>An ArrayList is built on top of a regular array that automatically grows when it gets full (usually by creating a new, bigger array and copying everything over). Knowing this explains its performance:</p>
        <ul>
          <li><strong>get(index):</strong> O(1) — fast, same as array access.</li>
          <li><strong>add() at the end:</strong> usually O(1), but occasionally O(n) when it needs to resize and copy everything.</li>
          <li><strong>add()/remove() in the middle:</strong> O(n) — everything after has to shift.</li>
        </ul>
        <pre><code>ArrayList&lt;String&gt; list = new ArrayList&lt;&gt;();
list.add("a"); list.add("b"); list.add("c");
list.add(1, "z");      // insert "z" at index 1 -> shifts "b","c" right
list.remove("a");      // removes by value
list.remove(0);        // removes by index
System.out.println(list.indexOf("c")); // position of "c"</code></pre>
        <p><strong>Common interview question:</strong> "ArrayList vs LinkedList — when would you use which?" Answer: ArrayList for fast random access (lots of reading by index); LinkedList for fast insertion/deletion at the start/middle when you rarely access by index.</p>
      `
    },
    {
      id: "linked-list",
      title: "Linked List",
      quick: "A chain of nodes where each one points to the next — good for fast insertion, bad for random access.",
      body: `
        <p>Instead of one continuous block of memory (like an array), a Linked List is a chain: each "node" holds a value AND a pointer to the next node. To find the 5th item, you must walk through nodes 1, 2, 3, 4 first — there's no jumping directly to it.</p>
        <pre><code>class Node {
    int data;
    Node next;
    Node(int data) { this.data = data; }
}

// Build: 10 -> 20 -> 30
Node head = new Node(10);
head.next = new Node(20);
head.next.next = new Node(30);

// Traverse and print all values
Node current = head;
while (current != null) {
    System.out.println(current.data);
    current = current.next;
}</code></pre>
        <h4>Why use it over an array?</h4>
        <p>Inserting at the front of an array means shifting every existing element over — O(n). Inserting at the front of a linked list just means creating a new node and pointing it at the old head — O(1).</p>
        <p><strong>Trade-off:</strong> linked lists waste a bit of memory on the "next" pointers, and you lose instant access-by-index — you always have to walk from the start.</p>
      `,
      quiz: {
        q: "Why is finding the 100th element slower in a Linked List than in an Array?",
        options: ["Linked Lists are always slower at everything", "You must walk node-by-node from the start — no direct jump", "Arrays don't have indexes", "Linked Lists store data out of order"],
        correct: 1,
        explain: "A Linked List has no direct addressing — you must traverse from the head, one node at a time, to reach the 100th item."
      }
    },
    {
      id: "doubly-linked-list",
      title: "Doubly Linked List",
      quick: "Like a Linked List, but each node also points BACKWARD — so you can travel in both directions.",
      body: `
        <p>A regular (singly) Linked List only lets you move forward. A Doubly Linked List adds a second pointer on every node pointing to the <em>previous</em> node too — so you can walk backward from any point, and deleting a node is easier because you don't need to track "the node before it" separately.</p>
        <pre><code>class DNode {
    int data;
    DNode next;
    DNode prev;
    DNode(int data) { this.data = data; }
}</code></pre>
        <p>Java's built-in <code>LinkedList</code> class is actually implemented as a doubly linked list already — that's why it can efficiently add/remove from both the front and the back.</p>
        <pre><code>LinkedList&lt;Integer&gt; dll = new LinkedList&lt;&gt;();
dll.addFirst(1);
dll.addLast(2);
dll.removeFirst();
System.out.println(dll.peekLast());</code></pre>
        <p><strong>Trade-off:</strong> each node now stores two pointers instead of one, so it uses a bit more memory — a classic example of trading memory for convenience/speed.</p>
      `
    },
    {
      id: "stack",
      title: "Stack",
      quick: "Last In, First Out (LIFO) — like a stack of plates. You can only take from the top.",
      body: `
        <p>Picture a stack of plates: you always add a new plate to the top, and you always remove from the top. You can't grab a plate from the middle without taking everything above it off first. That's exactly how a Stack works in code.</p>
        <pre><code>Stack&lt;Integer&gt; stack = new Stack&lt;&gt;();
stack.push(1);   // add to top
stack.push(2);
stack.push(3);
System.out.println(stack.peek());  // 3 (look at top, don't remove)
System.out.println(stack.pop());   // 3 (remove and return top)
System.out.println(stack.pop());   // 2
System.out.println(stack.isEmpty()); // false</code></pre>
        <h4>Real uses</h4>
        <ul>
          <li>The "Undo" button in any app (each action pushed onto a stack; undo pops the last one).</li>
          <li>Checking if brackets in code are balanced — <code>(([]))</code> valid, <code>([)]</code> invalid.</li>
          <li>Your browser's "Back" button history.</li>
        </ul>
        <h4>Classic interview question: Balanced Parentheses</h4>
        <pre><code>public static boolean isBalanced(String s) {
    Stack&lt;Character&gt; stack = new Stack&lt;&gt;();
    for (char c : s.toCharArray()) {
        if (c == '(' || c == '[' || c == '{') {
            stack.push(c);
        } else {
            if (stack.isEmpty()) return false;
            char open = stack.pop();
            if (c == ')' && open != '(') return false;
            if (c == ']' && open != '[') return false;
            if (c == '}' && open != '{') return false;
        }
    }
    return stack.isEmpty();
}</code></pre>
      `,
      quiz: {
        q: "In a Stack, which item gets removed when you call pop()?",
        options: ["The first one added", "A random one", "The most recently added (top) one", "The smallest one"],
        correct: 2,
        explain: "Stacks are LIFO (Last In, First Out) — pop() always removes the most recently added item, the one on top."
      }
    },
    {
      id: "queue",
      title: "Queue",
      quick: "First In, First Out (FIFO) — like a checkout line. First person in line gets served first.",
      body: `
        <p>A Queue works like people lining up at a shop counter: whoever joined the line first gets served first. New people join at the back; service happens from the front.</p>
        <pre><code>Queue&lt;Integer&gt; queue = new LinkedList&lt;&gt;();
queue.offer(1);  // add to back
queue.offer(2);
queue.offer(3);
System.out.println(queue.peek());  // 1 (front of line)
System.out.println(queue.poll());  // 1 (remove and return front)
System.out.println(queue.poll());  // 2</code></pre>
        <h4>Real uses</h4>
        <ul>
          <li>Print job queue — first document sent prints first.</li>
          <li>Task scheduling in operating systems.</li>
          <li>BFS (Breadth-First Search) traversal of trees and graphs — covered later in this section.</li>
        </ul>
        <h4>Variant: Priority Queue</h4>
        <p>Instead of strict "first come first served," items come out in order of importance/priority — e.g. a hospital ER treats the most critical patient first, not the one who arrived first.</p>
        <pre><code>PriorityQueue&lt;Integer&gt; pq = new PriorityQueue&lt;&gt;();
pq.add(5); pq.add(1); pq.add(3);
System.out.println(pq.poll()); // 1 (smallest first, by default)</code></pre>
      `,
      quiz: {
        q: "Stack is to LIFO as Queue is to:",
        options: ["LILO", "FIFO", "FILO", "LIFI"],
        correct: 1,
        explain: "Queue follows FIFO — First In, First Out, like a real-world line."
      }
    },
    {
      id: "trees",
      title: "Trees",
      quick: "Data organized in a branching, hierarchical shape — like a family tree or a company org chart.",
      body: `
        <p>A Tree starts with one "root" item, which can have "children," which can have their own children, and so on — but unlike a linked list, it branches instead of staying a single line. Think of a folder structure on your computer: one root folder, containing subfolders, containing more subfolders.</p>
        <h4>Key vocabulary</h4>
        <ul>
          <li><strong>Root:</strong> the top-most node (no parent).</li>
          <li><strong>Leaf:</strong> a node with no children (bottom of a branch).</li>
          <li><strong>Height/Depth:</strong> how many levels deep the tree goes.</li>
        </ul>
        <h4>Binary Tree — each node has at most 2 children</h4>
        <pre><code>class TreeNode {
    int value;
    TreeNode left;
    TreeNode right;
    TreeNode(int value) { this.value = value; }
}

TreeNode root = new TreeNode(10);
root.left = new TreeNode(5);
root.right = new TreeNode(15);</code></pre>
        <h4>Binary Search Tree (BST) — a binary tree with a rule</h4>
        <p>Rule: everything in the left branch is smaller than the node, everything in the right branch is bigger. This rule alone makes searching extremely fast — O(log n) instead of checking every node.</p>
        <pre><code>      10
     /  \\
    5    15
   / \\     \\
  3   7    20</code></pre>
        <p>To find "7": start at 10 (7 is smaller, go left) → 5 (7 is bigger, go right) → 7 (found it). Each step cuts the remaining options roughly in half — that's where "log n" comes from.</p>
        <p><strong>Why this matters for your job:</strong> while you won't build trees in everyday testing work, understanding tree traversal is the foundation for BFS/DFS (next topics), which DO show up when interviewers test your problem-solving under pressure.</p>
      `,
      quiz: {
        q: "In a Binary Search Tree, where would a value smaller than the root always be located?",
        options: ["In the right subtree", "In the left subtree", "It can be anywhere", "At the root itself"],
        correct: 1,
        explain: "BSTs follow the rule: left subtree contains smaller values, right subtree contains larger values."
      }
    },
    {
      id: "graphs",
      title: "Graphs",
      quick: "Like a tree, but more flexible — nodes can connect to ANY other node, not just children, and connections can even loop back.",
      body: `
        <p>A graph is a set of points (called "nodes" or "vertices") connected by lines (called "edges"). A map of cities connected by roads is a graph. A social network where people are connected as "friends" is a graph. Unlike a tree, there's no strict hierarchy — any node can connect to any other.</p>
        <h4>Key types</h4>
        <ul>
          <li><strong>Directed:</strong> connections have a one-way direction (Twitter "follows" — you can follow someone without them following back).</li>
          <li><strong>Undirected:</strong> connections go both ways (Facebook "friends" — mutual).</li>
          <li><strong>Weighted:</strong> connections have a "cost" attached (e.g. distance between cities, or time to travel).</li>
        </ul>
        <h4>Representing a graph in code — Adjacency List (most common)</h4>
        <pre><code>Map&lt;Integer, List&lt;Integer&gt;&gt; graph = new HashMap&lt;&gt;();
graph.put(1, Arrays.asList(2, 3));   // node 1 connects to 2 and 3
graph.put(2, Arrays.asList(1, 4));
graph.put(3, Arrays.asList(1));
graph.put(4, Arrays.asList(2));</code></pre>
        <p>This says: "1 is connected to 2 and 3. 2 is connected to 1 and 4." It's just a Map where each key has a List of its neighbors.</p>
        <p><strong>Why this matters for your job:</strong> graphs come up in interview logic questions like "find the shortest path" or "detect a cycle" — and the traversal techniques (BFS/DFS, next two topics) are exactly how you solve them.</p>
      `
    },
    {
      id: "hash-tables",
      title: "Hash Tables",
      quick: "The engine behind HashMap and HashSet — near-instant lookup by converting a key into a memory address.",
      body: `
        <p>You already used HashMap in the Collections topic. Now let's understand HOW it achieves near-instant <code>get()</code> and <code>put()</code>.</p>
        <h4>The trick: hashing</h4>
        <p>A "hash function" takes any input (like the String "Asha") and converts it into a number. That number tells the program exactly which "bucket" (slot in memory) to store or look for the data — so instead of checking every item one by one, it jumps directly to the right bucket.</p>
        <pre><code>Map&lt;String, Integer&gt; map = new HashMap&lt;&gt;();
map.put("apple", 1);   // hash("apple") decides which bucket this lands in
map.put("banana", 2);
System.out.println(map.get("apple")); // jumps straight to the bucket -> 1</code></pre>
        <h4>Collisions</h4>
        <p>Sometimes two different keys hash to the same bucket — that's called a collision. Java handles this internally (usually by storing a small list inside that bucket), so you don't have to manage it yourself, but it's why HashMap performance can degrade slightly if hashing is poor.</p>
        <h4>Big-O for a HashMap</h4>
        <p><strong>get(), put(), remove():</strong> O(1) on average — this near-instant lookup is THE reason HashMaps are everywhere in real code, including test automation frameworks for storing config values, test data, and locator strategies.</p>
      `,
      quiz: {
        q: "What makes HashMap lookups so fast compared to searching through a List?",
        options: ["It sorts the data first", "A hash function jumps directly to the right storage bucket", "It uses less memory", "It only stores numbers"],
        correct: 1,
        explain: "Hashing converts a key into a number that points directly to a bucket, avoiding the need to check every item one by one."
      }
    },
    {
      id: "heaps",
      title: "Heaps",
      quick: "A tree-shaped structure that always keeps the smallest (or largest) item easily accessible at the top.",
      body: `
        <p>A Heap is a special Binary Tree with one rule: in a Min-Heap, every parent is smaller than its children (so the smallest item is always at the root). A Max-Heap is the reverse — the largest is always at the root.</p>
        <pre><code>      1
     / \\
    3   2
   / \\
  5   4</code></pre>
        <p>Notice: 1 (root) is smaller than its children 3 and 2. 3 is smaller than its children 5 and 4. This isn't fully sorted — just enough order to instantly know the minimum.</p>
        <h4>In Java: PriorityQueue is built on a heap</h4>
        <pre><code>PriorityQueue&lt;Integer&gt; minHeap = new PriorityQueue&lt;&gt;();
minHeap.add(5); minHeap.add(1); minHeap.add(3);
System.out.println(minHeap.poll()); // 1 — always pulls the smallest

PriorityQueue&lt;Integer&gt; maxHeap = new PriorityQueue&lt;&gt;(Collections.reverseOrder());
maxHeap.add(5); maxHeap.add(1); maxHeap.add(3);
System.out.println(maxHeap.poll()); // 5</code></pre>
        <h4>Real uses</h4>
        <ul>
          <li>Task schedulers that always need to grab the "most urgent" task next.</li>
          <li>Finding the top-K largest/smallest items in a big dataset efficiently.</li>
        </ul>
      `
    },
    {
      id: "bfs",
      title: "BFS (Breadth-First Search)",
      quick: "Explore a tree or graph level by level, like ripples spreading out from a stone dropped in water.",
      body: `
        <p>BFS explores the closest nodes first, then moves outward. Picture dropping a stone in a pond — the ripple touches the nearest points first, then expands outward in rings. BFS uses a <strong>Queue</strong> to remember what to visit next (this is exactly why you learned Queue earlier).</p>
        <pre><code>void bfs(Map&lt;Integer, List&lt;Integer&gt;&gt; graph, int start) {
    Set&lt;Integer&gt; visited = new HashSet&lt;&gt;();
    Queue&lt;Integer&gt; queue = new LinkedList&lt;&gt;();
    queue.offer(start);
    visited.add(start);

    while (!queue.isEmpty()) {
        int current = queue.poll();
        System.out.println(current);
        for (int neighbor : graph.get(current)) {
            if (!visited.contains(neighbor)) {
                visited.add(neighbor);
                queue.offer(neighbor);
            }
        }
    }
}</code></pre>
        <p><strong>When to use BFS:</strong> when you need the <em>shortest path</em> between two points, or need to explore "closest things first" — like finding all your direct friends before friends-of-friends on a social network.</p>
      `
    },
    {
      id: "dfs",
      title: "DFS (Depth-First Search)",
      quick: "Explore as deep as possible down one path before backtracking — like solving a maze by following one wall all the way.",
      body: `
        <p>DFS picks one direction and goes as far as it can before backing up and trying another path — like exploring a maze by always taking the first available turn and following it to a dead end before retracing your steps. DFS uses a <strong>Stack</strong> (or recursion, which secretly uses a stack behind the scenes).</p>
        <pre><code>void dfs(Map&lt;Integer, List&lt;Integer&gt;&gt; graph, int node, Set&lt;Integer&gt; visited) {
    if (visited.contains(node)) return;
    visited.add(node);
    System.out.println(node);
    for (int neighbor : graph.get(node)) {
        dfs(graph, neighbor, visited);
    }
}</code></pre>
        <p>Notice this function calls itself — that's <strong>recursion</strong>, a function that solves a problem by calling a smaller version of itself until it reaches a simple base case.</p>
        <h4>BFS vs DFS — the question every interviewer asks</h4>
        <table>
          <tr><th>BFS</th><th>DFS</th></tr>
          <tr><td>Uses a Queue</td><td>Uses a Stack (or recursion)</td></tr>
          <tr><td>Explores level by level</td><td>Explores one path fully before backtracking</td></tr>
          <tr><td>Best for shortest path</td><td>Best for exploring all possibilities, detecting cycles</td></tr>
        </table>
      `,
      quiz: {
        q: "Which data structure does DFS rely on (directly or via recursion)?",
        options: ["Queue", "Stack", "HashMap", "Array"],
        correct: 1,
        explain: "DFS goes deep down one path before backtracking — which is exactly the Last-In-First-Out behavior a Stack provides."
      }
    },
    {
      id: "dp",
      title: "Dynamic Programming",
      quick: "Solving a big problem by breaking it into smaller overlapping sub-problems, and remembering answers so you never recalculate the same thing twice.",
      body: `
        <p>This is the topic most beginners find scary — but the core idea is simple: <strong>if you've already solved a smaller piece of the problem, save that answer and reuse it instead of recalculating it.</strong></p>
        <h4>Classic example: Fibonacci numbers</h4>
        <p>The naive way recalculates the same values over and over:</p>
        <pre><code>// Slow — recalculates the same sub-problems repeatedly
int fib(int n) {
    if (n <= 1) return n;
    return fib(n - 1) + fib(n - 2);
}</code></pre>
        <p>The Dynamic Programming way remembers answers it already computed (called "memoization"):</p>
        <pre><code>Map&lt;Integer, Integer&gt; memo = new HashMap&lt;&gt;();
int fibFast(int n) {
    if (n <= 1) return n;
    if (memo.containsKey(n)) return memo.get(n); // already solved? reuse it
    int result = fibFast(n - 1) + fibFast(n - 2);
    memo.put(n, result);
    return result;
}</code></pre>
        <p>For fib(40), the naive version makes over a billion calls. The memoized version makes about 40. Same answer, dramatically less work.</p>
        <h4>Two ways to apply DP</h4>
        <ul>
          <li><strong>Top-down (memoization):</strong> start from the big problem, break it down, cache results as you go (shown above).</li>
          <li><strong>Bottom-up (tabulation):</strong> start from the smallest sub-problem and build upward, filling a table.</li>
        </ul>
        <p><strong>Honest note:</strong> DP is genuinely one of the harder DSA topics. Don't worry if it doesn't click immediately — even experienced engineers need repeated practice with it. For an SDET interview, knowing the concept and one or two classic examples (Fibonacci, climbing stairs) is usually enough; deep DP mastery is more of a pure software-engineer interview topic.</p>
      `
    },
    {
      id: "sorting",
      title: "Sorting Algorithms",
      quick: "Different strategies to put a list of items in order — each with different speed trade-offs.",
      body: `
        <h4>Bubble Sort — simplest, but slow</h4>
        <p>Repeatedly compare neighboring pairs and swap them if they're in the wrong order, like bubbles rising to the surface.</p>
        <pre><code>void bubbleSort(int[] arr) {
    for (int i = 0; i < arr.length - 1; i++) {
        for (int j = 0; j < arr.length - i - 1; j++) {
            if (arr[j] > arr[j + 1]) {
                int temp = arr[j];
                arr[j] = arr[j + 1];
                arr[j + 1] = temp;
            }
        }
    }
}</code></pre>
        <p>Speed: O(n²) — slow for large lists, but easy to understand and explain.</p>
        <h4>Merge Sort — split, sort, combine</h4>
        <p>Split the list in half repeatedly until each piece has 1 item (already "sorted"), then merge the pieces back together in order. Speed: O(n log n) — much faster than bubble sort for large data.</p>
        <h4>Quick Sort — pick a "pivot," sort around it</h4>
        <p>Choose one item as a pivot, put everything smaller to its left and everything bigger to its right, then repeat on each side. Speed: O(n log n) on average, used heavily in real-world libraries because it's fast in practice.</p>
        <h4>What Java actually does for you</h4>
        <pre><code>int[] numbers = {5, 2, 9, 1, 7};
Arrays.sort(numbers); // Java handles the algorithm internally

List&lt;String&gt; names = new ArrayList&lt;&gt;(List.of("Tom", "Asha", "Ravi"));
Collections.sort(names);
System.out.println(names); // [Asha, Ravi, Tom]</code></pre>
        <p><strong>Interview reality check:</strong> in real Java code, you will almost always just call <code>Arrays.sort()</code> or <code>Collections.sort()</code> — you rarely hand-write a sorting algorithm at work. But interviewers ask you to explain or write Bubble/Merge/Quick sort by hand to test your fundamental logic, so practice writing at least Bubble Sort from memory.</p>
      `,
      quiz: {
        q: "Which is true about Bubble Sort vs Merge Sort for a large list?",
        options: ["They're always equally fast", "Bubble Sort is generally faster", "Merge Sort is generally faster for large lists", "Neither can sort more than 100 items"],
        correct: 2,
        explain: "Merge Sort runs in O(n log n) time, which scales much better than Bubble Sort's O(n²) as the list grows large."
      }
    }
  ]
});
