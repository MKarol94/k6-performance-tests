import http from 'k6/http'
import { check, sleep } from 'k6'

export const options = {
    vus: 10,
    duration: '10m',

    thresholds: {
        http_req_failed: ['rate < 0.01'],
        http_req_duration: ['p(95) < 400'],
    },
}

export default function () {
    const baseURL = 'https://petstore.swagger.io/v2'

    //POST pet
    const petId = Math.floor(Math.random() * 10000)

    const payload = {
        id: petId,
        name: 'Pet Soak Test',
        status: 'available',
    }

    const headers = {
        headers: {
            'Content-Type': 'application/json',
        },
    }

    const createPet = http.post(
        `${baseURL}/pet`,
        JSON.stringify(payload),
        headers
    )

    check(createPet, {
        'POST status 200': (pet) => pet.status === 200,
    })

    sleep(1)

    //GET pet
    const getPet = http.get(`${baseURL}/pet/${petId}`)

    check(getPet, {
        'GET status 200': (pet) => pet.status === 200,
    })

    sleep(1)

    //UPDATE pet
    const updatePayload = {
        id: petId,
        name: 'Pet Updated',
        status: 'sold',
    }

    const updatePet = http.put(
        `${baseURL}/pet`,
        JSON.stringify(updatePayload),
        headers
    )

    check(updatePet, {
        'UPDATE status 200': (pet) => pet.status === 200,
    })

    sleep(1)

    //DELETE pet
    const deletePet = http.del(`${baseURL}/pet/${petId}`)

    check(deletePet, {
        'DELETE status 200': (pet) => pet.status === 200,
    })

    sleep(1)
}