"use client";

import { useActionState, useEffect, useState } from "react";
import {
  createCategory,
  updateCategory,
  createSkill,
  updateSkill,
  deleteCategory,
  deleteSkill,
  moveCategory,
  moveSkill,
  type CategoryFormState,
  type SkillFormState,
} from "./actions";

const initialCategoryState: CategoryFormState = {};
const initialSkillState: SkillFormState = {};

export function AddCategoryForm() {
  const [state, formAction, pending] = useActionState(createCategory, initialCategoryState);
  return (
    <form action={formAction}>
      <input name="name" placeholder="New category name" required />
      {state.errors?.name && <p role="alert">{state.errors.name[0]}</p>}
      <button type="submit" disabled={pending}>
        {pending ? "Adding..." : "Add Category"}
      </button>
    </form>
  );
}

export function AddSkillForm({ categoryId }: { categoryId: string }) {
  const [state, formAction, pending] = useActionState(createSkill, initialSkillState);
  return (
    <form action={formAction}>
      <input type="hidden" name="categoryId" value={categoryId} />
      <input name="name" placeholder="New skill name" required />
      {state.errors?.name && <p role="alert">{state.errors.name[0]}</p>}
      <button type="submit" disabled={pending}>
        {pending ? "Adding..." : "Add Skill"}
      </button>
    </form>
  );
}

export function CategoryHeading({ id, name }: { id: string; name: string }) {
  const [editing, setEditing] = useState(false);
  const [state, formAction, pending] = useActionState(updateCategory, initialCategoryState);

  useEffect(() => {
     if (state.success) setEditing(false);
   }, [state.success]);

  if (editing) {
    return (
      <form action={formAction} style={{ display: "inline-flex", gap: "0.5rem", alignItems: "center" }}>
        <input type="hidden" name="id" value={id} />
        <input name="name" defaultValue={name} required style={{ width: "auto" }} />
        <button type="submit" disabled={pending}>
          {pending ? "..." : "Save"}
        </button>
        <button type="button" onClick={() => setEditing(false)} className="text-muted hover:text-ink">
          Cancel
        </button>
      </form>
    );
  }

  return (
    <>
      {name}{" "}
      <button onClick={() => setEditing(true)} className="btn-edit">
        edit
      </button>
    </>
  );
}

export function SkillChip({ id, name, categoryId }: { id: string; name: string; categoryId: string }) {
  const [editing, setEditing] = useState(false);
  const [state, formAction, pending] = useActionState(updateSkill, initialSkillState);

  useEffect(() => {
     if (state.success) setEditing(false);
   }, [state.success]);

  if (editing) {
    return (
      <form action={formAction} style={{ display: "inline-flex", gap: "0.25rem" }}>
        <input type="hidden" name="id" value={id} />
        <input type="hidden" name="categoryId" value={categoryId} />
        <input name="name" defaultValue={name} required style={{ width: "auto" }} />
        <button type="submit" disabled={pending}>
          {pending ? "..." : "✓"}
        </button>
        <button type="button" onClick={() => setEditing(false)} className="text-muted">
          ✕
        </button>
      </form>
    );
  }

  return (
    <span className="rounded-md border border-line px-2.5 py-1 text-muted">
      {name}{" "}
      <button onClick={() => setEditing(true)} className="btn-edit">
        edit
      </button>
    </span>
  );
}

export function DeleteButton({
  id,
  actionName,
}: {
  id: string;
  actionName: "category" | "skill";
}) {
  const action = actionName === "category" ? deleteCategory : deleteSkill;
  return (
    <form action={action} style={{ display: "inline" }}>
      <input type="hidden" name="id" value={id} />
      <button type="submit">Delete</button>
    </form>
  );
}

export function MoveButtons({
  id,
  actionName,
  disableUp,
  disableDown,
}: {
  id: string;
  actionName: "category" | "skill";
  disableUp: boolean;
  disableDown: boolean;
}) {
  const action = actionName === "category" ? moveCategory : moveSkill;
  return (
    <>
      <form action={action} style={{ display: "inline" }}>
        <input type="hidden" name="id" value={id} />
        <input type="hidden" name="direction" value="up" />
        <button type="submit" disabled={disableUp}>↑</button>
      </form>
      <form action={action} style={{ display: "inline" }}>
        <input type="hidden" name="id" value={id} />
        <input type="hidden" name="direction" value="down" />
        <button type="submit" disabled={disableDown}>↓</button>
      </form>
    </>
  );
}