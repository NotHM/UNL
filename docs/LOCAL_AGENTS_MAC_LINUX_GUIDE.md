# Connecting Local AI Agents on macOS & Linux (Laptop + Remote AI Studio / Antigravity)

This guide explains how **macOS** and **Linux** users can connect local inference engines (**Ollama**, **LM Studio**, **vLLM**, **llama.cpp**, and **LiquidAI LFM2.5**) to GlobalPulse in both **Local Laptop Mode** and **Remote Cloud / Sandbox Environments** (such as **Google AI Studio**, **Antigravity**, GitHub Codespaces, or Cloud Run).

---

## 1. Understanding Why `http://localhost:1234/v1` Can Fail in Remote Workspaces

When you open **Settings (⚙️) → Local & Cloud AI Agents** and test `http://localhost:1234/v1` or `http://localhost:11434`:

1. **In Local Laptop Mode (`npm run dev` on your Mac or Linux laptop):**
   Both the browser and the Express server (`server.ts`) run on the same machine, so `http://localhost:1234/v1` and `http://localhost:11434` resolve directly to your local GPU/CPU inference server.
2. **In Remote Cloud Workspaces (Google AI Studio, Antigravity, Cloud Run):**
   - The Node.js backend (`server.ts`) runs inside a **remote Linux container in the cloud**. Inside that container, `localhost:1234` points to the container's own loopback interface—**not** your MacBook or Linux workstation.
   - However, your **web browser** is running on your physical Mac or Linux laptop!
   - Therefore, GlobalPulse's `voiceAndAgentProviderService.ts` now performs a **two-stage connection**:
     - **Stage 1 (Direct Browser-to-Localhost Fetch):** Your browser directly calls `http://localhost:1234/v1/models` or `http://localhost:11434/api/tags` on your laptop. For this to succeed, your local server must allow **CORS (`Access-Control-Allow-Origin: *`)**.
     - **Stage 2 (HTTPS Tunnel / Server Proxy):** If your browser blocks mixed-content or Private Network Access (PNA) inside a sandboxed cross-origin iframe, you can expose your local server via a free HTTPS tunnel (`cloudflared`, `ngrok`, or `tailscale funnel`) and paste the `https://...` URL into **Local Server Endpoint**.

---

## 2. macOS Setup (Apple Silicon M1/M2/M3/M4 & Intel)

### Option A: Ollama on macOS (`http://localhost:11434`)
By default, Ollama only allows requests from `127.0.0.1` without cross-origin browser headers. To allow GlobalPulse (including when running inside AI Studio or Antigravity in Chrome/Brave/Safari) to reach your Mac's Ollama daemon:

```bash
# 1. Install Ollama (if not installed)
brew install ollama

# 2. Allow browser CORS origins for the macOS GUI app & launchd agent
launchctl setenv OLLAMA_ORIGINS "*"
launchctl setenv OLLAMA_HOST "127.0.0.1:11434"

# 3. Restart the Ollama app (or run directly in Terminal):
pkill Ollama || true
OLLAMA_ORIGINS="*" ollama serve &

# 4. Pull a lightweight multilingual model:
ollama pull llama3.2
```

Verify from your Mac terminal:
```bash
curl http://localhost:11434/api/tags
```

### Option B: LM Studio on macOS (`http://localhost:1234/v1`)
1. Open **LM Studio** on your Mac → go to the **Developer / Local Server (`<->`)** tab.
2. Load your model (e.g., `LiquidAI/LFM2.5-1.2B-Instruct-GGUF` or `Llama-3.2-3B-Instruct`).
3. **Crucial Step:** Toggle **Enable CORS** (`ON`) in the Server Settings panel.
4. Or start it via the macOS `lms` CLI:
   ```bash
   ~/.lmstudio/bin/lms server start --port 1234 --cors
   ```

### Option C: `llama.cpp` (`llama-server`) on macOS Metal
```bash
brew install llama.cpp
llama-server \
  -m ~/models/lfm2.5-omni-q4_k_m.gguf \
  --host 127.0.0.1 \
  --port 1234 \
  --cors "*"
```

---

## 3. Linux Setup (Ubuntu, Debian, Fedora, Arch)

### Option A: Ollama on Linux (`systemd` service)
On Linux, Ollama normally runs as a `systemd` service (`ollama.service`). Add `OLLAMA_ORIGINS=*` so browser tabs and remote web apps can query it:

