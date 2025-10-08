const amqp = require('amqplib'); // the protocol above tcp connection

async function connection() {

    try {
        const queueName = 'jobs';
        const connection = await amqp.connect("amqp://localhost:5672");
        const channel = await connection.createChannel();
        await channel.assertQueue(queueName); // check if queue exist

        console.log('Waiting for messages ...')
        await channel.consume(queueName, (message) => {
            if (message !== null) {
                const input = JSON.parse(message.content.toString());
                console.log(`Received msg: ${JSON.stringify(input)}`);
                channel.ack(message); // acknowledge
            }
        });

    } catch (ex) {
        console.log(ex);
    }

}

connection();