import React, { useRef, useState } from 'react';
import { calculateTypingResult } from '@factory/typing-engine';

type Props = {
  locale: string;
  config: any;
};

const DEFAULT_PROMPTS: PromptOption[] = [
  {
    label: 'Quick warmup',
    text: 'The quick brown fox jumps over the lazy dog. Practice steady typing before trying to type faster.'
  },
  {
    label: 'Accuracy check',
    text: 'Clear tools help people finish simple tasks quickly. Accuracy matters more than speed at the beginning.'
  },
  {
    label: 'Online test',
    text: 'A good typing test measures words per minute, accuracy, and errors without distracting the user.'
  }
];

type PromptOption = {
  label: string;
  text: string;
};

function track(eventName: string, params: Record<string, unknown>) {
  if (typeof window !== 'undefined') {
    (window as any).__factoryTrack?.(eventName, params);
  }
}

export default function TypingTestIsland({ locale, config }: Props) {
  const durations = config?.options?.durations ?? [15, 30, 60, 180, 300];
  const defaultDuration = config?.options?.defaultDuration ?? 60;
  const mode = config?.options?.mode ?? 'speed-test';
  const prompts = normalizePrompts(config?.options?.prompts);
  const labels = getLabels(mode);
  const [promptIndex, setPromptIndex] = useState(0);
  const [duration, setDuration] = useState(defaultDuration);
  const [typed, setTyped] = useState('');
  const [startedAt, setStartedAt] = useState<number | null>(null);
  const [finishedAt, setFinishedAt] = useState<number | null>(null);
  const [now, setNow] = useState(Date.now());
  const [copyMessage, setCopyMessage] = useState('');
  const timerRef = useRef<number | null>(null);

  const promptOption = prompts[promptIndex] ?? prompts[0];
  const prompt = promptOption.text;
  const elapsedSeconds = startedAt ? Math.min(duration, Math.floor(((finishedAt ?? now) - startedAt) / 1000)) : 0;
  const remainingSeconds = Math.max(0, duration - elapsedSeconds);
  const finished = Boolean(finishedAt) || remainingSeconds === 0;
  const result = calculateTypingResult({ prompt, typed, elapsedSeconds: Math.max(1, elapsedSeconds || (finished ? duration : 1)) });
  const progressPercent = Math.min(100, Math.round((elapsedSeconds / duration) * 100));
  const promptProgress = Math.min(100, Math.round((typed.length / prompt.length) * 100));
  const statusLabel = startedAt ? (finished ? 'Result locked' : 'Test running') : 'Ready when you type';
  const canChangeSetup = !startedAt;

  function startTimerIfNeeded() {
    if (startedAt) return;
    const start = Date.now();
    setStartedAt(start);
    setNow(start);
    track('tool_start', { toolId: config?.toolId ?? 'typing-tool', locale, duration, mode });
    timerRef.current = window.setInterval(() => {
      setNow(Date.now());
    }, 250);
  }

  function finish(finalTyped = typed) {
    if (timerRef.current) window.clearInterval(timerRef.current);
    const end = Date.now();
    setFinishedAt(end);
    const finalElapsed = startedAt ? Math.min(duration, Math.floor((end - startedAt) / 1000)) : duration;
    const finalResult = calculateTypingResult({ prompt, typed: finalTyped, elapsedSeconds: Math.max(1, finalElapsed) });
    track('tool_complete', { toolId: config?.toolId ?? 'typing-tool', locale, duration, mode, promptBucket: bucket(prompt.length), wpmBucket: bucket(finalResult.wpm), accuracyBucket: bucket(finalResult.accuracy) });
    track('typing_test_completed', { locale, duration, mode, promptBucket: bucket(prompt.length), wpmBucket: bucket(finalResult.wpm), accuracyBucket: bucket(finalResult.accuracy) });
  }

  function reset() {
    if (timerRef.current) window.clearInterval(timerRef.current);
    setTyped('');
    setStartedAt(null);
    setFinishedAt(null);
    setCopyMessage('');
    setNow(Date.now());
  }

  function onChange(value: string) {
    if (finished) return;
    startTimerIfNeeded();
    setTyped(value);
    setCopyMessage('');
    if (value.length >= prompt.length) {
      window.setTimeout(() => finish(value), 0);
    }
  }

  function choosePrompt(index: number) {
    if (!canChangeSetup) return;
    setPromptIndex(index);
    setCopyMessage('');
  }

  async function copyResult() {
    const summary = `Typing test result: ${result.wpm} WPM, ${result.cpm} CPM, ${result.accuracy}% accuracy, ${result.errors} errors in ${elapsedSeconds || duration}s.`;
    try {
      await navigator.clipboard.writeText(summary);
      setCopyMessage(labels.copySuccess);
      track('copy_action', { toolId: config?.toolId ?? 'typing-tool', locale, mode, wpmBucket: bucket(result.wpm), accuracyBucket: bucket(result.accuracy) });
    } catch {
      setCopyMessage('Copy failed. Select the result summary and copy it manually.');
    }
  }

  React.useEffect(() => {
    if (startedAt && !finishedAt && remainingSeconds <= 0) finish();
    return () => undefined;
  }, [remainingSeconds, startedAt, finishedAt]);

  return (
    <div className="tool-grid typing-test">
      <div className="typing-test__topbar">
        <div>
          <p className="typing-test__eyebrow">{labels.eyebrow}</p>
          <strong>{statusLabel}</strong>
        </div>
        <div className="duration-toggle" aria-label={labels.durationLabel}>
          {durations.map((d: number) => (
            <button
              type="button"
              className={d === duration ? 'duration-option active' : 'duration-option'}
              disabled={!canChangeSetup}
              onClick={() => setDuration(d)}
              key={d}
            >
              {formatDurationShort(d)}
            </button>
          ))}
        </div>
      </div>

      <div className="typing-test__stage">
        <div className="prompt-card" aria-label="Text prompt">
          <span className="small">Prompt</span>
          <p>{prompt}</p>
        </div>
        <div className="prompt-options" aria-label="Prompt choices">
          {prompts.map((item, index) => (
            <button
              type="button"
              className={index === promptIndex ? 'prompt-chip active' : 'prompt-chip'}
              disabled={!canChangeSetup}
              onClick={() => choosePrompt(index)}
              key={item.label}
            >
              {item.label}
            </button>
          ))}
        </div>
        <div className="typing-progress" aria-label="Test progress">
          <span style={{ width: `${progressPercent}%` }}></span>
        </div>
      </div>

      <div className="typing-input-panel">
        <label htmlFor="typing-input"><strong>{labels.inputLabel}</strong><span>{promptProgress}% of prompt typed</span></label>
        <textarea id="typing-input" value={typed} disabled={finished} onChange={(e) => onChange(e.target.value)} placeholder={labels.placeholder} />
      </div>

      <div className="metric-row typing-metrics" aria-live="polite">
        <div className="metric"><span className="small">Time left</span><strong>{remainingSeconds}s</strong></div>
        <div className="metric"><span className="small">WPM</span><strong>{result.wpm}</strong></div>
        <div className="metric"><span className="small">CPM</span><strong>{result.cpm}</strong></div>
        <div className="metric"><span className="small">Accuracy</span><strong>{result.accuracy}%</strong></div>
        <div className="metric"><span className="small">Errors</span><strong>{result.errors}</strong></div>
      </div>
      <div className="typing-actions">
        <button type="button" className="secondary" onClick={reset}>Reset</button>
        {startedAt && !finished && <button type="button" onClick={() => finish()}>Finish now</button>}
        {finished && <button type="button" onClick={copyResult}>Copy result</button>}
      </div>
      <p className="result-summary" aria-live="polite">
        {finished
          ? `${result.wpm} WPM, ${result.cpm} CPM, ${result.accuracy}% accuracy, ${result.errors} errors.`
          : 'The timer starts when you type. Results update locally in this browser.'}
      </p>
      {copyMessage && <p className={copyMessage.includes('failed') ? 'error' : 'success'} role="status">{copyMessage}</p>}
      <p className="small typing-privacy">Privacy: this typing tool runs in your browser. Typed text is not sent to the server by this tool.</p>
    </div>
  );
}

