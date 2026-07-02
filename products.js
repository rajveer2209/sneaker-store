/* ==============================================
   KICKSFUSION — Shared Product Data
   ============================================== */

const ALL_SIZES = ["UK 6","UK 7","UK 8","UK 9","UK 10","UK 11","UK 12"];

const PRODUCTS = {
  sports: {
    title: "SPORTS",
    banner: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=1400&q=80",
    items: []
  },
  lows: {
    title: "LOWS",
    banner: "af1_1.jpg",
    items: [
      { 
        id: 101, 
        name: "NIKE SB DUNK Low Travis Scott", 
        brand: "Nike", 
        price: "₹3,000", 
        oldPrice: "₹5,500", 
        image: "nike_sb_1.jpg", 
        images: ["nike_sb_1.jpg", "nike_sb_2.jpg", "nike_sb_4.jpg", "nike_sb_3.jpg", "nike_sb_5.jpg"], 
        badge: "hot", 
        material: "Suede base, bandana print canvas overlays, rope laces, Nike SB cushioning", 
        sizes: ALL_SIZES, 
        description: "The Travis Scott x Nike SB Dunk Low features a unique, eclectic design with wear-away bandana print overlays and tartan plaid panels. This collaboration represents Travis Scott's first official skate shoe with Nike SB, blending rugged textures with the iconic SB silhouette. Premium materials like nubuck and thick rope laces complete this limited-edition masterpiece." 
      },
      { 
        id: 102, 
        name: "Nike Dunk Low SB TRD QS Black Pigeon", 
        brand: "Nike", 
        price: "₹3,000", 
        oldPrice: "₹4,500", 
        image: "pigeon_4.jpg", 
        images: ["pigeon_4.jpg", "pigeon_2.jpg", "pigeon_1.jpg", "pigeon_3.jpg"], 
        badge: "hot", 
        material: "Black nubuck and Stetson waterproof leather, Pigeon embroidery on lateral heel, Sienna orange accents", 
        sizes: ALL_SIZES, 
        description: "A landmark collaboration between Nike SB and Jeff Staple, the 'Black Pigeon' features a primarily black upper with the signature Pigeon embroidery on the lateral heel. Constructed from premium nubuck and waterproof leather, it pays homage to the legendary 2005 release that defined sneaker culture." 
      },
      { 
        id: 104, 
        name: "Nike Air Force 1 Low White", 
        brand: "Nike", 
        price: "₹2,500", 
        oldPrice: "₹5,000", 
        image: "af1_1.jpg", 
        images: ["af1_1.jpg", "af1_2.jpg", "af1_3.jpg", "af1_4.jpg", "af1_5.jpg"], 
        badge: null, 
        material: "Full-grain leather upper, Nike Air cushioning, pivoting rubber outsole", 
        sizes: ALL_SIZES, 
        description: "The radiant, classic, and clean Nike Air Force 1 Low White is a timeless icon. Featuring a full-grain leather upper, perforated toe box for breathability, and the legendary Nike Air unit in the heel for all-day comfort. It’s the ultimate staple for any wardrobe, offering a crisp, premium look that effortlessly complements any style." 
      },
      { 
        id: 105, 
        name: "Nike SB Dunk Low Supreme Rammellzee", 
        brand: "Nike", 
        price: "₹3,500", 
        oldPrice: "₹4,000", 
        image: "rammellzee_1.jpg", 
        images: ["rammellzee_1.jpg", "rammellzee_2.jpg", "rammellzee_3.jpg", "rammellzee_4.jpg"], 
        badge: "hot", 
        material: "Black suede mudguard and toe cap, graffiti-print canvas overlays, padded black nylon collar, gum rubber outsole", 
        sizes: ALL_SIZES, 
        description: "The Nike SB Dunk Low x Supreme x Rammellzee is a bold three-way collaboration paying tribute to the legendary New York graffiti artist Rammellzee. The upper features a striking collage-print canvas with vibrant, abstract artwork layered over a black suede base. Gold-tone lace dubrae and a classic gum rubber outsole complete this collectible silhouette, blending street art heritage with skate culture." 
      },
      { 
        id: 106, 
        name: "Nike SB Dunk Low Futura Laboratories Bleached Aqua", 
        brand: "Nike", 
        price: "₹3,000", 
        oldPrice: "₹5,000", 
        image: "futura_1.jpg", 
        images: ["futura_1.jpg", "futura_2.jpg", "futura_3.jpg", "futura_4.jpg"], 
        badge: "hot", 
        material: "Canvas upper with abstract Futura print, woven nylon toe box and tongue, suede accents, mesh lining, Nike Zoom Air heel cushioning, translucent aqua rubber outsole", 
        sizes: ALL_SIZES, 
        description: "The Nike SB Dunk Low x Futura Laboratories 'Bleached Aqua' is a vibrant collaboration with legendary graffiti artist Futura. Dressed in a Bleached Aqua, Geode Teal, and White colorway, the upper features Futura's signature abstract brushstroke artwork on printed canvas overlays, paired with woven nylon on the toe box and tongue for breathability. Suede accents add premium texture, while the padded SB collar provides comfort. Dual FL and Nike SB branding adorns the tongue, with Futura's iconic signature on the insole and a reflective 3M heel panel. Built on a white midsole with contrast teal stitching and a translucent aqua rubber outsole, it comes with unique two-tone aqua laces and an extra set of violet oval laces." 
      },
      { 
        id: 107, 
        name: "Nike Dunk Low SB Why So Sad? x The Predatory Bird", 
        brand: "Nike", 
        price: "₹3,000", 
        oldPrice: "₹5,500", 
        image: "whysosad_1.jpg", 
        images: ["whysosad_1.jpg", "whysosad_2.jpg", "whysosad_3.jpg", "whysosad_4.jpg", "whysosad_5.jpg"], 
        badge: "hot", 
        material: "Light blue leather base, navy suede overlays, wear-away Coastal Blue to Speed Yellow Swoosh, red suede heel tabs, Nike Zoom Air heel unit, translucent icy rubber outsole", 
        sizes: ALL_SIZES, 
        description: "The Nike SB Dunk Low 'Why So Sad?' is a meaningful collaboration with Scottish pro skateboarder John Rattray, designed to promote mental health awareness and suicide prevention. The upper features a light blue leather base paired with rich navy suede overlays, creating a striking two-tone blue colorway. Its standout feature is the wear-away Swoosh that transitions from Coastal Blue to Speed Yellow as it breaks in, symbolizing the journey through emotional struggles to brighter days. The 'Predatory Bird' mascot is embroidered on the lateral heel, while the red suede heel tabs sport a yellow question mark. A Nike Zoom Air heel unit provides impact protection, and the translucent icy rubber outsole completes this purpose-driven silhouette." 
      },
      { 
        id: 108, 
        name: "Nike Dunk Low What The Duck Home University of Oregon PE", 
        brand: "Nike", 
        price: "₹3,500", 
        oldPrice: "₹6,000", 
        image: "wtduck_1.jpg", 
        images: ["wtduck_1.jpg", "wtduck_2.jpg", "wtduck_3.jpg", "wtduck_4.jpg", "wtduck_5.jpg"], 
        badge: "exclusive", 
        material: "Premium nubuck, leather and suede overlays, patent leather Swoosh, 3M reflective panels, elephant print heel tabs, metallic accents, microfiber lining, rubber outsole", 
        sizes: ALL_SIZES, 
        description: "The Nike Dunk Low 'What The Duck' Home is an ultra-exclusive Player Exclusive from the University of Oregon's Ducks of a Feather (DOAF) program. Celebrating 25 years of iconic Oregon Ducks football uniforms, this patchwork masterpiece blends elements from over eleven distinct uniform designs into one bold silhouette. The upper features a wild collage of premium nubuck, leather, suede, and patent leather in Black, Vivid Pink, Volt, and Apple Green. 3M reflective panels sit behind perforated toe sections, while metallic glossy Swooshes replicate the look of football helmets. DOAF branding appears on the heel tab and tongue, with an elephant print accent on the rear. Limited to approximately 5,000 pairs, this collector's grail represents the pinnacle of Oregon Ducks sneaker culture." 
      },
      { 
        id: 110, 
        name: "NIKE TRAVIS SCOTT BLACK", 
        brand: "Nike", 
        price: "₹3,000", 
        oldPrice: "₹5,500", 
        image: "travis_blk_1.jpg", 
        images: ["travis_blk_1.jpg", "travis_blk_2.jpg", "travis_blk_3.jpg", "travis_blk_4.jpg"], 
        badge: "hot", 
        material: "Black nubuck and suede upper, contrast white stitching, reversed oversized Swoosh, encapsulated Air-sole cushioning, solid black rubber outsole", 
        sizes: ALL_SIZES, 
        description: "The Travis Scott x Air Jordan 1 Low OG SP 'Black Phantom' is a stealthy, monochromatic masterpiece that marks a departure from Travis Scott's typical earth-tone palette. Constructed from premium black nubuck and suede, the upper is outlined with crisp white contrast stitching that highlights every panel. The signature reversed oversized Swoosh sits on the lateral side, while the heel tabs feature mismatched embroidery — the Air Jordan Wings logo on the right and a custom bee motif inspired by Travis Scott's daughter Stormi on the left. 'Cactus Jack' and 'NIKE AIR' branding adorn the tongue, with co-branded insoles completing the package. Encapsulated Air-sole cushioning delivers comfort, and the solid black rubber outsole provides durable traction. Comes with three sets of laces — black, red, and two-toned white and black." 
      },
    ]
  },
  highs: {
    title: "HIGHS",
    banner: "converse_ltd_1.jpg",
    items: [
      { 
        id: 103, 
        name: "CONVERSE CHUCK 70 LTD ADDITION", 
        brand: "Converse", 
        price: "₹2,800", 
        oldPrice: "₹5,000", 
        image: "converse_ltd_1.jpg", 
        images: ["converse_ltd_1.jpg", "converse_ltd_2.jpg", "converse_ltd_3.jpg", "converse_ltd_4.jpg", "converse_ltd_5.jpg"], 
        badge: "exclusive", 
        material: "Premium heavy-grade wave canvas upper, gradient blue tones, OrthoLite cushioning for comfort, heritage license plate", 
        sizes: ALL_SIZES, 
        description: "This limited edition Converse Chuck 70 elevates the iconic silhouette with premium materials and unique detailing. Featuring a multi-toned wave canvas upper in gradient blue hues, it maintains the classic Chuck 70 DNA with upgraded hardware and specialized styling for a high-fashion look." 
      },
      { 
        id: 109, 
        name: "CONVERSE CHUCK 70 GRAPHIC", 
        brand: "Converse", 
        price: "₹3,500", 
        oldPrice: "₹5,500", 
        image: "converse_gfx_1.jpg", 
        images: ["converse_gfx_1.jpg", "converse_gfx_2.jpg", "converse_gfx_3.jpg", "converse_gfx_4.jpg"], 
        badge: "exclusive", 
        material: "100% printed canvas upper, signature rubber toe cap, vulcanized rubber outsole with diamond-pattern tread, OrthoLite cushioned insole, metal eyelets, cotton laces", 
        sizes: ALL_SIZES, 
        description: "The Converse Chuck 70 Graphic takes the timeless high-top silhouette and transforms it into a wearable work of art. Featuring an eye-catching, bold monster graphic print that wraps around the entire canvas upper, each shoe displays a different angle of the character — fierce glowing eyes on the lateral side and a wide-open roaring mouth on the medial. The classic All Star ankle patch is cleverly integrated into the artwork. Built on the premium Chuck 70 platform with OrthoLite cushioning for all-day comfort, a sturdy rubber toe cap for protection, and the iconic diamond-tread vulcanized outsole for reliable grip. This statement sneaker perfectly blends Converse heritage with street-art inspired creativity." 
      },
      { 
        id: 111, 
        name: "NIKE TRAVIS SCOTT FRAGMENT HIGH", 
        brand: "Nike", 
        price: "₹3,500", 
        oldPrice: "₹5,500", 
        image: "travis_frag_high_1.jpg", 
        images: ["travis_frag_high_1.jpg", "travis_frag_high_2.jpg", "travis_frag_high_3.jpg", "travis_frag_high_4.jpg"], 
        badge: "hot", 
        material: "Premium tumbled leather upper, double-layer collar with hidden stash pocket, vintage Sail midsole, rubber outsole", 
        sizes: ALL_SIZES, 
        description: "The Travis Scott x Fragment x Air Jordan 1 High OG SP is a legendary three-way collaboration that brings together Jordan Brand, Travis Scott, and Hiroshi Fujiwara's Fragment Design. The upper features premium tumbled leather in a clean white base, accented with bold 'Military Blue' on the heel and collar, and black overlays at the toe. The standout feature is Travis Scott's signature oversized reversed Swoosh on the lateral side. Co-branded details abound, with the Cactus Jack face logo and Fragment's lightning bolt motif debossed on the heels. Built on a vintage-style 'Sail' midsole with a blue rubber outsole, this high-top grail also features a hidden stash pocket in the collar. Includes multiple laces for styling." 
      },
      { 
        id: 112, 
        name: "NIKE TRAVIS SCOTT REVERSE MOCHA HIGH", 
        brand: "Nike", 
        price: "₹3,500", 
        oldPrice: "₹6,000", 
        image: "travis_revmocha_high_1.jpg", 
        images: ["travis_revmocha_high_1.jpg", "travis_revmocha_high_2.jpg", "travis_revmocha_high_3.jpg", "travis_revmocha_high_4.jpg"], 
        badge: "hot", 
        material: "White tumbled leather base, premium mocha brown suede overlays, oversized reversed black Swoosh, vintage Sail midsole, brown rubber outsole", 
        sizes: ALL_SIZES, 
        description: "The Travis Scott x Air Jordan 1 High 'Reverse Mocha' reimagines one of the most iconic collaborations in sneaker history by inverting the beloved 2019 colorway. This highly anticipated high-top silhouette features a crisp white tumbled leather base contrasted beautifully with premium, velvety mocha brown suede overlays on the toe box, heel, and ankle panels. Travis Scott's signature oversized, backwards black Swoosh commands attention on the lateral side. 'Cactus Jack' branding adorns the tongue tag and heel, accented with subtle red stitching. Set atop an aged, vintage-style Sail midsole and a matching brown rubber outsole, this unreleased grail delivers a perfect blend of streetwear hype and premium craftsmanship." 
      },
    ]
  },
  sale: {
    title: "SALE",
    banner: "https://images.unsplash.com/photo-1556906781-9a412961c28c?w=1400&q=80",
    items: []
  }
};

