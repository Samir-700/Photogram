"use client";

import Image from "next/image";
import { useState } from "react";

type User = {
  name?: string | null;
  email?: string | null;
  image?: string | null;
};

export default function ProfileCard({ user }: { user: User }) {
  const [editing, setEditing] = useState(false);

  return (
    <div className="w-full max-w-md bg-white rounded-2xl shadow-lg overflow-hidden">
      <div className="bg-gradient-to-r from-indigo-500 to-purple-600 h-32 relative">
        <div className="absolute -bottom-12 left-1/2 -translate-x-1/2">
          <div className="w-24 h-24 rounded-full border-4 border-white overflow-hidden bg-gray-200">
            <Image
              src={user.image || "/avatar.png"}
              alt="Avatar"
              width={96}
              height={96}
              className="object-cover"
            />
          </div>
        </div>
      </div>

      <div className="pt-16 pb-6 px-6 text-center">
        <h2 className="text-xl font-semibold text-gray-800">
          {user.name || "Без имени"}
        </h2>
        <p className="text-gray-500 text-sm">{user.email}</p>

        <p className="mt-4 text-gray-600 text-sm">
          Это bio пользователя. Здесь можно написать пару слов о себе.
        </p>

        <button
          onClick={() => setEditing(!editing)}
          className="mt-6 w-full py-2 rounded-lg bg-indigo-600 text-white font-medium hover:bg-indigo-700 transition"
        >
          {editing ? "Сохранить" : "Редактировать профиль"}
        </button>
      </div>
    </div>
  );
}
