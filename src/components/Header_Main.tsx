"use client";
import Link from "next/link";

import Main_Block from "./Main_Block";
import { typeChart } from "@/types/types";
import Logo_SVG from "./../UI/svgs/Logo";

const LINKS = [
  { id: 1, name: "Аналитика и новости", link: "#", isDrop: false },
  { id: 2, name: "Инструменты", link: "#", isDrop: false },
  { id: 3, name: "Компании", link: "#", isDrop: true },
  { id: 4, name: "Дивиденты", link: "#", isDrop: false },
  { id: 5, name: "Продукты", link: "#", isDrop: true },
  { id: 6, name: "Обучение", link: "#", isDrop: true },
];

export default function Header_Main({
  charts,
}: {
  charts: null | { SBER: typeChart[] };
}) {
  const handleClick = (text: string) => {
    alert(text);
  };

  return (
    <div className={`bg-darkBlue`}>
      <header
        className={`max-w-custom w-full py-[32px] flex items-center justify-between max-595px:!p-[16px]`}
      >
        <div className={`flex items-center gap-[24px]`}>
          <Link href={`#`} className={`max-1240px:max-w-[94px]`}>
            <Logo_SVG />
          </Link>

          <div
            className={`bg-[#454F61] w-[1px] min-w-[1px] h-full min-h-[30px] max-1240px:hidden`}
          />
          <div className={`flex items-center gap-[32px]  max-1240px:hidden  `}>
            {LINKS.map((item) => (
              <Link key={item.id} href={item.link}>
                <span className={`font-[500] text-[14px] text-white`}>
                  {item.name}
                </span>
              </Link>
            ))}
          </div>
        </div>

        <div className={`flex items-center  max-1240px:hidden`}>
          <Link href={"#"}>
            {" "}
            <img
              src="/assets/svg/search-icon.svg"
              alt="icon"
              className={`max-w-[24px] w-full max-h-[24px] h-full`}
            />
          </Link>{" "}
          <Link
            href={`#`}
            className={`max-w-[48px] max-h-[48px] min-w-[48px] min-h-[48px] bg-[#2E394D] center rounded-full mr-[12px] ml-[32px]`}
          >
            <img
              src="/assets/svg/profile-icon.svg"
              alt="icon"
              className={`max-w-[24px] w-full max-h-[24px] h-full`}
            />
          </Link>
          <button
            className={`text-darkBlue text-[16px] font-[500] p-[12px_24px] bg-[#37D881] rounded-[12px] cursor-pointer`}
          >
            Подписаться
          </button>
        </div>

        <div className="hidden max-1240px:!flex items-center gap-[16px]">
          <button
            onClick={() => handleClick("Надеюсь норм...")}
            className={`text-white text-[14px] font-[500]`}
          >
            Выйти
          </button>
          <button
            onClick={() =>
              handleClick(
                "Можно было но времени мало и по этому уделял время на логику графика"
              )
            }
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M20 7H4V5H20V7ZM20 13H4V11H20V13ZM4 19H20V17H4V19Z"
                fill="white"
              />
            </svg>
          </button>
        </div>
      </header>
      <Main_Block charts={charts} />
    </div>
  );
}
