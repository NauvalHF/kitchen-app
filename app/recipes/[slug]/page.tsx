import Link from "next/link";
import { notFound } from "next/navigation";

// 1. Keep your database or mock data here (or import it from a shared file)
const RECIPE_DATABASE: Record<
  string, 
  { title: string; time: string; difficulty: string; image: string; ingredients: string[]; steps: string[] }
> = {
  "sambal-bawang": {
    title: "Sambal Bawang Spesial Awet Tahan Lama",
    time: "20 Mins",
    difficulty: "Easy",
    image: "https://images.unsplash.com/photo-1626132647523-66f5bf380027?q=80&w=800",
    ingredients: [
      "150g Bawang Merah (kupas, biarkan utuh)",
      "100g Cabai Rawit Merah & Hijau",
      "1 sdt Terasi Bakar",
      "1 sdt Garam & 1/2 sdt Penyedap",
      "150ml Minyak Goreng"
    ],
    steps: [
      "Panaskan minyak, goreng bawang merah dan cabai rawit hingga layu (jangan sampai kering).",
      "Angkat dan tiriskan, lalu ulek kasar bersama terasi, garam, dan penyedap.",
      "Goreng kembali sambal ulek ke dalam minyak bekas tadi menggunakan api sangat kecil hingga warnanya agak gelap.",
      "Dinginkan sepenuhnya sebelum dimasukkan ke dalam wadah kedap udara agar awet."
    ]
  },
  "fudgy-brownies": {
    title: "Premium Fudgy Brownies Shiny Crust",
    time: "45 Mins",
    difficulty: "Medium",
    image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?q=80&w=800",
    ingredients: [
      "150g Dark Cooking Chocolate (DCC)",
      "50g Mentega / Butter",
      "40ml Minyak Goreng",
      "2 butir Telur Ayam",
      "135g Gula Halus (harus gula asli agar keluar shiny crust)",
      "100g Tepung Terigu Protein Sedang",
      "35g Cokelat Bubuk Premium"
    ],
    steps: [
      "Tim DCC, mentega, dan minyak goreng hingga meleleh sempurna, lalu sisihkan sampai hangat kuku.",
      "Kocok telur dan gula halus menggunakan whisk hingga gula benar-benar larut (kunci utama shiny crust).",
      "Masukkan lelehan cokelat ke dalam kocokan telur, aduk rata.",
      "Ayak tepung terigu dan cokelat bubuk ke dalam adonan, aduk perlahan dengan spatula hingga kental dan berat.",
      "Tuang ke loyang bersemir kertas roti, beri topping sesuai selera, lalu panggang di oven suhu 180°C selama 25-30 menit."
    ]
  },
  "nasi-goreng": {
    title: "Nasi Goreng Kampung Bumbu Bakar",
    time: "15 Mins",
    difficulty: "Easy",
    image: "https://images.unsplash.com/photo-1600891964599-f61ba0e24092?q=80&w=800",
    ingredients: [
      "1 piring penuh Nasi Putih Dingin (pera)",
      "3 siung Bawang Merah & 2 siung Bawang Putih",
      "3 buah Cabai Rawit (sesuai selera)",
      "1 butir Telur Ayam",
      "1 sdm Kecap Manis Premium",
      "Garam, merica, dan kaldu bubuk secukupnya"
    ],
    steps: [
      "Bakar bawang merah, bawang putih, dan cabai di atas teflon tanpa minyak hingga agak gosong, lalu ulek kasar.",
      "Panaskan sedikit minyak, tumis bumbu bakar ulek hingga harum.",
      "Sisihkan bumbu di pinggir wajan, masukkan telur, lalu buat orak-arik.",
      "Masukkan nasi putih, kecilkan api, tambahkan kecap manis, garam, merica, dan kaldu bubuk.",
      "Besarkan api maksimal, aduk cepat selama 2 menit hingga timbul aroma smokey khas wajan panas."
    ]
  },
  "sate-ayam": {
    title: "Sate Ayam Madura Saus Kacang Kental",
    time: "40 Mins",
    difficulty: "Hard",
    image: "https://images.unsplash.com/photo-1529042410759-befb1204b468?q=80&w=800",
    ingredients: [
      "500g Fillet Dada Ayam (potong dadu)",
      "150g Kacang Tanah (goreng matang)",
      "3 siung Bawang Putih & 4 siung Bawang Merah",
      "2 butir Kemiri Sangrai",
      "3 sdm Kecap Manis & 1 sdm Air Asam Jawa",
      "Tusuk sate secukupnya"
    ],
    steps: [
      "Haluskan kacang tanah goreng, bawang merah, bawang putih, dan kemiri. Tumis bumbu halus dengan sedikit minyak dan air hingga mengeluarkan minyak dan mengental.",
      "Ambil 2 sdm bumbu kacang, campur dengan 2 sdm kecap manis untuk bumbu marinasi ayam.",
      "Lumuri potongan ayam dengan bumbu marinasi selama 15 menit, lalu tusuk ke tusukan sate.",
      "Bakar sate di atas panggangan sambil sesekali diolesi sisa bumbu marinasi hingga matang merata.",
      "Sajikan sate ayam dengan siraman bumbu kacang kental, kecap manis, dan irisan bawang merah segar."
    ]
  },
  "japanese-pancake": {
    title: "Fluffy Japanese Soufflé Pancake Anti Gagal",
    time: "30 Mins",
    difficulty: "Medium",
    image: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?q=80&w=800",
    ingredients: [
      "2 butir Telur Ayam (pisahkan kuning dan putihnya)",
      "30g Tepung Terigu Protein Rendah",
      "20ml Susu Cair Full Cream",
      "25g Gula Pasir",
      "1/2 sdt Ekstrak Vanila",
      "1 sdt Air Perasan Lemon"
    ],
    steps: [
      "Campur kuning telur, susu cair, dan vanila, aduk rata dengan whisk. Masukkan tepung terigu yang sudah diayak, aduk balik hingga rata.",
      "Di wadah terpisah, kocok putih telur dan air lemon dengan mixer. Masukkan gula pasir bertahap (3 kali) hingga membentuk meringue yang stiff peak (kaku berujung lancip).",
      "Campur 1/3 meringue ke adonan kuning telur, aduk lipat perlahan. Tuang kembali campuran ini ke sisa meringue, aduk balik sangat perlahan agar udara tidak kempis.",
      "Panaskan teflon anti lengket dengan api paling kecil, beri sedikit minyak lalu lap dengan tisu.",
      "Sendokkan adonan menumpuk tinggi, beri 1 sdt air di sudut teflon, tutup selama 4-5 menit. Balik pancake, masak kembali selama 3-4 menit hingga matang."
    ]
  },
  "es-kopi-susu": {
    title: "Es Kopi Susu Gula Aren Kekinian Ala Cafe",
    time: "10 Mins",
    difficulty: "Easy",
    image: "https://images.unsplash.com/photo-1541167760496-1628856ab772?q=80&w=800",
    ingredients: [
      "2 sdt Kopi Bubuk Instan Tanpa Ampas",
      "50ml Air Panas",
      "30ml Sirup Gula Aren Cair Premium",
      "120ml Susu Cair Full Cream / Fresh Milk",
      "20ml Evaporated Milk (untuk efek gurih creamy)",
      "Es batu secukupnya"
    ],
    steps: [
      "Larutkan kopi bubuk instan dengan 50ml air panas mendidih, aduk rata dan biarkan agak dingin.",
      "Siapkan gelas saji, tuangkan sirup gula aren di lapisan paling bawah.",
      "Masukkan es batu secukupnya hingga memenuhi setengah gelas.",
      "Tuangkan susu cair full cream perlahan, disusul dengan susu evaporasi di atasnya.",
      "Terakhir, tuangkan larutan kopi hitam secara perlahan di lapisan paling atas untuk mendapatkan efek gradasi layer yang cantik."
    ]
  },
  "bebek-madura": {
    title: "Rahasia Bebek Madura Bumbu Hitam Pekat",
    time: "90 Mins",
    difficulty: "Hard",
    image: "https://images.unsplash.com/photo-1514516345957-556ca7d90a29?q=80&w=800",
    ingredients: [
      "1 ekor Bebek (potong 4 bagian, cuci bersih dengan jeruk nipis)",
      "15 siung Bawang Merah & 8 siung Bawang Putih",
      "15 buah Cabai Rawit Merah & 10 buah Cabai Merah Keriting",
      "5 butir Kemiri & 2 sdm Ketumbar Bubuk",
      "2 ruas Lengkuas, 2 ruas Jahe, & 2 batang Serai",
      "1 sdm Asam Jawa (larutkan dengan sedikit air)",
      "Minyak goreng dalam jumlah banyak (minimal 500ml)"
    ],
    steps: [
      "Haluskan semua bumbu (bawang, cabai, kemiri, ketumbar, jahe, lengkuas, serai).",
      "Ungkep potongan bebek bersama bumbu halus, air asam jawa, garam, dan air secukupnya hingga bebek benar-benar empuk dan bumbu meresap kering.",
      "Tiriskan bebek, pisahkan dari sisa bumbu ungkepannya.",
      "Goreng bebek dalam minyak banyak yang sudah panas hingga garing kecokelatan, angkat.",
      "Masukkan sisa bumbu ungkepan tadi ke dalam minyak bekas menggoreng bebek. Masak dengan api kecil, aduk terus selama 30-45 menit hingga bumbu berubah warna menjadi hitam pekat (jangan sampai gosong). Siramkan bumbu hitam di atas bebek goreng."
    ]
  },
  "classic-croissant": {
    title: "Classic French Croissant Flaky Layered",
    time: "120 Mins",
    difficulty: "Hard",
    image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?q=80&w=800",
    ingredients: [
      "250g Tepung Terigu Protein Tinggi",
      "30g Gula Pasir & 5g Garam",
      "5g Ragi Instan",
      "130ml Air Es Dingin",
      "25g Mentega Unsalted (untuk adonan)",
      "125g Korsvet / Pastry Butter khusus (untuk laminasi layer)"
    ],
    steps: [
      "Campur tepung, ragi, gula, garam, air es, dan 25g mentega. Uleni hingga setengah kalis, bentuk persegi, bungkus plastik wrap lalu simpan di kulkas selama 2 jam.",
      "Pipihkan pastry butter khusus (korsvet) membentuk kotak padat berukuran setengah dari adonan tepung.",
      "Keluarkan adonan, gilas memanjang, letakkan butter di tengah lalu lipat adonan hingga membungkus butter rapat-rapat.",
      "Gilas memanjang, lakukan lipatan single (lipat sepertiga ke tengah), putar 90 derajat, gilas lagi, lalu simpan di freezer 20 menit. Ulangi proses gilas-lipat ini sebanyak 3 kali untuk membentuk layer flaky.",
      "Gilas tipis adonan akhir, potong menjadi bentuk segitiga memanjang, gulung dari bagian lebar ke ujung lancip. Istirahatkan (proofing) selama 1 jam hingga mengembang, olesi kuning telur, lalu panggang suhu 200°C selama 15-18 menit."
    ]
  }
};  