// Sale — also include products with "sale" badge from any category
(function populateSale() {
  const seen = new Set(PRODUCTS.sale.items.map(p => p.id));
  for (const [key, cat] of Object.entries(PRODUCTS)) {
    if (key === "sale") continue;
    for (const p of cat.items) {
      if (p.badge === "sale" && !seen.has(p.id)) {
        seen.add(p.id);
        PRODUCTS.sale.items.push(p);
      }
    }
  }
})();

// Helper: find product by ID
function findProductById(id) {
  const numId = parseInt(id);
  for (const cat of Object.values(PRODUCTS)) {
    const found = cat.items.find(p => p.id === numId);
    if (found) return found;
  }
  return null;
}

// Helper: find category key for a product
function findCategoryForProduct(id) {
  for (const [key, cat] of Object.entries(PRODUCTS)) {
    if (key === "sale") continue;
    if (cat.items.some(p => p.id === id)) return key;
  }
  return null;
}

// Sample reviews data
const REVIEWS = [
  { name: "Rahul S.", rating: 5, text: "Superb quality! Can't tell the difference from originals. Fast delivery too.", date: "2 days ago" },
  { name: "Priya M.", rating: 5, text: "Amazing pair, exactly as shown. The packaging was also great 👌", date: "5 days ago" },
  { name: "Arjun K.", rating: 4, text: "Really good quality for the price. Comfortable and looks premium.", date: "1 week ago" },
  { name: "Sneha R.", rating: 5, text: "This is my 3rd order from KicksFusion. Never disappointed! 🔥", date: "1 week ago" },
  { name: "Vikram P.", rating: 4, text: "Great build quality and the stitching is perfect. Worth every rupee.", date: "2 weeks ago" },
  { name: "Ananya D.", rating: 5, text: "My boyfriend loved the gift! He thought they were real ones 😂", date: "2 weeks ago" },
  { name: "Karan J.", rating: 5, text: "The cushioning is surprisingly good. Wore them all day and no pain. Must buy!", date: "3 days ago" },
  { name: "Meera K.", rating: 5, text: "Fastest delivery I've ever seen. The sneakers look even better in person.", date: "4 days ago" },
  { name: "Siddharth V.", rating: 4, text: "The details on the logo are perfect. Packaging was a bit crushed, but the shoes were safe.", date: "6 days ago" },
  { name: "Ishaan T.", rating: 5, text: "The Pigeon Dunk is insane! So glad I found this store. Highly recommended.", date: "1 week ago" },
  { name: "Riya G.", rating: 5, text: "Perfect fit! I was worried about the sizing but UK 8 fits perfectly. Quality is top-notch.", date: "2 weeks ago" },
  { name: "Aman B.", rating: 4, text: "Worth the price. You won't find this quality at such low prices elsewhere.", date: "3 weeks ago" },
];

// ==============================================
// GLOBAL WISHLIST LOGIC
// ==============================================
function getWishlist() {
  try { return JSON.parse(localStorage.getItem("kf_wishlist")) || []; }
  catch { return []; }
}

function saveWishlist(list) {
  localStorage.setItem("kf_wishlist", JSON.stringify(list));
  updateWishlistCount();
}

window.toggleLike = function(id, btn) {
  let list = getWishlist();
  if (list.includes(id)) {
    list = list.filter(i => i !== id);
    if(btn) btn.classList.remove("liked");
  } else {
    list.push(id);
    if(btn) btn.classList.add("liked");
  }
  saveWishlist(list);
  
  if (window.renderWishlist) {
    window.renderWishlist();
  }
};

function updateWishlistCount() {
  const el = document.getElementById("wishlist-count");
  if (el) el.textContent = getWishlist().length;
}

document.addEventListener("DOMContentLoaded", updateWishlistCount);
