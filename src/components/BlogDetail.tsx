import { Blog } from "../types";
import { Button } from "./ui/button";

// 1. Fix: Define the interface that was missing
interface BlogDetailProps {
  blog: Blog;
}

export function BlogDetail({ blog }: BlogDetailProps) {
  return (
    <div className="animate-in fade-in duration-500">
      <img
        src={blog.coverImage}
        alt={blog.title}
        className="w-full h-75 md:h-112.5 object-cover"
      />
      
      <div className="p-6 md:p-12 max-w-4xl mx-auto">
        <div className="flex gap-2 mb-4">
          {/* 2. Fix: Explicitly type 'cat' as a string to stop the 'any' error */}
          {blog.category.map((cat: string) => (
            <span key={cat} className="text-xs font-bold text-purple-600 uppercase tracking-widest">
              {cat}
            </span>
          ))}
        </div>

        <h2 className="text-3xl md:text-5xl font-black mb-8 leading-tight text-gray-900">
          {blog.title}
        </h2>

        {/* Metadata Box */}
        <div className="grid grid-cols-3 gap-2 bg-gray-50 border border-gray-100 rounded-xl p-6 mb-10 text-center">
            <div>
                <p className="text-[10px] uppercase text-gray-400 font-bold mb-1">Category</p>
                <p className="font-bold text-sm truncate">{blog.category[0] || "General"}</p>
            </div>
            <div className="border-x border-gray-200">
                <p className="text-[10px] uppercase text-gray-400 font-bold mb-1">Read Time</p>
                <p className="font-bold text-sm">5 Mins</p>
            </div>
            <div>
                <p className="text-[10px] uppercase text-gray-400 font-bold mb-1">Date</p>
                <p className="font-bold text-sm">Oct 24, 2023</p>
            </div>
        </div>

        <div className="prose prose-purple max-w-none">
          <p className="text-gray-700 leading-relaxed text-lg whitespace-pre-wrap font-serif">
            {blog.content}
          </p>
        </div>
      </div>
    </div>
  );
}