import { routeModel } from "@/utils/models";
import { MapDriver } from "./mapDriver";
import { StartRoutForm } from "./startRoutForm";

export async function getRoutes() {
  const response = await fetch(`${process.env.NEST_API_URL}/routes`, {
    cache: "force-cache",
    next: {
      tags: ["routes"],
    },
  });
  //revalidate por demanda
  return response.json();
}

export async function DriverPage() {
  const routes = await getRoutes();

  return (
    <div className="flex flex-1 w-full min-h-[calc(100vh-0px)] h-full">
      <div className="w-1/3 p-2 h-full">
        <h4 className="text-3xl text-contrast mb-2">Inicie uma rota</h4>
        <div className="flex flex-col">
          <StartRoutForm>
            <select
              id="route_id"
              name="route_id"
              className="mb-2 p-2 border rounded bg-default text-contrast"
            >
              <option key="0" value="">
                Selecione uma rota
              </option>
              {routes.map((route: routeModel) => (
                <option key={route.id} value={route.id}>
                  {route.name}
                </option>
              ))}
            </select>
            <button
              className="bg-main text-primary p-2 rounded text-xl font-bold"
              style={{ width: "100%" }}
            >
              Iniciar a viagem
            </button>
          </StartRoutForm>
        </div>
      </div>
      <MapDriver routeIdElementId={"route_id"} />
    </div>
  );
}

export default DriverPage;
