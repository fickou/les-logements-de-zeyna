// Les tâches différées (pg-boss) arrivent avec les premiers besoins métier.
console.log('Worker ZEYNA démarré.');
const keepAlive = setInterval(() => {}, 60_000);
for (const signal of ['SIGINT', 'SIGTERM'] as const) {
  process.on(signal, () => {
    clearInterval(keepAlive);
    process.exit(0);
  });
}
