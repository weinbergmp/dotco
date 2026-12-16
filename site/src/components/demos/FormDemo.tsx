import * as React from 'react';
import { Input } from '@ds/components/Input';
import { Checkbox } from '@ds/components/Checkbox';
import { Switch } from '@ds/components/Switch';

export function InputDemo() {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '1.5rem' }}>
      <Input
        label="Email address"
        placeholder="you@example.com"
        type="email"
        description="We'll never share your email."
      />
      <Input
        label="Full name"
        placeholder="Matt Weinberg"
        type="text"
      />
      <Input
        label="Password"
        placeholder="Min. 8 characters"
        type="password"
        error="Password must be at least 8 characters."
      />
      <Input
        label="Username"
        placeholder="@handle"
        type="text"
        disabled
      />
    </div>
  );
}

export function CheckboxDemo() {
  const [checked, setChecked] = React.useState(false);
  const [indeterminate, setIndeterminate] = React.useState(false);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
      <Checkbox label="Unchecked" checked={false} onCheckedChange={() => {}} />
      <Checkbox label="Checked" checked={true} onCheckedChange={() => {}} />
      <Checkbox label="Indeterminate" indeterminate={true} checked={false} onCheckedChange={() => {}} />
      <Checkbox label="Disabled" checked={false} disabled onCheckedChange={() => {}} />
      <Checkbox label="Interactive" checked={checked} onCheckedChange={setChecked} />
    </div>
  );
}

export function SwitchDemo() {
  const [on, setOn] = React.useState(false);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
      <Switch label="Off (default)" defaultChecked={false} />
      <Switch label="On (default)" defaultChecked={true} />
      <Switch label="Disabled" defaultChecked={false} disabled />
      <Switch
        label={`Interactive: ${on ? 'On' : 'Off'}`}
        checked={on}
        onCheckedChange={setOn}
      />
    </div>
  );
}
