"use client";

import { useActionState, useEffect, useState } from "react";
import {
  createExperience,
  updateExperience,
  deleteExperience,
  moveExperience,
  type ExperienceFormState,
} from "./actions";

const initialState: ExperienceFormState = {};

type ExperienceData = {
  id: string;
  company: string;
  role: string;
  startDate: Date;
  endDate: Date | null;
  isCurrent: boolean;
  description: string;
};

function toInputDate(d: Date) {
  return d.toISOString().slice(0, 10);
}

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
      </div>
      <div>
        <label htmlFor="endDate">End Date</label>
        <input id="endDate" name="endDate" type="date" />
      </div>
      <div>
        <label htmlFor="isCurrent">
          <input id="isCurrent" name="isCurrent" type="checkbox" style={{ width: "auto", display: "inline" }} />
          {" "}Current role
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

function EditExperienceForm({ item, onDone }: { item: ExperienceData; onDone: () => void }) {
  const [state, formAction, pending] = useActionState(updateExperience, initialState);
  useEffect(() => {
     if (state.success) onDone();
   }, [state.success, onDone]);

  return (
    <form action={formAction}>
      <input type="hidden" name="id" value={item.id} />
      <div>
        <label htmlFor={`company-${item.id}`}>Company</label>
        <input id={`company-${item.id}`} name="company" defaultValue={item.company} required />
        {state.errors?.company && <p role="alert">{state.errors.company[0]}</p>}
      </div>
      <div>
        <label htmlFor={`role-${item.id}`}>Role</label>
        <input id={`role-${item.id}`} name="role" defaultValue={item.role} required />
        {state.errors?.role && <p role="alert">{state.errors.role[0]}</p>}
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
        <label htmlFor={`isCurrent-${item.id}`}>
          <input
            id={`isCurrent-${item.id}`}
            name="isCurrent"
            type="checkbox"
            defaultChecked={item.isCurrent}
            style={{ width: "auto", display: "inline" }}
          />
          {" "}Current role
        </label>
      </div>
      <div>
        <label htmlFor={`description-${item.id}`}>Description</label>
        <textarea id={`description-${item.id}`} name="description" defaultValue={item.description} required />
        {state.errors?.description && <p role="alert">{state.errors.description[0]}</p>}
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

export function ExperienceListItem({
  item,
  disableUp,
  disableDown,
}: {
  item: ExperienceData;
  disableUp: boolean;
  disableDown: boolean;
}) {
  const [editing, setEditing] = useState(false);
  if (editing) return <EditExperienceForm item={item} onDone={() => setEditing(false)} />;

  return (
    <li className="py-3">
      <strong>{item.role}</strong> at {item.company} ({item.startDate.toDateString()} –{" "}
      {item.isCurrent ? "Present" : item.endDate?.toDateString()})
      <p>{item.description}</p>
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