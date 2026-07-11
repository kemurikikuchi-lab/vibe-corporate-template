"use client";

import { FormEvent, useState } from "react";
import { getBrowserSupabaseClient } from "@/lib/supabase/client";

type FormStatus = "idle" | "sending" | "success" | "error";

export function ContactForm() {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending");
    setMessage("");

    const form = new FormData(event.currentTarget);
    const supabase = getBrowserSupabaseClient();

    if (!supabase) {
      setStatus("error");
      setMessage("Supabaseの設定がまだです。READMEの手順を確認してください。");
      return;
    }

    const { error } = await supabase.from("contacts").insert({
      name: String(form.get("name") ?? "").trim(),
      email: String(form.get("email") ?? "").trim(),
      message: String(form.get("message") ?? "").trim(),
    });

    if (error) {
      setStatus("error");
      setMessage("送信できませんでした。設定を確認するか、時間をおいてもう一度試してください。");
      return;
    }

    event.currentTarget.reset();
    setStatus("success");
    setMessage("お問い合わせを受け付けました。ありがとうございます。");
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <label>
        お名前
        <input name="name" autoComplete="name" maxLength={120} required />
      </label>
      <label>
        メールアドレス
        <input name="email" type="email" autoComplete="email" maxLength={254} required />
      </label>
      <label>
        ご相談内容
        <textarea name="message" rows={6} maxLength={3000} required />
      </label>
      <button className="button-primary" type="submit" disabled={status === "sending"}>
        {status === "sending" ? "送信しています..." : "相談内容を送る"}
      </button>
      {message ? (
        <p className={status === "success" ? "form-message is-success" : "form-message is-error"} aria-live="polite">
          {message}
        </p>
      ) : null}
    </form>
  );
}
