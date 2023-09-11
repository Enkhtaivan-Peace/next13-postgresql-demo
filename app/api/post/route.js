import prisma from "a/common/prisma/prisma"

export const runtime = 'edge'
export async function GET(req) {
    const { searchParams } = new URL(req.url)
    console.log('get request:', searchParams)
    return new Response(JSON.stringify({ title: 'lorem ipsum' }), { status: 200 })
}
export async function POST(req, res) {
    console.log(req.body)
    
    const post = await prisma.post.create({
        data: req.body
    })
    if(!post) {
        return new Response({ status: 500, statusText: 'амжилтгүй' })
    }
    return new Response(post, {status: 200})
}
export async function PUT() {

}
export async function DELETE(){

}
