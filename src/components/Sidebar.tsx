import Link from "next/link"
import { Plus, MessageSquare, User, MoreHorizontal, Settings, LogOut, PanelLeftClose } from "lucide-react"
import { cn } from "@/lib/utils"

export function Sidebar() {
  return (
    <div className="hidden md:flex w-[260px] flex-col bg-sidebar h-screen border-r border-transparent">
      <div className="p-3 pb-0">
        <button className="flex items-center gap-2 rounded-lg border border-border px-3 py-2 text-sm text-text-primary hover:bg-hover transition-colors w-full text-left">
          <Plus size={16} />
          <span>New chat</span>
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-3">
        <div className="text-xs font-semibold text-text-secondary py-2 px-3">Today</div>
        <div className="space-y-1">
          {["React Server Components", "Next.js App Router Guide", "Tailwind CSS v4 Features"].map((item, i) => (
            <button key={i} className="flex items-center gap-2 w-full rounded-lg px-3 py-2 text-sm text-text-primary hover:bg-hover transition-colors text-left overflow-hidden">
                <span className="truncate">{item}</span>
            </button>
          ))}
        </div>
        
        <div className="text-xs font-semibold text-text-secondary py-2 px-3 mt-4">Yesterday</div>
         <div className="space-y-1">
          {["Debugging useEffect", "Python Virtual Envs"].map((item, i) => (
            <button key={i} className="flex items-center gap-2 w-full rounded-lg px-3 py-2 text-sm text-text-primary hover:bg-hover transition-colors text-left overflow-hidden">
                <span className="truncate">{item}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="p-3 border-t border-border">
        <button className="flex items-center gap-3 rounded-lg px-3 py-3 text-sm text-text-primary hover:bg-hover transition-colors w-full text-left">
            <div className="w-8 h-8 rounded-full bg-purple-500 flex items-center justify-center text-white font-medium">
                NV
            </div>
            <div className="flex-1 font-medium">Naresh Vasuja</div>
        </button>
      </div>
    </div>
  )
}
