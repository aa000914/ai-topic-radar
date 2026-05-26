"use client";

import { useState, useRef } from "react";

const MAX_HOTSPOTS_LENGTH = 3000;

const FORM_FIELDS = [
  {
    id: "direction",
    label: "账号方向",
    placeholder: "如：文博、AI短剧、历史故事、小说推文、修仙短剧、农村爽文",
    type: "text",
    required: true,
  },
  {
    id: "platform",
    label: "发布平台",
    placeholder: "如：小红书、抖音、视频号、B站",
    type: "text",
    required: false,
  },
  {
    id: "audience",
    label: "目标人群",
    placeholder: "如：AI创作者、历史爱好者、短剧从业者、普通小白",
    type: "text",
    required: false,
  },
  {
    id: "goal",
    label: "内容目标",
    placeholder: "如：涨粉、引流、接单、带货",
    type: "text",
    required: false,
  },
];

export default function HomePage() {
  const [form, setForm] = useState({
    direction: "",
    platform: "",
    audience: "",
    goal: "",
    hotspots: "",
  });
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);
  const resultRef = useRef(null);

  function handleChange(e) {
    const { id, value } = e.target;
    setForm((prev) => ({ ...prev, [id]: value }));
    setError("");
  }

  function validate() {
    if (!form.direction.trim()) {
      setError("请输入账号方向");
      return false;
    }
    if (form.hotspots.length > MAX_HOTSPOTS_LENGTH) {
      setError(`热点素材不能超过 ${MAX_HOTSPOTS_LENGTH} 字，当前 ${form.hotspots.length} 字`);
      return false;
    }
    return true;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    setError("");
    setResult("");

    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "生成失败，请稍后重试");
      }

      setResult(data.content);
    } catch (err) {
      setError(err.message || "生成失败，请稍后重试");
    } finally {
      setLoading(false);
    }
  }

  async function handleCopy() {
    if (!result) return;
    try {
      await navigator.clipboard.writeText(result);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setError("复制失败，请手动复制");
    }
  }

  const hotspotsCount = form.hotspots.length;

  return (
    <div className="min-h-screen px-4 py-8 sm:py-12">
      <div className="mx-auto max-w-3xl">
        {/* Header */}
        <header className="mb-10 text-center">
          <h1 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
            AI短视频选题雷达
          </h1>
          <p className="mt-3 text-gray-400 text-sm sm:text-base">
            输入账号方向和热点素材，自动生成今天可拍的短视频选题
          </p>
        </header>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-white/10 bg-white/5 p-6 sm:p-8 backdrop-blur-sm"
        >
          {/* Text fields */}
          <div className="grid gap-5 sm:grid-cols-2">
            {FORM_FIELDS.map((field) => (
              <div
                key={field.id}
                className={field.id === "platform" ? "" : ""}
              >
                <label
                  htmlFor={field.id}
                  className="mb-1.5 block text-sm font-medium text-gray-300"
                >
                  {field.label}
                  {field.required && (
                    <span className="ml-0.5 text-red-400">*</span>
                  )}
                </label>
                <input
                  id={field.id}
                  type={field.type}
                  value={form[field.id]}
                  onChange={handleChange}
                  placeholder={field.placeholder}
                  className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white placeholder-gray-500 outline-none transition-colors focus:border-cyan-400/50 focus:bg-white/10"
                />
              </div>
            ))}
          </div>

          {/* Hotspots textarea */}
          <div className="mt-5">
            <label
              htmlFor="hotspots"
              className="mb-1.5 block text-sm font-medium text-gray-300"
            >
              热点素材
            </label>
            <textarea
              id="hotspots"
              rows={6}
              value={form.hotspots}
              onChange={handleChange}
              placeholder="粘贴你今天看到的热点、关键词、同行标题..."
              className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white placeholder-gray-500 outline-none transition-colors focus:border-cyan-400/50 focus:bg-white/10 resize-y"
            />
            <p
              className={`mt-1 text-right text-xs ${
                hotspotsCount > MAX_HOTSPOTS_LENGTH
                  ? "text-red-400"
                  : "text-gray-500"
              }`}
            >
              {hotspotsCount} / {MAX_HOTSPOTS_LENGTH}
            </p>
          </div>

          {/* Error */}
          {error && (
            <div className="mt-4 rounded-lg bg-red-500/10 border border-red-500/20 px-4 py-3 text-sm text-red-400">
              {error}
            </div>
          )}

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="mt-6 w-full rounded-lg bg-gradient-to-r from-cyan-500 to-purple-500 py-3 text-sm font-semibold text-white transition-all hover:from-cyan-400 hover:to-purple-400 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading ? "生成中..." : "生成选题"}
          </button>
        </form>

        {/* Result */}
        {result && (
          <section className="mt-8 rounded-2xl border border-white/10 bg-white/5 p-6 sm:p-8 backdrop-blur-sm">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-cyan-400">
                选题报告
              </h2>
              <button
                onClick={handleCopy}
                className="rounded-lg border border-white/20 bg-white/10 px-4 py-2 text-sm text-gray-300 transition-colors hover:bg-white/20 hover:text-white"
              >
                {copied ? "已复制" : "一键复制"}
              </button>
            </div>
            <div
              ref={resultRef}
              className="prose prose-invert max-w-none text-sm leading-relaxed text-gray-300 whitespace-pre-wrap break-words"
            >
              {result}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
