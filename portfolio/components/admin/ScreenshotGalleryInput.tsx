"use client";

import { useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Loader2,
  Plus,
  Trash2,
  Upload,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface ScreenshotGalleryInputProps {
  value: string[];
  onChange: (urls: string[]) => void;
}

export function ScreenshotGalleryInput({
  value,
  onChange,
}: ScreenshotGalleryInputProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [urlInput, setUrlInput] = useState("");
  const [isUploading, setIsUploading] = useState(false);

  async function handleFilesChange(event: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(event.target.files || []);
    event.target.value = "";
    if (files.length === 0) return;

    setIsUploading(true);
    const uploaded: string[] = [];

    try {
      for (const file of files) {
        const formData = new FormData();
        formData.append("file", file);

        const response = await fetch("/api/upload", {
          method: "POST",
          body: formData,
        });

        const data = (await response.json()) as {
          url?: string;
          message?: string;
        };
        if (!response.ok || !data.url) {
          throw new Error(data.message || `Failed to upload ${file.name}`);
        }
        uploaded.push(data.url);
      }

      onChange([...value, ...uploaded]);
      toast.success(
        uploaded.length === 1
          ? "Screenshot uploaded"
          : `${uploaded.length} screenshots uploaded`,
      );
    } catch (error) {
      console.error(error);
      toast.error(
        error instanceof Error ? error.message : "Screenshot upload failed.",
      );
    } finally {
      setIsUploading(false);
    }
  }

  function handleAddUrl() {
    const trimmed = urlInput.trim();
    if (!trimmed) return;
    try {
      new URL(trimmed);
    } catch {
      toast.error("Enter a valid screenshot URL.");
      return;
    }
    onChange([...value, trimmed]);
    setUrlInput("");
  }

  function moveItem(index: number, direction: -1 | 1) {
    const targetIndex = index + direction;
    if (targetIndex < 0 || targetIndex >= value.length) return;
    const next = [...value];
    [next[index], next[targetIndex]] = [next[targetIndex], next[index]];
    onChange(next);
  }

  function removeItem(index: number) {
    onChange(value.filter((_, idx) => idx !== index));
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row gap-2">
        <Input
          type="url"
          placeholder="Paste screenshot URL (https://...)"
          value={urlInput}
          onChange={(e) => setUrlInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              handleAddUrl();
            }
          }}
        />
        <Button type="button" variant="outline" onClick={handleAddUrl}>
          <Plus className="mr-2 h-4 w-4" aria-hidden="true" />
          Add URL
        </Button>

        <input
          ref={fileInputRef}
          type="file"
          multiple
          accept="image/png,image/jpeg,image/webp,image/gif"
          onChange={handleFilesChange}
          className="sr-only"
          aria-hidden="true"
          tabIndex={-1}
        />
        <Button
          type="button"
          variant="secondary"
          disabled={isUploading}
          onClick={() => fileInputRef.current?.click()}
        >
          {isUploading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" aria-hidden="true" />
              Uploading...
            </>
          ) : (
            <>
              <Upload className="mr-2 h-4 w-4" aria-hidden="true" />
              Upload files
            </>
          )}
        </Button>
      </div>

      {value.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
          {value.map((url, index) => (
            <div
              key={`${url}-${index}`}
              className="rounded-lg border bg-muted/40 overflow-hidden"
            >
              <div className="aspect-video bg-muted">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={url}
                  alt={`Screenshot ${index + 1}`}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="flex items-center justify-between px-2 py-1.5 bg-background border-t">
                <span className="text-xs text-muted-foreground">
                  #{index + 1}
                </span>
                <div className="flex items-center gap-1">
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon-xs"
                    disabled={index === 0}
                    onClick={() => moveItem(index, -1)}
                    aria-label={`Move screenshot ${index + 1} left`}
                  >
                    <ArrowLeft className="h-3 w-3" aria-hidden="true" />
                  </Button>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon-xs"
                    disabled={index === value.length - 1}
                    onClick={() => moveItem(index, 1)}
                    aria-label={`Move screenshot ${index + 1} right`}
                  >
                    <ArrowRight className="h-3 w-3" aria-hidden="true" />
                  </Button>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon-xs"
                    onClick={() => removeItem(index)}
                    aria-label={`Remove screenshot ${index + 1}`}
                    className="text-destructive"
                  >
                    <Trash2 className="h-3 w-3" aria-hidden="true" />
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
