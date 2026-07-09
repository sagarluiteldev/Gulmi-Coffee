"use client";

import { FormEvent, useState } from "react";

type SubmissionState = "idle" | "loading" | "success" | "error";

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<SubmissionState>("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState("loading");
    setMessage("");

    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email }),
      });
      const payload = (await response.json()) as { message?: string };

      if (!response.ok) {
        throw new Error(payload.message ?? "Unable to subscribe");
      }

      setState("success");
      setMessage(payload.message ?? "You're on the list.");
      setEmail("");
    } catch (error) {
      setState("error");
      setMessage(error instanceof Error ? error.message : "Unable to subscribe");
    }
  }

  return (
    <form className="newsletter-form" onSubmit={handleSubmit}>
      <label htmlFor="newsletter-email">Stay up to date on our new green coffees</label>
      <div className="newsletter-form__row">
        <input
          id="newsletter-email"
          name="email"
          type="email"
          value={email}
          placeholder="your email here"
          autoComplete="email"
          required
          onChange={(event) => setEmail(event.target.value)}
        />
        <button className="button button--primary" type="submit" disabled={state === "loading"}>
          {state === "loading" ? "Joining" : "Sign Up"}
        </button>
      </div>
      {message ? (
        <p className={`newsletter-form__message newsletter-form__message--${state}`}>
          {message}
        </p>
      ) : null}
    </form>
  );
}
