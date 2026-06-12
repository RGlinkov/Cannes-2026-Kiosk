// Maps Vite glob results { '/full/path/Name.png': url } -> { Name: url }
export const simplifyKeys = (obj: Record<string, unknown>): Record<string, string> => {
  return Object.fromEntries(
    Object.entries(obj).map(([key, value]) => [
      key.replace(/^.*\/|\.png$/g, ''),
      value as string
    ])
  )
}
