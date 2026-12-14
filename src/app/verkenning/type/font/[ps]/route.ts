import { readFile } from "node:fs/promises";
import { homedir } from "node:os";
import path from "node:path";
import type { NextRequest } from "next/server";
import { connection } from "next/server";
import { FONT_FILES } from "@/components/verkenning/type/files";

const TYPES: Record<string, string> = {
  ".otf": "font/otf",
  ".ttf": "font/ttf",
};

/**
 * Serves one of the wordmark candidates straight from the fonts installed on
 * this Mac. Only on a developer's machine: the files are licensed or trials
 * and never leave it, so a deployment answers nothing.
 */
export async function GET(_request: NextRequest, ctx: RouteContext<"/verkenning/type/font/[ps]">) {
  await connection();
  if (process.env.VERCEL || process.env.NODE_ENV === "production") {
    return new Response("Alleen lokaal.", { status: 404 });
  }
  const { ps } = await ctx.params;
  const file = FONT_FILES[ps];
  if (!file) return new Response("Onbekend font.", { status: 404 });
  try {
    const data = await readFile(path.join(homedir(), "Library/Fonts", file));
    return new Response(new Uint8Array(data), {
      headers: {
        "Content-Type": TYPES[path.extname(file).toLowerCase()] ?? "application/octet-stream",
        "Cache-Control": "private, max-age=3600",
      },
    });
  } catch {
    return new Response("Niet gevonden op deze Mac.", { status: 404 });
  }
}
