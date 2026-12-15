// LabSamples server: serves the app and a small REST API with Bearer token auth.
// Plain Node, no libraries. Run: npm run app
const http = require("http");
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

const PORT = Number(process.env.PORT) || 3000;
const APP_DIR = path.join(__dirname, "..", "app");
const SAMPLES = JSON.parse(fs.readFileSync(path.join(__dirname, "data", "samples.json"), "utf8"));
const PASSWORD = "lab123";
const TOKEN_TTL_MS = 60 * 60 * 1000; // a token lives 1 hour

// token -> { email, expiresAt }. In memory: restarting the server logs everyone out.
const sessions = new Map();

const MIME = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json" };

function sendJson(res, status, body) {
    res.writeHead(status, { "Content-Type": "application/json", "Cache-Control": "no-store" });
    res.end(JSON.stringify(body));
}

function readBody(req) {
    return new Promise((resolve) => {
        let data = "";
        req.on("data", (chunk) => (data += chunk));
        req.on("end", () => {
            try {
                resolve(JSON.parse(data || "{}"));
            } catch {
                resolve(null);
            }
        });
    });
}

/** Returns the user's email if the request has a valid "Authorization: Bearer <token>" header */
function authenticate(req) {
    const header = req.headers.authorization || "";
    const [scheme, token] = header.split(" ");
    if (scheme !== "Bearer" || !token) return null;
    const session = sessions.get(token);
    if (!session || session.expiresAt < Date.now()) {
        sessions.delete(token);
        return null;
    }
    return session.email;
}

async function handleApi(req, res, url) {
    // POST /api/login -> { token, email }
    if (req.method === "POST" && url.pathname === "/api/login") {
        const body = await readBody(req);
        if (!body) return sendJson(res, 400, { error: "Body must be valid JSON" });
        const email = String(body.email || "").trim();
        if (!email.includes("@") || body.password !== PASSWORD) {
            return sendJson(res, 401, { error: "Invalid email or password" });
        }
        const token = crypto.randomBytes(24).toString("hex");
        sessions.set(token, { email, expiresAt: Date.now() + TOKEN_TTL_MS });
        return sendJson(res, 200, { token, email });
    }

    // POST /api/logout -> invalidates the token
    if (req.method === "POST" && url.pathname === "/api/logout") {
        const [, token] = (req.headers.authorization || "").split(" ");
        sessions.delete(token);
        res.writeHead(204);
        return res.end();
    }

    // GET /api/samples -> needs a valid token
    if (req.method === "GET" && url.pathname === "/api/samples") {
        if (!authenticate(req)) return sendJson(res, 401, { error: "Unauthorized" });
        return sendJson(res, 200, SAMPLES);
    }

    return sendJson(res, 404, { error: "Not found" });
}

function serveStatic(req, res, url) {
    const file = url.pathname === "/" ? "index.html" : url.pathname.slice(1);
    const fullPath = path.join(APP_DIR, path.normalize(file));
    if (!fullPath.startsWith(APP_DIR) || !fs.existsSync(fullPath) || fs.statSync(fullPath).isDirectory()) {
        res.writeHead(404, { "Content-Type": "text/plain" });
        return res.end("Not found");
    }
    res.writeHead(200, { "Content-Type": MIME[path.extname(fullPath)] || "application/octet-stream", "Cache-Control": "no-store" });
    fs.createReadStream(fullPath).pipe(res);
}

http
    .createServer((req, res) => {
        const url = new URL(req.url, `http://${req.headers.host}`);
        if (url.pathname.startsWith("/api/")) return handleApi(req, res, url);
        return serveStatic(req, res, url);
    })
    .listen(PORT, () => console.log(`LabSamples running on http://localhost:${PORT}`));
    