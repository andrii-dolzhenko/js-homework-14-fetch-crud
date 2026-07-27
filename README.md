# JavaScript Homework #14 — Fetch API and CRUD

A JavaScript homework project focused on asynchronous HTTP requests using the
Fetch API, `async`/`await`, JSON, HTTP methods, CRUD operations, and error
handling.

## Live Demo

[Open the Fetch API CRUD Demo](https://andrii-dolzhenko.github.io/js-homework-14-fetch-crud/)

The demo provides an interactive interface for sending GET, POST, PUT, PATCH,
and DELETE requests to JSONPlaceholder.

## Implemented Functions

### `getData(segment)`

Sends a GET request to the specified API segment.

The function:

- builds the request URL from the JSONPlaceholder base URL and `segment`;
- explicitly uses the GET method;
- converts a successful response to JSON;
- returns the received data;
- returns the HTTP status code when the response is unsuccessful;
- returns the network error message when the request fails.

### `postData(segment, data)`

Sends a POST request with a JSON body.

The function:

- builds the request URL from the JSONPlaceholder base URL and `segment`;
- uses the POST method;
- serialises `data` with `JSON.stringify`;
- sends the `Content-Type: application/json` header;
- returns the received JSON data;
- returns an HTTP error message for an unsuccessful response;
- returns the network error message when the request fails.

### `putData(id, data)`

Completely replaces a resource using a PUT request.

The function:

- sends the request to `/posts/{id}`;
- uses the PUT method;
- serialises the request body as JSON;
- sends the `Content-Type: application/json` header;
- returns the received JSON data;
- handles HTTP and network errors.

### `patchData(id, data)`

Partially updates a resource using a PATCH request.

The function:

- sends the request to `/posts/{id}`;
- uses the PATCH method;
- serialises the request body as JSON;
- sends the `Content-Type: application/json` header;
- returns the received JSON data;
- handles HTTP and network errors.

### `deleteData(id)`

Deletes a resource using a DELETE request.

The function:

- sends the request to `/posts/{id}`;
- uses the DELETE method;
- returns `true` after a successful request;
- returns the HTTP status code when the response is unsuccessful;
- returns the network error message when the request fails;
- logs the result using the required message format.

## CRUD and HTTP Methods

| CRUD operation | HTTP method | Function       |
| -------------- | ----------- | -------------- |
| Create         | POST        | `postData()`   |
| Read           | GET         | `getData()`    |
| Replace        | PUT         | `putData()`    |
| Update         | PATCH       | `patchData()`  |
| Delete         | DELETE      | `deleteData()` |

## Interactive Demo

The demo page allows users to:

- switch between GET, POST, PUT, PATCH, and DELETE;
- configure a resource segment or resource ID;
- enter a JSON request body for POST, PUT, and PATCH;
- view the complete request endpoint;
- see loading, success, and error states;
- inspect the formatted server response;
- reset the interface to its initial GET state.

JSON request bodies are validated before a request is sent.

## Tests

The project contains five test files provided with the homework.

- GET request tests: 4;
- POST request tests: 3;
- PUT request tests: 2;
- PATCH request tests: 2;
- DELETE request tests: 3;
- total: 14 tests.

Run all tests:

```bash
npm test
```

Run tests in watch mode:

```bash
npm run test:watch
```

Current result:

```text
Test Files  5 passed (5)
Tests       14 passed (14)
```

## Local Demo

Start a local server from the `src` directory:

```bash
cd src
python3 -m http.server 8000
```

Open:

<http://localhost:8000>

## Project Structure

```text
js-homework-14-fetch-crud/
├── src/
│   ├── __test__/
│   │   ├── task1.test.js
│   │   ├── task2.test.js
│   │   ├── task3.test.js
│   │   ├── task4.test.js
│   │   └── task5.test.js
│   ├── demo.js
│   ├── index.html
│   ├── main.js
│   └── style.css
├── .gitignore
├── .prettierrc
├── package.json
├── README.md
├── vitest.config.js
├── vitest.setup.js
└── yarn.lock
```

## Project Files

- [JavaScript implementation](src/main.js)
- [Interactive demo](src/index.html)
- [Demo logic](src/demo.js)
- [Demo styles](src/style.css)
- [Homework tests](src/__test__)

## Technologies

- JavaScript
- Fetch API
- `async` / `await`
- JSON
- HTTP methods
- CRUD
- HTML5
- CSS3
- Vitest
- jsdom
- JSONPlaceholder

## API Notice

JSONPlaceholder is a test API. POST, PUT, PATCH, and DELETE requests are
simulated and do not permanently modify data on the server.

© Andrii Dolzhenko. All Rights Reserved. 2026.
