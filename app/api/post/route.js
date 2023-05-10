export const runtime = 'edge'
export async function GET(req) {
    const { searchParams } = new URL(req.url)
    console.log('get request:', searchParams)
    return new Response(JSON.stringify({ title: 'lorem ipsum' }), { status: 200 })
}
export async function POST(req){
    console.log(req.body)
    return Response('ok', {status: 200})
}
export async function PUT() {

}
export async function DELETE(){

}
