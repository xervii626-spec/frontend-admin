import { baseApi } from "./baseApi";

export type AnnouncementAudience = "all" | "master" | "sub";

export type AdminAnnouncementItem = {
  id: number;
  name: string;
  description: string;
  status: "queued" | "sending" | "done" | "failed" | string;
  audienceType: AnnouncementAudience | string;
  targetAgentId: number | null;
  targetAgentName: string | null;
  totalTargets: number;
  deliveredCount: number;
  lastError: string | null;
  sentAt: string | null;
  createdAt: string;
};

export type AdminAnnouncementsListArgs = {
  audienceType?: AnnouncementAudience | "any";
  page?: number;
  limit?: number;
} | void;

export type AdminAnnouncementsListResponse = {
  page: number;
  limit: number;
  total: number;
  items: AdminAnnouncementItem[];
};

export const announcementsApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getAdminAnnouncements: build.query<
      AdminAnnouncementsListResponse,
      AdminAnnouncementsListArgs
    >({
      query: (params) => ({
        url: "/admin/announcements",
        params: {
          page: params?.page ?? 1,
          limit: params?.limit ?? 20,
          ...(params?.audienceType && params.audienceType !== "any"
            ? { audienceType: params.audienceType }
            : {}),
        },
      }),
      providesTags: ["Announcements"],
    }),
    createAdminAnnouncement: build.mutation<
      AdminAnnouncementItem,
      {
        name: string;
        description: string;
        audienceType: AnnouncementAudience;
        targetAgentId?: number;
      }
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
