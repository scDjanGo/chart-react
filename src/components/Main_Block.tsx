import { typeChart } from "@/types/types";
import Main_Block_Chart from "./Main_Block_Chart";
import Link from "next/link";

const NAVLINKS = [
  {
    id: 1,
    link: "#",
    name: "Главная",
  },
  {
    id: 2,
    link: "#",
    name: "Компании",
  },
];

const CURRENTDATA = [
  { id: 1, name: "Последняя цена", title: "239.18 ₽" },
  { id: 2, name: "Капитализация", title: "5373.47 млрд ₽" },
  { id: 3, name: "Динамика за год", title: "-6.8%" },
];

export default function Main_Block({ charts }: { charts: null | {SBER: typeChart[]} }) {
  return (
    <section className={`bg-darkBlue pt-[24px] pb-[48px] max-595px:!pt-[12px]`}>
      <div className={`max-w-custom flex items-center justify-between max-595px:flex-col`}>
        <div className={``}>
          <nav className={`flex items-center gap-[8px]`}>
            {NAVLINKS.map((item) => (
              <Link
                key={item.id}
                href={item.link}
                className={`flex items-center gap-[4px]`}
              >
                <img
                  src="/assets/svg/back-arrow-icon.svg"
                  alt="img"
                  className={``}
                />
                <span className={`text-[#818387] text-[14px] font-[400]`}>
                  {item.name}
                </span>
              </Link>
            ))}
          </nav>

          <div className={`flex items-center gap-[24px] mt-[33px] mb-[40px]  max-595px:!mt-[16px] max-595px:!mb-[24px] `}>
            <div>
              <img
                src="/assets/img/mock-img-1.png"
                alt="*img"
                className={`max-w-[72px] w-full max-h-[72px] h-full`}
              />
            </div>

            <div className={`flex flex-col `}>
              <h1 className={`text-[38px] font-[600] text-white max-595px:!text-[24px] `}>Сбер П</h1>
              <p
                className={`flex items-center  gap-[8px] text-white font-[400] text-[16px] max-595px:!text-[14px] `}
              >
                <span>SIBN</span>
                <span className="min-w-[4px] min-h-[4px] rounded-full bg-[#F3F4F5]" />{" "}
                <span>Энергетика</span>
              </p>
            </div>
          </div>

          <div className={`flex flex-wrap items-start gap-[16px_40px]`}>
            {CURRENTDATA.map((item) => (
              <div
                key={item.id}
                className={`flex flex-col gap-[4px] min-w-[164px] max-595px:!min-w-[109px]`}
              >
                <p className="text-[#A5A6A9] text-[12px] font-[400]">
                  {item.name}
                </p>
                <p
                  className={`text-[18px] font-[500] ${
                    item.id === 3 ? "text-[#D5393C]" : "text-white"
                  }`}
                >
                  {item.title}
                </p>
              </div>
            ))}
          </div>
        </div>

        <Main_Block_Chart chart={charts} />
      </div>
    </section>
  );
}
