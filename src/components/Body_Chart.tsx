"use client";

import { typeChart } from "@/types/types";
import { Doughnut } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  ChartOptions,
} from "chart.js";
import { useEffect, useState } from "react";

ChartJS.register(ArcElement, Tooltip, Legend);

export default function Body_Chart({
  charts,
}: {
  charts: null | { SBER: typeChart[] };
}) {
  const color = [
    "#5CC8FF",
    "#FF5C5C",
    "#FFC24C",
    "#2ECC71",
    "#172339",
    "#FF8C5C",
  ];
  const [options, setOptions] = useState<ChartOptions<"doughnut">>({
    cutout: "60%",
    responsive: true,
    interaction: {
      mode: "nearest",
      intersect: true,
    },
    maintainAspectRatio: false,
    plugins: {
      tooltip: {
        callbacks: {
          label: function (context) {
            return `${context.raw}%`;
          },
        },
      },
      legend: {
        display: false,
        position: "right",
        labels: {
          usePointStyle: true,
          pointStyle: "circle",
          boxWidth: 10.67,
          boxHeight: 10.67,
          font: {
            size: 16,
          },
        },
      },
    },
  });
  useEffect(() => {
    const updateLegendPosition = () => {
      setOptions((prev) => ({
        ...prev,
        plugins: {
          ...prev.plugins,
          legend: {
            ...prev.plugins?.legend,
            position: window.innerWidth <= 1240 ? "bottom" : "right",
          },
        },
      }));
    };

    updateLegendPosition();
    window.addEventListener("resize", updateLegendPosition);
    return () => window.removeEventListener("resize", updateLegendPosition);
  }, []);

  const data = {
    labels: charts?.SBER.filter(
      (item, index, arr) =>
        arr.findIndex((elem) => elem.holder === item.holder) === index
    ).map((item) => item.holder),
    datasets: [
      {
        label: charts?.SBER.filter(
          (item, index, arr) =>
            arr.findIndex((elem) => elem.holder === item.holder) === index
        ).map((item) => item.holder),
        data: charts?.SBER.filter(
          (item, index, arr) =>
            arr.findIndex((elem) => elem.holder === item.holder) === index
        ).map((item) => Number(item.share_percent)),
        backgroundColor: (ctx: any) => {
          const index = ctx.dataIndex;
          const dataset = ctx.dataset;
          const active = ctx.chart.getActiveElements();

          if (active.length > 0) {
            const activeIndex = active[0].index;
            return index === activeIndex
              ? dataset._backgroundColors[index]
              : `${dataset._backgroundColors[index]}80`;
          }

          return dataset._backgroundColors[index];
        },
        _backgroundColors: color,
        borderWidth: 0,
      },
    ],
  };

  return (
    <div className="border-[1px] border-[#17233929] rounded-[16px] p-[24px_32px] flex max-w-[610px] w-full gap-[16px_32px] max-1440px:flex-col max-1440px:max-h-[660px] max-1440px:items-center 1440px:justify-center">
      <Doughnut
        data={data as any}
        options={options}
        className="min-w-[300px] min-h-[300px] max-w-[300px] max-795px:!min-w-[240px] max-795px:!min-h-[240px]"
      />

      <div className={`flex flex-col gap-[4px] max-1440px:w-full`}>
        {charts?.SBER.filter(
          (item, index, arr) =>
            arr.findIndex((elem) => elem.holder === item.holder) === index
        )
          .map((item) => item.holder)
          .map((item, index) => (
            <div
              key={index}
              className={`flex items-start gap-[18.67px] border-b-[1px] border-[#17233929] pb-[12px]`}
            >
              <div
                className={`max-w-[32px] max-h-[32px] w-full h-full center pt-[8px]`}
              >
                <div
                  style={{ backgroundColor: color[index] }}
                  className={`min-w-[10.67px] min-h-[10.67px] rounded-full`}
                />
              </div>
              <p className={`text-[#454F61] text-[16px] font-[400]`}>{item}</p>
            </div>
          ))}
      </div>
    </div>
  );
}
