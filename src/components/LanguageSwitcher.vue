<script setup>
import { LOCALE_OPTIONS } from '../i18n/index.js'
import { useI18n } from '../composables/useI18n.js'

const { locale, t, setLocale } = useI18n()

function onChange(event) {
  // setLocale akzeptiert nur unterstützte Sprachcodes (Allowlist).
  // Ein manipulierter Wert wird verworfen und die Auswahl zurückgesetzt.
  const accepted = setLocale(event.target.value)
  if (!accepted) {
    event.target.value = locale.value
  }
}
</script>

<template>
  <div class="language-switcher">
    <label
      for="language-select"
      class="form-label mb-0"
    >{{ t('nav.language') }}</label>
    <select
      id="language-select"
      class="form-select form-select-sm"
      :value="locale"
      @change="onChange"
    >
      <option
        v-for="option in LOCALE_OPTIONS"
        :key="option.code"
        :value="option.code"
        :lang="option.code"
      >
        {{ option.label }}
      </option>
    </select>
  </div>
</template>
