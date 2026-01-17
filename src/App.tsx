import { useState } from "react";
import { BlogList } from "./components/BlogList";
import { BlogDetail } from "./components/BlogDetail";
import { Blog } from "./types";
import { Button } from "./components/ui/button"; 
import { Footer } from "./components/Footer";
import { CreateBlogForm } from "./components/CreateBlogForm";

export default function App() {
  const [selectedBlog, setSelectedBlog] = useState<Blog | null>(null);
  const [showForm, setShowForm] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans text-slate-900 w-screen">
      
      <header className="bg-white border-b sticky top-0 z-20 w-full">
        <div className="container mx-auto px-4 md:px-6 py-4 flex justify-between items-center max-w-360">
          <div className="flex items-center gap-2">
            <div className="bg-purple-600 text-white p-1 rounded font-bold">CA</div>
            <span className="font-bold text-xl tracking-tight">MONK</span>
          </div>

          <nav className="hidden lg:flex gap-8 text-sm font-medium text-gray-600">
            <a href="#" className="hover:text-purple-600">Tools</a>
            <a href="#" className="hover:text-purple-600">Practice</a>
            <a href="#" className="hover:text-purple-600">Job Board</a>
          </nav>

          <div className="flex items-center gap-2 md:gap-4">

            <Button 
              onClick={() => {
                setShowForm(!showForm);
                if (!showForm) setSelectedBlog(null); 
              }}
              className="border-purple-600 text-purple-600 border-2 bg-transparent hover:bg-purple-50 text-xs md:text-sm px-3 md:px-6"
            >
              {showForm ? "Close" : "Create Post"}
            </Button>

            <Button className="bg-purple-600 text-white px-4 md:px-6 hidden sm:block">Profile</Button>
          </div>
        </div>
      </header>

      <div className={`bg-white pb-8 pt-10 md:pb-12 md:pt-16 text-center border-b ${selectedBlog ? 'hidden md:block' : 'block'}`}>
        <h1 className="text-3xl md:text-5xl font-extrabold mb-4 px-4">CA Monk Blog</h1>
        <p className="text-gray-500 max-w-2xl mx-auto px-6 text-sm md:text-base">
          Stay updated with the latest trends in finance, accounting, and career growth
        </p>
      </div>


      <main className="flex-1 w-full max-w-360 mx-auto px-4 md:px-6 py-6 md:py-8">
        
       
        {showForm && (
          <div className="mb-8 md:mb-12 bg-white rounded-2xl shadow-xl border-2 border-purple-100 overflow-hidden">
            <CreateBlogForm onSuccess={() => setShowForm(false)} />
          </div>
        )}

       
        {selectedBlog && (
          <button 
            onClick={() => setSelectedBlog(null)}
            className="md:hidden flex items-center gap-2 text-purple-600 font-bold mb-4"
          >
            ← Back to Articles
          </button>
        )}

        <div className="flex flex-col lg:flex-row gap-8 items-start">
          
         
          <aside className={`w-full lg:w-87.5 shrink-0 ${selectedBlog ? 'hidden lg:block' : 'block'}`}>
              <h2 className="font-bold text-xl mb-6 flex items-center gap-2">
                <span className="w-1 h-6 bg-purple-600 rounded-full"></span>
                Latest Articles
              </h2>
              <BlogList onSelectBlog={setSelectedBlog} selectedId={selectedBlog?.id} />
          </aside>

        
          <section className={`flex-1 w-full bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden ${!selectedBlog ? 'hidden md:block' : 'block'}`}>
            {selectedBlog ? (
              <BlogDetail blog={selectedBlog} />
            ) : (
              <div className="min-h-[50vh] flex flex-col items-center justify-center text-gray-400 p-12 text-center">
                <p className="text-lg font-medium">Select an article to read</p>
                <p className="text-sm mt-1">Pick an interesting topic from the list</p>
              </div>
            )}
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}