const STORAGE_KEY = 'eda-pams-pharmacist-memos'

const makeKey = (pharmacistId, unitId, year) => `${pharmacistId}|${unitId}|${year}`

const readMemos = () => {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}')
  } catch {
    return {}
  }
}

export const getPharmacistMemo = (pharmacistId, unitId, year) =>
  String(readMemos()[makeKey(pharmacistId, unitId, year)] || '')

export const savePharmacistMemo = (pharmacistId, unitId, year, content) => {
  const memos = readMemos()
  const key = makeKey(pharmacistId, unitId, year)
  const value = String(content || '').trim()
  if (value) memos[key] = value
  else delete memos[key]
  localStorage.setItem(STORAGE_KEY, JSON.stringify(memos))
}
