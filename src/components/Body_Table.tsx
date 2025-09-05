import { typeChart } from "@/types/types";
import Left_Side_Table from "./Left_Side_Table";
import Body_Chart from "./Body_Chart";

export default function Body_Table({
  charts,
}: {
  charts: null | { SBER: typeChart[] };
}) {
  return (
    <div
      className={`max-w-custom rounded-[16px] shadow-[#1723390F] bg-white !p-[32px]`}
    >
      <h2 className="text-darkBlue text-[22px] font-[600] mb-[24px]">
        Структура акционеров
      </h2>
      <div className={`flex items-start justify-between gap-[32px] max-1240px:flex-col max-1240px:items-center`}>
        <Left_Side_Table charts={charts} />
        <Body_Chart charts={charts} />
      </div>
    </div>
  );
}
