export const dynamic = "force-dynamic";
import { prisma } from "@/lib/prisma";
import MarkdownRenderer from "@/components/markdown/MarkdownRenderer";

export default async function AcademicPage() {
  const projects = await prisma.content.findMany({
    where: { type: "PROJECT", status: "PUBLISHED" },
    orderBy: { updatedAt: "desc" },
  });

  const courses = await prisma.content.findMany({
    where: { type: "PAGE", status: "PUBLISHED", slug: { contains: "course" } },
    orderBy: { order: "asc" },
  });

  const academicHome = await prisma.content.findFirst({
    where: { type: "PAGE", slug: "academic", status: "PUBLISHED" },
  });

  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-6">学术</h1>

      {academicHome && (
        <div className="mb-10 p-6 rounded-xl border border-[var(--border)] bg-[var(--card)]">
          <MarkdownRenderer content={academicHome.content} />
        </div>
      )}

      {/* Projects */}
      <h2 className="text-xl font-semibold mb-4">论文与项目</h2>
      {projects.length === 0 ? (
        <p className="text-[var(--muted)] text-sm mb-8">暂无项目</p>
      ) : (
        <div className="grid gap-3 mb-10">
          {projects.map((project) => (
            <a
              key={project.id}
              href={`/academic/${project.slug}`}
              className="block p-4 rounded-xl border border-[var(--border)] bg-[var(--card)] hover:border-[var(--primary)] transition-colors"
            >
              <h3 className="font-medium">{project.title}</h3>
              {project.summary && (
                <p className="text-sm text-[var(--muted)] mt-1">{project.summary}</p>
              )}
            </a>
          ))}
        </div>
      )}

      {/* Courses */}
      <h2 className="text-xl font-semibold mb-4">课程笔记</h2>
      {courses.length === 0 ? (
        <p className="text-[var(--muted)] text-sm">暂无课程笔记</p>
      ) : (
        <div className="grid gap-3">
          {courses.map((course) => (
            <a
              key={course.id}
              href={`/academic/${course.slug}`}
              className="block p-4 rounded-xl border border-[var(--border)] bg-[var(--card)] hover:border-[var(--primary)] transition-colors"
            >
              <h3 className="font-medium">{course.title}</h3>
              {course.summary && (
                <p className="text-sm text-[var(--muted)] mt-1">{course.summary}</p>
              )}
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
