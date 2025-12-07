"use client";  // 클라이언트 컴포넌트로 지정

import { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';  // Navbar 임포트

interface Project {
  id: number;
  title: string;
  description: string;
  link: string;
}

export default function ProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // 컴포넌트가 마운트된 후, 데이터를 가져옵니다.
  useEffect(() => {
    async function fetchProjects() {
      try {
        const res = await fetch('/data/projects.json');  // 클라이언트에서 JSON 파일을 가져옵니다
        const data = await res.json();
        setProjects(data);
      } catch (error) {
        console.error('Error fetching projects:', error);
      } finally {
        setIsLoading(false);
      }
    }

    fetchProjects();
  }, []);

  if (isLoading) {
    return <div>로딩 중...</div>;
  }

  return (
    <div>
      <Navbar />  {/* 네비게이션 바 추가 */}
      <main className="p-10 max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold">프로젝트</h1>
        <ul className="mt-6 space-y-6">
          {projects.map((project) => (
            <li key={project.id}>
              <h2 className="text-2xl font-semibold">{project.title}</h2>
              <p>{project.description}</p>
              <a
                href={project.link}
                className="text-blue-600 underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                프로젝트 링크
              </a>
            </li>
          ))}
        </ul>
      </main>
    </div>
  );
}
