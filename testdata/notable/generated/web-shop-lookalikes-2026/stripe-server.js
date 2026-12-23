const res = await fetch('https://api.stripe.com/v1/customers/' + id, { headers: { Authorization: `Bearer ${process.env.STRIPE_SECRET_KEY}` } });
const customer = await res.json(); console.log(customer.metadata.plan);
