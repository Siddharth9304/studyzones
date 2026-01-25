// module.exports = { sendGreetingMessage };
const accountSid = process.env.TWILIO_ACCOUNT_SID;
const authToken = process.env.TWILIO_AUTH_TOKEN;
const client = require('twilio')(accountSid, authToken);


const sendGreetingMessage = async (phoneNo, otp) => {
    const message = await client.messages
        .create({
            body: `${otp} is your verification code. For your security, do not share it with anyone.`,
            from: '+17069816446',
            to: "+91"+phoneNo
        })
        console.log(message.sid);
    
    const wm = await client.messages
    .create({
                from: 'whatsapp:+14155238886',
        contentSid: 'HX229f5a04fd0510ce1b071852155d3e75',
        contentVariables: `{"1":"${otp}"}`,
        to: `whatsapp:+91${phoneNo}`
    })

    console.log("whatsapp reply: ", wm);
}

module.exports = { sendGreetingMessage }

