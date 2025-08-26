import useUserStore from "@/stores/user";
export default async function init() {
    const response = await fetch('/api/user/fetch-user', {
        method: "GET"
    })
    const userData = await response.json()
    const { setUser } = useUserStore.getState()
    setUser(userData)
}
