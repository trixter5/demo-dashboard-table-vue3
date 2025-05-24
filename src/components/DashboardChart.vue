<template>
  <div class="card">
    <div class="header">
      <h3>{{ $t('dashboard') }}</h3>
      <Dropdown
        v-model="selectedMonth"
        :options="monthOptions"
        optionLabel="label"
        optionValue="value"
        placeholder="Select a Month"
        :disabled="isLoading || !!error"
      />
    </div>

    <div class="chart-container">
      <div v-if="isLoading" class="loading-overlay">
        <ProgressSpinner />
      </div>
      <div v-else-if="error" class="error-message">
        <p>Could not load chart data: {{ error }}</p>
      </div>
      <Bar
        v-else-if="filteredSales.length"
        :data="chartData"
        :options="chartOptions"
      />
      <div v-else class="error-message">
        <p>No sales data available for the selected period.</p>
      </div>
    </div>

    <!-- The local dialog has been removed -->
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import {
  Chart as ChartJS,
  Title,
  Tooltip,
  Legend,
  BarElement,
  CategoryScale,
  LinearScale,
  ChartOptions,
} from 'chart.js'
import { Bar } from 'vue-chartjs'
import Dropdown from 'primevue/dropdown'
import ProgressSpinner from 'primevue/progressspinner'
import { useDialogStore } from '@/stores/dialog'

ChartJS.register(Title, Tooltip, Legend, BarElement, CategoryScale, LinearScale)

// --- Component State ---
interface Sale {
  date: Date
  sales: number
  seller: string
}
const salesData = ref<Sale[]>([])
const isLoading = ref(true)
const error = ref<string | null>(null)
const dialogStore = useDialogStore()

// --- Async Data Fetching ---
onMounted(() => {
  const fetchSalesData = async () => {
    isLoading.value = true
    error.value = null
    try {
      await new Promise((resolve) => setTimeout(resolve, 2000))

      const response = await fetch('https://jsonplaceholder.typicode.com/posts')
      if (!response.ok) {
        throw new Error(`API request failed with status ${response.status}`)
      }
      const posts: { id: number; userId: number }[] = await response.json()

      salesData.value = posts.map((post, index) => {
        const date = new Date()
        date.setDate(date.getDate() - (posts.length - index))
        date.setHours(
          Math.floor(Math.random() * 12) + 9,
          Math.floor(Math.random() * 60)
        )
        const sales = Math.floor(Math.random() * (250 - 50 + 1)) + 50
        const seller = `Agent ${post.userId}`
        return { date, sales, seller }
      })

      const availableMonths = new Set(
        salesData.value.map((sale) => sale.date.getMonth())
      )
      const dynamicMonthOptions = Array.from(availableMonths).map(
        (monthIndex) => ({
          label: new Date(0, monthIndex).toLocaleString('default', {
            month: 'long',
          }),
          value: monthIndex,
        })
      )
      dynamicMonthOptions.sort((a, b) => a.value - b.value)
      monthOptions.value = [
        { label: 'All Year', value: -1 },
        ...dynamicMonthOptions,
      ]
    } catch (e: unknown) {
      error.value =
        e instanceof Error ? e.message : 'An unknown error occurred.'
    } finally {
      isLoading.value = false
    }
  }
  fetchSalesData()
})

// --- Month Selection ---
const selectedMonth = ref(-1)
const monthOptions = ref([{ label: 'All Year', value: -1 }])

// --- Chart Logic (Reactive) ---
const filteredSales = computed(() => {
  if (selectedMonth.value === -1) {
    return salesData.value
  }
  return salesData.value.filter(
    (d) => d.date.getMonth() === selectedMonth.value
  )
})

const chartData = computed(() => ({
  labels: filteredSales.value.map((d) => d.date.toLocaleDateString()),
  datasets: [
    {
      label: 'Sales (k ₽)',
      data: filteredSales.value.map((d) => d.sales),
      backgroundColor: '#4F81BD',
      borderColor: '#386191',
      borderWidth: 1,
    },
  ],
}))

const chartOptions = computed<ChartOptions<'bar'>>(() => ({
  responsive: true,
  maintainAspectRatio: false,
  onClick: (event, elements) => {
    if (elements.length > 0) {
      const saleIndex = elements[0].index
      const clickedSale = filteredSales.value[saleIndex]
      const sellerTotal = filteredSales.value
        .filter((s) => s.seller === clickedSale.seller)
        .reduce((acc, s) => acc + s.sales, 0)

      // Open the global dialog via the store
      dialogStore.open({
        title: 'Sale Details',
        seller: clickedSale.seller,
        date: clickedSale.date.toLocaleDateString(),
        time: clickedSale.date.toLocaleTimeString(),
        amount: clickedSale.sales,
        totalSales: Math.round(sellerTotal),
      })
    }
  },
  onHover: (event, chartElement) => {
    const target = event.native?.target as HTMLElement
    if (target) {
      target.style.cursor = chartElement[0] ? 'pointer' : 'default'
    }
  },
  plugins: {
    legend: { position: 'top' as const },
  },
  scales: {
    y: { beginAtZero: true },
  },
}))
</script>

<style scoped>
.card {
  margin-bottom: 2rem;
}
.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
}
.chart-container {
  position: relative;
  min-height: 400px;
}
.loading-overlay,
.error-message {
  display: flex;
  justify-content: center;
  align-items: center;
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(255, 255, 255, 0.7);
  z-index: 10;
}
.error-message {
  color: var(--p-alert-text-color);
}
</style>
