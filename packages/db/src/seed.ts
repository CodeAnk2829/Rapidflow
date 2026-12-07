import { prisma } from "./index";

// Catalog of triggers and actions shown in the zap editor.
// Upserts make this safe to run on every deploy.
const triggers = [
    { id: "webhook", name: "Webhooks" }
];

const actions = [
    { id: "email", name: "Email" },
    { id: "sol", name: "Solana" }
];

async function main() {
    for (const trigger of triggers) {
        await prisma.availableTriggers.upsert({
            where: { id: trigger.id },
            update: { name: trigger.name },
            create: trigger
        });
    }

    for (const action of actions) {
        await prisma.availableActions.upsert({
            where: { id: action.id },
            update: { name: action.name },
            create: action
        });
    }

    console.log(`Seeded ${triggers.length} trigger(s) and ${actions.length} action(s).`);
}

main()
    .catch(err => {
        console.error("Seeding failed:", err);
        process.exit(1);
    })
    .finally(() => prisma.$disconnect());
