import prisma from "a/common/prisma/prisma"
import bcrypt from 'bcrypt'
// export const runtime = 'edge'

export async function GET(req) {
    const { searchParams } = new URL(req.url)
    console.log('get request:', searchParams)
    return new Response(JSON.stringify({ name: 'john' }), { status: 401 })
}

export async function POST(req){
    const body = await req.json()
    const hashedPassword = await bcrypt.hash(body.password, 10)

    const user = await prisma.user.create({
        data: {
            name: body.name,
            email:body.email,
            password: hashedPassword
        }
    })
    const { password, ...result } = user
    return new Response(JSON.stringify(result), {status: 200})
}
export async function PUT() {

}
export async function DELETE(){

}
