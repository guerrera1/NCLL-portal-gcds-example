import {
  GcdsButton,
  GcdsHeading,
  GcdsInput,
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
    ? 'Add coordinate pairs or draw vertices on the map.'
    : `${completeCount} of ${coordinates.length} coordinate pairs are complete and within range.`;

  return (
    <section
      className="boundary-coordinate-editor d-grid gap-400"
      id="boundary-coordinate-editor"
      tabIndex="-1"
      aria-labelledby="boundary-coordinates-heading"
    >
      <div>
        <GcdsHeading tag="h2" id="boundary-coordinates-heading">Coordinate entry</GcdsHeading>
        <p>
          Enter at least three distinct vertices in order. Use decimal degrees for latitude and
          longitude. These points are illustrative and are not submitted.
        </p>
      </div>
      {coordinates.length === 0 && (
        <p>No vertices entered. Add a coordinate pair or draw points on the map.</p>
      )}
      <div className="boundary-coordinate-list">
        {coordinates.map((point, index) => (
          <div className="boundary-coordinate-row d-grid gap-300" key={`boundary-vertex-${index}`}>
            <GcdsHeading tag="h3">Vertex {index + 1}</GcdsHeading>
            <div className="boundary-coordinate-fields d-grid gap-300">
              <GcdsInput
                inputId={`boundary-latitude-${index}`}
                name={`boundary-latitude-${index}`}
                label={`Vertex ${index + 1} latitude`}
                hint="Decimal degrees, from -90 to 90."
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
                hint="Decimal degrees, from -180 to 180."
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
      </div>
      <div className="form-actions d-flex flex-wrap gap-300">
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
      <p className="boundary-coordinate-status" role="status" aria-live="polite">{status}</p>
    </section>
  );
}
