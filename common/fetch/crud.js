export async function postData(url, data) {
    try {
        const res = await fetch(url, {
            method: 'POST',
            mode: 'cors',
            cache: 'only-if-cached',
            credentials: 'same-origin',
            headers: {
                'Content-Type' : 'application/json',
                // 'Content-Type': 'application/x-www-form-urlencoded',
            },
            redirect: 'follow',
            referrerPolicy: 'no-referrer',
            body: JSON.stringify(data),
        })
        return res.json()
    } catch(e) {
        console.error(e)
    }
}