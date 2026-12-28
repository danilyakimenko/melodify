export const formatWebsite = (website: string) => {
  return website.replace(/^https?:\/\//, '').replace(/\/$/, '')
}