"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";

type ResponseState = {
  type: "success" | "error";
  message: string;
};

const ContactForm = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [response, setResponse] = useState<ResponseState | null>(null);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\n${message}`,
    );

    setResponse({
      type: "success",
      message: "Your email app is opening with your message.",
    });
    setTimeout(() => {
      window.location.href = `mailto:christianachristopher09@gmail.com?subject=${subject}&body=${body}`;
      setResponse(null);
    }, 2000);
  };

  return (
    <form onSubmit={handleSubmit} className="flex w-full flex-col gap-[30px]">
      <AnimatePresence>
        {response && (
          <motion.p
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            role="status"
            className="rounded-md border border-primary/20 bg-primary/10 px-3 py-2 text-[14px] font-medium text-primary"
          >
            {response.message}
          </motion.p>
        )}
      </AnimatePresence>

      <div className="flex flex-col gap-field-gap">
        <label
          htmlFor="contact-name"
          className="text-[16px] font-normal text-text-muted"
        >
          Name
        </label>
        <input
          id="contact-name"
          name="name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          className="h-[40px] w-full rounded-md border border-border bg-surface px-[10px] text-[16px] text-text focus:border-primary"
        />
      </div>

      <div className="flex flex-col gap-field-gap">
        <label
          htmlFor="contact-email"
          className="text-[16px] font-normal text-text-muted"
        >
          Email
        </label>
        <input
          id="contact-email"
          name="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="h-[40px] w-full rounded-md border border-border bg-surface px-[10px] text-[16px] text-text focus:border-primary"
        />
      </div>

      <div className="flex flex-col gap-field-gap">
        <label
          htmlFor="contact-message"
          className="text-[16px] font-normal text-text-muted"
        >
          Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          required
          className="h-[150px] w-full resize-none rounded-md border border-border bg-surface p-[10px] text-[16px] text-text focus:border-primary"
        />
      </div>

      <button
        type="submit"
        className="flex h-[43px] w-[89px] cursor-pointer items-center justify-center self-end rounded-md bg-primary p-[10px] text-[18px] font-normal text-white transition-all duration-200 hover:scale-[1.03] hover:bg-primary-hover active:scale-[0.97]"
      >
        Send
      </button>
    </form>
  );
};

export default ContactForm;
