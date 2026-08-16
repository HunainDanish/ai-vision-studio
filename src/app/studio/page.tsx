"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import Link from "next/link";
import {
  Sparkles,
  Upload,
  ImageOff,
  SunMedium,
  Sliders,
  Download,
  RotateCcw,
  ArrowLeft,
  Loader2,
  X,
  ZoomIn,
  ZoomOut,
  FlipHorizontal,
  FlipVertical,
  RotateCw,
  ChevronDown,
} from "lucide-react";

type Tool = "remove-bg" | "enhance" | "adjust";

interface AdjustmentState {
  brightness: number;
  contrast: number;
  saturation: number;
  exposure: number;
  blur: number;
  sharpen: number;
  hue: number;
  temperature: number;
  grayscale: number;
  sepia: number;
  invert: number;
}

const defaultAdjustments: AdjustmentState = {
  brightness: 100,
  contrast: 100,
  saturation: 100,
  exposure: 100,
  blur: 0,
  sharpen: 0,
  hue: 0,
  temperature: 0,
  grayscale: 0,
  sepia: 0,
  invert: 0,
};

function StudioNavbar() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/8 bg-[#09080b]/90 backdrop-blur-xl">
      <div className="flex h-16 items-center justify-between px-4 sm:px-6">
        <div className="flex items-center gap-4">
          <Link
            href="/"
            className="flex items-center gap-2 text-sm font-medium text-white/60 transition hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            <span className="hidden sm:inline">Back</span>
          </Link>
          <div className="h-6 w-px bg-white/10" />
          <div className="flex items-center gap-2">
            <div className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-primary to-secondary">
              <Sparkles className="h-4 w-4 text-white" />
            </div>
            <span className="text-lg font-bold">ClearCut AI</span>
            <span className="rounded-full bg-white/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-white/50">
              Studio
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}

function DropZone({
  onImageLoad,
}: {
  onImageLoad: (src: string, file: File) => void;
}) {
  const [dragOver, setDragOver] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFile = (file: File) => {
    if (!file.type.startsWith("image/")) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      if (e.target?.result) onImageLoad(e.target.result as string, file);
    };
    reader.readAsDataURL(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  };

  return (
    <div className="flex flex-1 items-center justify-center p-8">
      <div
        className={`drop-zone flex w-full max-w-xl flex-col items-center justify-center rounded-3xl p-16 text-center transition-all ${
          dragOver ? "drag-over" : ""
        }`}
        onDragOver={(e) => {
          e.preventDefault();
          setDragOver(true);
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={handleDrop}
        onClick={() => inputRef.current?.click()}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter") inputRef.current?.click();
        }}
      >
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) handleFile(file);
          }}
        />

        <div className="mb-6 grid h-20 w-20 place-items-center rounded-3xl border border-white/10 bg-white/[0.05]">
          <Upload className="h-8 w-8 text-white/40" />
        </div>

        <h3 className="text-xl font-bold">Drop your image here</h3>
        <p className="mt-2 text-sm text-white/50">
          or click to browse. Supports JPG, PNG, WebP
        </p>
        <button className="btn-primary mt-6 inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white">
          <Upload className="h-4 w-4" />
          Choose File
        </button>
      </div>
    </div>
  );
}

