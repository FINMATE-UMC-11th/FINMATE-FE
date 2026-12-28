import chatbot from "../../assets/chatbot.png";

// TODO: 챗봇 기능 구현 후 버튼 활성화 및 클릭 이벤트 연결
export default function ChatbotButton() {
  return (
    <button
      type="button"
      disabled //onClick={onOpen}
      className="fixed right-8 bottom-6 z-50
      flex h-[60px] w-[184px] items-center
      rounded-full border-2 border-[#4656DC]
      bg-white shadow-lg"
    >
      <img
        src={chatbot}
        alt=""
        className="ml-[1px] h-[54px] w-[54px] object-contain"
      />

      <span className="ml-2 text-[18px] font-bold text-[#4656DC]">
        FINI TALK
      </span>
    </button>
  );
}