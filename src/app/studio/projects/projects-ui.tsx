"use client";

import { useActionState, useEffect, useState } from "react";
import { createProject, updateProject, deleteProject, moveProject, type ProjectFormState } from "./actions";

const initialState: ProjectFormState = {};

type ProjectData = {
  id: string;
  slug: string;
  title: string;
  summary: string;
  problem: string | null;
  architecture: string | null;
  implementation: string | null;
  tradeoffs: string | null;
  result: string | null;
  techTags: unknown;
  links: unknown;
  imageUrl: string | null;
  featured: boolean;
  published: boolean;
};

function parseTags(v: unknown): string {
  if (typeof v !== "string") return "";
  try {
    const arr = JSON.parse(v);
    return Array.isArray(arr) ? arr.join(", ") : "";
  } catch {
    return "";
  }
}

function parseLink(v: unknown, key: "repo" | "demo"): string {
  if (typeof v !== "string") return "";
  try {
    const obj = JSON.parse(v);
    return obj?.[key] ?? "";
  } catch {
    return "";
  }
}

export function AddProjectForm() {
  const [state, formAction, pending] = useActionState(createProject, initialState);
  return (
    <form action={formAction}>
      <div>
        <label htmlFor="slug">Slug</label>
        <input id="slug" name="slug" placeholder="my-project-slug" required />
        {state.errors?.slug && <p role="alert">{state.errors.slug[0]}</p>}
      </div>
      <div>
        <label htmlFor="title">Title</label>
        <input id="title" name="title" required />
        {state.errors?.title && <p role="alert">{state.errors.title[0]}</p>}
      </div>
      <div>
        <label htmlFor="summary">Summary</label>
        <textarea id="summary" name="summary" required />
        {state.errors?.summary && <p role="alert">{state.errors.summary[0]}</p>}
      </div>
      <div>
        <label htmlFor="problem">Problem</label>
        <textarea id="problem" name="problem" />
      </div>
      <div>
        <label htmlFor="architecture">Architecture</label>
        <textarea id="architecture" name="architecture" />
      </div>
      <div>
        <label htmlFor="implementation">Implementation</label>
        <textarea id="implementation" name="implementation" />
      </div>
      <div>
        <label htmlFor="tradeoffs">Trade-offs</label>
        <textarea id="tradeoffs" name="tradeoffs" />
      </div>
      <div>
        <label htmlFor="result">Result</label>
        <textarea id="result" name="result" />
      </div>
      <div>
        <label htmlFor="techTags">Tech Tags (comma-separated)</label>
        <input id="techTags" name="techTags" placeholder="Kubernetes, Prometheus, Terraform" />
      </div>
      <div>
        <label htmlFor="repoUrl">Repo URL</label>
        <input id="repoUrl" name="repoUrl" />
        {state.errors?.repoUrl && <p role="alert">{state.errors.repoUrl[0]}</p>}
      </div>
      <div>
        <label htmlFor="demoUrl">Demo URL</label>
        <input id="demoUrl" name="demoUrl" />
        {state.errors?.demoUrl && <p role="alert">{state.errors.demoUrl[0]}</p>}
      </div>
      <div>
        <label htmlFor="imageUrl">Image URL</label>
        <input id="imageUrl" name="imageUrl" />
        {state.errors?.imageUrl && <p role="alert">{state.errors.imageUrl[0]}</p>}
      </div>
      <div>
        <label htmlFor="featured">
          <input id="featured" name="featured" type="checkbox" style={{ width: "auto", display: "inline" }} /> Featured
        </label>
      </div>
      <div>
        <label htmlFor="published">
          <input id="published" name="published" type="checkbox" style={{ width: "auto", display: "inline" }} /> Published
        </label>
      </div>
      <button type="submit" disabled={pending}>
        {pending ? "Adding..." : "Add Project"}
      </button>
    </form>
  );
}

