(function () {
  "use strict";

  var DATA = {"departments":[{"id":"lighting","label":"Lighting"},{"id":"kitchen","label":"Kitchen & Dining"},{"id":"decor","label":"Home Decor"},{"id":"furniture","label":"Furniture"},{"id":"outdoor","label":"Outdoor & Garden"},{"id":"tools","label":"Tools & Hardware"},{"id":"bathbed","label":"Bath & Bed"},{"id":"storage","label":"Storage & Organization"}],"families":[{"id":"lamps","label":"Table & Floor Lamps","natural":"lighting","received":"lighting"},{"id":"ceiling","label":"Ceiling Lights","natural":"lighting","received":"lighting"},{"id":"stringlights","label":"String Lights","natural":"outdoor","received":"lighting"},{"id":"candles","label":"Candles & Holders","natural":"decor","received":"decor"},{"id":"cookware","label":"Cookware","natural":"kitchen","received":"kitchen"},{"id":"kettles","label":"Kettles & Teapots","natural":"kitchen","received":"tools"},{"id":"dinnerware","label":"Dinnerware","natural":"kitchen","received":"kitchen"},{"id":"utensils","label":"Utensils & Gadgets","natural":"kitchen","received":"tools"},{"id":"cutlery","label":"Cutlery Sets","natural":"kitchen","received":"tools"},{"id":"wallclocks","label":"Wall Clocks","natural":"decor","received":"decor"},{"id":"mirrors","label":"Mirrors","natural":"decor","received":"decor"},{"id":"rugs","label":"Rugs & Runners","natural":"decor","received":"decor"},{"id":"doormats","label":"Doormats","natural":"outdoor","received":"decor"},{"id":"gardentools","label":"Garden Tools","natural":"outdoor","received":"tools"},{"id":"planters","label":"Planters & Pots","natural":"outdoor","received":"decor"},{"id":"chairs","label":"Chairs","natural":"furniture","received":"furniture"},{"id":"tables","label":"Tables & Desks","natural":"furniture","received":"furniture"},{"id":"shelves","label":"Shelves & Bookcases","natural":"furniture","received":"storage"},{"id":"storageboxes","label":"Storage Boxes & Bins","natural":"storage","received":"storage"},{"id":"coatraks","label":"Coat Racks & Hooks","natural":"storage","received":"furniture"},{"id":"handtools","label":"Hand Tools","natural":"tools","received":"tools"},{"id":"drillbits","label":"Drill Bits & Blades","natural":"tools","received":"tools"},{"id":"towels","label":"Towels","natural":"bathbed","received":"bathbed"},{"id":"bedding","label":"Sheets & Bedding","natural":"bathbed","received":"bathbed"},{"id":"shower","label":"Shower & Bath Accessories","natural":"bathbed","received":"storage"},{"id":"throws","label":"Throws & Cushions","natural":"decor","received":"bathbed"},{"id":"watering","label":"Watering & Hose","natural":"outdoor","received":"outdoor"},{"id":"picnic","label":"Picnic & Outdoor Dining","natural":"outdoor","received":"kitchen"}],"catalog":[{"id":"lamps-01","name":"Brass Table Lamp, Pharmacy Style","family":"lamps","material":"Brass","room":"Living Room","price":68},{"id":"lamps-02","name":"Table Lamp, Reading, Adjustable Arm","family":"lamps","material":"Steel","room":"Living Room","price":34},{"id":"lamps-03","name":"Ceramic Table Lamp, Blue Glaze","family":"lamps","material":"Ceramic","room":"Bedroom","price":54},{"id":"lamps-04","name":"Floor Lamp, Arc, Marble Base","family":"lamps","material":"Steel","room":"Living Room","price":148},{"id":"lamps-05","name":"Desk Lamp, Folding, LED","family":"lamps","material":"Plastic","room":"Living Room","price":28},{"id":"lamps-06","name":"Glass Table Lamp, Opal Shade","family":"lamps","material":"Glass","room":"Bedroom","price":46},{"id":"ceiling-01","name":"Ceiling Light, Flush Mount, LED","family":"ceiling","material":"Plastic","room":"Living Room","price":24},{"id":"ceiling-02","name":"Pendant Light, Copper Shade","family":"ceiling","material":"Copper","room":"Kitchen","price":88},{"id":"ceiling-03","name":"Chandelier, Five Arm, Brass","family":"ceiling","material":"Brass","room":"Dining Room","price":210},{"id":"ceiling-04","name":"Ceiling Fan Light, Remote","family":"ceiling","material":"Steel","room":"Bedroom","price":132},{"id":"ceiling-05","name":"Track Lighting Kit, Three Head","family":"ceiling","material":"Steel","room":"Kitchen","price":76},{"id":"ceiling-06","name":"Recessed Light Trim, White","family":"ceiling","material":"Plastic","room":"Bathroom","price":18},{"id":"stringlights-01","name":"Amber String Lights, Patio","family":"stringlights","material":"Plastic","room":"Outdoor","price":22},{"id":"stringlights-02","name":"String Lights, Globe, White","family":"stringlights","material":"Glass","room":"Outdoor","price":26},{"id":"stringlights-03","name":"Rope Light, Warm, Outdoor","family":"stringlights","material":"Plastic","room":"Outdoor","price":19},{"id":"stringlights-04","name":"String Lights, Edison Bulb","family":"stringlights","material":"Glass","room":"Outdoor","price":32},{"id":"stringlights-05","name":"Solar String Lights, Garden","family":"stringlights","material":"Plastic","room":"Outdoor","price":16},{"id":"stringlights-06","name":"Fairy Lights, Copper Wire","family":"stringlights","material":"Copper","room":"Bedroom","price":12},{"id":"candles-01","name":"Beeswax Pillar Candle, Set of Two","family":"candles","material":"Wax","room":"Living Room","price":18},{"id":"candles-02","name":"Candle Holder, Brass, Taper","family":"candles","material":"Brass","room":"Dining Room","price":24},{"id":"candles-03","name":"Scented Candle, Cedar and Pine","family":"candles","material":"Wax","room":"Living Room","price":21},{"id":"candles-04","name":"Tealight Holders, Glass, Set of Six","family":"candles","material":"Glass","room":"Dining Room","price":14},{"id":"candles-05","name":"Lantern Candle Holder, Iron","family":"candles","material":"Iron","room":"Outdoor","price":27},{"id":"candles-06","name":"Candle Snuffer and Wick Trimmer Set","family":"candles","material":"Steel","room":"Living Room","price":16},{"id":"cookware-01","name":"Saucepan, Stainless Steel, Two Quart","family":"cookware","material":"Stainless Steel","room":"Kitchen","price":42},{"id":"cookware-02","name":"Frying Pan, Cast Iron, Seasoned","family":"cookware","material":"Iron","room":"Kitchen","price":38},{"id":"cookware-03","name":"Stock Pot, Stainless Steel, Eight Quart","family":"cookware","material":"Stainless Steel","room":"Kitchen","price":64},{"id":"cookware-04","name":"Dutch Oven, Enameled, Red","family":"cookware","material":"Iron","room":"Kitchen","price":120},{"id":"cookware-05","name":"Wok, Carbon Steel, Round Bottom","family":"cookware","material":"Steel","room":"Kitchen","price":36},{"id":"cookware-06","name":"Saucepan, Copper Core, One Quart","family":"cookware","material":"Copper","room":"Kitchen","price":58},{"id":"kettles-01","name":"Kettle, Stainless Steel, Stovetop","family":"kettles","material":"Stainless Steel","room":"Kitchen","price":44},{"id":"kettles-02","name":"Teapot, Cast Iron, Japanese Style","family":"kettles","material":"Iron","room":"Kitchen","price":52},{"id":"kettles-03","name":"Electric Kettle, Glass, One Liter","family":"kettles","material":"Glass","room":"Kitchen","price":39},{"id":"kettles-04","name":"Kettle, Enamel, Cream","family":"kettles","material":"Steel","room":"Kitchen","price":36},{"id":"kettles-05","name":"Teapot, Ceramic, Floral","family":"kettles","material":"Ceramic","room":"Kitchen","price":28},{"id":"kettles-06","name":"Travel Kettle, Folding, Dual Voltage","family":"kettles","material":"Plastic","room":"Kitchen","price":24},{"id":"dinnerware-01","name":"Dinner Plates, Stoneware, Set of Four","family":"dinnerware","material":"Ceramic","room":"Dining Room","price":48},{"id":"dinnerware-02","name":"Pasta Bowls, Set of Four","family":"dinnerware","material":"Ceramic","room":"Dining Room","price":36},{"id":"dinnerware-03","name":"Mugs, Stoneware, Set of Six","family":"dinnerware","material":"Ceramic","room":"Kitchen","price":29},{"id":"dinnerware-04","name":"Serving Platter, Oval, White","family":"dinnerware","material":"Ceramic","room":"Dining Room","price":34},{"id":"dinnerware-05","name":"Soup Bowls, Rimmed, Set of Four","family":"dinnerware","material":"Ceramic","room":"Kitchen","price":27},{"id":"dinnerware-06","name":"Salad Plates, Glass, Set of Four","family":"dinnerware","material":"Glass","room":"Dining Room","price":31},{"id":"utensils-01","name":"Wooden Spoons, Set of Three","family":"utensils","material":"Wood","room":"Kitchen","price":14},{"id":"utensils-02","name":"Spatula, Silicone, Heat Proof","family":"utensils","material":"Silicone","room":"Kitchen","price":11},{"id":"utensils-03","name":"Whisk, Stainless Steel, Balloon","family":"utensils","material":"Stainless Steel","room":"Kitchen","price":12},{"id":"utensils-04","name":"Ladle, Stainless Steel, Deep","family":"utensils","material":"Stainless Steel","room":"Kitchen","price":13},{"id":"utensils-05","name":"Tongs, Locking, Steel","family":"utensils","material":"Steel","room":"Kitchen","price":12},{"id":"utensils-06","name":"Potato Masher, Wire","family":"utensils","material":"Steel","room":"Kitchen","price":10},{"id":"cutlery-01","name":"Knife Set, Block, Six Piece","family":"cutlery","material":"Stainless Steel","room":"Kitchen","price":89},{"id":"cutlery-02","name":"Steak Knives, Set of Four","family":"cutlery","material":"Stainless Steel","room":"Kitchen","price":46},{"id":"cutlery-03","name":"Chef Knife, Eight Inch","family":"cutlery","material":"Stainless Steel","room":"Kitchen","price":54},{"id":"cutlery-04","name":"Bread Knife, Serrated","family":"cutlery","material":"Steel","room":"Kitchen","price":32},{"id":"cutlery-05","name":"Paring Knives, Set of Three","family":"cutlery","material":"Steel","room":"Kitchen","price":22},{"id":"cutlery-06","name":"Knife Sharpener, Two Stage","family":"cutlery","material":"Plastic","room":"Kitchen","price":18},{"id":"wallclocks-01","name":"Bathroom Wall Clock, Round, White","family":"wallclocks","material":"Plastic","room":"Bathroom","price":22},{"id":"wallclocks-02","name":"Kitchen Wall Clock, Farmhouse, Large","family":"wallclocks","material":"Wood","room":"Kitchen","price":38},{"id":"wallclocks-03","name":"Cuckoo Clock, Carved, Small","family":"wallclocks","material":"Wood","room":"Living Room","price":96},{"id":"wallclocks-04","name":"Wall Clock, Schoolhouse Style","family":"wallclocks","material":"Wood","room":"Living Room","price":44},{"id":"wallclocks-05","name":"Alarm Wall Clock, Retro","family":"wallclocks","material":"Steel","room":"Bedroom","price":29},{"id":"wallclocks-06","name":"Pendulum Clock, Oak Case","family":"wallclocks","material":"Wood","room":"Living Room","price":120},{"id":"mirrors-01","name":"Arched Wall Mirror, Black Frame","family":"mirrors","material":"Steel","room":"Living Room","price":88},{"id":"mirrors-02","name":"Round Mirror, Brass Frame","family":"mirrors","material":"Brass","room":"Bathroom","price":64},{"id":"mirrors-03","name":"Sunburst Mirror, Gold Finish","family":"mirrors","material":"Steel","room":"Living Room","price":72},{"id":"mirrors-04","name":"Mirror, Full Length, Leaning","family":"mirrors","material":"Wood","room":"Bedroom","price":110},{"id":"mirrors-05","name":"Oval Mirror, Walnut Frame","family":"mirrors","material":"Wood","room":"Bathroom","price":58},{"id":"mirrors-06","name":"Hexagon Mirror Tiles, Set of Six","family":"mirrors","material":"Glass","room":"Living Room","price":34},{"id":"rugs-01","name":"Braided Rug, Oval, Cotton","family":"rugs","material":"Cotton","room":"Living Room","price":46},{"id":"rugs-02","name":"Hallway Runner, Wool","family":"rugs","material":"Wool","room":"Entryway","price":58},{"id":"rugs-03","name":"Kitchen Rug, Washable, Wool Blend","family":"rugs","material":"Synthetic","room":"Kitchen","price":32},{"id":"rugs-04","name":"Living Room Rug, Wool, Flatweave","family":"rugs","material":"Wool","room":"Living Room","price":140},{"id":"rugs-05","name":"Nursery Rug, Soft Pile, Stars","family":"rugs","material":"Synthetic","room":"Bedroom","price":54},{"id":"rugs-06","name":"Vintage Style Rug, Faded Red","family":"rugs","material":"Wool","room":"Living Room","price":96},{"id":"doormats-01","name":"Back Door Mud Mat, Coir","family":"doormats","material":"Coir","room":"Entryway","price":24},{"id":"doormats-02","name":"Coir Doormat, Plain, Large","family":"doormats","material":"Coir","room":"Entryway","price":19},{"id":"doormats-03","name":"Boot Tray, Rubber, Deep","family":"doormats","material":"Rubber","room":"Entryway","price":22},{"id":"doormats-04","name":"Doormat, Striped, Weatherproof","family":"doormats","material":"Synthetic","room":"Entryway","price":17},{"id":"doormats-05","name":"Welcome Mat, House Number","family":"doormats","material":"Coir","room":"Entryway","price":26},{"id":"doormats-06","name":"Rubber Mat, Drainage, Kitchen","family":"doormats","material":"Rubber","room":"Kitchen","price":21},{"id":"gardentools-01","name":"Garden Shears, Bypass, Sharp","family":"gardentools","material":"Steel","room":"Outdoor","price":24},{"id":"gardentools-02","name":"Digging Fork, Ash Handle","family":"gardentools","material":"Wood","room":"Outdoor","price":34},{"id":"gardentools-03","name":"Hand Trowel and Fork Set","family":"gardentools","material":"Steel","room":"Outdoor","price":16},{"id":"gardentools-04","name":"Branch Loppers, Long Handle","family":"gardentools","material":"Steel","room":"Outdoor","price":38},{"id":"gardentools-05","name":"Garden Gloves, Leather Palm","family":"gardentools","material":"Leather","room":"Outdoor","price":15},{"id":"gardentools-06","name":"Kneeling Pad, Foam, Thick","family":"gardentools","material":"Foam","room":"Outdoor","price":13},{"id":"planters-01","name":"Herb Planter, Terracotta, Porch Size","family":"planters","material":"Terracotta","room":"Outdoor","price":18},{"id":"planters-02","name":"Clay Pot, Terracotta, Set of Three","family":"planters","material":"Terracotta","room":"Outdoor","price":15},{"id":"planters-03","name":"Glazed Planter, Blue, Large","family":"planters","material":"Ceramic","room":"Outdoor","price":36},{"id":"planters-04","name":"Hanging Planter, Macrame","family":"planters","material":"Cotton","room":"Living Room","price":22},{"id":"planters-05","name":"Planter Box, Cedar, Window","family":"planters","material":"Wood","room":"Outdoor","price":28},{"id":"planters-06","name":"Self Watering Pot, White","family":"planters","material":"Plastic","room":"Living Room","price":14},{"id":"chairs-01","name":"Dining Chairs, Oak, Set of Two","family":"chairs","material":"Wood","room":"Dining Room","price":160},{"id":"chairs-02","name":"Armchair, Reading, Linen","family":"chairs","material":"Linen","room":"Living Room","price":240},{"id":"chairs-03","name":"Desk Chair, Swivel, Mesh","family":"chairs","material":"Plastic","room":"Living Room","price":120},{"id":"chairs-04","name":"Folding Chairs, Set of Four","family":"chairs","material":"Steel","room":"Dining Room","price":68},{"id":"chairs-05","name":"Rocking Chair, Porch, Wood","family":"chairs","material":"Wood","room":"Outdoor","price":130},{"id":"chairs-06","name":"Stool, Counter Height, Pair","family":"chairs","material":"Wood","room":"Kitchen","price":92},{"id":"tables-01","name":"Coffee Table, Oak, Low","family":"tables","material":"Wood","room":"Living Room","price":150},{"id":"tables-02","name":"Writing Desk, Small, Walnut","family":"tables","material":"Wood","room":"Living Room","price":190},{"id":"tables-03","name":"Dining Table, Extending, Six Seats","family":"tables","material":"Wood","room":"Dining Room","price":420},{"id":"tables-04","name":"Side Table, Round, Marble Top","family":"tables","material":"Marble","room":"Living Room","price":84},{"id":"tables-05","name":"Console Table, Narrow, Entryway","family":"tables","material":"Steel","room":"Entryway","price":96},{"id":"tables-06","name":"Folding Table, Card Size","family":"tables","material":"Plastic","room":"Living Room","price":44},{"id":"shelves-01","name":"Bookcase, Five Shelf, Oak","family":"shelves","material":"Wood","room":"Living Room","price":170},{"id":"shelves-02","name":"Wall Shelf, Floating, Set of Two","family":"shelves","material":"Wood","room":"Living Room","price":42},{"id":"shelves-03","name":"Corner Shelf, Three Tier","family":"shelves","material":"Wood","room":"Bedroom","price":56},{"id":"shelves-04","name":"Cube Storage Shelf, Nine Cube","family":"shelves","material":"Wood","room":"Living Room","price":78},{"id":"shelves-05","name":"Ladder Shelf, Leaning, Walnut","family":"shelves","material":"Wood","room":"Living Room","price":110},{"id":"shelves-06","name":"Shoe Rack, Three Tier, Bamboo","family":"shelves","material":"Bamboo","room":"Entryway","price":34},{"id":"storageboxes-01","name":"Entryway Storage Bin, Lidded","family":"storageboxes","material":"Plastic","room":"Entryway","price":18},{"id":"storageboxes-02","name":"Storage Box, Clear, Stackable","family":"storageboxes","material":"Plastic","room":"Living Room","price":14},{"id":"storageboxes-03","name":"Blanket Box, Cedar Lined","family":"storageboxes","material":"Wood","room":"Bedroom","price":64},{"id":"storageboxes-04","name":"Underbed Storage Bag, Set of Two","family":"storageboxes","material":"Fabric","room":"Bedroom","price":19},{"id":"storageboxes-05","name":"Tool Box, Metal, Red","family":"storageboxes","material":"Steel","room":"Outdoor","price":28},{"id":"storageboxes-06","name":"Photo Storage Boxes, Set of Four","family":"storageboxes","material":"Cardboard","room":"Living Room","price":16},{"id":"coatraks-01","name":"Coat Rack, Standing, Walnut","family":"coatraks","material":"Wood","room":"Entryway","price":58},{"id":"coatraks-02","name":"Wall Hooks, Row of Five, Iron","family":"coatraks","material":"Iron","room":"Entryway","price":26},{"id":"coatraks-03","name":"Coat Hooks, Brass, Set of Three","family":"coatraks","material":"Brass","room":"Entryway","price":18},{"id":"coatraks-04","name":"Hall Tree with Bench","family":"coatraks","material":"Wood","room":"Entryway","price":180},{"id":"coatraks-05","name":"Over Door Hooks, Steel","family":"coatraks","material":"Steel","room":"Bedroom","price":15},{"id":"coatraks-06","name":"Umbrella Stand, Iron, Round","family":"coatraks","material":"Iron","room":"Entryway","price":32},{"id":"handtools-01","name":"Bit Driver Set, Multi, 32 Piece","family":"handtools","material":"Steel","room":"Outdoor","price":22},{"id":"handtools-02","name":"Claw Hammer, Fiberglass","family":"handtools","material":"Steel","room":"Outdoor","price":18},{"id":"handtools-03","name":"Level, Torpedo, Magnetic","family":"handtools","material":"Plastic","room":"Outdoor","price":14},{"id":"handtools-04","name":"Measuring Tape, 25 Foot","family":"handtools","material":"Plastic","room":"Outdoor","price":13},{"id":"handtools-05","name":"Pliers Set, Three Piece","family":"handtools","material":"Steel","room":"Outdoor","price":21},{"id":"handtools-06","name":"Wrench Set, Combination, 10 Piece","family":"handtools","material":"Steel","room":"Outdoor","price":36},{"id":"drillbits-01","name":"Twist Drill Set, Cobalt, for Metal","family":"drillbits","material":"Steel","room":"Outdoor","price":34},{"id":"drillbits-02","name":"Spade Bit Set, Six Piece","family":"drillbits","material":"Steel","room":"Outdoor","price":18},{"id":"drillbits-03","name":"Masonry Bits, Set of Five","family":"drillbits","material":"Steel","room":"Outdoor","price":16},{"id":"drillbits-04","name":"Hole Saw Kit, Bi-Metal","family":"drillbits","material":"Steel","room":"Outdoor","price":28},{"id":"drillbits-05","name":"Countersink Set, Five Piece","family":"drillbits","material":"Steel","room":"Outdoor","price":15},{"id":"drillbits-06","name":"Screwdriver Bits, Phillips, Pack","family":"drillbits","material":"Steel","room":"Outdoor","price":11},{"id":"towels-01","name":"Bath Towels, Cotton, Set of Four","family":"towels","material":"Cotton","room":"Bathroom","price":36},{"id":"towels-02","name":"Hand Towels, Linen, Set of Two","family":"towels","material":"Linen","room":"Bathroom","price":19},{"id":"towels-03","name":"Washcloths, Pack of Twelve","family":"towels","material":"Cotton","room":"Bathroom","price":12},{"id":"towels-04","name":"Beach Towel, Striped, Large","family":"towels","material":"Cotton","room":"Outdoor","price":22},{"id":"towels-05","name":"Kitchen Towels, Checked, Set of Three","family":"towels","material":"Cotton","room":"Kitchen","price":13},{"id":"towels-06","name":"Bath Sheet, Oversized, Plush","family":"towels","material":"Cotton","room":"Bathroom","price":28},{"id":"bedding-01","name":"Bed Sheet Set, Twin, Cotton","family":"bedding","material":"Cotton","room":"Bedroom","price":29},{"id":"bedding-02","name":"Sheet Set, Queen, Percale, White","family":"bedding","material":"Cotton","room":"Bedroom","price":46},{"id":"bedding-03","name":"Duvet Cover Set, Linen, Gray","family":"bedding","material":"Linen","room":"Bedroom","price":68},{"id":"bedding-04","name":"Pillowcases, Pair, Satin","family":"bedding","material":"Satin","room":"Bedroom","price":18},{"id":"bedding-05","name":"Comforter, All Season, White","family":"bedding","material":"Synthetic","room":"Bedroom","price":74},{"id":"bedding-06","name":"Flannel Sheet Set, Double","family":"bedding","material":"Cotton","room":"Bedroom","price":39},{"id":"shower-01","name":"Shower Curtain, Waffle Weave","family":"shower","material":"Cotton","room":"Bathroom","price":26},{"id":"shower-02","name":"Shower Caddy, Hanging, Steel","family":"shower","material":"Steel","room":"Bathroom","price":19},{"id":"shower-03","name":"Bath Mat, Memory Foam","family":"shower","material":"Foam","room":"Bathroom","price":21},{"id":"shower-04","name":"Toothbrush Holder, Ceramic","family":"shower","material":"Ceramic","room":"Bathroom","price":12},{"id":"shower-05","name":"Soap Dish, Bamboo","family":"shower","material":"Bamboo","room":"Bathroom","price":9},{"id":"shower-06","name":"Shower Head, Rainfall, Chrome","family":"shower","material":"Steel","room":"Bathroom","price":42},{"id":"throws-01","name":"Couch Throw, Wool, Cream","family":"throws","material":"Wool","room":"Living Room","price":44},{"id":"throws-02","name":"Knit Throw, Chunky, Gray","family":"throws","material":"Acrylic","room":"Living Room","price":38},{"id":"throws-03","name":"Fleece Blanket, Twin Size","family":"throws","material":"Fleece","room":"Bedroom","price":24},{"id":"throws-04","name":"Quilt, Patchwork, Cotton","family":"throws","material":"Cotton","room":"Bedroom","price":66},{"id":"throws-05","name":"Throw Pillow, Velvet, Rust","family":"throws","material":"Velvet","room":"Living Room","price":22},{"id":"throws-06","name":"Cushion Covers, Linen, Pair","family":"throws","material":"Linen","room":"Living Room","price":26},{"id":"watering-01","name":"Herb Watering Can, Galvanized","family":"watering","material":"Steel","room":"Outdoor","price":19},{"id":"watering-02","name":"Garden Hose, 50 Foot, Green","family":"watering","material":"Rubber","room":"Outdoor","price":34},{"id":"watering-03","name":"Hose Reel, Wall Mount","family":"watering","material":"Steel","room":"Outdoor","price":28},{"id":"watering-04","name":"Watering Can, Copper, Long Spout","family":"watering","material":"Copper","room":"Outdoor","price":32},{"id":"watering-05","name":"Sprinkler, Oscillating","family":"watering","material":"Plastic","room":"Outdoor","price":21},{"id":"watering-06","name":"Rain Barrel, 50 Gallon","family":"watering","material":"Plastic","room":"Outdoor","price":68},{"id":"picnic-01","name":"Picnic Blanket, Waterproof Back","family":"picnic","material":"Synthetic","room":"Outdoor","price":29},{"id":"picnic-02","name":"Enamel Plates, Picnic, Set of Four","family":"picnic","material":"Steel","room":"Outdoor","price":24},{"id":"picnic-03","name":"Picnic Basket, Wicker, for Two","family":"picnic","material":"Wicker","room":"Outdoor","price":54},{"id":"picnic-04","name":"Insulated Cooler Bag, Large","family":"picnic","material":"Fabric","room":"Outdoor","price":26},{"id":"picnic-05","name":"Thermos, Stainless, One Liter","family":"picnic","material":"Stainless Steel","room":"Outdoor","price":23},{"id":"picnic-06","name":"Folding Camp Stools, Pair","family":"picnic","material":"Steel","room":"Outdoor","price":31},{"id":"unfiled-01","name":"Whistling Kettle, Stainless, Stovetop","family":null,"material":"Stainless Steel","room":"Kitchen","price":46}],"queries":[{"id":"q01","text":"A brass lamp for the reading chair. Warm light, nothing fussy.","target":"lamps-01","cue":"lighting","facet":{"group":"material","value":"Brass"},"decoy":null},{"id":"q02","text":"A stainless kettle for the stove. The everyday one, not a showpiece.","target":"kettles-01","cue":"kitchen","facet":{"group":"material","value":"Stainless Steel"},"decoy":"cookware-01"},{"id":"q03","text":"A mat for the back door that can take real mud.","target":"doormats-01","cue":"outdoor","facet":{"group":"room","value":"Entryway"},"decoy":null},{"id":"q04","text":"String lights for the patio, the warm kind.","target":"stringlights-01","cue":"outdoor","facet":{"group":"room","value":"Outdoor"},"decoy":null},{"id":"q05","text":"A clock for the kitchen wall, readable from the stove.","target":"wallclocks-02","cue":"decor","facet":{"group":"room","value":"Kitchen"},"decoy":"wallclocks-01"},{"id":"q06","text":"Sheets for a queen bed. Cotton, white, no pattern.","target":"bedding-02","cue":"bathbed","facet":{"group":"room","value":"Bedroom"},"decoy":"bedding-01"},{"id":"q07","text":"A drill bit set that can handle metal.","target":"drillbits-01","cue":"tools","facet":null,"decoy":"handtools-01"},{"id":"q08","text":"Something to get the mudroom coats off the floor.","target":"coatraks-01","cue":"storage","facet":null,"decoy":"storageboxes-01"},{"id":"q09","text":"A planter for herbs on the porch.","target":"planters-01","cue":"outdoor","facet":{"group":"material","value":"Terracotta"},"decoy":"watering-01"},{"id":"q10","text":"A warm throw for the couch. Wool if they have it.","target":"throws-01","cue":"decor","facet":{"group":"room","value":"Living Room"},"decoy":null},{"id":"q11","text":"A reading lamp that does not cost a fortune. Under forty dollars.","target":"lamps-02","cue":"lighting","facet":{"group":"price","value":"Under $40"},"decoy":"ceiling-01"},{"id":"q12","text":"The whistling kettle. Stainless, the one that sings when it boils.","target":"unfiled-01","cue":"kitchen","facet":{"group":"material","value":"Stainless Steel"},"decoy":"kettles-01"},{"id":"q13","text":"A wool rug for the kitchen, the washable kind.","target":"rugs-03","cue":"decor","facet":{"group":"material","value":"Wool"},"decoy":"rugs-02"}]};
  var DEPARTMENTS = DATA.departments;
  var FAMILIES = DATA.families;
  var CATALOG = DATA.catalog;
  var QUERIES = DATA.queries;
  var SHELF_DEPTH = 12;

  var DEPT_LABEL = {};
  DEPARTMENTS.forEach(function (d) { DEPT_LABEL[d.id] = d.label; });
  var FAMILY_BY_ID = {};
  FAMILIES.forEach(function (f) { FAMILY_BY_ID[f.id] = f; });
  var ITEM_BY_ID = {};
  CATALOG.forEach(function (o) { ITEM_BY_ID[o.id] = o; });

  function deptLabel(id) { return id ? (DEPT_LABEL[id] || id) : "no department"; }

  function priceBand(price) {
    if (price < 40) return "Under $40";
    if (price <= 100) return "$40 to $100";
    return "Over $100";
  }

  function facetValue(item, group) {
    if (group === "material") return item.material;
    if (group === "room") return item.room;
    if (group === "price") return priceBand(item.price);
    return "";
  }

  function facetLabel(group, value) {
    if (group === "material") return "material filter (" + value + ")";
    if (group === "room") return "room filter (" + value + ")";
    if (group === "price") return "price filter (" + value + ")";
    return group + " filter";
  }

  function itemDept(structure, item) {
    return item.family ? structure.dept[item.family] : null;
  }

  function defaultStructure() {
    var dept = {};
    FAMILIES.forEach(function (f) { dept[f.id] = f.received; });
    return { dept: dept, facets: { material: true, room: false, price: false } };
  }

  function strongStructure() {
    var dept = {};
    FAMILIES.forEach(function (f) { dept[f.id] = f.natural; });
    return { dept: dept, facets: { material: true, room: true, price: true } };
  }

  function nameKey(o) { return o.name.toLowerCase(); }

  function shelfFor(structure, query) {
    var facetApplied = !!(query.facet && structure.facets[query.facet.group]);
    var shelf = [];
    CATALOG.forEach(function (o) {
      if (itemDept(structure, o) !== query.cue) return;
      if (facetApplied && facetValue(o, query.facet.group) !== query.facet.value) return;
      shelf.push(o);
    });
    shelf.sort(function (a, b) {
      var ka = nameKey(a), kb = nameKey(b);
      return ka < kb ? -1 : (ka > kb ? 1 : 0);
    });
    return { shelf: shelf, visible: shelf.slice(0, SHELF_DEPTH), facetApplied: facetApplied, shelfSize: shelf.length };
  }

  function runQuery(structure, query) {
    var target = ITEM_BY_ID[query.target];
    var decoy = query.decoy ? ITEM_BY_ID[query.decoy] : null;
    var targetDept = itemDept(structure, target);
    var s = shelfFor(structure, query);
    var visibleIds = {};
    s.visible.forEach(function (o) { visibleIds[o.id] = true; });
    var decoyVisible = !!(decoy && visibleIds[decoy.id]);
    var outcome, reason;
    if (!target.family) {
      reason = "unfiled";
      outcome = decoyVisible ? "wrong" : "nothing";
    } else if (targetDept !== query.cue) {
      reason = "wrong-aisle";
      outcome = decoyVisible ? "wrong" : "nothing";
    } else if (s.facetApplied && facetValue(target, query.facet.group) !== query.facet.value) {
      reason = "filtered-out";
      outcome = decoyVisible ? "wrong" : "nothing";
    } else if (visibleIds[target.id]) {
      reason = "found";
      outcome = "found";
    } else {
      reason = "buried";
      outcome = decoyVisible ? "wrong" : "nothing";
    }
    var position = 0;
    s.shelf.forEach(function (o, i) { if (o.id === target.id) position = i + 1; });
    return {
      query: query, outcome: outcome, reason: reason,
      targetDept: targetDept, shelfSize: s.shelf.length,
      facetApplied: s.facetApplied, position: position,
      decoyVisible: decoyVisible,
      explain: explain(query, target, decoy, outcome, reason, targetDept, s, position)
    };
  }

  function explain(query, target, decoy, outcome, reason, targetDept, s, position) {
    var cue = deptLabel(query.cue);
    if (reason === "found") {
      if (s.facetApplied) {
        return "Found in " + cue + ". The " + facetLabel(query.facet.group, query.facet.value) +
          " cut the shelf to " + s.shelfSize + ", and the shopper scans twelve deep.";
      }
      return "Found in " + cue + ", sitting " + position + " deep in a shelf of " + s.shelfSize + ".";
    }
    if (reason === "unfiled") {
      var base = "The " + target.name + " was never filed under any family, so it sits in no department at all. No shelf holds it and no shopper reaches it.";
      if (!decoyVisibleOutcome(outcome)) return base;
      var tail = target.name.indexOf("Whistling") === 0 ? ", the one without the whistle." : ".";
      return base + " This shopper left with the " + decoy.name + " instead" + tail;
    }
    if (reason === "wrong-aisle") {
      var head = "The " + target.name + " sits in " + deptLabel(targetDept) + ". The shopper looked in " + cue;
      return outcome === "wrong" ? head + " and left with the " + decoy.name + "." : head + " and found nothing that fit.";
    }
    if (reason === "filtered-out") {
      var rec = facetValue(target, query.facet.group);
      var head2 = "It was in " + cue + " all along, but the record lists its " + query.facet.group +
        " as " + (rec ? rec : "blank") + ". The " + facetLabel(query.facet.group, query.facet.value) +
        " believed the record and walked past it.";
      return outcome === "wrong" ? head2 + " The shopper took the " + decoy.name + " instead." : head2;
    }
    // buried
    var head3 = "It was in " + cue + " all along, " + position + " deep in a shelf of " + s.shelfSize +
      ". Shoppers scan twelve.";
    return outcome === "wrong" ? head3 + " This one took the " + decoy.name + " instead." : head3 + " This one gave up first.";
  }

  function decoyVisibleOutcome(outcome) { return outcome === "wrong"; }

  function runQueries(structure) {
    return QUERIES.map(function (q) { return runQuery(structure, q); });
  }

  function foundCount(results) {
    return results.filter(function (r) { return r.outcome === "found"; }).length;
  }

  function deptCounts(structure) {
    var counts = {};
    DEPARTMENTS.forEach(function (d) { counts[d.id] = 0; });
    var unfiled = 0;
    CATALOG.forEach(function (o) {
      var d = itemDept(structure, o);
      if (d) counts[d] += 1; else unfiled += 1;
    });
    counts.unfiled = unfiled;
    return counts;
  }

  if (typeof module !== "undefined" && module.exports) {
    module.exports = {
      DEPARTMENTS: DEPARTMENTS, FAMILIES: FAMILIES, CATALOG: CATALOG, QUERIES: QUERIES,
      SHELF_DEPTH: SHELF_DEPTH, priceBand: priceBand, facetValue: facetValue,
      itemDept: itemDept, defaultStructure: defaultStructure, strongStructure: strongStructure,
      shelfFor: shelfFor, runQuery: runQuery, runQueries: runQueries,
      foundCount: foundCount, deptCounts: deptCounts
    };
  }

  if (typeof document === "undefined") return;

  // DOM wiring
  var PAGE = "/taxonomy-clinic/";
  var started = false, changedOnce = false, ranOnce = false, completedOnce = false;

  function track(name) {
    try {
      if (window.amplitude && typeof window.amplitude.track === "function") {
        window.amplitude.track(name, { page: PAGE });
      }
    } catch (e) {}
  }
  function markStarted() { if (!started) { started = true; track("Clinic Started"); } }
  function markChanged() {
    markStarted();
    if (!changedOnce) { changedOnce = true; track("Clinic Structure Changed"); }
  }

  function $(id) { return document.getElementById(id); }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  var selects = {};
  var facetBoxes = {};

  function currentStructure() {
    var dept = {};
    FAMILIES.forEach(function (f) { dept[f.id] = selects[f.id].value; });
    return {
      dept: dept,
      facets: {
        material: facetBoxes.material.checked,
        room: facetBoxes.room.checked,
        price: facetBoxes.price.checked
      }
    };
  }

  function renderCounts() {
    var counts = deptCounts(currentStructure());
    var parts = DEPARTMENTS.map(function (d) { return esc(d.label) + " " + counts[d.id]; });
    parts.push("Unfiled " + counts.unfiled);
    $("dept-counts").textContent = parts.join(" · ");
  }

  function markStale() {
    if (ranOnce) $("results-note").textContent = "The structure changed since the last run. Run the shoppers again to grade the new one.";
  }

  function buildEditor() {
    var list = $("family-list");
    var html = "";
    FAMILIES.forEach(function (f) {
      var items = CATALOG.filter(function (o) { return o.family === f.id; });
      html += "<div class=\"clinic-family\">" +
        "<div class=\"clinic-family-head\">" +
        "<label class=\"clinic-family-label\" for=\"sel-" + f.id + "\">" + esc(f.label) +
        " <span class=\"clinic-count\">" + items.length + " records</span></label>" +
        "<select class=\"clinic-select\" id=\"sel-" + f.id + "\" data-family=\"" + f.id + "\">" +
        DEPARTMENTS.map(function (d) {
          return "<option value=\"" + d.id + "\"" + (d.id === f.received ? " selected" : "") + ">" + esc(d.label) + "</option>";
        }).join("") +
        "</select></div>" +
        "<details class=\"clinic-items\"><summary>See the records</summary><ul>" +
        items.map(function (o) { return "<li>" + esc(o.name) + "</li>"; }).join("") +
        "</ul></details></div>";
    });
    list.innerHTML = html;
    FAMILIES.forEach(function (f) {
      selects[f.id] = $("sel-" + f.id);
      selects[f.id].addEventListener("change", function () { markChanged(); renderCounts(); markStale(); });
    });
    ["material", "room", "price"].forEach(function (g) {
      facetBoxes[g] = $("facet-" + g);
      facetBoxes[g].addEventListener("change", function () { markChanged(); markStale(); });
    });
  }

  var BADGES = { found: "Found", wrong: "Wrong thing", nothing: "Nothing" };

  function renderResults(results, baseline) {
    var n = foundCount(results);
    $("score-line").textContent = "Your shoppers found " + n + " of " + results.length + ".";
    var w = results.filter(function (r) { return r.outcome === "wrong"; }).length;
    var z = results.filter(function (r) { return r.outcome === "nothing"; }).length;
    $("tally-line").textContent = "Of the rest, " + w + " took the wrong thing and " + z + " left with nothing.";
    var html = "";
    results.forEach(function (r) {
      html += "<li class=\"clinic-result clinic-result-" + r.outcome + "\">" +
        "<p class=\"clinic-query\">&ldquo;" + esc(r.query.text) + "&rdquo; " +
        "<span class=\"clinic-badge clinic-badge-" + r.outcome + "\">" + BADGES[r.outcome] + "</span></p>" +
        "<p class=\"clinic-explain\">" + esc(r.explain) + "</p></li>";
    });
    $("results-list").innerHTML = html;
    $("results-note").textContent = "";
    renderDebrief(results, baseline);
    if (window.DCLabShare) {
      window.DCLabShare.render($("clinic-share"), "clinic", {
        found: foundCount(results), changed: structureChanged()
      });
    }
    $("clinic-results").hidden = false;
    $("clinic-debrief").hidden = false;
  }

  function structureChanged() {
    var cur = currentStructure();
    var def = defaultStructure();
    if (JSON.stringify(cur.dept) !== JSON.stringify(def.dept)) return true;
    return ["material", "room", "price"].some(function (g) {
      return !!cur.facets[g] !== !!def.facets[g];
    });
  }

  function renderDebrief(results, baseline) {
    var baseById = {};
    baseline.forEach(function (r) { baseById[r.query.id] = r; });
    var saved = results.filter(function (r) {
      return r.outcome === "found" && baseById[r.query.id].outcome !== "found";
    });
    var lost = results.filter(function (r) {
      return r.outcome !== "found" && baseById[r.query.id].outcome === "found";
    });
    var failing = results.filter(function (r) { return r.outcome !== "found"; });
    var bw = baseline.filter(function (r) { return r.outcome === "wrong"; }).length;
    var bz = baseline.filter(function (r) { return r.outcome === "nothing"; }).length;
    var html = "";
    html += "<p>As received, the same thirteen shoppers found " + foundCount(baseline) + " of " + baseline.length +
      ", took the wrong thing " + bw + (bw === 1 ? " time" : " times") +
      ", and left with nothing " + bz + (bz === 1 ? " time" : " times") + ".</p>";
    if (foundCount(results) >= 12) {
      html += "<p>Twelve is everything structure can earn here. The thirteenth shopper needed a record that was never filed.</p>";
    }
    if (saved.length) {
      html += "<h3>What the rebuild saved</h3><ul class=\"clinic-debrief-list\">";
      saved.forEach(function (r) {
        html += "<li>&ldquo;" + esc(r.query.text) + "&rdquo; As received, that shopper " +
          (baseById[r.query.id].outcome === "wrong" ? "left with the wrong thing." : "left with nothing.") + "</li>";
      });
      html += "</ul>";
    } else if (!lost.length) {
      html += "<p>Nothing saved yet. The structure above is the one the shoppers just graded, and it is no better than the one the catalog arrived with.</p>";
    }
    if (lost.length) {
      html += "<h3>Lost in the rebuild</h3><ul class=\"clinic-debrief-list\">";
      lost.forEach(function (r) {
        html += "<li>&ldquo;" + esc(r.query.text) + "&rdquo; As received, that shopper found it. This structure lost it.</li>";
      });
      html += "</ul>";
    }
    if (failing.length) {
      html += "<h3>Still on the floor</h3><ul class=\"clinic-debrief-list\">";
      failing.forEach(function (r) {
        html += "<li>&ldquo;" + esc(r.query.text) + "&rdquo; " + esc(r.explain) + "</li>";
      });
      html += "</ul>";
    } else {
      html += "<p>Nothing left on the floor. Every shopper found the thing they came for.</p>";
    }
    var q12 = results.filter(function (r) { return r.query.id === "q12"; })[0];
    if (q12 && q12.outcome !== "found") {
      html += "<p>One of the thirteen was never going to succeed, and no structure changes that. The whistling kettle sits in the catalog with no family and no department, a record nobody filed. Structure cannot rescue what was never classified. It can only make the hole visible, which this page just did.</p>";
    }
    var q13 = results.filter(function (r) { return r.query.id === "q13"; })[0];
    if (q13 && q13.outcome === "found") {
      html += "<p>One bad record got beaten anyway. The kitchen rug's record calls it synthetic. With the material filter off, the shopper browsed past the record and tripped over the rug itself. Nobody should build a store on that, though it makes a nice afternoon.</p>";
    } else if (q13) {
      html += "<p>The wool rug failed because of its record. The catalog calls it synthetic, so the wool filter believes the catalog. Wrong data, confidently filed, beats good structure whenever a filter trusts it.</p>";
    }
    html += "<p>We built the Sotheby&rsquo;s marketplace bottom up, from taxonomy through front-end presentation and architecture. The taxonomy was the unglamorous layer, and everything above it stood on it.</p>";
    html += "<p>The thinking behind this exhibit is in the <a href=\"/case-studies/sothebys/\">Sotheby&rsquo;s case study</a>.</p>";
    html += "<p>Reset the catalog and run the shoppers again. They are patient. Real shoppers are not.</p>";
    $("debrief-body").innerHTML = html;
  }

  document.addEventListener("DOMContentLoaded", function () {
    if (!$("family-list")) return;
    buildEditor();
    renderCounts();
    var baseline = runQueries(defaultStructure());
    $("run-btn").addEventListener("click", function () {
      markStarted();
      if (!ranOnce) { ranOnce = true; track("Clinic Queries Run"); }
      var results = runQueries(currentStructure());
      renderResults(results, baseline);
      if (!completedOnce && foundCount(results) >= 12) {
        completedOnce = true;
        track("Clinic Completed");
      }
    });
    $("reset-btn").addEventListener("click", function () {
      var d = defaultStructure();
      FAMILIES.forEach(function (f) { selects[f.id].value = d.dept[f.id]; });
      facetBoxes.material.checked = true;
      facetBoxes.room.checked = false;
      facetBoxes.price.checked = false;
      markChanged();
      renderCounts();
      markStale();
    });
  });
})();
