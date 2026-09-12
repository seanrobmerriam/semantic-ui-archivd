import { useState } from "react";
import Button from "../../components/Button/Button";
export default function ButtonInteractions() {
  const [clicks, setClicks] = useState(0);
  return (
    <div>
      <Button
        href="/blocked"
        disabled
        data-testid="event-blocked"
        onClick={() => setClicks((c) => c + 1)}
      >
        Disabled callback
      </Button>
      <output aria-label="Clicks">{clicks}</output>
    </div>
  );
}
