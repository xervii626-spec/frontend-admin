import { baseApi } from "./baseApi";

export type AdminAnnouncementItem = {
  id: number;
  name: string;
  description: string;
  status: "queued" | "sending" | "done" | "failed" | string;
  totalTargets: number;
  deliveredCount: number;
  lastError: string | null;
  sentAt: string | null;
  createdAt: string;
};

export const announcementsApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getAdminAnnouncements: build.query<
      { items: AdminAnnouncementItem[] },
      void
    >({
      query: () => "/admin/announcements",
      providesTags: ["Announcements"],
    }),
    createAdminAnnouncement: build.mutation<
      AdminAnnouncementItem,
      { name: string; description: string }
    >({
      query: (body) => ({
        url: "/admin/announcements",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Announcements"],
    }),
  }),
});

export const {
  useGetAdminAnnouncementsQuery,
  useCreateAdminAnnouncementMutation,
} = announcementsApi;
