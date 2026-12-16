import * as React from 'react';
import { Button } from '@ds/components/Button';

export function ButtonDemo() {
  return (
    <div>
      <div className="demo-col">
        <p className="demo-label">Primary</p>
        <div className="demo-row">
          <Button variant="primary" size="sm">Small</Button>
          <Button variant="primary" size="md">Medium</Button>
          <Button variant="primary" size="lg">Large</Button>
          <Button variant="primary" size="md" disabled>Disabled</Button>
        </div>

        <p className="demo-label" style={{ marginTop: '1rem' }}>Secondary</p>
        <div className="demo-row">
          <Button variant="secondary" size="sm">Small</Button>
          <Button variant="secondary" size="md">Medium</Button>
          <Button variant="secondary" size="lg">Large</Button>
          <Button variant="secondary" size="md" disabled>Disabled</Button>
        </div>

        <p className="demo-label" style={{ marginTop: '1rem' }}>Tertiary</p>
        <div className="demo-row">
          <Button variant="tertiary" size="sm">Learn more</Button>
          <Button variant="tertiary" size="md">View details</Button>
          <Button variant="tertiary" size="lg">Explore</Button>
          <Button variant="tertiary" size="md" disabled>Disabled</Button>
        </div>
      </div>
    </div>
  );
}