function getLabels(mode: string) {
  if (mode === 'practice') return { eyebrow: 'Practice console', durationLabel: 'Practice duration', inputLabel: 'Practice typing the text above', placeholder: 'Start practicing here...', copySuccess: 'Practice result copied.' };
  if (mode === 'paragraph') return { eyebrow: 'Paragraph console', durationLabel: 'Paragraph practice duration', inputLabel: 'Type the paragraph above', placeholder: 'Type the paragraph here...', copySuccess: 'Paragraph result copied.' };
  if (mode === 'online-test') return { eyebrow: 'Assessment console', durationLabel: 'Online test duration', inputLabel: 'Complete the online typing test', placeholder: 'Start the online test here...', copySuccess: 'Typing test result copied.' };
  return { eyebrow: 'SpeedType console', durationLabel: 'Test duration', inputLabel: 'Type the text above', placeholder: 'Start typing here...', copySuccess: 'Typing result copied.' };
}

function formatDurationShort(seconds: number) {
  return seconds < 60 ? `${seconds}s` : `${seconds / 60}m`;
}

function normalizePrompts(value: unknown): PromptOption[] {
  if (!Array.isArray(value) || value.length === 0) return DEFAULT_PROMPTS;
  const normalized = value.map((item, index) => {
    if (typeof item === 'string') return { label: `Prompt ${index + 1}`, text: item };
    if (item && typeof item === 'object') {
      const record = item as Record<string, unknown>;
      const label = typeof record.label === 'string' ? record.label : `Prompt ${index + 1}`;
      const text = typeof record.text === 'string' ? record.text : '';
      return { label, text };
    }
    return { label: `Prompt ${index + 1}`, text: '' };
  }).filter((item) => item.text.trim().length > 0);
  return normalized.length > 0 ? normalized : DEFAULT_PROMPTS;
}

function bucket(value: number) {
  if (value < 20) return '0-19';
  if (value < 40) return '20-39';
  if (value < 60) return '40-59';
  if (value < 80) return '60-79';
  return '80+';
}
