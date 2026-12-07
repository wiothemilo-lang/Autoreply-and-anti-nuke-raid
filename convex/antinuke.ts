import { mutation, query } from "./_generated/server";
import { v } from "convex/values";
import { getManagedGuild, requireManagedGuild } from "./auth";
import { requireBotKeyStrict } from "./botAuth";
import { clampFiniteIntOrThrow, sanitizeSnowflakes } from "./limits";
import { isAntiNukeModule, normalizeAntinukeActions } from "./modules";

export const updateModule = mutation({
  args: {
    token: v.string(),
    guildId: v.string(),
    module: v.string(),
    enabled: v.optional(v.boolean()),
    threshold: v.optional(v.number()),
    windowSeconds: v.optional(v.number()),
    punish: v.optional(
      v.union(v.literal("warn"), v.literal("kick"), v.literal("ban"), v.literal("timeout")),
    ),
    actions: v.optional(v.array(v.string())),
    timeoutSeconds: v.optional(v.number()),
    whitelistRoles: v.optional(v.array(v.string())),
    heat: v.optional(v.number()),
  },
  handler: async (ctx, args) => {
    if (!isAntiNukeModule(args.module)) throw new Error("Module không hợp lệ");
    const { guild } = await requireManagedGuild(ctx, args.token, args.guildId);

    const mod = await ctx.db
      .query("antinukeModules")
      .withIndex("by_guild_module", (q) => q.eq("guildId", args.guildId).eq("module", args.module))
      .first();
    const threshold =
      args.threshold !== undefined
        ? clampFiniteIntOrThrow(args.threshold, 1, 100, "ngưỡng")
        : undefined;
    const windowSeconds =
      args.windowSeconds !== undefined
        ? clampFiniteIntOrThrow(args.windowSeconds, 1, 3600, "cửa sổ thời gian")
        : undefined;
    const timeoutSeconds =
      args.timeoutSeconds !== undefined
        ? clampFiniteIntOrThrow(args.timeoutSeconds, 1, 86400, "thời lượng timeout")
        : undefined;
    const heat =
      args.heat !== undefined ? clampFiniteIntOrThrow(args.heat, 1, 100, "nhiệt độ") : undefined;
    const whitelistRoles =
      args.whitelistRoles !== undefined ? sanitizeSnowflakes(args.whitelistRoles, 100) : undefined;

    const patch: Record<string, unknown> = { updatedAt: Date.now() };
    if (args.enabled !== undefined) patch.enabled = args.enabled;
    if (threshold !== undefined) patch.threshold = threshold;
    if (windowSeconds !== undefined) patch.windowSeconds = windowSeconds;
    if (args.actions !== undefined) {
      const { actions, strongest } = normalizeAntinukeActions(args.actions);
      patch.actions = actions;
      patch.punish = strongest;
    } else if (args.punish !== undefined) {
      // Giữ tương thích: đổi punish → đồng bộ lại actions chỉ còn hình phạt đó.
      patch.punish = args.punish;
      patch.actions = [args.punish];
    }
    if (timeoutSeconds !== undefined) patch.timeoutSeconds = timeoutSeconds;
    if (whitelistRoles !== undefined) patch.whitelistRoles = whitelistRoles;
    if (heat !== undefined) patch.heat = heat;
    // Module antinuke được bot đọc qua cache getBotConfig → đánh dấu cấu hình vừa
    // đổi để vòng tick xoá cache, nếu không bật/tắt module phải chờ tới 90 phút.
    await ctx.db.patch(guild._id, { settingsChangedAt: Date.now() });
    if (mod) {
      await ctx.db.patch(mod._id, patch);
    } else {
      const { actions, strongest } = normalizeAntinukeActions(args.actions);
      const punish = args.punish ?? strongest;
      await ctx.db.insert("antinukeModules", {
        guildId: args.guildId,
        module: args.module,
        enabled: args.enabled ?? true,
        threshold: threshold ?? 5,
        windowSeconds: windowSeconds ?? 10,
        punish,
        actions: actions.length > 0 ? actions : [punish],
        timeoutSeconds: timeoutSeconds ?? 300,
        whitelistRoles: whitelistRoles ?? [],
        heat: heat ?? 10,
        updatedAt: Date.now(),
      });
    }
    return { ok: true };
  },
});

/**
 * Raid Intel — tổng quan dữ liệu thu thập + săn nguồn cơn raid của một server:
 * số mẫu huấn luyện đã ghi, cài đặt săn nguồn cơn, và các vụ gần đây (AI verdict
 * + nghi phạm nguồn cơn bị ban). Dùng cho panel Chống nuke/raid trên web.
 */
