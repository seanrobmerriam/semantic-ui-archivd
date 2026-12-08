import { useState } from "react";

import Tabs from "../../generated/react/Tabs/Tabs";
import { items } from "./tabs-items";

export default function ReactTabs() {
  const [value, setValue] = useState<string | undefined>("settings");

  return (
    <>
      <Tabs label="Account" items={items} data-testid="tabs-basic" />
      <Tabs label="Starts on Security" items={items} defaultValue="security" data-testid="tabs-default" />
      <Tabs
        label="Controlled"
        items={items}
        value={value}
        onValueChange={setValue}
        data-testid="tabs-controlled"
      />
      <output data-testid="tabs-controlled-value">{value}</output>
      <Tabs
        label="Rich panels"
        items={items}
        renderPanel={({ item }) => <strong>Rich {item.label}</strong>}
        data-testid="tabs-slot"
      />
    </>
  );
}
