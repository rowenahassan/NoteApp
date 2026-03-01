import React from "react";

export default function NoteCard({ note, onUpdate, onDelete, deletingId }) {
  return (
    <article className="group relative bg-linear-to-br from-[rgba(255,255,255,0.04)] to-[rgba(255,255,255,0.01)] border border-white/5 rounded-xl p-5 shadow-md hover:shadow-xl hover:border-white/10 transition-all duration-300 flex flex-col">
      <div className="flex-1">
        <h3 className="text-lg font-semibold text-white truncate group-hover:text-purple-300 transition-colors">
          {note.title}
        </h3>
        <p className="mt-3 text-sm text-slate-300 line-clamp-4 leading-relaxed">
          {note.content}
        </p>
      </div>

      <div className="mt-4 pt-4 border-t border-white/5">
        <div className="flex items-center justify-between">
          <p className="text-xs text-slate-500 font-medium">
            {new Date(note.createdAt).toLocaleDateString("en-US", {
              year: "numeric",
              month: "short",
              day: "numeric",
            })}
          </p>

          <div className="flex items-center gap-2">
            <button
              onClick={() => onUpdate(note)}
              className="px-3 py-1.5 text-xs font-semibold text-white bg-purple-600/70 hover:bg-purple-600 rounded-lg transition-colors cursor-pointer"
              title="Update note"
            >
              Update
            </button>
            <button
              disabled={deletingId === note._id}
              onClick={() => onDelete(note._id)}
              className="px-3 py-1.5 text-xs font-semibold text-white bg-red-600/70 hover:bg-red-600 rounded-lg transition-colors cursor-pointer"
              title="Delete note"
            >
              {deletingId === note._id ? (
                <span className="flex items-center gap-2">
                  <span className="w-3 h-3 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                  Deleting...
                </span>
              ) : (
                "Delete"
              )}
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