export const raidIntel = query({
  args: { token: v.string(), guildId: v.string() },
  handler: async (ctx, { token, guildId }) => {
    const managed = await getManagedGuild(ctx, token, guildId);
    if (!managed) return null;
    const { guild } = managed;
    const samples = await ctx.db
      .query("raidSamples")
      .withIndex("by_guildId_createdAt", (q) => q.eq("guildId", guildId))
      .order("desc")
      .take(12);
    const all = await ctx.db
      .query("raidSamples")
      .withIndex("by_guildId", (q) => q.eq("guildId", guildId))
      .collect();
    return {
      huntEnabled: guild.raidHuntEnabled ?? true,
      banSuspects: guild.raidHuntBanSuspects ?? true,
      count: all.length,
      recent: samples.map((s) => ({
        module: s.module,
        createdAt: s.createdAt,
        count: s.count,
        action: s.action ?? null,
        aiClassification: s.aiClassification ?? null,
        aiConfidence: s.aiConfidence ?? null,
        aiReason: s.aiReason ?? null,
        punishedCount: s.punishedCount ?? null,
        lockdownTriggered: s.lockdownTriggered ?? false,
        clusterMemberCount: s.clusterMemberCount ?? null,
        suspectedSourceName: s.sourceHunt?.suspectedSourceName ?? null,
        banned: s.sourceHunt?.banned ?? false,
        reason: s.sourceHunt?.reason ?? null,
      })),
    };
  },
});

/**
 * Lịch sử raid bằng ứng dụng ngoài (External App Guard) — danh sách các vụ bot
 * đã chặn: AI (người dùng bị xử lý), app gì (ứng dụng ngoài được kết nối), lúc
 * nào (thời điểm). Bot ghi mỗi mẫu khi vượt ngưỡng module externalAppRaid, kèm
 * AI verdict + săn nguồn cơn.
 */
export const externalAppRaids = query({
  args: {
    token: v.string(),
    guildId: v.string(),
  },
  handler: async (ctx, { token, guildId }) => {
    if (!(await getManagedGuild(ctx, token, guildId))) return null;
    const rows = await ctx.db
      .query("raidSamples")
      .withIndex("by_guildId_createdAt", (q) => q.eq("guildId", guildId))
      .order("desc")
      .filter((q) => q.eq(q.field("module"), "externalAppRaid"))
      .take(25);
    return rows.map((s) => ({
      createdAt: s.createdAt,
      count: s.count,
      windowSeconds: s.windowSeconds,
      threshold: s.threshold,
      action: s.action ?? null,
      punish: s.punish ?? null,
      aiClassification: s.aiClassification ?? null,
      aiConfidence: s.aiConfidence ?? null,
      aiReason: s.aiReason ?? null,
      lockdownTriggered: s.lockdownTriggered ?? false,
      apps: (s.apps ?? []).map((a) => ({
        appName: a.appName ?? null,
        executorName: a.executorName ?? null,
        executorId: a.executorId ?? null,
      })),
      punished: (s.punished ?? []).map((p) => ({
        userId: p.userId ?? null,
        username: p.username ?? null,
        action: p.action ?? null,
      })),
      suspectedSourceName: s.sourceHunt?.suspectedSourceName ?? null,
      banned: s.sourceHunt?.banned ?? false,
      reason: s.sourceHunt?.reason ?? null,
    }));
  },
});

/** Bot đọc các mẫu raid gần nhất (Raid Intel) — dùng cho ambient learning (0 token AI). */
export const recentRaidSamples = query({
  args: {
    limit: v.optional(v.number()),
    /** Chìa khóa bot (botAuth) — chỉ bot có OWNER_SEED mới tính được. */
    botKey: v.optional(v.string()),
  },
  handler: async (ctx, { botKey, limit }) => {
    await requireBotKeyStrict(ctx, botKey);
    const rows = await ctx.db
      .query("raidSamples")
      .withIndex("by_createdAt", (q) => q.gt("createdAt", 0))
      .order("desc")
      .take(Math.min(Math.max(limit ?? 60, 1), 200));
    return rows.map((s) => ({
      module: s.module,
      action: s.action ?? null,
      aiReason: s.aiReason ?? null,
      aiClassification: s.aiClassification ?? null,
      apps: (s.apps ?? []).map((a) => a.appName ?? null).filter(Boolean),
    }));
  },
});
