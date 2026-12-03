import { baseApi } from "./baseApi";

export type AdminAdItem = {
  id: number;
  imageUrl: string;
  imageKey: string | null;
  sortOrder: number;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
};

export type PresignResponse = {
  mode: "s3" | "local";
  key: string;
  contentType: string;
  uploadUrl: string;
  publicUrl: string;
  expiresInSec: number;
  headers: Record<string, string>;
};

export const adsApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getAdminAds: build.query<
      {
        page: number;
        limit: number;
        total: number;
        items: AdminAdItem[];
      },
      { page?: number; limit?: number } | void
    >({
      query: (params) => ({
        url: "/admin/ads",
        params: {
          page: params?.page ?? 1,
          limit: params?.limit ?? 20,
        },
      }),
      providesTags: ["Ads"],
    }),
    createAdminAd: build.mutation<
      AdminAdItem,
      {
        imageUrl: string;
        imageKey?: string;
        sortOrder?: number;
        isActive?: boolean;
      }
    >({
      query: (body) => ({
        url: "/admin/ads",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Ads"],
    }),
    updateAdminAd: build.mutation<
      AdminAdItem,
      {
        id: number;
        body: {
          imageUrl?: string;
          imageKey?: string;
          sortOrder?: number;
          isActive?: boolean;
        };
      }
    >({
      query: ({ id, body }) => ({
        url: `/admin/ads/${id}`,
        method: "PATCH",
        body,
      }),
      invalidatesTags: ["Ads"],
    }),
    activateAdminAd: build.mutation<AdminAdItem, number>({
      query: (id) => ({
        url: `/admin/ads/${id}/activate`,
        method: "PATCH",
      }),
      invalidatesTags: ["Ads"],
    }),
    deactivateAdminAd: build.mutation<AdminAdItem, number>({
      query: (id) => ({
        url: `/admin/ads/${id}/deactivate`,
        method: "PATCH",
      }),
      invalidatesTags: ["Ads"],
    }),
    deleteAdminAd: build.mutation<{ ok: boolean; id: number }, number>({
      query: (id) => ({
        url: `/admin/ads/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Ads"],
    }),
    presignUpload: build.mutation<
      PresignResponse,
      { contentType: string; fileName?: string; folder?: string }
    >({
      query: (body) => ({
        url: "/admin/uploads/presign",
        method: "POST",
        body,
      }),
    }),
  }),
});

export const {
  useGetAdminAdsQuery,
  useCreateAdminAdMutation,
  useUpdateAdminAdMutation,
  useActivateAdminAdMutation,
  useDeactivateAdminAdMutation,
  useDeleteAdminAdMutation,
  usePresignUploadMutation,
} = adsApi;
