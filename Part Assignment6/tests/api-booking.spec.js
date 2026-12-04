
const { test, expect } = require('@playwright/test');
const { faker } = require('@faker-js/faker');
const { DateTime } = require('luxon');

test('Create booking using dynamic API data', async ({ request }) => {

    // Generate dynamic names using Faker
    const firstname = faker.person.firstName();
    const lastname = faker.person.lastName();

    // Generate random total price
    const totalprice = faker.number.int({
        min: 100,
        max: 10000
    });

    // Generate dates using Luxon
    const today = DateTime.now();
    const checkin = today.toISODate();
    const checkout = today.plus({ days: 1 }).toISODate();

    // Create dynamic request body
    const bookingData = {
        firstname: firstname,
        lastname: lastname,
        totalprice: totalprice,
        depositpaid: true,
        bookingdates: {
            checkin: checkin,
            checkout: checkout
        },
        additionalneeds: 'super bowls'
    };

    console.log('Request Data:', bookingData);

    // Send POST request
    const response = await request.post(
        'https://restful-booker.herokuapp.com/booking',
        {
            data: bookingData
        }
    );

    // Validate status code
    expect(response.status()).toBe(200);

    // Get response JSON
    const responseBody = await response.json();

    console.log('Response Data:', responseBody);

    // Validate response data
    expect(responseBody.booking).toMatchObject(bookingData);

    expect(responseBody.booking.firstname).toBe(firstname);
    expect(responseBody.booking.lastname).toBe(lastname);
    expect(responseBody.booking.totalprice).toBe(totalprice);-
    expect(responseBody.booking.depositpaid).toBe(true);
    expect(responseBody.booking.bookingdates.checkin).toBe(checkin);
    expect(responseBody.booking.bookingdates.checkout).toBe(checkout);

});
