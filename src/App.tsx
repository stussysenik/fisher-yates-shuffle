import { useReducedMotion } from "motion/react";
import { startTransition, useEffect, useEffectEvent, useState } from "react";
import { cardLookupFromDeck, type Card, type CardId } from "./core/cards";
import { THEME_MAP, THEMES, type ThemeId } from "./core/themes";
import { buildShuffleTrace, type ShuffleEvent, type ShuffleFrame } from "./core/shuffle";

const DEFAULT_SEED = "design-engineering-52";
const TOTAL_CARDS = 52;
type ModeId = "perform" | "audit" | "mockup";

const MODES: ModeId[] = ["perform", "audit", "mockup"];

const clamp = (value: number, min: number, max: number) =>
  Math.min(Math.max(value, min), max);

const formatIndex = (value: number) => value.toString().padStart(2, "0");

const createSeed = () =>
  `seed-${crypto.getRandomValues(new Uint32Array(1))[0].toString(36)}`;

const entropyBits = (windowSize: number) => {
  let total = 0;

  for (let index = 2; index <= windowSize; index += 1) {
    total += Math.log2(index);
  }

  return total;
};

function App() {
  const [themeId, setThemeId] = useState<ThemeId>("minimal");
  const [mode, setMode] = useState<ModeId>("perform");
  const [seedDraft, setSeedDraft] = useState(DEFAULT_SEED);
  const [trace, setTrace] = useState(() => buildShuffleTrace(DEFAULT_SEED));
  const [frameIndex, setFrameIndex] = useState(0);
  const [focusCardId, setFocusCardId] = useState<CardId>("A-spades");
  const prefersReducedMotion = useReducedMotion();

  const cardsById = cardLookupFromDeck(trace.cards);
  const beforeFrameIndex = Math.max(frameIndex - 1, 0);
  const beforeFrame = trace.frames[beforeFrameIndex];
  const afterFrame = trace.frames[frameIndex];
  const originFrame = trace.frames[0];
  const finalFrame = trace.frames.at(-1) ?? trace.frames[0];
  const currentEvent = frameIndex > 0 ? trace.events[frameIndex - 1] : null;
  const focusCard = cardsById[focusCardId];
  const focusPath = trace.positionsByCard[focusCardId];
  const focusMoves = trace.events
    .filter((_, index) => focusPath[index] !== focusPath[index + 1])
    .map((event) => event.step);
  const focusCurrentPosition = focusPath[frameIndex];
  const focusFinalPosition = focusPath.at(-1) ?? focusPath[0];
  const activeWindow = afterFrame.windowEnd + 1;
  const lockedCount = TOTAL_CARDS - afterFrame.lockedStart;
  const remainingEntropy = entropyBits(activeWindow);
  const parity = trace.events
    .slice(0, frameIndex)
    .filter((event) => !event.isSelfSwap).length % 2 === 0
    ? "even"
    : "odd";
  const jSeries = trace.events.map((event) => event.j / 51);
  const showAuditDetails = mode === "audit";
  const showMockupChrome = mode !== "mockup";

  const regenerate = (seedInput: string) => {
    startTransition(() => {
      const nextTrace = buildShuffleTrace(seedInput);
      setTrace(nextTrace);
      setFrameIndex(0);
      setFocusCardId((currentFocusCardId) =>
        nextTrace.cards.some((card) => card.id === currentFocusCardId)
          ? currentFocusCardId
          : nextTrace.cards[0].id,
      );
    });
  };

  const handleKeyDown = useEffectEvent((event: KeyboardEvent) => {
    const target = event.target;

    if (
      target instanceof HTMLElement &&
      ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName)
    ) {
      return;
    }

    if (event.key === "ArrowRight") {
      event.preventDefault();
      setFrameIndex((value) => clamp(value + 1, 0, trace.events.length));
    }

    if (event.key === "ArrowLeft") {
      event.preventDefault();
      setFrameIndex((value) => clamp(value - 1, 0, trace.events.length));
    }

    if (event.key === "Home") {
      event.preventDefault();
      setFrameIndex(0);
    }

    if (event.key === "End") {
      event.preventDefault();
      setFrameIndex(trace.events.length);
    }
  });

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <div className="experience-shell" data-theme={themeId} data-mode={mode}>
      <header className="overlay-bar">
        <div className="overlay-summary">
          <span className="micro-label">fisher-yates / 4d card instrument</span>
          <div className="summary-line">
            <strong>frame {formatIndex(frameIndex)}/51</strong>
            <span>seed {trace.seedInput}</span>
            <span>
              {currentEvent
                ? `swap i ${formatIndex(currentEvent.i)} with j ${formatIndex(currentEvent.j)}`
                : "ordered origin / no swap yet"}
            </span>
            <span>
              {afterFrame.windowEnd >= 0
                ? `live window 0..${formatIndex(afterFrame.windowEnd)}`
                : "live window closed"}
            </span>
            <span>locked suffix {lockedCount} slots</span>
            <span>tracking {focusCard.shortLabel} @ {formatIndex(focusCurrentPosition)}</span>
          </div>
        </div>

        {showMockupChrome ? (
          <div className="overlay-controls">
            <label className="overlay-field">
              <span className="micro-label">seed</span>
              <input
                value={seedDraft}
                onChange={(event) => setSeedDraft(event.target.value)}
                placeholder={DEFAULT_SEED}
              />
            </label>
            <button
              className="overlay-button overlay-button-primary"
              onClick={() => regenerate(seedDraft)}
              type="button"
            >
              rebuild
            </button>
            <button
              className="overlay-button"
              onClick={() => {
                const nextSeed = createSeed();
                setSeedDraft(nextSeed);
                regenerate(nextSeed);
              }}
              type="button"
            >
              reseed
            </button>
          </div>
        ) : null}
      </header>

      <section className="snapshot-row">
        <SnapshotDeck
          cardsById={cardsById}
          focusCardId={focusCardId}
          frame={originFrame}
          title="start state"
        />
        <SnapshotDeck
          cardsById={cardsById}
          focusCardId={focusCardId}
          frame={finalFrame}
          title="end state"
        />
      </section>

      <main className="time-stage">
        <div className="plane-wrap">
          <PlaneHeader
            event={currentEvent}
            frame={beforeFrame}
            label={frameIndex === 0 ? "before / origin" : `before / frame ${formatIndex(beforeFrame.index)}`}
            side="before"
          />
          <DeckPlane
            cardsById={cardsById}
            event={currentEvent}
            focusCardId={focusCardId}
            frame={beforeFrame}
            mode={mode}
            onSelectCard={setFocusCardId}
            plane="before"
            prefersReducedMotion={Boolean(prefersReducedMotion)}
            themeId={themeId}
          />
        </div>

        <div className="time-bridge">
          <div className="bridge-rail" />
          <div className="bridge-core">
            <span className="micro-label">
              {currentEvent ? `step ${formatIndex(currentEvent.step)}` : "step 00"}
            </span>
            {currentEvent ? (
              <>
                <strong>{currentEvent.scenario.label}</strong>
                <span>slot {formatIndex(currentEvent.j)} to slot {formatIndex(currentEvent.i)}</span>
                {!currentEvent.isSelfSwap ? (
                  <small>
                    {cardsById[currentEvent.selectedCardId].shortLabel} locks at {formatIndex(currentEvent.i)} while{" "}
                    {cardsById[currentEvent.anchorCardId].shortLabel} returns to {formatIndex(currentEvent.j)}
                  </small>
                ) : (
                  <small>self-swap closes slot {formatIndex(currentEvent.i)}</small>
                )}
              </>
            ) : (
              <>
                <strong>step 00</strong>
                <span>ordered deck / no swap yet</span>
                <small>step right to start the trace</small>
              </>
            )}
          </div>
          <div className="bridge-rail" />
        </div>

        <div className="plane-wrap">
          <PlaneHeader
            event={currentEvent}
            frame={afterFrame}
            label={frameIndex === 0 ? "after / origin" : `after / frame ${formatIndex(afterFrame.index)}`}
            side="after"
          />
          <DeckPlane
            cardsById={cardsById}
            event={currentEvent}
            focusCardId={focusCardId}
            frame={afterFrame}
            mode={mode}
            onSelectCard={setFocusCardId}
            plane="after"
            prefersReducedMotion={Boolean(prefersReducedMotion)}
            themeId={themeId}
          />
        </div>
      </main>

      <footer className="footer-rail">
        <div className="transport-row">
          <div className="transport-buttons">
            <button
              className="overlay-button"
              onClick={() => setFrameIndex(0)}
              type="button"
            >
              home
            </button>
            <button
              className="overlay-button"
              onClick={() => setFrameIndex((value) => clamp(value - 1, 0, trace.events.length))}
              type="button"
            >
              ← step
            </button>
            <button
              className="overlay-button"
              onClick={() => setFrameIndex((value) => clamp(value + 1, 0, trace.events.length))}
              type="button"
            >
              step →
            </button>
            <button
              className="overlay-button"
              onClick={() => setFrameIndex(trace.events.length)}
              type="button"
            >
              end
            </button>
          </div>

          <div className="timeline-box">
            <input
              aria-label="Shuffle frame"
              type="range"
              min={0}
              max={trace.events.length}
              value={frameIndex}
              onChange={(event) => setFrameIndex(Number(event.target.value))}
            />
            <div className="timeline-labels">
              <span>start</span>
              <span>current frame {formatIndex(frameIndex)}</span>
              <span>end</span>
            </div>
          </div>

          {showMockupChrome ? (
            <div className="mode-cluster">
              <div className="toggle-group">
                {MODES.map((modeId) => (
                  <button
                    key={modeId}
                    className="toggle-pill"
                    data-active={modeId === mode}
                    onClick={() => setMode(modeId)}
                    type="button"
                  >
                    {modeId}
                  </button>
                ))}
              </div>
              <div className="toggle-group">
                {THEMES.map((candidate) => (
                  <button
                    key={candidate.id}
                    className="toggle-pill"
                    data-active={candidate.id === themeId}
                    onClick={() => setThemeId(candidate.id)}
                    type="button"
                  >
                    {candidate.label}
                  </button>
                ))}
              </div>
            </div>
          ) : null}
        </div>

        {showMockupChrome ? (
          <div className="data-rail">
            <div className="random-strip">
              <span className="micro-label">j strip</span>
              <div className="random-bars" aria-label="Random index history">
                {jSeries.map((value, index) => (
                  <button
                    key={index}
                    className="random-bar"
                    data-active={frameIndex === index + 1}
                    data-past={frameIndex > index + 1}
                    onClick={() => setFrameIndex(index + 1)}
                    style={{ ["--bar-scale" as string]: `${Math.max(value, 0.03)}` }}
                    type="button"
                  />
                ))}
              </div>
            </div>

            <div className="track-panel">
              <div className="track-head">
                <label className="overlay-field overlay-field-compact">
                  <span className="micro-label">tracked card</span>
                  <select
                    value={focusCardId}
                    onChange={(event) => setFocusCardId(event.target.value as CardId)}
                  >
                    {trace.cards.map((card) => (
                      <option key={card.id} value={card.id}>
                        {card.label}
                      </option>
                    ))}
                  </select>
                </label>
                <div className="track-stats">
                  <span>origin {formatIndex(focusPath[0])}</span>
                  <span>now {formatIndex(focusCurrentPosition)}</span>
                  <span>final {formatIndex(focusFinalPosition)}</span>
                  <span>moves {focusMoves.length}</span>
                </div>
              </div>

              <FocusTimeline currentFrame={frameIndex} positions={focusPath} />
            </div>
          </div>
        ) : null}
      </footer>

      {showAuditDetails && currentEvent ? (
        <section className="audit-strip">
          <span className="micro-label">audit</span>
          <code>
            swap(deck[{currentEvent.i}], deck[{currentEvent.j}]) / picked{" "}
            {cardsById[currentEvent.selectedCardId].shortLabel} / anchor{" "}
            {cardsById[currentEvent.anchorCardId].shortLabel} / distance {currentEvent.distance} /
            parity {parity} / entropy {remainingEntropy.toFixed(2)} bits
          </code>
        </section>
      ) : null}
    </div>
  );
}

