
export interface PaginaLegal {
  readonly nombre: string
  readonly destino: string
}

export const PAGINAS_LEGALES: readonly PaginaLegal[] = [
  { nombre: 'Aviso legal', destino: '/LunapataVistaPrevia/legal.html' },
  { nombre: 'Política de cookies', destino: '/LunapataVistaPrevia/legal.html' },
  { nombre: 'Personalizar cookies', destino: '/LunapataVistaPrevia/legal.html' },
] as const satisfies readonly PaginaLegal[]
