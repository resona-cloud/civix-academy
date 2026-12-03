import Link from "next/link";
import { notFound } from "next/navigation";
import { formatIssued } from "@/lib/certifications/format";
import { getCertificate } from "@/lib/certifications/queries";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ certificateId: string }> };

export default async function CertificatePage({ params }: Props) {
  const certificate = await getCertificate((await params).certificateId);
  if (!certificate) notFound();

  return (
    <>
      <Link className="text-sm font-medium text-sky-700" href="/certifications">&lt;- Certifications</Link>
      <article className="mx-auto mt-4 max-w-2xl rounded-2xl border-4 border-slate-900 bg-white p-10 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sky-700">CIVIX Academy</p>
        {certificate.status === "revoked" ? <p className="mt-4 text-sm font-semibold uppercase text-rose-700">Revoked</p> : null}
        <h1 className="mt-6 text-3xl font-semibold tracking-tight">{certificate.title}</h1>
        <p className="mt-6 text-sm text-slate-500">Awarded to</p>
        <p className="mt-1 text-2xl font-semibold">{certificate.holder}</p>
        <p className="mt-8 text-sm text-slate-600">Issued {formatIssued(certificate.issued_at)}</p>
        <p className="mt-1 text-xs text-slate-400">Certificate number {certificate.certificate_number}</p>
      </article>
    </>
  );
}
