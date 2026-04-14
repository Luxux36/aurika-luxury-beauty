import { Router, type IRouter } from "express";
import { db, contactTable } from "@workspace/db";
import { UpdateContactBody, GetContactResponse, UpdateContactResponse } from "@workspace/api-zod";
import { eq } from "drizzle-orm";
import { requireAdmin } from "../middlewares/requireAdmin";

const router: IRouter = Router();

function serializeContact(c: typeof contactTable.$inferSelect) {
  return { ...c, updatedAt: c.updatedAt.toISOString() };
}

const DEFAULT_CONTACT = {
  address: "Gedimino g. 8, Tauragė, LT-72237",
  phone: "+370 699 01566",
  hoursWeekday: "Pirmadienis–Penktadienis: 9:00–19:00",
  hoursSaturday: "Šeštadienis: 9:00–16:00",
  facebookUrl: "https://www.facebook.com/profile.php?id=100007845641301",
};

router.get("/contact", async (_req, res): Promise<void> => {
  const [contact] = await db.select().from(contactTable).limit(1);

  if (!contact) {
    const [created] = await db.insert(contactTable).values(DEFAULT_CONTACT).returning();
    res.json(GetContactResponse.parse(serializeContact(created)));
    return;
  }

  res.json(GetContactResponse.parse(serializeContact(contact)));
});

router.put("/contact", requireAdmin, async (req, res): Promise<void> => {
  const parsed = UpdateContactBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const [existing] = await db.select().from(contactTable).limit(1);

  if (!existing) {
    const [created] = await db
      .insert(contactTable)
      .values({ ...DEFAULT_CONTACT, ...parsed.data })
      .returning();
    res.json(GetContactResponse.parse(serializeContact(created)));
    return;
  }

  const [updated] = await db
    .update(contactTable)
    .set(parsed.data)
    .where(eq(contactTable.id, existing.id))
    .returning();

  res.json(UpdateContactResponse.parse(serializeContact(updated)));
});

export default router;
