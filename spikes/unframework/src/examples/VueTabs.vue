<script setup lang="ts">
import { ref } from "vue";

import Tabs from "../../generated/vue/Tabs/Tabs.vue";
import { items } from "./tabs-items";

const value = ref<string | undefined>("settings");
</script>

<template>
  <Tabs label="Account" :items="items" data-testid="tabs-basic" />
  <Tabs label="Starts on Security" :items="items" default-value="security" data-testid="tabs-default" />
  <Tabs label="Controlled" :items="items" v-model:value="value" data-testid="tabs-controlled" />
  <output data-testid="tabs-controlled-value">{{ value }}</output>
  <Tabs label="Rich panels" :items="items" data-testid="tabs-slot">
    <template #panel="{ item }"><strong>Rich {{ item.label }}</strong></template>
  </Tabs>
</template>
