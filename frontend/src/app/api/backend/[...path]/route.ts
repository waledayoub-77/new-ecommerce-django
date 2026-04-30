import { NextRequest } from "next/server";

const BACKEND_CANDIDATES = [
  process.env.BACKEND_BASE_URL,
  "http://127.0.0.1:8000",
  "http://localhost:8000",
  "http://host.docker.internal:8000",
  "http://192.168.10.208:8001",
].filter(Boolean) as string[];

async function proxyRequest(
  request: NextRequest,
  { params }: { params: Promise<{ path: string[] }> }
) {
  const { path } = await params;
  const search = request.nextUrl.search || "";
  const normalizedPath = path.join("/").replace(/\/+$/, "");

  const headers = new Headers(request.headers);
  headers.delete("host");
  headers.delete("connection");
  headers.delete("content-length");

  const method = request.method.toUpperCase();
  const hasBody = method !== "GET" && method !== "HEAD";
  const bodyBuffer = hasBody ? await request.arrayBuffer() : undefined;

  let lastError: unknown = null;

  for (const backendBase of BACKEND_CANDIDATES) {
    const targetUrl = `${backendBase}/${normalizedPath}/${search}`;

    try {
      const response = await fetch(targetUrl, {
        method,
        headers,
        body: bodyBuffer,
        redirect: "follow",
      });

      return new Response(response.body, {
        status: response.status,
        statusText: response.statusText,
        headers: response.headers,
      });
    } catch (error) {
      lastError = error;
    }
  }

  const message = lastError instanceof Error ? lastError.message : "Unknown proxy error";

  return Response.json(
    {
      detail: "Backend is unavailable. Start Django server and verify database connectivity.",
      proxy_error: message,
    },
    { status: 503 }
  );
}

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ path: string[] }> }
) {
  return proxyRequest(request, context);
}

export async function POST(
  request: NextRequest,
  context: { params: Promise<{ path: string[] }> }
) {
  return proxyRequest(request, context);
}

export async function PUT(
  request: NextRequest,
  context: { params: Promise<{ path: string[] }> }
) {
  return proxyRequest(request, context);
}

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ path: string[] }> }
) {
  return proxyRequest(request, context);
}

export async function DELETE(
  request: NextRequest,
  context: { params: Promise<{ path: string[] }> }
) {
  return proxyRequest(request, context);
}

export async function OPTIONS(
  request: NextRequest,
  context: { params: Promise<{ path: string[] }> }
) {
  return proxyRequest(request, context);
}
