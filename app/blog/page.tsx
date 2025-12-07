"use client";  // 클라이언트 컴포넌트로 지정

import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';  // Navbar 임포트

interface Post {
  id: number;
  title: string;
  description: string;
  link: string;
  comments: string[];  // 댓글 배열 추가
}

export default function BlogPage() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [newPostTitle, setNewPostTitle] = useState('');
  const [newPostDescription, setNewPostDescription] = useState('');
  const [newComment, setNewComment] = useState('');
  
  // 컴포넌트가 마운트된 후, 데이터를 가져옵니다.
  useEffect(() => {
    async function fetchPosts() {
      try {
        const res = await fetch('/data/posts.json');  // 클라이언트에서 JSON 파일을 가져옵니다
        const data = await res.json();
        setPosts(data);
      } catch (error) {
        console.error('Error fetching posts:', error);
      } finally {
        setIsLoading(false);
      }
    }

    fetchPosts();
  }, []);

  const handleNewPostSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // 새로운 포스트 객체 생성
    const newPost = {
      id: posts.length + 1,  // 새로운 ID는 기존 포스트 수를 기준으로 증가
      title: newPostTitle,
      description: newPostDescription,
      link: '',  // 링크는 비워두기
      comments: []  // 새 포스트에는 처음엔 댓글이 없습니다
    };

    setPosts([...posts, newPost]);  // 새로운 포스트를 추가
    setNewPostTitle('');  // 입력 초기화
    setNewPostDescription('');
  };

  const handleAddComment = (postId: number) => {
    const postIndex = posts.findIndex(post => post.id === postId);
    if (postIndex === -1) return;

    const updatedPosts = [...posts];
    updatedPosts[postIndex].comments.push(newComment);  // 해당 포스트에 댓글 추가

    setPosts(updatedPosts);  // 포스트 리스트 업데이트
    setNewComment('');  // 댓글 입력 초기화
  };

  if (isLoading) {
    return <div>로딩 중...</div>;
  }

  return (
    <div>
      <Navbar />  {/* 네비게이션 바 추가 */}
      <main className="p-10 max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold">블로그 글</h1>

        {/* 글 작성 폼 */}
        <div className="mt-10">
          <h2 className="text-2xl font-semibold">새 글 작성</h2>
          <form onSubmit={handleNewPostSubmit} className="space-y-4">
            <input
              type="text"
              value={newPostTitle}
              onChange={(e) => setNewPostTitle(e.target.value)}
              placeholder="제목"
              className="w-full p-2 border border-gray-300 rounded"
              required
            />
            <textarea
              value={newPostDescription}
              onChange={(e) => setNewPostDescription(e.target.value)}
              placeholder="내용"
              className="w-full p-2 border border-gray-300 rounded"
              required
            />
            <button type="submit" className="px-4 py-2 bg-blue-500 text-white rounded">
              글 작성
            </button>
          </form>
        </div>

        {/* 기존 글 목록 */}
        <ul className="mt-6 space-y-6">
          {posts.map((post) => (
            <li key={post.id}>
              <h2 className="text-2xl font-semibold">{post.title}</h2>
              <p>{post.description}</p>

              {/* 댓글 폼 */}
              <div className="mt-4">
                <input
                  type="text"
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  placeholder="댓글 달기..."
                  className="w-full p-2 border border-gray-300 rounded"
                />
                <button
                  onClick={() => handleAddComment(post.id)}
                  className="mt-2 px-4 py-2 bg-green-500 text-white rounded"
                >
                  댓글 작성
                </button>
              </div>

              {/* 댓글 리스트 */}
              {post.comments.length > 0 && (
                <div className="mt-4">
                  <h3 className="text-xl font-semibold">댓글</h3>
                  <ul className="space-y-2">
                    {post.comments.map((comment, index) => (
                      <li key={index} className="text-sm">{comment}</li>
                    ))}
                  </ul>
                </div>
              )}
            </li>
          ))}
        </ul>
      </main>
    </div>
  );
}
