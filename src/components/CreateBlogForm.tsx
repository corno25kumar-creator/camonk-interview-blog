import React, { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Button } from "./ui/button";

interface CreateBlogFormProps {
  onSuccess: () => void;
}

export function CreateBlogForm({ onSuccess }: CreateBlogFormProps) {
  const queryClient = useQueryClient();
  const [formData, setFormData] = useState({
    title: "",
    category: "",
    description: "",
    coverImage: "https://images.pexels.com/photos/6801648/pexels-photo-6801648.jpeg",
    content: "",
  });

  const mutation = useMutation({
    mutationFn: (newBlog: any) =>
      fetch("http://localhost:3001/blogs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...newBlog,
          category: newBlog.category.split(",").map((c: string) => c.trim().toUpperCase()),
          date: new Date().toISOString(),
        }),
      }).then((res) => res.json()),
    onSuccess: () => {
      // ✅ Requirement: Invalidate queries after successful creation
      queryClient.invalidateQueries({ queryKey: ["blogs"] });
      onSuccess();
      alert("Blog published successfully!");
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    mutation.mutate(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="p-6 md:p-8 space-y-4">
      <h2 className="text-2xl font-bold text-purple-700">Create New Post</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <input
          required
          placeholder="Blog Title"
          className="p-3 border rounded-lg outline-none focus:ring-2 focus:ring-purple-500"
          value={formData.title}
          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
        />
        <input
          placeholder="Categories (e.g. FINANCE, TECH)"
          className="p-3 border rounded-lg outline-none focus:ring-2 focus:ring-purple-500"
          value={formData.category}
          onChange={(e) => setFormData({ ...formData, category: e.target.value })}
        />
      </div>
      <textarea
        required
        placeholder="Short Description"
        rows={2}
        className="w-full p-3 border rounded-lg outline-none focus:ring-2 focus:ring-purple-500"
        value={formData.description}
        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
      />
      <textarea
        required
        placeholder="Full Blog Content"
        rows={6}
        className="w-full p-3 border rounded-lg outline-none focus:ring-2 focus:ring-purple-500"
        value={formData.content}
        onChange={(e) => setFormData({ ...formData, content: e.target.value })}
      />
      <div className="flex gap-4">
        <Button type="submit" disabled={mutation.isPending} className="bg-purple-600 text-white flex-1">
          {mutation.isPending ? "Publishing..." : "Publish Article"}
        </Button>
        <Button type="button" onClick={onSuccess} className="bg-gray-100 text-gray-600">Cancel</Button>
      </div>
    </form>
  );
}