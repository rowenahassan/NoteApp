import React, { useEffect, useState } from "react";
import {
  Button,
  Modal,
  ModalBody,
  ModalContent,
  ModalFooter,
  ModalHeader,
  useDisclosure,
} from "@heroui/react";
import NoteCard from "../../Components/NoteCard/NoteCard";
import { useForm } from "react-hook-form";
import axios from "axios";
import { toast } from "react-toastify";

export default function Home() {
  const { isOpen, onOpen, onOpenChange, onClose } = useDisclosure();
  const [allNotes, setAllNotes] = useState(null);
  const [isUpdated, setIsUpdated] = useState(false);
  const [updateNote, setUpdateNote] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
    const { register, handleSubmit, reset, setValue } = useForm({
    defaultValues: {
      title: "",
      content: "",
    },
  });

  function handleOpenModal() {
    setIsUpdated(false);
    onOpen();
    reset();
  }

  function handleCreateNote(data) {
    setIsSubmitting(true);
    if (isUpdated) {
      axios
        .put(
          `https://note-sigma-black.vercel.app/api/v1/notes/${updateNote._id}`,
          data,
          {
            headers: {
              token: `3b8ny__${localStorage.getItem("token")}`,
            },
          },
        )
        .then((response) => {
          const updatedNote = response.data.note;

          setAllNotes((prev) =>
            prev.map((note) =>
              note._id === updatedNote._id ? updatedNote : note,
            ),
          );

          toast.success("Note updated successfully!");
          onClose();
        })
        .catch((error) => {
          console.log(error);
          toast.error(
            error.response?.data?.message ||
              "Failed to create note. Please try again.",
            {
              position: "top-right",
              autoClose: 3000,
            },
          );
        })
        .finally(() => {
          setIsSubmitting(false);
          reset();
        });
    } else {
      axios
        .post("https://note-sigma-black.vercel.app/api/v1/notes", data, {
          headers: {
            token: `3b8ny__${localStorage.getItem("token")}`,
          },
        })
        .then((response) => {
          const newNote = response.data.note;

          setAllNotes((prev) => [newNote, ...prev]);

          toast.success("Note created successfully!");
          onClose();
        })
        .catch((error) => {
          console.log(error);
          toast.error(
            error.response?.data?.message ||
              "Failed to create note. Please try again.",
            {
              position: "top-right",
              autoClose: 3000,
            },
          );
        })
        .finally(() => {
          setIsSubmitting(false)
          reset();
        });
    }
  }

  function getAllNotes() {
    setIsLoading(true);
    axios
      .get("https://note-sigma-black.vercel.app/api/v1/notes", {
        headers: {
          token: `3b8ny__${localStorage.getItem("token")}`,
        },
      })
      .then((response) => {
        console.log(response.data.notes);
        setAllNotes(response.data.notes);
      })
      .catch((error) => {
        console.log(error);
      })
      .finally(() => {
        setIsLoading(false);
      });
  }

  function handleDeleteNote(noteId) {
    setDeletingId(noteId);
    axios
      .delete(`https://note-sigma-black.vercel.app/api/v1/notes/${noteId}`, {
        headers: {
          token: `3b8ny__${localStorage.getItem("token")}`,
        },
      })
      .then(() => {
                setAllNotes((prev) => prev.filter((note) => note._id !== noteId));

        toast.success("Note deleted successfully!", {
          position: "top-right",
          autoClose: 3000,
        });
      })
      .catch((error) => {
        toast.error(
          error.response?.data?.message ||
            "Failed to delete note. Please try again.",
          {
            position: "top-right",
            autoClose: 3000,
          },
        );
      })
      .finally(() => {
        setDeletingId(null);
      });
  }

  function handleUpdateNote(note) {
    setIsUpdated(true);
    onOpen();
    setValue("title", note.title);
    setValue("content", note.content);
    setUpdateNote(note);
  }

  useEffect(() => {
    getAllNotes();
  }, []);

  return (
    <main className="min-h-screen bg-linear-to-b from-[#071021] to-[#081428] pb-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
        <header className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 mb-12">
          <div>
            <h1 className="text-4xl font-bold text-white tracking-tight">
              Your Notes
            </h1>
            <p className="mt-2 text-base text-slate-400">
              Create and manage your notes securely.
            </p>
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            <Button
              onPress={handleOpenModal}
              className="w-full sm:w-auto px-6 py-2.5 rounded-lg text-sm font-semibold bg-gradient-to-r from-purple-600 to-purple-700 text-white hover:opacity-95 transition"
            >
              Create Note
            </Button>
          </div>
        </header>

        <section className="mb-12">
          {isLoading ? (
            <div className="flex justify-center items-center py-20">
              <div className="w-10 h-10 border-4 border-purple-600 border-t-transparent rounded-full animate-spin"></div>
            </div>
          ) : allNotes === null ? (
            <div className="rounded-xl border border-white/5 bg-[rgba(255,255,255,0.02)] p-8 sm:p-12 text-center">
              <p className="text-slate-300 text-base">
                No notes yet. Click{" "}
                <span className="text-white font-semibold">Create Note</span> to
                add your first note.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {allNotes?.map((note) => (
                <NoteCard
                  key={note._id}
                  note={note}
                  onUpdate={handleUpdateNote}
                  onDelete={handleDeleteNote}
                  deletingId={deletingId}
                />
              ))}
            </div>
          )}
        </section>

        <Modal isOpen={isOpen} onOpenChange={onOpenChange} backdrop="blur">
          <ModalContent className="bg-linear-to-b from-[#0b1220] to-[#071021] border border-white/5">
            {(onClose) => (
              <>
                <ModalHeader className="flex flex-col gap-2 border-b border-white/5">
                  <h2 className="text-xl font-semibold text-white">
                    Create Note
                  </h2>
                  <p className="text-sm text-slate-400">
                    Add a title and content for your note.
                  </p>
                </ModalHeader>

                <ModalBody className="py-6">
                  <form
                    onSubmit={handleSubmit(handleCreateNote)}
                    className="flex flex-col gap-5"
                  >
                    <label className="flex flex-col">
                      <span className="text-xs font-semibold text-slate-300 mb-2.5 uppercase tracking-wide">
                        Title
                      </span>
                      <input
                        {...register("title")}
                        placeholder="Note title"
                        className="bg-[rgba(255,255,255,0.03)] border border-white/5 text-white px-4 py-2.5 rounded-lg outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 placeholder:text-slate-500 transition"
                      />
                    </label>

                    <label className="flex flex-col">
                      <span className="text-xs font-semibold text-slate-300 mb-2.5 uppercase tracking-wide">
                        Content
                      </span>
                      <textarea
                        {...register("content")}
                        placeholder="Write your note here..."
                        rows={6}
                        className="bg-[rgba(255,255,255,0.03)] border border-white/5 text-white px-4 py-2.5 rounded-lg outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 placeholder:text-slate-500 transition resize-none"
                      />
                    </label>
                  </form>
                </ModalBody>
                <ModalFooter className="border-t border-white/5">
                  <Button
                    color="danger"
                    variant="light"
                    onPress={onClose}
                    className="text-slate-300"
                  >
                    Cancel
                  </Button>
                  <Button
                    isLoading={isSubmitting}
                    isDisabled={isSubmitting}
                    onPress={handleSubmit(handleCreateNote)}
                    className="px-6 py-2 rounded-lg text-sm font-semibold bg-linear-to-r from-purple-600 to-purple-700 text-white hover:opacity-95 transition"
                  >
                    {isUpdated ? "Update Note" : "Create Note"}
                  </Button>
                </ModalFooter>
              </>
            )}
          </ModalContent>
        </Modal>
      </div>
    </main>
  );
}
