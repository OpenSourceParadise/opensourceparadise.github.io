/** Path to a file in the public folder that works wherever the site is hosted. */
export const asset = (path: string) => `${import.meta.env.BASE_URL}${path}`
