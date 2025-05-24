<template>
  <div class="card">
    <h3>{{ $t('table') }}</h3>
    <div class="search-container">
      <span class="p-input-icon-left">
        <i class="pi pi-search" />
        <InputText
          v-model="searchQuery"
          placeholder="Search by name or email"
        />
      </span>
    </div>
    <DataTable
      :value="visibleRows"
      :paginator="true"
      :rows="rows"
      :totalRecords="totalFilteredRecords"
      paginatorTemplate="FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink"
      lazy
      @sort="onSort"
      v-model:first="first"
      selectionMode="single"
      @row-click="onRowClick"
      class="p-datatable-clickable-rows"
    >
      <Column field="id" header="ID" sortable></Column>
      <Column field="name" header="Name" sortable></Column>
      <Column field="email" header="Email" sortable></Column>
    </DataTable>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { useRouter } from 'vue-router'
import InputText from 'primevue/inputtext'
import DataTable from 'primevue/datatable'
import Column from 'primevue/column'
import type {
  DataTableSortEvent,
  DataTableRowClickEvent,
} from 'primevue/datatable'

interface Row {
  id: number
  name: string
  email: string
}

const mockData: Row[] = Array.from({ length: 10000 }, (_, i) => ({
  id: i + 1,
  name: `User ${i + 1}`,
  email: `user${i + 1}@example.com`,
}))

const router = useRouter()
const first = ref(0)
const rows = ref(50)
const sortField = ref('id')
const sortOrder = ref(1)
const searchQuery = ref('')

watch(searchQuery, () => {
  first.value = 0 // Reset paginator to first page on search
})

const onSort = (event: DataTableSortEvent) => {
  sortField.value = event.sortField as string
  sortOrder.value = event.sortOrder || 1
  first.value = 0 // Go to first page when sorting changes
}

const onRowClick = (event: DataTableRowClickEvent) => {
  router.push(`/user/${event.data.id}`)
}

const filteredData = computed(() => {
  if (!searchQuery.value) {
    return mockData
  }
  const lowerCaseQuery = searchQuery.value.toLowerCase()
  return mockData.filter(
    (row) =>
      row.name.toLowerCase().includes(lowerCaseQuery) ||
      row.email.toLowerCase().includes(lowerCaseQuery)
  )
})

const totalFilteredRecords = computed(() => filteredData.value.length)

const visibleRows = computed(() => {
  const data = [...filteredData.value]

  // Sort the data
  data.sort((data1, data2) => {
    const value1 = data1[sortField.value as keyof Row]
    const value2 = data2[sortField.value as keyof Row]
    let result = 0

    if (value1 < value2) {
      result = -1
    } else if (value1 > value2) {
      result = 1
    }

    return result * sortOrder.value
  })

  // Return the paginated slice
  return data.slice(first.value, first.value + rows.value)
})
</script>

<style scoped>
.card {
  margin-bottom: 2rem;
}
.search-container .p-input-icon-left {
  margin-bottom: 1rem;
  display: flex;
  align-items: center;
}

:deep(.search-container .pi) {
  margin-right: 10px;
}

:deep(.p-datatable-clickable-rows .p-datatable-tbody > tr) {
  cursor: pointer;
}
</style>
