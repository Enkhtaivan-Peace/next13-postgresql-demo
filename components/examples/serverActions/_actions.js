
import { revalidatePath } from "next/cache"
import { postData } from "a/common/fetch/crud"
export async function createPost(formData) {
    await postData('/api/post', formData)  
    revalidatePath('/todos')
}