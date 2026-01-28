import React, { useMemo } from "react";
import allFlags from "./all_flags.json";

// Utility to generate mock numbers
const randomValue = () => Math.floor(Math.random() * 2000) + 1;

const generateMockData = (flags) => {
  return flags.map((name, index) => {
    const isZero = index % 2 === 0; // half zero, half non-zero

    const prod = isZero ? 0 : randomValue();
    const staging = isZero ? 0 : randomValue();
    const impressions = isZero ? 0 : randomValue();
    const mtks = isZero ? 0 : randomValue();

    const segmentsInUse = !isZero && Math.random() > 0.5;
    const attributesInUse = !isZero && Math.random() > 0.5;

    return {
      name,
      prod,
      staging,
      impressions,
      mtks,
      segmentsInUse,
      attributesInUse,
    };
  });
};

const cellColor = (value, forceDark = false) => {
  // Navy-blue palette
  if (forceDark && value > 0) return "bg-blue-900 text-white";
  if (value === 0) return "bg-transparent";
  if (value > 1000) return "bg-blue-900 text-white";
  return "bg-blue-200";
};

export default function FlagTable() {
  const data = useMemo(() => generateMockData(allFlags), []);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold mb-4">Feature Flag Usage (Mock)</h1>

      <div className="overflow-auto rounded-2xl shadow">
        <table className="min-w-full border-collapse">
          <thead className="bg-gray-100 text-left text-sm">
            <tr>
              <th className="p-3">Flag</th>
              <th className="p-3">Prod-Default</th>
              <th className="p-3">Staging-Default</th>
              <th className="p-3">Impressions</th>
              <th className="p-3">MTKs</th>
              <th className="p-3">Segments</th>
              <th className="p-3">Attributes</th>
            </tr>
          </thead>
          <tbody>
            {data.map((row) => (
              <tr key={row.name} className="border-t text-sm">
                <td className="p-3 font-mono text-xs">{row.name}</td>

                <td className={`p-3 ${cellColor(row.prod)}`}>
                  {row.prod || ""}
                </td>
                <td className={`p-3 ${cellColor(row.staging)}`}>
                  {row.staging || ""}
                </td>
                <td className={`p-3 ${cellColor(row.impressions, true)}`}>
                  {row.impressions || ""}
                </td>
                <td className={`p-3 ${cellColor(row.mtks)}`}>
                  {row.mtks || ""}
                </td>
                <td
                  className={`p-3 ${row.segmentsInUse ? "bg-blue-900 text-white" : "bg-transparent"}`}
                >
                  {row.segmentsInUse ? "In use" : ""}
                </td>
                <td
                  className={`p-3 ${row.attributesInUse ? "bg-blue-900 text-white" : "bg-transparent"}`}
                >
                  {row.attributesInUse ? "In use" : ""}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

