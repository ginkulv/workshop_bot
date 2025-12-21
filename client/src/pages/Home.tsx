import { useState, useEffect } from "react";
import { useToast } from "@/hooks/use-toast";
import { Sidebar } from "@/components/Sidebar";
import { Editor } from "@/components/Editor";
import { Console } from "@/components/Console";
import { ActionToolbar } from "@/components/ActionToolbar";
import { useSnippets, useCreateSnippet, useDeleteSnippet, useRunCode, useSnippet } from "@/hooks/use-snippets";
import { ResizablePanelGroup, ResizablePanel, ResizableHandle } from "@/components/ui/resizable";
import { type Snippet } from "@shared/schema";

// Default starter code
const DEFAULT_CODE = `# Write your Python code here
def greet(name):
    return f"Hello, {name}!"

print(greet("Developer"))
print("Welcome to PyRunner.")
`;

export default function Home() {
  const { toast } = useToast();
  
  // Local state
  const [activeId, setActiveId] = useState<number | null>(null);
  const [code, setCode] = useState(DEFAULT_CODE);
  const [title, setTitle] = useState("Untitled Snippet");
  const [output, setOutput] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Queries & Mutations
  const { data: snippets = [], isLoading: isLoadingSnippets } = useSnippets();
  const { mutate: createSnippet, isPending: isCreating } = useCreateSnippet();
  const { mutate: deleteSnippet } = useDeleteSnippet();
  const { mutate: runCode, isPending: isRunning } = useRunCode();
  
  // If activeId changes, try to fetch fresh data if needed, but mostly we rely on the snippet list
  // However, for strict data consistency, we could fetch individual snippet detail:
  const { data: activeSnippetData } = useSnippet(activeId);

  // Sync editor with active snippet selection
  useEffect(() => {
    if (activeSnippetData) {
      setCode(activeSnippetData.code);
      setTitle(activeSnippetData.title);
      setOutput(activeSnippetData.output || null);
      setError(null);
    } else if (activeId === null) {
      // Keep current state or reset to default if explicit 'New' action triggered reset
    }
  }, [activeSnippetData, activeId]);

  const handleSelectSnippet = (snippet: Snippet) => {
    setActiveId(snippet.id);
  };

  const handleNewSnippet = () => {
    setActiveId(null);
    setCode(DEFAULT_CODE);
    setTitle("Untitled Snippet");
    setOutput(null);
    setError(null);
    toast({
      description: "Started a new snippet",
    });
  };

  const handleDeleteSnippet = (id: number) => {
    deleteSnippet(id, {
      onSuccess: () => {
        if (activeId === id) {
          handleNewSnippet();
        }
        toast({ title: "Deleted", description: "Snippet removed successfully" });
      },
    });
  };

  const handleRun = () => {
    setOutput(null);
    setError(null);
    runCode(code, {
      onSuccess: (data) => {
        setOutput(data.output);
        setError(data.error || null);
        if (data.error) {
          toast({ variant: "destructive", title: "Execution Error", description: "Check console output" });
        } else {
          toast({ title: "Success", description: "Code executed successfully" });
        }
      },
      onError: (err) => {
        setError(err.message);
        toast({ variant: "destructive", title: "Error", description: err.message });
      },
    });
  };

  const handleSave = () => {
    // If it's an existing snippet, technically we might want an 'update' endpoint
    // But per schema provided, we only have create/delete for full CRUD or simple "save as new" for now
    // NOTE: The schema has UpdateSnippetRequest, but routes manifest provided ONLY had list, get, create, delete.
    // I will implement "Create New Version" logic essentially, or create if new. 
    // Since routes.ts manifest didn't include PUT/PATCH, I'll treat every save as a new entry or just create.
    // Wait, let's double check the prompt constraints.
    // "routes_manifest... create, delete... get... list". No update endpoint in the manifest provided in the prompt.
    // So "Save" will effectively create a new snippet.
    
    createSnippet({
      title,
      code,
      output: output || undefined,
    }, {
      onSuccess: (newSnippet) => {
        setActiveId(newSnippet.id);
        toast({ title: "Saved", description: "Snippet saved successfully" });
      },
      onError: () => {
        toast({ variant: "destructive", title: "Error", description: "Failed to save snippet" });
      }
    });
  };

  return (
    <div className="flex h-screen bg-background text-foreground font-sans overflow-hidden">
      <Sidebar
        snippets={snippets}
        activeId={activeId}
        onSelect={handleSelectSnippet}
        onNew={handleNewSnippet}
        onDelete={handleDeleteSnippet}
        isLoading={isLoadingSnippets}
      />

      <div className="flex-1 flex flex-col min-w-0">
        <ActionToolbar
          onRun={handleRun}
          onSave={handleSave}
          isRunning={isRunning}
          isSaving={isCreating}
          title={title}
          onTitleChange={setTitle}
        />

        <div className="flex-1 relative">
          <ResizablePanelGroup direction="vertical">
            <ResizablePanel defaultSize={70} minSize={30}>
              <Editor
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="Type your Python code here..."
                label="PYTHON"
                className="h-full"
              />
            </ResizablePanel>
            
            <ResizableHandle withHandle className="bg-border" />
            
            <ResizablePanel defaultSize={30} minSize={10}>
              <Console
                output={output}
                error={error}
                isRunning={isRunning}
              />
            </ResizablePanel>
          </ResizablePanelGroup>
        </div>
      </div>
    </div>
  );
}
