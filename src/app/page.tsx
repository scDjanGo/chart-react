import Body_Table from "@/components/Body_Table";
import Header_Main from "@/components/Header_Main";
import Nav_Bar from "@/components/Nav_Bar";

export default async function Home() {
  let charts = null;
  try {
    const response = await fetch(
      `https://stage.invest-era.ru/api/shareholders/SBER/`
    );
    const data = await response.json();

    charts = data;
  } catch (err) {
    console.log(err);
  }

  return (
    <div className={`relative`}>
      <Header_Main charts={charts} />
      <div className={`bg-[#F5F5F5]`}>
        <Nav_Bar />
        <Body_Table charts={charts} />
      </div>
    </div>
  );
}
