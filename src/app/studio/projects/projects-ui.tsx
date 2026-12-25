"use client";

import { useActionState } from "react";
import { createProject, deleteProject, moveProject, type ProjectFormState } from "./actions";

const initialState: ProjectFormState = {};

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
          <input id="featured" name="featured" type="checkbox" />
          Featured
        </label>
      </div>
      <div>
        <label htmlFor="published">
          <input id="published" name="published" type="checkbox" />
          Published
        </label>
      </div>
      <button type="submit" disabled={pending}>
        {pending ? "Adding..." : "Add Project"}
      </button>
    </form>
  );
}

export function DeleteButton({ id }: { id: string }) {
  return (
    <form action={deleteProject} style={{ display: "inline" }}>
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
      <form action={moveProject} style={{ display: "inline" }}>
        <input type="hidden" name="id" value={id} />
        <input type="hidden" name="direction" value="up" />
        <button type="submit" disabled={disableUp}>↑</button>
      </form>
      <form action={moveProject} style={{ display: "inline" }}>
        <input type="hidden" name="id" value={id} />
        <input type="hidden" name="direction" value="down" />
        <button type="submit" disabled={disableDown}>↓</button>
      </form>
    </>
  );
}