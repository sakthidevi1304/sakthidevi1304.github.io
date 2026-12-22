import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/currency-converter")({
  component: CurrencyConverter,
});

function CurrencyConverter() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <h1 className="text-3xl font-bold">
        Currency Converter Pro
      </h1>
    </div>
  );
}