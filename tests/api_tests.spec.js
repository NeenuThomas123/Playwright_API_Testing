import {test, expect} from '@playwright/test';
test('API GET request', async({request}) => {
    const response = await request.get('https://jsonplaceholder.typicode.com/posts')
    expect(response.status()).toBe(200)
    const text = await response.text()
    expect(text).toContain('1')
    console.log(await response.json())
})

test('API POST request', async({request}) => {
     const response = await request.post('https://jsonplaceholder.typicode.com/posts',{
    data:{ "title": "lorem ipsum",
           "body": "lorem ipsum3455",
    }
     })

    expect(response.status()).toBe(201)
    const text = await response.text()
    expect(text).toContain('lorem ipsum')
    console.log(await response.json())

})
test('API PUT request', async({request}) => {
     const response = await request.put('https://jsonplaceholder.typicode.com/posts/1',{
    data:{ "title": "lorem ipsum",
           "body": "lorem ipsum3455",
    }
     })

    expect(response.status()).toBe(200)
    const text = await response.text()
    expect(text).toContain('lorem ipsum')
    console.log(await response.json())

})
test('API DELETE request', async({request}) => {
     const response = await request.delete('https://jsonplaceholder.typicode.com/posts/1')
     expect(response.status()).toBe(200)


})
