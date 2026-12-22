import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  GcdsButton,
  GcdsContainer,
  GcdsFooter,
  GcdsHeader,
  GcdsHeading,
  GcdsInput,
  GcdsNotice,
  GcdsRadios,
} from '@gcds-core/components-react';
import '@gcds-core/components-react/gcds.css';
import '@gcds-core/css-shortcuts/dist/gcds-css-shortcuts.min.css';
import './map-comparison.css';

const exampleBoundary = [
  { x: 27, y: 19 },
  { x: 112, y: 23 },
  { x: 128, y: 63 },
  { x: 48, y: 72 },
];

const methodOptions = [
  {
    id: 'method-draw',
    label: 'Draw the outline on a map',
    value: 'draw',
    hint: 'Click or tap to add vertices. Undo or clear the outline.',
  },
  {
    id: 'method-coordinates',
    label: 'Enter coordinates',
    value: 'coordinates',
    hint: 'Use keyboard-accessible X and Y fields on a fictional grid.',
  },
];

const footerLinks = {
  'Privacy notice': 'https://www.canada.ca/en/transparency/privacy.html',
  'Terms and conditions': 'https://www.canada.ca/en/transparency/terms.html',
};

function isValidPoint(point) {
  if (point.x === '' || point.y === '') return false;
  const x = Number(point.x);
  const y = Number(point.y);
  return Number.isFinite(x) && Number.isFinite(y) && x >= 0 && x <= 160 && y >= 0 && y <= 90;
}

function GeometryStatus({ points }) {
  const validCount = points.filter(isValidPoint).length;
  let message = 'No vertices yet. Add at least 3 points to form a sample boundary.';

  if (validCount !== points.length) {
    message = `Complete each coordinate pair within range. ${validCount} of ${points.length} vertices are ready.`;
  } else if (points.length > 0 && points.length < 3) {
    message = `Add ${3 - points.length} more point${points.length === 2 ? '' : 's'} to form a sample boundary.`;
  } else if (points.length >= 3) {
    message = `A sample boundary is defined with ${points.length} vertices.`;
  }

  return <p className="geometry-status" role="status" aria-live="polite">{message}</p>;
}

function SyntheticMap({ points, onAddPoint, label }) {
  const usablePoints = points.filter(isValidPoint);
  const pointList = usablePoints.map((point) => `${Number(point.x)},${Number(point.y)}`).join(' ');

  function handleMapClick(event) {
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = Math.round(((event.clientX - bounds.left) / bounds.width) * 160);
    const y = Math.round(((event.clientY - bounds.top) / bounds.height) * 90);
    onAddPoint({ x: Math.max(0, Math.min(160, x)), y: Math.max(0, Math.min(90, y)) });
  }

  return (
    <div className="map-preview">
      <p className="map-stamp">Synthetic grid - not OpenStreetMap</p>
      <p className="map-instructions" id={`${label}-map-instructions`}>
        Click or tap the grid to add a vertex. Keyboard users can enter points in the coordinate
        fields below or choose that method in the second option.
      </p>
      <svg
        className="synthetic-map"
        viewBox="0 0 160 90"
        preserveAspectRatio="none"
        aria-hidden="true"
        aria-describedby={`${label}-map-instructions`}
        onClick={handleMapClick}
      >
        <rect width="160" height="90" className="map-ground" />
        <path d="M0 73 C24 66 40 77 63 68 S106 53 160 64 L160 90 L0 90 Z" className="map-water" />
        <path d="M10 8 L42 21 L77 14 L112 32 L149 21" className="map-road map-road-main" />
        <path d="M18 88 L38 59 L65 48 L93 49 L123 31 L157 39" className="map-road" />
        <path d="M0 36 L36 40 L60 30 L88 37 L114 28 L160 11" className="map-road map-road-minor" />
        <path d="M24 7 L31 33 L28 57 M51 11 L47 34 L58 55 M80 9 L73 34 L79 48 M106 17 L99 36 L108 54 M136 17 L128 40 L141 59" className="map-blocks" />
        {[20, 40, 60, 80, 100, 120, 140].map((x) => (
          <line key={`v-${x}`} x1={x} y1="0" x2={x} y2="90" className="map-grid-line" />
        ))}
        {[15, 30, 45, 60, 75].map((y) => (
          <line key={`h-${y}`} x1="0" y1={y} x2="160" y2={y} className="map-grid-line" />
        ))}
        {usablePoints.length >= 3 && <polygon points={pointList} className="boundary-fill" />}
        {usablePoints.length > 0 && (
          <polyline points={pointList} className="boundary-line" />
        )}
        {usablePoints.map((point, index) => (
          <g key={`${point.x}-${point.y}-${index}`}>
            <circle cx={point.x} cy={point.y} r="2.2" className="boundary-vertex" />
            <text x={Number(point.x) + 2.8} y={Number(point.y) - 2} className="boundary-label">
              {index + 1}
            </text>
          </g>
        ))}
      </svg>
      <div className="map-axis-labels" aria-hidden="true">
        <span>X: 0-160</span>
        <span>Y: 0-90</span>
      </div>
    </div>
  );
}

