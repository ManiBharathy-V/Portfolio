"use client";

import { useActionState } from "react";
import {
  createExperience,
  deleteExperience,
  moveExperience,
  type ExperienceFormState,
} from "./actions";

const initialState: ExperienceFormState = {};

export function AddExperienceForm() {
  const [state, formAction, pending] = useActionState(createExperience, initialState);
  return (
    <form action={formAction}>
      <div>
        <label htmlFor="company">Company</label>
        <input id="company" name="company" required />
        {state.errors?.company && <p role="alert">{state.errors.company[0]}</p>}
      </div>
      <div>
        <label htmlFor="role">Role</label>
        <input id="role" name="role" required />
        {state.errors?.role && <p role="alert">{state.errors.role[0]}</p>}
      </div>
      <div>
        <label htmlFor="startDate">Start Date</label>
        <input id="startDate" name="startDate" type="date" required />
        {state.errors?.startDate && <p role="alert">{state.errors.startDate[0]}</p>}
      </div>
      <div>
        <label htmlFor="endDate">End Date</label>
        <input id="endDate" name="endDate" type="date" />
      </div>
      <div>
        <label htmlFor="isCurrent">
          <input id="isCurrent" name="isCurrent" type="checkbox" />
          Current role
        </label>
      </div>
      <div>
        <label htmlFor="description">Description</label>
        <textarea id="description" name="description" required />
        {state.errors?.description && <p role="alert">{state.errors.description[0]}</p>}
      </div>
      <button type="submit" disabled={pending}>
        {pending ? "Adding..." : "Add Experience"}
      </button>
    </form>
  );
}

export function DeleteButton({ id }: { id: string }) {
  return (
    <form action={deleteExperience} style={{ display: "inline" }}>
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
      <form action={moveExperience} style={{ display: "inline" }}>
        <input type="hidden" name="id" value={id} />
        <input type="hidden" name="direction" value="up" />
        <button type="submit" disabled={disableUp}>↑</button>
      </form>
      <form action={moveExperience} style={{ display: "inline" }}>
        <input type="hidden" name="id" value={id} />
        <input type="hidden" name="direction" value="down" />
        <button type="submit" disabled={disableDown}>↓</button>
      </form>
    </>
  );
}