<script setup>
import { computed, ref } from 'vue'
import PageLayout from '../components/PageLayout.vue'
import ContentSection from '../components/ContentSection.vue'
import TableFilters from '../components/TableFilters.vue'
import EmissionsTable from '../components/EmissionsTable.vue'
import emissionsData from '../data/emissions.json'
import { useI18n } from '../composables/useI18n.js'
import { filterEmissions } from '../utils/filter.js'
import { nextSortState, sortEmissions } from '../utils/sort.js'
import { isAllowedValue, validateSearchInput } from '../utils/validation.js'
import { formatNumber, getCountryName } from '../utils/format.js'

const { t, locale } = useI18n()

const records = emissionsData.records
const reportingYear = emissionsData.reportingYear
const countryCodes = [...new Set(records.map((record) => record.countryCode))]

const sections = [
  { id: 'overview', labelKey: 'emissions.nav.overview' },
  { id: 'data-table', labelKey: 'emissions.nav.table' },
  { id: 'notes', labelKey: 'emissions.nav.notes' },
]

// Rohwerte der Eingabefelder
const companyInput = ref('')
const countryInput = ref('')
const sortState = ref({ key: 'emissions', direction: 'desc' })

// Jede Eingabe wird geprüft, bevor sie verwendet wird.
const companyValidation = computed(() => validateSearchInput(companyInput.value))
const activeCountry = computed(() =>
  isAllowedValue(countryInput.value, ['', ...countryCodes]) ? countryInput.value : '',
)

const countryOptions = computed(() => {
  const collator = new Intl.Collator(locale.value)
  return countryCodes
    .map((code) => ({ code, name: getCountryName(code, locale.value) }))
    .sort((a, b) => collator.compare(a.name, b.name))
})

const visibleRows = computed(() => {
  const companyQuery = companyValidation.value.valid ? companyValidation.value.value : ''
  const filtered = filterEmissions(
    records,
    { companyQuery, countryCode: activeCountry.value },
    locale.value,
  )
  return sortEmissions(filtered, sortState.value, {
    locale: locale.value,
    getCountryName: (code) => getCountryName(code, locale.value),
    getSectorLabel: (sector) => t(`sectors.${sector}`),
  })
})

const overviewParams = computed(() => ({
  companies: formatNumber(records.length, locale.value),
  countries: formatNumber(countryCodes.length, locale.value),
  year: reportingYear,
}))

const resultSummary = computed(() =>
  t('table.results', {
    shown: formatNumber(visibleRows.value.length, locale.value),
    total: formatNumber(records.length, locale.value),
  }),
)

function changeSort(key) {
  sortState.value = nextSortState(sortState.value, key)
}

function resetFilters() {
  companyInput.value = ''
  countryInput.value = ''
}
</script>

<template>
  <PageLayout :sections="sections">
    <h1 class="page-title">
      {{ t('emissions.title') }}
    </h1>

    <ContentSection
      id="overview"
      content-key="emissions.overview"
      :params="overviewParams"
    />

    <section
      id="data-table"
      class="content-section"
      tabindex="-1"
      aria-labelledby="data-table-heading"
    >
      <h2 id="data-table-heading">
        {{ t('emissions.tableHeading') }}
      </h2>
      <TableFilters
        v-model:company="companyInput"
        v-model:country="countryInput"
        :country-options="countryOptions"
        :company-error="companyValidation.error"
        @reset="resetFilters"
      />
      <p
        class="result-summary"
        role="status"
        aria-live="polite"
      >
        {{ resultSummary }}
      </p>
      <EmissionsTable
        :rows="visibleRows"
        :sort-state="sortState"
        :reporting-year="reportingYear"
        @sort="changeSort"
      />
    </section>

    <ContentSection
      id="notes"
      content-key="emissions.notes"
    />
  </PageLayout>
</template>