function DrawingTool({ points, setPoints, id }) {
  function addPoint(point) {
    setPoints((current) => [...current, point]);
  }

  function undoLastPoint() {
    setPoints((current) => current.slice(0, -1));
  }

  function clearPoints() {
    setPoints([]);
  }

  return (
    <div className="d-grid gap-300">
      <SyntheticMap points={points} onAddPoint={addPoint} label={id} />
      <div className="form-actions d-flex flex-wrap gap-300">
        <GcdsButton
          type="button"
          buttonRole="secondary"
          disabled={points.length === 0}
          onGcdsClick={undoLastPoint}
        >
          Undo last vertex
        </GcdsButton>
        <GcdsButton
          type="button"
          buttonRole="secondary"
          disabled={points.length === 0}
          onGcdsClick={clearPoints}
        >
          Clear outline
        </GcdsButton>
      </div>
      <GeometryStatus points={points} />
    </div>
  );
}

function CoordinateEditor({ points, setPoints, id }) {
  function updatePoint(index, axis, value) {
    setPoints((current) => current.map((point, pointIndex) => (
      pointIndex === index ? { ...point, [axis]: value } : point
    )));
  }

  function addPoint() {
    setPoints((current) => [...current, { x: '', y: '' }]);
  }

  return (
    <div className="coordinate-editor d-grid gap-300">
      <div>
        <GcdsHeading tag="h3">Enter coordinates</GcdsHeading>
        <p>
          Use fictional grid units, not latitude or longitude. X ranges from 0 to 160; Y ranges
          from 0 to 90.
        </p>
      </div>
      {points.length === 0 && <p>No vertices entered yet.</p>}
      {points.map((point, index) => (
        <div className="coordinate-row" key={`${id}-vertex-${index}`}>
          <GcdsInput
            inputId={`${id}-x-${index}`}
            name={`${id}-x-${index}`}
            label={`Vertex ${index + 1} X coordinate`}
            hint="0 to 160 fictional grid units"
            type="number"
            min="0"
            max="160"
            step="any"
            required
            value={String(point.x)}
            onGcdsInput={(event) => updatePoint(index, 'x', event.detail)}
          />
          <GcdsInput
            inputId={`${id}-y-${index}`}
            name={`${id}-y-${index}`}
            label={`Vertex ${index + 1} Y coordinate`}
            hint="0 to 90 fictional grid units"
            type="number"
            min="0"
            max="90"
            step="any"
            required
            value={String(point.y)}
            onGcdsInput={(event) => updatePoint(index, 'y', event.detail)}
          />
        </div>
      ))}
      <div className="form-actions d-flex flex-wrap gap-300">
        <GcdsButton type="button" buttonRole="secondary" onGcdsClick={addPoint}>
          Add a vertex
        </GcdsButton>
        <GcdsButton
          type="button"
          buttonRole="secondary"
          disabled={points.length === 0}
          onGcdsClick={() => setPoints((current) => current.slice(0, -1))}
        >
          Undo last vertex
        </GcdsButton>
        <GcdsButton
          type="button"
          buttonRole="secondary"
          disabled={points.length === 0}
          onGcdsClick={() => setPoints([])}
        >
          Clear coordinates
        </GcdsButton>
      </div>
      <GeometryStatus points={points} />
    </div>
  );
}

