"use client";

import { useEffect, useRef, useState } from "react";

const ITEMS = [
  { id: 1, name: "Информация" },
  { id: 2, name: "Финансовые показатели" },
  { id: 3, name: "Дивиденды" },
  { id: 4, name: "Анализ" },
  { id: 5, name: "Календарь" },
  { id: 6, name: "Документы" },
];

export default function Nav_Bar() {
  const [currentSelect, setCurrentSelect] = useState(1);
  const slideRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!slideRef.current) return;

    const buttons = document.querySelectorAll(".slide-buttons");
    const currentButton = Array.from(buttons).find(
      (btn: any) => +btn.dataset.id === currentSelect
    ) as HTMLButtonElement;

    if (!currentButton) return;

    const rect = currentButton.getBoundingClientRect();
    const parentRect = currentButton.parentElement!.getBoundingClientRect();

    slideRef.current.style.left = `${rect.left - parentRect.left}px`;
    slideRef.current.style.width = `${rect.width}px`;
  }, [currentSelect]);

  const handleClick = (id: number) => {
    setCurrentSelect(id);
  };

  return (
    <div className={`pt-[56px] pb-[32px] max-595px:!py-[24px] px-[16px]`}>
      <nav
        style={{ scrollbarWidth: "none" }}
        className="max-w-[1196px] w-full mx-auto flex gap-[84px] items-center overflow-x-auto border-b-[1px] border-[#B9BDC4] py-[16px] relative max-595px:!gap-[24px]"
      >
        {ITEMS.map((item) => (
          <button
            onClick={() => handleClick(item.id)}
            key={item.id}
            data-id={item.id}
            className={`slide-buttons text-[18px] font-[600] text-nowrap max-595px:!text-[14px] max-595px:!font-[500]  ${
              currentSelect === item.id ? "!text-[#172339]" : "text-[#818387]"
            }`}
          >
            {item.name}
          </button>
        ))}

        <div
          ref={slideRef}
          className={`transition-all duration-300 bg-[#167F47] h-[4px] min-h-[4px] absolute z-[1] bottom-[-1px]`}
        />
      </nav>
    </div>
  );
}
