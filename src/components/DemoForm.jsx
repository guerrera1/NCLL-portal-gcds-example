import { GcdsButton, GcdsErrorSummary } from '@gcds-core/components-react';

const validationSelector = 'gcds-input, gcds-date-input, gcds-radios';

export default function DemoForm({
  children,
  onValid,
  onBack,
  backLabel = 'Back',
  continueLabel = 'Continue',
}) {
  async function handleSubmit(event) {
    event.preventDefault();

    const fields = Array.from(event.currentTarget.querySelectorAll(validationSelector));
    const validity = await Promise.all(fields.map((field) => {
      if (field.localName === 'gcds-date-input' && !field.required && !field.value) {
        return true;
      }

      return field.checkValidity();
    }));

    if (validity.some((isValid) => !isValid)) {
      fields.find((field, index) => !validity[index])?.focus();
      return;
    }

    onValid();
  }

  return (
    <form className="d-grid gap-600" noValidate onSubmit={handleSubmit}>
      <GcdsErrorSummary
        heading="Check the information below"
        listen={true}
      />
      <div className="d-grid gap-600">{children}</div>
      <div className="d-grid gap-300">
        <GcdsButton type="submit" buttonRole="primary">{continueLabel}</GcdsButton>
        <GcdsButton type="button" buttonRole="secondary" onGcdsClick={onBack}>
          {backLabel}
        </GcdsButton>
      </div>
    </form>
  );
}
