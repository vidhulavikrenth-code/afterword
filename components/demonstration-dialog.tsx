'use client'

import { ModalDialog } from './modal-dialog'

export function DemonstrationDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <ModalDialog open={open} onClose={onClose} title="About this demonstration">
      <div className="flex flex-col gap-4 text-body text-ink">
        <p>
          This interactive prototype was created for the PA Foundation × Ada Industry Project
          (2026). All health claims, research records, verification results and recipient counts
          used in the demonstration are fictional and designed to illustrate living health
          information infrastructure. Afterword is a concept prototype and is not an NHS service or
          clinical decision tool.
        </p>
        <p className="rounded-md bg-mist p-4 text-ink">
          Live evidence verification, external platform integrations and cross-device correction
          delivery are proposed future capabilities and are not active in this prototype.
        </p>
        <p className="text-small text-ink-soft">
          For personal health decisions, speak to a qualified healthcare professional or a trusted
          adult.
        </p>
      </div>
      <form method="dialog" className="mt-6">
        <button
          type="submit"
          className="inline-flex min-h-11 w-full items-center justify-center rounded-md bg-cherry px-4 text-body font-semibold text-white transition-colors duration-120 hover:bg-cherry-dark"
        >
          Close
        </button>
      </form>
    </ModalDialog>
  )
}
