import PostItem from "./PostItem";

export default function PostList({ posts }) {
  return (
    <section className="space-y-4">
      {posts.map((p, index) => (
        <PostItem key={p._id} post={p} index={index} />
      ))}
    </section>
  );
}
