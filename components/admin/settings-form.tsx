"use client";

import { useActionState } from "react";
import { keepValues } from "@/lib/keep-form";
import { updateSettings } from "@/lib/actions/settings";
import type { SettingsMap } from "@/lib/settings";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function SettingsForm({ defaultValues }: { defaultValues: SettingsMap }) {
  const [state, formAction, pending] = useActionState(updateSettings, undefined);

  return (
    <form onSubmit={keepValues(formAction)} className="space-y-6">
      <section className="box space-y-4 p-4">
        <h3 className="text-lg">Info rekening transfer</h3>
        <div className="space-y-2">
          <Label htmlFor="bank_name">Nama Bank</Label>
          <Input
            id="bank_name"
            name="bank_name"
            defaultValue={defaultValues.bank_name}
            placeholder="BCA"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="bank_account_number">Nomor Rekening</Label>
          <Input
            id="bank_account_number"
            name="bank_account_number"
            defaultValue={defaultValues.bank_account_number}
            placeholder="1234567890"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="bank_account_holder">Atas Nama</Label>
          <Input
            id="bank_account_holder"
            name="bank_account_holder"
            defaultValue={defaultValues.bank_account_holder}
            placeholder="Nama Pemilik Rekening"
          />
        </div>
      </section>

      <section className="box space-y-2 p-4">
        <h3 className="text-lg">Kontak WhatsApp</h3>
        <div className="space-y-2">
          <Label htmlFor="whatsapp_number">Nomor WhatsApp Admin</Label>
          <Input
            id="whatsapp_number"
            name="whatsapp_number"
            defaultValue={defaultValues.whatsapp_number}
            placeholder="081234567890"
          />
          <p className="text-xs text-muted-foreground">
            Dipakai buat tombol hubungi admin (misal kalau ongkir otomatis lagi bermasalah).
          </p>
        </div>
      </section>

      {state?.success && <p className="text-sm text-green-600">Tersimpan.</p>}
      {state?.error && <p className="text-sm text-destructive">{state.error}</p>}

      <Button type="submit" disabled={pending}>
        {pending ? "Menyimpan..." : "Simpan Pengaturan"}
      </Button>
    </form>
  );
}
