<template>
  <v-list
    v-model:activated="activated"
    v-model:opened="opened"
    :lines="false"
    :items="items"
    density="comfortable"
    active-strategy="single-leaf"
    open-strategy="multiple"
    select-strategy="classic"
    activatable
    item-props
    return-object
    border
    mandatory
    slim
    nav
    active-class="active_item_border"
    class="pa-0"
  >
    <template #header="{ props: { activatedIcon, unactivatedIcon, ...originalProps } }">
      <v-list-item v-bind="originalProps" class="rounded-e-xl" prepend-icon="aa">
        <template #prepend="{ isOpen }">
          <v-icon :icon="isOpen ? activatedIcon : unactivatedIcon"></v-icon>
        </template>
      </v-list-item>
    </template>
    <template #item="{ props: { activatedIcon, unactivatedIcon, ...originalProps } }">
      <v-list-item v-bind="originalProps" class="rounded-e-xl rounded-s-0">
        <template #prepend="{ isActive }">
          <v-icon :icon="isActive ? activatedIcon : unactivatedIcon"></v-icon>
        </template>
      </v-list-item>
    </template>

    <template #subheader="{ props: subheaderProps }">
      <slot name="subheader" v-bind="{ subheaderProps }" />

      <v-list-subheader v-if="!$slots.subheader" class="text-high-emphasis text-uppercase font-weight-black">
        {{ subheaderProps.title }}
      </v-list-subheader>
    </template>
  </v-list>
</template>

<script setup lang="ts">
import type { MenuItem } from '@herodotus/framework';

defineOptions({ name: 'LayoutMenu' });

interface Props {
  items: MenuItem[];
}

defineProps<Props>();

const opened = ref([]);
const activated = ref([]);
</script>

<style lang="scss" scoped>
.active_item_border {
  box-shadow: inset 4px 0 0 0 currentColor;
}
</style>
