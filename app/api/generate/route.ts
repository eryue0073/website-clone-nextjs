import { NextResponse } from "next/server"

export const runtime = "nodejs"

type GenerateRequest = {
  prompt: string
  imageDataUrl: string
}

function pickGeneratedImages(message: any): string[] {
  const urls: string[] = []

  const images = message?.images
  if (Array.isArray(images)) {
    for (const img of images) {
      const url = img?.image_url?.url
      if (typeof url === "string" && url.length > 0) urls.push(url)
    }
  }

  const content = message?.content
  if (Array.isArray(content)) {
    for (const part of content) {
      const url = part?.image_url?.url
      if (typeof url === "string" && url.length > 0) urls.push(url)
    }
  }

  return urls
}

export async function POST(req: Request) {
  const apiKey = process.env.OPENROUTER_API_KEY
  if (!apiKey) {
    return NextResponse.json(
      { error: "Missing OPENROUTER_API_KEY. Add it to .env.local and restart the dev server." },
      { status: 500 },
    )
  }

  let body: GenerateRequest
  try {
    body = (await req.json()) as GenerateRequest
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 })
  }

  const prompt = typeof body.prompt === "string" ? body.prompt.trim() : ""
  const imageDataUrl = typeof body.imageDataUrl === "string" ? body.imageDataUrl.trim() : ""

  if (!prompt) return NextResponse.json({ error: "Prompt is required" }, { status: 400 })
  if (!imageDataUrl.startsWith("data:image/")) {
    return NextResponse.json({ error: "imageDataUrl must be a data:image/* URL" }, { status: 400 })
  }

  const origin = req.headers.get("origin") ?? ""
  const referer = process.env.OPENROUTER_SITE_URL ?? origin
  const title = process.env.OPENROUTER_SITE_NAME ?? "Nano Banana Image Tool"

  const upstreamRes = await fetch("https://openrouter.ai/api/v1/chat/completions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
      ...(referer ? { "HTTP-Referer": referer } : {}),
      ...(title ? { "X-Title": title } : {}),
    },
    body: JSON.stringify({
      model: "google/gemini-2.5-flash-image",
      modalities: ["image", "text"],
      messages: [
        {
          role: "user",
          content: [
            { type: "text", text: prompt },
            {
              type: "image_url",
              image_url: { url: imageDataUrl },
            },
          ],
        },
      ],
    }),
  })

  const text = await upstreamRes.text()
  if (!upstreamRes.ok) {
    return NextResponse.json(
      { error: "OpenRouter request failed", status: upstreamRes.status, details: text.slice(0, 2000) },
      { status: 502 },
    )
  }

  let json: any
  try {
    json = JSON.parse(text)
  } catch {
    return NextResponse.json({ error: "Invalid OpenRouter JSON response", details: text.slice(0, 2000) }, { status: 502 })
  }

  const message = json?.choices?.[0]?.message
  const images = pickGeneratedImages(message)
  const returnedText = typeof message?.content === "string" ? message.content : ""

  if (images.length === 0) {
    return NextResponse.json(
      { error: "No images returned from model", text: returnedText, raw: json },
      { status: 502 },
    )
  }

  return NextResponse.json({ images, text: returnedText })
}

