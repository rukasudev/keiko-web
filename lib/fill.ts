export const fill = (text: string, values: Record<string, string | number>) =>
  Object.entries(values).reduce(
    (result, [key, value]) => result.split(`$${key}`).join(String(value)),
    text,
  )
