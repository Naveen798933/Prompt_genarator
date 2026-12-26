// Knowledge base: kotha business types + prathi type ki questions, SEO words, mistakes.
[
 ['bakery','Bakery / Sweets','item','sweet, warm and festive','#8a3b12','#fff7ee','#e2557a','"Design your cake": choose weight, flavour and message with a live preview','Order now','Hero with best seller|Cake builder|Sweet boxes|Festival specials|Gallery|Location','Cake pre-order|Festival offers|WhatsApp ordering|Gallery|Google Maps link'],
 ['cafe','Cafe / Juice shop','item','cosy, playful, youthful','#3b2417','#f8f0e3','#2f9e8f','"Mix your drink": pick base, flavour and size with a filling glass','Order now','Hero with signature drink|Menu|Drink builder|Ambience gallery|Events|Location','Table booking|WhatsApp ordering|Combo offers|Gallery|Google Maps link'],
 ['pharmacy','Medical shop','item','clean, quick and dependable','#0d6b5b','#f3fbf9','#1769c2','"Send prescription": guided steps to share it on WhatsApp','Send prescription','Hero with timings|Categories|Prescription steps|Home delivery|Emergency contact|Location','Prescription on WhatsApp|Click to call|Delivery area|Timings|Google Maps link'],
 ['electronics','Electronics / Mobiles','product','sharp, modern, tech','#111a3a','#f4f6fb','#ff6a00','"Compare": pick two products and see specifications side by side','Enquire now','Hero with new arrival|Categories|Product compare|Service centre|EMI information|Location','Product compare|Repair booking|WhatsApp enquiry|Offers|Google Maps link'],
 ['hardware','Hardware / Paints','product','solid, practical, confident','#23323f','#f6f4ef','#d9480f','"Paint calculator": room size gives the litres needed','Get a quote','Hero|Product categories|Quantity calculator|Brands|Bulk orders|Location','Quantity calculator|Bulk quote|WhatsApp enquiry|Brand list|Google Maps link'],
 ['furniture','Furniture / Interiors','item','calm, spacious, editorial','#3a3128','#faf7f2','#a86b3c','"Room viewer": switch wood and fabric colours','Request quote','Hero room scene|Collections|Finish picker|Projects|Custom orders|Location','Custom order enquiry|Catalogue|Project gallery|Site visit request|Google Maps link'],
 ['jewellery','Jewellery','design','rich, elegant, restrained','#4a0f23','#fdf8f0','#b8902f','"Zoom the detail": tap a design to see it large with weight details','Enquire','Hero close-up|Collections|Bridal|Craft story|Visit the store','Design enquiry|Appointment|Catalogue|Care guide|Google Maps link'],
 ['optical','Optical shop','frame','clear, smart, minimal','#12343b','#f5f9fa','#e07a1f','"Frame finder": face shape shows suitable frame styles','Book eye test','Hero|Frame finder|Collections|Lens types|Eye test booking|Location','Eye test booking|Frame finder|Price list|WhatsApp enquiry|Google Maps link'],
 ['photography','Photography studio','package','cinematic, image first','#101010','#f7f5f2','#c8a04a','"Story reel": full-screen album that moves with scroll','Check date','Hero reel|Portfolio|Packages|Behind the scenes|Date enquiry','Date enquiry|Albums|Packages|WhatsApp|Google Maps link'],
 ['events','Function hall / Events','package','grand, celebratory','#3c1361','#fbf6ff','#d99a00','"Check your date": date and guest count build an enquiry','Check availability','Hero hall view|Capacity and facilities|Decoration themes|Packages|Gallery|Location','Date enquiry|Virtual tour photos|Catering info|Parking info|Google Maps link'],
 ['travel','Travel agency / Cab','trip','open, adventurous','#06456b','#f3f9ff','#ff7b39','"Trip planner": from, to, date and vehicle make an enquiry','Book a trip','Hero|Popular routes|Trip planner|Vehicles|Safety|Contact','Trip enquiry|Fare request|Vehicle list|Click to call|WhatsApp'],
 ['realestate','Real estate','property','confident, premium, trustworthy','#14281d','#f7f6f1','#b99142','"Filter plots": budget, area and type narrow the listings','Book site visit','Hero|Listings|Filter|Location advantages|Approvals (real documents only)|Site visit','Site visit booking|Listing filter|Map|Brochure|WhatsApp'],
 ['automobile','Bike / Car service','service','bold, mechanical, efficient','#17191c','#f4f4f2','#e03131','"Book service": vehicle and problem give a ready job card','Book service','Hero|Services|Job card builder|Pickup and drop|Timings|Location','Service booking|Pickup request|Price list|Reminders info|Google Maps link'],
 ['laundry','Laundry / Dry clean','service','fresh, light, simple','#0b5c8c','#f2fbff','#27b07d','"Clothes counter": add items and see the estimate','Schedule pickup','Hero|Price list|Estimator|Pickup slots|Area covered|Contact','Pickup booking|Estimator|Price list|Delivery area|WhatsApp'],
 ['tailor','Tailor / Embroidery','design','craft, textured, personal','#5a1b3c','#fdf6f4','#0f766e','"Design your blouse": neck, sleeve and work choices','Book fitting','Hero|Design gallery|Style picker|Measurement guide|Delivery time|Location','Design enquiry|Measurement guide|Gallery|Urgent orders|Google Maps link']
].forEach(([id,label,noun,mood,p,b,a,sig,cta,sec,feat]) => TYPES[id] = {label,noun,mood,colors:[p,b,a],signature:sig,cta,sections:sec.split('|'),features:feat.split('|')});

const ASK = {
 restaurant:['Dine-in, takeaway or delivery?','Signature dishes?','Veg, non-veg or both?'],
 grocery:['Delivery area and minimum order?','Payment methods?','Do prices change daily?'],
 salon:['Men, women or unisex?','Appointment or walk-in?','Home service available?'],
 clinic:['Doctor name and qualification (as registered)?','Consultation timings?','How are emergencies handled?'],
 coaching:['Classes or courses offered?','Batch timings?','Free demo class available?'],
 other:['What do customers ask most?','How do they buy today?','Which area do you serve?']
};
const askFor = id => ASK[id] || ASK.other;
const AVOID = {clinic:'Medical claims, guaranteed cures, patient photos without consent',pharmacy:'Advertising prescription medicines or offering them without a prescription',coaching:'Rank or pass claims without proof, student photos without consent',realestate:'Approval or return claims without documents',jewellery:'Purity claims without certification',restaurant:'Stock food photos presented as the real dishes'};

Object.assign(ASK, {
 bakery:['Egg, eggless or both?','How early must cakes be ordered?','Delivery or pickup only?'],
 cafe:['Best sellers?','Seating capacity?','Parties or table booking?'],
 pharmacy:['Home delivery area?','Open hours, including night service?','Which non-prescription categories to show?'],
 events:['Hall capacity?','Is catering included or outside allowed?','Parking and rooms available?'],
 realestate:['Plots, flats or rentals?','Which areas?','Which approval documents can be shown?'],
 gym:['Separate batches for women?','Personal training available?','Free trial offered?'],
 boutique:['Ready-made, custom or both?','Price range?','Do you ship outside the city?']
});