function PatternOption({ children, id, label }) {
  return (
    <section className="pattern-option d-grid gap-400" aria-labelledby={`${id}-heading`}>
      <div>
        <p className="pattern-label">Unofficial, project-specific composition</p>
        <GcdsHeading tag="h2" id={`${id}-heading`}>{label}</GcdsHeading>
      </div>
      {children}
    </section>
  );
}

function MapFirstOption() {
  const [points, setPoints] = useState(exampleBoundary);

  return (
    <PatternOption id="map-first" label="Option 1: Map first, coordinates available">
      <p>
        The synthetic map stays visible while users draw or edit the same outline with coordinate
        fields. This keeps both methods available together.
      </p>
      <GcdsNotice noticeRole="info" noticeTitle="Fictional example shape" noticeTitleTag="h3">
        The starting outline uses arbitrary grid points only. Clear it to start a new shape.
      </GcdsNotice>
      <DrawingTool points={points} setPoints={setPoints} id="map-first" />
      <CoordinateEditor points={points} setPoints={setPoints} id="map-first" />
    </PatternOption>
  );
}

function MethodChoiceOption() {
  const [method, setMethod] = useState('');
  const [points, setPoints] = useState([]);

  return (
    <PatternOption id="method-choice" label="Option 2: Choose a method first">
      <p>
        Users make an explicit choice, then work in one mode at a time. The coordinate path is
        available without using the pointer.
      </p>
      <GcdsRadios
        name="boundary-method"
        legend="How would you like to define the sample boundary?"
        hint="Choose one method to open its controls."
        options={methodOptions}
        value={method}
        onGcdsChange={(event) => setMethod(event.detail)}
      />
      {method === 'draw' && (
        <DrawingTool points={points} setPoints={setPoints} id="method-choice" />
      )}
      {method === 'coordinates' && (
        <CoordinateEditor points={points} setPoints={setPoints} id="method-choice" />
      )}
      {!method && (
        <p className="method-prompt" role="status">
          Select a method above to see its controls.
        </p>
      )}
    </PatternOption>
  );
}

function MapComparisonApp() {
  const isFrench = new URLSearchParams(window.location.search).get('lang') === 'fr';
  document.documentElement.lang = isFrench ? 'fr' : 'en';

  return (
    <>
      <GcdsHeader
        langHref={`/map-comparison.html?lang=${isFrench ? 'en' : 'fr'}`}
        skipToHref="#main-content"
      />
      <GcdsContainer layout="page">
        <div className="notice-stack d-grid gap-300">
          <GcdsNotice
            noticeRole="warning"
            noticeTitle="Design comparison only"
            noticeTitleTag="h2"
          >
            This separate preview does not change the application flow. Its grid is synthetic,
            contains no OpenStreetMap tiles or geographic data, and does not save or submit
            anything.
          </GcdsNotice>
          {isFrench && (
            <GcdsNotice
              noticeRole="info"
              noticeTitle="French translation incomplete"
              noticeTitleTag="h2"
            >
              This preview is still shown in English. French content has not been translated.
            </GcdsNotice>
          )}
        </div>
        <main id="main-content" className="map-comparison-main d-grid gap-600" tabIndex="-1">
          <header className="comparison-intro d-grid gap-300">
            <GcdsHeading tag="h1">Compare licence-area patterns</GcdsHeading>
            <p>
              Compare two ways to define an illustrative boundary. Both are custom compositions
              made with GCDS components around an unofficial drawing-grid concept.
            </p>
          </header>
          <div className="map-options-grid d-grid gap-600">
            <MapFirstOption />
            <MethodChoiceOption />
          </div>
        </main>
      </GcdsContainer>
      <GcdsFooter display="compact" subLinks={footerLinks} />
    </>
  );
}

createRoot(document.getElementById('map-comparison-root')).render(
  <React.StrictMode>
    <MapComparisonApp />
  </React.StrictMode>,
);
