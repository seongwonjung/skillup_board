import { useState, useEffect, use } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Header from "../components/Header";
import Footer from "../components/Footer";
import RetroEffects from "../components/RetroEffects";
import LoadingPage from "./LoadingPage";
export default function PostDetailPage() {
  const navigate = useNavigate();
  const { id: post_id } = useParams();
  const { user } = useAuth();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState("");
  const [isLiked, setIsLiked] = useState(false);

  // 게시글+댓글 불러오기
  useEffect(() => {
    const fetchData = async () => {
      try {
        // 게시글 조회
        const postRes = await fetch(
          `http://localhost:8000/api/posts/${post_id}`
        );
        if (postRes.ok) {
          const data = await postRes.json();
          console.log(data);
          setPost(data);
        } else {
          alert("게시글을 찾을 수 없습니다");
          navigate("/");
        }
        // 댓글 조회
        const commentRes = await fetch(
          `http://localhost:8000/comment/${post_id}/comments`
        );
        if (commentRes.ok) {
          const commentData = await commentRes.json();
          console.log(commentData);
          setComments(commentData);
        }
        // 좋아요 상태 확인
        if (user) {
          const likeRes = await fetch(
            `http://localhost:8000/api/likes/${post_id}/check?user_id=${user.id}`
          );
          if (likeRes.ok) {
            const likeData = await likeRes.json();
            setIsLiked(likeData.liked);
          }
        }
      } catch (error) {
        console.error("Error:", error);
        alert("로딩 실패");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [post_id, navigate]);

  // 삭제 함수
  const handleDelete = async () => {
    if (!window.confirm("정말 삭제하시겠습니까?")) return;

    try {
      const response = await fetch(
        `http://localhost:8000/api/posts/${post_id}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${user.token}`,
          },
        }
      );
      if (response.ok) {
        alert("게시글이 삭제되었습니다.");
        navigate("/");
      } else {
        alert("삭제 실패");
      }
    } catch (error) {
      console.error("Error:", error);
      alert("삭제 중 오류 발생");
    }
  };

  // 댓글 작성
  const handleCommentSubmit = async () => {
    if (!user) {
      alert("로그인이 필요합니다");
      navigate("/login");
      return;
    }
    if (!newComment.trim()) {
      alert("댓글 내용을 입력하세요");
      return;
    }

    try {
      const response = await fetch(`http://localhost:8000/comment/${post_id}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${user.token}`,
        },
        body: JSON.stringify({
          post_id: post_id,
          content: newComment,
          author_id: user.id,
          author_name: user.name,
        }),
      });

      if (response.ok) {
        // 댓글 목록 새로고침
        const commentsData = await response.json();
        setComments([commentsData.comment, ...comments]);
        setNewComment("");
        setPost({ ...post, replies: post.replies + 1 });
      } else {
        alert("댓글 작성 실패");
      }
    } catch (error) {
      console.error("Error:", error);
      alert("댓글 작성 중 오류 발생");
    }
  };

  // 댓글 삭제
  const handleCommentDelete = async (commentId) => {
    if (!window.confirm("정말 삭제하시겠습니까?")) return;

    try {
      const response = await fetch(
        `http://localhost:8000/comment/comments/${commentId}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${user.token}`,
          },
        }
      );

      if (response.ok) {
        // 댓글 목록에서 제거
        setComments(comments.filter((c) => c._id !== commentId));
        // 게시글 replies 수 감소
        setPost({ ...post, replies: post.replies - 1 });
      } else {
        alert("댓글 삭제 실패");
      }
    } catch (error) {
      console.error("Error:", error);
      alert("댓글 삭제 중 오류 발생");
    }
  };

  // 좋아요 토글
  const handleLikeToggle = async () => {
    if (!user) {
      alert("로그인이 필요합니다");
      return;
    }
    try {
      const response = await fetch(
        `http://localhost:8000/api/likes/${post_id}?user_id=${user.id}`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${user.token}`,
          },
        }
      );
      if (response.ok) {
        const data = await response.json();
        setIsLiked(data.liked);
        const postRes = await fetch(
          `http://localhost:8000/api/posts/${post_id}`
        );
        if (postRes.ok) {
          const updatePost = await postRes.json();
          setPost(updatePost);
        }
      }
    } catch (error) {
      console.error("Error:", error);
    }
  };

  if (loading) {
    return <LoadingPage />;
  }

  // 본인 게시글인지 확인
  const isAuthor = user && post && user.id === post.author_id;

  return (
    <div className="min-h-screen relative overflow-hidden">
      <RetroEffects />
      <Header />

      <main className="max-w-4xl mx-auto px-4 py-8">
        <div className="bezel rounded-xl p-3 bg-[#0e131a]">
          <div className="pixel-border rounded-lg p-6 bg-[#0a1712]">
            {/* 제목 */}
            <h1 className="retro-font text-2xl md:text-3xl text-[#2ce6a4] glow mb-4">
              {post.title}
            </h1>

            {/* 작성자 정보 */}
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-[#2ce6a4]/30">
              <div className="retro-font text-sm opacity-70">
                <div className="mb-1">
                  <span className="text-[#a8ffd9]"> {post.author_name}</span>
                </div>
                <div>
                  <span>{post.updated_at}</span>
                </div>
              </div>

              {/* 본인 게시글이면 수정/삭제 버튼 */}
              {isAuthor && (
                <div className="flex gap-2">
                  <button
                    onClick={() => navigate(`/edit/${post_id}`)}
                    className="retro-font text-xs px-3 py-1 btn-90s bg-[#a8ffd9] text-[#0b0e13]"
                  >
                    수정
                  </button>
                  <button
                    onClick={handleDelete}
                    className="retro-font text-xs px-3 py-1 btn-90s bg-[#ff6b6b] text-[#0b0e13]"
                  >
                    삭제
                  </button>
                </div>
              )}
            </div>

            {/* 내용 */}
            <div className="retro-font text-base leading-relaxed mb-6 whitespace-pre-wrap">
              {post.content}
            </div>

            {/* 태그 */}
            <div className="flex flex-wrap gap-2 mb-6">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="retro-font text-xs px-2 py-1 bg-[#06281d] text-[#a8ffd9] rounded-sm"
                >
                  #{tag}
                </span>
              ))}
            </div>

            {/* 통계 */}
            <div className="flex items-center gap-3 mb-6">
              <div className="retro-font text-xs px-3 py-1.5 bg-[#0e131a] border border-[#2ce6a4]/30 rounded flex items-center gap-2">
                <span className="opacity-70">💬</span>
                <span className="text-[#a8ffd9]">{post.replies}</span>
              </div>
              <button
                onClick={handleLikeToggle}
                className={`retro-font text-xs px-3 py-1.5 rounded flex items-center gap-2 transition-all hover:scale-105 ${
                  isLiked
                    ? "bg-[#ff6b6b]/20 border border-[#ff6b6b] text-[#ff6b6b]"
                    : "bg-[#0e131a] border border-[#2ce6a4]/30 hover:border-[#2ce6a4] hover:bg-[#06281d]"
                }`}
              >
                <span className={isLiked ? "" : "opacity-70"}>❤</span>
                <span className={isLiked ? "" : "text-[#a8ffd9]"}>
                  {post.likes}
                </span>
              </button>
            </div>

            {/* 목록으로 버튼 */}
            <button
              onClick={() => navigate("/")}
              className="retro-font text-sm px-4 py-2 btn-90s bg-[#a8ffd9] text-[#0b0e13]"
            >
              목록으로
            </button>
            {/* 댓글 섹션 (게시글 안에 넣기) */}
            <div className="mt-8 border-t border-[#2ce6a4]/30 pt-6">
              <h2 className="retro-font text-xl text-[#2ce6a4] mb-4">
                댓글 {comments.length}개
              </h2>

              {/* 댓글 작성 폼 */}
              {user && (
                <div className="mb-6">
                  <textarea
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                    placeholder="댓글을 입력하세요..."
                    rows={3}
                    className="w-full px-3 py-2 bg-[#0e131a] border border-[#2ce6a4]/40 focus:outline-none focus:border-[#2ce6a4] retro-font text-sm"
                  />
                  <button
                    onClick={handleCommentSubmit}
                    className="mt-2 retro-font text-xs px-4 py-2 btn-90s bg-[#a8ffd9] text-[#0b0e13]"
                  >
                    댓글 작성
                  </button>
                </div>
              )}

              {/* 댓글 목록 */}
              <div className="space-y-4">
                {comments.map((comment) => (
                  <div key={comment._id} className="bg-[#0e131a] p-4 rounded">
                    <div className="flex items-start justify-between mb-2">
                      <div className="retro-font text-sm">
                        <span className="text-[#a8ffd9]">
                          {comment.author_name}
                        </span>
                        <span className="mx-2 opacity-50">•</span>
                        <span className="opacity-70 text-xs">
                          {comment.created_at}
                        </span>
                      </div>
                      {user && user.id === comment.author_id && (
                        <button
                          onClick={() => handleCommentDelete(comment._id)}
                          className="retro-font text-xs text-[#ff6b6b] hover:brightness-125"
                        >
                          삭제
                        </button>
                      )}
                    </div>
                    <p className="retro-font text-sm">{comment.content}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
