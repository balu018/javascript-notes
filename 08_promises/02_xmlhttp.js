/* 

🟢 1. What is XMLHttpRequest?
XMLHttpRequest (often called XHR) is an API built into browsers to send HTTP requests without reloading the page.

It was the foundation of AJAX (Asynchronous JavaScript and XML).

Even though fetch() is now preferred, understanding XHR helps you:

Read older codebases

Understand how modern tools evolved

🔧 2. Basic Syntax
js
Copy
Edit
let xhr = new XMLHttpRequest();
You use this object to:

Open a connection (open)

Send the request (send)

Handle response (onload, onerror)

🧪 3. GET Request Example
js
Copy
Edit
let xhr = new XMLHttpRequest();

xhr.open('GET', 'https://jsonplaceholder.typicode.com/posts/1');
xhr.onload = function () {
  if (xhr.status === 200) {
    console.log("Response:", xhr.responseText);
  } else {
    console.error("Error: " + xhr.status);
  }
};
xhr.onerror = function () {
  console.error("Network Error");
};

xhr.send();
🔄 4. Step-by-Step What Happens
open(method, url) → Prepares the request

onload → Triggered when the response is received

onerror → Triggered on connection failure

send() → Actually sends the request to the server

📩 5. POST Request with JSON Data
js
Copy
Edit
let xhr = new XMLHttpRequest();

xhr.open('POST', 'https://jsonplaceholder.typicode.com/posts');
xhr.setRequestHeader('Content-Type', 'application/json;charset=UTF-8');

xhr.onload = function () {
  console.log("Created:", xhr.responseText);
};

xhr.send(JSON.stringify({
  title: 'Hello',
  body: 'This is posted via XHR',
  userId: 1
}));
📡 6. Checking Status and Ready State
js
Copy
Edit
xhr.onreadystatechange = function () {
  if (xhr.readyState === 4 && xhr.status === 200) {
    console.log("Response:", xhr.responseText);
  }
};
readyState	Meaning
0	Request not initialized
1	Connection established
2	Request received
3	Processing request
4	Request finished & response ready

🔐 7. Sending Headers (e.g., Authorization)
js
Copy
Edit
xhr.setRequestHeader('Authorization', 'Bearer your_token_here');
Use this after open() but before send()

🔄 8. PUT / DELETE Request
PUT (Update):
js
Copy
Edit
xhr.open('PUT', 'https://api.example.com/posts/1');
xhr.setRequestHeader('Content-Type', 'application/json');
xhr.send(JSON.stringify({ title: 'Updated Title' }));
DELETE:
js
Copy
Edit
xhr.open('DELETE', 'https://api.example.com/posts/1');
xhr.send();
⚠️ 9. Synchronous vs Asynchronous
js
Copy
Edit
xhr.open('GET', url, false); // ⚠️ false = synchronous (blocking)
Not recommended — it blocks the browser!

Always use asynchronous (true or omit the 3rd param)

🟡 10. Comparison: XMLHttpRequest vs fetch()
Feature	XMLHttpRequest	fetch() (modern)
Syntax	Verbose	Cleaner
Promise-based	❌ No	✅ Yes
Async/Await Support	❌ No	✅ Yes
Streaming	Limited	Better
Error Handling	Tricky (onerror)	Simpler with .catch()

*/