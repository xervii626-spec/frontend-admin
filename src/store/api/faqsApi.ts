import { baseApi } from "./baseApi";

export type AdminFaqItem = {
  id: number;
  question: string;
  answer: string;
  sortOrder: number;
  isActive: boolean;
  createdAt: string;
};

export const faqsApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getAdminFaqs: build.query<{ items: AdminFaqItem[] }, void>({
      query: () => "/admin/faqs",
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
  }),
});

export const {
  useGetAdminFaqsQuery,
  useCreateAdminFaqMutation,
  useActivateAdminFaqMutation,
  useDeactivateAdminFaqMutation,
} = faqsApi;
