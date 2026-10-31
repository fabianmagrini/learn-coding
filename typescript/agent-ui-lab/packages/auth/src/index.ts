export type Permission = 'agent:read' | 'agent:execute' | 'action:approve'
export type Principal = { id: string; name: string; permissions: Permission[] }
export const can = (principal: Principal, permission: Permission) =>
  principal.permissions.includes(permission)
