"use client";

import { startTransition, type FormEvent } from "react";

/**
 * Submit handler for a form whose server action can fail with a message
 * ("isi berat barang", "stok habis"…). A plain `<form action={…}>` empties
 * every field after the action runs, so a single missing field meant typing
 * everything again. Submitting through onSubmit instead keeps what was
 * typed; the action (and its pending state) works the same.
 *
 *   <form onSubmit={keepValues(formAction)}>
 */
export function keepValues(dispatch: (formData: FormData) => void) {
  return (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const submitter = (e.nativeEvent as SubmitEvent).submitter as HTMLElement | null;
    const formData = new FormData(e.currentTarget, submitter);
    startTransition(() => dispatch(formData));
  };
}
