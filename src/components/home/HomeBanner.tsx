import banner from "../../assets/banner.png";

export default function HomeBanner() {
  return (
    <img
      src={banner}
      alt="한국에서의 금융생활, FINMATE와 함께."
      className="mb-7 block h-auto w-full rounded-[28px]"
    />
  );
}