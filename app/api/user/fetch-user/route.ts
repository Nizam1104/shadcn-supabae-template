import { NextRequest } from "next/server";


import { getUser } from "@/utils/server/get-user";

import { prisma } from "@/utils/prisma";


export async function GET(req: NextRequest) {
    try {
        const supabaseUser = await getUser()

        // Prisma query to fetch the user
        const user = await prisma.user.findUnique({
            where: {
                id: supabaseUser.id,
                email: supabaseUser.email,
            },
            // You can select specific fields if you don't want to return all
            // select: {
            //     id: true,
            //     email: true,
            //     name: true,
            //     createdAt: true,
            // }
        });

        if (!user) {
            return new Response(JSON.stringify({ error: "User not found in database" }), {
                status: 404,
                headers: { 'Content-Type': 'application/json' },
            });
        }

        return new Response(JSON.stringify(user), {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
        });

    } catch (err) {
        console.error("Error fetching user:", err);
        return new Response(JSON.stringify({ error: "Internal Server Error" }), {
            status: 500,
            headers: { 'Content-Type': 'application/json' },
        });
    }
}
