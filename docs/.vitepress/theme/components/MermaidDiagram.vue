<script setup lang="ts">
import { useData } from "vitepress";
import { onMounted, ref, useId, watch } from "vue";

const props = defineProps<{
  /** URI-encoded Mermaid source, set by docs/.vitepress/mermaid.ts */
  code: string;
}>();

const { isDark } = useData();
const id = `mermaid-${useId()}`;
const svg = ref("");
const error = ref("");
let latestRender = 0;

async function render() {
  const current = ++latestRender;

  try {
    // Loaded on demand: Mermaid is large and only runs in the browser
    const { default: mermaid } = await import("mermaid");

    mermaid.initialize({
      startOnLoad: false,
      suppressErrorRendering: true,
      theme: isDark.value ? "dark" : "default",
    });

    const result = await mermaid.render(id, decodeURIComponent(props.code));

    // Ignore this result if the theme or code changed while it was rendering
    if (current === latestRender) {
      svg.value = result.svg;
      error.value = "";
    }
  } catch (err) {
    if (current === latestRender) {
      svg.value = "";
      error.value = err instanceof Error ? err.message : String(err);
    }
  }
}

onMounted(render);
watch([isDark, () => props.code], render);
</script>

<template>
  <div v-if="error" class="custom-block danger">
    <p class="custom-block-title">Mermaid diagram error</p>

    <pre>{{ error }}</pre>
  </div>

  <div v-else class="mermaid-diagram" v-html="svg" />
</template>

<style scoped>
.mermaid-diagram {
  margin: 16px 0;
  overflow-x: auto;
  text-align: center;
}

.mermaid-diagram :deep(svg) {
  display: inline-block;
}
</style>
