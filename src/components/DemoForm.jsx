import { useState } from 'react';
import { GcdsAlert, GcdsButton } from '@gcds-core/components-react';

export default function DemoForm({ children, onValid, onBack, backLabel = 'Back to dashboard', continueLabel = 'Continue' }) {
  const [hasErrors, setHasErrors] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();

    const fields = Array.from(
      event.currentTarget.querySelectorAll('gcds-input, gcds-select, gcds-date-input'),
    );
    const validity = await Promise.all(fields.map((field) => field.checkValidity()));

    if (validity.every(Boolean)) {
      setHasErrors(false);
      onValid();
      return;
    }

    setHasErrors(true);
    fields.find((field, index) => !validity[index])?.focus();
  }

  return (
    <form className="page-stack d-grid gap-600" noValidate onSubmit={handleSubmit}>
      {hasErrors && (
        <GcdsAlert alertRole="danger" heading="Check the highlighted fields">
          Complete each required field with fictional demo information before continuing.
        </GcdsAlert>
      )}
      <div className="field-stack d-grid gap-400">{children}</div>
      <div className="form-actions d-flex flex-wrap align-items-center gap-300">
        <GcdsButton type="submit" buttonRole="primary">{continueLabel}</GcdsButton>
        <GcdsButton
          type="button"
          buttonRole="secondary"
          onGcdsClick={onBack}
        >
          {backLabel}
        </GcdsButton>
      </div>
    </form>
  );
}
