import { createUser, getUserByEmail } from "@/lib/user";

export async function POST(request: Request) {
    const body = await request.json()
    const { email, password } = body

    try {
        const user = await getUserByEmail(email)

        if (user) {
            return new Response(JSON.stringify({ error: "User already exists" }), { status: 409 })
        }

        const newUser = await createUser(email, password)
        return new Response(JSON.stringify({ id: newUser.id, email: newUser.email }), { status: 201 })
    } catch (error) {
        return new Response(JSON.stringify({ error: "Internal Server Error" }), { status: 500 })
    }
}