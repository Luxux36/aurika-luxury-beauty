import { db } from "./index";
import { servicesTable, testimonialsTable } from "./schema";

const existingServices = await db.select().from(servicesTable);
if (existingServices.length === 0) {
  await db.insert(servicesTable).values([
    { title: "Moterų kirpimas", description: null, price: "Nuo €15", sortOrder: 0 },
    { title: "Vyriškas kirpimas", description: null, price: "Nuo €10", sortOrder: 1 },
    { title: "Plaukų dažymas", description: null, price: "Nuo €30", sortOrder: 2 },
    { title: "Nagų priežiūra", description: "Manikiūras / Pedikiūras", price: "Nuo €15", sortOrder: 3 },
    { title: "Kosmetologinės procedūros", description: null, price: "Nuo €25", sortOrder: 4 },
    { title: "Šukuosenų kūrimas", description: null, price: "Nuo €20", sortOrder: 5 },
  ]);
  console.log("Services seeded");
} else {
  console.log("Services already exist:", existingServices.length);
}

const existingTestimonials = await db.select().from(testimonialsTable);
if (existingTestimonials.length === 0) {
  await db.insert(testimonialsTable).values([
    { name: "Rasa M.", text: "Puikus salonas! Einu čia jau keletą metų ir visada esu patenkinta rezultatu. Atlikė nuostabų dažymą, plaukai atrodo tiesiog žavingi.", rating: 5, sortOrder: 0 },
    { name: "Lina K.", text: "Labai profesionali komanda. Greitai, tvarkingai ir kokybiškai. Rekomenduoju visoms draugėms!", rating: 5, sortOrder: 1 },
    { name: "Jolanta P.", text: "Malonus aptarnavimas, šilta atmosfera. Manikiūras atliktas tobulai. Tikrai grįšiu!", rating: 5, sortOrder: 2 },
    { name: "Viktorija S.", text: "Čia dirba tikros savo srities profesionalės. Plaukų spalva laikosi puikiai, o pati procedūra buvo labai maloni.", rating: 5, sortOrder: 3 },
  ]);
  console.log("Testimonials seeded");
} else {
  console.log("Testimonials already exist:", existingTestimonials.length);
}

process.exit(0);
