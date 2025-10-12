import { Github } from "lucide-react";
import Link from "next/link";

export default function Footer() {
    return (
        <footer className="border-t bg-zinc-50 py-6 dark:bg-transparent">
            <div className="mx-auto max-w-5xl px-6">
                <div className="flex flex-wrap justify-between gap-6">
                    <span className="text-muted-foreground order-last block text-center text-sm md:order-first">© {new Date().getFullYear()} Next Note, All rights reserved</span>
                    <Link href={"/"}>
                        <Github size={20}/>
                    </Link>
                </div>
            </div>
        </footer>
    )
}
