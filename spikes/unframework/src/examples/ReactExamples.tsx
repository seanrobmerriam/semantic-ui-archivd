import { useState } from "react";

import Checkbox from "../../generated/react/Checkbox/Checkbox";
import Stack from "../../generated/react/Stack/Stack";

export default function ReactExamples() {
  const [controlled, setControlled] = useState(true);
  const [changes, setChanges] = useState(0);

  return (
    <Stack gap={4} data-testid="stack-root">
      <Stack element="ul" gap={2} data-testid="stack-list">
        <li>One</li>
        <li>Two</li>
        <li>Three</li>
      </Stack>
      <Stack gap={2} className="consumer-gap" data-testid="stack-override">
        <span>Override A</span>
        <span>Override B</span>
      </Stack>
      <form data-testid="form">
        <Checkbox
          label="Accept terms"
          name="terms"
          value="yes"
          required
          data-testid="cb-basic"
          onChange={() => setChanges((count) => count + 1)}
        />
        <Checkbox
          label="Email updates"
          description="At most one email a week."
          error="Choose this to continue."
          data-testid="cb-described"
        />
        <Checkbox label="Dark mode" variant="switch" data-testid="cb-switch" />
        <Checkbox label="Locked option" disabled data-testid="cb-disabled" />
        <Checkbox
          label="Starts checked"
          name="initial"
          checked={controlled}
          onCheckedChange={setControlled}
          data-testid="cb-initial"
        />
        <Checkbox label="Uncontrolled start" checked data-testid="cb-uncontrolled" />
        <Checkbox label="Consumer aria" aria-describedby="consumer-hint" data-testid="cb-passthrough" />
        <button type="reset">Reset</button>
      </form>
      <output data-testid="changes">{changes}</output>
      <output data-testid="controlled">{String(controlled)}</output>
    </Stack>
  );
}
