export type ItemCategory = "task" | "idea" | "reminder" | "inbox";

export type TagColor =
  | "sage"
  | "orange"
  | "mustard"
  | "clay"
  | "rose"
  | "cocoa"
  | "sky"
  | "plum";

export interface Database {
  public: {
    Tables: {
      items: {
        Row: {
          id: string;
          created_at: string;
          updated_at: string;
          user_id: string;
          category: ItemCategory;
          title: string;
          body: string | null;
          transcript: string | null;
          audio_url: string | null;
          audio_duration_s: number | null;
          due_at: string | null;
          remind_at: string | null;
          is_done: boolean;
          is_archived: boolean;
          is_pinned: boolean;
          confidence: number | null;
          ai_suggested_category: boolean;
        };
        Insert: Omit<
          Database["public"]["Tables"]["items"]["Row"],
          "id" | "created_at" | "updated_at"
        >;
        Update: Partial<Database["public"]["Tables"]["items"]["Insert"]>;
      };
      tags: {
        Row: {
          id: string;
          created_at: string;
          user_id: string;
          label: string;
          color: TagColor;
        };
        Insert: Omit<Database["public"]["Tables"]["tags"]["Row"], "id" | "created_at">;
        Update: Partial<Database["public"]["Tables"]["tags"]["Insert"]>;
      };
      item_tags: {
        Row: {
          item_id: string;
          tag_id: string;
        };
        Insert: Database["public"]["Tables"]["item_tags"]["Row"];
        Update: Partial<Database["public"]["Tables"]["item_tags"]["Insert"]>;
      };
      profiles: {
        Row: {
          id: string;
          updated_at: string;
          full_name: string | null;
          avatar_url: string | null;
          plan: "free" | "pro" | "teams";
          voice_language: string;
          app_language: string;
          theme: "light" | "dark" | "system";
          ai_summarization: boolean;
          auto_punctuation: boolean;
          silence_timeout_s: number;
        };
        Insert: Omit<Database["public"]["Tables"]["profiles"]["Row"], "updated_at">;
        Update: Partial<Database["public"]["Tables"]["profiles"]["Insert"]>;
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
  };
}

/** Convenience type for an item with its tags joined */
export interface ItemWithTags {
  id: string;
  created_at: string;
  category: ItemCategory;
  title: string;
  body: string | null;
  transcript: string | null;
  audio_url: string | null;
  audio_duration_s: number | null;
  due_at: string | null;
  remind_at: string | null;
  is_done: boolean;
  is_archived: boolean;
  is_pinned: boolean;
  tags: Array<{ id: string; label: string; color: TagColor }>;
}