function ToolButton({
  icon: Icon,
  label,
  active,
  onClick,
}: {
  icon: typeof ImageOff;
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center gap-2.5 rounded-xl px-4 py-3 text-sm font-medium transition-all ${
        active
          ? "bg-white/10 text-white border border-white/15"
          : "text-white/50 hover:bg-white/[0.05] hover:text-white/80 border border-transparent"
      }`}
    >
      <Icon className="h-4 w-4" />
      {label}
    </button>
  );
}

function AdjustmentSlider({
  label,
  value,
  min,
  max,
  step,
  unit,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  unit?: string;
  onChange: (v: number) => void;
}) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <span className="text-xs font-medium text-white/60">{label}</span>
        <span className="text-xs font-mono text-white/40">
          {value}
          {unit || ""}
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step || 1}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full"
      />
    </div>
  );
}

function ImageCanvas({
  src,
  adjustments,
  removedBg,
  enhanced,
  zoom,
  flipH,
  flipV,
  rotation,
}: {
  src: string;
  adjustments: AdjustmentState;
  removedBg: string | null;
  enhanced: string | null;
  zoom: number;
  flipH: boolean;
  flipV: boolean;
  rotation: number;
}) {
  const displaySrc = removedBg || enhanced || src;

  const filterStr = [
    `brightness(${adjustments.brightness}%)`,
    `contrast(${adjustments.contrast}%)`,
    `saturate(${adjustments.saturation}%)`,
    `blur(${adjustments.blur}px)`,
    `hue-rotate(${adjustments.hue}deg)`,
    `grayscale(${adjustments.grayscale}%)`,
    `sepia(${adjustments.sepia}%)`,
    `invert(${adjustments.invert}%)`,
  ].join(" ");

  const transformStr = [
    `scale(${zoom / 100})`,
    flipH ? "scaleX(-1)" : "",
    flipV ? "scaleY(-1)" : "",
    `rotate(${rotation}deg)`,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className="relative flex flex-1 items-center justify-center overflow-hidden bg-[#0a090d]">
      <div className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(45deg, #333 25%, transparent 25%), linear-gradient(-45deg, #333 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #333 75%), linear-gradient(-45deg, transparent 75%, #333 75%)`,
          backgroundSize: "20px 20px",
          backgroundPosition: "0 0, 0 10px, 10px -10px, -10px 0px",
        }}
      />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={displaySrc}
        alt="Editing canvas"
        className="max-h-[calc(100vh-12rem)] max-w-full object-contain transition-all duration-200"
        style={{
          filter: filterStr,
          transform: transformStr,
        }}
      />
    </div>
  );
}

