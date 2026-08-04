# Express Prototype — OS Health Check

A minimal [Express.js](https://expressjs.com/) server that exposes a single
`/health` endpoint reporting live operating system metrics. It is useful as a
lightweight health check / readiness probe for a Node.js process.

## What it does

The server listens on port `3000` and serves one route:

### `GET /health`

Returns a JSON payload describing the current state of the host machine and the
Node.js process:

```json
{
  "status": "UP",
  "uptime": "42s",
  "memory": {
    "freeMB": 5120,
    "totalMB": 16384,
    "usedPercentage": 69
  },
  "cpus": 8,
  "loadAvg": [1.23, 1.10, 0.98]
}
```

| Field                    | Description                                                        |
| ------------------------ | ------------------------------------------------------------------ |
| `status`                 | Always `"UP"` while the server is responding.                      |
| `uptime`                 | How long the Node.js process has been running, in seconds.         |
| `memory.freeMB`          | Free system memory, in megabytes.                                  |
| `memory.totalMB`         | Total system memory, in megabytes.                                 |
| `memory.usedPercentage`  | Percentage of memory currently in use.                             |
| `cpus`                   | Number of logical CPU cores.                                       |
| `loadAvg`                | System load average over the last 1, 5, and 15 minutes.            |

> **Note:** On Windows, `os.loadavg()` always returns `[0, 0, 0]` because the
> platform does not report a load average.

## Requirements

- [Node.js](https://nodejs.org/) 18 or later
- npm (bundled with Node.js)

## How to run it

1. Install the dependencies:

   ```bash
   npm install
   ```

2. Start the server:

   ```bash
   npm start
   ```

   You should see:

   ```
   Metrics server running on port 3000
   ```

3. Query the health endpoint:

   ```bash
   curl http://localhost:3000/health
   ```

   Or open [http://localhost:3000/health](http://localhost:3000/health) in your browser.

## Project structure

```
express-prototype/
├── server.js       # Express server exposing the /health endpoint
├── package.json    # Project metadata and dependencies
├── .gitignore      # Ignores node_modules and local env files
└── README.md       # This file
```
