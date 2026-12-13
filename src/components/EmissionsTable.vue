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
  { key: 'company', labelKey: 'table.company', numeric: false },
  { key: 'country', labelKey: 'table.country', numeric: false },
  { key: 'sector', labelKey: 'table.sector', numeric: false },
  { key: 'emissions', labelKey: 'table.emissions', numeric: true },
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
            :class="{ 'text-end': column.numeric }"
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
          <td><bdi>{{ row.company }}</bdi></td>
          <td>{{ getCountryName(row.countryCode, locale) }}</td>
          <td>{{ t(`sectors.${row.sector}`) }}</td>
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
