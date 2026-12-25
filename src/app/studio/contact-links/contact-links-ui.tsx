"use client";

import { useActionState } from "react";
import { createContactLink, deleteContactLink, type ContactLinkFormState } from "./actions";

const initialState: ContactLinkFormState = {};

export function AddContactLinkForm() {
  const [state, formAction, pending] = useActionState(createContactLink, initialState);
  return (
    <form action={formAction}>
      <div>
        <label htmlFor="label">Label</label>
        <input id="label" name="label" placeholder="LinkedIn, Email, GitHub..." required />
        {state.errors?.label && <p role="alert">{state.errors.label[0]}</p>}
      </div>
      <div>
        <label htmlFor="url">URL</label>
        <input id="url" name="url" required />
        {state.errors?.url && <p role="alert">{state.errors.url[0]}</p>}
      </div>
      <div>
        <label htmlFor="icon">Icon (lucide name, optional)</label>
        <input id="icon" name="icon" />
      </div>
      <button type="submit" disabled={pending}>
        {pending ? "Adding..." : "Add Link"}
      </button>
    </form>
  );
}

export function DeleteButton({ id }: { id: string }) {
  return (
    <form action={deleteContactLink} style={{ display: "inline" }}>
      <input type="hidden" name="id" value={id} />
      <button type="submit">Delete</button>
    </form>
  );
}