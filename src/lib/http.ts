import { NextResponse } from "next/server";

export async function readJsonBody(
  request: Request,
  maxBytes = 65_536,
): Promise<{ data?: unknown; errorResponse?: NextResponse }> {
  const contentType = request.headers.get("content-type")?.split(";")[0]?.trim().toLowerCase();
  if (contentType !== "application/json") {
    return {
      errorResponse: NextResponse.json(
        { error: { code: "VALIDATION_ERROR", message: "Content-Type must be application/json." } },
        { status: 415 },
      ),
    };
  }

  if (!request.body) {
    return {
      errorResponse: NextResponse.json(
        { error: { code: "VALIDATION_ERROR", message: "Request body is required." } },
        { status: 400 },
      ),
    };
  }

  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let total = 0;

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    total += value.byteLength;
    if (total > maxBytes) {
      await reader.cancel();
      return {
        errorResponse: NextResponse.json(
          { error: { code: "VALIDATION_ERROR", message: "Request body is too large." } },
          { status: 413 },
        ),
      };
    }
    chunks.push(value);
  }

  const bytes = new Uint8Array(total);
  let offset = 0;
  for (const chunk of chunks) {
    bytes.set(chunk, offset);
    offset += chunk.byteLength;
  }

  try {
    const text = new TextDecoder("utf-8", { fatal: true }).decode(bytes);
    return { data: JSON.parse(text) as unknown };
  } catch {
    return {
      errorResponse: NextResponse.json(
        { error: { code: "VALIDATION_ERROR", message: "Request body must be valid UTF-8 JSON." } },
        { status: 400 },
      ),
    };
  }
}