type PlaneHeaderProps = {
  label: string;
  frame: ShuffleFrame;
  event: ShuffleEvent | null;
  side: "before" | "after";
};

function PlaneHeader({ label, frame, event, side }: PlaneHeaderProps) {
  return (
    <div className="plane-header">
      <div>
        <span className="micro-label">{label}</span>
        <strong>
          {frame.windowEnd >= 0
            ? `mutable 0..${formatIndex(frame.windowEnd)}`
            : "all slots fixed"}
        </strong>
      </div>
      {event ? (
        <small>
          {side === "before"
            ? `about to resolve i ${formatIndex(event.i)} / j ${formatIndex(event.j)}`
            : `slot ${formatIndex(event.i)} is now fixed`}
        </small>
      ) : (
        <small>ordered deck</small>
      )}
    </div>
  );
}

type SnapshotDeckProps = {
  title: string;
  frame: ShuffleFrame;
  cardsById: Record<CardId, Card>;
  focusCardId: CardId;
};

function SnapshotDeck({
  title,
  frame,
  cardsById,
  focusCardId,
}: SnapshotDeckProps) {
  return (
    <section className="snapshot-deck">
      <div className="snapshot-head">
        <span className="micro-label">{title}</span>
        <strong>{title === "start state" ? "t = 00" : "t = 51"}</strong>
      </div>
      <div className="snapshot-grid">
        {frame.deck.map((cardId, index) => {
          const card = cardsById[cardId];

          return (
            <div
              key={`${title}-${cardId}-${index}`}
              className="snapshot-card"
              data-focus={cardId === focusCardId}
              data-color={card.color}
            >
              <span>{card.rank}</span>
              <span>{card.suitSymbol}</span>
            </div>
          );
        })}
      </div>
    </section>
  );
}

