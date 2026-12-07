import { Kafka } from "kafkajs";

export { Partitioners } from "kafkajs";

export const TOPIC_NAME = "zap-events";

// Comma-separated list, e.g. "kafka:9092" or "broker1:9092,broker2:9092".
const brokers = (process.env.KAFKA_BROKERS || "localhost:9092")
    .split(",")
    .map(b => b.trim())
    .filter(Boolean);

export function createKafka(clientId: string): Kafka {
    return new Kafka({ clientId, brokers });
}