function EditProjectForm({ item, onDone }: { item: ProjectData; onDone: () => void }) {
  const [state, formAction, pending] = useActionState(updateProject, initialState);

  useEffect(() => {
    if (state.success) onDone();
  }, [state.success, onDone]);

  const id = item.id;
  return (
    <form action={formAction}>
      <input type="hidden" name="id" value={id} />
      <div>
        <label htmlFor={`slug-${id}`}>Slug</label>
        <input id={`slug-${id}`} name="slug" defaultValue={item.slug} required />
        {state.errors?.slug && <p role="alert">{state.errors.slug[0]}</p>}
      </div>
      <div>
        <label htmlFor={`title-${id}`}>Title</label>
        <input id={`title-${id}`} name="title" defaultValue={item.title} required />
        {state.errors?.title && <p role="alert">{state.errors.title[0]}</p>}
      </div>
      <div>
        <label htmlFor={`summary-${id}`}>Summary</label>
        <textarea id={`summary-${id}`} name="summary" defaultValue={item.summary} required />
        {state.errors?.summary && <p role="alert">{state.errors.summary[0]}</p>}
      </div>
      <div>
        <label htmlFor={`problem-${id}`}>Problem</label>
        <textarea id={`problem-${id}`} name="problem" defaultValue={item.problem ?? ""} />
      </div>
      <div>
        <label htmlFor={`architecture-${id}`}>Architecture</label>
        <textarea id={`architecture-${id}`} name="architecture" defaultValue={item.architecture ?? ""} />
      </div>
      <div>
        <label htmlFor={`implementation-${id}`}>Implementation</label>
        <textarea id={`implementation-${id}`} name="implementation" defaultValue={item.implementation ?? ""} />
      </div>
      <div>
        <label htmlFor={`tradeoffs-${id}`}>Trade-offs</label>
        <textarea id={`tradeoffs-${id}`} name="tradeoffs" defaultValue={item.tradeoffs ?? ""} />
      </div>
      <div>
        <label htmlFor={`result-${id}`}>Result</label>
        <textarea id={`result-${id}`} name="result" defaultValue={item.result ?? ""} />
      </div>
      <div>
        <label htmlFor={`techTags-${id}`}>Tech Tags (comma-separated)</label>
        <input id={`techTags-${id}`} name="techTags" defaultValue={parseTags(item.techTags)} />
      </div>
      <div>
        <label htmlFor={`repoUrl-${id}`}>Repo URL</label>
        <input id={`repoUrl-${id}`} name="repoUrl" defaultValue={parseLink(item.links, "repo")} />
        {state.errors?.repoUrl && <p role="alert">{state.errors.repoUrl[0]}</p>}
      </div>
      <div>
        <label htmlFor={`demoUrl-${id}`}>Demo URL</label>
        <input id={`demoUrl-${id}`} name="demoUrl" defaultValue={parseLink(item.links, "demo")} />
        {state.errors?.demoUrl && <p role="alert">{state.errors.demoUrl[0]}</p>}
      </div>
      <div>
        <label htmlFor={`imageUrl-${id}`}>Image URL</label>
        <input id={`imageUrl-${id}`} name="imageUrl" defaultValue={item.imageUrl ?? ""} />
        {state.errors?.imageUrl && <p role="alert">{state.errors.imageUrl[0]}</p>}
      </div>
      <div>
        <label htmlFor={`featured-${id}`}>
          <input id={`featured-${id}`} name="featured" type="checkbox" defaultChecked={item.featured} style={{ width: "auto", display: "inline" }} /> Featured
        </label>
      </div>
      <div>
        <label htmlFor={`published-${id}`}>
          <input id={`published-${id}`} name="published" type="checkbox" defaultChecked={item.published} style={{ width: "auto", display: "inline" }} /> Published
        </label>
      </div>
      <div className="actions-row">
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

export function ProjectListItem({
  item,
  disableUp,
  disableDown,
}: {
  item: ProjectData;
  disableUp: boolean;
  disableDown: boolean;
}) {
  const [editing, setEditing] = useState(false);
  if (editing) return <EditProjectForm item={item} onDone={() => setEditing(false)} />;

  return (
    <li className="py-3">
      <strong>{item.title}</strong> (/{item.slug}) — {item.published ? "Published" : "Draft"}
      <p className="whitespace-pre-wrap">{item.summary}</p>
      <div className="actions-row">
        <MoveButtons id={item.id} disableUp={disableUp} disableDown={disableDown} />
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
    <form action={deleteProject}>
      <input type="hidden" name="id" value={id} />
      <button type="submit">Delete</button>
    </form>
  );
}

export function MoveButtons({
  id,
  disableUp,
  disableDown,
}: {
  id: string;
  disableUp: boolean;
  disableDown: boolean;
}) {
  return (
    <>
      <form action={moveProject}>
        <input type="hidden" name="id" value={id} />
        <input type="hidden" name="direction" value="up" />
        <button type="submit" disabled={disableUp}>↑</button>
      </form>
      <form action={moveProject}>
        <input type="hidden" name="id" value={id} />
        <input type="hidden" name="direction" value="down" />
        <button type="submit" disabled={disableDown}>↓</button>
      </form>
    </>
  );
}