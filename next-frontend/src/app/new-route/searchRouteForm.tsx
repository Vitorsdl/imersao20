"use client";

import { FormEvent } from "react";
import { useRouter } from "next/navigation";

interface SearchRouteFormProps {
  source: string;
  destination: string;
}

export function SearchRouteForm({ source, destination }: SearchRouteFormProps) {
  const router = useRouter();

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const sourceValue = formData.get("source") as string;
    const destinationValue = formData.get("destination") as string;

    router.push(
      `/new-route?source=${encodeURIComponent(sourceValue)}&destination=${encodeURIComponent(destinationValue)}`
    );
  };

  return (
    <form className="flex flex-col space-y-4" onSubmit={handleSubmit}>
      <div className="relative">
        <input
          id="source"
          name="source"
          placeholder=""
          type="search"
          defaultValue={source || ""}
          className="block rounded-t-lg px-2.5 pb-2.5 pt-5 w-full text-sm text-contrast bg-default border-0 border-b-2 border-contrast appearance-none focus:outline-none focus:ring-0 focus:border-primary peer"
        />
        <label
          htmlFor="source"
          className="absolute text-contrast duration-300 transform -translate-y-4 scale-75 top-3 z-10 peer-focus:text-secondary peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-4 rtl:peer-focus:translate-x-1/4"
        >
          Origem
        </label>
      </div>
      <div className="relative">
        <input
          id="destination"
          name="destination"
          placeholder=""
          type="search"
          defaultValue={destination || ""}
          className="block rounded-t-lg px-2.5 pb-2.5 pt-5 w-full text-sm text-contrast bg-default border-0 border-b-2 border-contrast appearance-none focus:outline-none focus:ring-0 focus:border-primary peer"
        />
        <label
          htmlFor="destination"
          className="absolute text-contrast duration-300 transform -translate-y-4 scale-75 top-3 z-10 peer-focus:text-secondary peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-4 rtl:peer-focus:translate-x-1/4"
        >
          Destino
        </label>
      </div>
      <button
        type="submit"
        className="bg-main text-primary p-2 rounded text-xl font-bold"
      >
        Pesquisar
      </button>
    </form>
  );
}
