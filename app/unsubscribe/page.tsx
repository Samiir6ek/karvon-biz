import { db } from "@/lib/db/client";

export const metadata = {
  title: "Obunani bekor qilish | Karvon",
  robots: { index: false, follow: false },
};

export default async function UnsubscribePage({
  searchParams,
}: {
  searchParams: Promise<{ token?: string }>;
}) {
  const { token } = await searchParams;

  let message = "Noto‘g‘ri havola.";
  let success = false;

  if (token) {
    const subscriber = await db.subscriber.findUnique({ where: { unsubscribeToken: token } });
    if (subscriber) {
      if (subscriber.status === "active") {
        await db.subscriber.update({
          where: { id: subscriber.id },
          data: { status: "unsubscribed" },
        });
      }
      success = true;
      message = "Obunangiz bekor qilindi. Endi sizga email yuborilmaydi.";
    } else {
      message = "Bu havola endi amal qilmaydi.";
    }
  }

  return (
    <div className="mx-auto flex max-w-md flex-col items-center gap-3 px-4 py-24 text-center">
      <h1 className="font-heading text-2xl font-bold text-(--color-slate)">
        {success ? "Obuna bekor qilindi" : "Xatolik"}
      </h1>
      <p className="text-(--color-slate)/70">{message}</p>
    </div>
  );
}