// 2. The Page component automatically receives 'params' containing the URL slug
export default async function RecipeDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  
  // Find the recipe in our database matching the URL slug
  const recipe = RECIPE_DATABASE[slug];

  // If the user types a URL that doesn't exist (e.g., /recipes/fried-chicken), show a 404 page
  if (!recipe) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-background py-12 px-6">
      <div className="max-w-3xl mx-auto space-y-8">
        
        {/* Back navigation */}
        <Link href="/" className="text-sm font-bold text-secondary hover:underline">
          ← Back to Home
        </Link>

        {/* Dynamic Image & Badges */}
        <div className="relative aspect-video rounded-3xl overflow-hidden shadow-lg">
          <img src={recipe.image} alt={recipe.title} className="w-full h-full object-cover" />
          <div className="absolute top-4 left-4 bg-background/80 backdrop-blur-md text-foreground px-3 py-1 rounded-xl text-xs font-bold border border-foreground/5">
            ⏱️ {recipe.time} | 🔥 {recipe.difficulty}
          </div>
        </div>

        {/* Dynamic Title */}
        <h1 className="text-3xl md:text-5xl font-black tracking-tight text-foreground leading-tight">
          {recipe.title}
        </h1>

        <hr className="border-foreground/10" />

        {/* Dynamic Ingredients Section */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold tracking-tight text-foreground">Bahan-Bahan</h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {recipe.ingredients.map((ing, i) => (
              <li key={i} className="flex items-center gap-2 text-foreground/80 font-medium">
                <span className="h-2 w-2 rounded-full bg-secondary" /> {ing}
              </li>
            ))}
          </ul>
        </div>

        <hr className="border-foreground/10" />

        {/* Dynamic Steps Section */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold tracking-tight text-foreground">Cara Memasak</h2>
          <ol className="space-y-4">
            {recipe.steps.map((step, i) => (
              <li key={i} className="flex gap-4 items-start text-foreground/80 font-medium leading-relaxed">
                <span className="flex items-center justify-center h-6 w-6 rounded-full bg-primary/20 text-foreground font-black text-xs shrink-0 mt-0.5">
                  {i + 1}
                </span>
                <p>{step}</p>
              </li>
            ))}
          </ol>
        </div>

      </div>
    </main>
  );
}