type DeckPlaneProps = {
  plane: "before" | "after";
  frame: ShuffleFrame;
  event: ShuffleEvent | null;
  cardsById: Record<CardId, Card>;
  focusCardId: CardId;
  themeId: ThemeId;
  mode: ModeId;
  prefersReducedMotion: boolean;
  onSelectCard: (cardId: CardId) => void;
};

function DeckPlane({
  plane,
  frame,
  event,
  cardsById,
  focusCardId,
  themeId,
  mode,
  prefersReducedMotion,
  onSelectCard,
}: DeckPlaneProps) {
  const motionDuration = THEME_MAP[themeId].motion.duration;

  return (
    <div className="deck-plane">
      <div className="plane-grid">
        {frame.deck.map((cardId, index) => {
          const card = cardsById[cardId];
          const showIndices = mode === "audit";
          const isFocus = cardId === focusCardId;
          const isBefore = plane === "before";
          const isAfter = plane === "after";
          const isSource = Boolean(event && isBefore && index === event.j);
          const isAnchor = Boolean(event && isBefore && index === event.i);
          const isTarget = Boolean(event && isAfter && index === event.i);
          const isReturn = Boolean(event && isAfter && index === event.j && !event.isSelfSwap);
          const isHot = isSource || isAnchor || isTarget || isReturn;
          const isLocked = index >= frame.lockedStart;
          const isFrontier = Boolean(
            isAfter &&
              event &&
              frame.lockedStart < TOTAL_CARDS &&
              index === frame.lockedStart,
          );
          const movementNote = event
            ? isTarget
              ? `from ${formatIndex(event.j)}`
              : isReturn
              ? `from ${formatIndex(event.i)}`
              : null
            : null;

          return (
            <button
              key={`${plane}-${cardId}-${index}`}
              className="plane-card"
              data-color={card.color}
              data-focus={isFocus}
              data-hot={isHot}
              data-locked={isLocked}
              data-frontier={isFrontier}
              data-theme={themeId}
              data-mode={mode}
              onClick={() => onSelectCard(cardId)}
              style={{
                transitionDuration: prefersReducedMotion
                  ? "0ms"
                  : `${motionDuration * 1000}ms`,
              }}
              type="button"
            >
              <div className="card-topline">
                {showIndices ? (
                  <span className="card-index">{formatIndex(index)}</span>
                ) : (
                  <span className="card-index card-index-muted">
                    {isFrontier ? "frontier" : isLocked ? "fixed" : "live"}
                  </span>
                )}
                <span className="card-slot-state">
                  {isSource ? "j" : isAnchor ? "i" : isTarget ? "i" : isReturn ? "j" : ""}
                </span>
              </div>

              <div className="card-face">
                <span className="card-rank">{card.rank}</span>
                <span className="card-suit">{card.suitSymbol}</span>
              </div>

              <div className="card-meta">
                <strong>{card.shortLabel}</strong>
                {mode !== "mockup" ? <small>{card.label}</small> : null}
              </div>

              {movementNote && mode !== "mockup" ? (
                <span className="card-movement-note">{movementNote}</span>
              ) : null}
            </button>
          );
        })}
      </div>
    </div>
  );
}

