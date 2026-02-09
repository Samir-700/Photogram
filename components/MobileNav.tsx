"use client";

import Link from "next/link";
import { useSession, signIn, signOut } from "next-auth/react";
import { LucideHome, Send, User, PlusCircle, Sun, Moon } from "lucide-react";
import { useTheme } from "../providers/ThemeProvider";

export default function MobileNav() {
  const { data: session } = useSession();
  const { theme, setTheme } = useTheme();

  return (
    <nav className="fixed bottom-0 left-0 right-0 md:hidden bg-background border-t">
      <div className="max-w-2xl mx-auto flex justify-around py-2">
        <Link href="/" className="flex flex-col items-center text-xs text-muted-foreground">
          <LucideHome size={20} />
          <span>Главная</span>
        </Link>

        <Link href="/posts" className="flex flex-col items-center text-xs text-muted-foreground">
          <Send size={20} />
          <span>Пост</span>
        </Link>

        {session ? (
          <button
            onClick={() => signOut({ callbackUrl: "/" })}
            className="flex flex-col items-center text-xs text-muted-foreground"
          >
            <PlusCircle size={20} />
            <span>Выйти</span>
          </button>
        ) : (
          <button onClick={() => signIn()} className="flex flex-col items-center text-xs text-muted-foreground">
            <User size={20} />
            <span>Войти</span>
          </button>
        )}

        <Link href="/profile" className="flex flex-col items-center text-xs text-muted-foreground">
          <User size={20} />
          <span>Профиль</span>
        </Link>

        <button
          aria-label="Переключить тему"
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          className="flex flex-col items-center text-xs text-muted-foreground"
        >
          {theme === "dark" ? <Moon size={20} /> : <Sun size={20} />}
          <span>Тема</span>
        </button>
      </div>
    </nav>
  );
}
