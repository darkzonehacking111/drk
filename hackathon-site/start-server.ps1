param(
    [int]$port = 5000
)

# Intelligent root directory detection
if ($PSScriptRoot -and (Test-Path (Join-Path $PSScriptRoot "hackathon-site"))) {
    if ($PSScriptRoot -and (Test-Path (Join-Path $PSScriptRoot "index.html"))) {
        $root = $PSScriptRoot
    }
    elseif ($PSScriptRoot -and (Test-Path (Join-Path $PSScriptRoot "hackathon-site"))) {
        $root = Join-Path $PSScriptRoot "hackathon-site"
    }
    elseif ($PSScriptRoot) {
        $root = $PSScriptRoot
    }
    else {
        $root = "c:\Users\Amita\Desktop\h2S x GGC\hackathon-site"
    }

    $boundPort = $port
    $listener = $null
    # Compile high-performance native C# Socket Web Server
    Add-Type -TypeDefinition @"
using System;
using System.IO;
using System.Net;
using System.Net.Sockets;
using System.Text;
using System.Threading;
using System.Collections.Generic;

for ($attempt = 0; $attempt -lt 10; $attempt++) {
    try {
        $boundPort = $port + $attempt
        $listener = [System.Net.HttpListener]::new()
        $listener.Prefixes.Add("http://localhost:$boundPort/")
        $listener.Prefixes.Add("http://127.0.0.1:$boundPort/")
        $listener.Start()
        break
    } catch {
        if ($listener) {
            $listener.Close()
            $listener = $null
public class MiniWebServer {
    private TcpListener _listener4;
    private TcpListener _listener6;
    private string _webRoot;
    private bool _running;
    private int _boundPort;
    private static readonly Dictionary<string, string> Mimes = new Dictionary<string, string>(StringComparer.OrdinalIgnoreCase) {
        { ".html", "text/html; charset=utf-8" },
        { ".htm", "text/html; charset=utf-8" },
        { ".css", "text/css; charset=utf-8" },
        { ".js", "application/javascript; charset=utf-8" },
        { ".json", "application/json; charset=utf-8" },
        { ".png", "image/png" },
        { ".jpg", "image/jpeg" },
        { ".jpeg", "image/jpeg" },
        { ".gif", "image/gif" },
        { ".svg", "image/svg+xml" },
        { ".ico", "image/x-icon" },
        { ".mp4", "video/mp4" },
        { ".woff", "font/woff" },
        { ".woff2", "font/woff2" },
        { ".ttf", "font/ttf" },
        { ".txt", "text/plain; charset=utf-8" }
    };

    public MiniWebServer(string webRoot, int port) {
        _webRoot = Path.GetFullPath(webRoot);
        _boundPort = port;
    }

    public int BoundPort { get { return _boundPort; } }

    public static MiniWebServer Bind(string webRoot, int startPort) {
        for (int p = startPort; p < startPort + 10; p++) {
            try {
                MiniWebServer s = new MiniWebServer(webRoot, p);
                s._listener4 = new TcpListener(IPAddress.Any, p);
                s._listener4.Start();
                try {
                    s._listener6 = new TcpListener(IPAddress.IPv6Any, p);
                    s._listener6.Start();
                } catch {}
                s._running = true;
                return s;
            } catch {}
        }
        if ($attempt -eq 9) {
            Write-Host "ERROR: Unable to bind to ports $port-$boundPort." -ForegroundColor Red
            exit 1
        return null;
    }

    public void Start() {
        if (!_running) return;
        ThreadPool.QueueUserWorkItem(AcceptLoop, _listener4);
        if (_listener6 != null) {
            ThreadPool.QueueUserWorkItem(AcceptLoop, _listener6);
        }
    }
}

Write-Host "=================================================================" -ForegroundColor Cyan
Write-Host "  UDBHAV 2027 LOCAL SERVER ACTIVE (KEEP THIS WINDOW OPEN)        " -ForegroundColor Green
Write-Host "=================================================================" -ForegroundColor Cyan
Write-Host "  Port:          $boundPort" -ForegroundColor White
Write-Host "  Web Root:      $root" -ForegroundColor Gray
Write-Host "  Localhost:     http://localhost:$boundPort/index.html" -ForegroundColor Yellow
Write-Host "  Direct IP:     http://127.0.0.1:$boundPort/index.html" -ForegroundColor Yellow
Write-Host "  Standings:     http://localhost:$boundPort/index.html#standings" -ForegroundColor Yellow
Write-Host "  Theme Arena:   http://localhost:$boundPort/index.html#theme" -ForegroundColor Yellow
Write-Host "  Admin Portal:  http://localhost:$boundPort/admin.html" -ForegroundColor Yellow
Write-Host "  Mentor Portal: http://localhost:$boundPort/mentor.html" -ForegroundColor Yellow
Write-Host "=================================================================" -ForegroundColor Cyan
Write-Host "  Tip: Press Ctrl+C in this console window to stop the server.   " -ForegroundColor DarkGray
Write-Host "=================================================================" -ForegroundColor Cyan
    public void Stop() {
        _running = false;
        try { if (_listener4 != null) _listener4.Stop(); } catch {}
        try { if (_listener6 != null) _listener6.Stop(); } catch {}
    }

$mimeTypes = @{
    ".html"  = "text/html; charset=utf-8"
    ".htm"   = "text/html; charset=utf-8"
    ".css"   = "text/css; charset=utf-8"
    ".js"    = "application/javascript; charset=utf-8"
    ".json"  = "application/json; charset=utf-8"
    ".png"   = "image/png"
    ".jpg"   = "image/jpeg"
    ".jpeg"  = "image/jpeg"
    ".gif"   = "image/gif"
    ".svg"   = "image/svg+xml"
    ".ico"   = "image/x-icon"
    ".mp4"   = "video/mp4"
    ".woff"  = "font/woff"
    ".woff2" = "font/woff2"
    ".ttf"   = "font/ttf"
}
    private void AcceptLoop(object state) {
        TcpListener listener = (TcpListener)state;
        while (_running) {
            try {
                TcpClient client = listener.AcceptTcpClient();
                ThreadPool.QueueUserWorkItem(ProcessClient, client);
            } catch {
                break;
            }
        }
    }

# Auto-open browser in new background process
Start-Process "http://localhost:$boundPort/index.html" -ErrorAction SilentlyContinue

try {
    while ($listener.IsListening) {
        $context = $listener.GetContext()
        [System.Threading.ThreadPool]::QueueUserWorkItem({
            param($ctx, $rt, $mimes)
    private void ProcessClient(object state) {
        using (TcpClient client = (TcpClient)state) {
            try {
                $req = $ctx.Request
                $resp = $ctx.Response
                client.ReceiveTimeout = 4000;
                client.SendTimeout = 4000;
                using (NetworkStream stream = client.GetStream())
                using (StreamReader reader = new StreamReader(stream, Encoding.ASCII)) {
                    string reqLine = reader.ReadLine();
                    if (string.IsNullOrEmpty(reqLine)) return;

                $rawPath = $req.Url.AbsolutePath.TrimStart('/')
                if ([string]::IsNullOrEmpty($rawPath) -or $rawPath -eq "/") {
                    $rawPath = "index.html"
                }
                    string[] parts = reqLine.Split(' ');
                    if (parts.Length < 2) return;
                    string method = parts[0].ToUpper();
                    string url = parts[1];

                # Normalize /hackathon-site/ prefix
                if ($rawPath.ToLower().StartsWith("hackathon-site/")) {
                    $rawPath = $rawPath.Substring(15)
                }
                    // Drain remainder of HTTP headers
                    while (!string.IsNullOrEmpty(reader.ReadLine())) {}

                # Clean Route Normalization
                $cleanRoute = $rawPath.ToLower().TrimEnd('/')
                if ($cleanRoute -eq "admin") {
                    $rawPath = "admin.html"
                } elseif ($cleanRoute -eq "mentor") {
                    $rawPath = "mentor.html"
                } elseif ($cleanRoute -eq "portal" -or $cleanRoute -eq "login") {
                    $rawPath = "portal.html"
                } elseif ($cleanRoute -eq "theme-reveal" -or $cleanRoute -eq "theme" -or $cleanRoute -eq "themereveal" -or $cleanRoute -eq "standings" -or $cleanRoute -eq "leaderboard" -or $cleanRoute -eq "register" -or $cleanRoute -eq "ticket") {
                    $rawPath = "index.html"
                }
                    string rawPath = url.Split('?')[0].Split('#')[0].TrimStart('/');
                    if (string.IsNullOrEmpty(rawPath) || rawPath == "/") rawPath = "index.html";
                    if (rawPath.StartsWith("hackathon-site/", StringComparison.OrdinalIgnoreCase)) {
                        rawPath = rawPath.Substring(15);
                    }
                    rawPath = Uri.UnescapeDataString(rawPath);

                $filePath = Join-Path $rt $rawPath
                $fullPath = [System.IO.Path]::GetFullPath($filePath)
                $rootFullPath = [System.IO.Path]::GetFullPath($rt)
                    string clean = rawPath.ToLower().TrimEnd('/');
                    if (clean == "admin") rawPath = "admin.html";
                    else if (clean == "mentor") rawPath = "mentor.html";
                    else if (clean == "portal" || clean == "login") rawPath = "portal.html";
                    else if (clean == "theme" || clean == "theme-reveal" || clean == "themereveal" ||
                             clean == "standings" || clean == "leaderboard" || clean == "register" ||
                             clean == "ticket" || clean == "timeline" || clean == "journey" ||
                             clean == "schedule" || clean == "rules" || clean == "conduct" ||
                             clean == "faq" || clean == "contact") {
                        rawPath = "index.html";
                    }

                if (-not (Test-Path $fullPath -PathType Leaf) -and (Test-Path "$fullPath.html" -PathType Leaf)) {
                    $fullPath = "$fullPath.html"
                    string filePath = Path.GetFullPath(Path.Combine(_webRoot, rawPath));
                    if (!File.Exists(filePath) && File.Exists(filePath + ".html")) {
                        filePath = filePath + ".html";
                    }

                    if (filePath.StartsWith(_webRoot, StringComparison.OrdinalIgnoreCase) && File.Exists(filePath)) {
                        string ext = Path.GetExtension(filePath);
                        string mime = Mimes.ContainsKey(ext) ? Mimes[ext] : "application/octet-stream";
                        byte[] fileBytes = File.ReadAllBytes(filePath);

                        string header = "HTTP/1.1 200 OK\r\n" +
                                        "Content-Type: " + mime + "\r\n" +
                                        "Content-Length: " + fileBytes.Length + "\r\n" +
                                        "Access-Control-Allow-Origin: *\r\n" +
                                        "Cache-Control: no-cache\r\n" +
                                        "Connection: close\r\n\r\n";
                        byte[] headerBytes = Encoding.ASCII.GetBytes(header);
                        stream.Write(headerBytes, 0, headerBytes.Length);
                        if (method != "HEAD") {
                            stream.Write(fileBytes, 0, fileBytes.Length);
                        }
                    } else {
                        byte[] notFoundBytes = Encoding.UTF8.GetBytes("404 Not Found: " + rawPath);
                        string header = "HTTP/1.1 404 Not Found\r\n" +
                                        "Content-Type: text/plain; charset=utf-8\r\n" +
                                        "Content-Length: " + notFoundBytes.Length + "\r\n" +
                                        "Access-Control-Allow-Origin: *\r\n" +
                                        "Connection: close\r\n\r\n";
                        byte[] headerBytes = Encoding.ASCII.GetBytes(header);
                        stream.Write(headerBytes, 0, headerBytes.Length);
                        stream.Write(notFoundBytes, 0, notFoundBytes.Length);
                    }
                    stream.Flush();
                }
            } catch {}
        }
    }
}
"@

    # Security headers and CORS
    $resp.Headers.Add("Access-Control-Allow-Origin", "*")
    $resp.Headers.Add("X-Content-Type-Options", "nosniff")
    $server = [MiniWebServer]::Bind($root, $port)
    if ($null -eq $server) {
        Write-Host "ERROR: Could not bind server to ports $port-$($port+9)." -ForegroundColor Red
        Read-Host "Press Enter to exit..."
        exit 1
    }

    if ($fullPath.StartsWith($rootFullPath) -and (Test-Path $fullPath -PathType Leaf)) {
        $ext = [System.IO.Path]::GetExtension($fullPath).ToLower()
        $resp.ContentType = if ($mimes.ContainsKey($ext)) { $mimes[$ext] } else { "application/octet-stream" }
        $boundPort = $server.BoundPort
        $server.Start()

        $bytes = [System.IO.File]::ReadAllBytes($fullPath)
        $resp.ContentLength64 = $bytes.Length
        $resp.StatusCode = 200
        $resp.OutputStream.Write($bytes, 0, $bytes.Length)
    }
    else {
        $msg = "404 Not Found: $rawPath"
        $msgBytes = [System.Text.Encoding]::UTF8.GetBytes($msg)
        $resp.ContentType = "text/plain; charset=utf-8"
        $resp.ContentLength64 = $msgBytes.Length
        $resp.StatusCode = 404
        $resp.OutputStream.Write($msgBytes, 0, $msgBytes.Length)
    }
}
catch {
    # Ignore client aborts
} finally {
    try { $ctx.Response.OutputStream.Close() } catch {}
}
}, $context, $root, $mimeTypes) | Out-Null
Clear-Host
Write-Host "=======================================================================" -ForegroundColor Cyan
Write-Host "   UDBHAV 2027 LOCAL DEVELOPMENT AND ARENA WEB SERVER                  " -ForegroundColor Green
Write-Host "=======================================================================" -ForegroundColor Cyan
Write-Host "   * KEEP THIS CONSOLE WINDOW OPEN WHILE BROWSING THE WEBSITE *        " -ForegroundColor Yellow
Write-Host "   Closing this window will stop the local server.                     " -ForegroundColor DarkGray
Write-Host "-----------------------------------------------------------------------" -ForegroundColor DarkCyan
Write-Host "   Port:          $boundPort" -ForegroundColor White
Write-Host "   Web Root:      $root" -ForegroundColor Gray
Write-Host "   Localhost:     http://localhost:$boundPort/index.html" -ForegroundColor Green
Write-Host "   Direct IP:     http://127.0.0.1:$boundPort/index.html" -ForegroundColor Green
Write-Host "   Standings:     http://localhost:$boundPort/index.html#standings" -ForegroundColor Yellow
Write-Host "   Theme Reveal:  http://localhost:$boundPort/index.html#theme" -ForegroundColor Yellow
Write-Host "   Timeline:      http://localhost:$boundPort/index.html#timeline" -ForegroundColor Yellow
Write-Host "   Contact:       http://localhost:$boundPort/index.html#contact" -ForegroundColor Yellow
Write-Host "   Admin Portal:  http://localhost:$boundPort/admin.html" -ForegroundColor Magenta
Write-Host "   Mentor Portal: http://localhost:$boundPort/mentor.html" -ForegroundColor Magenta
Write-Host "=======================================================================" -ForegroundColor Cyan
Write-Host "   [LIVE] Listening for requests... Press Ctrl+C in this window to stop." -ForegroundColor White
Write-Host "=======================================================================" -ForegroundColor Cyan

# Automatically launch user browser
Start-Process "http://localhost:$boundPort/index.html" -ErrorAction SilentlyContinue

try {
    while ($true) {
        [System.Threading.Thread]::Sleep(1000)
    }
} finally {
    if ($listener) {
        $listener.Stop()
        $listener.Close()
    }
    $server.Stop()
    Write-Host "`nServer stopped." -ForegroundColor Yellow
}
