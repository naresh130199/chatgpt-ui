import { SendHorizontal, Paperclip, Mic, ArrowUp } from "lucide-react"
import { cn } from "@/lib/utils"

export function ChatArea() {
  return (
    <div className="flex-1 flex flex-col h-screen relative bg-background">
        {/* Header (Model Select) */}
        <div className="sticky top-0 z-10 p-3 flex items-center justify-between text-text-primary">
            <div className="flex items-center gap-2 cursor-pointer hover:bg-hover px-3 py-2 rounded-lg ml-2">
                <span className="text-lg font-medium text-text-secondary hover:text-text-primary transition-colors">ChatGPT 3.5</span>
            </div>
        </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 w-full mx-auto max-w-3xl pt-10 pb-32">
        <div className="space-y-8">
            {/* User Message */}
            <div className="flex w-full flex-col gap-1 items-end">
                <div className="bg-message-user text-text-primary px-5 py-3 rounded-3xl max-w-[80%]">
                    Can you create a chat UI for me?
                </div>
            </div>

            {/* AI Message */}
            <div className="flex w-full gap-4 items-start">
                 <div className="w-8 h-8 rounded-full border border-border flex items-center justify-center shrink-0">
                    <svg width="24" height="24" viewBox="0 0 41 41" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-text-primary scale-75">
                        <path d="M37.5324 16.8707C37.9808 15.5241 38.1363 14.0974 37.9886 12.6859C37.8409 11.2744 37.3934 9.91076 36.676 8.6871C35.9585 7.46344 34.9877 6.40778 33.8291 5.59253C32.6705 4.77728 31.3503 4.22062 29.9575 3.96025C28.5647 3.69988 27.1303 3.74177 25.7505 4.08298C24.3708 4.42419 23.0789 5.05677 21.9619 5.93766C20.8449 6.81855 19.9278 7.92716 19.2731 9.18788C18.6184 10.4486 18.2415 11.8315 18.1678 13.2435H18.1654V13.2657H13.6823L8.68551 16.1495L6.18776 20.4727L10.5109 22.9691L13.0073 18.6472H18.1685V18.6738C18.1218 20.089 18.4419 21.4988 19.1065 22.7937C19.7712 24.0886 20.7638 25.2349 22.0084 26.1447C23.253 27.0545 24.7176 27.7042 26.2905 28.0437C27.8633 28.3832 29.5034 28.4038 31.085 28.1039L33.9189 33.0118L40.4079 29.2662L37.574 24.3582L38.4554 22.8317L37.7818 21.6644L36.2576 22.5444L37.5324 16.8707ZM29.6963 8.35339C30.3448 8.35378 30.9882 8.52737 31.5645 8.85732C32.1408 9.18728 32.6305 9.66236 32.9863 10.2366C33.3421 10.8109 33.5519 11.4651 33.5954 12.1362C33.6388 12.8073 33.5144 13.4729 33.2343 14.0689L32.2227 15.8206H22.7725L24.8142 12.2858L27.1852 8.18182L29.6963 8.35339ZM24.2372 23.3601L22.2155 26.8617L17.218 23.9785L19.2397 20.4763C19.5204 19.8804 19.9576 19.3667 20.5097 18.9839C21.0617 18.6011 21.7099 18.3619 22.3912 18.2891C23.0725 18.2163 23.7645 18.3123 24.3999 18.5679C25.0353 18.8234 25.5929 19.2299 26.0191 19.7485L29.3518 13.9765L32.2355 18.9719L24.2372 23.3601ZM15.7448 29.5768L12.9103 24.6688L6.42194 28.4144L9.25642 33.3224L10.1378 34.8489L10.8108 36.0156L12.3356 35.1363L11.0608 40.8099C10.6124 42.1565 10.4568 43.5833 10.6046 44.5947C10.7523 45.6062 11.1998 46.97 11.9172 48.1936C12.6346 49.4172 13.6055 50.4729 14.7641 51.2881C15.9227 52.1033 17.2429 52.66 18.6356 52.9204C20.0284 53.1807 21.4628 53.1389 22.8427 52.7977C24.2224 52.4564 25.5143 51.8239 26.6312 50.943C27.7482 50.0621 28.6654 48.9535 29.32 47.6928C29.9747 46.4321 30.3517 45.0492 30.4253 43.6371V43.6149V43.5883H34.9084L39.9052 40.7045L42.403 36.3813L38.0798 33.8849L35.582 38.2081H30.4247V38.1815C30.4714 36.7663 30.1513 35.3565 29.4867 34.0617C28.822 32.7668 27.8293 31.6205 26.5847 30.7107C25.3402 29.8009 23.8756 29.1511 22.3027 28.8116C20.7299 28.4721 19.0898 28.4516 17.5081 28.7514L14.6743 23.8435L8.18526 27.5891L11.0191 32.4971L10.1378 34.0236L10.8114 35.1909L12.3356 34.3109L11.0608 40.8099ZM15.9689 45.2273C15.3204 45.2269 14.677 45.0533 14.1007 44.7233C13.5244 44.3934 13.0346 43.9183 12.6788 43.3441C12.323 42.7698 12.1133 42.1155 12.0698 41.4445C12.0264 40.7734 12.1507 40.1078 12.4308 39.5118L13.4424 37.7601H22.8927L20.8509 31.2949L18.4799 35.3989L15.9689 45.2273ZM24.356 33.5205L26.3777 30.0189L31.3752 32.9022L29.3535 36.4043C29.0728 37.0003 28.6356 37.514 28.0835 37.8967C27.5315 38.2795 26.8833 38.5187 26.202 38.5916C25.5206 38.6644 24.8286 38.5684 24.1932 38.3128C23.5578 38.0572 23.0002 37.6508 22.574 37.1321L19.2413 42.9042L16.3576 37.9087L24.356 33.5205Z" fill="currentColor"/>
                    </svg>
                 </div>
                 <div className="flex-1 text-text-primary mt-1">
                    Sure! I can help you with that. A chat UI typically consists of a sidebar for history and a main chat area. Would you like me to start with the layout code?
                 </div>
            </div>
        </div>
      </div>

      {/* Input Area */}
        <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-background via-background to-transparent pb-6 px-4">
            <div className="w-full max-w-3xl mx-auto">
                <div className="relative flex items-end gap-2 bg-input-bg p-3 rounded-2xl border border-transparent focus-within:border-border transition-colors">
                     <button className="p-2 text-text-secondary hover:text-text-primary hover:bg-hover rounded-full transition-colors">
                        <Paperclip size={20} />
                    </button>
                    <textarea 
                        className="flex-1 max-h-[200px] min-h-[24px] bg-transparent border-0 focus:ring-0 resize-none text-text-primary placeholder:text-text-secondary py-2"
                        placeholder="Message ChatGPT..."
                        rows={1}
                    />
                    <button className="p-2 bg-text-primary text-background rounded-full hover:opacity-90 transition-opacity disabled:opacity-50">
                        <ArrowUp size={20} />
                    </button>
                </div>
                 <div className="text-center text-xs text-text-secondary mt-2">
                    ChatGPT can make mistakes. Check important info.
                </div>
            </div>
        </div>
    </div>
  )
}
