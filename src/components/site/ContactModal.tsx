"use client";

import * as React from "react";
import * as Dialog from "@radix-ui/react-dialog";

interface ContactModalProps {
  children: React.ReactNode;
}

export function ContactModal({ children }: ContactModalProps) {
  const [open, setOpen] = React.useState(false);
  const [isSuccess, setIsSuccess] = React.useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSuccess(true);
    setTimeout(() => {
      setOpen(false);
      setTimeout(() => setIsSuccess(false), 300);
    }, 2000);
  };

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger asChild>
        {children}
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0" />
        <Dialog.Content className="fixed left-[50%] top-[50%] z-50 grid w-full max-w-lg translate-x-[-50%] translate-y-[-50%] gap-4 border border-slate-200 bg-white p-6 shadow-lg sm:rounded-2xl duration-200 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[state=closed]:slide-out-to-left-1/2 data-[state=closed]:slide-out-to-top-[48%] data-[state=open]:slide-in-from-left-1/2 data-[state=open]:slide-in-from-top-[48%]">
          {isSuccess ? (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <div className="h-12 w-12 rounded-full bg-blue-100 flex items-center justify-center mb-4 text-blue-600">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
              </div>
              <Dialog.Title className="text-xl font-medium font-['Space_Grotesk'] text-slate-900 mb-2">
                Дякуємо!
              </Dialog.Title>
              <Dialog.Description className="text-slate-500">
                Ми зв'яжемося з вами найближчим часом.
              </Dialog.Description>
            </div>
          ) : (
            <>
              <div className="flex flex-col space-y-1.5 text-center sm:text-left mb-4">
                <Dialog.Title className="text-2xl font-semibold leading-none tracking-tight font-['Space_Grotesk'] text-slate-900">
                  Написати мені
                </Dialog.Title>
                <Dialog.Description className="text-sm text-slate-500">
                  Заповніть форму нижче і я зв'яжуся з вами для обговорення вашого проєкту.
                </Dialog.Description>
              </div>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-medium leading-none text-slate-900">Ваше ім'я</label>
                  <input id="name" required className="flex h-10 w-full rounded-md border border-slate-200 bg-transparent px-3 py-2 text-sm placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50" placeholder="Іван Іванов" />
                </div>
                <div className="space-y-2">
                  <label htmlFor="contact" className="text-sm font-medium leading-none text-slate-900">Контакт (Telegram / Instagram / Email / телефон)</label>
                  <input id="contact" required className="flex h-10 w-full rounded-md border border-slate-200 bg-transparent px-3 py-2 text-sm placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50" placeholder="@username або email@example.com" />
                </div>
                <div className="space-y-2">
                  <label htmlFor="project" className="text-sm font-medium leading-none text-slate-900">Розкажіть про проєкт</label>
                  <textarea id="project" required className="flex min-h-[80px] w-full rounded-md border border-slate-200 bg-transparent px-3 py-2 text-sm placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50" placeholder="Яка у вас ідея?" />
                </div>
                <button type="submit" className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-blue-600 text-white hover:bg-blue-700 h-10 px-4 py-2 w-full hover:scale-[1.02] active:scale-[0.98] duration-200">
                  Відправити
                </button>
              </form>
              <div className="mt-6 flex flex-col items-center border-t border-slate-200 pt-6 space-y-4">
                <p className="text-sm text-slate-500">Або зв'яжіться безпосередньо:</p>
                <div className="flex gap-4">
                  <a href="https://t.me/iruslannn" target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-blue-600 transition-colors">Telegram</a>
                  <span className="text-slate-300">•</span>
                  <a href="#" className="text-slate-500 hover:text-blue-600 transition-colors">Instagram</a>
                  <span className="text-slate-300">•</span>
                  <a href="#" className="text-slate-500 hover:text-blue-600 transition-colors">Email</a>
                </div>
              </div>
            </>
          )}
          <Dialog.Close className="absolute right-4 top-4 rounded-sm opacity-70 ring-offset-white transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-slate-900 focus:ring-offset-2 disabled:pointer-events-none text-slate-900">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
            <span className="sr-only">Close</span>
          </Dialog.Close>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