```bash
# 1. Create a systemd drop-in override:
sudo mkdir -p /etc/systemd/system/ollama.service.d
cat << 'EOF' | sudo tee /etc/systemd/system/ollama.service.d/override.conf
[Service]
Environment="OLLAMA_ORIGINS=*"
Environment="OLLAMA_HOST=127.0.0.1:11434"
EOF

# 2. Reload systemd and restart Ollama:
sudo systemctl daemon-reload
sudo systemctl restart ollama

# 3. Pull model:
ollama pull llama3.2
```

### Option B: `vLLM` OpenAI-Compatible Server on Linux (NVIDIA CUDA / AMD ROCm)
```bash
vllm serve LiquidAI/LFM2.5-1.2B-Instruct \
  --host 127.0.0.1 \
  --port 1234 \
  --allowed-origins '["*"]' \
  --allowed-methods '["GET", "POST", "OPTIONS"]' \
  --allowed-headers '["*"]'
```

### Option C: `llama.cpp` / LM Studio AppImage on Linux
```bash
# llama.cpp server with CORS enabled:
./llama-server -m ./models/model.gguf --host 127.0.0.1 --port 1234 --cors "*"

# Or LM Studio CLI on Linux:
lms server start --port 1234 --cors
```

---

## 4. Connecting to Remote Settings (Google AI Studio, Antigravity, Cloud Run)

When running GlobalPulse inside **Google AI Studio**, **Antigravity**, or a remote cloud preview, there are **two ways** to connect your local Mac/Linux agent:

### Method 1: Direct Browser-to-Localhost (Zero Tunnel Required)
1. Enable CORS on your local server (`OLLAMA_ORIGINS="*"` or `lms server start --cors` as shown above).
2. If using **Chrome / Edge / Brave**, when clicking **✓ Test & Verify** in GlobalPulse, if Chrome shows a **"Allow this site to look for and connect to any device on your local network"** prompt, click **Allow**.
3. If using **Brave**, disable Shields for the AI Studio preview frame if Brave blocks localhost requests.

### Method 2: Secure HTTPS Tunnel (`cloudflared` / `ngrok` / `tailscale`) — Works in 100% of Browsers & Remote Containers
If your browser blocks `https://` → `http://localhost` due to strict iframe Private Network Access policies, or if you want the **remote AI Studio / Antigravity backend container itself** to reach your laptop's GPU:

#### Using Cloudflare Quick Tunnels (`cloudflared` — Free, No Account Required)
- **macOS:**
  ```bash
  brew install cloudflared
  # For LM Studio / vLLM / llama.cpp on port 1234:
  cloudflared tunnel --url http://localhost:1234
  # Or for Ollama on port 11434:
  cloudflared tunnel --url http://localhost:11434 --http-host-header="localhost:11434"
  ```
- **Linux:**
  ```bash
  # Debian/Ubuntu:
  curl -L https://github.com/cloudflare/cloudflared/releases/latest/download/cloudflared-linux-amd64 -o cloudflared
  chmod +x cloudflared
  ./cloudflared tunnel --url http://localhost:1234
  ```
- Copy the generated HTTPS URL (e.g. `https://bright-river-4912.trycloudflare.com`) and paste it into GlobalPulse **Settings (⚙️) → Local & Cloud AI Agents → Local Server Endpoint**:
  - For OpenAI-compatible (`openai-local`): `https://bright-river-4912.trycloudflare.com/v1`
  - For Ollama (`ollama-local`): `https://bright-river-4912.trycloudflare.com`
- Click **✓ Test & Verify** → **Use Agent**.

#### Using `ngrok` or `Tailscale Funnel`
```bash
# ngrok (rewrites Host header so Ollama/LM Studio accepts the request):
ngrok http 1234 --host-header="localhost:1234"

# Tailscale Funnel (if using Tailscale on macOS/Linux):
tailscale funnel 1234
```

#### Using SSH Reverse Port Forwarding (When SSH'd into an Antigravity / Remote Linux VM)
If your Antigravity or remote workspace runs over SSH:
```bash
# Forward remote container port 1234 & 11434 back to your local Mac/Linux laptop:
ssh -R 1234:localhost:1234 -R 11434:localhost:11434 user@remote-workspace-host
```
Once connected via `ssh -R`, the remote container can access `http://localhost:1234/v1` and `http://localhost:11434` directly as if the GPU were installed in the cloud container.
