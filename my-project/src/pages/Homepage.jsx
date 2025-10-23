import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Hero from "../components/Hero";
import PostList from "../components/PostList";
import Sidebar from "../components/Sidebar";
import RetroEffects from "../components/RetroEffects";
import LoadingPage from "./LoadingPage";
import Pagination from "../components/Pagination";
import SearchFilter from "../components/SearchFilter";

// Retro Anime & Manga Fan Forum — 90s BBS Style
// Tech: React + Tailwind

export default function Homepage() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [totalPages, setTotalPages] = useState(1);
  const [searchParams, setSearchParams] = useSearchParams();

  const currentPage = parseInt(searchParams.get("page") || "1");
  const searchQuery = searchParams.get("search") || "";
  const tagFilter = searchParams.get("tag") || "";
  const sortOrder = searchParams.get("sort") || "latest";

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const params = new URLSearchParams({
          page: currentPage,
          limit: 4,
          sort: sortOrder,
        });
        if (searchQuery) params.append("search", searchQuery);
        if (tagFilter) params.append("tag", tagFilter);

        const response = await fetch(
          `http://localhost:8000/api/posts/?${params.toString()}`
        );
        if (response.ok) {
          const data = await response.json();
          setTotalPages(data.total_pages);
          setPosts(data.posts);
        } else {
          const errorText = await response.text();
          console.error("게시글 로딩 실패:", response.status, errorText);
          alert(`게시글 로딩 실패: ${response.status}`);
        }
      } catch (error) {
        console.error("Error fetching data:", error);
        alert(`서버 연결 실패: ${error.message}`);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [currentPage, searchQuery, tagFilter, sortOrder]);

  const handlePageChange = (page) => {
    const params = { page: page.toString() };
    if (searchQuery) params.search = searchQuery;
    if (tagFilter) params.tag = tagFilter;
    if (sortOrder !== "latest") params.sort = sortOrder;
    setSearchParams(params);
  };

  const handleSearch = (search) => {
    const params = { page: "1" };
    if (search) params.search = search;
    if (tagFilter) params.tag = tagFilter;
    if (sortOrder !== "latest") params.sort = sortOrder;
    setSearchParams(params);
  };

  const handleFilter = ({ sort }) => {
    const params = { page: "1" };
    if (searchQuery) params.search = searchQuery;
    if (tagFilter) params.tag = tagFilter;
    if (sort !== "latest") params.sort = sort;
    setSearchParams(params);
  };

  if (loading) {
    return <LoadingPage />;
  }
  return (
    <div className="min-h-screen relative overflow-hidden">
      <RetroEffects />
      {/* Top bar */}
      <Header />
      {/* Hero */}
      <Hero />
      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 py-8 grid lg:grid-cols-[1fr_320px] gap-6">
        <div>
          <SearchFilter onSearch={handleSearch} onFilter={handleFilter} />
          <PostList posts={posts} />
        </div>
        {/* Sidebar */}
        <Sidebar />
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={handlePageChange}
        />
      </main>
      {/* Footer */}
      <Footer />
    </div>
  );
}
