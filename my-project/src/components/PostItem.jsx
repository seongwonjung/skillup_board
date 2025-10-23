import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

export default function PostItem({ post, index }) {
  const navigate = useNavigate();

  const handleTagClick = (e, tag) => {
    e.stopPropagation();
    window.location.href = `/?tag=${tag}`;
  };
  return (
    <motion.article
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.02, y: -4 }}
      transition={{ duration: 0.35, delay: index * 0.05 }}
      className="bezel rounded-xl p-3 bg-[#0e131a] hover:bg-[#0f151d] cursor-pointer"
      onClick={() => navigate(`/post/${post._id}`)}
    >
      <div className="pixel-border rounded-lg p-4 bg-[#0a1712]">
        <div className="flex items-start justify-between gap-4">
          <h3 className="retro-font text-base md:text-lg text-[#a8ffd9] leading-snug">
            {post.title}
          </h3>
          <div className="retro-font text-[10px] text-right opacity-70 min-w-[100px]">
            <div>{post.updated_at}</div>
            <div>by {post.author_name}</div>
          </div>
        </div>
        <p className="mt-2 text-sm opacity-80 line-clamp-2">{post.content}</p>
        <div className="mt-3 flex items-center justify-between">
          <div className="flex flex-wrap gap-2">
            {(post.tags || []).map((t) => (
              <button
                key={t}
                onClick={(e) => handleTagClick(e, t)}
                className="retro-font text-[10px] px-2 py-1 bg-[#06281d] text-[#a8ffd9] rounded-sm hover:bg-[#083826]"
              >
                #{t}
              </button>
            ))}
          </div>
          <div className="retro-font text-[10px] flex items-center gap-3 opacity-80">
            <span>💬 {post.replies}</span>
            <span>❤ {post.likes}</span>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
