"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import { genres } from "@/data/albums";
import Button from "./Button";

interface FormValues {
  name: string;
  email: string;
  genre: string;
  message: string;
}
type FormErrors = Partial<Record<keyof FormValues, string>>;

const empty: FormValues = { name: "", email: "", genre: "", message: "" };

function validate(v: FormValues): FormErrors {
  const errors: FormErrors = {};
  if (v.name.trim().length < 2) errors.name = "Enter your name (at least 2 characters).";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) errors.email = "Enter a valid email, like name@example.com.";
  if (!v.genre) errors.genre = "Choose a favourite genre.";
  if (v.message.trim().length < 10) errors.message = "Write at least 10 characters so we know what you mean.";
  return errors;
}

// Client Component: controlled inputs, validation on submit, and a success message.
export default function ContactForm() {
  const [values, setValues] = useState<FormValues>(empty);
  const [errors, setErrors] = useState<FormErrors>({});
  const [sentTo, setSentTo] = useState<string | null>(null);

  function handleChange(e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
    if (errors[name as keyof FormValues]) setErrors((er) => ({ ...er, [name]: undefined }));
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length === 0) {
      setSentTo(values.name.trim()); // fake send: nothing leaves the browser
      setValues(empty);
    }
  }

  const field = "w-full rounded-xl border bg-surface px-4 py-2.5 text-white focus:outline-none focus:border-accent";
  const border = (key: keyof FormValues) => (errors[key] ? "border-red-400" : "border-line");

  if (sentTo) {
    return (
      <div className="rounded-2xl border border-accent p-8" role="status">
        <h2 className="text-2xl font-bold">Thanks, {sentTo}. Message submitted.</h2>
        <p className="mt-2 text-fog">This project is frontend-only, so the form has been validated locally and nothing was sent to a server.</p>
        <Button className="mt-6" variant="outline" onClick={() => setSentTo(null)}>Send another message</Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div>
        <label htmlFor="name" className="mb-1 block text-sm font-medium">Name</label>
        <input id="name" name="name" autoComplete="name" placeholder="Your name" value={values.name} onChange={handleChange} className={`${field} ${border("name")}`} />
        {errors.name && <p className="mt-1 text-sm text-red-300">{errors.name}</p>}
      </div>
      <div>
        <label htmlFor="email" className="mb-1 block text-sm font-medium">Email</label>
        <input id="email" name="email" type="email" autoComplete="email" placeholder="you@example.com" value={values.email} onChange={handleChange} className={`${field} ${border("email")}`} />
        {errors.email && <p className="mt-1 text-sm text-red-300">{errors.email}</p>}
      </div>
      <div>
        <label htmlFor="genre" className="mb-1 block text-sm font-medium">Favourite genre</label>
        <select id="genre" name="genre" value={values.genre} onChange={handleChange} className={`${field} ${border("genre")}`}>
          <option value="">Choose a genre</option>
          {genres.map((g) => <option key={g} value={g}>{g}</option>)}
        </select>
        {errors.genre && <p className="mt-1 text-sm text-red-300">{errors.genre}</p>}
      </div>
      <div>
        <label htmlFor="message" className="mb-1 block text-sm font-medium">Message</label>
        <textarea id="message" name="message" rows={5} placeholder="Suggest an artist, album or improvement..." value={values.message} onChange={handleChange} className={`${field} ${border("message")}`} />
        {errors.message && <p className="mt-1 text-sm text-red-300">{errors.message}</p>}
      </div>
      <Button type="submit">Send message</Button>
    </form>
  );
}
