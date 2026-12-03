import { SquareArrowUpRightExitIcon } from "lucide-react";

export default function Button({ title, url, children }: { title: string; url: string; children: React.ReactNode }) {
    return (
        <a href={url}>
            <div className="flex items-center justify-between text-2xl font-semibold px-4 py-2 rounded-full border-2 border-foreground w-full">
                {children}
                <p>{title}</p>
                <SquareArrowUpRightExitIcon size={20} />
            </div>
        </a>
    )
}