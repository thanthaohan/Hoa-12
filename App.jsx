import { useState } from "react";
import "./App.css";

const data = `
TỈNH CAO BẰNG
- Vị trí: Đông Bắc Việt Nam, giáp Trung Quốc, có nhiều núi đá vôi, sông suối và thung lũng.
- Tài nguyên khoáng sản: quặng sắt, mangan, chì, kẽm, đá vôi, than, nước khoáng.
- Khí hậu: nhiệt đới ẩm, mùa đông lạnh, thích hợp phát triển cây ôn đới và thủy điện nhỏ.
- Công nghiệp: khai thác khoáng sản, luyện kim, vật liệu xây dựng, chế biến nông sản.
- Nông nghiệp: trồng lúa, ngô, thuốc lá, chăn nuôi bò, trâu, gia cầm.
- Du lịch: thác Bản Giốc, hang Pác Bó, hồ Thang Hen, di tích lịch sử cách mạng.

TỈNH HÀ GIANG
- Vị trí: vùng cực Bắc Việt Nam, giáp Trung Quốc, địa hình cao nguyên đá Đồng Văn.
- Khoáng sản: chì, kẽm, mangan, đá vôi, sét, đá quý; tiềm năng phát triển xi măng và vật liệu xây dựng.
- Khí hậu: cận nhiệt đới núi cao, có mùa đông lạnh và sương mù.
- Nông nghiệp: trồng ngô, lúa, chè Shan tuyết, cây dược liệu, nuôi gia súc.
- Công nghiệp: khai khoáng, xi măng, thủ công mỹ nghệ.
- Du lịch: cao nguyên đá Đồng Văn, cột cờ Lũng Cú, ruộng bậc thang Hoàng Su Phì, lễ hội vùng cao.
`;

export default function App() {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([]);

  const findAnswer = (question) => {
    const q = question.toLowerCase();
    const lines = data.split("\n").filter(Boolean);
    let best = "Xin lỗi, tôi không tìm thấy thông tin phù hợp trong tài liệu.";
    let maxMatch = 0;
    for (const line of lines) {
      let score = 0;
      for (const word of q.split(" ")) {
        if (line.toLowerCase().includes(word)) score++;
      }
      if (score > maxMatch) {
        maxMatch = score;
        best = line.trim();
      }
    }
    return best;
  };

  const handleSend = () => {
    if (!input.trim()) return;
    const userMsg = { role: "user", text: input };
    const botMsg = { role: "bot", text: findAnswer(input) };
    setMessages((prev) => [...prev, userMsg, botMsg]);
    setInput("");
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-blue-50 to-blue-100 p-6">
      <h1 className="text-3xl font-bold mb-4 text-blue-700">Chemistry Chatbot</h1>
      <div className="bg-white w-full max-w-xl rounded-2xl shadow-lg p-4">
        <div className="h-96 overflow-y-auto border border-gray-200 rounded-lg p-3 mb-3 bg-gray-50">
          {messages.map((m, i) => (
            <div key={i} className={\`mb-2 \${m.role === "user" ? "text-right" : "text-left"}\`}>
              <span
                className={\`inline-block px-3 py-2 rounded-2xl \${m.role === "user"
                    ? "bg-blue-500 text-white"
                    : "bg-gray-200 text-gray-900"}\`}
              >
                {m.text}
              </span>
            </div>
          ))}
        </div>
        <div className="flex">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
            placeholder="Nhập câu hỏi về Cao Bằng, Hà Giang..."
            className="flex-grow border rounded-xl px-3 py-2 mr-2"
          />
          <button
            onClick={handleSend}
            className="bg-blue-600 text-white px-4 py-2 rounded-xl hover:bg-blue-700"
          >
            Gửi
          </button>
        </div>
      </div>
    </div>
  );
}