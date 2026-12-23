import { GcdsHeading, GcdsText } from '@gcds-core/components-react';

export default function PageIntro({ title, description }) {
  return (
    <header>
      <GcdsHeading tag="h1">{title}</GcdsHeading>
      {description && <GcdsText>{description}</GcdsText>}
    </header>
  );
}
