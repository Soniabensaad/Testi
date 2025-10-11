import { test, expect, request } from '@playwright/test';
const BaseURL = 'https://api.restful-api.dev/objects'

test('GET API', async ({ request }) => {
    let responseStart = Date.now()
  const response = await request.get(BaseURL);
  
  // Check if response status is 200
  expect(response.status()).toBe(200);

  // Parse JSON response
  const responseBody = await response.json();
  console.log(responseBody);
  let responseHeader = response.headers()
  console.log(responseHeader)
  expect(responseHeader['content-type']).toContain('application/json')

  // Assert that the response body has data
  expect(responseBody.length).toBeGreaterThan(0);

  // Check that the first object has id = '1' (optional: based on API data)
  expect(responseBody[0].id).toBe('1');
  let responseSize = (await response.body()).byteLength
  expect(responseSize).toBeLessThan(10000)
console.log(responseSize)
let responseEnd = Date.now() - responseStart
console.log(responseEnd)

});


test('Post Api', async ({ request }) => {
  const payload = {
    name: 'Apple Touch',
    data: { 
      year: 2023,
      price: 999,
      'CPU model': 'A15 Bionic',
      Capacity: '64 GB',
      'Screen size': 7.9
    }
  };

  const postapi = await request.post(BaseURL, { data: payload });
  const responseBody = await postapi.json();

  console.log(responseBody);

  expect(postapi.status()).toBe(200);
  expect(responseBody).toHaveProperty('id');
  expect(responseBody.name).toBe('Apple Touch');
  let objectsId = responseBody.id
  console.log(objectsId)
});

test('Put Api', async ({ request }) => {
  const payload = {
    name: 'Apple Touch87',
    data: { 
      year: 2023,
      price: 999,
      'CPU model': 'A15 Bionic',
      Capacity: '64 GB',
      'Screen size': 7.9
    }
  };

  const postapi = await request.put(BaseURL + '/'+ 'ff8081819782e69e0199b4ea0002450e', { data: payload });
  const responseBody = await postapi.json();

  console.log(responseBody);

  expect(postapi.status()).toBe(200);
  expect(responseBody).toHaveProperty('id');
  expect(responseBody.name).toBe('Apple Touch87');
  let objectsId = responseBody.id
  console.log(objectsId)
  
});


test('delete Api', async ({ request }) => {


  const postapi = await request.delete(BaseURL + '/'+ 'ff8081819782e69e0199b4ea0002450e');
  const responseBody = await postapi.json();

  console.log(responseBody);

  expect(postapi.status()).toBe(200);
 
  expect(responseBody.name).toBe('Object with id');
  
  
});

test('Patch Api', async ({ request }) => {
  const payload = {
    name: 'Apple Macbook',
    
  };

  const postapi = await request.put(BaseURL + '/'+ 'ff8081819782e69e0199b4ea0002450e', { data: payload });
  const responseBody = await postapi.json();

  console.log(responseBody);

  expect(postapi.status()).toBe(200);
  expect(responseBody).toHaveProperty('id');
  expect(responseBody.name).toBe('Apple Macbook');
  let objectsId = responseBody.id
  console.log(objectsId)
  
});
