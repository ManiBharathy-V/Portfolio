"use client";

import { useActionState } from "react";
import { updateProfile, type ProfileFormState } from "./actions";

type Profile = {
  name: string;
  roleHeadline: string;
  valueProposition: string;
  aboutSummary: string;
  heroImageUrl: string | null;
  resumeUrl: string | null;
  published: boolean;
  availabilityStatus: string | null
} | null;

const initialState: ProfileFormState = {};

export function ProfileForm({ profile }: { profile: Profile }) {
  const [state, formAction, pending] = useActionState(updateProfile, initialState);

  return (
    <form action={formAction}>
      <div>
        <label htmlFor="name">Name</label>
        <input id="name" name="name" defaultValue={profile?.name ?? ""} required />
        {state.errors?.name && <p role="alert">{state.errors.name[0]}</p>}
      </div>
      <div>
        <label htmlFor="roleHeadline">Role Headline</label>
        <input
          id="roleHeadline"
          name="roleHeadline"
          defaultValue={profile?.roleHeadline ?? ""}
          required
        />
        {state.errors?.roleHeadline && <p role="alert">{state.errors.roleHeadline[0]}</p>}
      </div>
      <div>
        <label htmlFor="valueProposition">Value Proposition</label>
        <textarea
          id="valueProposition"
          name="valueProposition"
          defaultValue={profile?.valueProposition ?? ""}
          required
        />
        {state.errors?.valueProposition && (
          <p role="alert">{state.errors.valueProposition[0]}</p>
        )}
      </div>
      <div>
        <label htmlFor="aboutSummary">About Summary</label>
        <textarea
          id="aboutSummary"
          name="aboutSummary"
          defaultValue={profile?.aboutSummary ?? ""}
          required
        />
        {state.errors?.aboutSummary && <p role="alert">{state.errors.aboutSummary[0]}</p>}
      </div>
      <div>
        <label htmlFor="heroImageUrl">Hero Image URL</label>
        <input
          id="heroImageUrl"
          name="heroImageUrl"
          defaultValue={profile?.heroImageUrl ?? ""}
        />
        {state.errors?.heroImageUrl && <p role="alert">{state.errors.heroImageUrl[0]}</p>}
      </div>
      <div>
        <label htmlFor="resumeUrl">Resume URL</label>
        <input id="resumeUrl" name="resumeUrl" defaultValue={profile?.resumeUrl ?? ""} />
        {state.errors?.resumeUrl && <p role="alert">{state.errors.resumeUrl[0]}</p>}
      </div>
      <div>
        <label htmlFor="availabilityStatus">Availability Status</label>
        <input
          id="availabilityStatus"
          name="availabilityStatus"
          placeholder="Available immediately"
          defaultValue={profile?.availabilityStatus ?? ""}
        />
      </div>
      <div>
        <label htmlFor="published">
          <input
            id="published"
            name="published"
            type="checkbox"
            defaultChecked={profile?.published ?? false}
          />
          Published
        </label>
      </div>
      <button type="submit" disabled={pending}>
        {pending ? "Saving..." : "Save"}
      </button>
      {state.success && <p role="status">Saved.</p>}
    </form>
  );
}