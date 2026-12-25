"use client";

import { useActionState } from "react";
import {
  createEducation,
  deleteEducation,
  moveEducation,
  type EducationFormState,
} from "./actions";

const initialState: EducationFormState = {};

export function AddEducationForm() {
  const [state, formAction, pending] = useActionState(createEducation, initialState);
  return (
    <form action={formAction}>
      <div>
        <label htmlFor="institution">Institution</label>
        <input id="institution" name="institution" required />
        {state.errors?.institution && <p role="alert">{state.errors.institution[0]}</p>}
      </div>
      <div>
        <label htmlFor="degree">Degree</label>
        <input id="degree" name="degree" required />
        {state.errors?.degree && <p role="alert">{state.errors.degree[0]}</p>}
      </div>
      <div>
        <label htmlFor="startDate">Start Date</label>
        <input id="startDate" name="startDate" type="date" required />
      </div>
      <div>
        <label htmlFor="endDate">End Date</label>
        <input id="endDate" name="endDate" type="date" />
      </div>
      <div>
        <label htmlFor="grade">Grade</label>
        <input id="grade" name="grade" />
      </div>
      <button type="submit" disabled={pending}>
        {pending ? "Adding..." : "Add Education"}
      </button>
    </form>
  );
}

export function DeleteButton({ id }: { id: string }) {
  return (
    <form action={deleteEducation} style={{ display: "inline" }}>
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
      <form action={moveEducation} style={{ display: "inline" }}>
        <input type="hidden" name="id" value={id} />
        <input type="hidden" name="direction" value="up" />
        <button type="submit" disabled={disableUp}>↑</button>
      </form>
      <form action={moveEducation} style={{ display: "inline" }}>
        <input type="hidden" name="id" value={id} />
        <input type="hidden" name="direction" value="down" />
        <button type="submit" disabled={disableDown}>↓</button>
      </form>
    </>
  );
}