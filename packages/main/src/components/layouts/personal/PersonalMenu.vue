<template>
  <v-card>
    <layout-menu :items="menuItems"></layout-menu>
  </v-card>
</template>

<script lang="ts" setup>
import { useElementStore } from '@herodotus/framework';

import { LayoutMenu } from '../common';

defineOptions({ name: 'PersonalMenu', components: { LayoutMenu } });

const store = useElementStore();

const menuItems = computed(() => {
  return store.personalMenus;
});
</script>
