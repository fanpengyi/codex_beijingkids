param(
  [string]$CodexHome = "$env:USERPROFILE\.codex",
  [string]$OutputDir = "public/images",
  [switch]$Force
)

$ErrorActionPreference = "Stop"

if (-not $env:OPENAI_API_KEY) {
  throw "OPENAI_API_KEY is not set. Set it locally before running gpt-image-2 generation."
}

$imageGen = Join-Path $CodexHome "skills\.system\imagegen\scripts\image_gen.py"
$promptFile = Join-Path $PSScriptRoot "imagegen-prompts.jsonl"

if (-not (Test-Path $imageGen)) {
  throw "Image generation CLI not found at $imageGen"
}

if (-not (Test-Path $promptFile)) {
  throw "Prompt file not found at $promptFile"
}

$args = @(
  $imageGen,
  "generate-batch",
  "--input",
  $promptFile,
  "--out-dir",
  $OutputDir,
  "--concurrency",
  "3"
)

if ($Force) {
  $args += "--force"
}

python @args
