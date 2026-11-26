import { useAuthStore } from '~/stores/auth'

export default defineNuxtRouteMiddleware((to) => {

  if (import.meta.server) return

  const auth = useAuthStore()
  auth.restore()

  const publicRoutes = ['/', '/login-magic', '/confirmar', '/evento', '/album', '/scanner-public']
  const isPublic = publicRoutes.some((r) => to.path === r || to.path.startsWith(r + '/'))

  if (!isPublic && !auth.isAuthenticated) {
    return navigateTo('/login-magic')
  }

  if (auth.isAuthenticated && auth.user?.role === 'SUPPLIER' && !to.path.startsWith('/proveedor')) {
    return navigateTo('/proveedor')
  }

  if (auth.isAuthenticated && to.path === '/login-magic') {
    const redirectMap: Record<string, string> = {
      ADMIN: '/dashboard',
      ENCARGADO: '/dashboard',
      ORGANIZER: '/dashboard',
      SCANNER: '/dashboard/qr',
      SCREEN: '/pantalla',
      SUPPLIER: '/proveedor',
    }
    return navigateTo(redirectMap[auth.user?.role ?? ''] ?? '/dashboard')
  }
})
