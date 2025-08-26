export const saveToLocal = (key: string, value: any) => {
    localStorage.setItem(key, JSON.stringify(value))
}

export const getFromLocal = (key: string) => {
    const value = localStorage.getItem(key)
    return value ? JSON.parse(value) : null
}

export const removeFromLocal = (key: string) => {
    localStorage.removeItem(key)
}