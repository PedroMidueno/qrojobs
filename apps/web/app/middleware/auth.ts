export default defineNuxtRouteMiddleware(async to => {
  const auth = useAuth()

  const { data: session } = await auth.useSession(useFetch)

  if (!session.value) {
    return navigateTo({
      path: '/login',
      query: {
        redirect: to.fullPath
      }
    })
  }
})
