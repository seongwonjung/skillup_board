import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import RetroEffects from "../components/RetroEffects";
import { useAuth } from "../context/AuthContext";

export default function WritePage() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [tags, setTags] = useState("");

  const handleSubmit = async () => {
    if (!user) {
      alert("로그인 후 이용해주세요");
      // navigate("/login");
      return;
    }

    const tagArray = tags
      .split(",")
      .map((tag) => tag.trim().replace(/^#+/, ""))
      .filter((tag) => tag.length > 0);

    if (!title || !content) {
      alert("제목과 내용을 모두 입력해주세요");
      return;
    }
    /*
    class Post(BaseModel):
      title: str
      content: str
      tags: list[str]
      author_id: str
      author_name: str
      replies: int = 0
      likes: int = 0
    */
    const postData = {
      title: title,
      content: content,
      tags: tagArray,
      author_id: user.id,
      author_name: user.name,
      replies: 0,
      likes: 0,
    };

    const response = await fetch("http://localhost:8000/api/posts/", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${user.token}`,
      },
      body: JSON.stringify(postData),
    });
    if (response.ok) {
      alert("게시글 작성 완료!");
      navigate("/");
    } else {
      const error = await response.json();
      if (response.status === 401) {
        alert("세션이 만료되었습니다. 다시 로그인해주세요.");
        localStorage.removeItem("user");
        navigate("/login");
      } else {
        alert(error.detail || "게시글 작성 실패");
      }
    }
  };
  return (
    <div className="min-h-screen flex flex-col relative overflow-hidden">
      <RetroEffects />
      <Header />
      <main className="flex-grow max-w-3xl mx-auto px-4 py-8 w-full">
        <div className="bezel rounded-xl p-3 bg-[#0e131a] h-full">
          <div className="pixel-border rounded-lg p-4 sm:p-6 bg-[#0a1712] h-full flex flex-col">
            <h1 className="retro-font text-2xl md:text-3xl text-[#2ce6a4] glow mb-6">
              WRITE A POST
            </h1>
            <div className="space-y-4 flex-grow flex flex-col">
              <input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="제목을 입력하세요"
                className="w-full px-3 py-2 bg-[#0e131a] border border-[#2ce6a4]/40 focus:outline-none focus:border-[#2ce6a4] retro-font text-lg"
              />
              <textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="내용을 입력하세요"
                rows={12}
                className="w-full px-3 py-2 bg-[#0e131a] border border-[#2ce6a4]/40 focus:outline-none focus:border-[#2ce6a4] retro-font text-sm flex-grow"
              />
              <div className="flex flex-col gap-2 pt-2">
                <input
                  value={tags}
                  onChange={(e) => setTags(e.target.value)}
                  placeholder="태그, 쉼표로, 구분 (예: 리액트, 파이썬)"
                  className="w-full px-3 py-2 bg-[#0e131a] border border-[#2ce6a4]/40 focus:outline-none focus:border-[#2ce6a4] retro-font text-sm"
                />
                {tags && (
                  <div className="retro-font text-xs text-[#a8ffd9] opacity-70">
                    미리보기: {tags.split(",").map((tag) => `#${tag.trim().replace(/^#+/, "")}`).filter((tag) => tag !== "#").join(", ")}
                  </div>
                )}
                <div className="flex justify-end">
                  <button
                    onClick={handleSubmit}
                    className="retro-font text-xs px-4 py-2 btn-90s bg-[#a8ffd9] text-[#0b0e13]"
                  >
                    업로드
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
