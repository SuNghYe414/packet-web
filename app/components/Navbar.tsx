"use client";  // 클라이언트 컴포넌트로 지정

import Link from 'next/link';  // 페이지 간 이동을 위한 Link 사용

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="container">
        <Link href="/" className="logo">
          <h1>My Website</h1>
        </Link>
        <ul className="nav-links">
          <li>
            <Link href="/projects">프로젝트</Link>
          </li>
          <li>
            <Link href="/blog">블로그</Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}
