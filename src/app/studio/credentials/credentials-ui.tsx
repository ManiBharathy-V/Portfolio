"use client";

import { useActionState } from "react";
import { createCredential, deleteCredential, type CredentialFormState } from "./actions";

const initialState: CredentialFormState = {};

export function AddCredentialForm() {
  const [state, formAction, pending] = useActionState(createCredential, initialState);
  return (
    <form action={formAction}>
      <div>
        <label htmlFor="title">Title</label>
        <input id="title" name="title" required />
        {state.errors?.title && <p role="alert">{state.errors.title[0]}</p>}
      </div>
      <div>
        <label htmlFor="type">Type</label>
        <select id="type" name="type" required>
          <option value="CERTIFICATION">Certification</option>
          <option value="COURSE">Course</option>
        </select>
      </div>
      <div>
        <label htmlFor="issuer">Issuer</label>
        <input id="issuer" name="issuer" />
      </div>
      <div>
        <label htmlFor="issueDate">Issue Date</label>
        <input id="issueDate" name="issueDate" type="date" />
      </div>
      <div>
        <label htmlFor="url">URL</label>
        <input id="url" name="url" />
        {state.errors?.url && <p role="alert">{state.errors.url[0]}</p>}
      </div>
      <button type="submit" disabled={pending}>
        {pending ? "Adding..." : "Add"}
      </button>
    </form>
  );
}

export function DeleteButton({ id }: { id: string }) {
  return (
    <form action={deleteCredential} style={{ display: "inline" }}>
      <input type="hidden" name="id" value={id} />
      <button type="submit">Delete</button>
    </form>
  );
}