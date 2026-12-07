<script setup lang="ts">
import { ref } from "vue";

import Checkbox from "../../generated/vue/Checkbox/Checkbox.vue";
import Stack from "../../generated/vue/Stack/Stack.vue";

const controlled = ref(true);
const changes = ref(0);
</script>

<template>
  <Stack :gap="4" data-testid="stack-root">
    <Stack element="ul" :gap="2" data-testid="stack-list">
      <li>One</li>
      <li>Two</li>
      <li>Three</li>
    </Stack>
    <Stack :gap="2" class="consumer-gap" data-testid="stack-override">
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
        @change="changes++"
      />
      <Checkbox
        label="Email updates"
        description="At most one email a week."
        error="Choose this to continue."
        data-testid="cb-described"
      />
      <Checkbox label="Dark mode" variant="switch" data-testid="cb-switch" />
      <Checkbox label="Locked option" disabled data-testid="cb-disabled" />
      <Checkbox v-model:checked="controlled" label="Starts checked" name="initial" data-testid="cb-initial" />
      <Checkbox label="Uncontrolled start" :checked="true" data-testid="cb-uncontrolled" />
      <Checkbox label="Consumer aria" aria-describedby="consumer-hint" data-testid="cb-passthrough" />
      <button type="reset">Reset</button>
    </form>
    <output data-testid="changes">{{ changes }}</output>
    <output data-testid="controlled">{{ String(controlled) }}</output>
  </Stack>
</template>
