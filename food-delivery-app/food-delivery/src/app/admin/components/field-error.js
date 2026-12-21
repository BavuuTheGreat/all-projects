export function FieldError({ children }) {
  if (!children) return null

  return <p className="text-sm text-destructive">{children}</p>
}
