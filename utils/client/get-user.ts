import supabaseBrowserClient from "@/utils/supabase/client";
import useUserStore from "@/stores/user";

async function getUser() {
    const userState = useUserStore.getState()
    if(userState.user?.id) {
        return userState.user.id
    }
    return (await supabaseBrowserClient.auth.getUser()).data.user || null
}

async function getUserId() {
    const userState = useUserStore.getState()
    if(userState.user?.id) {
        return userState.user.id
    }
    return (await supabaseBrowserClient.auth.getUser()).data.user?.id || null
}

export {
    getUser,
    getUserId
}
