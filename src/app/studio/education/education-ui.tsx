"use client";

import { useActionState, useEffect, useState } from "react";
import {
  createEducation,
  updateEducation,
  deleteEducation,
  moveEducation,
  type EducationFormState,
} from "./actions";

const initialState: EducationFormState = {};

type EducationData = {
  id: string;
  institution: string;
  degree: string;
  startDate: Date;
  endDate: Date | null;
  grade: string | null;
};

function toInputDate(d: Date) {
  return d.toISOString().slice(0, 10);
}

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

function EditEducationForm({ item, onDone }: { item: EducationData; onDone: () => void }) {
  const [state, formAction, pending] = useActionState(updateEducation, initialState);

  useEffect(() => {
     if (state.success) onDone();
   }, [state.success, onDone]);

  return (
    <form action={formAction}>
      <input type="hidden" name="id" value={item.id} />
      <div>
        <label htmlFor={`institution-${item.id}`}>Institution</label>
        <input id={`institution-${item.id}`} name="institution" defaultValue={item.institution} required />
        {state.errors?.institution && <p role="alert">{state.errors.institution[0]}</p>}
      </div>
      <div>
        <label htmlFor={`degree-${item.id}`}>Degree</label>
        <input id={`degree-${item.id}`} name="degree" defaultValue={item.degree} required />
        {state.errors?.degree && <p role="alert">{state.errors.degree[0]}</p>}
      </div>
      <div>
        <label htmlFor={`startDate-${item.id}`}>Start Date</label>
        <input id={`startDate-${item.id}`} name="startDate" type="date" defaultValue={toInputDate(item.startDate)} required />
      </div>
      <div>
        <label htmlFor={`endDate-${item.id}`}>End Date</label>
        <input id={`endDate-${item.id}`} name="endDate" type="date" defaultValue={item.endDate ? toInputDate(item.endDate) : ""} />
      </div>
      <div>
        <label htmlFor={`grade-${item.id}`}>Grade</label>
        <input id={`grade-${item.id}`} name="grade" defaultValue={item.grade ?? ""} />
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

export function EducationListItem({
  item,
  disableUp,
  disableDown,
}: {
  item: EducationData;
  disableUp: boolean;
  disableDown: boolean;
}) {
  const [editing, setEditing] = useState(false);

  if (editing) {
    return <EditEducationForm item={item} onDone={() => setEditing(false)} />;
  }

  return (
    <li className="py-3">
      <strong>{item.degree}</strong> — {item.institution}
      {item.grade && <span> ({item.grade})</span>}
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