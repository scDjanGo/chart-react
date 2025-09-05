
"use client";

import { Radar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend,
} from "chart.js";
import { useChartStore } from "@/lib/zustand";
import { useEffect } from "react";
import { typeChart } from "@/types/types";

ChartJS.register(
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend
);

export default function Main_Block_Chart({
  chart,
}: {
  chart: null | { SBER: typeChart[] };
}) {
  const chartStore = useChartStore((state) => state);

  useEffect(() => {
    chartStore.setChartsData(chart?.SBER || "error");
  }, [chart]);

  if (!Array.isArray(chartStore.data)) return;
  const data = {
    labels: chartStore.data
      .filter(
        (item, index, arr) =>
          arr.findIndex((elem) => elem.holder === item.holder) === index
      )
      .map((item) => item.holder),
    datasets: [
      {
        label: "Компания",
        data: chartStore.data
          .filter(
            (item, index, arr) =>
              arr.findIndex((elem) => elem.holder === item.holder) === index
          )
          .map((item) => Number(item.share_percent)),
        fill: true,
        backgroundColor: "rgba(0, 128, 0, 0.6)",
        pointRadius: 0,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        display: false,
      },
    },
    scales: {
      r: {
        pointLabels: {
          color: "#fff",
          font: {
            size: 12,
          },
          callback: function (label: any) {
            // Разбиваем длинный текст на несколько строк
            const words = label.split(" ");
            const lines: string[] = [];
            let current = "";

            words.forEach((word: any) => {
              if ((current + " " + word).length > 10) {
                // если строка длиннее 10 символов → перенос
                lines.push(current.trim());
                current = word;
              } else {
                current += " " + word;
              }
            });
            lines.push(current.trim());
            return lines;
          },
        },
        angleLines: {
          color: "rgba(255,255,255,0.2)",
        },
        grid: {
          color: "rgba(255,255,255,0.2)",
        },
        suggestedMin: 0,
        suggestedMax: 5,
        ticks: {
          display: false,
        },
      },
    },
  };

  return (
    <div className="max-w-[390px] w-full max-h-[240px] center">
      <Radar
        data={data}
        options={options}
        className={`max-w-[346px] max-h-[240px] m-[30px]`}
      />
    </div>
  );
}
