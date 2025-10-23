import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import RetroEffects from "../components/RetroEffects";
import { useAuth } from "../context/AuthContext";
import LoadingPage from "./LoadingPage";

export default function EditPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [tags, setTags] = useState("");
  const [originalPost, setOriginalPost] = useState(null);
  const [loading, setLoading] = useState(true);
  // 기존 게시글 불러오기
  useEffect(() => {
    const fetchPost = async () => {
      try {
        const response = await fetch(`http://localhost:8000/api/posts/${id}`);
        if (response.ok) {
          const data = await response.json();
          // 본인 게시판인지 확인
          if (data.author_id !== user?.id) {
            alert("수정 권한이 없습니다");
            navigate(`/post/${id}`);
            return;
          }
          setOriginalPost(data);
          setTitle(data.title);
          setContent(data.content);
          setTags(data.tags.join(", "));
        } else {
          alert("게시글을 불러오는데 실패했습니다");
          navigate("/");
        }
      } catch (error) {
        console.error("Error:", error);
        alert("게시글 로딩 실패");
      } finally {
        setLoading(false);
      }
    };
    fetchPost();
  }, [id, user, navigate]);

  // 게시글 수정
  const handleSubmit = async () => {
    if (!title || !content) {
      alert("제목과 내용을 모두 입력해주세요");
      return;
    }

    const tagArray = tags
      .split(",")
      .map((tag) => tag.trim().replace(/^#+/, ""))
      .filter((tag) => tag.length > 0);

    const postData = {
      title,
      content,
      tags: tagArray,
      author_id: user.id,
      author_name: user.name,
      replies: originalPost.replies,
      likes: originalPost.likes,
    };
    try {
      const response = await fetch(`http://localhost:8000/api/posts/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${user.token}`,
        },
        body: JSON.stringify(postData),
      });

      if (response.ok) {
        alert("게시글이 수정되었습니다");
        navigate(`/post/${id}`);
      } else {
        alert("수정 실패");
      }
    } catch (error) {
      console.error("Error:", error);
      alert("게시글 수정 중 오류 발생");
    }
  };

  if (loading) {
    return <LoadingPage />;
  }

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
