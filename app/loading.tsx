export default function Loading() {
  return (
    <div className="min-h-screen flex bg-background text-foreground">
      <aside className="w-64 border-r p-6 hidden md:flex flex-col fixed h-screen">
        <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded mb-4 w-3/4 animate-pulse" />
        <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded mb-2 w-full animate-pulse" />
        <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded mb-2 w-5/6 animate-pulse" />
      </aside>

      <main className="flex-1 md:ml-64 px-4 py-6">
        <div className="max-w-2xl mx-auto space-y-6">
          <div className="h-48 bg-gray-200 dark:bg-gray-800 rounded-xl animate-pulse" />
          <div className="h-4 bg-gray-200 dark:bg-gray-800 rounded w-3/4 animate-pulse" />
          <div className="h-4 bg-gray-200 dark:bg-gray-800 rounded w-5/6 animate-pulse" />
          <div className="h-48 bg-gray-200 dark:bg-gray-800 rounded-xl animate-pulse" />
          <div className="h-4 bg-gray-200 dark:bg-gray-800 rounded w-2/3 animate-pulse" />
        </div>
      </main>

      <aside className="w-80 hidden lg:flex flex-col p-6 border-l max-h-screen">
        <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded mb-4 w-3/4 animate-pulse" />
        <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded mb-2 w-full animate-pulse" />
      </aside>
    </div>
  );
}
