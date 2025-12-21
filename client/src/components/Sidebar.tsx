import { Plus, Trash2, Code2, Search, ChevronRight } from "lucide-react";
import { type Snippet } from "@shared/schema";
import { cn } from "@/lib/utils";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface SidebarProps {
  snippets: Snippet[];
  activeId: number | null;
  onSelect: (snippet: Snippet) => void;
  onNew: () => void;
  onDelete: (id: number) => void;
  isLoading: boolean;
}

export function Sidebar({ snippets, activeId, onSelect, onNew, onDelete, isLoading }: SidebarProps) {
  const [search, setSearch] = useState("");

  const filteredSnippets = snippets.filter(s => 
    s.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="w-72 border-r border-border bg-card flex flex-col h-full overflow-hidden">
      {/* Header */}
      <div className="p-4 border-b border-border/50 bg-background/30 backdrop-blur-sm sticky top-0 z-10">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2 text-primary">
            <Code2 className="w-5 h-5" />
            <span className="font-bold tracking-tight">PyRunner</span>
          </div>
          <button
            onClick={onNew}
            className="p-1.5 rounded-md hover:bg-primary/10 hover:text-primary transition-colors duration-200"
            title="New Snippet"
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>
        
        <div className="relative">
          <Search className="absolute left-2.5 top-2.5 w-4 h-4 text-muted-foreground" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search snippets..."
            className="w-full bg-muted/50 border border-transparent focus:border-primary/50 focus:bg-background rounded-md py-2 pl-9 pr-3 text-sm transition-all duration-200 focus:outline-none"
          />
        </div>
      </div>

      {/* List */}
      <div className="flex-1 overflow-y-auto p-2 scrollbar-thin">
        {isLoading ? (
          <div className="space-y-2 p-2">
            {[1, 2, 3].map(i => (
              <div key={i} className="h-10 bg-muted/50 rounded-md animate-pulse" />
            ))}
          </div>
        ) : filteredSnippets.length === 0 ? (
          <div className="p-8 text-center text-muted-foreground text-sm">
            {search ? "No matches found" : "No snippets yet. Create one!"}
          </div>
        ) : (
          <div className="space-y-1">
            <AnimatePresence initial={false}>
              {filteredSnippets.map((snippet) => (
                <motion.div
                  key={snippet.id}
                  layout
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                >
                  <div
                    onClick={() => onSelect(snippet)}
                    className={cn(
                      "group flex items-center justify-between p-3 rounded-md cursor-pointer transition-all duration-200 border border-transparent",
                      activeId === snippet.id
                        ? "bg-primary/10 text-primary border-primary/20 shadow-sm"
                        : "text-muted-foreground hover:bg-muted/50 hover:text-foreground"
                    )}
                  >
                    <div className="flex flex-col truncate min-w-0">
                      <span className="font-medium truncate text-sm">{snippet.title}</span>
                      <span className="text-[10px] opacity-60 font-mono mt-0.5">
                        {new Date(snippet.createdAt || Date.now()).toLocaleDateString()}
                      </span>
                    </div>
                    
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        if (confirm("Are you sure you want to delete this snippet?")) {
                          onDelete(snippet.id);
                        }
                      }}
                      className={cn(
                        "opacity-0 group-hover:opacity-100 p-1.5 rounded hover:bg-destructive/20 hover:text-destructive transition-all",
                        activeId === snippet.id && "opacity-100"
                      )}
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>
      
      {/* Footer */}
      <div className="p-4 border-t border-border/50 text-[10px] text-muted-foreground text-center bg-background/30">
        Python 3.10 Runtime
      </div>
    </div>
  );
}
