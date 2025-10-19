const express = require('express');
const axios = require('axios');

const app = express();
app.use(express.json());

const TELEGRAM_BOT_TOKEN = "8366538704:AAH3isGwBBBVzv1UbQZbG1ql6Ev28adzjxA";
const PAYSTACK_SECRET = "sk_test_a7ec205ea42fa15616ac4c93fa03e5d2a3da50c2";
const VTPASS_API_KEY = "7bdfd89bf2f2f9d4e5426418226aa2d4";

// Webhook for Paystack
app.post('/webhook/paystack', async (req, res) => {
    const event = req.body;
    
    if(event.event === 'charge.success') {
        const reference = event.data.reference;
        const amount = event.data.amount / 100; // convert kobo to Naira
        const phone = event.data.customer.phone;
        const chat_id = event.data.metadata.chat_id; // store chat_id when user starts bot

        try {
            // Call VTpass API to buy airtime
            const vtRes = await axios.post('https://vtpass.com/api/pay', {
                serviceID: 'airtime',
                billersCode: phone,
                amount,
                request_id: reference
            }, { headers: { Authorization: Bearer ${VTPASS_API_KEY} } });

            if(vtRes.data.code === '000'){
                // Success - send Telegram message
                await axios.post(https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage, {
                    chat_id,
                    text: Success! ₦${amount} airtime sent to ${phone}
                });
            }

        } catch (err) {
            console.log("Error:", err.message);
        }
    }
    res.sendStatus(200);
});

app.listen(3000, () => console.log("Bot running on port 3000"));