export default function StudioPage() {
  const [imageSrc, setImageSrc] = useState<string | null>(null);
  const [fileName, setFileName] = useState<string>("");
  const [activeTool, setActiveTool] = useState<Tool>("remove-bg");
  const [adjustments, setAdjustments] = useState<AdjustmentState>(defaultAdjustments);
  const [processing, setProcessing] = useState(false);
  const [removedBg, setRemovedBg] = useState<string | null>(null);
  const [enhanced, setEnhanced] = useState<string | null>(null);
  const [zoom, setZoom] = useState(100);
  const [flipH, setFlipH] = useState(false);
  const [flipV, setFlipV] = useState(false);
  const [rotation, setRotation] = useState(0);
  const [showToolPanel, setShowToolPanel] = useState(true);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const handleImageLoad = useCallback((src: string, file: File) => {
    setImageSrc(src);
    setFileName(file.name);
    setRemovedBg(null);
    setEnhanced(null);
    setAdjustments(defaultAdjustments);
    setZoom(100);
    setFlipH(false);
    setFlipV(false);
    setRotation(0);
  }, []);

  const resetAll = () => {
    setAdjustments(defaultAdjustments);
    setRemovedBg(null);
    setEnhanced(null);
    setZoom(100);
    setFlipH(false);
    setFlipV(false);
    setRotation(0);
  };

  const removeBackground = async () => {
    if (!imageSrc) return;
    setProcessing(true);

    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = img.width;
      canvas.height = img.height;
      const ctx = canvas.getContext("2d")!;
      ctx.drawImage(img, 0, 0);

      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const data = imageData.data;

      const sampleSize = 10;
      let bgR = 0, bgG = 0, bgB = 0, count = 0;
      const corners = [
        [0, 0], [canvas.width - sampleSize, 0],
        [0, canvas.height - sampleSize], [canvas.width - sampleSize, canvas.height - sampleSize]
      ];
      for (const [sx, sy] of corners) {
        for (let y = sy; y < sy + sampleSize && y < canvas.height; y++) {
          for (let x = sx; x < sx + sampleSize && x < canvas.width; x++) {
            const i = (y * canvas.width + x) * 4;
            bgR += data[i]; bgG += data[i + 1]; bgB += data[i + 2];
            count++;
          }
        }
      }
      bgR = Math.round(bgR / count);
      bgG = Math.round(bgG / count);
      bgB = Math.round(bgB / count);

      const threshold = 60;
      for (let i = 0; i < data.length; i += 4) {
        const dr = data[i] - bgR;
        const dg = data[i + 1] - bgG;
        const db = data[i + 2] - bgB;
        const dist = Math.sqrt(dr * dr + dg * dg + db * db);

        if (dist < threshold) {
          data[i + 3] = 0;
        } else if (dist < threshold + 30) {
          data[i + 3] = Math.round(((dist - threshold) / 30) * 255);
        }
      }

      ctx.putImageData(imageData, 0, 0);
      setRemovedBg(canvas.toDataURL("image/png"));
      setProcessing(false);
    };
    img.src = imageSrc;
  };

  const enhanceImage = async () => {
    if (!imageSrc) return;
    setProcessing(true);

    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = img.width;
      canvas.height = img.height;
      const ctx = canvas.getContext("2d")!;

      ctx.filter = "contrast(1.15) saturate(1.2) brightness(1.05)";
      ctx.drawImage(img, 0, 0);

      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const data = imageData.data;

      const kernel = [0, -0.5, 0, -0.5, 3, -0.5, 0, -0.5, 0];
      const tempData = new Uint8ClampedArray(data);

      for (let y = 1; y < canvas.height - 1; y++) {
        for (let x = 1; x < canvas.width - 1; x++) {
          for (let c = 0; c < 3; c++) {
            let sum = 0;
            for (let ky = -1; ky <= 1; ky++) {
              for (let kx = -1; kx <= 1; kx++) {
                const idx = ((y + ky) * canvas.width + (x + kx)) * 4 + c;
                sum += tempData[idx] * kernel[(ky + 1) * 3 + (kx + 1)];
              }
            }
            const idx = (y * canvas.width + x) * 4 + c;
            data[idx] = Math.max(0, Math.min(255, Math.round(sum)));
          }
        }
      }

      ctx.putImageData(imageData, 0, 0);
      setEnhanced(canvas.toDataURL("image/png"));
      setProcessing(false);
    };
    img.src = imageSrc;
  };

  const downloadImage = () => {
    const src = removedBg || enhanced || imageSrc;
    if (!src) return;

    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = img.width;
      canvas.height = img.height;
      const ctx = canvas.getContext("2d")!;

      const filterStr = [
        `brightness(${adjustments.brightness}%)`,
        `contrast(${adjustments.contrast}%)`,
        `saturate(${adjustments.saturation}%)`,
        `blur(${adjustments.blur}px)`,
        `hue-rotate(${adjustments.hue}deg)`,
        `grayscale(${adjustments.grayscale}%)`,
        `sepia(${adjustments.sepia}%)`,
        `invert(${adjustments.invert}%)`,
      ].join(" ");

      ctx.filter = filterStr;

      ctx.save();
      ctx.translate(canvas.width / 2, canvas.height / 2);
      if (flipH) ctx.scale(-1, 1);
      if (flipV) ctx.scale(1, -1);
      ctx.rotate((rotation * Math.PI) / 180);
      ctx.drawImage(img, -img.width / 2, -img.height / 2);
      ctx.restore();

      const ext = removedBg ? "png" : "png";
      const link = document.createElement("a");
      link.download = `clearcut-${fileName.split(".")[0] || "image"}.${ext}`;
      link.href = canvas.toDataURL(`image/${ext}`);
      link.click();
    };
    img.src = src;
  };

  const updateAdjustment = (key: keyof AdjustmentState, value: number) => {
    setAdjustments((prev) => ({ ...prev, [key]: value }));
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && imageSrc) {
        setImageSrc(null);
        resetAll();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [imageSrc]);

  return (
    <div className="flex h-screen flex-col bg-[#020202]">
      <StudioNavbar />

      <div className="flex flex-1 pt-16">
        {!imageSrc ? (
          <DropZone onImageLoad={handleImageLoad} />
        ) : (
          <>
            {/* Sidebar */}
            <aside
              className={`flex w-72 flex-col border-r border-white/8 bg-[#09080b] transition-all duration-300 ${
                showToolPanel ? "translate-x-0" : "-translate-x-full absolute"
              }`}
            >
              {/* Tool Tabs */}
              <div className="space-y-1 border-b border-white/8 p-3">
                <ToolButton
                  icon={ImageOff}
                  label="Remove Background"
                  active={activeTool === "remove-bg"}
                  onClick={() => setActiveTool("remove-bg")}
                />
                <ToolButton
                  icon={SunMedium}
                  label="Enhance"
                  active={activeTool === "enhance"}
                  onClick={() => setActiveTool("enhance")}
                />
                <ToolButton
                  icon={Sliders}
                  label="Adjust"
                  active={activeTool === "adjust"}
                  onClick={() => setActiveTool("adjust")}
                />
              </div>

              {/* Tool Content */}
              <div className="flex-1 overflow-y-auto p-4">
                {activeTool === "remove-bg" && (
                  <div className="space-y-4">
                    <p className="text-xs leading-relaxed text-white/50">
                      AI-powered background removal. Works best with clear
                      subjects and solid or simple backgrounds.
                    </p>
                    <button
                      onClick={removeBackground}
                      disabled={processing}
                      className="btn-primary flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-white disabled:opacity-50"
                    >
                      {processing ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <ImageOff className="h-4 w-4" />
                      )}
                      {processing ? "Processing..." : "Remove Background"}
                    </button>
                    {removedBg && (
                      <div className="rounded-xl border border-accent/30 bg-accent/10 p-3 text-xs text-accent">
                        Background removed successfully!
                      </div>
                    )}
                  </div>
                )}

                {activeTool === "enhance" && (
                  <div className="space-y-4">
                    <p className="text-xs leading-relaxed text-white/50">
                      One-click AI enhancement. Automatically improves contrast,
                      sharpness, and color balance.
                    </p>
                    <button
                      onClick={enhanceImage}
                      disabled={processing}
                      className="btn-primary flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-white disabled:opacity-50"
                    >
                      {processing ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <SunMedium className="h-4 w-4" />
                      )}
                      {processing ? "Enhancing..." : "Enhance Image"}
                    </button>
                    {enhanced && (
                      <div className="rounded-xl border border-accent/30 bg-accent/10 p-3 text-xs text-accent">
                        Image enhanced successfully!
                      </div>
                    )}
                  </div>
                )}

                {activeTool === "adjust" && (
                  <div className="space-y-5">
                    <AdjustmentSlider
                      label="Brightness"
                      value={adjustments.brightness}
                      min={0}
                      max={200}
                      unit="%"
                      onChange={(v) => updateAdjustment("brightness", v)}
                    />
                    <AdjustmentSlider
                      label="Contrast"
                      value={adjustments.contrast}
                      min={0}
                      max={200}
                      unit="%"
                      onChange={(v) => updateAdjustment("contrast", v)}
                    />
                    <AdjustmentSlider
                      label="Saturation"
                      value={adjustments.saturation}
                      min={0}
                      max={200}
                      unit="%"
                      onChange={(v) => updateAdjustment("saturation", v)}
                    />
                    <AdjustmentSlider
                      label="Hue Rotate"
                      value={adjustments.hue}
                      min={0}
                      max={360}
                      unit="°"
                      onChange={(v) => updateAdjustment("hue", v)}
                    />
                    <AdjustmentSlider
                      label="Blur"
                      value={adjustments.blur}
                      min={0}
                      max={20}
                      step={0.5}
                      unit="px"
                      onChange={(v) => updateAdjustment("blur", v)}
                    />
                    <AdjustmentSlider
                      label="Grayscale"
                      value={adjustments.grayscale}
                      min={0}
                      max={100}
                      unit="%"
                      onChange={(v) => updateAdjustment("grayscale", v)}
                    />
                    <AdjustmentSlider
                      label="Sepia"
                      value={adjustments.sepia}
                      min={0}
                      max={100}
                      unit="%"
                      onChange={(v) => updateAdjustment("sepia", v)}
                    />
                    <AdjustmentSlider
                      label="Invert"
                      value={adjustments.invert}
                      min={0}
                      max={100}
                      unit="%"
                      onChange={(v) => updateAdjustment("invert", v)}
                    />
                  </div>
                )}
              </div>

              {/* Bottom Actions */}
              <div className="space-y-2 border-t border-white/8 p-3">
                <button
                  onClick={resetAll}
                  className="flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium text-white/50 transition hover:bg-white/[0.05] hover:text-white"
                >
                  <RotateCcw className="h-4 w-4" />
                  Reset All
                </button>
              </div>
            </aside>

            {/* Main Canvas Area */}
            <div className="flex flex-1 flex-col">
              {/* Toolbar */}
              <div className="flex items-center justify-between border-b border-white/8 bg-[#09080b]/60 px-4 py-2">
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => setShowToolPanel(!showToolPanel)}
                    className="rounded-lg p-2 text-white/40 transition hover:bg-white/[0.05] hover:text-white"
                    title="Toggle panel"
                  >
                    <ChevronDown
                      className={`h-4 w-4 transition-transform ${
                        showToolPanel ? "rotate-0" : "-rotate-90"
                      }`}
                    />
                  </button>
                  <div className="mx-2 h-5 w-px bg-white/10" />
                  <button
                    onClick={() => setZoom((z) => Math.min(z + 25, 300))}
                    className="rounded-lg p-2 text-white/40 transition hover:bg-white/[0.05] hover:text-white"
                    title="Zoom in"
                  >
                    <ZoomIn className="h-4 w-4" />
                  </button>
                  <span className="min-w-[3rem] text-center text-xs font-mono text-white/40">
                    {zoom}%
                  </span>
                  <button
                    onClick={() => setZoom((z) => Math.max(z - 25, 25))}
                    className="rounded-lg p-2 text-white/40 transition hover:bg-white/[0.05] hover:text-white"
                    title="Zoom out"
                  >
                    <ZoomOut className="h-4 w-4" />
                  </button>
                  <div className="mx-2 h-5 w-px bg-white/10" />
                  <button
                    onClick={() => setFlipH(!flipH)}
                    className={`rounded-lg p-2 transition hover:bg-white/[0.05] ${
                      flipH ? "text-primary" : "text-white/40 hover:text-white"
                    }`}
                    title="Flip horizontal"
                  >
                    <FlipHorizontal className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => setFlipV(!flipV)}
                    className={`rounded-lg p-2 transition hover:bg-white/[0.05] ${
                      flipV ? "text-primary" : "text-white/40 hover:text-white"
                    }`}
                    title="Flip vertical"
                  >
                    <FlipVertical className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => setRotation((r) => (r + 90) % 360)}
                    className="rounded-lg p-2 text-white/40 transition hover:bg-white/[0.05] hover:text-white"
                    title="Rotate 90°"
                  >
                    <RotateCw className="h-4 w-4" />
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-xs text-white/30 hidden sm:inline">
                    {fileName}
                  </span>
                  <button
                    onClick={downloadImage}
                    className="btn-primary inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold text-white"
                  >
                    <Download className="h-4 w-4" />
                    Download
                  </button>
                  <button
                    onClick={() => {
                      setImageSrc(null);
                      resetAll();
                    }}
                    className="rounded-lg p-2 text-white/40 transition hover:bg-white/[0.05] hover:text-white"
                    title="Close image"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Canvas */}
              <ImageCanvas
                src={imageSrc}
                adjustments={adjustments}
                removedBg={removedBg}
                enhanced={enhanced}
                zoom={zoom}
                flipH={flipH}
                flipV={flipV}
                rotation={rotation}
              />

              {/* Processing Overlay */}
              {processing && (
                <div className="absolute inset-0 z-40 flex items-center justify-center bg-black/60 backdrop-blur-sm">
                  <div className="flex flex-col items-center gap-4">
                    <div className="relative grid h-20 w-20 place-items-center rounded-2xl border border-white/15 bg-black/50 backdrop-blur-xl">
                      <Loader2 className="h-8 w-8 animate-spin text-primary" />
                    </div>
                    <p className="text-sm font-medium text-white/70">
                      Processing your image...
                    </p>
                    <div className="h-1 w-32 overflow-hidden rounded-full bg-white/15">
                      <div className="h-full w-full animate-shimmer rounded-full bg-gradient-to-r from-transparent via-primary to-transparent bg-[length:200%_100%]" />
                    </div>
                  </div>
                </div>
              )}

              <canvas ref={canvasRef} className="hidden" />
            </div>
          </>
        )}
      </div>
    </div>
  );
}
