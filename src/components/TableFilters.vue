<script setup>
import { computed } from 'vue'
import { MAX_SEARCH_LENGTH } from '../utils/validation.js'
import { useI18n } from '../composables/useI18n.js'

const props = defineProps({
  countryOptions: {
    type: Array,
    required: true,
  },
  // Fehlerschlüssel aus der Validierung (null = gültig)
  companyError: {
    type: String,
    default: null,
  },
})

const company = defineModel('company', { type: String, default: '' })
const country = defineModel('country', { type: String, default: '' })
const emit = defineEmits(['reset'])

const { t } = useI18n()
const hasError = computed(() => props.companyError !== null)
</script>

<template>
  <form
    class="table-filters"
    role="search"
    novalidate
    @submit.prevent
  >
    <h3 class="visually-hidden">
      {{ t('filters.heading') }}
    </h3>
    <div class="row g-3 align-items-start">
      <div class="col-12 col-md-5">
        <label
          for="company-filter"
          class="form-label"
        >{{ t('filters.company') }}</label>
        <!-- Sobald etwas eingegeben ist, gilt dir="auto": Die Eingabe erscheint in
             ihrer eigenen Schreibrichtung. Leer erbt das Feld die Richtung der Seite. -->
        <input
          id="company-filter"
          v-model="company"
          type="search"
          :dir="company ? 'auto' : undefined"
          class="form-control"
          :class="{ 'is-invalid': hasError }"
          :maxlength="MAX_SEARCH_LENGTH"
          :placeholder="t('filters.companyPlaceholder')"
          :aria-invalid="hasError ? 'true' : 'false'"
          aria-describedby="company-filter-help company-filter-error"
          autocomplete="off"
          spellcheck="false"
        >
        <div
          id="company-filter-help"
          class="form-text"
        >
          {{ t('filters.companyHelp', { max: MAX_SEARCH_LENGTH }) }}
        </div>
        <div
          id="company-filter-error"
          class="invalid-feedback"
          role="alert"
        >
          <template v-if="hasError">
            {{ t(`filters.errors.${companyError}`, { max: MAX_SEARCH_LENGTH }) }}
          </template>
        </div>
      </div>

      <div class="col-12 col-sm-7 col-md-4">
        <label
          for="country-filter"
          class="form-label"
        >{{ t('filters.country') }}</label>
        <select
          id="country-filter"
          v-model="country"
          class="form-select"
        >
          <option value="">
            {{ t('filters.allCountries') }}
          </option>
          <option
            v-for="option in countryOptions"
            :key="option.code"
            :value="option.code"
          >
            {{ option.name }}
          </option>
        </select>
      </div>

      <div class="col-12 col-sm-5 col-md-3 filter-reset-column">
        <button
          type="button"
          class="btn btn-outline-secondary w-100"
          @click="emit('reset')"
        >
          {{ t('filters.reset') }}
        </button>
      </div>
    </div>
  </form>
</template>
