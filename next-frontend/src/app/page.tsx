async function getRouteStats() {
  const response = await fetch(`${process.env.NEST_API_URL}/routes/stats`, {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error("Failed to fetch route stats");
  }

  return response.json() as Promise<{
    created: number;
    inProgress: number;
    finished: number;
  }>;
}

export default async function HomePage() {
  const stats = await getRouteStats();

  const cards = [
    {
      title: "Rotas criadas",
      value: stats.created,
      description: "Total de rotas cadastradas no sistema",
      accent: "border-main",
    },
    {
      title: "Em andamento",
      value: stats.inProgress,
      description: "Entregas iniciadas e ainda não finalizadas",
      accent: "border-secondary",
    },
    {
      title: "Finalizadas",
      value: stats.finished,
      description: "Entregas concluídas com sucesso",
      accent: "border-success",
    },
  ];

  return (
    <div className="flex-1 p-8 overflow-auto">
      <header className="mb-8">
        <h2 className="text-3xl font-bold text-contrast">Painel principal</h2>
        <p className="text-secondary mt-2">
          Visão geral das rotas do sistema de entregas.
        </p>
      </header>

      <div className="grid gap-6 md:grid-cols-3">
        {cards.map((card) => (
          <article
            key={card.title}
            className={`rounded-xl border-l-4 ${card.accent} bg-primary p-6 shadow-sm`}
          >
            <h3 className="text-secondary text-sm font-medium">{card.title}</h3>
            <p className="text-4xl font-bold text-main mt-3">{card.value}</p>
            <p className="text-secondary text-sm mt-3">{card.description}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