type FocusTimelineProps = {
  currentFrame: number;
  positions: number[];
};

function FocusTimeline({ currentFrame, positions }: FocusTimelineProps) {
  const width = 680;
  const height = 94;
  const padding = 12;
  const usableWidth = width - padding * 2;
  const usableHeight = height - padding * 2;
  const points = positions
    .map((position, index) => {
      const x = padding + (index / Math.max(positions.length - 1, 1)) * usableWidth;
      const y = padding + (position / 51) * usableHeight;
      return `${x},${y}`;
    })
    .join(" ");
  const cursorX =
    padding + (currentFrame / Math.max(positions.length - 1, 1)) * usableWidth;
  const cursorY = padding + (positions[currentFrame] / 51) * usableHeight;

  return (
    <div className="focus-timeline">
      <svg viewBox={`0 0 ${width} ${height}`} aria-label="Tracked card timeline">
        {[0, 13, 26, 39, 51].map((value) => {
          const y = padding + (value / 51) * usableHeight;

          return (
            <g key={value}>
              <line x1={padding} x2={width - padding} y1={y} y2={y} />
              <text x={padding - 2} y={y - 3}>
                {formatIndex(value)}
              </text>
            </g>
          );
        })}
        <line
          className="timeline-cursor-line"
          x1={cursorX}
          x2={cursorX}
          y1={padding}
          y2={height - padding}
        />
        <polyline points={points} />
        <circle cx={cursorX} cy={cursorY} r="4.5" />
      </svg>
      <div className="timeline-labels">
        <span>origin</span>
        <span>tracked path through time</span>
        <span>final</span>
      </div>
    </div>
  );
}

export default App;
