"use client"

import type React from "react"

import { useCallback, useRef, useState } from "react"
import { ImageIcon, Loader2, Upload } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"

export function UploadSection() {
  const [isDragging, setIsDragging] = useState(false)
  const [uploadedImage, setUploadedImage] = useState<string | null>(null)
  const [prompt, setPrompt] = useState("")
  const [generatedImages, setGeneratedImages] = useState<string[]>([])
  const [isGenerating, setIsGenerating] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement | null>(null)

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }, [])

  const handleDragLeave = useCallback(() => {
    setIsDragging(false)
  }, [])

  const loadFile = useCallback((file: File) => {
    if (!file.type.startsWith("image/")) {
      setError("Please upload an image file (JPG/PNG/WebP).")
      return
    }
    if (file.size > 10 * 1024 * 1024) {
      setError("Image is too large. Please keep it under 10MB.")
      return
    }

    const reader = new FileReader()
    reader.onload = (event) => {
      setUploadedImage(event.target?.result as string)
      setGeneratedImages([])
      setError(null)
    }
    reader.readAsDataURL(file)
  }, [])

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault()
      setIsDragging(false)

      const file = e.dataTransfer.files?.[0]
      if (file) loadFile(file)
    },
    [loadFile],
  )

  const handleFileInput = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0]
      if (file) loadFile(file)
      e.target.value = ""
    },
    [loadFile],
  )

  const generateNow = useCallback(async () => {
    if (!uploadedImage) {
      setError("Please add an image first.")
      return
    }
    const trimmedPrompt = prompt.trim()
    if (!trimmedPrompt) {
      setError("Please enter a prompt in Main Prompt.")
      return
    }

    setIsGenerating(true)
    setError(null)

    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: trimmedPrompt, imageDataUrl: uploadedImage }),
      })

      const json = (await res.json()) as { images?: string[]; error?: string }
      if (!res.ok) {
        setError(json.error ?? "Generation failed. Please try again.")
        return
      }

      const images = Array.isArray(json.images) ? json.images : []
      if (images.length === 0) {
        setError("No images returned. Try a different prompt.")
        return
      }

      setGeneratedImages(images)
    } catch {
      setError("Network error. Is the dev server running?")
    } finally {
      setIsGenerating(false)
    }
  }, [prompt, uploadedImage])

  return (
    <section id="features" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">Nano Banana Image Generator</h2>
          <p className="text-lg text-muted-foreground text-pretty">
            Add an image, write a prompt, then generate with Gemini 2.5 Flash Image via OpenRouter.
          </p>
        </div>

        <Card className="max-w-3xl mx-auto p-6 md:p-8">
          <div
            className={`relative border-2 border-dashed rounded-lg transition-all ${
              isDragging ? "border-primary bg-primary/5" : "border-border hover:border-primary/50"
            }`}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
          >
            <input
              ref={fileInputRef}
              type="file"
              id="file-upload"
              className="hidden"
              accept="image/*"
              onChange={handleFileInput}
            />

            {!uploadedImage ? (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <Upload className="h-14 w-14 text-muted-foreground mb-4" />
                <p className="text-base md:text-lg font-medium mb-2">Drop your image here</p>
                <p className="text-sm text-muted-foreground mb-5">Supports JPG, PNG, WebP up to 10MB</p>
                <Button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="bg-primary text-primary-foreground hover:bg-primary/90"
                >
                  Add Image
                </Button>
              </div>
            ) : (
              <div className="py-6">
                <div className="relative max-w-md mx-auto">
                  <img
                    src={uploadedImage || "/placeholder.svg"}
                    alt="Uploaded preview"
                    className="w-full h-auto rounded-lg"
                  />
                </div>

                <div className="flex flex-wrap gap-3 justify-center mt-6">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => {
                      setUploadedImage(null)
                      setGeneratedImages([])
                      setError(null)
                    }}
                  >
                    <ImageIcon className="mr-2 h-4 w-4" />
                    Remove Image
                  </Button>
                  <Button type="button" variant="outline" onClick={() => fileInputRef.current?.click()}>
                    <Upload className="mr-2 h-4 w-4" />
                    Add Image
                  </Button>
                </div>
              </div>
            )}
          </div>

          <div className="mt-6 grid gap-3">
            <div className="text-sm font-medium">Main Prompt</div>
            <Textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder='Example: "Turn this into a Studio Ghibli style illustration, keep the same composition."'
              className="min-h-28"
            />

            <div className="flex flex-wrap items-center gap-3 justify-between">
              <div className="text-sm text-muted-foreground">Output Gallery appears below after generation.</div>
              <Button
                type="button"
                onClick={generateNow}
                disabled={isGenerating || !uploadedImage || prompt.trim().length === 0}
                className="bg-primary text-primary-foreground hover:bg-primary/90"
              >
                {isGenerating ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Generating…
                  </>
                ) : (
                  "Generate Now"
                )}
              </Button>
            </div>

            {error ? <div className="text-sm text-destructive">{error}</div> : null}
          </div>
        </Card>

        <div className="max-w-3xl mx-auto mt-8">
          <div className="text-lg font-semibold mb-3">Output Gallery</div>
          {generatedImages.length === 0 ? (
            <div className="text-sm text-muted-foreground">No outputs yet. Add an image and click Generate Now.</div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {generatedImages.map((src, idx) => (
                <Card key={`${idx}-${src.slice(0, 24)}`} className="p-3">
                  <img src={src} alt={`Generated ${idx + 1}`} className="w-full h-auto rounded-md" />
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
