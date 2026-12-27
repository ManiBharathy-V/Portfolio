"use client";

import { useActionState, useEffect, useState } from "react";
import { createCredential, updateCredential, deleteCredential, type CredentialFormState } from "./actions";

const initialState: CredentialFormState = {};

type CredentialData = {
  id: string;
  title: string;
  type: "CERTIFICATION" | "COURSE";
  issuer: string | null;
  issueDate: Date | null;
  url: string | null;
};

function toInputDate(d: Date) {
  return d.toISOString().slice(0, 10);
}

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

function EditCredentialForm({ item, onDone }: { item: CredentialData; onDone: () => void }) {
  const [state, formAction, pending] = useActionState(updateCredential, initialState);
  useEffect(() => {
     if (state.success) onDone();
   }, [state.success, onDone]);

  return (
    <form action={formAction}>
      <input type="hidden" name="id" value={item.id} />
      <div>
        <label htmlFor={`title-${item.id}`}>Title</label>
        <input id={`title-${item.id}`} name="title" defaultValue={item.title} required />
        {state.errors?.title && <p role="alert">{state.errors.title[0]}</p>}
      </div>
      <div>
        <label htmlFor={`type-${item.id}`}>Type</label>
        <select id={`type-${item.id}`} name="type" defaultValue={item.type} required>
          <option value="CERTIFICATION">Certification</option>
          <option value="COURSE">Course</option>
        </select>
      </div>
      <div>
        <label htmlFor={`issuer-${item.id}`}>Issuer</label>
        <input id={`issuer-${item.id}`} name="issuer" defaultValue={item.issuer ?? ""} />
      </div>
      <div>
        <label htmlFor={`issueDate-${item.id}`}>Issue Date</label>
        <input id={`issueDate-${item.id}`} name="issueDate" type="date" defaultValue={item.issueDate ? toInputDate(item.issueDate) : ""} />
      </div>
      <div>
        <label htmlFor={`url-${item.id}`}>URL</label>
        <input id={`url-${item.id}`} name="url" defaultValue={item.url ?? ""} />
        {state.errors?.url && <p role="alert">{state.errors.url[0]}</p>}
      </div>
      <div className="flex gap-3">
        <button type="submit" disabled={pending}>
          {pending ? "Saving..." : "Save"}
        </button>
        <button type="button" onClick={onDone} className="text-muted hover:text-ink">
          Cancel
        </button>
      </div>
    </form>
  );
}

export function CredentialListItem({ item }: { item: CredentialData }) {
  const [editing, setEditing] = useState(false);
  if (editing) return <EditCredentialForm item={item} onDone={() => setEditing(false)} />;

  return (
    <li className="py-3">
      <strong>{item.title}</strong> ({item.type === "CERTIFICATION" ? "Certification" : "Course"})
      {item.issuer && <span> — {item.issuer}</span>}
      <div className="actions-row">
         <button onClick={() => setEditing(true)} className="btn-edit">
           edit
         </button>
         <DeleteButton id={item.id} />
       </div>
    </li>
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