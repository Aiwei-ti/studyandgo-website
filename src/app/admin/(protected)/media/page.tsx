import { prisma } from "@/lib/prisma";
import MediaUploadButton from "@/components/admin/MediaUploadButton";
import MediaDeleteButton from "@/components/admin/MediaDeleteButton";

export default async function AdminMediaPage() {
  const media = await prisma.media.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">媒体库</h1>
        <MediaUploadButton />
      </div>

      {media.length === 0 ? (
        <div className="p-8 text-center rounded-xl border border-dashed border-[var(--border)]">
          <p className="text-[var(--muted)]">暂无媒体文件</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {media.map((item) => (
            <div
              key={item.id}
              className="group relative rounded-xl border border-[var(--border)] overflow-hidden bg-[var(--card)]"
            >
              {item.mimeType.startsWith("image/") ? (
                <img
                  src={item.url}
                  alt={item.alt || item.filename}
                  className="w-full h-32 object-cover"
                />
              ) : (
                <div className="w-full h-32 flex items-center justify-center text-[var(--muted)] text-sm">
                  {item.mimeType}
                </div>
              )}
              <div className="p-2">
                <p className="text-xs truncate">{item.filename}</p>
                <p className="text-xs text-[var(--muted)]">
                  {(item.size / 1024).toFixed(1)} KB
                </p>
              </div>
              <div className="absolute top-1 right-1 opacity-0 group-hover:opacity-100 transition-opacity">
                <MediaDeleteButton id={item.id} filename={item.filename} />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
