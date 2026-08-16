import { useEffect, useRef, useState } from "react"
import { ImageUp, ImageIcon, AlertTriangle, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import type { UploadedImage } from "@/types"

interface ImageUploadPanelProps {
  image: UploadedImage | null
  onImageChange: (image: UploadedImage) => void
}

const ACCEPTED_TYPES = ["image/jpeg", "image/png"]

export function ImageUploadPanel({
  image,
  onImageChange,
}: ImageUploadPanelProps) {
  const inputRef = useRef<HTMLInputElement>(null)
  const [error, setError] = useState<string | null>(null)
  const objectUrlRef = useRef<string | null>(null)

  useEffect(() => {
    return () => {
      if (objectUrlRef.current) {
        URL.revokeObjectURL(objectUrlRef.current)
      }
    }
  }, [])

  function handleFile(file: File | undefined) {
    if (!file) return

    if (!ACCEPTED_TYPES.includes(file.type)) {
      setError("Only JPG and PNG images are supported.")
      return
    }
    setError(null)

    if (objectUrlRef.current) {
      URL.revokeObjectURL(objectUrlRef.current)
    }

    const url = URL.createObjectURL(file)
    objectUrlRef.current = url

    const img = new Image()
    img.crossOrigin = "anonymous"
    img.onload = () => {
      onImageChange({
        file,
        url,
        name: file.name,
        width: img.naturalWidth,
        height: img.naturalHeight,
      })
    }
    img.src = url
  }

  return (
    <section aria-labelledby="input-heading" className="flex flex-col gap-4">
      <h2
        id="input-heading"
        className="font-mono text-xs font-medium uppercase tracking-widest text-muted-foreground"
      >
        01 — Input Image
      </h2>

      <div className="aspect-square w-full overflow-hidden rounded-xl border border-border bg-card">
        {image ? (
          <img
            src={image.url}
            alt="Uploaded plant leaf for disease analysis"
            className="size-full object-cover"
          />
        ) : (
          <div className="flex size-full flex-col items-center justify-center gap-3 rounded-xl border-2 border-dashed border-border/70 bg-muted/30 p-6 text-center">
            <ImageIcon
              className="size-10 text-muted-foreground/50"
              aria-hidden="true"
            />
            <p className="max-w-[16rem] text-sm text-muted-foreground">
              No image selected. Upload a clear photo of a single plant leaf.
            </p>
          </div>
        )}
      </div>

      {error && (
        <div
          role="alert"
          className="flex items-center justify-between gap-3 rounded-lg border px-3 py-2.5 text-sm"
          style={{ backgroundColor: "#F8D7DA", borderColor: "#f1aeb5" }}
        >
          <span className="flex items-center gap-2" style={{ color: "#842029" }}>
            <AlertTriangle className="size-4 shrink-0" />
            {error}
          </span>
          <button
            type="button"
            aria-label="Dismiss error"
            onClick={() => setError(null)}
            className="min-h-11 min-w-11 flex items-center justify-center"
            style={{ color: "#842029" }}
          >
            <X className="size-4" />
          </button>
        </div>
      )}

      <input
        ref={inputRef}
        type="file"
        accept=".jpg,.jpeg,.png"
        className="sr-only"
        onChange={(e) => handleFile(e.target.files?.[0])}
      />

      <Button
        type="button"
        size="lg"
        className="w-full min-h-11"
        onClick={() => inputRef.current?.click()}
      >
        <ImageUp className="size-4" />
        Choose Image
      </Button>

      {image && (
        <p className="font-mono text-xs text-muted-foreground">
          {image.name} · {image.width}×{image.height}
        </p>
      )}
    </section>
  )
}
