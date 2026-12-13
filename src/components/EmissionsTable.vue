<script setup>
import { useI18n } from '../composables/useI18n.js'
import { formatEmissions, getCountryName } from '../utils/format.js'

const props = defineProps({
  rows: {
    type: Array,
    required: true,
  },
  sortState: {
    type: Object,
    required: true,
  },
  reportingYear: {
    type: Number,
    required: true,
  },
})

const emit = defineEmits(['sort'])
const { t, locale } = useI18n()

const columns = [
  { key: 'company', labelKey: 'table.company', cellClass: '' },
  { key: 'country', labelKey: 'table.country', cellClass: '' },
  // Auf sehr schmalen Bildschirmen wird die Branche unter dem Namen angezeigt,
  // damit die Emissionsspalte ohne seitliches Scrollen sichtbar bleibt.
  { key: 'sector', labelKey: 'table.sector', cellClass: 'd-none d-sm-table-cell' },
  { key: 'emissions', labelKey: 'table.emissions', cellClass: 'text-end' },
]

// aria-sort wird nur an der aktuell sortierten Spalte gesetzt.
function ariaSort(key) {
  if (props.sortState.key !== key) {
    return undefined
  }
  return props.sortState.direction === 'asc' ? 'ascending' : 'descending'
}

function sortIndicator(key) {
  if (props.sortState.key !== key) {
    return '↕'
  }
  return props.sortState.direction === 'asc' ? '▲' : '▼'
}
</script>

<template>
  <div class="table-responsive emissions-table-wrapper">
    <table class="table table-striped table-hover align-middle emissions-table">
      <caption>{{ t('table.caption', { year: reportingYear }) }}</caption>
      <thead>
        <tr>
          <th
            v-for="column in columns"
            :key="column.key"
            scope="col"
            :class="column.cellClass"
            :aria-sort="ariaSort(column.key)"
          >
            <button
              type="button"
              class="sort-button"
              :data-sort-key="column.key"
              :aria-label="t('table.sortBy', { column: t(column.labelKey) })"
              @click="emit('sort', column.key)"
            >
              <span>{{ t(column.labelKey) }}</span>
              <span
                class="sort-indicator"
                aria-hidden="true"
              >{{ sortIndicator(column.key) }}</span>
            </button>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr
          v-for="row in rows"
          :key="row.id"
        >
          <!-- <bdi> isoliert die Schreibrichtung des Namens, damit z. B. lateinische
               Namen mit Satzzeichen auch in arabischer Umgebung korrekt erscheinen. -->
          <td>
            <bdi class="company-name">{{ row.company }}</bdi>
            <span class="sector-inline d-sm-none">{{ t(`sectors.${row.sector}`) }}</span>
          </td>
          <td>{{ getCountryName(row.countryCode, locale) }}</td>
          <td class="d-none d-sm-table-cell">
            {{ t(`sectors.${row.sector}`) }}
          </td>
          <td class="text-end numeric-cell">
            {{ formatEmissions(row.emissionsMt, locale) }}
          </td>
        </tr>
        <tr v-if="rows.length === 0">
          <td
            :colspan="columns.length"
            class="text-center py-4"
          >
            {{ t('table.empty') }}
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
