import { baseApi } from "./baseApi";

export type AdminFaqItem = {
  id: number;
  question: string;
  answer: string;
  sortOrder: number;
  isActive: boolean;
  createdAt: string;
};

export type AdminFaqsListArgs = {
  active?: "true" | "false";
  page?: number;
  limit?: number;
} | void;

export type AdminFaqsListResponse = {
  page: number;
  limit: number;
  total: number;
  items: AdminFaqItem[];
};

export const faqsApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getAdminFaqs: build.query<AdminFaqsListResponse, AdminFaqsListArgs>({
      query: (params) => ({
        url: "/admin/faqs",
        params: {
          page: params?.page ?? 1,
          limit: params?.limit ?? 20,
          active: params?.active,
        },
      }),
      providesTags: ["Faqs"],
    }),
    createAdminFaq: build.mutation<
      AdminFaqItem,
      { question: string; answer: string; sortOrder?: number }
    >({
      query: (body) => ({
        url: "/admin/faqs",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Faqs"],
    }),
    updateAdminFaq: build.mutation<
      AdminFaqItem,
      {
        id: number;
        body: { question?: string; answer?: string; sortOrder?: number };
      }
    >({
      query: ({ id, body }) => ({
        url: `/admin/faqs/${id}`,
        method: "PATCH",
        body,
      }),
      invalidatesTags: ["Faqs"],
    }),
    activateAdminFaq: build.mutation<AdminFaqItem, number>({
      query: (id) => ({
        url: `/admin/faqs/${id}/activate`,
        method: "PATCH",
      }),
      invalidatesTags: ["Faqs"],
    }),
    deactivateAdminFaq: build.mutation<AdminFaqItem, number>({
      query: (id) => ({
        url: `/admin/faqs/${id}/deactivate`,
        method: "PATCH",
      }),
      invalidatesTags: ["Faqs"],
    }),
    deleteAdminFaq: build.mutation<{ ok: boolean; id: number }, number>({
      query: (id) => ({
        url: `/admin/faqs/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Faqs"],
    }),
  }),
});

export const {
  useGetAdminFaqsQuery,
  useCreateAdminFaqMutation,
  useUpdateAdminFaqMutation,
  useActivateAdminFaqMutation,
  useDeactivateAdminFaqMutation,
  useDeleteAdminFaqMutation,
} = faqsApi;
