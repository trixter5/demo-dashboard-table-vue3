<template>
  <div class="profile-container">
    <Card v-if="user">
      <template #title>User Profile</template>
      <template #content>
        <p><strong>ID:</strong> {{ user.id }}</p>
        <p><strong>Name:</strong> {{ user.name }}</p>
        <p><strong>Email:</strong> {{ user.email }}</p>
        <p>
          <strong>Description:</strong> This is a test description for the user
          profile page. More details about the user could be displayed here.
        </p>
      </template>
      <template #footer>
        <router-link to="/table">
          <Button label="Back to Table" icon="pi pi-arrow-left" />
        </router-link>
      </template>
    </Card>
    <Card v-else>
      <template #title>User Not Found</template>
      <template #content>
        <p>The user you are looking for could not be found.</p>
      </template>
      <template #footer>
        <router-link to="/table">
          <Button label="Back to Table" icon="pi pi-arrow-left" />
        </router-link>
      </template>
    </Card>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import Card from 'primevue/card'
import Button from 'primevue/button'

interface User {
  id: number
  name: string
  email: string
}

const route = useRoute()
const user = ref<User | null>(null)

// In a real app, you would fetch this from an API
// For this demo, we'll recreate the user data based on the ID
onMounted(() => {
  const userId = Number(route.params.id)
  if (userId) {
    user.value = {
      id: userId,
      name: `User ${userId}`,
      email: `user${userId}@example.com`,
    }
  }
})
</script>

<style scoped>
.profile-container {
  padding: 2rem;
}
</style>
