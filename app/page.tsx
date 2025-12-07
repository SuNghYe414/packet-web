 
import Navbar from "./components/Navbar";

export default function Home() {
  return (
    <div>
      <Navbar />  {/* 네비게이션 바 추가 */}
      <main className="p-10 max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold text-indigo-600">Hello! I'm SungHye! 👋</h1>

        <section className="mt-10">
          <h2 className="text-2xl font-semibold">자기소개</h2>
          <p className="mt-2 text-gray-600">
            Next.js와 다양한 최신 웹 기술을 활용하여 웹 애플리케이션을 공부하는 학생입니다.
            <br />
            현재는 **Next.js**, **React**, **TypeScript** 등을 주로 사용하고 있습니다.
          </p>
        </section>

        <section className="mt-10">
          <h2 className="text-2xl font-semibold">🛠 기술 스택</h2>
          <ul className="list-disc ml-5 mt-2">
            <li>Next.js</li>
            <li>React</li>
            <li>HTML</li>
            <li>JavaScript</li>
            <li>CSS</li>
          </ul>
        </section>
      </main>
    </div>
  );
}
