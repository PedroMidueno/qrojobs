<script setup lang="ts">
const auth = useAuth()

const { data: session } = await auth.useSession(useFetch)

watch(session, () => {
  console.log('session =>', session.value)
}, { immediate: true })
</script>

<template>
  <p>Authenticated.</p>
</template>
