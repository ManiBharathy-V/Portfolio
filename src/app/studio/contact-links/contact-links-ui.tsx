"use client";

import { useActionState, useEffect, useState } from "react";
import { createContactLink, updateContactLink, deleteContactLink, type ContactLinkFormState } from "./actions";

const initialState: ContactLinkFormState = {};

type ContactLinkData = { id: string; label: string; url: string; icon: string | null };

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

function EditContactLinkForm({ item, onDone }: { item: ContactLinkData; onDone: () => void }) {
  const [state, formAction, pending] = useActionState(updateContactLink, initialState);
  useEffect(() => {
     if (state.success) onDone();

    }, [state.success, onDone]);

  return (
    <form action={formAction}>
      <input type="hidden" name="id" value={item.id} />
      <div>
        <label htmlFor={`label-${item.id}`}>Label</label>
        <input id={`label-${item.id}`} name="label" defaultValue={item.label} required />
        {state.errors?.label && <p role="alert">{state.errors.label[0]}</p>}
      </div>
      <div>
        <label htmlFor={`url-${item.id}`}>URL</label>
        <input id={`url-${item.id}`} name="url" defaultValue={item.url} required />
        {state.errors?.url && <p role="alert">{state.errors.url[0]}</p>}
      </div>
      <div>
        <label htmlFor={`icon-${item.id}`}>Icon</label>
        <input id={`icon-${item.id}`} name="icon" defaultValue={item.icon ?? ""} />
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

export function ContactLinkListItem({ item }: { item: ContactLinkData }) {
  const [editing, setEditing] = useState(false);
  if (editing) return <EditContactLinkForm item={item} onDone={() => setEditing(false)} />;

  return (
    <li className="py-3">
      {item.label}: {item.url}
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
    <form action={deleteContactLink} style={{ display: "inline" }}>
      <input type="hidden" name="id" value={id} />
      <button type="submit">Delete</button>
    </form>
  );
}