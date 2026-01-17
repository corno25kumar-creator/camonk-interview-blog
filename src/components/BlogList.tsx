import { useQuery } from "@tanstack/react-query";
import { Blog } from "../types";
import { formatDistanceToNow } from "date-fns";
import { Badge } from "./ui/badge"; 

interface BlogListProps {
  onSelectBlog: (blog: Blog) => void;
  selectedId?: string | number;
}

export function BlogList({ onSelectBlog, selectedId }: BlogListProps) {
  const { data: blogs, isLoading, error } = useQuery<Blog[]>({
    queryKey: ["blogs"],
    queryFn: () => fetch("http://localhost:3001/blogs").then((res) => res.json()),
  });

  if (isLoading) return <div className="space-y-4">{/* Add skeletons here */}</div>;
  if (error) return <div className="text-red-500">Error loading blogs.</div>;

  return (
    <div className="flex flex-col gap-4">
      {blogs?.map((blog) => (
        <div
          key={blog.id}
          onClick={() => onSelectBlog(blog)}
          className={`
            group p-4 rounded-xl cursor-pointer transition-all border
            ${selectedId === blog.id 
              ? "bg-purple-50 border-purple-200 shadow-sm" 
              : "bg-white border-transparent hover:border-gray-200 hover:shadow-md"}
          `}
        >
          {/* Header: Category & Time */}
          <div className="flex justify-between items-start mb-2">
            <div className="flex gap-2 flex-wrap">
                {blog.category.map(c => (
                     <Badge key={c} variant="secondary" className="text-xs font-bold text-purple-700 bg-purple-100 hover:bg-purple-200">
                        {c}
                     </Badge>
                ))}
            </div>
            <span className="text-[10px] text-gray-400 whitespace-nowrap">
              {blog.date ? formatDistanceToNow(new Date(blog.date)) + " ago" : "Recently"}
            </span>
          </div>

          {/* Title */}
          <h3 className={`font-bold text-base mb-1 leading-snug group-hover:text-purple-700 ${selectedId === blog.id ? "text-purple-800" : "text-gray-900"}`}>
            {blog.title}
          </h3>

          {/* Description snippet */}
          <p className="text-gray-500 text-xs line-clamp-2 leading-relaxed">
            {blog.description}
          </p>
        </div>
      ))}
    </div>
  );
}