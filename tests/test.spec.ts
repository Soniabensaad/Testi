import { test, expect } from '@playwright/test';
import { validateHeaderValue } from 'http';

test ('GET', async ({request}) =>
{
    const response = await request.get('https://jsonplaceholder.typicode.com/')
    expect(response.status()).toBe(200)
    const data = await response.json(); // convert response to JSON
    console.log(data);

    

})
