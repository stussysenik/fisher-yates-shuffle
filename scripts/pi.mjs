#!/usr/bin/env node

import fs from "node:fs";
import path from "node:path";
import process from "node:process";

const DEFAULT_MODEL = "moonshotai/kimi-k2.5";
const DEFAULT_BASE_URL = "https://integrate.api.nvidia.com/v1";

const parseArgs = (argv) => {
  const options = {
    model: DEFAULT_MODEL,
    baseUrl: process.env.NIM_BASE_URL || process.env.NVIDIA_BASE_URL || DEFAULT_BASE_URL,
    system: "You are Kimi, a precise senior design engineer and coding critic.",
    thinking: false,
    maxTokens: 2048,
    image: undefined,
    input: undefined,
    help: false,
  };
  const promptParts = [];

  for (let index = 0; index < argv.length; index += 1) {
    const token = argv[index];

    if (token === "--help" || token === "-h") {
      options.help = true;
      continue;
    }

    if (token === "--thinking") {
      options.thinking = true;
      continue;
    }

    if (token === "--model") {
      options.model = argv[index + 1] ?? options.model;
      index += 1;
      continue;
    }

    if (token === "--base-url") {
      options.baseUrl = argv[index + 1] ?? options.baseUrl;
      index += 1;
      continue;
    }

    if (token === "--system") {
      options.system = argv[index + 1] ?? options.system;
      index += 1;
      continue;
    }

    if (token === "--max-tokens") {
      options.maxTokens = Number(argv[index + 1] ?? options.maxTokens);
      index += 1;
      continue;
    }

    if (token === "--image") {
      options.image = argv[index + 1];
      index += 1;
      continue;
    }

    if (token === "--input") {
      options.input = argv[index + 1];
      index += 1;
      continue;
    }

    promptParts.push(token);
  }

  return {
    options,
    prompt: promptParts.join(" ").trim(),
  };
};

const printHelp = () => {
  process.stdout.write(`pi: local NVIDIA NIM wrapper

Usage:
  ./pi "your prompt"
  cat brief.txt | ./pi
  ./pi --input brief.txt
  ./pi --image mock.png "critique this interface"

Options:
  --model <name>       Model id. Default: ${DEFAULT_MODEL}
  --base-url <url>     Base URL. Default: ${DEFAULT_BASE_URL}
  --system <prompt>    System prompt override
  --max-tokens <n>     Response token cap. Default: 2048
  --thinking           Enable thinking mode
  --image <path>       Attach one local image as a data URL
  --input <file>       Read prompt from file
  --help               Show this help
`);
};

const loadDotEnv = (filePath) => {
  if (!fs.existsSync(filePath)) {
    return;
  }

  const lines = fs.readFileSync(filePath, "utf8").split(/\r?\n/u);

  for (const rawLine of lines) {
    const line = rawLine.trim();

    if (!line || line.startsWith("#")) {
      continue;
    }

    const separator = line.indexOf("=");

    if (separator <= 0) {
      continue;
    }

    const key = line.slice(0, separator).trim();
    let value = line.slice(separator + 1).trim();

    if (
      (value.startsWith("\"") && value.endsWith("\"")) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }

    if (!(key in process.env)) {
      process.env[key] = value;
    }
  }
};

const readPrompt = async (prompt, inputFile) => {
  if (inputFile) {
    return fs.readFileSync(inputFile, "utf8").trim();
  }

  if (prompt) {
    return prompt;
  }

  if (process.stdin.isTTY) {
    return "";
  }

  const chunks = [];

  for await (const chunk of process.stdin) {
    chunks.push(chunk);
  }

  return Buffer.concat(chunks).toString("utf8").trim();
};

const fileToDataUrl = (filePath) => {
  const absolutePath = path.resolve(filePath);
  const buffer = fs.readFileSync(absolutePath);
  const extension = path.extname(absolutePath).toLowerCase();
  const mimeType = extension === ".jpg" || extension === ".jpeg"
    ? "image/jpeg"
    : extension === ".webp"
    ? "image/webp"
    : "image/png";
  return `data:${mimeType};base64,${buffer.toString("base64")}`;
};

const main = async () => {
  const { options, prompt } = parseArgs(process.argv.slice(2));

  if (options.help) {
    printHelp();
    return;
  }

  loadDotEnv(path.resolve(process.cwd(), ".env.local"));
  loadDotEnv(path.resolve(process.cwd(), ".env"));

  if (process.env.NIM_BASE_URL || process.env.NVIDIA_BASE_URL) {
    options.baseUrl = process.env.NIM_BASE_URL || process.env.NVIDIA_BASE_URL;
  }

  if (!process.env.NIM_API_KEY) {
    throw new Error("Missing NIM_API_KEY in environment or .env.local.");
  }

  const userPrompt = await readPrompt(prompt, options.input);

  if (!userPrompt) {
    throw new Error("Prompt is empty. Pass text, --input, or pipe stdin.");
  }

  const content = [{ type: "text", text: userPrompt }];

  if (options.image) {
    content.push({
      type: "image_url",
      image_url: {
        url: fileToDataUrl(options.image),
      },
    });
  }

  const body = {
    model: options.model,
    messages: [
      { role: "system", content: options.system },
      { role: "user", content },
    ],
    max_tokens: options.maxTokens,
    stream: false,
    temperature: options.thinking ? 1.0 : 0.6,
    ...(options.thinking
      ? {}
      : { extra_body: { thinking: { type: "disabled" } } }),
  };

  const response = await fetch(`${options.baseUrl.replace(/\/$/, "")}/chat/completions`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.NIM_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`NIM request failed (${response.status}): ${errorText}`);
  }

  const data = await response.json();
  const message = data.choices?.[0]?.message;

  const output =
    typeof message?.content === "string" && message.content.trim()
      ? message.content.trim()
      : typeof message?.reasoning === "string" && message.reasoning.trim()
      ? message.reasoning.trim()
      : typeof message?.reasoning_content === "string" &&
          message.reasoning_content.trim()
      ? message.reasoning_content.trim()
      : "";

  if (!output) {
    throw new Error("NIM returned no usable assistant text.");
  }

  process.stdout.write(`${output}\n`);
};

main().catch((error) => {
  process.stderr.write(`${error.message}\n`);
  process.exitCode = 1;
});
