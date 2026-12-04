"use client";

import { useMemo, useState } from "react";
import { DataTable, type DataColumn } from "@/components/table/DataTable";
import { useServerInfiniteList } from "@/hooks/useServerInfiniteList";
import { extractApiError } from "@/lib/extractApiError";
import { resolveMediaUrl } from "@/lib/media-url";
import { uploadViaPresign } from "@/lib/uploadImage";
import { useAppSelector } from "@/store/hooks";
import {
  useActivateAdminAdMutation,
  useCreateAdminAdMutation,
  useDeactivateAdminAdMutation,
  useDeleteAdminAdMutation,
  useGetAdminAdsQuery,
  usePresignUploadMutation,
  useUpdateAdminAdMutation,
  type AdminAdItem,
} from "@/store/api/adsApi";

export default function AdsPage() {
  const accessToken = useAppSelector((s) => s.auth.accessToken) ?? "";
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(20);
  const [busyId, setBusyId] = useState<number | null>(null);
  const [uploading, setUploading] = useState(false);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [msg, setMsg] = useState<string | null>(null);

  const filterKey = String(limit);
  const { data, isLoading, isFetching, isError, error: listError, refetch } =
    useGetAdminAdsQuery({ page, limit });
  const [presignUpload] = usePresignUploadMutation();
  const [createAd] = useCreateAdminAdMutation();
  const [updateAd] = useUpdateAdminAdMutation();
  const [activate] = useActivateAdminAdMutation();
  const [deactivate] = useDeactivateAdminAdMutation();
  const [removeAd] = useDeleteAdminAdMutation();

  const pageItems = useMemo(() => data?.items ?? [], [data]);
  const { rows, total, hasMore, loadMore, setRows } = useServerInfiniteList({
    pageItems,
    total: data?.total,
    page,
    setPage,
    filterKey,
    isFetching,
  });

  const columns: DataColumn<AdminAdItem>[] = [
    {
      key: "preview",
      header: "BANNER",
      render: (row) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={resolveMediaUrl(row.imageUrl) ?? row.imageUrl}
          alt={`Ad ${row.id}`}
          className="h-16 w-40 rounded-md border border-[#3a3220] object-cover"
        />
      ),
    },
    {
      key: "sortOrder",
      header: "ORDER",
      render: (row) => (
        <input
          type="number"
          min={0}
          defaultValue={row.sortOrder}
          disabled={busyId === row.id}
          onBlur={(e) => {
            const next = Number(e.target.value);
            if (!Number.isFinite(next) || next === row.sortOrder) return;
            void onSort(row.id, next);
          }}
          className="w-20 rounded-md border border-[#3a3220] bg-[#161616] px-2 py-1.5 text-sm tabular-nums text-[#f5efe0]"
        />
      ),
    },
    {
      key: "isActive",
      header: "STATUS",
      render: (row) => (
        <span
          className={`rounded-full border px-2 py-0.5 text-[0.68rem] font-semibold ${
            row.isActive
              ? "border-[#2ecc71]/40 text-[#7dffa3]"
              : "border-[#8a8070]/40 text-[#8a8070]"
          }`}
        >
          {row.isActive ? "ACTIVE" : "OFF"}
        </span>
      ),
    },
    {
      key: "createdAt",
      header: "CREATED",
      render: (row) => (
        <span className="text-sm text-[#c5bba3]">
          {new Date(row.createdAt).toLocaleString("en-GB")}
        </span>
      ),
    },
    {
      key: "action",
      header: "ACTION",
      align: "center",
      render: (row) => (
        <div className="flex flex-wrap items-center justify-center gap-1.5">
          <button
            type="button"
            disabled={busyId === row.id || uploading}
            onClick={() => onToggle(row.id, row.isActive)}
            className={`rounded-md border px-2.5 py-1 text-[0.65rem] font-semibold tracking-[0.1em] disabled:opacity-50 ${
              row.isActive
                ? "border-[#e74c3c]/40 text-[#ff8f8f]"
                : "border-[#2ecc71]/40 text-[#7dffa3]"
            }`}
          >
            {row.isActive ? "DEACTIVATE" : "ACTIVATE"}
          </button>
          <button
            type="button"
            disabled={busyId === row.id || uploading}
            onClick={() => onDelete(row)}
            className="rounded-md border border-[#e74c3c]/40 px-2.5 py-1 text-[0.65rem] font-semibold tracking-[0.1em] text-[#ff8f8f] disabled:opacity-50"
          >
            DELETE
          </button>
        </div>
      ),
    },
  ];

  async function onPickFile(file: File | null) {
    if (!file) return;
    setError(null);
    setMsg(null);
    if (!file.type.startsWith("image/")) {
      setError("Please choose an image file.");
      return;
    }
    if (file.size > 8 * 1024 * 1024) {
      setError("Image must be under 8MB.");
      return;
    }

    const localPreview = URL.createObjectURL(file);
    setPreviewUrl(localPreview);
    setUploading(true);
    try {
      const uploaded = await uploadViaPresign({
        file,
        accessToken,
        getPresign: (args) => presignUpload(args).unwrap(),
        folder: "ads",
      });
      await createAd({
        imageUrl: uploaded.publicUrl,
        imageKey: uploaded.key,
        sortOrder: 0,
        isActive: true,
      }).unwrap();
      setMsg("Ad banner uploaded.");
      setPage(1);
      void refetch();
    } catch (err) {
      setError(extractApiError(err, "Upload failed."));
    } finally {
      setUploading(false);
      URL.revokeObjectURL(localPreview);
      setPreviewUrl(null);
    }
  }

  async function onToggle(id: number, isActive: boolean) {
    setError(null);
    setBusyId(id);
    setRows((prev) =>
      prev.map((row) =>
        row.id === id ? { ...row, isActive: !isActive } : row,
      ),
    );
    try {
      if (isActive) await deactivate(id).unwrap();
      else await activate(id).unwrap();
    } catch (err) {
      setError(extractApiError(err, "Could not update ad."));
      void refetch();
      setPage(1);
    } finally {
      setBusyId(null);
    }
  }

  async function onSort(id: number, sortOrder: number) {
    setError(null);
    setBusyId(id);
    setRows((prev) =>
      prev.map((row) => (row.id === id ? { ...row, sortOrder } : row)),
    );
    try {
      await updateAd({ id, body: { sortOrder } }).unwrap();
    } catch (err) {
      setError(extractApiError(err, "Could not update order."));
      void refetch();
      setPage(1);
    } finally {
      setBusyId(null);
    }
  }

  async function onDelete(row: AdminAdItem) {
    const ok = window.confirm("Delete this ad banner?");
    if (!ok) return;
    setError(null);
    setBusyId(row.id);
    setRows((prev) => prev.filter((item) => item.id !== row.id));
    try {
      await removeAd(row.id).unwrap();
      setMsg("Ad deleted.");
    } catch (err) {
      setError(extractApiError(err, "Could not delete ad."));
      void refetch();
      setPage(1);
    } finally {
      setBusyId(null);
    }
  }

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="font-[family-name:var(--font-cinzel)] text-[1.5rem] font-semibold tracking-[0.14em] text-[#e8c547]">
            ADS
          </h2>
          <p className="mt-1 text-sm text-[#9a9280]">
            Lobby banner images only · shown on player web
            {typeof data?.total === "number" ? ` · ${data.total} total` : ""}
            {isFetching ? " · refreshing…" : ""}
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setPage(1);
            void refetch();
          }}
          className="rounded-md border border-[#d4af37]/35 px-3 py-2 text-[0.7rem] font-semibold tracking-[0.1em] text-[#e8c547]"
        >
          REFRESH
        </button>
      </div>

      <div className="rounded-xl border border-[#d4af37]/35 bg-[#0c0c0c] p-5">
        <p className="text-[0.68rem] font-semibold tracking-[0.16em] text-[#8a8070]">
          UPLOAD BANNER
        </p>
        <p className="mt-2 text-sm text-[#9a9280]">
          JPEG / PNG / WebP / GIF · max 8MB · preview before save
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-4">
          <label className="inline-flex cursor-pointer items-center rounded-md bg-[linear-gradient(180deg,#e0c56a_0%,#d4af37_55%,#b8922a_100%)] px-4 py-2.5 text-[0.72rem] font-extrabold tracking-[0.1em] text-[#1a1205]">
            {uploading ? "UPLOADING…" : "CHOOSE IMAGE"}
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp,image/gif"
              disabled={uploading}
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0] ?? null;
                e.target.value = "";
                void onPickFile(file);
              }}
            />
          </label>
          {previewUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={previewUrl}
              alt="Upload preview"
              className="h-20 w-44 rounded-md border border-[#d4af37]/40 object-cover"
            />
          ) : null}
        </div>
      </div>

      {error ? <p className="text-sm text-[#ff8f8f]">{error}</p> : null}
      {msg ? <p className="text-sm text-[#7dffa3]">{msg}</p> : null}

      {isError && rows.length === 0 ? (
        <div className="rounded-xl border border-[#e74c3c]/40 bg-[rgba(120,30,30,0.2)] px-4 py-6 text-center">
          <p className="text-sm text-[#ff8f8f]">
            {extractApiError(listError, "Could not load ads.")}
          </p>
          <button
            type="button"
            onClick={() => refetch()}
            className="mt-3 rounded-md border border-[#d4af37]/50 px-3 py-1.5 text-xs font-semibold text-[#e8c547]"
          >
            Retry
          </button>
        </div>
      ) : (
        <DataTable
          columns={columns}
          rows={rows}
          rowKey={(row) => row.id}
          loading={isLoading && rows.length === 0}
          loadingMore={isFetching && page > 1}
          loadingText="Loading ads…"
          emptyText="No ad banners yet. Upload one above."
          minWidthClass="min-w-[760px]"
          page={page}
          limit={limit}
          total={total}
          onPageChange={setPage}
          onLimitChange={(next) => {
            setLimit(next);
            setPage(1);
          }}
          infinite
          hasMore={hasMore}
          onLoadMore={loadMore}
        />
      )}
    </div>
  );
}
