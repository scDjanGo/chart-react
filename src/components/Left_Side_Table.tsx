import "../styles/table.scss";

import { typeChart } from "@/types/types";

export default function Left_Side_Table({
  charts,
}: {
  charts: null | { SBER: typeChart[] };
}) {
  return (
    <div>
      <div
        className={`rounded-[12px] max-w-[734px] min-w-[734px] w-full max-795px:!min-w-[328px] table-style`}
      >
        <div className="grid grid-cols-3 bg-darkBlue rounded-[12px_12px_0_0] px-[16px]">
          <p className="col-span-2 text-white text-[12px] font-[700]  py-[24px] ">
            Держатель акции
          </p>
          <p className=" text-white text-[12px] font-[700]  border-[#FFFFFF14] border-l-[1px] pl-[16px] py-[24px] ">
            % Доли
          </p>
        </div>
        {charts?.SBER.filter(
          (item, index, arr) =>
            arr.findIndex((elem) => elem.holder === item.holder) === index
        ).map((item, index) => (
          <div
            key={index}
            className={`grid grid-cols-3 bg-[#F5F5F5] px-[16px] border-[#17233914] border-[1px] ${
              index + 1 ===
                charts?.SBER.filter(
                  (item, index, arr) =>
                    arr.findIndex((elem) => elem.holder === item.holder) ===
                    index
                ).length && "rounded-[0_0_12px_12px]"
            }`}
          >
            <p className="col-span-2 text-darkBlue text-[14px] font-[600]  py-[24px] ">
              {item.holder}
            </p>
            <p className=" text-darkBlue text-[14px] font-[400] border-[#17233914] border-l-[1px]  pl-[16px] py-[24px] ">
              {item.share_percent} %
            </p>
          </div>
        ))}
      </div>
      <p className="text-[#454F61] text-[14px] font-[400] mt-[12px]">
        Дата последнего обновления этой структуры:{" "}
        {new Date().toLocaleDateString("ru-RU")}
      </p>
    </div>
  );
}
