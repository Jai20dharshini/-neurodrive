import { MOCK_SESSIONS, MOCK_ANALYTICS } from "./mockData";

const delay = (ms: number) => new Promise(res => setTimeout(res, ms));

export const api = {
  auth: {
    login: async (data: any) => {
      await delay(1000);
      return { token: "mock_jwt_token", user: { id: "1", name: "Alex Driver", email: "alex@neurodrive.ai" } };
    },
    signup: async (data: any) => {
      await delay(1000);
      return { success: true };
    }
  },
  sessions: {
    getAll: async () => {
      await delay(800);
      return MOCK_SESSIONS;
    }
  },
  analytics: {
    getStats: async () => {
      await delay(800);
      return MOCK_ANALYTICS;
    }
  }
};