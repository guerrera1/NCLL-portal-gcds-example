import {
  GcdsButton,
  GcdsFieldset,
  GcdsHeading,
  GcdsInput,
  GcdsText,
} from '@gcds-core/components-react';

export default function BoundaryCoordinateEditor({ coordinates, onChange }) {
  function updateCoordinate(index, axis, value) {
    onChange(coordinates.map((point, pointIndex) => (
      pointIndex === index ? { ...point, [axis]: value } : point
    )));
  }

  function addVertex() {
    onChange([...coordinates, { lat: '', lng: '' }]);
  }

  function removeVertex(index) {
    onChange(coordinates.filter((_, pointIndex) => pointIndex !== index));
  }

  function undoLastVertex() {
    onChange(coordinates.slice(0, -1));
  }

  function clearBoundary() {
    onChange([]);
  }

  const completeCount = coordinates.filter((point) => (
    point.lat !== '' &&
    point.lng !== '' &&
    Number.isFinite(Number(point.lat)) &&
    Number.isFinite(Number(point.lng)) &&
    Number(point.lat) >= -90 &&
    Number(point.lat) <= 90 &&
    Number(point.lng) >= -180 &&
    Number(point.lng) <= 180
  )).length;
  const status = coordinates.length === 0
    ? 'No coordinate pairs have been added.'
    : `${completeCount} of ${coordinates.length} coordinate pairs are complete and within range.`;

  return (
    <section className="d-grid gap-300">
      <GcdsFieldset
        id="boundary-coordinate-editor"
        tabIndex={-1}
        legend="Coordinate entry"
        legendSize="h2"
        hint="Enter decimal degrees. Add at least three complete, distinct pairs in boundary order."
      >
        {coordinates.length === 0 && (
          <GcdsText>No vertices are entered. Add a pair or draw points on the map.</GcdsText>
        )}
        {coordinates.map((point, index) => (
          <div className="d-grid gap-300" key={`boundary-vertex-${index}`}>
            <GcdsHeading tag="h3">Vertex {index + 1}</GcdsHeading>
            <div className="boundary-coordinate-fields d-grid gap-300">
              <GcdsInput
                inputId={`boundary-latitude-${index}`}
                name={`boundary-latitude-${index}`}
                label={`Vertex ${index + 1} latitude`}
                hint="From -90 to 90 decimal degrees."
                type="number"
                min={-90}
                max={90}
                step="any"
                required
                validateOn="submit"
                value={String(point.lat ?? '')}
                onGcdsInput={(event) => updateCoordinate(index, 'lat', event.detail)}
              />
              <GcdsInput
                inputId={`boundary-longitude-${index}`}
                name={`boundary-longitude-${index}`}
                label={`Vertex ${index + 1} longitude`}
                hint="From -180 to 180 decimal degrees."
                type="number"
                min={-180}
                max={180}
                step="any"
                required
                validateOn="submit"
                value={String(point.lng ?? '')}
                onGcdsInput={(event) => updateCoordinate(index, 'lng', event.detail)}
              />
            </div>
            <GcdsButton
              type="button"
              buttonRole="secondary"
              onGcdsClick={() => removeVertex(index)}
            >
              Remove vertex {index + 1}
            </GcdsButton>
          </div>
        ))}
      </GcdsFieldset>
      <div className="d-grid gap-300">
        <GcdsButton type="button" buttonRole="secondary" onGcdsClick={addVertex}>
          Add vertex
        </GcdsButton>
        <GcdsButton
          type="button"
          buttonRole="secondary"
          disabled={coordinates.length === 0}
          onGcdsClick={undoLastVertex}
        >
          Undo last vertex
        </GcdsButton>
        <GcdsButton
          type="button"
          buttonRole="secondary"
          disabled={coordinates.length === 0}
          onGcdsClick={clearBoundary}
        >
          Clear area
        </GcdsButton>
      </div>
      <GcdsText role="status" aria-live="polite">
        {status}
      </GcdsText>
    </section>
  );
}
