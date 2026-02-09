import { Button } from "@/components/ui/button";
import ThemeToggle from "@/components/theme-toggle";
import { Folder, LucideHome, Search, Send, SquarePlay, User, LogOut } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import prisma from "@/lib/prisma";
import { PostCard } from "@/components/PostCard";
import { LikeButton } from "@/components/LikeButton";
import { CreatePost } from "@/components/CreatePost";
import { auth, signOut } from "@/lib/auth";

export default async function Home() {
  const session = await auth();
  
  const posts = await prisma.post.findMany({
    orderBy: { createdAt: "desc" },
    include: {
      user: true,
      likes: {
        where: { user: { email: session?.user?.email ?? undefined } },
      },
      _count: {
        select: { likes: true }
      }
    },
  });

  const handleSignOut = async () => {
    "use server";
    await signOut({ callbackUrl: "/" });
  };

  return (
    <div className="min-h-screen flex bg-background text-foreground">
     
      <aside className="w-64 border-r p-6 hidden md:flex flex-col fixed h-screen overflow-y-auto">
        <h1 className="text-2xl font-bold mb-8">📸 Photogram</h1>
        
        <nav className="flex-1 space-y-2">
          <Link href="/" className="flex items-center gap-3 hover:bg-secondary p-3 rounded-lg transition">
            <LucideHome size={24} />
            <span>Главная</span>
          </Link>
          <Link href="/posts" className="flex items-center gap-3 hover:bg-secondary p-3 rounded-lg transition">
            <Send size={24} />
            <span>Сообщения</span>
          </Link>
        </nav>

        <div className="border-t pt-4 space-y-2">
          <Link href="/profile" className="flex items-center gap-3 hover:bg-secondary p-3 rounded-lg transition">
            <User size={24} />
            <span>Профиль</span>
          </Link>
          
          {session ? (
            <Link href="/api/auth/signout?callbackUrl=/" className="flex items-center gap-3 hover:bg-secondary p-3 rounded-lg transition w-full">
              <LogOut size={24} />
              <span>Выйти</span>
            </Link>
          ) : (
            <Link href="/api/auth/signin" className="flex items-center gap-3 hover:bg-secondary p-3 rounded-lg transition">
              <LogOut size={24} />
              <span>Войти</span>
            </Link>
          )}
          
          <div className="flex items-center">
            <ThemeToggle />
          </div>
        </div>
      </aside>

      
      <main className="flex-1 md:ml-64 px-4 py-6">
        <div className="max-w-2xl mx-auto">
          {session ? (
            <CreatePost />
          ) : (
            <div className="border rounded-xl p-6 mb-6 text-center">
              <p className="mb-4">Войдите чтобы создавать посты</p>
              <Link href="/api/auth/signin">
                <Button>Войти</Button>
              </Link>
            </div>
          )}

        
          <div className="space-y-6">
            {posts.length > 0 ? (
              posts.map((post) => (
                <div key={post.id} className="border rounded-xl overflow-hidden">
                  <PostCard
                    post={{
                      createdAt: post.createdAt,
                      imageUrl: post.imageUrl,
                      caption: post.caption || "",
                      user: {
                        name: post.user.name || post.user.email.split('@')[0] || "Unknown",
                        image: post.user.image || "",
                      },
                    }}
                  />
                  {session && (
                    <div className="p-4 border-t space-y-3">
                      <LikeButton
                        postId={post.id.toString()}
                        isLiked={post.likes.length > 0}
                        likesCount={post._count?.likes || 0}
                      />
                    </div>
                  )}
                </div>
              ))
            ) : (
              <div className="border rounded-xl p-12 text-center">
                <p className="text-muted-foreground text-lg mb-4">Нет постов</p>
                <p className="text-sm text-muted-foreground">Будьте первыми, кто создаст пост!</p>
              </div>
            )}
          </div>
        </div>
      </main>

    
      {session && (
        <aside className="w-80 hidden lg:flex flex-col p-6 border-l max-h-screen overflow-y-auto">
          <h2 className="text-lg font-bold mb-4">Ваш профиль</h2>
          
       
          <div className="border rounded-lg p-4 mb-6">
            <div className="flex items-center gap-3 mb-4">
              {session.user?.image && (
                <div className="relative w-12 h-12 rounded-full overflow-hidden">
                  <Image
                    src={session.user.image}
                    alt="Profile"
                    fill
                    className="object-cover"
                  />
                </div>
              )}
              <div className="flex-1">
                <p className="font-semibold text-sm">{session.user?.name}</p>
                <p className="text-xs text-muted-foreground">{session.user?.email}</p>
              </div>
            </div>
            <Link href="/profile">
              <Button className="w-full" variant="outline">Просмотр профиля</Button>
            </Link>
          </div>

         
          <div className="space-y-3 text-sm border-t pt-4">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Всего постов:</span>
              <span className="font-semibold">{posts.filter(p => p.user.email === session.user?.email).length}</span>
            </div>
          </div>
        </aside>
      )}
    </div>
  );
}
