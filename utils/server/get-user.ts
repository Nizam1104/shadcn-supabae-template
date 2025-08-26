import { supabaseServerClient } from "../supabase/server";

const getUserId = async function() {
    const supabase = await supabaseServerClient()

    const {
        data: { user: supabaseUser },
      } = await supabase.auth.getUser()

    if(!supabaseUser?.id) {
        throw new Error('User not found')
    }

    return supabaseUser.id
}


const getUser = async function() {
    const supabase = await supabaseServerClient()

    const {
        data: { user: supabaseUser },
      } = await supabase.auth.getUser()

    if(!supabaseUser?.id) {
        throw new Error('User not found')
    }

    return supabaseUser
}



export {
    getUserId,
    getUser
}
