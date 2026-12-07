import "dotenv/config";
import { prisma } from "@rapidflow/db";
import { createKafka, Partitioners, TOPIC_NAME } from "@rapidflow/kafka";

const kafka = createKafka("outbox-processor");

// How long to wait before checking the outbox again when it is empty.
const IDLE_POLL_MS = Number(process.env.OUTBOX_POLL_INTERVAL_MS) || 1000;
const BATCH_SIZE = 10;

const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

async function main() {
    const producer = kafka.producer({ createPartitioner: Partitioners.DefaultPartitioner });
    await producer.connect();

    while (true) {
        const pendingRows = await prisma.zapRunOutbox.findMany({
            take: BATCH_SIZE
        });

        // Nothing to relay: wait instead of hammering Postgres and Kafka.
        if (pendingRows.length === 0) {
            await sleep(IDLE_POLL_MS);
            continue;
        }

        // put them into the kafka queue
        await producer.send({
            topic: TOPIC_NAME,
            messages: pendingRows.map(row => ({ value: row.zapRunId }))
        });

        // delete the relayed rows from the outbox
        await prisma.zapRunOutbox.deleteMany({
            where: {
                id: { in: pendingRows.map(row => row.id) }
            }
        });
    }
}

main().catch(err => {
    console.error("Processor crashed:", err);
    process.exit(1);
});
