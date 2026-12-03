<script setup lang="ts">
const auth = useAuth()

const config = useRuntimeConfig()

const form = reactive({
  email: '',
  password: ''
})

const errorMessage = ref('')

async function loginWithGoogle() {
  await auth.signIn.social({
    provider: 'google',
    callbackURL: `${config.public.appUrl}/auth/complete`,
    newUserCallbackURL: `${config.public.appUrl}/auth/complete`,
    errorCallbackURL: `${config.public.appUrl}/login?error=google`
  })
}

async function login() {
  errorMessage.value = ''

  const { error } = await auth.signIn.email({
    email: form.email,
    password: form.password
  })

  if (error) {
    errorMessage.value = error.message ?? 'Error'
    return
  }

  await navigateTo('/auth/complete')
}
</script>

<template>
  <form @submit.prevent="login">
    <input
      v-model="form.email"
      type="email"
      placeholder="Email"
    />

    <input
      v-model="form.password"
      type="password"
      placeholder="Password"
    />

    <button type="submit">
      Login
    </button>

    <p v-if="errorMessage">
      {{ errorMessage }}
    </p>

    <button type="button" @click="loginWithGoogle">
      Login with google
    </button>
  </form>
</template>
