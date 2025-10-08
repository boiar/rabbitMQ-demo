const amqp = require('amqplib'); // the protocol above tcp connection

const msg = {number: process.argv[2]};

async function connection() {

    try {
        const queueName = 'jobs';
        const connection = await amqp.connect("amqp://localhost:5672");



        const channel = await connection.createChannel();
        await channel.assertQueue(queueName); // check if queue exist
        channel.sendToQueue(queueName, Buffer.from(JSON.stringify(msg)));

        console.log(`Message sent to queue (${queueName}) successfully: ${msg.number}`);

        await channel.close();
        await connection.close();

    } catch (ex) {
        console.log(ex);
    }

}

connection();